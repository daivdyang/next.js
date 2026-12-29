// Not a client module on purpose: the root layout (a Server Component) needs
// the script as a plain string, and ThemeContext reuses the storage key.

export const THEME_STORAGE_KEY = 'theme'

// Runs inline in <head> before the first paint, so the page starts in the
// right theme instead of flashing light until React hydrates. Same rules as
// ThemeContext: 'dark' / 'light' are explicit, anything else follows the system.
export const themeScript = `(function () {
  try {
    var theme = localStorage.getItem('${THEME_STORAGE_KEY}');
    var dark = theme === 'dark' || (theme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})()`
