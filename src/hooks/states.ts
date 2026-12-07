import { useState } from "react";

export function useObjectState<T>(initialValue: T) {
  const [state, setState] = useState<T>(initialValue);

  return [state, (field: string) => (text: string) => {
    setState((prev) => ({
      ...prev,
      [field]: text,
    }));
  }] as const;
}