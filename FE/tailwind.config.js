/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      spacing: {
        22: "5.5rem",
      },
      translate: {
        "-40": "-40%",
        "-64": "-64%",
      },
    },
    screens: {
      xsss: "300px",
      xss: "364px",
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
      "3xl": "1700px",
    },
    zIndex: {
      "-1": -1,
      0: 0,
      1: 1,

      // z-index semanticos
      backdrop: 1000,
      dialog: 2000,
      "loader-inner": 3000,
      loader: 4000,
    },
    fontFamily: {
      roboto: ["roboto", "sans-serif"],
      inter: ["Inter", "sans-serif"],
      proxima: ["ProximaNova", "sans-serif"],
      material_outlined: ["Material Symbols Outlined"],
      work_sans: ["Work Sans", "sans-serif"], // Adiciona a fonte "Work Sans"
    },
    fontSize: {
      xss: ["0.625rem"], // 10px
      xs: ["0.75rem"], // 12px
      sm: ["0.875rem"], // 14px
      base: ["1rem"], // 16px
      lg: ["1.125rem"], // 18px
      xl: ["1.25rem"], // 20px
      "2xl": ["1.375rem"], // 22px
      "3xl": ["1.5rem"], // 24px
      "4xl": ["1.875rem"], // 30px
      "5xl": ["2rem"], // 32px
      "6xl": ["2.813rem"], // 45px
      "7xl": ["3.375rem"], // 54px
      xxl: ["4.938rem"], // 79px
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      primary: "#008fc4",
      secondary: "#d6ef48",
      black: "#000000",
      white: "#FFFFFF",
      dark: {
        DEFAULT: "#000000",
        1: "rgb(193,199,206)",
        3: "rgb(65, 72, 77)",
        4: "#0C0E10",
      },
      light: {
        DEFAULT: "#FFFFFF",
        1: "rgb(229,230,235)",
      },
      blue: {
        DEFAULT: "#0064C8",
      },
      yellow: {
        DEFAULT: "#d6ef48",
      },
      orange: {
        DEFAULT: "#F18700",
      },
      green: {
        DEFAULT: "#95C11F",
      },
      red: {
        DEFAULT: "#C11F1F",
      },
      gray: {
        DEFAULT: "#F9F9FC" /*#F9F9FC */,
        1: "#f3f3f6" /*BG2 */,
        2: "#eaeffa", //header
        3: "#f2f3f5", //odd
        4: "#e7e8eb", //even
        5: "#75777A",
        6: "#FFDAD6",
        7: "#71787E",
        8: "#C1C7CE",
        9: "#41484D", //icons
        10: "#DDE3EA",
        11: "#E5E6EB",
      },
      violet: {
        DEFAULT: "#5E5CE6",
      },
    },
    fontWeight: {
      100: 100,
      200: 200,
      300: 300,
      400: 400,
      500: 500,
      600: 600,
      700: 700,
      800: 800,
      900: 900,
      hairline: 100,
      thin: 200,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },
    boxShadow: {
      none: "none",
      DEFAULT: "4px 4px 4px 4px rgba(0, 0, 0, 0.25)",
      base: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
      bottom: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
      side: "4px 4px 16px 0px rgba(0, 0, 0, 0.1)",
      footer: "0px -4px 8px 0px rgba(170, 170, 170, 0.1)",
      inferior: "0px 4px 4px rgba(0, 0, 0, 0.25)",
      center: "0px 1px 4px rgba(0, 0, 0, 0.15)",
      top: "0px -4px 4px 0px rgba(0,0,0,0.15)",
      bottomSolid: "0px 4px 4px 0px #8B8B8B",
    },
    borderRadius: {
      none: "0",
      full: "9999px",

      DEFAULT: "16px",
      1: "1px",
      2: "2px",
      3: "3px",
      4: "4px",
      5: "5px",
      6: "6px",
      7: "7px",
      8: "8px",
      9: "9px",
      10: "10px",
      30: "30px",
    },
    borderWidth: {
      DEFAULT: "1px",
      0: "0",
      2: "2px",
      3: "3px",
      7: "7px",
    },
    container: {
      padding: "3.5rem",
    },
    letterSpacing: {
      1: "1px",
    },
  },
  plugins: [],
};
