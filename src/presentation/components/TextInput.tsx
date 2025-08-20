type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
};

export default function TextInput({ label, value, onChange, placeholder, type = 'text', error, disabled, autoFocus }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <input
        className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400 ${
          error ? 'border-red-500' : 'border-slate-300'
        }`}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}