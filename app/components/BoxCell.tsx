export default function BoxCell({ value, onChange }: { value: number | null, onChange: (value: any) => void }) {
  return (
    <textarea
      value={value ?? ""} 
      onChange={onChange}
      className="w-9 h-9 text-center p-1 text-xl bg-gray-100 rounded-xs caret-white resize-none outline-none whitespace-pre font-mono overflow-hidden"
      spellCheck="false"
    />
  );
}