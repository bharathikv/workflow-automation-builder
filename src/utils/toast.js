import { useToast } from "vue-toastification";

const toast = useToast();

export const success = (msg) => toast.success(msg);
export const error = (msg) => toast.error(msg);
export const info = (msg) => toast.info(msg);
