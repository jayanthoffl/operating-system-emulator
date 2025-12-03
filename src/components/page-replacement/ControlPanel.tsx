import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, SkipForward, FastForward } from 'lucide-react';

interface ControlPanelProps {
  isRunning: boolean;
  toggleRunning: () => void;
  reset: () => void;
  step: () => void;
  runAll: () => void;
  speed: number;
  setSpeed: (speed: number) => void;
  frameCount: number;
  setFrameCount: (count: number) => void;
  sequenceInput: string;
  onSequenceChange: (input: string) => void;
  isComplete: boolean;
}

export const ControlPanel = ({
  isRunning,
  toggleRunning,
  reset,
  step,
  runAll,
  speed,
  setSpeed,
  frameCount,
  setFrameCount,
  sequenceInput,
  onSequenceChange,
  isComplete,
}: ControlPanelProps) => {
  return (
    <div className="neon-card p-6 space-y-6">
      <h3 className="text-lg font-mono font-semibold text-foreground">
        Controls
      </h3>

      {/* Playback Controls */}
      <div className="flex gap-2 flex-wrap">
        <Button
          onClick={toggleRunning}
          disabled={isComplete}
          className="bg-neon-blue/20 border border-neon-blue text-neon-blue hover:bg-neon-blue/30"
        >
          {isRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
          {isRunning ? 'Pause' : 'Play'}
        </Button>
        <Button
          onClick={step}
          disabled={isRunning || isComplete}
          variant="outline"
          className="border-border hover:border-neon-blue/50"
        >
          <SkipForward className="w-4 h-4 mr-2" />
          Step
        </Button>
        <Button
          onClick={runAll}
          disabled={isRunning}
          variant="outline"
          className="border-border hover:border-neon-blue/50"
        >
          <FastForward className="w-4 h-4 mr-2" />
          Run All
        </Button>
        <Button
          onClick={reset}
          variant="outline"
          className="border-border hover:border-neon-blue/50"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>

      {/* Speed Control */}
      <div>
        <label className="text-sm font-mono text-muted-foreground mb-2 block">
          Speed: {speed}x
        </label>
        <input
          type="range"
          min="0.5"
          max="4"
          step="0.5"
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          className="w-full accent-neon-blue"
        />
      </div>

      {/* Frame Count */}
      <div>
        <label className="text-sm font-mono text-muted-foreground mb-2 block">
          Frame Count: {frameCount}
        </label>
        <input
          type="range"
          min="2"
          max="6"
          step="1"
          value={frameCount}
          onChange={(e) => setFrameCount(parseInt(e.target.value))}
          disabled={isRunning}
          className="w-full accent-neon-blue disabled:opacity-50"
        />
      </div>

      {/* Page Sequence Input */}
      <div>
        <label className="text-sm font-mono text-muted-foreground mb-2 block">
          Page Reference String
        </label>
        <input
          type="text"
          value={sequenceInput}
          onChange={(e) => onSequenceChange(e.target.value)}
          disabled={isRunning}
          placeholder="e.g., 7 0 1 2 0 3 0 4"
          className="w-full px-3 py-2 rounded-lg bg-muted/10 border border-border 
                     text-foreground font-mono text-sm placeholder:text-muted-foreground
                     focus:outline-none focus:border-neon-blue disabled:opacity-50"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Enter page numbers separated by spaces or commas
        </p>
      </div>
    </div>
  );
};
