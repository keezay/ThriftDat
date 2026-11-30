// ThriftDat palette for the Tailwind CDN. Load this right after the Tailwind script on every page that uses Tailwind.
// Palette from the design file: Crow #1e0912, Bleached Cedar #2b2034, Diplomatic #37435f,
// Winter White #f5ecd1, Hearth #e1caa6, Bay Wharf #74838a
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Agrandir', 'Outfit', 'system-ui', 'sans-serif'] },
      colors: (() => {
        const diplomatic = {50:'#eff1f6',100:'#dfe3ed',200:'#c3cbdc',300:'#9ca8c2',400:'#6f7fa3',500:'#4b5b82',600:'#37435f',700:'#2d374e',800:'#232b3e',900:'#1a2030',950:'#111620'};
        const cedar = {50:'#f4f1f7',100:'#e8e2ee',200:'#d1c6dc',300:'#ad9bc0',400:'#8670a2',500:'#5f4a7c',600:'#44345a',700:'#2b2034',800:'#231a2b',900:'#1b1322',950:'#130c18'};
        const wharf = {50:'#f1f4f5',100:'#e2e8ea',200:'#c7d0d4',300:'#a5b1b7',400:'#74838a',500:'#5f6f77',600:'#4d5b63',700:'#3d4950',800:'#2f393f',900:'#232b30',950:'#171d21'};
        const hearth = {50:'#fbf7ec',100:'#f5ecd1',200:'#ecdcbb',300:'#e1caa6',400:'#cdac7e',500:'#a47f4a',600:'#86653a',700:'#6b502e',800:'#523c23',900:'#3a2a18',950:'#261a0e'};
        const hearthDeep = Object.assign({}, hearth, {500:'#9a7442',600:'#7a5a31'});
        const wine = {50:'#f9eff1',100:'#f1dce1',200:'#e4bcc6',300:'#d093a2',400:'#b86a80',500:'#9b4a62',600:'#7d3a4f',700:'#632e3f',800:'#4a222f',900:'#34171f',950:'#230e14'};
        const warmSlate = {50:'#faf6ea',100:'#f3ecd8',200:'#e6dcc3',300:'#cdc3ae',400:'#a39a8c',500:'#66727a',600:'#505a64',700:'#3d3d4f',800:'#2b2034',900:'#1e0912',950:'#14060c'};
        return {
          white: '#fbf7ea',
          blue: diplomatic, indigo: cedar, violet: cedar, purple: cedar,
          emerald: wharf, teal: wharf, cyan: wharf,
          amber: hearth, orange: hearthDeep,
          rose: wine, pink: wine,
          slate: warmSlate,
        };
      })()
    }
  }
};
