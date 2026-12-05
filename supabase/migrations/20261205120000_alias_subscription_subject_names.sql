-- Align subscription eligibility with the subject aliases used by attendance.
-- Some monthly subscriptions were created with short subject names such as
-- "انجليزية" while attendance sends "اللغة الإنجليزية", which made
-- subscription_eligibility return "none" even though the subscription is active.

CREATE OR REPLACE FUNCTION _scn(p TEXT) RETURNS TEXT AS $$
  SELECT CASE
    WHEN _sn(p) IN (
      _sn('اللغة الإنجليزية'),
      _sn('اللغة الانجليزية'),
      _sn('الانجليزية'),
      _sn('انجليزية')
    ) THEN _sn('اللغة الإنجليزية')
    WHEN _sn(p) IN (
      _sn('اللغة الفرنسية'),
      _sn('الفرنسية'),
      _sn('فرنسية')
    ) THEN _sn('اللغة الفرنسية')
    WHEN _sn(p) IN (
      _sn('الرياضيات'),
      _sn('رياضيات'),
      _sn('الرياضيات الادبيين'),
      _sn('رياضيات الادبيين'),
      _sn('الرياضيات (للأدبيين)'),
      _sn('رياضيات (للأدبيين)')
    ) THEN _sn('الرياضيات')
    WHEN _sn(p) IN (
      _sn('علوم الطبيعة والحياة'),
      _sn('علوم الطبيعة و الحياة')
    ) THEN _sn('علوم الطبيعة والحياة')
    WHEN _sn(p) IN (
      _sn('العلوم الفيزيائية'),
      _sn('العلوم الفيزيائية والتكنولوجيا')
    ) THEN _sn('العلوم الفيزيائية')
    ELSE _sn(p)
  END;
$$ LANGUAGE sql IMMUTABLE;
