export type Algorithm = 'FIFO' | 'LRU' | 'Optimal';

export interface PageFrame {
  pageNumber: number | null;
  loadedAt: number;
  lastUsedAt: number;
}

export interface StepResult {
  step: number;
  page: number;
  frames: (number | null)[];
  isHit: boolean;
  replacedPage: number | null;
}

export interface SimulationState {
  frames: PageFrame[];
  history: StepResult[];
  currentStep: number;
  hits: number;
  faults: number;
}
