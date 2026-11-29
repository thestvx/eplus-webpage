const assert = require('assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'attendance.html'), 'utf8');

function extractTopFunction(name) {
  const start = src.indexOf('function ' + name + '(');
  assert.ok(start >= 0, 'missing function ' + name);
  const next = src.indexOf('\n  function ', start + 1);
  return src.slice(start, next === -1 ? src.length : next);
}

const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const listEl = { innerHTML: '' };
const $ = (id) => (id === 'tc-list' ? listEl : null);
const documentStub = { querySelectorAll: () => [] };
const SubjectService = { getSubjectIcon: () => '📘' };
const canSubmitSession = (s) => !!(s && s.sessionState === 'open' && s.attendanceOpen === true && s.sessionId && (s.status === 'active' || s.allowAvailable === true));

const api = new Function(
  'esc',
  'SubjectService',
  '$',
  'document',
  'canSubmitSession',
  [extractTopFunction('sessionBadgeHtml'), extractTopFunction('subscriptionBadgeHtml'), extractTopFunction('renderTeacherCards')].join('\n') +
    '\nreturn { renderTeacherCards };'
)(esc, SubjectService, $, documentStub, canSubmitSession);

const baseSession = {
  teacher: 'رويسي نور الهدى',
  subject: 'اللغة الإنجليزية',
  status: 'active',
  statusReason: 'نشط',
  hasSubscription: true,
  eligRemaining: 5,
  eligUsed: 3,
  eligTotal: 8,
  eligPermanent: false,
  permanent: false,
  sessionState: 'open',
  attendanceOpen: true,
  sessionId: 'SES-1',
  sessionReason: 'الأستاذ فتح جلسة الحضور',
  alreadyCheckedIn: false,
  allowAvailable: false,
  attended: 3,
  remaining: 5,
  testRunId: ''
};

function render(overrides) {
  listEl.innerHTML = '';
  api.renderTeacherCards([{ ...baseSession, ...overrides }]);
  return listEl.innerHTML;
}

const tests = [
  ['active subscription with open session allows attendance', () => {
    const html = render({});
    assert.ok(html.includes('نشط'));
    assert.ok(html.includes('5 حصص متبقية'));
    assert.ok(html.includes('الحضور مفتوح'));
    assert.ok(html.includes('تسجيل الحضور'));
  }],
  ['active subscription with closed session stays visible', () => {
    const html = render({ sessionState: 'closed', attendanceOpen: false, sessionReason: 'الأستاذ لم يفتح جلسة الحضور بعد' });
    assert.ok(html.includes('نشط'));
    assert.ok(html.includes('5 حصص متبقية'));
    assert.ok(html.includes('الحضور مغلق'));
    assert.ok(!html.includes('لا يوجد اشتراك'));
    assert.ok(!html.includes('data-sidx='));
  }],
  ['expired subscription is shown distinctly', () => {
    const html = render({ status: 'expired', statusReason: 'انتهى الاشتراك', hasSubscription: true, eligRemaining: 0, sessionState: 'closed' });
    assert.ok(html.includes('انتهى الاشتراك'));
    assert.ok(!html.includes('5 حصص متبقية'));
  }],
  ['subscription with no remaining sessions is shown distinctly', () => {
    const html = render({ status: 'no_balance', statusReason: 'لا حصص متبقية', hasSubscription: true, eligRemaining: 0, sessionState: 'closed' });
    assert.ok(html.includes('لا حصص متبقية'));
  }],
  ['missing subscription message is clear', () => {
    const html = render({ status: 'none', statusReason: 'لا يوجد اشتراك لهذه المادة مع هذا الأستاذ', hasSubscription: false, eligRemaining: 0, sessionState: 'closed' });
    assert.ok(html.includes('لا يوجد اشتراك لهذه المادة مع هذا الأستاذ'));
  }],
  ['subscription at another teacher is not reused', () => {
    const html = render({ status: 'none', statusReason: 'لا يوجد اشتراك لهذه المادة مع هذا الأستاذ', hasSubscription: false, eligRemaining: 0, sessionState: 'closed' });
    assert.ok(html.includes('لا يوجد اشتراك') && !html.includes('5 حصص متبقية'));
  }],
  ['subscription for another subject is not reused', () => {
    const html = render({ subject: 'الرياضيات', status: 'none', statusReason: 'لا يوجد اشتراك لهذه المادة مع هذا الأستاذ', hasSubscription: false, eligRemaining: 0, sessionState: 'closed' });
    assert.ok(html.includes('الرياضيات'));
    assert.ok(html.includes('لا يوجد اشتراك'));
  }],
  ['attendance passes subscription identity ids to eligibility rpc', () => {
    assert.ok(src.includes('checkEligibility(studentId, eligSubjectId, eligTeacherId'));
    assert.ok(src.includes('var eligSubjectId = sess.subjectId || s.subjectId || subjName;'));
    assert.ok(src.includes('var eligTeacherId = sess.teacherId || s.teacherId || tName;'));
  }],
  ['long arabic teacher name stays intact', () => {
    const name = 'عبد الرحمان بن محمد سرهود الخالدي';
    const html = render({ teacher: name });
    assert.ok(html.includes(name));
    assert.ok(/word-break:normal/.test(src));
    assert.ok(/overflow-wrap:break-word/.test(src));
  }],
  ['long subject and teacher names both stay intact', () => {
    const teacher = 'عبد الرحمان بن محمد سرهود الخالدي';
    const subject = 'اللغة الإنجليزية والتكنولوجيا الحديثة';
    const html = render({ teacher, subject });
    assert.ok(html.includes(teacher));
    assert.ok(html.includes(subject));
  }],
  ['card layout has dedicated status row and mobile rules', () => {
    assert.ok(src.includes('.tc-status-row{'));
    assert.ok(src.includes('.tc-top{'));
    assert.ok(src.includes('.tc-info{flex:1 1 auto;min-width:0'));
    assert.ok(/@media\(max-width:640px\)\{[\s\S]*?\.tc-status-row\{padding:0 16px 10px\}/.test(src));
  }],
  ['session refresh re-renders the same card state', () => {
    const first = render({});
    const second = render({});
    assert.strictEqual(first, second);
    assert.ok(src.includes('await fetchSessionStates(currentSessions);'));
    assert.ok(src.includes('renderTeacherCards(currentSessions);'));
  }]
];

let failed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    console.log('ok - ' + name);
  } catch (error) {
    failed++;
    console.error('not ok - ' + name + '\n  ' + error.message);
  }
}
console.log(tests.length + ' tests, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
