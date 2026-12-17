'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

export type ModeId = 'read' | 'strict' | 'cautious' | 'open';
export type Kind = 'read' | 'write' | 'undo';
export type Verdict = 'runs' | 'asks' | 'refused';

/** The four approval modes, as the hub names them (readonly, strict, cautious, open). */
export const MODES: {
	id: ModeId;
	name: string;
	note: string;
	rule: Record<Kind, Verdict>;
}[] = [
	{
		id: 'read',
		name: 'Read',
		note: 'Reads only. Nothing changes.',
		rule: { read: 'runs', write: 'refused', undo: 'refused' },
	},
	{
		id: 'strict',
		name: 'Strict',
		note: 'Every write waits for your OK.',
		rule: { read: 'runs', write: 'asks', undo: 'asks' },
	},
	{
		id: 'cautious',
		name: 'Cautious',
		note: 'Only what can’t be undone waits.',
		rule: { read: 'runs', write: 'runs', undo: 'asks' },
	},
	{
		id: 'open',
		name: 'Open',
		note: 'Everything runs on its own.',
		rule: { read: 'runs', write: 'runs', undo: 'runs' },
	},
];

export const DEFAULT_MODE: ModeId = 'cautious';

const ModeContext = createContext<{
	mode: ModeId;
	setMode: (m: ModeId) => void;
}>({ mode: DEFAULT_MODE, setMode: () => {} });

/** One mode for the whole set: picked on the schedule of modes, read by the keying schedule. */
export function ModeProvider({ children }: { children: ReactNode }) {
	const [mode, setMode] = useState<ModeId>(DEFAULT_MODE);
	return (
		<ModeContext.Provider value={{ mode, setMode }}>
			{children}
		</ModeContext.Provider>
	);
}

export function useMode() {
	return useContext(ModeContext);
}
