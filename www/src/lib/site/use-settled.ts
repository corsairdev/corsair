'use client';
import { useEffect, useState } from 'react';

/** Debounce fast typing before firing network checks. */
export function useSettled(value: string, delayMs = 400): string {
	const [settled, setSettled] = useState(value);
	useEffect(() => {
		const t = setTimeout(() => setSettled(value), delayMs);
		return () => clearTimeout(t);
	}, [value, delayMs]);
	return settled;
}
