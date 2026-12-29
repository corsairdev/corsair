import { lugHandleProblem } from '@/lib/site-links';

// The claim box's local checks. Shape and reserved names are checked here; the
// blocklist and availability come from /api/lug-handle, and Hub re-checks
// everything after sign-in.

export const HANDLE_MAX_LENGTH = 32;

export type NameProblem = 'format' | 'reserved';

export function handleProblem(handle: string): NameProblem | null {
	return lugHandleProblem(handle);
}

export function tidyTyped(raw: string): string {
	return raw.toLowerCase().replace(/\s/g, '-');
}
