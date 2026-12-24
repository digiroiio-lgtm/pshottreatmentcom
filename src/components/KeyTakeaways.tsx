import InlineText from "./InlineText";

export default function KeyTakeaways({ items, heading = "Key takeaways" }: { items: string[]; heading?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="takeaways-heading" data-key-takeaways className="rounded-2xl bg-teal-50 border border-teal-200 p-6">
      <h2 id="takeaways-heading" className="text-lg font-bold text-heading mb-3">{heading}</h2>
      <ul className="space-y-2 text-slate-800">
        {items.map((item) => (
          <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-teal-700 font-bold">•</span><span><InlineText text={item} /></span></li>
        ))}
      </ul>
    </section>
  );
}
