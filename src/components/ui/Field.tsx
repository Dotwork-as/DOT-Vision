'use client';

type Props = {
  value: string | number;
  onChange: (value: string) => void;
  type: 'text' | 'number';
  label: string;
  placeholder?: string;
};

export default function Input({
  value,
  onChange,
  type = 'text',
  label,
  placeholder,
}: Props) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-text/70">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full rounded-lg border border-white/10 bg-white/5
          px-3 py-2 text-sm text-text outline-none
          transition-all duration-200
          hover:bg-white/10
          focus:border-primary focus:ring-2 focus:ring-primary/50
        "
      />
    </div>
  );
}