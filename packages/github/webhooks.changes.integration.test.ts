import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { github } from './index';
import {
	commentPayload,
	issuePayload,
	pullRequestPayload,
	repositoryPayload,
	sender,
} from './webhooks/fixtures';

async function buildCorsair() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'github');
	const corsair = createCorsair({
		plugins: [github({})],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? 'test-kek-0123456789abcdef0123456789abcdef',
	});
	await corsair.github.keys.issue_new_dek();
	return { corsair, testDb };
}

type Corsair = Awaited<ReturnType<typeof buildCorsair>>['corsair'];

const deliver = (
	corsair: Corsair,
	event: string,
	action: string,
	body: Record<string, unknown>,
) =>
	processWebhook(
		corsair,
		{ 'content-type': 'application/json', 'x-github-event': event },
		JSON.stringify({ action, repository: repositoryPayload, sender, ...body }),
		{},
		{ plugin: 'github', hubVerified: true },
	);

describe('github webhooks save through applyChanges', () => {
	let corsair: Corsair;
	let testDb: Awaited<ReturnType<typeof buildCorsair>>['testDb'];
	beforeEach(async () => {
		const built = await buildCorsair();
		corsair = built.corsair;
		testDb = built.testDb;
	});
	afterEach(() => {
		jest.restoreAllMocks();
		testDb.cleanup();
	});

	const issueEvent = (action: string, over = {}) =>
		deliver(corsair, 'issues', action, { issue: issuePayload(over) });

	it('saves an opened issue', async () => {
		const res = await issueEvent('opened');
		expect(res.response?.success).toBe(true);
		expect(
			(await corsair.github.db.issues.findByEntityId('700'))?.data.title,
		).toBe('Crash on start');
	});

	it('does not overwrite a newer issue with an older delivery', async () => {
		await issueEvent('edited', {
			title: 'New',
			updated_at: '2026-12-02T10:00:00Z',
		});
		await issueEvent('labeled', {
			title: 'Old',
			updated_at: '2026-12-01T10:00:00Z',
		});
		expect(
			(await corsair.github.db.issues.findByEntityId('700'))?.data.title,
		).toBe('New');
	});

	it('soft-deletes a deleted issue and keeps the row', async () => {
		await issueEvent('opened');
		await issueEvent('deleted');
		const row = await corsair.github.db.issues.findByEntityId('700');
		expect(row?.data.deletedAt).toBeTruthy();
	});

	it('soft-deletes a deleted comment', async () => {
		await deliver(corsair, 'issue_comment', 'created', {
			issue: issuePayload(),
			comment: commentPayload(),
		});
		await deliver(corsair, 'issue_comment', 'deleted', {
			issue: issuePayload(),
			comment: commentPayload(),
		});
		const row = await corsair.github.db.comments.findByEntityId('900');
		expect(row?.data.body).toBe('Looking');
		expect(row?.data.deletedAt).toBeTruthy();
	});

	it.each(['edited', 'assigned', 'unassigned'])(
		'refreshes the pull request row on pull_request %s',
		async (action) => {
			await deliver(corsair, 'pull_request', 'opened', {
				number: 8,
				pull_request: pullRequestPayload(),
			});
			const res = await deliver(corsair, 'pull_request', action, {
				number: 8,
				pull_request: pullRequestPayload({
					title: `Title after ${action}`,
					updated_at: '2026-12-02T12:00:00Z',
				}),
			});
			expect(res.response?.success).toBe(true);
			expect(
				(await corsair.github.db.pullRequests.findByEntityId('800'))?.data
					.title,
			).toBe(`Title after ${action}`);
		},
	);

	it('answers 500 so the delivery is retried when the save fails', async () => {
		jest.spyOn(testDb.db, 'insertInto').mockImplementation(() => {
			throw new Error('db down');
		});
		const res = await issueEvent('opened');
		expect(res.response).toMatchObject({ success: false, statusCode: 500 });
		expect(String(res.response?.error)).toContain('db down');
	});
});
