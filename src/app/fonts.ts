import localFont from "next/font/local";

export const lora = localFont({
  src: [
    {
      path: "./fonts/Lora-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-lora",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
});

export const loraAccents = localFont({
  src: [
    {
      path: "./fonts/Lora-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/Lora-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-lora-accents",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const instrumentSans = localFont({
  src: [
    {
      path: "./fonts/InstrumentSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-instrument-sans",
  display: "swap",
  preload: true,
  fallback: ["Arial", "sans-serif"],
});
