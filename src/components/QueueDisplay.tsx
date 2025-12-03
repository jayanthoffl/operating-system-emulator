import { Queue } from '@/types/scheduler';
import { ProcessCard } from './ProcessCard';
import { cn } from '@/lib/utils';

interface QueueDisplayProps {
  queue: Queue;
  runningProcessId?: string;
}

export const QueueDisplay = ({ queue, runningProcessId }: QueueDisplayProps) => {
  return (
    <div className="neon-border glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <span className={cn(
              "w-2 h-2 rounded-full",
              queue.level === 0 && "bg-primary shadow-[0_0_8px_hsl(210_100%_50%)]",
              queue.level === 1 && "bg-accent shadow-[0_0_8px_hsl(210_100%_60%)]",
              queue.level === 2 && "bg-muted-foreground"
            )} />
            {queue.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">{queue.description}</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono px-2 py-1 bg-secondary rounded text-muted-foreground">
            {queue.algorithm}
            {queue.timeQuantum && ` (Q=${queue.timeQuantum}ms)`}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-muted-foreground">Priority Level:</span>
        <div className="flex gap-1">
          {[0, 1, 2].map((level) => (
            <div
              key={level}
              className={cn(
                "w-6 h-1.5 rounded-full transition-all",
                level <= queue.level
                  ? "bg-gradient-to-r from-primary to-accent"
                  : "bg-secondary"
              )}
            />
          ))}
        </div>
        <span className="text-xs font-mono text-foreground">
          {queue.level === 0 ? 'Highest' : queue.level === 1 ? 'Medium' : 'Lowest'}
        </span>
      </div>

      <div className="min-h-[120px]">
        {queue.processes.length === 0 ? (
          <div className="h-[120px] flex items-center justify-center border border-dashed border-border rounded-lg">
            <span className="text-sm text-muted-foreground">Queue Empty</span>
          </div>
        ) : (
          <div className="grid gap-3">
            {queue.processes.map((process) => (
              <ProcessCard
                key={process.id}
                process={process}
                isRunning={process.id === runningProcessId}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-border flex justify-between text-xs text-muted-foreground">
        <span>Processes: {queue.processes.length}</span>
        <span>
          Total Burst: {queue.processes.reduce((acc, p) => acc + p.remainingTime, 0)}ms
        </span>
      </div>
    </div>
  );
};
