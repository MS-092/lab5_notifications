// Global toast manager to trigger toasts from anywhere
type ToastCallback = (message: string, type: 'success' | 'error' | 'info') => void;

class ToastManager {
  private listener: ToastCallback | null = null;

  setListener(listener: ToastCallback) {
    this.listener = listener;
  }

  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    if (this.listener) {
      this.listener(message, type);
    }
  }
}

export const toastManager = new ToastManager();

export const useToast = () => {
  return {
    show: (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      toastManager.show(message, type);
    },
  };
};
