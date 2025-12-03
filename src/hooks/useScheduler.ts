import { useState, useCallback, useRef, useEffect } from 'react';
import { Process, Queue } from '@/types/scheduler';

const generateProcessId = () => Math.random().toString(36).substr(2, 9);

const initialQueues: Queue[] = [
  {
    level: 0,
    name: 'System Queue',
    description: 'Critical system processes',
    processes: [],
    algorithm: 'FCFS',
  },
  {
    level: 1,
    name: 'Interactive Queue',
    description: 'User-facing processes',
    processes: [],
    algorithm: 'RR',
    timeQuantum: 4,
  },
  {
    level: 2,
    name: 'Batch Queue',
    description: 'Background tasks',
    processes: [],
    algorithm: 'FCFS',
  },
];

const sampleProcesses: Omit<Process, 'id'>[] = [
  { name: 'init', priority: 0, burstTime: 3, remainingTime: 3, arrivalTime: 0, status: 'waiting', queueLevel: 0 },
  { name: 'kernel', priority: 0, burstTime: 5, remainingTime: 5, arrivalTime: 0, status: 'waiting', queueLevel: 0 },
  { name: 'browser', priority: 1, burstTime: 8, remainingTime: 8, arrivalTime: 0, status: 'waiting', queueLevel: 1 },
  { name: 'editor', priority: 1, burstTime: 6, remainingTime: 6, arrivalTime: 0, status: 'waiting', queueLevel: 1 },
  { name: 'backup', priority: 2, burstTime: 10, remainingTime: 10, arrivalTime: 0, status: 'waiting', queueLevel: 2 },
  { name: 'compile', priority: 2, burstTime: 12, remainingTime: 12, arrivalTime: 0, status: 'waiting', queueLevel: 2 },
];

const processNames = ['daemon', 'worker', 'server', 'client', 'service', 'task', 'job', 'proc'];

export const useScheduler = () => {
  const [queues, setQueues] = useState<Queue[]>(() => {
    const initialWithProcesses = initialQueues.map(queue => ({ ...queue, processes: [] as Process[] }));
    sampleProcesses.forEach(proc => {
      const process: Process = { ...proc, id: generateProcessId() };
      initialWithProcesses[proc.queueLevel].processes.push(process);
    });
    return initialWithProcesses;
  });

  const [completedProcesses, setCompletedProcesses] = useState<Process[]>([]);
  const [currentProcess, setCurrentProcess] = useState<Process | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  
  const timeQuantumRef = useRef(0);
  const intervalRef = useRef<number | null>(null);

  const getNextProcess = useCallback((): { process: Process; queueLevel: number } | null => {
    for (let i = 0; i < queues.length; i++) {
      const queue = queues[i];
      if (queue.processes.length > 0) {
        const waitingProcesses = queue.processes.filter(p => p.status === 'waiting');
        if (waitingProcesses.length > 0) {
          return { process: waitingProcesses[0], queueLevel: i };
        }
      }
    }
    return null;
  }, [queues]);

  const tick = useCallback(() => {
    setTimeElapsed(prev => prev + 1);

    if (currentProcess) {
      const newRemainingTime = currentProcess.remainingTime - 1;
      timeQuantumRef.current += 1;

      if (newRemainingTime <= 0) {
        // Process completed
        const completedProc: Process = { ...currentProcess, remainingTime: 0, status: 'completed' };
        setCompletedProcesses(prev => [...prev, completedProc]);
        
        setQueues(prev => prev.map((queue, idx) => {
          if (idx === currentProcess.queueLevel) {
            return {
              ...queue,
              processes: queue.processes.filter(p => p.id !== currentProcess.id),
            };
          }
          return queue;
        }));
        
        setCurrentProcess(null);
        timeQuantumRef.current = 0;
      } else {
        // Check time quantum for RR
        const currentQueue = queues[currentProcess.queueLevel];
        if (currentQueue.algorithm === 'RR' && currentQueue.timeQuantum && timeQuantumRef.current >= currentQueue.timeQuantum) {
          // Move to back of queue
          setQueues(prev => prev.map((queue, idx) => {
            if (idx === currentProcess.queueLevel) {
              const updatedProcesses = queue.processes.map(p => 
                p.id === currentProcess.id 
                  ? { ...p, remainingTime: newRemainingTime, status: 'waiting' as const }
                  : p
              );
              // Move current process to end
              const proc = updatedProcesses.find(p => p.id === currentProcess.id);
              if (proc) {
                const filtered = updatedProcesses.filter(p => p.id !== currentProcess.id);
                return { ...queue, processes: [...filtered, proc] };
              }
              return { ...queue, processes: updatedProcesses };
            }
            return queue;
          }));
          setCurrentProcess(null);
          timeQuantumRef.current = 0;
        } else {
          // Continue running
          setCurrentProcess(prev => prev ? { ...prev, remainingTime: newRemainingTime } : null);
          setQueues(prev => prev.map((queue, idx) => {
            if (idx === currentProcess.queueLevel) {
              return {
                ...queue,
                processes: queue.processes.map(p => 
                  p.id === currentProcess.id 
                    ? { ...p, remainingTime: newRemainingTime }
                    : p
                ),
              };
            }
            return queue;
          }));
        }
      }
    } else {
      // Get next process
      const next = getNextProcess();
      if (next) {
        setCurrentProcess({ ...next.process, status: 'running' });
        setQueues(prev => prev.map((queue, idx) => {
          if (idx === next.queueLevel) {
            return {
              ...queue,
              processes: queue.processes.map(p => 
                p.id === next.process.id ? { ...p, status: 'running' as const } : p
              ),
            };
          }
          return queue;
        }));
        timeQuantumRef.current = 0;
      }
    }
  }, [currentProcess, queues, getNextProcess]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(tick, 1000 / speed);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, speed, tick]);

  const toggleRunning = () => setIsRunning(prev => !prev);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeElapsed(0);
    setCurrentProcess(null);
    setCompletedProcesses([]);
    timeQuantumRef.current = 0;

    const resetQueues = initialQueues.map(queue => ({ ...queue, processes: [] as Process[] }));
    sampleProcesses.forEach(proc => {
      const process: Process = { ...proc, id: generateProcessId() };
      resetQueues[proc.queueLevel].processes.push(process);
    });
    setQueues(resetQueues);
  }, []);

  const addProcess = useCallback(() => {
    const queueLevel = Math.floor(Math.random() * 3);
    const burstTime = Math.floor(Math.random() * 10) + 3;
    const name = processNames[Math.floor(Math.random() * processNames.length)] + '_' + Math.floor(Math.random() * 100);
    
    const newProcess: Process = {
      id: generateProcessId(),
      name,
      priority: queueLevel,
      burstTime,
      remainingTime: burstTime,
      arrivalTime: timeElapsed,
      status: 'waiting',
      queueLevel,
    };

    setQueues(prev => prev.map((queue, idx) => {
      if (idx === queueLevel) {
        return { ...queue, processes: [...queue.processes, newProcess] };
      }
      return queue;
    }));
  }, [timeElapsed]);

  return {
    queues,
    currentProcess,
    completedProcesses,
    isRunning,
    timeElapsed,
    speed,
    toggleRunning,
    reset,
    addProcess,
    setSpeed,
  };
};
