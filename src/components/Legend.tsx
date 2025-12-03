export const Legend = () => {
  return (
    <div className="neon-border glass-card p-5">
      <h3 className="text-lg font-semibold text-foreground mb-4">Multi-Level Queue Info</h3>
      
      <div className="space-y-4 text-sm">
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Queue Levels</h4>
          <div className="space-y-1.5 text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_hsl(210_100%_50%)]" />
              <span>Q0 - System (Highest Priority)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_hsl(210_100%_60%)]" />
              <span>Q1 - Interactive (Medium Priority)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-muted-foreground" />
              <span>Q2 - Batch (Lowest Priority)</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-border">
          <h4 className="font-medium text-foreground">Scheduling Algorithms</h4>
          <div className="space-y-1.5 text-muted-foreground text-xs">
            <p><span className="font-mono text-foreground">FCFS</span> - First Come First Serve</p>
            <p><span className="font-mono text-foreground">RR</span> - Round Robin (time quantum)</p>
            <p><span className="font-mono text-foreground">SJF</span> - Shortest Job First</p>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-border">
          <h4 className="font-medium text-foreground">How It Works</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Higher priority queues are always served first. A process in Q0 will execute before any process in Q1 or Q2. Each queue can use different scheduling algorithms.
          </p>
        </div>
      </div>
    </div>
  );
};
