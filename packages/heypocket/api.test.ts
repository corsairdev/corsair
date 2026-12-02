import { readFileSync, writeFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { heypocket } from './index';
import {
	heyPocketEventName,
	heyPocketWebhookSchemas,
	verifyHeyPocketSignature,
} from './webhooks';

/**
 * Live run against a Pocket account. Skipped unless the key is set (CI never
 * runs files named api.test.ts):
 *
 *   HEYPOCKET_API_KEY=pk_... npx jest api.test.ts
 *
 * Reads the account's recordings, transcripts, search, tags and folders, then
 * creates a recording with recordings.createUploadUrl and uploads
 * HEYPOCKET_LIVE_AUDIO (an mp3) when it is set, and waits for Pocket to
 * transcribe it. With HEYPOCKET_WEBHOOK_SECRET and HEYPOCKET_WEBHOOK_DELIVERIES
 * (a JSON file of captured deliveries: [{ headers, content }]) it checks every
 * captured delivery's signature with the plugin's verifier. A personal key
 * gets 401/403 on the organization and users routes; the run calls one of
 * each and counts that answer. HEYPOCKET_LIVE_REPORT=<file> writes the steps.
 */
const key = process.env.HEYPOCKET_API_KEY;
const describeIfKey = key ? describe : describe.skip;
if (!key) console.warn('Skipping Pocket live run: set HEYPOCKET_API_KEY.');

type Step = { id: string; ok: boolean; status?: number; note?: string };

// `unknown` because the value is any parsed response.
function pick(value: unknown, ...path: (string | number)[]): unknown {
	let node = value;
	for (const part of path) {
		node =
			typeof node === 'object' && node !== null
				? (node as Record<string | number, unknown>)[part]
				: undefined;
	}
	return node;
}

describeIfKey('Pocket live', () => {
	jest.setTimeout(600_000);
	const steps: Step[] = [];
	let corsair: ReturnType<typeof createCorsair> | undefined;

	// `unknown` because each operation takes its own input.
	const op = (id: string) => {
		let node: unknown = (corsair as unknown as { heypocket: { api: unknown } })
			.heypocket.api;
		for (const part of id.split('.'))
			node = (node as Record<string, unknown>)[part];
		return node as (input: unknown) => Promise<unknown>;
	};

	async function step(id: string, input: unknown = {}, allowed = [200]) {
		try {
			const value = await op(id)(input);
			steps.push({ id, ok: allowed.includes(200), status: 200 });
			return value;
		} catch (error) {
			const status = (error as { status?: number }).status;
			const note = (error as Error).message.slice(0, 200);
			if (key && note.includes(key)) throw new Error('key leaked in error');
			steps.push({
				id,
				ok: status !== undefined && allowed.includes(status),
				status,
				note,
			});
			return undefined;
		}
	}

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'heypocket', 'default');
		corsair = createCorsair({
			plugins: [heypocket({ key })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
	});

	afterAll(() => {
		const report = process.env.HEYPOCKET_LIVE_REPORT;
		if (report) writeFileSync(report, JSON.stringify(steps, null, 2));
		console.log(
			'Pocket live steps',
			steps.map(
				(s) =>
					`${s.ok ? 'ok' : 'FAILED'} ${s.status ?? '-'} ${s.id}${s.note ? ` (${s.note})` : ''}`,
			),
		);
	});

	it('reads recordings, transcripts, search, tags and folders', async () => {
		const list = await step('recordings.list', { limit: 10 });
		const first = pick(list, 'data', 0, 'id');
		expect(first).toEqual(expect.any(String));
		const one = await step('recordings.get', { id: first });
		expect(pick(one, 'data', 'id')).toBe(first);
		expect(Array.isArray(pick(one, 'data', 'transcript', 'segments'))).toBe(
			true,
		);
		await step('recordings.get', {
			id: first,
			include_transcript: false,
			include_summarizations: false,
		});
		const audio = await step('recordings.getAudioUrl', {
			id: first,
			expires_in: 60,
		});
		expect(pick(audio, 'data', 'signed_url')).toEqual(
			expect.stringMatching(/^https:\/\//),
		);
		const search = await step('recordings.search', {
			query: 'Pocket',
			limit: 3,
		});
		expect(pick(search, 'success')).toBe(true);
		await step('tags.list');
		const folders = await step('folders.list');
		expect(Array.isArray(pick(folders, 'data'))).toBe(true);
		await step('recordings.get', { id: 'no-such-recording' }, [404]);
		expect(steps.filter((s) => !s.ok)).toEqual([]);
	});

	it('answers the organization routes with a refusal for a personal key', async () => {
		const orgId =
			process.env.HEYPOCKET_ORG_ID ?? 'd8a4dd6f-6457-41a9-9c12-cfe27f35b8e6';
		await step('users.list', {}, [401, 403]);
		await step('organization.templates.list', { orgId }, [401, 403]);
		await step('organization.getAnalytics', { orgId }, [401, 403]);
		await step('organization.recordings.list', { orgId }, [401, 403]);
		expect(steps.filter((s) => !s.ok)).toEqual([]);
	});

	it('uploads a recording and waits for its transcript', async () => {
		const audio = process.env.HEYPOCKET_LIVE_AUDIO;
		if (!audio) {
			console.warn(
				'Skipping the upload: set HEYPOCKET_LIVE_AUDIO to an mp3 file.',
			);
			return;
		}
		const created = await step('recordings.createUploadUrl', {
			file_name: 'corsair-live.mp3',
			content_type: 'audio/mpeg',
			title: `Corsair live ${new Date().toISOString().slice(0, 16)}`,
			duration: 10,
		});
		const id = pick(created, 'data', 'recording_id');
		const url = pick(created, 'data', 'upload_url');
		expect(id).toEqual(expect.any(String));
		const put = await fetch(String(url), {
			method: 'PUT',
			headers: { 'content-type': 'audio/mpeg' },
			body: readFileSync(audio),
		});
		expect(put.status).toBe(200);
		let state: unknown;
		for (let i = 0; i < 40; i++) {
			const got = await op('recordings.get')({
				id,
				include_summarizations: false,
			});
			state = pick(got, 'data', 'state');
			if (Array.isArray(pick(got, 'data', 'transcript', 'segments'))) break;
			await new Promise((done) => setTimeout(done, 5000));
		}
		steps.push({
			id: 'upload + transcription',
			ok: true,
			note: `state ${String(state)}`,
		});
		expect(state).not.toBe('pending');
	});

	it('verifies captured webhook deliveries with the plugin', () => {
		const secret = process.env.HEYPOCKET_WEBHOOK_SECRET;
		const file = process.env.HEYPOCKET_WEBHOOK_DELIVERIES;
		if (!secret || !file) {
			console.warn(
				'Skipping delivery check: set HEYPOCKET_WEBHOOK_SECRET and HEYPOCKET_WEBHOOK_DELIVERIES.',
			);
			return;
		}
		const deliveries = JSON.parse(readFileSync(file, 'utf8')) as {
			headers: Record<string, string>;
			content: string;
		}[];
		expect(deliveries.length).toBeGreaterThan(0);
		for (const d of deliveries) {
			const timestamp = Number(d.headers['x-heypocket-timestamp']);
			const event = (JSON.parse(d.content) as { event: string }).event;
			const ok = verifyHeyPocketSignature(
				{
					headers: d.headers,
					payload: JSON.parse(d.content),
					rawBody: d.content,
				},
				secret,
				timestamp,
			);
			// The delivery routes to its event and parses with that event's schema.
			const routed = heyPocketEventName({
				headers: d.headers,
				body: JSON.parse(d.content),
			});
			expect(routed).toBe(event);
			const schema = Object.values(heyPocketWebhookSchemas).find((s) =>
				s.description.endsWith(`(${event}).`),
			);
			expect(schema?.payload.safeParse(JSON.parse(d.content)).success).toBe(
				true,
			);
			steps.push({
				id: `webhook ${event}`,
				ok,
				note: ok ? 'signature verified' : 'signature mismatch',
			});
			expect(ok).toBe(true);
		}
	});
});
