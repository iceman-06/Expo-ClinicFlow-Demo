import { useState } from 'react';

export function useObjectState<T>(initialValue: T) {
	const [state, setState] = useState<T>(initialValue);

	return [
		state,
		(field: string) => (value: any) => {
			setState((prev) => ({
				...prev,
				[field]: value,
			}));
		},
	] as const;
}
