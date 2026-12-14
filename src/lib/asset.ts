/** Prefix public/ asset paths with the optional GitHub Pages base path. */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${p}`
