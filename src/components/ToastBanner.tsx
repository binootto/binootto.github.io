import React from 'react';

interface ToastBannerProps {
  message: string;
  visible: boolean;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ message, visible }) => {
  return (
    <div
      className={`toast-banner ${visible ? 'show' : ''}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
};
