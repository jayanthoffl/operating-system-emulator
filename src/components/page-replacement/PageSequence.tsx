interface PageSequenceProps {
  sequence: number[];
  currentStep: number;
  history: { isHit: boolean }[];
}

export const PageSequence = ({ sequence, currentStep, history }: PageSequenceProps) => {
  return (
    <div className="neon-card p-6">
      <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
        Page Reference String
      </h3>
      <div className="flex flex-wrap gap-2">
        {sequence.map((page, index) => {
          const isProcessed = index <= currentStep;
          const result = history[index];
          
          return (
            <div
              key={index}
              className={`
                w-10 h-10 rounded-md flex items-center justify-center
                font-mono text-sm font-semibold transition-all duration-300
                ${index === currentStep 
                  ? 'bg-neon-blue text-background scale-110 neon-glow' 
                  : isProcessed
                    ? result?.isHit
                      ? 'bg-green-500/20 border border-green-500 text-green-400'
                      : 'bg-red-500/20 border border-red-500 text-red-400'
                    : 'bg-muted/20 border border-border text-muted-foreground'
                }
              `}
            >
              {page}
            </div>
          );
        })}
      </div>
      <div className="flex gap-4 mt-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500/20 border border-green-500" />
          <span className="text-muted-foreground">Hit</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500/20 border border-red-500" />
          <span className="text-muted-foreground">Fault</span>
        </div>
      </div>
    </div>
  );
};
