import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        headline: ["Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        // Display hierarchy - hero name (bold, prominent but not overwhelming)
        "display-xl": [
          "56px",
          { lineHeight: "64px", letterSpacing: "-0.035em", fontWeight: "700" }
        ],
        "display-lg": [
          "44px",
          { lineHeight: "52px", letterSpacing: "-0.03em", fontWeight: "700" }
        ],
        // Section headings (clear hierarchy, muted underline style)
        "headline-lg": [
          "26px",
          { lineHeight: "34px", letterSpacing: "-0.015em", fontWeight: "600" }
        ],
        "headline-md": [
          "21px",
          { lineHeight: "29px", fontWeight: "600" }
        ],
        "headline-sm": [
          "17px",
          { lineHeight: "25px", fontWeight: "600" }
        ],
        // Body text (comfortable reading sizes)
        "body-lg": [
          "16px",
          { lineHeight: "26px", fontWeight: "400" }
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", fontWeight: "400" }
        ],
        "body-sm": [
          "13px",
          { lineHeight: "20px", fontWeight: "400" }
        ],
        // Labels and tags (mono font for technical feel)
        "label-mono": [
          "11px",
          { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }
        ],
        "label-sm-mono": [
          "10px",
          { lineHeight: "14px", letterSpacing: "0.04em", fontWeight: "500" }
        ],
      },
    },
  },
  plugins: [],
};

export default config;