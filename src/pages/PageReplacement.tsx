import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageReplacement } from '@/hooks/usePageReplacement';
import { PageFrames } from '@/components/page-replacement/PageFrames';
import { PageSequence } from '@/components/page-replacement/PageSequence';
import { AlgorithmSelector } from '@/components/page-replacement/AlgorithmSelector';
import { StatsDisplay } from '@/components/page-replacement/StatsDisplay';
import { ControlPanel } from '@/components/page-replacement/ControlPanel';
import { HistoryTable } from '@/components/page-replacement/HistoryTable';

const PageReplacement = () => {
  const {
    algorithm,
    setAlgorithm,
    frameCount,
    setFrameCount,
    pageSequence,
    updateSequence,
    simulation,
    isRunning,
    speed,
    setSpeed,
    toggleRunning,
    reset,
    step,
    runAll,
  } = usePageReplacement();

  const [sequenceInput, setSequenceInput] = useState(pageSequence.join(' '));

  const handleSequenceChange = (input: string) => {
    setSequenceInput(input);
    updateSequence(input);
  };

  const isComplete = simulation.currentStep >= pageSequence.length - 1;
  const processedCount = simulation.currentStep + 1;

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-mono font-bold text-foreground">
            Page Replacement <span className="text-neon-blue neon-text">Visualizer</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            FIFO • LRU • Optimal Algorithm Simulation
          </p>
          <Link to="/" className="inline-block text-sm font-mono text-neon-blue hover:text-neon-blue/80 transition-colors underline underline-offset-4">
            ← MLQ Scheduler
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="space-y-6">
            <AlgorithmSelector
              algorithm={algorithm}
              setAlgorithm={(algo) => { setAlgorithm(algo); reset(); }}
              disabled={isRunning}
            />
            <StatsDisplay
              hits={simulation.hits}
              faults={simulation.faults}
              total={processedCount > 0 ? processedCount : 0}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <PageFrames
              frames={simulation.frames}
              frameCount={frameCount}
            />
            <PageSequence
              sequence={pageSequence}
              currentStep={simulation.currentStep}
              history={simulation.history}
            />
            <HistoryTable
              history={simulation.history}
              frameCount={frameCount}
            />
          </div>

          {/* Right Sidebar */}
          <div>
            <ControlPanel
              isRunning={isRunning}
              toggleRunning={toggleRunning}
              reset={reset}
              step={step}
              runAll={runAll}
              speed={speed}
              setSpeed={setSpeed}
              frameCount={frameCount}
              setFrameCount={setFrameCount}
              sequenceInput={sequenceInput}
              onSequenceChange={handleSequenceChange}
              isComplete={isComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageReplacement;
