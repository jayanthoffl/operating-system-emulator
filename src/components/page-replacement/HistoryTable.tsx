import { StepResult } from '@/types/pageReplacement';

interface HistoryTableProps {
  history: StepResult[];
  frameCount: number;
}

export const HistoryTable = ({ history, frameCount }: HistoryTableProps) => {
  if (history.length === 0) return null;

  return (
    <div className="neon-card p-6 overflow-x-auto">
      <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
        Execution History
      </h3>
      <table className="w-full text-sm font-mono">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 text-muted-foreground">Step</th>
            <th className="text-left py-2 px-3 text-muted-foreground">Page</th>
            {Array.from({ length: frameCount }).map((_, i) => (
              <th key={i} className="text-center py-2 px-3 text-muted-foreground">
                F{i}
              </th>
            ))}
            <th className="text-center py-2 px-3 text-muted-foreground">Result</th>
          </tr>
        </thead>
        <tbody>
          {history.map((step, index) => (
            <tr 
              key={index} 
              className={`border-b border-border/50 ${
                step.isHit ? 'bg-green-500/5' : 'bg-red-500/5'
              }`}
            >
              <td className="py-2 px-3 text-muted-foreground">{step.step + 1}</td>
              <td className="py-2 px-3 text-neon-blue font-semibold">{step.page}</td>
              {step.frames.map((frame, i) => (
                <td key={i} className="text-center py-2 px-3 text-foreground">
                  {frame !== null ? frame : '-'}
                </td>
              ))}
              <td className="text-center py-2 px-3">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  step.isHit 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {step.isHit ? 'HIT' : 'FAULT'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
