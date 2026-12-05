import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders, handleCors, json } from '../_shared/cors.ts';
import { verifyFirebaseToken, bearerToken } from '../_shared/firebase.ts';

const FIRESTORE_PROJECT = Deno.env.get('FIREBASE_PROJECT_ID') || 'eplus-center-39';
const FIRESTORE_DOCUMENTS = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents`;
const SESSIONS_PER_MONTH = 8;
const KIOSK_ACCESS_HASH = Deno.env.get('KIOSK_ACCESS_HASH') || '023e33504ab909cf87a6f4e4e545090e40bdc0a2153e5b68b19f7fad2b737904';
const RETRY_DELAYS = [180, 420, 850];

function logEvent(fields: Record<string, unknown>): void {
  console.log(JSON.stringify({
    ts: new Date().toISOString(),
    service: 'record-attendance',
    ...fields,
  }));
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function retryDelay(attempt: number): number {
  const base = RETRY_DELAYS[Math.min(attempt, RETRY_DELAYS.length - 1)];
  return base + Math.floor(Math.random() * 140);
}

async function withRetry<T>(operation: string, fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown = null;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const value = await fn();
      if (attempt > 1) logEvent({ operation, phase: 'recovered', attempt, backendReached: true });
      return value;
    } catch (e: any) {
      lastError = e;
      logEvent({
        operation,
        phase: 'attempt-failed',
        attempt,
        errorCode: str(e?.code || e?.status || ''),
        errorType: str(e?.name || 'Error'),
        detail: str(e?.message || e).slice(0, 240),
        backendReached: true,
      });
      if (attempt < attempts) await sleep(retryDelay(attempt));
    }
  }
  throw lastError;
}

async function safeHash(v: string): Promise<string> {
  try {
    const bytes = new TextEncoder().encode(str(v));
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).slice(0, 6).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return 'unhashed';
  }
}

function str(v: unknown): string {
  return v === null || v === undefined ? '' : String(v);
}

function normName(v: unknown): string {
  return str(v).replace(/\s+/g, '').toLowerCase();
}

function normTeacher(v: unknown): string {
  return normName(v).split('').sort().join('');
}

function eqName(a: unknown, b: unknown): boolean {
  if (!a || !b) return false;
  return normName(a) === normName(b) || normTeacher(a) === normTeacher(b);
}

function normalizeTeacherName(v: unknown): string {
  let s = str(v).replace(/\s+/g, ' ').trim().toLowerCase();
  s = s.replace(/عبد\s+الرحمان/g, 'عبدالرحمان');
  s = s.replace(/عبد\s+ال/g, 'عبدال');
  return s.split(' ').sort().join(' ');
}

function attendanceMatchRaw(v: unknown): string {
  let s = str(v).trim();
  s = s.replace(/[ًٌٍَُِّْٰـ]/g, '');
  s = s.replace(/نصبة\s+فاطمة\s+الزهراء/g, 'نصبة فاطمة');
  s = s.replace(/خادم\s+الله\s+نور\s+الهدى/g, 'خادم الله نور');
  s = s.replace(/علالي/g, 'علال');
  s = s.replace(/عبد\s+الرحمان/g, 'عبدالرحمان');
  s = s.replace(/عبد\s+ال/g, 'عبدال');
  s = s.replace(/\s*و\s*/g, 'و');
  s = s.replace(/[أإآ]/g, 'ا');
  s = s.replace(/[ىئ]/g, 'ي');
  s = s.replace(/ؤ/g, 'و');
  s = s.replace(/ة/g, 'ه');
  return s.replace(/\s+/g, ' ').trim().toLowerCase();
}

function attendanceMatchKey(v: unknown): string {
  return attendanceMatchRaw(v).split(' ').filter(Boolean).sort().join(' ');
}

function attendanceSubjectKey(v: unknown): string {
  const k = attendanceMatchRaw(v);
  if (/(^| )(ال)?انجليزيه$/.test(k) || /(^| )اللغه (ال)?انجليزيه$/.test(k) || /(^| )(ال)?انجليزيه اللغه$/.test(k)) {
    return 'اللغه الانجليزيه';
  }
  if (k === 'رياضيات' || k === 'الرياضيات') return 'رياضيات';
  if (k === 'فرنسية' || k === 'الفرنسية' || k === 'اللغة الفرنسية' || k === 'اللغه الفرنسيه' || k === 'فرنسيه' || k === 'الفرنسيه') return 'اللغة الفرنسية';
  if (k === 'رياضيات' || k === 'الرياضيات' || k === 'الرياضيات الادبيين' || k === 'رياضيات الادبيين' || k === 'الرياضيات (للأدبيين)' || k === 'رياضيات (للأدبيين)' || k === 'الرياضياتالادبيين') return 'الرياضيات';
  if (k === 'علوم الطبيعة والحياة' || k === 'علوم الطبيعة و الحياة') return 'علوم الطبيعة والحياة';
  if (k === 'العلوم الفيزياييه' || k === 'الفيزياء' || k === 'الفيزياءوالتكنولوجيا' || k === 'العلوم الفيزياييهوالتكنولوجيا') {
    return 'العلوم الفيزياييهوالتكنولوجيا';
  }
  return attendanceMatchKey(v);
}

function algiersParts(d: Date): Record<string, string> {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Algiers',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d);
  const out: Record<string, string> = {};
  parts.forEach((p) => { if (p.type !== 'literal') out[p.type] = p.value; });
  if (out.hour === '24') out.hour = '00';
  return out;
}

function algiersDate(d = new Date()): string {
  const p = algiersParts(d);
  return `${p.year}-${p.month}-${p.day}`;
}

function algiersTime(d = new Date()): string {
  const p = algiersParts(d);
  return `${p.hour}:${p.minute}`;
}

function fsValue(v: unknown): Record<string, unknown> {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  }
  return { stringValue: String(v) };
}

function decodeDoc(doc: any): Record<string, any> {
  const out: Record<string, any> = { name: str(doc && doc.name) };
  const fields = (doc && doc.fields) || {};
  Object.keys(fields).forEach((k) => {
    const v = fields[k] || {};
    if ('stringValue' in v) out[k] = str(v.stringValue);
    else if ('integerValue' in v) out[k] = Number(v.integerValue);
    else if ('doubleValue' in v) out[k] = Number(v.doubleValue);
    else if ('booleanValue' in v) out[k] = v.booleanValue === true;
    else if ('timestampValue' in v) out[k] = str(v.timestampValue);
    else if ('nullValue' in v) out[k] = null;
  });
  return out;
}

function encodeFields(obj: Record<string, any>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  Object.keys(obj).forEach((k) => {
    if (obj[k] !== undefined) out[k] = fsValue(obj[k]);
  });
  return out;
}

async function fsFetch(path: string, init: RequestInit, idToken: string): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  let res: Response;
  try {
    res = await fetch(`${FIRESTORE_DOCUMENTS}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        'Authorization': `Bearer ${idToken}`,
        'Content-Type': 'application/json',
        ...(init.headers || {}),
      },
    });
  } catch (e: any) {
    const err: any = new Error(`firestore transport failed: ${str(e?.message || e)}`);
    err.code = 'FIRESTORE_TRANSPORT';
    throw err;
  } finally {
    clearTimeout(timer);
  }
  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (!res.ok) {
    const err: any = new Error(str(data?.error?.message) || `Firestore request failed (${res.status})`);
    err.status = res.status;
    err.code = `FIRESTORE_${res.status}`;
    err.data = data;
    throw err;
  }
  return data;
}

async function fsQuery(collection: string, field: string, value: unknown, idToken: string): Promise<any[]> {
  const data = await fsFetch(':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: collection }],
        where: {
          fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: fsValue(value) },
        },
      },
    }),
  }, idToken);
  return (Array.isArray(data) ? data : [])
    .filter((r: any) => r && r.document)
    .map((r: any) => decodeDoc(r.document));
}

async function fsQueryStudentAttendance(studentId: string, idToken: string): Promise<any[]> {
  const [asString, asNumber] = await Promise.all([
    fsQuery('support_attendance', 'studentId', studentId, idToken),
    /^\d+$/.test(studentId)
      ? fsQuery('support_attendance', 'studentId', Number(studentId), idToken)
      : Promise.resolve([] as any[]),
  ]);
  const byName = new Map<string, any>();
  asString.concat(asNumber).forEach((d: any) => { if (d.name) byName.set(d.name, d); });
  return Array.from(byName.values());
}

async function fsCreate(collection: string, id: string, fields: Record<string, any>, idToken: string): Promise<any> {
  return fsFetch(
    `/${encodeURIComponent(collection)}/${encodeURIComponent(id)}?currentDocument.exists=false`,
    { method: 'PATCH', body: JSON.stringify({ fields: encodeFields(fields) }) },
    idToken
  );
}

function validationCode(message: string): string {
  const m = str(message);
  if (m.includes('الحضور غير مفتوح') || m.includes('لم يفتح') || m.includes('مغلقة')) return 'ATTENDANCE_CLOSED';
  if (m.includes('معرف الأستاذ')) return 'TEACHER_ID_MISMATCH';
  if (m.includes('المادة لا تطابق')) return 'SUBJECT_MISMATCH';
  if (m.includes('انتهى الاشتراك')) return 'SUBSCRIPTION_EXPIRED';
  if (m.includes('السماح')) return 'ALLOW_INVALID';
  if (m.includes('teacherName') || m.includes('subjectName')) return 'INVALID_ITEM';
  return 'VALIDATION_FAILED';
}

function isAttendanceOpen(docs: any[], item: any): boolean {
  const openMap: Record<string, boolean> = {};
  const openIdMap: Record<string, boolean> = {};
  const openNameMap: Record<string, boolean> = {};
  docs.forEach((d) => {
    if (d.isOpen !== true) return;
    const tn = normalizeTeacherName(d.teacherName);
    if (tn) {
      openNameMap[tn] = true;
      if (d.subjectName) openMap[`${tn}|||${str(d.subjectName).trim().toLowerCase()}`] = true;
      else openMap[tn] = true;
    }
    if (d.teacherId) openIdMap[str(d.teacherId)] = true;
  });
  const nn = normalizeTeacherName(item.teacherName);
  const subjectName = str(item.subjectName);
  if (subjectName && openMap[`${nn}|||${subjectName.trim().toLowerCase()}`]) return true;
  if (!subjectName && openMap[nn]) return true;
  if (openNameMap[nn]) return true;
  return !!item.teacherId && openIdMap[str(item.teacherId)] === true;
}

function matchesSubjectTeacher(s: any, subjectId: string, teacherId: string): boolean {
  const sId = str(s.subject_id);
  const tId = str(s.teacher_id);
  const sName = str(s.subject_name);
  const tName = str(s.teacher_name);
  if (sId && sId !== subjectId) {
    if (!sName || !eqName(sName, subjectId)) return false;
  }
  if (tId && tId !== teacherId) {
    if (!tName || !eqName(tName, teacherId)) return false;
  }
  return true;
}

function periodRemaining(p: any): number {
  if (!p) return 0;
  const total = Number(p.total_sessions);
  const safeTotal = Number.isFinite(total) && total > 0 ? total : SESSIONS_PER_MONTH;
  const used = Number(p.used_sessions) || 0;
  return Math.max(0, safeTotal - used);
}

function isPermanent(s: any): boolean {
  return !!s && s.status === 'permanent';
}

function syntheticPick(sub: any, periods: any[], refDate: string): any {
  if (!sub) return null;
  if (sub.status === 'cancelled' || sub.status === 'paused') {
    return { period: null, remaining: 0, attended: 0, permanent: false, allowed: false };
  }
  if (isPermanent(sub)) {
    return { period: null, remaining: 0, attended: 0, permanent: true, allowed: true };
  }
  const inDate = (!sub.start_date || refDate >= str(sub.start_date)) && (!sub.end_date || refDate <= str(sub.end_date));
  if (!inDate) return { period: null, remaining: 0, attended: 0, permanent: false, allowed: false };
  const used = (periods || []).reduce((a: number, p: any) => a + (Number(p.used_sessions) || 0), 0);
  let total = Number(sub.total_sessions) || 0;
  if (!total) total = (periods || []).reduce((a: number, p: any) => a + (Number(p.total_sessions) || SESSIONS_PER_MONTH), 0);
  if (!total) total = (Number(sub.months) || 1) * SESSIONS_PER_MONTH;
  const remaining = Math.max(0, total - used);
  if (remaining <= 0) return { period: null, remaining: 0, attended: used, permanent: false, allowed: false };
  let best: any = null;
  (periods || []).forEach((p: any) => {
    if (p && periodRemaining(p) > 0 && (!best || periodRemaining(p) > periodRemaining(best))) best = p;
  });
  return { period: best, remaining, attended: used, permanent: false, allowed: true };
}

function selectCheckInPeriod(sub: any, periods: any[], refDate: string): any {
  if (!sub) return null;
  if (isPermanent(sub)) return { period: null, remaining: 0, attended: 0, permanent: true, allowed: true };
  if (sub.status === 'cancelled' || sub.status === 'paused') {
    return { period: null, remaining: 0, attended: 0, permanent: false, allowed: false };
  }
  const list = (periods || []).filter(Boolean).slice().sort((a: any, b: any) =>
    str(a.start_date || '').localeCompare(str(b.start_date || '')) ||
    ((Number(a.month_number) || 0) - (Number(b.month_number) || 0))
  );
  if (!list.length) return syntheticPick(sub, [], refDate);
  const containing = list.find((p: any) => refDate >= str(p.start_date || '') && refDate <= str(p.end_date || ''));
  if (containing && periodRemaining(containing) > 0) {
    return { period: containing, remaining: periodRemaining(containing), attended: Number(containing.used_sessions) || 0, permanent: false, allowed: true };
  }
  const started = list.filter((p: any) => str(p.start_date || '') <= refDate && periodRemaining(p) > 0);
  if (started.length) {
    const p = started[started.length - 1];
    return { period: p, remaining: periodRemaining(p), attended: Number(p.used_sessions) || 0, permanent: false, allowed: true };
  }
  const upcoming = list.filter((p: any) => str(p.start_date || '') > refDate && periodRemaining(p) > 0);
  const withinPaid = (!sub.start_date || refDate >= str(sub.start_date)) && (!sub.end_date || refDate <= str(sub.end_date));
  if (upcoming.length && withinPaid) {
    const p = upcoming[0];
    return { period: p, remaining: periodRemaining(p), attended: Number(p.used_sessions) || 0, permanent: false, allowed: true };
  }
  const last = containing || list[list.length - 1];
  const net = syntheticPick(sub, list, refDate);
  if (net && net.allowed) return net;
  return { period: last, remaining: containing ? periodRemaining(containing) : 0, attended: Number((last || {}).used_sessions) || 0, permanent: false, allowed: false };
}

function pickScore(pick: any, refDate: string): number {
  if (!pick || !pick.allowed) return -1;
  let score = 0;
  if (pick.permanent) score += 100;
  if (pick.period && refDate >= str(pick.period.start_date || '') && refDate <= str(pick.period.end_date || '')) score += 10;
  score += Math.min(5, Number(pick.remaining) || 0) * 0.1;
  return score;
}

function resolveCheckIn(rows: any[], subjectId: string, teacherId: string, refDate: string): any {
  const matches = (rows || []).filter((row: any) => {
    const s = row.subscription || {};
    return s.status !== 'cancelled' && matchesSubjectTeacher(s, subjectId, teacherId);
  });
  let best: any = null;
  matches.forEach((row: any) => {
    const s = row.subscription || {};
    if (s.status === 'paused') return;
    const pick = selectCheckInPeriod(s, row.periods || [], refDate);
    if (!best || pickScore(pick, refDate) > pickScore(best.pick, refDate)) {
      best = { subscription: s, periods: row.periods || [], pick };
    }
  });
  if (best && best.pick && best.pick.allowed) return best;
  for (const row of matches) {
    const s = row.subscription || {};
    if (s.status === 'paused') continue;
    if (isPermanent(s) || (refDate >= str(s.start_date || '') && refDate <= str(s.end_date || ''))) {
      return { subscription: s, periods: row.periods || [], pick: selectCheckInPeriod(s, row.periods || [], refDate) };
    }
  }
  return best || (matches.length ? { subscription: matches[0].subscription || {}, periods: matches[0].periods || [], pick: null } : null);
}

function attendanceDocId(studentId: string, teacherId: string, subjectId: string, date: string): string {
  const raw = `${studentId}_${teacherId || 'x'}_${subjectId || 'x'}_${date}_1`;
  return raw.replace(/[^A-Za-z0-9_.\-]/g, '_');
}

function allowDocId(studentId: string, teacherId: string, subjectId: string, subscriptionId: string): string {
  const raw = `ALLOW-${studentId}_${teacherId || 'x'}_${subjectId || 'x'}_${subscriptionId}`;
  return raw.replace(/[^A-Za-z0-9_.\-]/g, '_');
}

function mapControlRow(row: any): any {
  return {
    id: str(row.id || row.sessionId || row.session_id),
    date: str(row.date || row.date_value),
    teacherName: str(row.teacherName || row.teacher_name),
    subjectName: str(row.subjectName || row.subject_name),
    teacherId: str(row.teacherId || row.teacher_id),
    subjectId: str(row.subjectId || row.subject_id),
    isOpen: row.isOpen === true || row.is_open === true,
    isTest: row.isTest === true || row.is_test === true,
    testRunId: str(row.testRunId || row.test_run_id),
    openedAt: str(row.openedAt || row.opened_at),
    closedAt: str(row.closedAt || row.closed_at),
    updatedAt: str(row.updatedAt || row.updated_at),
  };
}

async function loadControlState(
  supabase: any,
  date: string,
  _idToken: string,
  _snapshot: unknown,
  requestId: string
): Promise<{ docs: any[]; source: string; sources: Record<string, string> }> {
  const sources: Record<string, string> = {
    firestore: 'ignored',
    supabase: 'skipped',
    snapshot: 'ignored',
  };
  let databaseDocs: any[] | null = null;

  try {
    const result = await withRetry('control.database', async () => {
      const res = await supabase.rpc('get_attendance_control_state', { p_date: date });
      if (res.error) throw res.error;
      return res.data;
    });
    databaseDocs = (Array.isArray(result) ? result : [])
      .map(mapControlRow)
      .filter((d: any) => d.isOpen === true);
    sources.supabase = 'ok';
  } catch (e: any) {
    sources.supabase = str(e?.message || e).slice(0, 160);
    logEvent({
      operation: 'control.database',
      phase: 'unavailable',
      requestId,
      errorCode: str(e?.code || ''),
      detail: str(e?.message || e).slice(0, 240),
      backendReached: true,
    });
    const err: any = new Error('attendance control unavailable');
    err.code = 'CONTROL_UNAVAILABLE';
    err.detail = sources;
    throw err;
  }

  return { docs: databaseDocs || [], source: 'database', sources };
}

async function checkSessionState(
  supabase: any,
  date: string,
  item: any,
  requestId: string,
  requestedSessionId = '',
  testRunId = ''
): Promise<any> {
  const data = await withRetry('control.session', async () => {
    const res = await supabase.rpc('attendance_session_state', {
      p_date: date,
      p_teacher_id: str(item?.teacherId || ''),
      p_teacher_name: str(item?.teacherName || ''),
      p_subject_id: str(item?.subjectId || ''),
      p_subject_name: str(item?.subjectName || ''),
      p_session_id: requestedSessionId,
      p_test_run_id: str(testRunId),
    });
    if (res.error) throw res.error;
    return res.data;
  });
  if (!data || typeof data !== 'object') {
    const err: any = new Error('attendance session state unavailable');
    err.code = 'CONTROL_UNAVAILABLE';
    throw err;
  }
  if (data.open === true) return data;

  const code = str(data.code || '');
  if (code === 'SESSION_CLOSED' || code === 'ATTENDANCE_CLOSED' || requestedSessionId) return data;

  try {
    const fallbackRow = await findOpenControlRowFallback(supabase, date, item, requestId, testRunId);
    if (fallbackRow) {
      logEvent({
        operation: 'session-status.fallback-open',
        phase: 'matched',
        requestId,
        teacherId: item.teacherId,
        subjectId: item.subjectId,
        reasonCode: code,
        foundSessionId: fallbackRow.id,
        backendReached: true,
      });
      return {
        ...data,
        ok: true,
        open: true,
        dbState: 'open',
        code: 'ATTENDANCE_OPEN',
        reason: 'الأستاذ فتح جلسة الحضور',
        matchedBy: 'canonical-name-fallback',
        sessionId: fallbackRow.id,
        foundSessionId: fallbackRow.id,
        teacherId: fallbackRow.teacherId,
        teacherName: fallbackRow.teacherName,
        subjectId: fallbackRow.subjectId,
        subjectName: fallbackRow.subjectName,
        isTest: fallbackRow.isTest,
        testRunId: fallbackRow.testRunId,
        checkedAt: new Date().toISOString(),
      };
    }
  } catch (e: any) {
    logEvent({
      operation: 'control.session.fallback',
      phase: 'unavailable',
      requestId,
      detail: str(e?.message || e).slice(0, 240),
      backendReached: true,
    });
  }
  return data;
}

function controlRowMatches(row: any, item: any, testRunId: string): boolean {
  const rowTestId = str(row.testRunId);
  const looksTest = row.isTest === true || str(row.id).includes('_test_');
  if (testRunId !== '') {
    if (rowTestId !== testRunId) return false;
  } else if (rowTestId !== '' || looksTest) {
    return false;
  }

  const teacherKey = attendanceMatchKey(item?.teacherName);
  const subjectKey = attendanceSubjectKey(item?.subjectName);
  const rowTeacherKey = attendanceMatchKey(row.teacherName);
  const rowSubjectKey = attendanceSubjectKey(row.subjectName);
  const teacherOk = !!teacherKey && teacherKey === rowTeacherKey
    || !!str(item?.teacherId) && str(item.teacherId) === str(row.teacherId);
  const subjectOk = !!subjectKey && subjectKey === rowSubjectKey
    || !!str(item?.subjectId) && str(item.subjectId) === str(row.subjectId)
    || (!subjectKey && !str(item?.subjectId) && !rowSubjectKey && !str(row.subjectId));
  return teacherOk && subjectOk;
}

async function findOpenControlRowFallback(
  supabase: any,
  date: string,
  item: any,
  requestId: string,
  testRunId: string
): Promise<any | null> {
  const result = await withRetry('control.session.fallback', async () => {
    const res = await supabase.rpc('get_attendance_control_state', { p_date: date });
    if (res.error) throw res.error;
    return res.data;
  }, 2);
  const rows = (Array.isArray(result) ? result : [])
    .map(mapControlRow)
    .filter((row: any) => row.isOpen === true);
  logEvent({
    operation: 'control.session.fallback',
    phase: 'scanned',
    requestId,
    rowCount: rows.length,
    backendReached: true,
  });
  return rows.find((row: any) => controlRowMatches(row, item, str(testRunId))) || null;
}

async function loadAllowKeys(supabase: any, studentId: string, requestId: string): Promise<Record<string, boolean>> {
  try {
    const res = await withRetry('allow-cycles', async () => {
      const query = await supabase
        .from('attendance_sessions')
        .select('subscription_id')
        .eq('student_id', studentId)
        .eq('allow_cycle', true)
        .eq('status', 'recorded')
        .eq('is_test', false);
      if (query.error) throw query.error;
      return query.data;
    });
    const keys: Record<string, boolean> = {};
    (Array.isArray(res) ? res : []).forEach((row: any) => {
      const id = str(row && row.subscription_id);
      if (id) keys[id] = true;
    });
    return keys;
  } catch (e: any) {
    logEvent({
      operation: 'allow-cycles',
      phase: 'unavailable',
      requestId,
      errorCode: str(e?.code || ''),
      detail: str(e?.message || e).slice(0, 240),
      backendReached: true,
    });
    return {};
  }
}

Deno.serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);

  const user = await verifyFirebaseToken(bearerToken(req));
  if (!user) return json({ error: 'unauthorized' }, 401);

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false } }
  );

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'invalid json body' }, 400);
  }

  const action = String(body.action || 'record');

  if (action === 'record') {
    const { data, error } = await supabase.rpc('record_attendance', {
      p_student_id: String(body.studentId || ''),
      p_teacher_id: String(body.teacherId || ''),
      p_teacher_name: String(body.teacherName || ''),
      p_subject_id: String(body.subjectId || ''),
      p_subject_name: String(body.subjectName || ''),
      p_barcode_value: String(body.barcodeValue || ''),
      p_subscription_id: String(body.subscriptionId || ''),
      p_subscription_period_id: String(body.periodId || ''),
      p_month_number: Number(body.monthNumber) || 0,
      p_date: String(body.date || ''),
      p_check_in_time: String(body.checkInTime || ''),
      p_mirror_id: String(body.mirrorId || ''),
    });
    if (error) return json({ error: error.message, code: error.code || null }, 400);
    return json({ ok: true, ...data });
  }

  if (action === 'undo') {
    const { data, error } = await supabase.rpc('undo_attendance', {
      p_attendance_id: String(body.attendanceId || ''),
      p_subscription_period_id: String(body.periodId || ''),
    });
    if (error) return json({ error: error.message, code: error.code || null }, 400);
    return json({ ok: true, ...data });
  }

  if (action === 'status') {
    const idToken = bearerToken(req);
    const requestId = str(body.requestId || '') || crypto.randomUUID();
    const checks: Record<string, string> = { auth: user ? 'ok' : 'unauthorized', supabase: 'unknown', firestore: 'unknown', control: 'unknown' };
    let controlSource = '';
    let controlSources: Record<string, string> = {};
    let openCount = 0;
    try {
      await withRetry('status.supabase', async () => {
        const res = await supabase.from('registrations').select('id').limit(1);
        if (res.error) throw res.error;
        return res.data;
      }, 2);
      checks.supabase = 'ok';
    } catch (e: any) {
      checks.supabase = str(e?.message || e).slice(0, 160);
    }
    try {
      const control = await loadControlState(supabase, algiersDate(), idToken, body.controlSnapshot, requestId);
      checks.firestore = control.sources.firestore === 'ok' ? 'ok' : 'fallback';
      checks.control = control.docs.length ? 'open' : 'closed';
      controlSource = control.source;
      controlSources = control.sources;
      openCount = control.docs.length;
    } catch (e: any) {
      checks.firestore = 'unavailable';
      checks.control = 'unavailable';
      logEvent({ operation: 'status.control', phase: 'failed', requestId, detail: str(e?.message || e).slice(0, 240), backendReached: true });
    }
    const status = checks.auth !== 'ok' || checks.supabase !== 'ok'
      ? 'unavailable'
      : checks.control === 'unavailable'
        ? 'reconnecting'
        : checks.control === 'open'
          ? 'ready'
          : 'closed';
    return json({ ok: true, status, checks, controlSource, controlSources, openCount, requestId, serverTime: new Date().toISOString() });
  }

  if (action === 'session-status') {
    const requestId = str(body.requestId || '') || crypto.randomUUID();
    const rawItems = Array.isArray(body.items) ? body.items : [];
    const baseItem = (item: any, i: number) => ({
      index: i,
      teacherName: str(item && item.teacherName || ''),
      subjectName: str(item && item.subjectName || ''),
      teacherId: str(item && item.teacherId || ''),
      subjectId: str(item && item.subjectId || ''),
    });
    if (req.headers.get('x-kiosk-key') !== KIOSK_ACCESS_HASH) {
      return json({ error: 'kiosk authorization required' }, 403);
    }
    if (!rawItems.length) return json({ error: 'items required' }, 400);
    if (rawItems.length > 12) return json({ error: 'too many items' }, 400);
    const date = algiersDate();
    try {
      const statuses = await Promise.all(rawItems.map(async (raw: any, i: number) => {
        const item = baseItem(raw, i);
        const requestedSessionId = str(raw && raw.sessionId || '');
        const testRunId = str(raw && raw.testRunId || body.testRunId || '');
        const state = await checkSessionState(supabase, date, item, requestId, requestedSessionId, testRunId);
        const isOpen = state.open === true;
        logEvent({
          operation: isOpen ? 'session-status.open' : 'session-status.closed',
          phase: 'checked',
          requestId,
          teacherId: item.teacherId,
          subjectId: item.subjectId,
          sessionId: requestedSessionId,
          foundSessionId: str(state.foundSessionId || ''),
          dbState: str(state.dbState || ''),
          reasonCode: str(state.code || ''),
          testRunId,
          backendReached: true,
        });
        return {
          ...item,
          date,
          state: isOpen ? 'open' : 'closed',
          isOpen,
          reason: str(state.reason || (isOpen ? 'الأستاذ فتح جلسة الحضور' : 'الأستاذ لم يفتح جلسة الحضور بعد')),
          reasonCode: str(state.code || ''),
          dbState: str(state.dbState || ''),
          sessionId: str(state.sessionId || ''),
          foundSessionId: str(state.foundSessionId || ''),
          requestedSessionId,
          matchedBy: str(state.matchedBy || ''),
          testRunId: str(state.testRunId || ''),
          isTest: state.isTest === true,
          checkedAt: str(state.checkedAt || ''),
        };
      }));
      const sources = { firestore: 'ignored', supabase: 'ok', snapshot: 'ignored' };
      logEvent({
        operation: 'session-status', phase: 'ok', requestId,
        source: 'database', sources,
        itemCount: statuses.length, openCount: statuses.filter((s: any) => s.isOpen).length,
        backendReached: true,
      });
      return json({
        ok: true,
        status: 'ok',
        date,
        statuses,
        controlSource: 'database',
        controlSources: sources,
        openCount: statuses.filter((s: any) => s.isOpen).length,
        requestId,
        serverTime: new Date().toISOString(),
      });
    } catch (e: any) {
      const sources = (e?.detail && typeof e.detail === 'object') ? e.detail : {};
      const statuses = rawItems.map((raw: any, i: number) => ({
        ...baseItem(raw, i),
        date,
        state: 'unknown',
        isOpen: false,
        reason: 'تعذر التحقق من حالة الحضور',
      }));
      logEvent({
        operation: 'session-status', phase: 'failed', requestId,
        detail: str(e?.message || e).slice(0, 240), sources,
        backendReached: true,
      });
      return json({
        ok: false,
        status: 'unavailable',
        date,
        statuses,
        controlSource: '',
        controlSources: sources,
        error: 'تعذر التحقق من حالة الحضور',
        requestId,
        serverTime: new Date().toISOString(),
      }, 503);
    }
  }

  if (action === 'batch') {
   try {
    const idToken = bearerToken(req);
    const studentId = str(body.studentId || '');
    const rawItems = Array.isArray(body.items) ? body.items : [];
    const requestId = str(body.requestId || '');
    const studentRef = await safeHash(studentId);
    if (!studentId) return json({ error: 'studentId required' }, 400);
    if (!rawItems.length) return json({ error: 'items required' }, 400);
    if (rawItems.length > 12) return json({ error: 'too many items' }, 400);
    if (!/^[A-Za-z0-9_-]{8,80}$/.test(requestId)) return json({ error: 'requestId invalid' }, 400);
    const modes = rawItems.map((it: any) => str(it && it.mode || 'normal'));
    if (modes.includes('skip')) return json({ error: 'skip mode is no longer supported' }, 400);
    if (modes.some((m: string) => m !== 'normal' && m !== 'allow')) return json({ error: 'unsupported mode' }, 400);
    if (req.headers.get('x-kiosk-key') !== KIOSK_ACCESS_HASH) {
      return json({ error: 'kiosk authorization required' }, 403);
    }
    const testRunIds = Array.from(new Set(
      rawItems.map((it: any) => str(it && it.testRunId || '')).filter((id: string) => id.length > 0)
    ));
    if (testRunIds.length > 1) return json({ error: 'mixed test runs are not allowed' }, 400);
    const testRunId = testRunIds[0] || str(body.testRunId || '');
    const rpcRequestId = testRunId ? `test-${testRunId}-${requestId}` : requestId;
    logEvent({
      operation: 'batch.request',
      phase: 'received',
      requestId,
      studentRef,
      itemCount: rawItems.length,
      modes,
      testRunId,
      backendReached: true,
      saved: false,
      deducted: false,
    });

    const registrationResult = await withRetry('registration.check', async () => {
      const res = await supabase
        .from('registrations')
        .select('id,status,deleted_at')
        .eq('id', studentId)
        .is('deleted_at', null)
        .eq('is_test_data', testRunId.length > 0)
        .maybeSingle();
      if (res.error) throw res.error;
      return res;
    });
    if (registrationResult.error) return json({ error: registrationResult.error.message }, 400);
    if (!registrationResult.data || registrationResult.data.status !== 'مسجل نهائياً') {
      return json({ error: 'student is not finally registered' }, 400);
    }

    const date = algiersDate();
    const checkInTime = algiersTime();
    const payload = body.payload && typeof body.payload === 'object' ? body.payload : {
      studentId,
      studentName: str(body.studentName || ''),
      studentType: str(body.studentType || ''),
      barcodeValue: str(body.barcodeValue || ''),
      level: str(body.level || ''),
      stream: str(body.stream || ''),
      institution: str(body.institution || ''),
      items: rawItems,
    };

    let controlDocs: any[] = [];
    let controlSource = '';
    let controlSources: Record<string, string> = {};
    let subscriptionRows: any[] = [];
    try {
      const control = await loadControlState(supabase, date, idToken, body.controlSnapshot, requestId);
      controlDocs = control.docs;
      controlSource = control.source;
      controlSources = control.sources;
      logEvent({
        operation: 'control.load',
        phase: 'ready',
        requestId,
        studentRef,
        source: control.source,
        sources: control.sources,
        openCount: control.docs.length,
        backendReached: true,
      });
    } catch (e: any) {
      logEvent({
        operation: 'control.load',
        phase: 'failed',
        requestId,
        studentRef,
        errorCode: str(e?.code || ''),
        detail: str(e?.message || e).slice(0, 240),
        backendReached: true,
        saved: false,
        deducted: false,
      });
      return json({ error: 'attendance control unavailable', detail: e?.detail || str(e?.message || e), requestId }, 503);
    }
    try {
      const subResult = await withRetry('subscriptions.load', async () => {
        const res = await supabase.rpc('get_student_subscription', { p_student_id: studentId });
        if (res.error) throw res.error;
        return res;
      });
      subscriptionRows = Array.isArray(subResult.data) ? subResult.data : [];
    } catch (e: any) {
      logEvent({ operation: 'subscriptions.load', phase: 'failed', requestId, studentRef, detail: str(e?.message || e).slice(0, 240), backendReached: true });
      return json({ error: 'subscription service unavailable', requestId }, 503);
    }

    const allowKeys = await loadAllowKeys(supabase, studentId, requestId);

    const sessionRequestCache = new Map<string, Promise<any>>();
    for (const rawItem of rawItems) {
      const raw = (rawItem || {}) as Record<string, unknown>;
      const teacherName = str(raw.teacherName || '');
      const subjectName = str(raw.subjectName || '');
      const teacherId = str(raw.teacherId || '');
      const subjectId = str(raw.subjectId || '');
      const requestedSessionId = str(raw.sessionId || '');
      const itemTestRunId = str(raw.testRunId || testRunId);
      const key = JSON.stringify([date, teacherName, subjectName, teacherId, subjectId, requestedSessionId, itemTestRunId]);
      if (!sessionRequestCache.has(key)) {
        sessionRequestCache.set(key, checkSessionState(supabase, date, {
          teacherName, subjectName, teacherId, subjectId,
        }, requestId, requestedSessionId, itemTestRunId));
      }
    }

    const prepared: any[] = [];
    const metadata: Record<number, any> = {};
    for (let i = 0; i < rawItems.length; i++) {
      const raw = (rawItems[i] || {}) as Record<string, unknown>;
      const teacherName = str(raw.teacherName || '');
      const subjectName = str(raw.subjectName || '');
      const teacherId = str(raw.teacherId || '');
      const subjectId = str(raw.subjectId || '');
      const teacherMatchKey = teacherId || teacherName;
      const subjectMatchKey = subjectId || subjectName;
      const mode = str(raw.mode || 'normal');
      const requestedSessionId = str(raw.sessionId || '');
      const base = { index: i, teacherName, subjectName, teacherId, subjectId, type: mode, stage: 'database' };
      const item: any = {
        teacherName,
        subjectName,
        teacherId,
        subjectId,
        mode,
        subscriptionId: '',
        periodId: '',
        monthNumber: 0,
        permanent: false,
        attendanceOpen: false,
        requestedSessionId,
        sessionId: '',
        foundSessionId: '',
        dbState: '',
        reasonCode: '',
        reason: '',
        testRunId: str(raw.testRunId || testRunId),
        mirrorId: attendanceDocId(studentId, teacherMatchKey, subjectMatchKey, date),
      };
      let validationError = '';
      let pick: any = null;
      try {
        if (!teacherName || !subjectName) throw new Error('teacherName and subjectName required');
        const sessionRequestKey = JSON.stringify([date, teacherName, subjectName, teacherId, subjectId, requestedSessionId, str(raw.testRunId || testRunId)]);
        const sessionState = await sessionRequestCache.get(sessionRequestKey)!;
        item.requestedSessionId = requestedSessionId;
        item.sessionId = str(sessionState.sessionId || '');
        item.foundSessionId = str(sessionState.foundSessionId || '');
        item.dbState = str(sessionState.dbState || '');
        item.reasonCode = str(sessionState.code || '');
        item.reason = str(sessionState.reason || '');
        item.attendanceOpen = sessionState.open === true;
        logEvent({
          operation: item.attendanceOpen ? 'batch.session-accepted' : 'batch.session-denied',
          phase: 'checked',
          requestId,
          studentId,
          teacherId,
          subjectId,
          sessionId: requestedSessionId,
          foundSessionId: item.foundSessionId,
          dbState: item.dbState,
          reasonCode: item.reasonCode,
          backendReached: true,
          saved: false,
          deducted: false,
        });
        if (!item.attendanceOpen) throw new Error(item.reason || 'الحضور غير مفتوح لهذا الأستاذ');

        const resolved = resolveCheckIn(subscriptionRows, subjectMatchKey, teacherMatchKey, date);
        pick = resolved && resolved.pick;
        let subscription = resolved && resolved.subscription;

        if (mode === 'allow') {
          const requestedCycleId = str(raw.subscriptionId || '');
          if (requestedCycleId) {
            const currentCycleId = str(resolved && resolved.subscription && resolved.subscription.id);
            if (currentCycleId && requestedCycleId !== currentCycleId) {
              throw new Error('دورة الاشتراك المحددة ليست الدورة الحالية');
            }
            const row = subscriptionRows.find((r: any) => {
              const s = r && r.subscription;
              if (str(s && s.id) !== requestedCycleId) return false;
              return matchesSubjectTeacher(s, subjectMatchKey, teacherMatchKey)
                || (eqName(s && s.subject_name, subjectName) && eqName(s && s.teacher_name, teacherName));
            });
            if (!row) throw new Error('دورة الاشتراك المحددة غير صالحة لهذه المادة');
            subscription = row.subscription;
            pick = selectCheckInPeriod(subscription, row.periods || [], date);
          }
          if (!subscription || !subscription.id) throw new Error('لا يوجد اشتراك منتهٍ مطابق لهذه المادة');
          if (subscription.status === 'cancelled' || subscription.status === 'paused') {
            throw new Error('دورة الاشتراك غير صالحة للسماح الاستثنائي');
          }
          if (pick && pick.allowed) throw new Error('الاشتراك لا يزال نشطاً — لا حاجة للسماح الاستثنائي');
          const cycleId = str(subscription.id);
          if (allowKeys[cycleId]) throw new Error('تم استخدام السماح لهذه الدورة');
          item.mirrorId = allowDocId(studentId, teacherMatchKey, subjectMatchKey, cycleId);
          item.subscriptionId = cycleId;
          allowKeys[cycleId] = true;
        } else {
          let elig: any = null;
          try {
            const eligResult = await withRetry('subscriptions.eligibility', async () => {
              const res = await supabase.rpc('subscription_eligibility', {
                p_student_id: studentId,
                p_subject_id: subjectMatchKey,
                p_teacher_id: teacherMatchKey,
                p_subject_name: subjectName,
                p_teacher_name: teacherName,
                p_date: date,
              });
              if (res.error) throw res.error;
              return res;
            });
            elig = Array.isArray(eligResult.data) ? eligResult.data[0] : eligResult.data;
          } catch (e: any) {
            logEvent({ operation: 'subscriptions.eligibility', phase: 'failed', requestId, studentRef, detail: str(e?.message || e).slice(0, 240), backendReached: true });
            throw new Error('تعذر التحقق من حالة الاشتراك');
          }
          if (!elig || elig.allowed !== true) throw new Error(str(elig && elig.message) || 'انتهى الاشتراك لهذه المادة');
          item.subscriptionId = str(elig.subscription_id || '');
          item.permanent = elig.permanent === true;
          if (!item.permanent) {
            item.periodId = str(elig.period_id || '');
            item.monthNumber = Number(elig.period_month || 0) || 0;
            if (!item.periodId) throw new Error('تعذر تحديد فترة الاشتراك الصالحة');
          }
        }
      } catch (e: any) {
        validationError = str(e?.message || e) || 'تعذر تحضير التسجيل';
        item.attendanceOpen = false;
        if (!item.reasonCode) item.reasonCode = validationCode(validationError);
        if (!item.reason) item.reason = validationError;
      }
      prepared.push(item);
      metadata[i] = {
        base,
        item,
        validationError,
        pick,
        fields: {
          studentId,
          studentName: str(body.studentName || ''),
          studentType: str(body.studentType || ''),
          sessionNumber: 1,
          date,
          checkInTime,
          barcodeValue: str(body.barcodeValue || ''),
          source: mode === 'allow' ? 'eplus-attendance-allow' : 'eplus-attendance',
          type: mode === 'allow' ? 'allow_sub' : 'present',
          allowCycle: mode === 'allow',
          status: 'present',
          teacherName,
          subjectName,
          teacherId,
          subjectId,
          sessionId: item.sessionId,
          requestedSessionId: item.requestedSessionId,
          foundSessionId: item.foundSessionId,
          dbState: item.dbState,
          reasonCode: item.reasonCode,
          subscriptionId: item.subscriptionId,
          subscriptionPeriodId: item.periodId,
          monthNumber: item.monthNumber,
          level: str(body.level || ''),
          stream: str(body.stream || ''),
          institution: str(body.institution || ''),
          confirmed: true,
          serverTime: new Date().toISOString(),
          createdAt: checkInTime,
          updatedAt: new Date().toISOString(),
        },
      };
    }

    let data: any;
    try {
      const rpc = await withRetry('attendance.record', async () => {
        const res = await supabase.rpc('record_support_attendance_batch', {
          p_request_id: rpcRequestId,
          p_student_id: studentId,
          p_payload: payload,
          p_date: date,
          p_check_in_time: checkInTime,
          p_items: prepared,
          p_test_run_id: testRunId,
        });
        if (res.error) throw res.error;
        return res.data;
      }, 2);
      if (!rpc || typeof rpc !== 'object') throw new Error('invalid attendance response');
      data = rpc;
    } catch (e: any) {
      logEvent({
        operation: 'attendance.record',
        phase: 'failed',
        requestId,
        studentRef,
        errorCode: str(e?.code || ''),
        detail: str(e?.message || e).slice(0, 240),
        backendReached: true,
        saved: false,
        deducted: false,
      });
      return json({ error: 'attendance database unavailable', detail: str(e?.message || e), requestId }, 503);
    }

    const results: any[] = Array.isArray(data.results) ? data.results : [];
    for (let i = 0; i < results.length; i++) {
      const meta = metadata[i] || {};
      const validationError = str(meta.validationError || '');
      const source = validationError ? 'edge-validation' : 'database';
      const ok = validationError ? false : results[i] && results[i].ok === true;
      const action = validationError ? '' : str(results[i] && results[i].action || '');
      const deducted = ok && action === 'normal' && results[i].permanent !== true;
      results[i] = {
        ...meta.base,
        ...results[i],
        ok,
        reason: validationError || str(results[i] && results[i].reason || ''),
        code: validationError ? validationCode(validationError) : str(results[i] && results[i].code || ''),
        detail: validationError || str(results[i] && results[i].reason || ''),
        stage: source,
        backendReached: true,
        saved: ok === true,
        deducted: deducted === true,
        mirrorSaved: false,
        controlSource,
        requestId,
        sessionId: str(meta.item && meta.item.sessionId || ''),
        requestedSessionId: str(meta.item && meta.item.requestedSessionId || ''),
        foundSessionId: str(meta.item && meta.item.foundSessionId || ''),
        dbState: str(meta.item && meta.item.dbState || ''),
        reasonCode: str(meta.item && meta.item.reasonCode || ''),
        subscriptionId: str(meta.item && meta.item.subscriptionId || ''),
        periodId: str(meta.item && meta.item.periodId || ''),
      };
    }

    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (!r || !metadata[i]) continue;
      const fields = metadata[i].fields || {};
      fields.recordType = str(r.recordType || fields.type || 'present');
      fields.stateReason = str(r.stateReason || '');
      fields.deducted = r.deducted === true;
      fields.remainingAfter = r.remaining == null ? null : Number(r.remaining);
      fields.sessionId = str(r.sessionId || '');
      metadata[i].fields = fields;
    }

    let mirrorFailures = 0;
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (!r || !r.ok || !metadata[i]) continue;
      if (testRunId) {
        r.mirrorSaved = false;
        continue;
      }
      try {
        await fsCreate('support_attendance', str(r.attendanceId), metadata[i].fields, idToken);
        r.mirrorSaved = true;
      } catch (e: any) {
        mirrorFailures++;
        logEvent({
          operation: 'attendance.mirror',
          phase: 'failed',
          requestId,
          studentRef,
          itemIndex: i,
          errorCode: str(e?.code || e?.status || ''),
          detail: str(e?.message || e).slice(0, 240),
          backendReached: true,
          saved: true,
          deducted: r.action === 'normal' && !r.permanent,
        });
      }
    }

    const summary = data.summary && typeof data.summary === 'object' ? data.summary : {
      total: results.length,
      succeeded: results.filter((r: any) => r && r.ok).length,
      failed: results.filter((r: any) => !r || !r.ok).length,
      deducted: 0,
    };
    logEvent({
      operation: 'batch.completed',
      phase: 'completed',
      requestId,
      studentRef,
      requestReplay: data.idempotent_replay === true,
      controlSource: data.controlSource || '',
      testRunId,
      saved: summary.succeeded || 0,
      deducted: summary.deducted || 0,
      mirrorFailures,
      backendReached: true,
    });
    return json({
      ok: true,
      results,
      summary,
      requestId,
      testRunId,
      isTest: testRunId.length > 0,
      idempotentReplay: data.idempotent_replay === true,
      controlSource: controlSource,
      controlSources,
      backendReached: true,
      serverTime: new Date().toISOString(),
      mirrorFailures,
    });
   } catch (e: any) {
    logEvent({
      operation: 'batch.internal',
      phase: 'failed',
      requestId: str(body.requestId || ''),
      errorCode: str(e?.code || e?.status || ''),
      detail: str(e?.message || e).slice(0, 500),
      backendReached: true,
      saved: false,
      deducted: false,
    });
    return json({ error: 'batch internal error', detail: str(e?.message || e).slice(0, 240), requestId: str(body.requestId || '') }, 500);
   }
  }

  return json({ error: 'unknown action' }, 400);
});
