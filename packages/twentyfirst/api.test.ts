import { createCorsair } from 'corsair';
import { twentyfirst } from './index';

// Live run against 21st with a test account. Opt in with CORSAIR_RUN_LIVE=1 and
// API_KEY_21ST. Everything it creates is private or removed again: the theme
// and template are deleted, drafts are deleted, and the one test component
// (corsair-plugin-test-card) stays private. The test library has no delete
// route in 21st's API, so the run reuses one fixed slug.
const key = process.env.API_KEY_21ST;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and API_KEY_21ST to run the live 21st suite.',
	);
}

function client(apiKey: string | undefined) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [twentyfirst({ key: apiKey, permissions: { mode: 'open' } })],
	}).twentyfirst.api;
}

const PNG =
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const SLUG = 'corsair-plugin-test-card';
const LIBRARY = 'corsair-plugin-test';

function source(label: string, slug = SLUG) {
	return {
		metadata: {
			name: 'Corsair plugin test card',
			slug,
			description: 'Test component for the Corsair 21st plugin live run.',
			runtime: 'react' as const,
			registry: 'ui' as const,
			visibility: 'private' as const,
			demos: [{ name: 'Default', slug: 'default', file_index: 0 }],
		},
		componentCode: {
			filename: `${slug}.tsx`,
			content: `export function CorsairPluginTestCard({ label = "${label.replace(/[^\w .-]/g, '')}" }: { label?: string }) {\n  return <div style={{ padding: 16, borderRadius: 8, border: "1px solid #ccc" }}>{label}</div>;\n}\nexport default CorsairPluginTestCard;\n`,
		},
		demoFiles: [
			{
				filename: 'default.tsx',
				content: `import { CorsairPluginTestCard } from "@/components/ui/${slug}";\nexport default function Default() {\n  return <CorsairPluginTestCard />;\n}\n`,
			},
		],
	};
}

const lines: string[] = [];
function log(op: string, result: string) {
	lines.push(`${op.padEnd(28)} ${result}`);
}
async function step<T>(
	op: string,
	run: () => Promise<T>,
	describe: (value: T) => string,
): Promise<T> {
	const value = await run();
	log(op, `ok   ${describe(value)}`);
	return value;
}
// Runs a call that should fail with one of the given HTTP status + 21st
// error code pairs, and fails the test on anything else.
async function expectError(
	op: string,
	run: () => Promise<unknown>,
	expected: Array<[number, string]>,
) {
	const error = (await run().then(
		() => undefined,
		(e: unknown) => e,
	)) as { status?: number; body?: { error?: string } } | undefined;
	log(
		op,
		error
			? `HTTP ${error.status} ${error.body?.error ?? ''} (expected)`
			: 'ok (no error)',
	);
	expect(error).toBeDefined();
	expect(expected).toContainEqual([error?.status, error?.body?.error]);
	return error;
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

afterAll(() => {
	if (lines.length) console.log(`21st live run\n${lines.join('\n')}`);
});

const live = runLive && key ? it : it.skip;

(runLive ? it : it.skip)('rejects an invalid key with 401', async () => {
	const error = await expectError(
		'auth (invalid key)',
		() => client('21st_sk_corsair_invalid').account.get({}),
		[[401, 'invalid_api_key']],
	);
	expect(error).toMatchObject({
		status: 401,
		body: { error: 'invalid_api_key' },
	});
});

live(
	'reads the account, team, libraries, registry and profile',
	async () => {
		const api = client(key);
		const account = await step(
			'account.get',
			() => api.account.get({}),
			(a) => `plan=${a.plan} team=${a.team ? 'yes' : 'none'}`,
		);
		expect(account.plan).toEqual(expect.any(String));
		const registry = await step(
			'account.getRegistry',
			() => api.account.getRegistry({}),
			(a) => `plan=${a.plan}`,
		);
		expect(registry.user?.id).toBe(account.user?.id);

		if (account.team) {
			const link = await step(
				'teams.getInviteLink',
				() => api.teams.getInviteLink({}),
				(l) => `team=${l.team_name ? 'yes' : 'no'}`,
			);
			expect(link.invite_url).toEqual(expect.any(String));
			log('teams.rotateInviteLink', 'skipped (would break a real team link)');
		} else {
			for (const [op, run] of [
				['teams.getInviteLink', () => api.teams.getInviteLink({})],
				['teams.createInviteLink', () => api.teams.createInviteLink({})],
				['teams.rotateInviteLink', () => api.teams.rotateInviteLink({})],
			] as const) {
				const error = await expectError(op, run, [[403, 'no_team']]);
				expect(error).toMatchObject({ status: 403 });
			}
		}

		const libraries = await step(
			'libraries.list',
			() => api.libraries.list({}),
			(l) => `${l.libraries?.length ?? 0} libraries`,
		);
		if (!libraries.libraries?.some((l) => l.slug === LIBRARY)) {
			const created = await step(
				'libraries.create',
				() =>
					api.libraries.create({
						body: { name: 'Corsair plugin test', slug: LIBRARY },
					}),
				(l) => `slug=${l.library?.slug}`,
			);
			expect(created.library?.slug).toBe(LIBRARY);
		} else {
			log('libraries.create', 'skipped (test library exists; no delete route)');
		}
		const library = await step(
			'libraries.get',
			() => api.libraries.get({ slug: LIBRARY }),
			(l) => `slug=${l.library?.slug} components=${l.library?.componentCount}`,
		);
		expect(library.library?.slug).toBe(LIBRARY);
		const stamp = new Date().toISOString();
		const updated = await step(
			'libraries.update (json)',
			() =>
				api.libraries.update({
					slug: LIBRARY,
					body: { description: `Live run ${stamp}`, public_page: false },
				}),
			(l) => `description set, public=${l.library?.isPublicPage}`,
		);
		expect(updated.library?.description).toBe(`Live run ${stamp}`);
		const withLogo = await step(
			'libraries.update (logo)',
			() =>
				api.libraries.update({
					slug: LIBRARY,
					body: {
						logo: {
							filename: 'logo.png',
							base64: PNG,
							contentType: 'image/png',
						},
					},
				}),
			(l) => `logoUrl=${l.library?.logoUrl ? 'set' : 'empty'}`,
		);
		expect(withLogo.library?.logoUrl).toEqual(expect.any(String));

		const search = await step(
			'components.search',
			() => api.components.search({ q: 'calendar', scope: 'public', limit: 3 }),
			(r) => `${r.results.length} results`,
		);
		expect(search.results.length).toBeGreaterThan(0);
		const [author, slug] = (search.results[0]?.install_ref ?? '').split('/');
		// The free plan can't install other people's components (403
		// membership_required); our own component installs in the last test.
		const publicInstall = api.components.getInstallPackage({
			username: author ?? '',
			slug: slug ?? '',
		});
		if (account.plan === 'free') {
			await expectError(
				'components.getInstallPackage (public)',
				() => publicInstall,
				[[403, 'membership_required']],
			);
		} else {
			const installed = await step(
				'components.getInstallPackage (public)',
				() => publicInstall,
				(p) => `${p.files.length} files`,
			);
			expect(installed.files.length).toBeGreaterThan(0);
		}

		const profile = await step(
			'profile.get',
			() => api.profile.get({}),
			(p) => `enabled=${p.enabled} blocks=${p.blocks?.length}`,
		);
		const same = await step(
			'profile.replaceBento',
			() =>
				api.profile.replaceBento({
					body: { enabled: profile.enabled ?? false },
				}),
			(p) => `enabled=${p.enabled} (unchanged)`,
		);
		expect(same.enabled).toBe(profile.enabled);
		const media = await step(
			'profile.uploadMedia',
			() =>
				api.profile.uploadMedia({
					body: { dataUrl: `data:image/png;base64,${PNG}` },
				}),
			(m) => `url=${m.url ? 'returned' : 'missing'}`,
		);
		expect(media.url).toEqual(expect.any(String));
	},
	120_000,
);

live(
	'publishes, edits and removes a theme and a template',
	async () => {
		const api = client(key);
		const theme = await step(
			'themes.publish',
			() =>
				api.themes.publish({
					body: {
						name: 'Corsair plugin test',
						css: ':root { --background: 0 0% 100%; --foreground: 0 0% 4%; }\n.dark { --background: 0 0% 4%; --foreground: 0 0% 98%; }',
						tags: ['test'],
					},
				}),
			(t) => `id returned=${Boolean(t.id)}`,
		);
		expect(theme.id).toEqual(expect.any(String));
		const themeId = theme.id ?? '';
		try {
			const hidden = await step(
				'themes.update',
				() =>
					api.themes.update({ id: themeId, body: { visibility: 'private' } }),
				(t) => `updated=${t.updated}`,
			);
			expect(hidden.updated).toBe(true);
		} finally {
			const removed = await step(
				'themes.unpublish',
				() => api.themes.unpublish({ id: themeId }),
				(t) => `unpublished=${t.unpublished}`,
			);
			expect(removed.unpublished).toBe(true);
		}

		const template = await step(
			'templates.publish',
			() =>
				api.templates.publish({
					body: {
						name: 'Corsair plugin test template',
						description: 'Created and deleted by the Corsair plugin live run.',
						website_preview_url: 'https://corsair.dev',
						preview_url: 'https://corsair.dev/opengraph-image',
					},
				}),
			(t) => `status=${t.status}`,
		);
		expect(template.id).toEqual(expect.any(Number));
		const templateId = template.id ?? 0;
		try {
			const edited = await step(
				'templates.update',
				() =>
					api.templates.update({
						id: templateId,
						body: { description: 'Edited by the live run.' },
					}),
				(t) => `updated=${t.updated}`,
			);
			expect(edited.updated).toBe(true);
		} finally {
			const deleted = await step(
				'templates.delete',
				() => api.templates.delete({ id: templateId }),
				(t) => `deleted=${t.deleted}`,
			);
			expect(deleted.deleted).toBe(true);
		}
	},
	120_000,
);

async function waitForCover(
	api: ReturnType<typeof client>,
	draftId: string,
): Promise<string> {
	for (let i = 0; i < 40; i++) {
		const review = await api.drafts.getReview({ draftId });
		const media = review.media as
			| Record<string, { cover?: { state?: string } }>
			| undefined;
		const state = media?.default?.cover?.state ?? 'unknown';
		if (state === 'ready' || state === 'failed') return state;
		await sleep(10_000);
	}
	return 'timeout';
}

live(
	'runs a private component through drafts, publish, edit and checkout',
	async () => {
		const api = client(key);
		const list = await step(
			'drafts.listWorkspaces',
			() => api.drafts.listWorkspaces({ limit: 10, status: 'all' }),
			(w) =>
				`components=${w.components?.items?.length} drafts=${w.drafts?.items?.length} allowance=${w.draftAllowance?.remaining}/${w.draftAllowance?.limit}`,
		);
		expect(list.drafts).toBeDefined();

		const draft = await step(
			'drafts.create',
			() => api.drafts.create({ body: source('Corsair plugin test') }),
			(d) => `state=${d.state}`,
		);
		expect(draft.state).toBe('draft');
		const draftId = draft.draft_id ?? '';
		let published = false;
		try {
			const status = await step(
				'drafts.get',
				() => api.drafts.get({ draftId }),
				(d) => `state=${d.state}`,
			);
			expect(status.state).toBe('draft');
			const review = await step(
				'drafts.getReview',
				() => api.drafts.getReview({ draftId }),
				(r) => `demos=${r.demos?.length}`,
			);
			expect(review.draftId).toBe(draftId);
			await step(
				'drafts.requestReview',
				() =>
					api.drafts.requestReview({
						draftId,
						body: { action: 'ensure_media' },
					}),
				() => 'media capture queued',
			);
			const pushed = await step(
				'drafts.updateSource',
				() =>
					api.drafts.updateSource({
						draftId,
						body: source('Corsair plugin test v2'),
					}),
				(r) => `changed=${r.changed} mediaQueued=${r.mediaQueued}`,
			);
			expect(pushed.draftId).toBe(draftId);
			const cover = await waitForCover(api, draftId);
			log('  (cover)', cover);
			expect(cover).toBe('ready');
			const result = await step(
				'drafts.publish',
				() =>
					api.drafts.publish({
						draftId,
						body: source('Corsair plugin test v2'),
					}),
				(r) => `visibility=${r.visibility} is_new=${r.is_new}`,
			);
			published = true;
			expect(result.visibility).toBe('private');
			expect(result.slug).toBe(SLUG);
		} finally {
			if (!published) {
				await step(
					'drafts.delete',
					() => api.drafts.delete({ draftId }),
					() => 'draft deleted (cleanup)',
				);
			}
		}

		const direct = await step(
			'components.publish',
			() => api.components.publish({ body: source('Corsair plugin test v3') }),
			(r) => `visibility=${r.visibility} is_new=${r.is_new} ${r.duration_ms}ms`,
		);
		expect(direct.visibility).toBe('private');
		const componentId = direct.component_id ?? 0;

		const edited = await step(
			'components.update',
			() =>
				api.components.update({
					slug: SLUG,
					body: { description: 'Edited by the Corsair plugin live run.' },
				}),
			(r) => `updated=${r.updated} visibility=${r.visibility}`,
		);
		expect(edited.visibility).toBe('private');
		// Withdrawing a component that was never submitted is refused, which
		// checks the route without putting it in 21st's review queue.
		await expectError(
			'components.submitReview',
			() =>
				api.components.submitReview({
					slug: SLUG,
					body: { action: 'withdraw' },
				}),
			[[400, 'invalid_transition']],
		);
		const hidden = await step(
			'components.unpublish',
			() => api.components.unpublish({ slug: SLUG }),
			(r) => `visibility=${r.visibility} already=${r.already}`,
		);
		expect(hidden.visibility).toBe('private');

		const mine = await step(
			'components.search (mine)',
			() => api.components.search({ q: 'corsair plugin test', scope: 'mine' }),
			(r) => `${r.results.length} results`,
		);
		expect(mine.results).toBeDefined();

		const own = await step(
			'components.getInstallPackage',
			() =>
				api.components.getInstallPackage({
					username: direct.username ?? '',
					slug: SLUG,
				}),
			(p) => `${p.files.length} files, runtime=${p.runtime}`,
		);
		expect(own.files.some((f) => f.content?.includes('v3'))).toBe(true);

		// A revision draft of a published component can't be deleted (409
		// draft_published); it closes when it is published again.
		const revision = await step(
			'drafts.createRevision',
			() => api.drafts.createRevision({ componentId }),
			(d) => `state=${d.state}`,
		);
		expect(revision.state).toBe('draft');
		const revisionId = revision.draft_id ?? '';
		await expectError(
			'drafts.delete (revision)',
			() => api.drafts.delete({ draftId: revisionId }),
			[[409, 'draft_published']],
		);
		const revisionCover = await waitForCover(api, revisionId);
		log('  (cover)', revisionCover);
		const closed = await step(
			'drafts.publish (revision)',
			() =>
				api.drafts.publish({
					draftId: revisionId,
					body: {
						...source('Corsair plugin test v3'),
						expectedComponentId: componentId,
					},
				}),
			(r) => `visibility=${r.visibility} is_new=${r.is_new}`,
		);
		expect(closed.component_id).toBe(componentId);
		expect(closed.visibility).toBe('private');

		const scratch = await step(
			'drafts.create (scratch)',
			() =>
				api.drafts.create({
					body: source('Corsair plugin scratch', 'corsair-plugin-test-scratch'),
				}),
			(d) => `state=${d.state}`,
		);
		await step(
			'drafts.delete',
			() => api.drafts.delete({ draftId: scratch.draft_id ?? '' }),
			() => 'scratch draft deleted',
		);
		const gone = await api.drafts.get({ draftId: scratch.draft_id ?? '' }).then(
			(d) => String(d.state),
			(e: { status?: number }) => `HTTP ${e.status}`,
		);
		log('drafts.get (after delete)', gone);
		expect(['deleted', 'HTTP 404']).toContain(gone);
	},
	900_000,
);
