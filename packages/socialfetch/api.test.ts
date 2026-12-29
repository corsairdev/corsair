// Live Social Fetch API tests, left out of `pnpm test` by jest.config.cjs. Run:
//
//   SOCIALFETCH_API_KEY=sfk_... pnpm test:live
//   SOCIALFETCH_LIVE_ONLY=tiktok.getProfile,web.search ... (a list, or `all`)
//
// The default sample costs about 10 credits and `all` about 1,500. Only reads
// run: the calls that create monitors, jobs or endpoints are never made.
import { createCorsair } from 'corsair/core';
import { socialfetchEndpointMeta } from './endpoints/generated/catalog';
import { socialfetch } from './index';
import { examples } from './test-support';

const key = process.env.SOCIALFETCH_API_KEY?.trim() ?? '';
if (!key)
	console.warn(
		'[socialfetch] live API tests skipped: set SOCIALFETCH_API_KEY to enable them.',
	);
const live = key ? describe : describe.skip;
const only = (process.env.SOCIALFETCH_LIVE_ONLY ?? '')
	.split(',')
	.map((id) => id.trim())
	.filter(Boolean);

/** Brand accounts and public pages on the platforms people ask for most. */
const SAMPLE = [
	'tiktok.getProfile',
	'instagram.getProfile',
	'youtube.getChannel',
	'twitter.getProfile',
	'reddit.getSubreddit',
	'linkedin.getCompany',
	'github.getRepository',
	'web.search',
	'wikipedia.getPage',
	'query.validate',
];

const risks = socialfetchEndpointMeta as Record<string, { riskLevel: string }>;
/** Their examples name records of someone else's workspace. */
const OWN_RECORDS =
	/^(?!monitors\.listSources$)(?:monitors|savedQueries|webhookEndpoints|jobs)\.(?!list$|listMembers$)/;
const chosen = examples.filter(
	({ id }) =>
		risks[id]?.riskLevel === 'read' &&
		!OWN_RECORDS.test(id) &&
		(only[0] === 'all' || (only.length ? only : SAMPLE).includes(id)),
);

live('Social Fetch live API', () => {
	jest.setTimeout(200_000);
	// `unknown`: the table calls every operation through one signature.
	type Answer = { data: object; meta: { creditsCharged?: number } };
	const api = createCorsair({
		plugins: [socialfetch({ key, permissions: { mode: 'readonly' } })],
	}).socialfetch.api as unknown as Record<
		string,
		Record<string, (input: unknown) => Promise<Answer>>
	>;

	it('knows whose key it is and what is left (free)', async () => {
		const me = await api.account?.whoami?.({});
		expect(me?.data).toBeTruthy();
		const balance = await api.account?.getBalance?.({});
		expect(balance?.meta.creditsCharged).toBe(0);
	});

	it.each(chosen)('$id', async ({ id, args }) => {
		// An answer that doesn't match its schema is returned with a warning.
		const warn = jest.spyOn(console, 'warn');
		const [group = '', name = ''] = id.split('.');
		const answer = await api[group]?.[name]?.(args);
		expect(answer?.data).toBeTruthy();
		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});
});
