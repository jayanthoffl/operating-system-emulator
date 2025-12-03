import { Process } from '@/types/scheduler';
import { cn } from '@/lib/utils';

interface ProcessCardProps {
  process: Process;
  isRunning?: boolean;
}

export const ProcessCard = ({ process, isRunning }: ProcessCardProps) => {
  const progress = ((process.burstTime - process.remainingTime) / process.burstTime) * 100;

  return (
    <div
      className={cn(
        "neon-border p-3 transition-all duration-300 animate-process",
        isRunning && "neon-border-strong animate-pulse-neon"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-sm font-semibold text-foreground">
          {process.name}
        </span>
        <span className={cn(
          "text-xs px-2 py-0.5 rounded-full font-medium",
          process.status === 'running' && "bg-primary/20 text-primary",
          process.status === 'waiting' && "bg-muted text-muted-foreground",
          process.status === 'completed' && "bg-accent/20 text-accent"
        )}>
          {process.status.toUpperCase()}
        </span>
      </div>
      
      <div className="space-y-1.5 text-xs text-muted-foreground font-mono">
        <div className="flex justify-between">
          <span>Burst:</span>
          <span className="text-foreground">{process.burstTime}ms</span>
        </div>
        <div className="flex justify-between">
          <span>Remaining:</span>
          <span className="text-foreground">{process.remainingTime}ms</span>
        </div>
      </div>

      <div className="mt-3 h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
