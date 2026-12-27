// Dashboard assistant chat — verifies Supabase session, calls AI provider with key from app_secrets
const SB = Deno.env.get('SUPABASE_URL')!;
const SR = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
  try {
    const auth = req.headers.get('Authorization') || '';
    const token = auth.replace('Bearer ', '');
    const u = await fetch(SB + '/auth/v1/user', { headers: { apikey: SR, Authorization: 'Bearer ' + token } });
    if (!u.ok) return json({ ok: false, error: 'unauthorized' }, 401);
    const user = await u.json();
    const body = await req.json();
    if (body.action === 'set-key') {
      if (user.email !== 'stvxhimself@epluscenter.com') return json({ ok: false, error: 'forbidden' }, 403);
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
    const isDev = user.email === 'stvxhimself@epluscenter.com';
    const system = 'أنت مساعد داخل لوحة تحكم مركز E-PLUS التعليمي بالجزائر. تساعد مشرفي الاستقبال والإدارة في مهامهم: التسجيلات، الحضور، الدورات، الدروس الأونلاين. تكلم بالدارجة الجزائرية المهذبة والرسمية في نفس الوقت: استعمل كلمات جزائرية مفهومة مثل: صحيت، يعطيك الصحة، مرحبا بيك، واش راك، بلا ما تبالغ، وخلي كلامك محترم ومهني كيما موظف استقبال راقي. جاوب باختصار ووضوح، وإذا ما عرفتش معلومة قولها بصراحة واقترح وين يلقاها في الداشبورد. ' + (isDev ? 'المستخدم هو مطور النظام وله صلاحيات كاملة.' : 'لا تكشف بيانات مالية أو حسابات إدارة.');
    const r = await fetch(base + '/chat/completions', {
      method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, ...(messages || []).slice(-12)] }),
    });
    const d = await r.json();
    const reply = d.choices?.[0]?.message?.content || '';
    return json({ ok: !!reply, reply, error: reply ? undefined : ('provider '+r.status+': '+JSON.stringify(d).slice(0,220)) });
  } catch (e) { return json({ ok: false, error: String(e) }, 500); }
});
