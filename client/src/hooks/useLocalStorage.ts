import { useEffect, useState } from 'react';

const PREFIX = 'socket-chat-app-';

export default function useLocalStorage<T>(
  key: string,
  initialValue: T | (() => T),
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const prefixedKey = PREFIX + key;

  const [value, setValue] = useState<T>(() => {
    const item = localStorage.getItem(prefixedKey);

    if (item !== null) {
      return JSON.parse(item) as T;
    }
    if (typeof initialValue === 'function') {
      return (initialValue as () => T)();
    } else {
      return initialValue;
    }
  });
  useEffect(() => {
    localStorage.setItem(prefixedKey, JSON.stringify(value));
  }, [value, prefixedKey]);

  return [value, setValue];
}
