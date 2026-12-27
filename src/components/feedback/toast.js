import toast from 'react-hot-toast';

export const notify = {
  success(message) {
    return toast.success(message);
  },

  error(message) {
    return toast.error(message);
  },

  warning(message) {
    return toast(message, {
      icon: '!',
      style: {
        background: '#2a1808',
        color: '#fcd34d',
        border: '1px solid rgba(251, 191, 36, 0.48)',
      },
    });
  },

  info(message) {
    return toast(message, {
      icon: 'i',
      style: {
        background: '#111d42',
        color: '#93c5fd',
        border: '1px solid rgba(52, 120, 255, 0.5)',
      },
    });
  },

  dismiss(toastId) {
    toast.dismiss(toastId);
  },
};
