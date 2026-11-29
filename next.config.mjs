/** Налаштування Next.js
 *  output: 'export'  — збирає звичайні HTML-файли (папка out), які вміє показувати GitHub Pages
 *  basePath          — сайт живе не в корені, а за адресою oleglogunov6.github.io/autoplik
 *  trailingSlash     — сторінка /pl/ стає файлом pl/index.html
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/autoplik',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
