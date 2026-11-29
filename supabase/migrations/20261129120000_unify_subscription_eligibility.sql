CREATE OR REPLACE FUNCTION _scn(p TEXT) RETURNS TEXT AS $$
  SELECT CASE
    WHEN _sn(p) IN (_sn('العلوم الفيزيائية'), _sn('العلوم الفيزيائية والتكنولوجيا'))
      THEN _sn('العلوم الفيزيائية')
    ELSE _sn(p)
  END;
$$ LANGUAGE sql IMMUTABLE;

CREATE OR REPLACE FUNCTION get_student_subscription(p_student_id TEXT)
RETURNS JSONB AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'subscription', to_jsonb(s),
    'periods', (SELECT COALESCE(jsonb_agg(to_jsonb(p) ORDER BY p.month_number), '[]'::jsonb)
                FROM subscription_periods p WHERE p.subscription_id = s.id AND COALESCE(p.is_test_data, false) = false)
  ) ORDER BY s.created_at DESC), '[]'::jsonb)
  FROM student_subscriptions s
  WHERE s.student_id = p_student_id AND COALESCE(s.is_test_data, false) = false;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp;

CREATE OR REPLACE FUNCTION subscription_eligibility(
  p_student_id TEXT,
  p_subject_id TEXT DEFAULT NULL,
  p_teacher_id TEXT DEFAULT NULL,
  p_subject_name TEXT DEFAULT NULL,
  p_teacher_name TEXT DEFAULT NULL,
  p_date DATE DEFAULT CURRENT_DATE,
  p_subscription_id TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_subject_key TEXT := COALESCE(NULLIF(TRIM(COALESCE(p_subject_id, '')), ''), NULLIF(TRIM(COALESCE(p_subject_name, '')), ''), '');
  v_subject_name_key TEXT := COALESCE(NULLIF(TRIM(COALESCE(p_subject_name, '')), ''), v_subject_key, '');
  v_teacher_key TEXT := COALESCE(NULLIF(TRIM(COALESCE(p_teacher_id, '')), ''), NULLIF(TRIM(COALESCE(p_teacher_name, '')), ''), '');
  v_teacher_name_key TEXT := COALESCE(NULLIF(TRIM(COALESCE(p_teacher_name, '')), ''), v_teacher_key, '');
  r RECORD;
  v_period JSONB;
  v_allowed BOOLEAN := false;
  v_permanent BOOLEAN := false;
  v_status TEXT;
  v_message TEXT;
  v_total INT := 0;
  v_used INT := 0;
  v_remaining INT := 0;
  v_period_total INT;
  v_in_date BOOLEAN;
  v_score NUMERIC;
  v_best_score NUMERIC := -2;
  v_best JSONB;
  v_any_match BOOLEAN := false;
BEGIN
  FOR r IN
    SELECT s.*
      FROM student_subscriptions s
     WHERE s.student_id = p_student_id
       AND COALESCE(s.is_test_data, false) = false
       AND (p_subscription_id IS NULL OR s.id = p_subscription_id)
     ORDER BY s.created_at DESC, s.id DESC
  LOOP
    IF NULLIF(COALESCE(r.subject_id, ''), '') <> ''
       AND r.subject_id <> v_subject_key
       AND (COALESCE(r.subject_name, '') = '' OR _scn(r.subject_name) <> _scn(v_subject_name_key)) THEN
      CONTINUE;
    END IF;
    IF NULLIF(COALESCE(r.teacher_id, ''), '') <> ''
       AND r.teacher_id <> v_teacher_key
       AND (COALESCE(r.teacher_name, '') = '' OR _ncan(r.teacher_name) <> _ncan(v_teacher_name_key)) THEN
      CONTINUE;
    END IF;
    v_any_match := true;

    v_used := COALESCE((SELECT SUM(COALESCE(p.used_sessions, 0))::INT
                         FROM subscription_periods p
                        WHERE p.subscription_id = r.id AND COALESCE(p.is_test_data, false) = false), 0);
    v_period_total := COALESCE((SELECT SUM(COALESCE(p.total_sessions, 8))::INT
                                 FROM subscription_periods p
                                WHERE p.subscription_id = r.id AND COALESCE(p.is_test_data, false) = false), 0);
    v_total := COALESCE(NULLIF(r.total_sessions, 0), NULLIF(v_period_total, 0), COALESCE(NULLIF(r.months, 0), 1) * 8);
    v_permanent := r.status = 'permanent';
    v_allowed := false;
    v_status := 'expired';
    v_message := 'انتهى الاشتراك لهذه المادة';
    v_period := NULL;
    v_remaining := GREATEST(0, v_total - v_used);

    IF v_permanent THEN
      v_allowed := true;
      v_status := 'active';
      v_message := 'نشط';
      v_remaining := 0;
    ELSIF r.status IN ('paused', 'cancelled') THEN
      v_status := r.status;
      v_message := 'غير مفعل أو ملغى';
    ELSE
      SELECT to_jsonb(p) INTO v_period
        FROM subscription_periods p
       WHERE p.subscription_id = r.id
         AND COALESCE(p.is_test_data, false) = false
         AND (NULLIF(p.start_date, '') IS NULL OR NULLIF(p.start_date, '')::date <= p_date)
         AND (NULLIF(p.end_date, '') IS NULL OR NULLIF(p.end_date, '')::date >= p_date)
         AND GREATEST(COALESCE(NULLIF(p.total_sessions, 0), 8) - COALESCE(p.used_sessions, 0), 0) > 0
       ORDER BY NULLIF(p.start_date, '')::date NULLS LAST, p.month_number NULLS LAST
       LIMIT 1;
      IF v_period IS NULL THEN
        SELECT to_jsonb(p) INTO v_period
          FROM subscription_periods p
         WHERE p.subscription_id = r.id
           AND COALESCE(p.is_test_data, false) = false
           AND NULLIF(p.start_date, '') IS NOT NULL
           AND NULLIF(p.start_date, '')::date <= p_date
           AND GREATEST(COALESCE(NULLIF(p.total_sessions, 0), 8) - COALESCE(p.used_sessions, 0), 0) > 0
         ORDER BY NULLIF(p.start_date, '')::date DESC NULLS LAST, p.month_number DESC NULLS LAST
         LIMIT 1;
      END IF;
      IF v_period IS NULL THEN
        SELECT to_jsonb(p) INTO v_period
          FROM subscription_periods p
         WHERE p.subscription_id = r.id
           AND COALESCE(p.is_test_data, false) = false
           AND NULLIF(p.start_date, '') IS NOT NULL
           AND NULLIF(p.start_date, '')::date > p_date
           AND GREATEST(COALESCE(NULLIF(p.total_sessions, 0), 8) - COALESCE(p.used_sessions, 0), 0) > 0
           AND (NULLIF(r.start_date, '') IS NULL OR NULLIF(r.start_date, '')::date <= p_date)
           AND (NULLIF(r.end_date, '') IS NULL OR NULLIF(r.end_date, '')::date >= p_date)
         ORDER BY NULLIF(p.start_date, '')::date ASC, p.month_number ASC
         LIMIT 1;
      END IF;
      IF v_period IS NOT NULL THEN
        v_allowed := true;
        v_status := 'active';
        v_message := 'نشط';
        v_remaining := GREATEST(COALESCE(NULLIF((v_period->>'total_sessions')::INT, 0), 8) - COALESCE((v_period->>'used_sessions')::INT, 0), 0);
      ELSE
        v_in_date := (NULLIF(r.start_date, '') IS NULL OR NULLIF(r.start_date, '')::date <= p_date)
                 AND (NULLIF(r.end_date, '') IS NULL OR NULLIF(r.end_date, '')::date >= p_date);
        IF v_in_date AND v_remaining > 0 THEN
          SELECT to_jsonb(p) INTO v_period
            FROM subscription_periods p
           WHERE p.subscription_id = r.id
             AND COALESCE(p.is_test_data, false) = false
             AND GREATEST(COALESCE(NULLIF(p.total_sessions, 0), 8) - COALESCE(p.used_sessions, 0), 0) > 0
           ORDER BY NULLIF(p.start_date, '')::date NULLS LAST, p.month_number NULLS LAST
           LIMIT 1;
          v_allowed := true;
          v_status := 'active';
          v_message := 'نشط';
        ELSIF NULLIF(r.start_date, '') IS NOT NULL AND NULLIF(r.start_date, '')::date > p_date THEN
          v_status := 'not_started';
          v_message := 'لم يبدأ الاشتراك بعد';
        ELSIF NULLIF(r.end_date, '') IS NOT NULL AND NULLIF(r.end_date, '')::date < p_date THEN
          v_status := 'expired';
          v_message := 'انتهى الاشتراك';
        ELSIF v_total > 0 AND v_used >= v_total THEN
          v_status := 'no_balance';
          v_message := 'لا حصص متبقية';
        END IF;
      END IF;
    END IF;

    v_score := -1;
    IF v_allowed THEN
      v_score := 0;
      IF v_permanent THEN v_score := v_score + 100; END IF;
      IF v_period IS NOT NULL
         AND NULLIF(v_period->>'start_date', '') IS NOT NULL
         AND NULLIF(v_period->>'end_date', '') IS NOT NULL
         AND (v_period->>'start_date')::date <= p_date
         AND (v_period->>'end_date')::date >= p_date THEN
        v_score := v_score + 10;
      END IF;
      v_score := v_score + LEAST(5, COALESCE(v_remaining, 0))::NUMERIC * 0.1;
    END IF;

    IF v_score > v_best_score THEN
      v_best_score := v_score;
      v_best := jsonb_build_object(
        'allowed', v_allowed,
        'status', v_status,
        'message', v_message,
        'subscription_id', r.id,
        'student_id', r.student_id,
        'subject_id', r.subject_id,
        'subject_name', r.subject_name,
        'teacher_id', r.teacher_id,
        'teacher_name', r.teacher_name,
        'start_date', r.start_date,
        'end_date', r.end_date,
        'total_sessions', v_total,
        'used_sessions', v_used,
        'remaining_sessions', CASE WHEN v_permanent THEN NULL ELSE v_remaining END,
        'permanent', v_permanent,
        'period_id', CASE WHEN v_period IS NULL THEN NULL ELSE v_period->>'id' END,
        'period_month', CASE WHEN v_period IS NULL THEN NULL ELSE (v_period->>'month_number')::INT END
      );
    END IF;
  END LOOP;

  IF v_any_match THEN RETURN v_best; END IF;
  RETURN jsonb_build_object(
    'allowed', false,
    'status', 'none',
    'message', 'لا يوجد اشتراك لهذه المادة مع هذا الأستاذ',
    'subscription_id', NULL,
    'student_id', p_student_id,
    'subject_id', p_subject_id,
    'subject_name', COALESCE(p_subject_name, p_subject_id),
    'teacher_id', p_teacher_id,
    'teacher_name', COALESCE(p_teacher_name, p_teacher_id),
    'start_date', NULL,
    'end_date', NULL,
    'total_sessions', 0,
    'used_sessions', 0,
    'remaining_sessions', 0,
    'permanent', false,
    'period_id', NULL,
    'period_month', NULL
  );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public, pg_temp;

CREATE OR REPLACE FUNCTION admin_list_subscriptions_rich(p_admin_uid TEXT)
RETURNS JSONB AS $$
BEGIN
  IF NOT is_admin(p_admin_uid) THEN RAISE EXCEPTION 'unauthorized'; END IF;
  RETURN (SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'subscription', to_jsonb(s),
    'periods', (SELECT COALESCE(jsonb_agg(to_jsonb(p) ORDER BY p.month_number), '[]'::jsonb)
                FROM subscription_periods p WHERE p.subscription_id = s.id),
    'eligibility', public.subscription_eligibility(s.student_id, s.subject_id, s.teacher_id, s.subject_name, s.teacher_name, CURRENT_DATE, s.id)
  ) ORDER BY COALESCE(s.updated_at, s.created_at) DESC), '[]'::jsonb)
            FROM student_subscriptions s
           WHERE COALESCE(s.is_test_data, false) = false);
END; $$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

CREATE OR REPLACE FUNCTION admin_get_subscription_detail(p_admin_uid TEXT, p_subscription_id TEXT)
RETURNS JSONB AS $$
DECLARE
  v_sub JSONB;
  v_periods JSONB;
  v_student JSONB;
BEGIN
  IF NOT is_admin(p_admin_uid) THEN RAISE EXCEPTION 'unauthorized'; END IF;
  SELECT to_jsonb(s) INTO v_sub
    FROM student_subscriptions s
   WHERE s.id = p_subscription_id AND COALESCE(s.is_test_data, false) = false;
  IF v_sub IS NULL THEN RAISE EXCEPTION 'subscription not found'; END IF;
  SELECT COALESCE(jsonb_agg(to_jsonb(p) ORDER BY p.month_number), '[]'::jsonb) INTO v_periods
    FROM subscription_periods p WHERE p.subscription_id = p_subscription_id;
  SELECT to_jsonb(r) INTO v_student FROM registrations r WHERE r.id = v_sub->>'student_id';
  RETURN jsonb_build_object(
    'subscription', v_sub,
    'periods', v_periods,
    'student', v_student,
    'eligibility', public.subscription_eligibility(v_sub->>'student_id', v_sub->>'subject_id', v_sub->>'teacher_id', v_sub->>'subject_name', v_sub->>'teacher_name', CURRENT_DATE, p_subscription_id)
  );
END; $$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

GRANT EXECUTE ON FUNCTION subscription_eligibility(TEXT, TEXT, TEXT, TEXT, TEXT, DATE, TEXT) TO anon, authenticated, service_role;
