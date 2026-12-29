'use server';

import { redirect } from 'next/navigation';
import { startUrl } from '@/lib/start-url';
import { checkHandle } from '@/server/check-handle';

/** Signs in on Hub, with the name you typed if you typed one. */
export async function claimHandle(
	_previous: string,
	form: FormData,
): Promise<string> {
	const raw = form.get('handle');
	const typed = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
	const handle = typed.replace(/\.lug\.dev$/, '');
	if (handle) {
		const answer = await checkHandle(handle);
		if (!('error' in answer) && !answer.available) {
			if (answer.reason === 'format')
				return 'Use letters, numbers and hyphens between them.';
			if (answer.reason === 'taken')
				return handle + '.lug.dev is taken. Try another name.';
			return 'That name is unavailable. Try another.';
		}
	}
	const visit = new URLSearchParams();
	for (const [key, value] of form)
		if (typeof value === 'string') visit.set(key, value);
	visit.set('handle', handle);
	redirect(startUrl(visit.toString()));
}
