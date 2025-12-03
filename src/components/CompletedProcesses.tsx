import { Process } from '@/types/scheduler';
import { CheckCircle } from 'lucide-react';

interface CompletedProcessesProps {
  processes: Process[];
}

export const CompletedProcesses = ({ processes }: CompletedProcessesProps) => {
  return (
    <div className="neon-border glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-foreground">Completed</h3>
        <span className="ml-auto text-sm font-mono text-muted-foreground">
          {processes.length} processes
        </span>
      </div>

      <div className="max-h-[200px] overflow-y-auto space-y-2 pr-2">
        {processes.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground text-sm">
            No completed processes yet
          </div>
        ) : (
          processes.map((process) => (
            <div
              key={process.id}
              className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border animate-slide-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_hsl(210_100%_60%)]" />
                <span className="font-mono text-sm text-foreground">{process.name}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                Burst: {process.burstTime}ms
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
