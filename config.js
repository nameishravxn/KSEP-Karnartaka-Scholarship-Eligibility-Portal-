// Add your Supabase project URL and public anon key to enable staff tools.
// Never put a Supabase service-role key in this file.
window.SCHOLARSHIP_CONFIG = {
  supabaseUrl: "https://hkswjhjmufqssfculaln.supabase.co",
  supabaseAnonKey: "sb_publishable_hTTg2Zx5UqMqPk1FczFKeg_R0w1BIQq"
};

// Fix for the blank "Scholarship details" page.
// Clicking "View details" changes the address to #detail, and the app then
// reacts to that change by forgetting which scholarship was picked.
// This stops that one reaction so the chosen scholarship stays on screen.
window.addEventListener("hashchange", function (event) {
  if (location.hash === "#detail") {
    event.stopImmediatePropagation();
  }
}, true);
