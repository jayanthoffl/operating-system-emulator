import { PageFrame } from '@/types/pageReplacement';

interface PageFramesProps {
  frames: PageFrame[];
  frameCount: number;
}

export const PageFrames = ({ frames, frameCount }: PageFramesProps) => {
  const displayFrames = frames.length > 0 
    ? frames 
    : Array(frameCount).fill({ pageNumber: null });

  return (
    <div className="neon-card p-6">
      <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
        Memory Frames
      </h3>
      <div className="flex gap-4 justify-center">
        {displayFrames.map((frame, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">
              Frame {index}
            </span>
            <div className={`
              w-20 h-20 rounded-lg flex items-center justify-center
              font-mono text-2xl font-bold transition-all duration-300
              ${frame.pageNumber !== null 
                ? 'bg-neon-blue/20 border-2 border-neon-blue text-neon-blue neon-glow' 
                : 'bg-muted/20 border-2 border-border text-muted-foreground'
              }
            `}>
              {frame.pageNumber !== null ? frame.pageNumber : '-'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
