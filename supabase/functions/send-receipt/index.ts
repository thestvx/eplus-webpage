// Supabase Edge Function: send-receipt
// Secrets needed: RESEND_API_KEY, RECEIPT_FROM (e.g. "E-PLUS <noreply@epluscenter.com>")
const TEMPLATE = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>وصل دفع وتأكيد تسجيل — E-PLUS</title>
<style>
@font-face{font-family:'Cairo';src:url('https://epluscenter.com/fonts/thmanyahsans-Regular.woff2') format('woff2');font-weight:400}
@font-face{font-family:'Cairo';src:url('https://epluscenter.com/fonts/thmanyahsans-Bold.woff2') format('woff2');font-weight:700}
@font-face{font-family:'Cairo';src:url('https://epluscenter.com/fonts/thmanyahsans-Black.woff2') format('woff2');font-weight:900}
body{font-family:'Cairo',Tahoma,Arial,sans-serif}
</style></head>
<body style="margin:0;background-color:#1333d1;color:#101828">
<div style="max-width:660px;margin:0 auto;background:#fff">
  <div style="background:#1333d1;padding:38px 44px 30px;text-align:center;border-bottom:4px solid #c8a84b">
    <img src="https://epluscenter.com/schoollogo/schoollogowhite.PNG" alt="E-PLUS" width="190" style="width:280px;max-width:80%;height:auto;display:block;margin:0 auto">
    <div style="color:#c8a84b;font-weight:900;font-size:15px;margin-top:16px">دروس اللغات الأونلاين</div>
    <div style="color:#9db8ff;font-size:13px;margin-top:4px">وصل دفع · تأكيد تسجيل</div>
  </div>
  <div style="padding:40px 44px 6px;text-align:center">
    <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto"><tr><td align="center" valign="middle" width="104" height="104" style="width:104px;height:104px;border:2px dashed #c8a84b;border-radius:50%;text-align:center;vertical-align:middle">
      <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto"><tr><td align="center" valign="middle" width="86" height="86" bgcolor="#1333d1" style="width:86px;height:86px;background:#1333d1;border-radius:50%;text-align:center;vertical-align:middle">
        <img src="https://img.icons8.com/ios-filled/100/ffffff/checkmark--v1.png" width="42" height="42" alt="" style="display:block;margin:0 auto">
      </td></tr></table>
    </td></tr></table>
    <h1 style="font-size:30px;font-weight:900;margin:24px 0 10px">تم تأكيد تسجيلك بنجاح</h1>
    <p style="color:#475467;line-height:2;margin:0;font-size:16px">تحية طيبة <b style="color:#1333d1">{{first_name}}</b>،<br>نؤكد لكم استلام دفعتكم وإتمام تسجيلكم في دروس اللغات الأونلاين لدى مركز <span dir="ltr" style="unicode-bidi:isolate">E-PLUS</span>.</p>
  </div>
  <div style="margin:30px 44px 6px;background:#1333d1;border-radius:20px;padding:26px;text-align:center;color:#fff">
    <div style="opacity:.85;font-weight:700;font-size:14px">رقم التسجيل الخاص بك</div>
    <div dir="ltr" style="font-size:38px;font-weight:900;letter-spacing:4px;color:#e2c46a;margin-top:6px">{{reg_number}}</div>
    <div style="opacity:.85;font-size:13px;margin-top:6px">احتفظ بهذا الرقم واذكره عند التواصل معنا</div>
  </div>
  <div style="margin:30px 44px 0;border-top:2px dashed #d0d5dd;position:relative"></div>
  <div style="padding:26px 44px 4px">
    <div style="font-weight:900;font-size:18px;border-right:4px solid #c8a84b;padding-right:12px;margin-bottom:8px">تفاصيل التسجيل والدفع</div>
    <table dir="rtl" style="width:100%;border-collapse:collapse;font-size:15.5px">
      <tr><td style="padding:14px 4px;color:#475467;border-bottom:1px solid #eaecf0">الاسم الكامل</td><td style="padding:14px 4px;font-weight:900;text-align:left;border-bottom:1px solid #eaecf0">{{full_name}}</td></tr>
      <tr><td style="padding:14px 4px;color:#475467;border-bottom:1px solid #eaecf0">اللغة</td><td style="padding:14px 4px;font-weight:900;text-align:left;border-bottom:1px solid #eaecf0">{{language}}</td></tr>
      <tr><td style="padding:14px 4px;color:#475467;border-bottom:1px solid #eaecf0">المستوى</td><td style="padding:14px 4px;font-weight:900;text-align:left;border-bottom:1px solid #eaecf0">{{level}}</td></tr>
      <tr><td style="padding:14px 4px;color:#475467;border-bottom:1px solid #eaecf0">الباقة</td><td style="padding:14px 4px;font-weight:900;text-align:left;border-bottom:1px solid #eaecf0">{{package}}</td></tr>
      <tr><td style="padding:14px 4px;color:#475467;border-bottom:1px solid #eaecf0">الفوج</td><td style="padding:14px 4px;font-weight:900;text-align:left;border-bottom:1px solid #eaecf0">{{group}}</td></tr>
      <tr><td style="padding:14px 4px;color:#475467">المبلغ المدفوع</td><td style="padding:14px 4px;font-weight:900;font-size:22px;color:#1333d1;text-align:left">{{amount}} دج</td></tr>
    </table>
  </div>
  <div style="padding:26px 44px 38px;text-align:center">
    <a href="https://epluscenter.com/online-courses.html" style="display:inline-block;background:#c8a84b;color:#10131a;font-weight:900;text-decoration:none;padding:16px 42px;border-radius:999px;font-size:16px">صفحة الدروس الأونلاين</a>
    <p style="color:#475467;line-height:2;font-size:14.5px;margin:22px 0 0">سيتواصل معك فريقنا قريباً لتحديد مواعيد حصصك.<br><div style="margin-top:10px"><img src="https://img.icons8.com/ios-filled/100/c8a84b/phone.png" width="18" height="18" alt="" style="vertical-align:-4px"> <span dir="ltr" style="font-weight:700;color:#0b1220">+213 474 431 676</span> &nbsp;·&nbsp; <img src="https://img.icons8.com/ios-filled/100/c8a84b/globe--v1.png" width="18" height="18" alt="" style="vertical-align:-4px"> <a href="https://epluscenter.com" style="color:#1333d1;font-weight:700;text-decoration:none">epluscenter.com</a></div></div>
  <div style="background:#1333d1;color:#9db8ff;text-align:center;padding:26px;font-size:13.5px;line-height:2">
    <span style="color:#fff;font-weight:900">E-PLUS</span> — Education Plus Center<br>
    <span dir="ltr">epluscenter.com</span> · رحلتـــك نحـــو النجـــاح تبدأ من هنـــا
  </div>
</div></body></html>
`;
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const AMOUNTS = { 'الباقة الأساسية': '4,000', 'الباقة المميزة': '7,000', 'الباقة الفردية VIP': '2,500' };
const LANGS = { English: 'الإنجليزية', French: 'الفرنسية', Spanish: 'الإسبانية' };
const LEVELS = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدّم', not_sure: 'غير متأكد' };

Deno.serve(async (req) => {
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type' };
  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const d = await req.json().catch(() => ({}));
    const email = String(d.email || '').trim().toLowerCase();
    const regNumber = String(d.reg_number || '').trim();
    if (!email || !regNumber) return json({ ok: false, error: 'missing email or reg_number' }, 400);

    const sr = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const base = Deno.env.get('SUPABASE_URL');
    if (!sr || !base) return json({ ok: false, error: 'server not configured' }, 500);
    const svc = { apikey: sr, Authorization: 'Bearer ' + sr };

    // Verify against the real registration: only a confirmed online
    // registration whose stored email + registration number match may
    // trigger a receipt, and every printed field comes from that record,
    // never from the caller.
    const q = base + '/rest/v1/program_registrations?select=first_name,last_name,status,extra'
      + '&type=eq.online&status=eq.' + encodeURIComponent('مسجل نهائياً')
      + '&extra->>regNumber=eq.' + encodeURIComponent(regNumber)
      + '&limit=1';
    const lookup = await fetch(q, { headers: svc });
    const rows = await lookup.json().catch(() => []);
    const r = Array.isArray(rows) ? rows[0] : null;
    const e = (r && r.extra) || {};
    if (!r || String(e.email || '').trim().toLowerCase() !== email) {
      return json({ ok: false, error: 'registration not verified' }, 403);
    }

    let html = TEMPLATE;
    const map = {
      first_name: r.first_name || '',
      reg_number: e.regNumber || '',
      full_name: ((r.first_name || '') + ' ' + (r.last_name || '')).trim(),
      language: LANGS[e.langType] || e.langType || '',
      level: e.placementLevel || LEVELS[e.langLevel] || e.langLevel || '—',
      package: e.package || '',
      group: e.group || 'بدون فوج',
      amount: AMOUNTS[e.package] || '',
    };
    for (const [k, v] of Object.entries(map)) html = html.split('{{' + k + '}}').join(esc(v));

    let apiKey = Deno.env.get('RESEND_API_KEY');
    let from = Deno.env.get('RECEIPT_FROM');
    if (!apiKey) {
      const sec = await fetch(base + '/rest/v1/app_secrets?select=name,value', { headers: svc });
      const secrets = await sec.json().catch(() => []);
      for (const row of secrets) { if (row.name === 'RESEND_API_KEY') apiKey = row.value; if (row.name === 'RECEIPT_FROM') from = row.value; }
    }
    if (!apiKey) return json({ ok: false, error: 'email not configured' }, 500);

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: from || 'EPLUS - Online Courses <noreply@mail.epluscenter.com>', to: [email], subject: 'وصل دفع وتأكيد التسجيل — EPLUS Online Courses', html })
    });
    const out = await res.json().catch(() => ({}));
    return json({ ok: res.ok, resend: out }, res.ok ? 200 : 502);
  } catch (err) {
    return json({ ok: false, error: String(err) }, 500);
  }
});
