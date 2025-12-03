import { Process } from '@/types/scheduler';
import { Cpu } from 'lucide-react';

interface CPUDisplayProps {
  currentProcess: Process | null;
  timeElapsed: number;
}

export const CPUDisplay = ({ currentProcess, timeElapsed }: CPUDisplayProps) => {
  return (
    <div className="neon-border-strong glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
          <Cpu className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">CPU</h3>
          <p className="text-xs text-muted-foreground">Processing Unit</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-secondary/50 rounded-lg border border-border">
          {currentProcess ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Running:</span>
                <span className="font-mono font-semibold text-primary neon-text">
                  {currentProcess.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Queue Level:</span>
                <span className="font-mono text-foreground">Q{currentProcess.queueLevel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Remaining:</span>
                <span className="font-mono text-foreground">{currentProcess.remainingTime}ms</span>
              </div>
              
              <div className="mt-2">
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-100 animate-pulse-neon"
                    style={{
                      width: `${((currentProcess.burstTime - currentProcess.remainingTime) / currentProcess.burstTime) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <span className="text-muted-foreground">Idle</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
          <span className="text-sm text-muted-foreground">Time Elapsed:</span>
          <span className="font-mono text-lg font-semibold text-foreground">
            {timeElapsed}<span className="text-xs text-muted-foreground ml-1">ms</span>
          </span>
        </div>
      </div>
    </div>
  );
};
