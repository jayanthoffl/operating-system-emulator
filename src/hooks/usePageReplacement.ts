import { useState, useCallback, useRef, useEffect } from 'react';
import { Algorithm, PageFrame, StepResult, SimulationState } from '@/types/pageReplacement';

const defaultSequence = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];

export const usePageReplacement = () => {
  const [algorithm, setAlgorithm] = useState<Algorithm>('FIFO');
  const [frameCount, setFrameCount] = useState(3);
  const [pageSequence, setPageSequence] = useState<number[]>(defaultSequence);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [simulation, setSimulation] = useState<SimulationState>({
    frames: [],
    history: [],
    currentStep: -1,
    hits: 0,
    faults: 0,
  });

  const intervalRef = useRef<number | null>(null);

  const initializeFrames = useCallback((count: number): PageFrame[] => {
    return Array(count).fill(null).map(() => ({
      pageNumber: null,
      loadedAt: -1,
      lastUsedAt: -1,
    }));
  }, []);

  const findFIFOReplacement = (frames: PageFrame[]): number => {
    let oldest = 0;
    for (let i = 1; i < frames.length; i++) {
      if (frames[i].loadedAt < frames[oldest].loadedAt) {
        oldest = i;
      }
    }
    return oldest;
  };

  const findLRUReplacement = (frames: PageFrame[]): number => {
    let leastRecent = 0;
    for (let i = 1; i < frames.length; i++) {
      if (frames[i].lastUsedAt < frames[leastRecent].lastUsedAt) {
        leastRecent = i;
      }
    }
    return leastRecent;
  };

  const findOptimalReplacement = (frames: PageFrame[], sequence: number[], currentIndex: number): number => {
    let farthest = -1;
    let replaceIndex = 0;

    for (let i = 0; i < frames.length; i++) {
      const page = frames[i].pageNumber;
      let nextUse = sequence.length;

      for (let j = currentIndex + 1; j < sequence.length; j++) {
        if (sequence[j] === page) {
          nextUse = j;
          break;
        }
      }

      if (nextUse > farthest) {
        farthest = nextUse;
        replaceIndex = i;
      }
    }

    return replaceIndex;
  };

  const processStep = useCallback((
    frames: PageFrame[],
    page: number,
    step: number,
    algo: Algorithm,
    sequence: number[]
  ): { newFrames: PageFrame[]; result: StepResult } => {
    const newFrames = frames.map(f => ({ ...f }));
    
    // Check for hit
    const hitIndex = newFrames.findIndex(f => f.pageNumber === page);
    if (hitIndex !== -1) {
      newFrames[hitIndex].lastUsedAt = step;
      return {
        newFrames,
        result: {
          step,
          page,
          frames: newFrames.map(f => f.pageNumber),
          isHit: true,
          replacedPage: null,
        },
      };
    }

    // Page fault - find empty frame or replace
    const emptyIndex = newFrames.findIndex(f => f.pageNumber === null);
    let targetIndex: number;
    let replacedPage: number | null = null;

    if (emptyIndex !== -1) {
      targetIndex = emptyIndex;
    } else {
      switch (algo) {
        case 'FIFO':
          targetIndex = findFIFOReplacement(newFrames);
          break;
        case 'LRU':
          targetIndex = findLRUReplacement(newFrames);
          break;
        case 'Optimal':
          targetIndex = findOptimalReplacement(newFrames, sequence, step);
          break;
      }
      replacedPage = newFrames[targetIndex].pageNumber;
    }

    newFrames[targetIndex] = {
      pageNumber: page,
      loadedAt: step,
      lastUsedAt: step,
    };

    return {
      newFrames,
      result: {
        step,
        page,
        frames: newFrames.map(f => f.pageNumber),
        isHit: false,
        replacedPage,
      },
    };
  }, []);

  const runFullSimulation = useCallback(() => {
    let frames = initializeFrames(frameCount);
    const history: StepResult[] = [];
    let hits = 0;
    let faults = 0;

    pageSequence.forEach((page, step) => {
      const { newFrames, result } = processStep(frames, page, step, algorithm, pageSequence);
      frames = newFrames;
      history.push(result);
      if (result.isHit) hits++;
      else faults++;
    });

    return { frames, history, hits, faults };
  }, [frameCount, pageSequence, algorithm, initializeFrames, processStep]);

  const step = useCallback(() => {
    setSimulation(prev => {
      if (prev.currentStep >= pageSequence.length - 1) {
        setIsRunning(false);
        return prev;
      }

      const nextStep = prev.currentStep + 1;
      const page = pageSequence[nextStep];
      const currentFrames = nextStep === 0 ? initializeFrames(frameCount) : prev.frames;
      const { newFrames, result } = processStep(currentFrames, page, nextStep, algorithm, pageSequence);

      return {
        frames: newFrames,
        history: [...prev.history, result],
        currentStep: nextStep,
        hits: prev.hits + (result.isHit ? 1 : 0),
        faults: prev.faults + (result.isHit ? 0 : 1),
      };
    });
  }, [pageSequence, frameCount, algorithm, initializeFrames, processStep]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(step, 1000 / speed);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, speed, step]);

  const toggleRunning = () => setIsRunning(prev => !prev);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSimulation({
      frames: [],
      history: [],
      currentStep: -1,
      hits: 0,
      faults: 0,
    });
  }, []);

  const runAll = useCallback(() => {
    const { frames, history, hits, faults } = runFullSimulation();
    setSimulation({
      frames,
      history,
      currentStep: pageSequence.length - 1,
      hits,
      faults,
    });
  }, [runFullSimulation, pageSequence.length]);

  const updateSequence = useCallback((input: string) => {
    const numbers = input.split(/[\s,]+/).map(Number).filter(n => !isNaN(n) && n >= 0);
    if (numbers.length > 0) {
      setPageSequence(numbers);
      reset();
    }
  }, [reset]);

  return {
    algorithm,
    setAlgorithm,
    frameCount,
    setFrameCount: (count: number) => { setFrameCount(count); reset(); },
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
  };
};
