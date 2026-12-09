import { useState, useEffect, useCallback } from 'react';

export function useDemoAsync(asyncFn, immediate = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState('');

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError('');
    try {
      const result = await asyncFn(...args);
      setData(result);
      return result;
    } catch (err) {
      const message = err?.message || 'Unable to load information.';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [asyncFn]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { data, loading, error, reload: execute };
}
