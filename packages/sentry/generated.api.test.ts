import 'dotenv/config';
import { sentryGeneratedEndpointsNested as api } from './endpoints/generated/catalog';
import type { SentryContext } from './index';

/**
 * Live calls of the generated operations against a Sentry organization.
 * Reads run with SENTRY_PERSONAL_TOKEN (and SENTRY_ORG, else the token's first
 * organization; SENTRY_PROJECT, else the first project of the token's teams). The write flow also needs SENTRY_LIVE_WRITES=1: it creates a
 * dashboard, renames it, reads it and deletes it again.
 */
const token = process.env.SENTRY_PERSONAL_TOKEN;
if (!token)
	console.warn(
		'Sentry generated live tests skipped: SENTRY_PERSONAL_TOKEN is missing.',
	);
const live = token ? describe : describe.skip;
const writes = token && process.env.SENTRY_LIVE_WRITES === '1' ? it : it.skip;

live('Sentry generated operations (live)', () => {
	const ctx = {
		key: token ?? '',
		$getAccountId: async () => 'live-test',
	} as SentryContext;
	let org = process.env.SENTRY_ORG ?? '';
	let project = '';

	beforeAll(async () => {
		const index = await api.apiIndex.get(ctx, {});
		expect(index.version).toBe('0');
		if (!org) {
			const response = await fetch('https://sentry.io/api/0/organizations/', {
				headers: { Authorization: `Bearer ${token}` },
			});
			const orgs = (await response.json()) as Array<{ slug: string }>;
			org = orgs[0]?.slug ?? '';
		}
		const teams = await api.teams.listMine(ctx, {
			organization_id_or_slug: org,
		});
		expect(Array.isArray(teams)).toBe(true);
		project = process.env.SENTRY_PROJECT ?? '';
		// The first of the token's teams that has a project.
		for (const team of teams) {
			if (project || !team?.slug) break;
			const projects = await api.teams.listProjects(ctx, {
				organization_id_or_slug: org,
				team_id_or_slug: team.slug,
			});
			project = projects.items[0]?.slug ?? '';
		}
	});

	const withProject = (name: string, test: () => Promise<void>) =>
		it(name, async () => {
			if (!project) {
				console.warn(`Skipped "${name}": no project (set SENTRY_PROJECT).`);
				return;
			}
			await test();
		});

	it('pages through members with the Link cursor', async () => {
		const page = await api.members.list(ctx, { organization_id_or_slug: org });
		expect(page.items.length).toBeGreaterThan(0);
		expect(typeof page.items[0]?.email).toBe('string');
		expect(page.hasMore).toBe(page.nextCursor !== null);
	});

	withProject('reads project settings, keys and environments', async () => {
		const keys = await api.clientKeys.list(ctx, {
			organization_id_or_slug: org,
			project_id_or_slug: project,
		});
		expect(typeof keys.items[0]?.dsn?.public).toBe('string');
		const filters = await api.inboundFilters.list(ctx, {
			organization_id_or_slug: org,
			project_id_or_slug: project,
		});
		expect(Array.isArray(filters)).toBe(true);
		const environments = await api.environments.list(ctx, {
			organization_id_or_slug: org,
		});
		expect(Array.isArray(environments)).toBe(true);
	});

	it('queries issues, events and stats', async () => {
		const issues = await api.issues.listForOrganization(ctx, {
			organization_id_or_slug: org,
			statsPeriod: '14d',
			limit: 5,
		});
		expect(Array.isArray(issues.items)).toBe(true);
		const events = await api.events.query(ctx, {
			organization_id_or_slug: org,
			dataset: 'errors',
			field: ['id', 'title'],
			statsPeriod: '24h',
		});
		expect(Array.isArray(events.data)).toBe(true);
		const stats = await api.stats.query(ctx, {
			organization_id_or_slug: org,
			field: 'sum(quantity)',
			groupBy: ['outcome', 'category'],
			statsPeriod: '24h',
		});
		expect(Array.isArray(stats.groups)).toBe(true);
	});

	writes('creates, renames, reads and deletes a dashboard', async () => {
		const title = `Corsair live test ${Date.now().toString(36)}`;
		const created = await api.dashboards.create(ctx, {
			organization_id_or_slug: org,
			title,
			widgets: [],
		});
		const dashboard_id = String(created.id);
		try {
			await api.dashboards.update(ctx, {
				organization_id_or_slug: org,
				dashboard_id,
				title: `${title} (renamed)`,
				widgets: [],
			});
			const read = await api.dashboards.get(ctx, {
				organization_id_or_slug: org,
				dashboard_id,
			});
			expect(read.title).toBe(`${title} (renamed)`);
		} finally {
			await api.dashboards.delete(ctx, {
				organization_id_or_slug: org,
				dashboard_id,
			});
		}
	});
});
