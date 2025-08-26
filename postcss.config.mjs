/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},  // ✅ correct package for Tailwind 4
    autoprefixer: {},
  },
};

export default config;
