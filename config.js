/*
  Vicino – Konfiguration
  ----------------------
  Leer gelassen  = Demo-Modus: alles wird simuliert und bleibt auf diesem Gerät.
  Mit Supabase   = echte Nutzer. Anleitung: ANLEITUNG.md, Schritt 2.

  Der "anon public" Key darf öffentlich sein. Die Datenbank schützt sich selbst
  über die Zugriffsregeln aus supabase/schema.sql.
*/
window.VICINO_CONFIG = {
  supabaseUrl: "",          // z. B. "https://abcdefghijkl.supabase.co"
  supabaseKey: "",          // Project Settings > API > "anon public"
  imprintUrl: "impressum.html",
  privacyUrl: "datenschutz.html",
  termsUrl:   "nutzungsbedingungen.html"
};
