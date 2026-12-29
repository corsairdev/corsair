import { campaignFrom, campaignParams } from './claim-campaign';
import { APP_URL, lugHandleProblem, normalizePluginIds } from './site-links';

const APP_RE = /^[a-z0-9]{1,40}$/;
const SKILL_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VISITOR_RE = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
// Hub reads this many too.
export const MAX_APPS = 8;

/** Sign in on Hub, then set up these apps. */
export const setupHref = (apps: readonly string[]) =>
	startUrl(new URLSearchParams({ apps: apps.join(',') }).toString());

/**
 * Hub's sign-in with what a /start link carries: `apps` (or `plugins`), `skill`, `handle`,
 * the visitor's PostHog id (`ph_did`) and the utm_* tags. Hub opens setup on them, so nobody picks an app twice.
 */
export function startUrl(search: string): string {
	const from = new URLSearchParams(search);
	const skill = (from.get('skill') ?? '').trim().toLowerCase();
	const handle = (from.get('handle') ?? '').trim().toLowerCase();
	const named = from.get('apps') ?? from.get('plugins') ?? '';
	const apps = normalizePluginIds(named.split(','))
		.split(',')
		.filter((id) => APP_RE.test(id))
		.slice(0, MAX_APPS);

	const me = new URLSearchParams();
	if (!lugHandleProblem(handle)) me.set('handle', handle);
	// A skill brings its own apps. One app gets a setup built around it.
	if (SKILL_RE.test(skill)) me.set('skill', skill);
	else if (apps.length === 1) me.set('add', apps[0]);
	else if (apps.length) me.set('plugins', apps.join(','));

	const login = new URLSearchParams({ mode: 'lug' });
	const known = me.get('handle');
	if (known) login.set('handle', known);
	if (apps.length) login.set('plugins', apps.join(','));
	login.set('redirect', me.size ? `/me?${me}` : '/me');
	const visitor = from.get('ph_did') ?? '';
	if (VISITOR_RE.test(visitor)) login.set('ph_did', visitor);
	return `${APP_URL}/login?${login}${campaignParams(campaignFrom(search))}`;
}
