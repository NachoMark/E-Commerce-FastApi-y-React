import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Actualiza el valor solo después del delay
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Cancela el timer si el usuario sigue escribiendo
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}