import { SwalOptions } from './options';

export interface QueueOptions {
  onComplete?: () => void;
}

export interface QueueController {
  pause: () => void;
  resume: () => void;
  goTo: (index: number) => void;
  getCurrentStep: () => number;
  getTotalSteps: () => number;
  isPaused: () => boolean;
}

type QueueItem = Partial<SwalOptions> | string;

const queue = (steps: QueueItem[], options: QueueOptions = {}): QueueController => {
  let currentIndex = 0;
  let paused = false;
  let currentPromise: Promise<any> | null = null;
  let cancelled = false;

  const showNext = async () => {
    if (cancelled) return;
    if (paused) return;
    if (currentIndex >= steps.length) {
      if (options.onComplete) {
        options.onComplete();
      }
      return;
    }

    const swal = require('../core').default;
    const step = steps[currentIndex];
    
    currentPromise = swal(step);
    
    try {
      await currentPromise;
      currentIndex++;
      showNext();
    } catch (e) {
      cancelled = true;
    }
  };

  const controller: QueueController = {
    pause: () => {
      paused = true;
    },

    resume: () => {
      if (paused) {
        paused = false;
        showNext();
      }
    },

    goTo: (index: number) => {
      if (index < 0 || index >= steps.length) {
        return;
      }
      currentIndex = index;
      paused = false;
      if (currentPromise) {
        const swal = require('../core').default;
        swal.close();
      }
      showNext();
    },

    getCurrentStep: () => currentIndex,

    getTotalSteps: () => steps.length,

    isPaused: () => paused,
  };

  setTimeout(() => {
    showNext();
  });

  return controller;
};

export default queue;
