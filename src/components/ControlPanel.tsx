import { Play, Pause, RotateCcw, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ControlPanelProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onAddProcess: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

export const ControlPanel = ({
  isRunning,
  onToggle,
  onReset,
  onAddProcess,
  speed,
  onSpeedChange,
}: ControlPanelProps) => {
  return (
    <div className="neon-border glass-card p-5">
      <h3 className="text-lg font-semibold text-foreground mb-4">Control Panel</h3>
      
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onToggle}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all",
            "border border-primary/50 hover:border-primary",
            isRunning
              ? "bg-primary/20 text-primary"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? 'Pause' : 'Start'}
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all border border-border hover:border-primary/50 bg-secondary text-foreground hover:bg-secondary/80"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        <button
          onClick={onAddProcess}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all border border-border hover:border-primary/50 bg-secondary text-foreground hover:bg-secondary/80"
        >
          <Plus className="w-4 h-4" />
          Add Process
        </button>
      </div>

      <div className="mt-5 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Simulation Speed</span>
          <span className="font-mono text-sm text-foreground">{speed}x</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="3"
          step="0.5"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>0.5x</span>
          <span>3x</span>
        </div>
      </div>
    </div>
  );
};
