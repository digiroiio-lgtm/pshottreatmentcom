// Inline links inside content strings: "[anchor text](/path)". Only internal paths are allowed.
export const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Plain text without the link syntax, for schema, metadata and anything that is not rendered as HTML. */
export const stripInline = (text: string) => text.replace(INLINE_LINK, "$1");

/** Markdown for llms.txt: relative links become absolute. */
export const absoluteInline = (text: string, base: string) => text.replace(INLINE_LINK, (_m, label: string, path: string) => `[${label}](${base}${path})`);
