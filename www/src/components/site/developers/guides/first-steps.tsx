import type { ReactNode } from 'react';
import type { Source, Step } from './files';

// Every guide starts with the same two steps and the same two files.

export const install = (
	body = 'This also makes Corsair’s tables and prints a value for CORSAIR_KEK.',
): Step => ({ title: 'Install the packages', body, file: 0 });

/** Copy the project's keys. What to add or keep safe depends on the guide. */
export const addKeys = (then: ReactNode): Step => ({
	title: 'Add your keys',
	body: (
		<>
			Copy the development keys from your{' '}
			<a href="https://hub.corsair.dev/dashboard">Corsair project</a>. {then}
		</>
	),
	file: 1,
});
export const keepKek =
	'Keep CORSAIR_KEK safe. Without it, you can’t read your saved credentials.';

export const terminal = (code: string): Source => ({
	name: 'Terminal',
	file: 'Terminal',
	line: 'Packages, tables and a key.',
	code,
});
export const envFile = (code: string): Source => ({
	name: '.env',
	file: '.env',
	line: 'Keep this file out of git.',
	code,
});
