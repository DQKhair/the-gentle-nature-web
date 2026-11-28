type Props = {
  count: number;
  active: number;
  label: string;
  onSelect: (index: number) => void;
  className?: string;
};

export function Dots({ count, active, label, onSelect, className = "" }: Props) {
  return (
    <div className={`flex justify-center gap-2 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          aria-label={`${label} ${i + 1}`}
          aria-current={i === active}
          onClick={() => onSelect(i)}
          className={`h-2.5 rounded-full transition-all ${i === active ? "w-8 bg-ink" : "w-2.5 bg-ink/30"}`}
        />
      ))}
    </div>
  );
}
