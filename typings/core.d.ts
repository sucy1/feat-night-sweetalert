import { ActionOptions, SwalState } from './modules/state';
import { SwalOptions } from './modules/options';
import { QueueOptions, QueueController } from './modules/queue';
export declare type SwalParams = (string | Partial<SwalOptions>)[];
export interface SweetAlert {
    (...params: SwalParams): Promise<any>;
    close?(namespace?: string): void;
    getState?(): SwalState;
    setActionValue?(opts: string | ActionOptions): void;
    stopLoading?(): void;
    setDefaults?(opts: object): void;
    queue?(steps: (Partial<SwalOptions> | string)[], options?: QueueOptions): QueueController;
}
declare const swal: SweetAlert;
export default swal;
