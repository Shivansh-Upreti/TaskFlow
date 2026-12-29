import {useEffect,useState} from "react";

export function useLocalStorage<T>(key: string, initial: T){
  const [value, setValue] = useState<T>(() => {
    try{
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } 
    catch{
      return initial; // corrupted JSON → start fresh instead of crashing
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}