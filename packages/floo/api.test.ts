import {
	apps_list,
	deploys_list,
	deploys_plan,
	logs_get,
	orgs_list,
} from './endpoints';
import type { FlooContext } from './index';

// Live, read-only: runs only with FLOO_API_KEY (a getfloo.com `floo_` key).
const key = process.env.FLOO_API_KEY;
const live = key ? describe : describe.skip;
if (!key) console.warn('FLOO_API_KEY not set: skipping the live Floo suite');

live('Floo live (read-only)', () => {
	jest.setTimeout(30_000);
	const ctx = { key } as unknown as FlooContext;

	it('lists orgs and apps', async () => {
		const orgs = await orgs_list(ctx, {});
		expect(orgs.tool).toBe('list_orgs');
		const apps = await apps_list(ctx, {});
		expect(apps.tool).toBe('list_apps');
	});

	it('plans a deploy without creating anything', async () => {
		const plan = await deploys_plan(ctx, {
			app: 'corsair-check',
			source: 'floo',
		});
		expect(plan.tool).toBe('plan_deploy');
	});

	it('reads deploys and logs of the first app, when there is one', async () => {
		const apps = (await apps_list(ctx, {})).result as {
			items?: { id: string }[];
			apps?: { id: string }[];
		};
		const first = (apps.items ?? apps.apps ?? [])[0];
		if (!first) return;
		expect((await deploys_list(ctx, { appId: first.id })).tool).toBe(
			'list_deploys',
		);
		expect((await logs_get(ctx, { appId: first.id })).tool).toBe('get_logs');
	});
});
