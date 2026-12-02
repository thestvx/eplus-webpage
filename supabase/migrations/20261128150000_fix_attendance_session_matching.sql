ALTER TABLE attendance_control_state ADD COLUMN IF NOT EXISTS subject_id TEXT DEFAULT '';
ALTER TABLE attendance_control_state ADD COLUMN IF NOT EXISTS is_test BOOLEAN DEFAULT false;
ALTER TABLE attendance_control_state ADD COLUMN IF NOT EXISTS test_run_id TEXT DEFAULT '';

CREATE OR REPLACE FUNCTION attendance_match_raw(p_name TEXT)
RETURNS TEXT AS $$
  WITH s0 AS (
    SELECT trim(COALESCE(p_name, '')) AS v
  ),
  s1 AS (
    SELECT regexp_replace(v, '[ًٌٍَُِّْٰـ]', '', 'g') AS v FROM s0
  ),
  s2 AS (
    SELECT regexp_replace(v, 'نصبة\s+فاطمة\s+الزهراء', 'نصبة فاطمة', 'g') AS v FROM s1
  ),
  s3 AS (
    SELECT regexp_replace(v, 'خادم\s+الله\s+نور\s+الهدى', 'خادم الله نور', 'g') AS v FROM s2
  ),
  s4 AS (
    SELECT regexp_replace(v, 'علالي', 'علال', 'g') AS v FROM s3
  ),
  s5 AS (
    SELECT regexp_replace(v, 'عبد\s+الرحمان', 'عبدالرحمان', 'g') AS v FROM s4
  ),
  s6 AS (
    SELECT regexp_replace(v, 'عبد\s+ال', 'عبدال', 'g') AS v FROM s5
  ),
  s7 AS (
    SELECT regexp_replace(v, '\s+و\s+', 'و', 'g') AS v FROM s6
  ),
  s8 AS (
    SELECT regexp_replace(v, '[أإآ]', 'ا', 'g') AS v FROM s7
  ),
  s9 AS (
    SELECT regexp_replace(v, '[ىئ]', 'ي', 'g') AS v FROM s8
  ),
  s10 AS (
    SELECT regexp_replace(v, 'ؤ', 'و', 'g') AS v FROM s9
  ),
  s11 AS (
    SELECT regexp_replace(v, 'ة', 'ه', 'g') AS v FROM s10
  )
  SELECT lower(regexp_replace(v, '\s+', ' ', 'g')) FROM s11;
$$ LANGUAGE sql IMMUTABLE;

CREATE OR REPLACE FUNCTION attendance_match_key(p_name TEXT)
RETURNS TEXT AS $$
  SELECT string_agg(w, ' ' ORDER BY w)
    FROM regexp_split_to_table(attendance_match_raw(p_name), '\s+') AS w
   WHERE w <> '';
$$ LANGUAGE sql IMMUTABLE;

CREATE OR REPLACE FUNCTION attendance_match_subject_key(p_name TEXT)
RETURNS TEXT AS $$
  SELECT CASE
    WHEN k ~ '(^| )(ال)?انجليزيه$'
      OR k ~ '(^| )اللغه (ال)?انجليزيه$'
      OR k ~ '(^| )(ال)?انجليزيه اللغه$'
      THEN 'اللغه الانجليزيه'
    WHEN k IN ('فرنسية', 'الفرنسية', 'اللغة الفرنسية', 'اللغه الفرنسيه', 'فرنسيه', 'الفرنسيه')
      OR k ~ '(^| )اللغه (ال)?فرنسيه$'
      THEN 'اللغة الفرنسية'
    WHEN k IN ('رياضيات', 'الرياضيات', 'الرياضيات الادبيين', 'رياضيات الادبيين', 'الرياضيات (للأدبيين)', 'رياضيات (للأدبيين)', 'الرياضياتالادبيين')
      THEN 'رياضيات'
    WHEN k IN ('علوم الطبيعة والحياة', 'علوم الطبيعة و الحياة')
      THEN 'علوم الطبيعة والحياة'
    ELSE attendance_match_key(p_name)
  END
  FROM (SELECT attendance_match_raw(p_name) AS k) s;
$$ LANGUAGE sql IMMUTABLE;

CREATE OR REPLACE FUNCTION get_attendance_control_state(p_date TEXT)
RETURNS JSONB AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', id,
    'date', date,
    'teacherName', teacher_name,
    'subjectName', subject_name,
    'teacherId', teacher_id,
    'subjectId', subject_id,
    'isOpen', is_open,
    'isTest', is_test,
    'testRunId', COALESCE(test_run_id, ''),
    'openedAt', opened_at,
    'closedAt', closed_at,
    'updatedAt', updated_at
  ) ORDER BY updated_at DESC), '[]'::jsonb)
  FROM attendance_control_state
  WHERE date = p_date;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp;

REVOKE ALL ON FUNCTION get_attendance_control_state(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION get_attendance_control_state(TEXT) TO service_role;

CREATE OR REPLACE FUNCTION attendance_find_open_session(
  p_date TEXT,
  p_teacher_id TEXT DEFAULT '',
  p_teacher_name TEXT DEFAULT '',
  p_subject_id TEXT DEFAULT '',
  p_subject_name TEXT DEFAULT '',
  p_session_id TEXT DEFAULT '',
  p_test_run_id TEXT DEFAULT ''
)
RETURNS attendance_control_state
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_row attendance_control_state%ROWTYPE;
  v_date TEXT := trim(COALESCE(p_date, ''));
  v_teacher_id TEXT := trim(COALESCE(p_teacher_id, ''));
  v_teacher_name TEXT := trim(COALESCE(p_teacher_name, ''));
  v_subject_id TEXT := trim(COALESCE(p_subject_id, ''));
  v_subject_name TEXT := trim(COALESCE(p_subject_name, ''));
  v_session_id TEXT := trim(COALESCE(p_session_id, ''));
  v_test_run_id TEXT := trim(COALESCE(p_test_run_id, ''));
BEGIN
  IF v_date = '' THEN
    RETURN NULL;
  END IF;

  IF v_session_id <> '' THEN
    SELECT * INTO v_row
      FROM attendance_control_state
     WHERE id = v_session_id
       AND date = v_date
       AND is_open IS TRUE
       AND COALESCE(test_run_id, '') = v_test_run_id;
    RETURN v_row;
  END IF;

  SELECT * INTO v_row
    FROM attendance_control_state
   WHERE date = v_date
     AND is_open IS TRUE
     AND COALESCE(test_run_id, '') = v_test_run_id
     AND (
       (v_teacher_name <> '' AND attendance_match_key(teacher_name) = attendance_match_key(v_teacher_name))
       OR (v_teacher_id <> '' AND COALESCE(teacher_id, '') = v_teacher_id)
     )
     AND (
       (v_subject_name <> '' AND attendance_match_subject_key(subject_name) = attendance_match_subject_key(v_subject_name))
       OR (v_subject_id <> '' AND COALESCE(subject_id, '') = v_subject_id)
       OR (v_subject_name = '' AND v_subject_id = '' AND COALESCE(subject_name, '') = '')
     )
   ORDER BY COALESCE(NULLIF(opened_at, ''), updated_at::text) DESC,
            updated_at DESC,
            id DESC
   LIMIT 1;
  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION attendance_find_open_session(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION attendance_find_open_session(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO service_role;

CREATE OR REPLACE FUNCTION attendance_find_open_session(
  p_date TEXT,
  p_teacher_id TEXT,
  p_teacher_name TEXT,
  p_subject_id TEXT,
  p_subject_name TEXT,
  p_session_id TEXT
)
RETURNS attendance_control_state
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT * FROM attendance_find_open_session($1, $2, $3, $4, $5, $6, '');
$$;

REVOKE ALL ON FUNCTION attendance_find_open_session(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION attendance_find_open_session(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO service_role;

CREATE OR REPLACE FUNCTION attendance_session_state(
  p_date TEXT,
  p_teacher_id TEXT DEFAULT '',
  p_teacher_name TEXT DEFAULT '',
  p_subject_id TEXT DEFAULT '',
  p_subject_name TEXT DEFAULT '',
  p_session_id TEXT DEFAULT '',
  p_test_run_id TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_open attendance_control_state%ROWTYPE;
  v_any attendance_control_state%ROWTYPE;
  v_other_teacher BOOLEAN := false;
  v_other_subject BOOLEAN := false;
  v_code TEXT;
  v_reason TEXT;
  v_matched_by TEXT;
  v_date TEXT := trim(COALESCE(p_date, ''));
  v_teacher_id TEXT := trim(COALESCE(p_teacher_id, ''));
  v_teacher_name TEXT := trim(COALESCE(p_teacher_name, ''));
  v_subject_id TEXT := trim(COALESCE(p_subject_id, ''));
  v_subject_name TEXT := trim(COALESCE(p_subject_name, ''));
  v_session_id TEXT := trim(COALESCE(p_session_id, ''));
  v_test_run_id TEXT := trim(COALESCE(p_test_run_id, ''));
  v_checked_at TEXT := to_char(now() AT TIME ZONE 'Africa/Algiers', 'YYYY-MM-DD HH24:MI:SS');
BEGIN
  v_open := attendance_find_open_session(
    v_date, v_teacher_id, v_teacher_name, v_subject_id, v_subject_name, v_session_id, v_test_run_id
  );

  IF v_open.id IS NOT NULL THEN
    v_matched_by := CASE
      WHEN v_session_id <> '' THEN 'session-id'
      WHEN v_teacher_id <> '' AND v_teacher_name <> '' THEN 'teacher-id-or-name+subject'
      WHEN v_teacher_id <> '' THEN 'teacher-id+subject'
      ELSE 'teacher-name+subject'
    END;
    RETURN jsonb_build_object(
      'ok', true,
      'open', true,
      'dbState', 'open',
      'code', 'ATTENDANCE_OPEN',
      'reason', 'الأستاذ فتح جلسة الحضور',
      'matchedBy', v_matched_by,
      'date', v_open.date,
      'sessionId', v_open.id,
      'foundSessionId', v_open.id,
      'requestedSessionId', v_session_id,
      'teacherId', v_open.teacher_id,
      'teacherName', v_open.teacher_name,
      'subjectId', v_open.subject_id,
      'subjectName', v_open.subject_name,
      'isTest', v_open.is_test,
      'testRunId', COALESCE(v_open.test_run_id, ''),
      'checkedAt', v_checked_at
    );
  END IF;

  SELECT * INTO v_any
    FROM attendance_control_state
   WHERE date = v_date
     AND COALESCE(test_run_id, '') = v_test_run_id
     AND (
       (v_teacher_name <> '' AND attendance_match_key(teacher_name) = attendance_match_key(v_teacher_name))
       OR (v_teacher_id <> '' AND COALESCE(teacher_id, '') = v_teacher_id)
     )
     AND (
       (v_subject_name <> '' AND attendance_match_subject_key(subject_name) = attendance_match_subject_key(v_subject_name))
       OR (v_subject_id <> '' AND COALESCE(subject_id, '') = v_subject_id)
       OR (v_subject_name = '' AND v_subject_id = '' AND COALESCE(subject_name, '') = '')
     )
   ORDER BY updated_at DESC, id DESC
   LIMIT 1;

  IF (v_teacher_id <> '' OR v_teacher_name <> '') AND v_subject_name <> '' THEN
    SELECT EXISTS (
      SELECT 1
        FROM attendance_control_state
       WHERE date = v_date
         AND is_open IS TRUE
         AND COALESCE(test_run_id, '') = v_test_run_id
         AND attendance_match_subject_key(subject_name) = attendance_match_subject_key(v_subject_name)
         AND NOT (
           (v_teacher_name <> '' AND attendance_match_key(teacher_name) = attendance_match_key(v_teacher_name))
           OR (v_teacher_id <> '' AND COALESCE(teacher_id, '') = v_teacher_id)
         )
    ) INTO v_other_teacher;
  END IF;

  IF v_teacher_id <> '' OR v_teacher_name <> '' THEN
    SELECT EXISTS (
      SELECT 1
        FROM attendance_control_state
       WHERE date = v_date
         AND is_open IS TRUE
         AND COALESCE(test_run_id, '') = v_test_run_id
         AND (
           (v_teacher_name <> '' AND attendance_match_key(teacher_name) = attendance_match_key(v_teacher_name))
           OR (v_teacher_id <> '' AND COALESCE(teacher_id, '') = v_teacher_id)
         )
         AND COALESCE(subject_name, '') <> ''
         AND attendance_match_subject_key(subject_name) <> attendance_match_subject_key(v_subject_name)
    ) INTO v_other_subject;
  END IF;

  IF v_session_id <> '' AND EXISTS (
    SELECT 1 FROM attendance_control_state
     WHERE id = v_session_id
       AND date = v_date
       AND is_open IS NOT TRUE
       AND COALESCE(test_run_id, '') = v_test_run_id
  ) THEN
    v_code := 'SESSION_CLOSED';
    v_reason := 'الجلسة المطلوبة مغلقة في قاعدة البيانات';
  ELSIF v_any.id IS NOT NULL AND v_any.is_open IS NOT TRUE THEN
    v_code := 'ATTENDANCE_CLOSED';
    v_reason := 'الجلسة مغلقة في قاعدة البيانات';
  ELSIF v_other_teacher THEN
    v_code := 'TEACHER_ID_MISMATCH';
    v_reason := 'معرف الأستاذ لا يطابق الجلسة المفتوحة';
  ELSIF v_other_subject THEN
    v_code := 'SUBJECT_MISMATCH';
    v_reason := 'المادة لا تطابق الجلسة المفتوحة';
  ELSE
    v_code := 'NO_OPEN_SESSION';
    v_reason := 'الأستاذ لم يفتح جلسة الحضور بعد';
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'open', false,
    'dbState', CASE WHEN v_any.id IS NOT NULL AND v_any.is_open IS NOT TRUE THEN 'closed' ELSE 'none' END,
    'code', v_code,
    'reason', v_reason,
    'matchedBy', '',
    'date', v_date,
    'sessionId', '',
    'foundSessionId', COALESCE(v_any.id, ''),
    'requestedSessionId', v_session_id,
    'teacherId', v_teacher_id,
    'teacherName', COALESCE(v_any.teacher_name, v_teacher_name),
    'subjectId', v_subject_id,
    'subjectName', COALESCE(v_any.subject_name, v_subject_name),
    'isTest', v_test_run_id <> '',
    'testRunId', v_test_run_id,
    'checkedAt', v_checked_at
  );
END;
$$;

REVOKE ALL ON FUNCTION attendance_session_state(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION attendance_session_state(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO service_role;

CREATE OR REPLACE FUNCTION attendance_session_state(
  p_date TEXT,
  p_teacher_id TEXT,
  p_teacher_name TEXT,
  p_subject_id TEXT,
  p_subject_name TEXT,
  p_session_id TEXT
)
RETURNS JSONB
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT attendance_session_state($1, $2, $3, $4, $5, $6, '');
$$;

REVOKE ALL ON FUNCTION attendance_session_state(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION attendance_session_state(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO service_role;
