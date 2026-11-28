CREATE OR REPLACE FUNCTION attendance_match_subject_key(p_name TEXT)
RETURNS TEXT AS $$
  SELECT CASE
    WHEN k ~ '(^| )(ال)?انجليزيه$'
      OR k ~ '(^| )اللغه (ال)?انجليزيه$'
      OR k ~ '(^| )(ال)?انجليزيه اللغه$'
      THEN 'اللغه الانجليزيه'
    WHEN k IN ('رياضيات', 'الرياضيات') THEN 'رياضيات'
    WHEN k IN (
      'العلوم الفيزياييه',
      'الفيزياء',
      'الفيزياءوالتكنولوجيا',
      'العلوم الفيزياييهوالتكنولوجيا'
    ) THEN 'العلوم الفيزياييهوالتكنولوجيا'
    ELSE attendance_match_key(p_name)
  END
  FROM (SELECT attendance_match_raw(p_name) AS k) s;
$$ LANGUAGE sql IMMUTABLE;
