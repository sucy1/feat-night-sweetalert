import swal, { SweetAlert } from "./core";
import { QueueController, QueueOptions } from "./modules/queue";

declare global {
  const swal: SweetAlert;
  const sweetAlert: SweetAlert;
}

export default swal;
export as namespace swal;
export { QueueController, QueueOptions };
