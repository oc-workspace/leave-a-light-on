export function GuideChecklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 rounded-2xl bg-paper-deep px-5 py-3">
      {items.map((item) => (
        <li key={item}>
          <label className="flex min-h-11 items-start gap-3 py-2">
            <input type="checkbox" className="peer mt-2 size-4 shrink-0 accent-sage" />
            <span className="transition-colors duration-300 peer-checked:text-sage">{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
