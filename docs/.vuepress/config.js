import { viteBundler } from "@vuepress/bundler-vite";
import { defaultTheme } from "@vuepress/theme-default";
import { defineUserConfig } from "vuepress";

export default defineUserConfig({
  bundler: viteBundler(),
  theme: defaultTheme(),

  lang: "fr-CH",
  title: "Poker API",
  description: "Play poker with friends or bots",

  theme: defaultTheme({
    logo: "/gemini.png",
  }),
});
