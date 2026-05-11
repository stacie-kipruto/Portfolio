// Tells TypeScript that importing a .css file as a side-effect is valid.
// Next.js handles CSS imports at build time; this declaration just
// satisfies the TypeScript type-checker in the IDE.
declare module "*.css" {}
