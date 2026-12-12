import { useState, useRef, useCallback, useEffect } from 'react';

export function useToast(durationMs = 3200) {
  const [toast, setToast] = useState({ message: '', visible: false });
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string) => {
      setToast({ message, visible: true });
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { toast, showToast };
}
