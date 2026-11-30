/* ThriftDat palette mapped onto Tailwind's default color names.
   Existing classes (bg-blue-600, text-slate-500, from-indigo-900, ...) and any
   classes injected by script.js / marketplace.js pick up the theme automatically.
   Load this right after the Tailwind CDN script. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Agrandir', 'Outfit', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        logo: ['Candice', 'Shrikhand', 'Pacifico', 'cursive']
      },
      colors: {
        // Neutrals: warm paper / winter white up to Crow
        slate: {
          50: '#fbf7ea', 100: '#f5ecd1', 200: '#e6d9bb', 300: '#d2c3a2', 400: '#74838a',
          500: '#5f6e76', 600: '#4b5668', 700: '#37435f', 800: '#2b2034', 900: '#1e0912', 950: '#14060c'
        },
        // Primary action color: Diplomatic
        blue: {
          50: '#eef1f6', 100: '#dde3ec', 200: '#c8d1d9', 300: '#a6b2c4', 400: '#74838a',
          500: '#4f5f82', 600: '#37435f', 700: '#2b2034', 800: '#241a2c', 900: '#1e0912'
        },
        // Deep accent: Bleached Cedar / Crow
        indigo: {
          50: '#f1edf3', 100: '#e1d9e6', 200: '#c8bccf', 300: '#a493ae', 400: '#7b6988',
          500: '#4f3f5e', 600: '#2b2034', 700: '#2b2034', 800: '#241a2c', 900: '#1e0912', 950: '#14060c'
        },
        // Admin accent follows the cedar family too
        purple: {
          50: '#f1edf3', 100: '#e1d9e6', 200: '#c8bccf', 300: '#b3a5be', 400: '#8f7e9d',
          500: '#4f3f5e', 600: '#3a2c47', 700: '#2b2034', 800: '#241a2c', 900: '#1e0912'
        },
        // Warm highlight: Hearth
        amber: {
          50: '#fbf4e6', 100: '#f5ecd1', 200: '#e1caa6', 300: '#d6bb92', 400: '#c4a373',
          500: '#a98857', 600: '#8a6d42', 700: '#6e5535'
        },
        // "Free / Donate" green is kept, but muted to sit with the palette
        emerald: {
          50: '#eef4ef', 100: '#dbe8de', 200: '#bcd3c2', 300: '#93b69d', 400: '#6a9777',
          500: '#4b7c5a', 600: '#3b6648', 700: '#30523a', 800: '#274230', 900: '#1d3124'
        },
        campus: {
          50: '#eef1f6', 100: '#dde3ec', 500: '#4f5f82', 600: '#37435f', 700: '#2b2034', 900: '#1e0912'
        }
      }
    }
  }
};
