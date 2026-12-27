import { Toaster } from 'react-hot-toast';

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      gutter={10}
      toastOptions={{
        duration: 4000,
        style: {
          background: '#0f1830',
          color: '#ffffff',
          fontSize: '0.875rem',
          fontWeight: 500,
          borderRadius: '0.625rem',
          border: '1px solid rgba(120, 70, 232, 0.45)',
          padding: '12px 15px',
          boxShadow: '0 16px 36px -8px rgb(3 6 16 / 0.85)',
        },
        success: {
          iconTheme: {
            primary: '#34d399',
            secondary: '#080d1b',
          },
        },
        error: {
          duration: 5000,
          iconTheme: {
            primary: '#fb7185',
            secondary: '#080d1b',
          },
        },
      }}
    />
  );
}
