/* index.html 用の Tailwind 設定。
   以前 index.html の中にあった tailwind.config（ブラウザで組み立てる Play CDN 用）と同じ内容です。
   index.html で Tailwind のクラスを増やしたり変えたりしたら、このフォルダで
     npm install   （初回だけ）
     npm run build
   を実行して ../../tailwind.css を作り直してください。作り直さないと、新しいクラスは効きません。 */
module.exports = {
  content: {
    relative: true,
    files: ['../../index.html'],
  },
  // JS の中で組み立てているクラス名（notConfiguredMsg の text-${color}/70）は、ファイルを読んでも見つからないので明記する
  safelist: ['text-aurora-blue/70', 'text-aurora-teal/70', 'text-aurora-indigo/70'],
  theme: {
    extend: {
      colors: {
        /* 明るい背景でも読める、青・藍・藤色・浅葱のアクセント（2026-12 に明るい見た目へ）。 */
        aurora: {
          blue:   '#1a5cb8',
          indigo: '#3f5ea8',
          violet: '#6447a8',
          teal:   '#0c7168',
        },
        sumi:   '#2b2f33',
        kinari: '#f6f3ec',
        shu:    '#b7472a',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'shimmer':    'shimmer 8s linear infinite',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
        'fade-in':    'fadeIn 1.5s ease-out forwards',
        'spin-slow':  'spin 1.2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
};
