import { Algorithm } from '@/types/pageReplacement';

interface AlgorithmSelectorProps {
  algorithm: Algorithm;
  setAlgorithm: (algo: Algorithm) => void;
  disabled: boolean;
}

const algorithms: { value: Algorithm; label: string; description: string }[] = [
  { value: 'FIFO', label: 'FIFO', description: 'First In First Out' },
  { value: 'LRU', label: 'LRU', description: 'Least Recently Used' },
  { value: 'Optimal', label: 'Optimal', description: 'Bélády\'s Algorithm' },
];

export const AlgorithmSelector = ({ algorithm, setAlgorithm, disabled }: AlgorithmSelectorProps) => {
  return (
    <div className="neon-card p-6">
      <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
        Algorithm
      </h3>
      <div className="flex flex-col gap-2">
        {algorithms.map((algo) => (
          <button
            key={algo.value}
            onClick={() => setAlgorithm(algo.value)}
            disabled={disabled}
            className={`
              p-3 rounded-lg text-left transition-all duration-200
              font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed
              ${algorithm === algo.value
                ? 'bg-neon-blue/20 border-2 border-neon-blue text-neon-blue'
                : 'bg-muted/10 border border-border text-muted-foreground hover:border-neon-blue/50'
              }
            `}
          >
            <div className="font-semibold">{algo.label}</div>
            <div className="text-xs opacity-70">{algo.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
