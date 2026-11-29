CREATE OR REPLACE FUNCTION _subj_key(p TEXT) RETURNS TEXT AS $$
  SELECT translate(regexp_replace(lower(COALESCE(p, '')), '[\s_ـ]+', '', 'g'), 'أإآ', 'ااا');
$$ LANGUAGE sql IMMUTABLE;

CREATE OR REPLACE FUNCTION _scn(p TEXT) RETURNS TEXT AS $$
  SELECT CASE
    WHEN _subj_key(p) IN (_subj_key('العلوم الفيزيائية'), _subj_key('العلوم الفيزيائية والتكنولوجيا'))
      THEN _subj_key('العلوم الفيزيائية')
    ELSE _subj_key(p)
  END;
$$ LANGUAGE sql IMMUTABLE;
