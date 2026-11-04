import { Roboto, Roboto_Mono } from "next/font/google";

/**
 * Roboto is loaded as the full variable font (wght 100–900) and opts into the
 * additional `wdth` axis (75–100). This is what makes Tailwind's
 * `font-stretch-condensed` (font-stretch: 75%) actually render: a condensed
 * face only exists if the loaded @font-face declares a width range. Loading a
 * single static weight emits `font-stretch: 100%` only, so font-stretch is
 * silently ignored by the browser.
 *
 * Note: when `axes` is set, next/font requires `weight: "variable"`.
 */
const roboto = Roboto({
  weight: "variable",
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-roboto",
});

/**
 * Roboto Mono — used for code, technical labels and monospaced paragraphs.
 *
 * Loaded as the variable font (wght 100–700; the family has no width axis).
 * Loaded as `variable` rather than a fixed weight list so any weight utility
 * (`font-light`, `font-medium`, `font-bold`, …) interpolates the real axis
 * instead of being synthetically bolded. Requires `style: ["normal","italic"]`
 * to get real italics, since a variable font's axes do not cover slant.
 */
const robotoMono = Roboto_Mono({
  weight: "variable",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});

/**
 * Space-separated CSS variable class names for the site fonts.
 *
 * Apply to the `<html>` element (see src/app/layout.tsx) — NOT `<body>`. The
 * Tailwind theme tokens in src/app/globals.css are declared on `:root` and
 * reference these variables, and a custom property is substituted on the
 * element that declares it. On `<body>` the tokens sit above the variables in
 * the tree and resolve to nothing, so `font-sans`/`font-mono` silently compute
 * to an empty font-family.
 */
export const fontVariables = `${roboto.variable} ${robotoMono.variable}`;
