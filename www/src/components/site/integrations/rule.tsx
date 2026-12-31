'use client';

import type { ReactNode } from 'react';
import { createContext, use, useState } from 'react';

type State = readonly [mode: number, setMode: (mode: number) => void];
const Shared = createContext<State | null>(null);

// One rule for the signals and the list beside them. Strict is Corsair's
// own starting point.
export function Rule({ children }: { children: ReactNode }) {
	const state = useState(2);
	return <Shared value={state}>{children}</Shared>;
}
// A list that stands alone keeps its own rule.
export function useRule(): State {
	const own = useState(2);
	return use(Shared) ?? own;
}
