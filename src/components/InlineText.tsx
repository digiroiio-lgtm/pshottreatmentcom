import Link from "next/link";
import { INLINE_LINK } from "@/lib/inline";

/** Renders "[anchor](/path)" inside a content string as an internal link; other text is unchanged. */
export default function InlineText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <Link key={index} href={match[2]} className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-900">
        {match[1]}
      </Link>,
    );
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
