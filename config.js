// Public settings only. The anon key is MEANT to be public (protected by RLS).
// NEVER put the service_role key here.
window.CC_CONFIG = {
  SUPABASE_URL: "https://jasnusvpelkwixewttun.supabase.co",       // e.g. https://xxxx.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_EQgSxHYKhv1IfjkiGcF6Sw_D5tSOWiw",  // Project Settings > API > anon public
  GA_ID: "",              // e.g. G-XXXXXXXXXX (optional)
  PLACE_ID: "",           // Google Place ID -> direct "write a review" link (optional)
  MAP_EMBED: ""           // Google Maps > Share > Embed a map > copy the iframe src URL (optional)
};
