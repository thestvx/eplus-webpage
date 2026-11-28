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
    SELECT regexp_replace(v, '\s*و\s*', 'و', 'g') AS v FROM s6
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
