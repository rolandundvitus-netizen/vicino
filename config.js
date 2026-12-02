/*
  Vicino – Konfiguration
  ----------------------
  Leer gelassen  = Demo-Modus: alles wird simuliert und bleibt auf diesem Gerät.
  Mit Supabase   = echte Nutzer. Anleitung: ANLEITUNG.md, Schritt 3.

  Der "anon public" Key darf öffentlich sein. Die Datenbank schützt sich selbst
  über die Zugriffsregeln aus supabase/schema.sql.
  Wichtig: NIE den "service_role"-Key hier eintragen!
*/
window.VICINO_CONFIG = {
  supabaseUrl: "",          // z. B. "https://abcdefghijkl.supabase.co"
  supabaseKey: "",          // Project Settings > API > "anon public"
  // Adresse der Edge Function für die E-Mail an die Eltern (Anleitung: ANLEITUNG-ELTERN-MAIL.md)
  consentUrl: "",           // z. B. "https://abcdefghijkl.supabase.co/functions/v1/eltern-zustimmung"
  imprintUrl: "rechtliches/impressum.html",
  privacyUrl: "rechtliches/datenschutz.html",
  termsUrl:   "rechtliches/nutzungsbedingungen.html"
};
