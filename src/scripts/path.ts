/** The page's public path: "/index.html" → "/", "/about.html" → "/about". */
export const publicPath = (url: URL) =>
  url.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
