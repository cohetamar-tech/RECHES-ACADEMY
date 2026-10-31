// Wrapper for tailwindcss-rtl v0.9.0 — compatible with Tailwind v3
// The original plugin uses variants() which was removed in Tailwind v3.
const plugin = require('tailwindcss/plugin');
const paddingUtilities = require('tailwindcss-rtl/src/paddingUtilities');
const marginUtilities = require('tailwindcss-rtl/src/marginUtilities');
const floatUtilities = require('tailwindcss-rtl/src/floatUtilities');
const insetUtilities = require('tailwindcss-rtl/src/insetUtilities');
const clearUtilities = require('tailwindcss-rtl/src/clearUtilities');
const borderRadiusUtilities = require('tailwindcss-rtl/src/borderRadiusUtilities');
const borderWidthUtilities = require('tailwindcss-rtl/src/borderWidthUtilities');
const textAlignUtilities = require('tailwindcss-rtl/src/textAlignUtilities');
const transformOriginUtilities = require('tailwindcss-rtl/src/transformOriginUtilities');
const spaceUtilities = require('tailwindcss-rtl/src/spaceUtilities');
const divideUtilities = require('tailwindcss-rtl/src/divideUtilities');

module.exports = plugin(({ addUtilities, theme }) => {
  addUtilities(paddingUtilities(theme));
  addUtilities(marginUtilities(theme));
  addUtilities(insetUtilities(theme));
  addUtilities(borderRadiusUtilities(theme));
  addUtilities(clearUtilities());
  addUtilities(floatUtilities());
  addUtilities(borderWidthUtilities(theme));
  addUtilities(textAlignUtilities());
  addUtilities(transformOriginUtilities());
  addUtilities(spaceUtilities(theme));
  addUtilities(divideUtilities(theme));
});
