'use server';

import { redirect } from 'next/navigation';
import { CAMPAIGN_KEYS, campaignFrom } from '@/lib/claim-campaign';
import { tidyTyped } from '@/lib/claim-handle';
import { HUB_URL, visitParams } from '@/lib/claim-hub-url';
import { hubLugClaimUrl } from '@/lib/site-links';
import { checkHandle } from '@/server/check-handle';

export async function claimHandle(
	_previous: string,
	form: FormData,
): Promise<string> {
	const raw = form.get('handle');
	const handle = typeof raw === 'string' ? tidyTyped(raw) : '';
	const answer = await checkHandle(handle);
	if (!('error' in answer) && !answer.available) {
		if (answer.reason === 'format')
			return 'Use letters, numbers and hyphens between them.';
		if (answer.reason === 'taken')
			return handle + '.lug.dev is taken. Try another name.';
		return 'That name is unavailable. Try another.';
	}
	// Where the visit came from, so the sign-up counts for its campaign.
	const field = (name: string) => {
		const value = form.get(name);
		return typeof value === 'string' ? value : '';
	};
	const tags = new URLSearchParams(
		CAMPAIGN_KEYS.map((key) => [key, field(key)]),
	);
	redirect(
		hubLugClaimUrl(handle, HUB_URL) +
			visitParams(field('ph_did'), campaignFrom(tags.toString())),
	);
}
