BEGIN;

UPDATE tenants
   SET name = 'Waguri LMS'
 WHERE slug = 'lms' AND name = 'NerdResolve LMS'
   AND logo_light_url IS NULL AND logo_dark_url IS NULL
   AND favicon_url IS NULL AND brand_color IS NULL
   AND mail_from_name IS NULL AND mail_from_email IS NULL;

COMMIT;
