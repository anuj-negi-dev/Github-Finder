function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex gap-2 text-slate-400">
      <span className="text-emerald-400">+</span>
      <span className="text-slate-600 min-w-19.5">{label}</span>
      <span className="text-slate-300">{value}</span>
    </div>
  );
}

export default StatRow;
