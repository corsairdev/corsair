import { ApiError } from 'corsair/http';
import type { GtmetrixContext } from './context';
import { EndpointOutputSchemas } from './endpoints/types';
import { gtmetrix } from './index';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite against the real GTmetrix API. Needs GTMETRIX_API_KEY (a free
 * Basic account key from https://gtmetrix.com/api/); skips without it.
 *
 * Free accounts get a few one-off API credits, so tests cost money: the run
 * starts ONE metrics-only test (0.6 credits) on example.com, reads its
 * report and files, then deletes the report and the page. Everything it
 * creates (a tag, alert conditions) it removes again.
 * Run: GTMETRIX_API_KEY=... npx jest api.test.ts
 */
const key = process.env.GTMETRIX_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('GTMETRIX_API_KEY is not set; skipping the GTmetrix live suite');
}

type Call = (input?: unknown) => Promise<Record<string, unknown>>;

live('GTmetrix live', () => {
	const plugin = gtmetrix();
	const nested = plugin.endpoints as unknown as Record<
		string,
		Record<
			string,
			(ctx: GtmetrixContext, input: unknown) => Promise<Record<string, unknown>>
		>
	>;
	const ctx = { key } as GtmetrixContext;
	const op = (id: string): Call => {
		const [group, action] = id.split('.') as [string, string];
		return (input = {}) => nested[group]![action]!(ctx, input);
	};
	const check = (id: string, result: unknown) => {
		const schema =
			EndpointOutputSchemas[id as keyof typeof EndpointOutputSchemas];
		expect(schema.safeParse(result).success).toBe(true);
		expect(JSON.stringify(result)).not.toContain(key);
	};
	const data = (result: Record<string, unknown>) =>
		result.data as {
			id: string;
			type: string;
			attributes: Record<string, unknown>;
		};

	it('reads the account, browsers, locations and devices', async () => {
		const status = await op('status.get')();
		check('status.get', status);
		expect(data(status).id).toBeUndefined();
		expect(typeof data(status).attributes.api_credits).toBe('number');

		const browsers = await op('browsers.list')();
		check('browsers.list', browsers);
		const browser = (browsers.data as { id: string }[])[0]!;
		check('browsers.get', await op('browsers.get')({ browserId: browser.id }));

		const locations = await op('locations.list')();
		check('locations.list', locations);
		const location = (locations.data as { id: string }[])[0]!;
		check(
			'locations.get',
			await op('locations.get')({ locationId: location.id }),
		);

		const devices = await op('simulatedDevices.list')();
		check('simulatedDevices.list', devices);
		const device = (devices.data as { id: string }[])[0]!;
		check(
			'simulatedDevices.get',
			await op('simulatedDevices.get')({ deviceId: device.id }),
		);

		check('tests.list', await op('tests.list')({ pageSize: 5 }));
		check('pages.list', await op('pages.list')({ pageSize: 5 }));
	}, 60_000);

	it('creates, updates, lists and deletes a page tag', async () => {
		const name = `corsair-live-${Date.now().toString(36)}`;
		const created = await op('pageTags.create')({ name, color: 'FF8800' });
		check('pageTags.create', created);
		const tagId = data(created).id;
		try {
			check('pageTags.get', await op('pageTags.get')({ tagId }));
			const updated = await op('pageTags.update')({
				tagId,
				description: 'Made by the Corsair live suite',
			});
			check('pageTags.update', updated);
			expect(data(updated).attributes.description).toBe(
				'Made by the Corsair live suite',
			);
			const tags = await op('pageTags.list')();
			check('pageTags.list', tags);
			expect((tags.data as { id: string }[]).map((t) => t.id)).toContain(tagId);
		} finally {
			check('pageTags.delete', await op('pageTags.delete')({ tagId }));
		}
	}, 60_000);

	it('answers a bad key with a 401 that does not carry the key', async () => {
		const bad = 'not-a-real-gtmetrix-key-0000';
		const error = await nested.status!.get!(
			{ key: bad } as GtmetrixContext,
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toMatch(/^GTmetrix 401: /);
		expect(JSON.stringify(error)).not.toContain(bad);
	});

	it('answers an unknown report with a 404 and its reason', async () => {
		const error = await op('reports.get')({ reportId: 'zzzzzzzz' }).catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toMatch(/^GTmetrix 404: /);
	});

	// Spends 0.6 credits. Set GTMETRIX_SPEND_CREDITS=1 to run it.
	const spend = process.env.GTMETRIX_SPEND_CREDITS === '1' ? it : it.skip;
	spend(
		'runs one metrics-only test, reads the report, page and files, then deletes them',
		async () => {
			const started = await op('tests.start')({
				url: 'https://example.com/',
				report: 'none',
			});
			check('tests.start', started);
			const testId = data(started).id;

			let polled: Record<string, unknown> = started;
			for (let i = 0; i < 40; i++) {
				await new Promise((resolve) => setTimeout(resolve, 3_000));
				polled = await op('tests.get')({ testId });
				check('tests.get', polled);
				const current = data(polled);
				if (current.type === 'report') break;
				if (current.attributes.state === 'error') {
					throw new Error(`test failed: ${String(current.attributes.error)}`);
				}
			}
			const failures: string[] = [];
			const step = async (name: string, run: () => Promise<void>) => {
				try {
					await run();
					console.log(`ok ${name}`);
				} catch (error) {
					failures.push(`${name}: ${(error as Error).message.slice(0, 300)}`);
				}
			};
			const report = data(polled);
			expect(report.type).toBe('report');
			const reportId = report.id;
			const pageId = String(report.attributes.page);

			try {
				await step('reports.get', async () =>
					check('reports.get', await op('reports.get')({ reportId })),
				);
				await step('reports.resource screenshot.jpg', async () => {
					const shot = await op('reports.resource')({
						reportId,
						resource: 'screenshot.jpg',
					});
					check('reports.resource', shot);
					expect(shot.contentType).toBe('image/jpeg');
				});
				await step('reports.resource net.har', async () => {
					const har = await op('reports.resource')({
						reportId,
						resource: 'net.har',
					});
					check('reports.resource', har);
					expect(Number(har.byteLength)).toBeGreaterThan(100);
				});
				// Every other free file the report links to (a metrics-only
				// report has fewer). report.pdf costs credits and is skipped.
				const links = (
					(await op('reports.get')({ reportId })).data as {
						links?: Record<string, string>;
					}
				).links;
				const files = Object.values(links ?? {})
					.map((link) => /\/resources\/([^/?]+)/.exec(String(link))?.[1])
					.filter(
						(name): name is string =>
							!!name &&
							!['report.pdf', 'screenshot.jpg', 'net.har'].includes(name),
					);
				for (const resource of files) {
					await step(`reports.resource ${resource}`, async () => {
						const file = await op('reports.resource')({ reportId, resource });
						check('reports.resource', file);
						console.log(
							`${resource}: ${file.contentType}, ${file.byteLength} bytes`,
						);
					});
				}
				// The documented name maps to the one GTmetrix serves.
				await step('reports.resource resource-summary', async () => {
					check(
						'reports.resource',
						await op('reports.resource')({
							reportId,
							resource: 'resource-summary',
						}),
					);
				});

				for (const id of [
					'pages.get',
					'pages.latestReport',
					'pages.reports',
					'pages.alertEvents',
				]) {
					await step(id, async () => check(id, await op(id)({ pageId })));
				}

				const tag = await op('pageTags.create')({
					name: `corsair-live-${Date.now().toString(36)}`,
				});
				const tagId = data(tag).id;
				try {
					await step('pages.attachTags', async () => {
						const attached = await op('pages.attachTags')({
							pageId,
							tagIds: [tagId],
						});
						check('pages.attachTags', attached);
						expect(data(attached).attributes.page_tags).toContain(tagId);
					});
					await step('pages.detachTags', async () =>
						check(
							'pages.detachTags',
							await op('pages.detachTags')({ pageId, tagIds: [tagId] }),
						),
					);
					await step('pageTags.attachPages', async () =>
						check(
							'pageTags.attachPages',
							await op('pageTags.attachPages')({ tagId, pageIds: [pageId] }),
						),
					);
					await step('pageTags.detachPages', async () =>
						check(
							'pageTags.detachPages',
							await op('pageTags.detachPages')({ tagId, pageIds: [pageId] }),
						),
					);
				} finally {
					await op('pageTags.delete')({ tagId });
				}

				await step('pages.performanceMonitor monthly', async () =>
					check(
						'pages.performanceMonitor',
						await op('pages.performanceMonitor')({
							pageId,
							frequency: 'monthly',
						}),
					),
				);
				await step('pages.performanceMonitor off', async () =>
					check(
						'pages.performanceMonitor',
						await op('pages.performanceMonitor')({ pageId, frequency: 'no' }),
					),
				);
				await step('pages.updateAlertConditions', async () =>
					check(
						'pages.updateAlertConditions',
						await op('pages.updateAlertConditions')({
							pageId,
							conditions: [{ metric: 'onload', operator: '>', value: 30_000 }],
						}),
					),
				);
				await step('pages.alertConditions', async () =>
					check(
						'pages.alertConditions',
						await op('pages.alertConditions')({ pageId }),
					),
				);
				await step('pages.deleteAlertConditions', async () =>
					check(
						'pages.deleteAlertConditions',
						await op('pages.deleteAlertConditions')({ pageId }),
					),
				);
			} finally {
				check('reports.delete', await op('reports.delete')({ reportId }));
				const pageGone = await op('pages.delete')({ pageId }).catch(
					(e: unknown) => e,
				);
				// Deleting the page's only report can remove the page with it.
				if (pageGone instanceof ApiError) expect(pageGone.status).toBe(404);
				else check('pages.delete', pageGone);
			}
			expect(failures).toEqual([]);
		},
		240_000,
	);
});
