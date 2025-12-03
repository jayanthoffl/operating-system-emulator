interface StatsDisplayProps {
  hits: number;
  faults: number;
  total: number;
}

export const StatsDisplay = ({ hits, faults, total }: StatsDisplayProps) => {
  const hitRatio = total > 0 ? ((hits / total) * 100).toFixed(1) : '0.0';
  const faultRatio = total > 0 ? ((faults / total) * 100).toFixed(1) : '0.0';

  return (
    <div className="neon-card p-6">
      <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
        Statistics
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/30">
          <div className="text-3xl font-mono font-bold text-green-400">{hits}</div>
          <div className="text-xs font-mono text-green-400/70">Page Hits</div>
          <div className="text-lg font-mono text-green-400 mt-1">{hitRatio}%</div>
        </div>
        <div className="text-center p-4 rounded-lg bg-red-500/10 border border-red-500/30">
          <div className="text-3xl font-mono font-bold text-red-400">{faults}</div>
          <div className="text-xs font-mono text-red-400/70">Page Faults</div>
          <div className="text-lg font-mono text-red-400 mt-1">{faultRatio}%</div>
        </div>
      </div>
    </div>
  );
};
