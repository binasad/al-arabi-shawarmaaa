// next/image leaves public paths untouched when the optimizer is off, so the
// base path of a GitHub Pages project site has to be added here.
export const media = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
