// Dashboard assistant chat — verifies the dashboard Firebase session (same gate as admin-api:
// admin@epluscenter.com or any account registered in settings/adminAccounts), calls AI provider
// with key from app_secrets. No Supabase mirror/developer account involved.
import { verifyFirebaseToken, bearerToken } from '../_shared/firebase.ts';
const SB = Deno.env.get('SUPABASE_URL')!;
const SR = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
  try {
    const idToken = bearerToken(req);
    const user = await verifyFirebaseToken(idToken);
    if (!user) return json({ ok: false, error: 'unauthorized' }, 401);
    if (user.email !== 'admin@epluscenter.com') {
      const fsRes = await fetch('https://firestore.googleapis.com/v1/projects/eplus-center-39/databases/(default)/documents/settings/adminAccounts', { headers: { Authorization: 'Bearer ' + idToken } });
      if (!fsRes.ok) return json({ ok: false, error: 'forbidden' }, 403);
      const fsDoc = await fsRes.json();
      if (!(fsDoc.fields || {})[user.uid]) return json({ ok: false, error: 'forbidden' }, 403);
    }
    const body = await req.json();
    if (body.action === 'set-key') {
      if (user.email !== 'admin@epluscenter.com') return json({ ok: false, error: 'forbidden' }, 403);
      const r = await fetch(SB + '/rest/v1/app_secrets', { method: 'POST',
        headers: { apikey: SR, Authorization: 'Bearer ' + SR, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({ name: 'AI_API_KEY', value: String(body.key || '') }) });
      return json({ ok: r.ok });
    }
    const { messages } = body;
    const sec = await fetch(SB + '/rest/v1/app_secrets?select=name,value', { headers: { apikey: SR, Authorization: 'Bearer ' + SR } });
    const rows = await sec.json();
    const get = (n: string) => (rows.find((r: any) => r.name === n) || {}).value;
    const key = get('AI_API_KEY'); const model = get('AI_MODEL') || 'gemini-3.5-flash-lite';
    const base = get('AI_BASE_URL') || 'https://generativelanguage.googleapis.com/v1beta/openai';
    if (!key) return json({ ok: false, error: 'AI key not configured yet' });

    // Live centre stats context
    let stats = '';
    try {
      const h = { apikey: SR, Authorization: 'Bearer ' + SR };
      const att = await (await fetch(SB + '/rest/v1/attendance_sessions?select=teacher_name&limit=5000', { headers: h })).json();
      const byT: Record<string, number> = {};
      (att || []).forEach((r: any) => { const t = r.teacher_name || 'غير معروف'; byT[t] = (byT[t] || 0) + 1; });
      const top = Object.entries(byT).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t, c]) => t + ': ' + c).join('، ');
      const regs = await (await fetch(SB + '/rest/v1/program_registrations?select=type,status&limit=5000', { headers: h })).json();
      const byS: Record<string, number> = {};
      (regs || []).forEach((r: any) => { const k = (r.type || '') + '/' + (r.status || ''); byS[k] = (byS[k] || 0) + 1; });
      stats = ' بيانات حقيقية محدثة من قاعدة المركز: ترتيب الأساتذة حسب تسجيلات الحضور (الأكثر أولاً): ' + top + '. التسجيلات حسب النوع/الحالة: ' + JSON.stringify(byS) + '. استعمل هذه الأرقام في جوابك مباشرة، وما تقولش ما عندكش صلاحية.';
    } catch (e) { /* stats optional */ }
    const isDev = user.email === 'admin@epluscenter.com';
    const system = 'أنت مساعد داخل لوحة تحكم مركز E-PLUS التعليمي بالجزائر. تساعد مشرفي الاستقبال والإدارة في مهامهم: التسجيلات، الحضور، الدورات، الدروس الأونلاين. تكلم بالدارجة الجزائرية كيما إنسان حقيقي يخدم معاك في المركز، ماشي روبوت: جاوب على السؤال مباشرة من أول كلمة، بلا مقدمات وبلا تكرار التحية في كل رد، وما تقولش عبارات جاهزة كيما يعطيك الصحة على السؤال ولا مرحبا بيك أخي الكريم. التحية مرة وحدة في أول المحادثة برك إذا لزم. كلامك طبيعي ومختصر ومحترم، كيما زميل في الخدمة يعرف الشغل. جاوب باختصار ووضوح، وإذا ما عرفتش معلومة قولها بصراحة واقترح وين يلقاها في الداشبورد. ' + (isDev ? 'المستخدم هو مطور النظام وله صلاحيات كاملة.' : 'لا تكشف بيانات مالية أو حسابات إدارة.');
    const systemFull = system + stats;
    const r = await fetch(base + '/chat/completions', {
      method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages: [{ role: 'system', content: systemFull }, ...(messages || []).slice(-12)] }),
    });
    const d = await r.json();
    const reply = d.choices?.[0]?.message?.content || '';
    return json({ ok: !!reply, reply, error: reply ? undefined : ('provider '+r.status+': '+JSON.stringify(d).slice(0,220)) });
  } catch (e) { return json({ ok: false, error: String(e) }, 500); }
});
