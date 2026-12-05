const assert = require('assert');
const fs = require('fs');
const path = require('path');

const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'subscriptionService.js'), 'utf8');
const factory = new Function('console', 'fetch', source + '\nreturn SubscriptionService;');
const service = factory({ warn() {}, error() {}, log() {} }, async () => ({ ok: true, json: async () => [] }));

const today = '2026-11-29';
const baseSub = {
  id: 'SUB-TEST',
  status: 'active',
  subject_id: 'math',
  subject_name: 'الرياضيات',
  teacher_id: 'SRT-TEST',
  teacher_name: 'نعورة عبدالباسط',
  start_date: '2026-11-01',
  end_date: '2026-11-30',
  total_sessions: 8,
  months: 1
};
const basePeriod = {
  id: 'SUB-TEST-M1',
  month_number: 1,
  start_date: '2026-11-01',
  end_date: '2026-11-30',
  total_sessions: 8,
  used_sessions: 2
};
const row = (sub = {}, periods = [{ ...basePeriod }]) => ({
  subscription: { ...baseSub, ...sub },
  periods: periods.map(p => ({ ...basePeriod, ...p }))
});

const tests = [
  ['eligibility active maps to active', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'active' }), 'active');
  }],
  ['eligibility no_balance maps to done', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'no_balance' }), 'done');
  }],
  ['eligibility expired maps to expired', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'expired' }), 'expired');
  }],
  ['eligibility not_started maps to upcoming', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'not_started' }), 'upcoming');
  }],
  ['eligibility paused maps to paused', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'paused' }), 'paused');
  }],
  ['eligibility cancelled maps to cancelled', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, { status: 'cancelled' }), 'cancelled');
  }],
  ['permanent stays active even with disallowed eligibility', () => {
    assert.strictEqual(service.subscriptionStatus({ ...baseSub, status: 'permanent' }, today, { status: 'expired' }), 'active');
  }],
  ['legacy status falls back to consumed balance', () => {
    assert.strictEqual(service.subscriptionStatus(baseSub, today, null), 'active');
    assert.strictEqual(service.subscriptionStatus({ ...baseSub, periods: [{ used_sessions: 8 }] }, today, null), 'done');
  }],
  ['resolveCheckIn allows active period with remaining sessions', () => {
    const result = service.resolveCheckIn([row()], 'الرياضيات', 'نعورة عبدالباسط', today);
    assert.ok(result && result.pick && result.pick.allowed === true);
  }],
  ['resolveCheckIn rejects exhausted balance', () => {
    const result = service.resolveCheckIn([row({}, [{ used_sessions: 8 }])], 'الرياضيات', 'نعورة عبدالباسط', today);
    assert.ok(!result || !result.pick || result.pick.allowed !== true);
  }],
  ['resolveCheckIn rejects expired subscription with no remaining sessions', () => {
    const result = service.resolveCheckIn([row({ end_date: '2026-10-30' }, [{ used_sessions: 8, end_date: '2026-10-30' }])], 'الرياضيات', 'نعورة عبدالباسط', today);
    assert.ok(!result || !result.pick || result.pick.allowed !== true);
  }],
  ['resolveCheckIn rejects expired subscription even when sessions remain', () => {
    const result = service.resolveCheckIn([row({ end_date: '2026-10-30' }, [{ used_sessions: 2, end_date: '2026-10-30' }])], 'الرياضيات', 'نعورة عبدالباسط', today);
    assert.ok(!result || !result.pick || result.pick.allowed !== true);
  }],
  ['resolveCheckIn prefers current subscription over expired one with more balance', () => {
    const expired = row({
      id: 'SUB-OLD',
      end_date: '2026-11-30',
      total_sessions: 8
    }, [{ id: 'SUB-OLD-M1', start_date: '2026-11-01', end_date: '2026-11-30', total_sessions: 8, used_sessions: 1 }]);
    const current = row({
      id: 'SUB-CURRENT',
      start_date: '2026-12-01',
      end_date: '2026-12-31',
      total_sessions: 8
    }, [{ id: 'SUB-CURRENT-M1', start_date: '2026-12-01', end_date: '2026-12-31', total_sessions: 8, used_sessions: 6 }]);
    const result = service.resolveCheckIn([expired, current], 'الرياضيات', 'نعورة عبدالباسط', '2026-12-05');
    assert.ok(result && result.pick && result.pick.allowed === true);
    assert.strictEqual(result.subscription.id, 'SUB-CURRENT');
  }],
  ['physics subject alias remains eligible', () => {
    const physics = row({
      status: 'permanent',
      subject_id: 'physics_tech',
      subject_name: 'العلوم الفيزيائية والتكنولوجيا'
    }, []);
    const result = service.resolveCheckIn([physics], 'العلوم الفيزيائية', 'نعورة عبدالباسط', today);
    assert.ok(result && result.pick && result.pick.allowed === true);
  }],
  ['english subject spelling alias resolves from stored ids', () => {
    const english = row({
      subject_id: 'اللغة_الانجليزية',
      subject_name: 'اللغة الانجليزية',
      teacher_id: 'SRT-MWI47BXK',
      teacher_name: 'رويسي نور الهدى'
    });
    const result = service.resolveCheckIn([english], 'اللغة_الانجليزية', 'SRT-MWI47BXK', today);
    assert.ok(result && result.pick && result.pick.allowed === true);
  }],
  ['english subject spelling alias resolves from canonical names', () => {
    const english = row({
      subject_id: 'اللغة_الانجليزية',
      subject_name: 'اللغة الانجليزية',
      teacher_id: 'SRT-MWI47BXK',
      teacher_name: 'رويسي نور الهدى'
    });
    const result = service.resolveCheckIn([english], 'اللغة الإنجليزية', 'رويسي نور الهدى', today);
    assert.ok(result && result.pick && result.pick.allowed === true);
  }],
  ['subscription is not reused for another teacher', () => {
    const english = row({
      subject_id: 'اللغة_الانجليزية',
      subject_name: 'اللغة الانجليزية',
      teacher_id: 'SRT-MWI47BXK',
      teacher_name: 'رويسي نور الهدى'
    });
    const result = service.resolveCheckIn([english], 'اللغة الإنجليزية', 'أستاذ آخر', today);
    assert.ok(!result || !result.pick || result.pick.allowed !== true);
  }],
  ['subscription is not reused for another subject', () => {
    const english = row({
      subject_id: 'اللغة_الانجليزية',
      subject_name: 'اللغة الانجليزية',
      teacher_id: 'SRT-MWI47BXK',
      teacher_name: 'رويسي نور الهدى'
    });
    const result = service.resolveCheckIn([english], 'الرياضيات', 'رويسي نور الهدى', today);
    assert.ok(!result || !result.pick || result.pick.allowed !== true);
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
