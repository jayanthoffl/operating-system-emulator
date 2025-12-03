export interface Process {
  id: string;
  name: string;
  priority: number;
  burstTime: number;
  remainingTime: number;
  arrivalTime: number;
  status: 'waiting' | 'running' | 'completed';
  queueLevel: number;
}

export interface Queue {
  level: number;
  name: string;
  description: string;
  processes: Process[];
  algorithm: 'FCFS' | 'RR' | 'SJF';
  timeQuantum?: number;
}
