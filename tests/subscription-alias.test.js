const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let code = fs.readFileSync(path.join(__dirname, '..', 'js', 'subscriptionService.js'), 'utf8');
code += '\n;globalThis.SubscriptionService = SubscriptionService;';
const ctx = { console, Intl, Date, Math, String, Number, Array, Object, JSON, RegExp };
vm.createContext(ctx);
vm.runInContext(code, ctx);
const S = ctx.SubscriptionService;

function row(overrides) {
  const s = Object.assign({
    id: 'SUB-1',
    status: 'active',
    subject_name: 'انجليزية',
    subject_id: 'انجليزية',
    teacher_name: 'كرام اسراء',
    teacher_id: 'SRT-MVB5CUFY',
    start_date: '2026-12-04',
    end_date: '2027-01-03',
    total_sessions: 8,
    months: 1
  }, overrides || {});
  return {
    subscription: s,
    periods: [{
      month_number: 1,
      start_date: s.start_date,
      end_date: s.end_date,
      total_sessions: 8,
      used_sessions: 0
    }]
  };
}

const tests = [
  ['short English subject name matches attendance canonical name', () => {
    const r = S.resolveCheckIn([row()], 'اللغة الإنجليزية', 'كرام اسراء', '2026-12-05');
    assert.ok(r && r.pick && r.pick.allowed);
    assert.strictEqual(r.subscription.subject_id, 'انجليزية');
  }],
  ['English subscription still resolves by id when names differ', () => {
    const r = S.resolveCheckIn([row({ subject_name: 'اللغة الإنجليزية' })], 'اللغة الإنجليزية', 'كرام اسراء', '2026-12-05');
    assert.ok(r && r.pick && r.pick.allowed);
  }],
  ['French alias variant resolves', () => {
    const r = S.resolveCheckIn([row({ subject_name: 'فرنسية', subject_id: 'french', teacher_name: 'حميدي بلقيس', teacher_id: 'T2' })], 'اللغة الفرنسية', 'حميدي بلقيس', '2026-12-05');
    assert.ok(r && r.pick && r.pick.allowed);
  }],
  ['different teacher does not reuse subscription', () => {
    const r = S.resolveCheckIn([row()], 'اللغة الإنجليزية', 'أستاذ آخر', '2026-12-05');
    assert.strictEqual(r, null);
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
