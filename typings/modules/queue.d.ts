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
declare const queue: (steps: (string | Partial<SwalOptions>)[], options?: QueueOptions) => QueueController;
export default queue;
