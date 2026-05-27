'use client';

type Option = {
  label: string;
  value: string;
};

type Props = {
  value: string;
  onChange: (value: any) => void;
  options: Option[];
  label?: string;
};

export default function Select({ value, onChange, options, label }: Props) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-text/70">{label}</label>
      )}

      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
          w-full rounded-lg border border-white/10 bg-white/5
          px-3 py-2 text-sm text-text outline-none
          transition-all duration-200
          hover:bg-white/10
          focus:border-primary focus:ring-2 focus:ring-primary/50
          "
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-background text-text"
            >
              {opt.label}
            </option>
          ))}
        </select>

        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text/50">
          ▾
        </span>
      </div>
    </div>
  );
}
