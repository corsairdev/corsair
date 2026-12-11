import type { Campaign } from '@/lib/claim-campaign';
import { campaignParams } from '@/lib/claim-campaign';

import { handleProblem } from './handle';
import { HUB_URL } from './site';

// The hand-off to the Hub's login and onboarding. Same query the Hub reads from lug.dev
// (apps/lug/src/lib/hub-url.ts buildHubUrl), so both front doors land people in the same place.

const DEFAULT_LINK = 'work';
const MAX_APPS = 8;
const ID_RE = /^[a-z0-9]+$/;
const CLIENT_RE = /^[a-z0-9-]+$/;
const SKILL_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DISTINCT_ID_RE =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** `skill`: a starter skill's slug; the Hub sets that skill up after sign-in (lug.dev passes the same). */
export type Draft = {
	handle: string;
	apps: readonly string[];
	clients: readonly string[];
	skill?: string;
};

function skillParam(skill: string | undefined): string {
	return skill && SKILL_RE.test(skill) ? `&skill=${skill}` : '';
}

/** `distinctId` (PostHog) and `campaign` (utm_* tags) ride along so Hub credits the sign-up, as /start's hand-off does. */
export function claimUrl(
	draft: Draft,
	distinctId?: string,
	campaign?: Campaign,
): string {
	if (handleProblem(draft.handle))
		throw new Error(`invalid handle: ${draft.handle}`);
	const apps: string[] = [];
	draft.apps.forEach((raw) => {
		const id = raw.trim().toLowerCase();
		if (ID_RE.test(id) && apps.indexOf(id) < 0 && apps.length < MAX_APPS)
			apps.push(id);
	});
	const clients = draft.clients.filter(
		(id, i) => CLIENT_RE.test(id) && draft.clients.indexOf(id) === i,
	);
	if (!clients.length) clients.push('claude');
	const plugins = apps.join(',');
	const redirect = `/me?handle=${draft.handle}&path=${DEFAULT_LINK}&plugins=${plugins}&client=${clients[0]}&clients=${clients.join(',')}${skillParam(draft.skill)}`;
	const did =
		distinctId && DISTINCT_ID_RE.test(distinctId)
			? `&ph_did=${distinctId}`
			: '';
	return `${HUB_URL}/login?mode=lug&handle=${draft.handle}&plugins=${plugins}&redirect=${encodeURIComponent(redirect)}${did}${campaignParams(campaign)}`;
}

/** For people who already have a URL. */
export const signInUrl = `${HUB_URL}/login?mode=lug&redirect=${encodeURIComponent('/me')}`;

/** Sign-in for people who already have a URL, landing on a starter skill's setup. */
export function skillSignInUrl(skill: string): string {
	return `${HUB_URL}/login?mode=lug&redirect=${encodeURIComponent(`/me?${skillParam(skill).slice(1)}`)}`;
}
