import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ApiError } from 'corsair/http';
import { readaiEndpointsNested } from './endpoints/catalog';
import type { ReadaiContext } from './index';
import { verifyReadaiSignature } from './webhooks';

// Live run against Read AI. Skipped unless these are set:
// - READAI_ACCESS_TOKEN: an OAuth access token with `meeting:read` (they last
//   10 minutes). Optional READAI_REGION=eu for an EU account, and
//   READAI_LIVE_MEETING_ID for a live-enabled meeting to read.
// - READAI_WEBHOOK_SIGNING_KEY and READAI_WEBHOOK_SIGNING_KEY_B: the keys of
//   the two webhooks whose test calls are in __fixtures__/live-test-calls.json.
const token = process.env.READAI_ACCESS_TOKEN;
const region = process.env.READAI_REGION === 'eu' ? 'eu' : 'us';
const keyA = process.env.READAI_WEBHOOK_SIGNING_KEY;
const keyB = process.env.READAI_WEBHOOK_SIGNING_KEY_B;

const withToken = token ? describe : describe.skip;
const withKeys = keyA && keyB ? describe : describe.skip;

if (!token)
	process.stderr.write(
		'Skipping Read AI live API tests. Set READAI_ACCESS_TOKEN (an OAuth access token with meeting:read).\n',
	);
if (!keyA || !keyB)
	process.stderr.write(
		'Skipping Read AI live webhook check. Set READAI_WEBHOOK_SIGNING_KEY and READAI_WEBHOOK_SIGNING_KEY_B.\n',
	);

function ctx(): ReadaiContext {
	// `unknown` because a test context fills only the fields the endpoints read.
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('live-test'),
		key: token,
		options: { region },
		db: {},
	} as unknown as ReadaiContext;
}

const ALL_EXPANDS = [
	'summary',
	'chapter_summaries',
	'action_items',
	'key_questions',
	'topics',
	'transcript',
	'metrics',
] as const;

withToken('Read AI API (live)', () => {
	it('lists, reads and reads live with the ids it found', async () => {
		const page = await readaiEndpointsNested.meetings.list(ctx(), {
			limit: 10,
		});
		expect(page.object).toBe('list');
		expect(Array.isArray(page.data)).toBe(true);
		const ids = (page.data ?? []).flatMap((m) => (m.id ? [m.id] : []));
		// A new account has the five sample reports Read AI adds.
		expect(ids.length).toBeGreaterThan(0);
		const first = ids[0] as string;

		const meeting = await readaiEndpointsNested.meetings.get(ctx(), {
			id: first,
			expand: [...ALL_EXPANDS],
		});
		expect(meeting.id).toBe(first);
		expect(JSON.stringify(meeting)).not.toContain('recording_download');

		const expanded = await readaiEndpointsNested.meetings.list(ctx(), {
			limit: 2,
			expand: ['summary', 'metrics'],
		});
		expect(expanded.data?.length).toBeLessThanOrEqual(2);
	}, 120_000);

	it('reads live data of a live-enabled meeting', async () => {
		// Only a live-enabled meeting has live data; any other answers 404.
		// Three of the five sample reports are live-enabled. Name one with
		// READAI_LIVE_MEETING_ID, or the test looks on the first page.
		const page = await readaiEndpointsNested.meetings.list(ctx(), {
			limit: 10,
		});
		const live =
			process.env.READAI_LIVE_MEETING_ID ??
			page.data?.find((m) => m.live_enabled === true)?.id;
		if (!live) {
			process.stderr.write(
				'readai live: no live-enabled meeting on the first page and no READAI_LIVE_MEETING_ID; meetings.getLive not checked\n',
			);
			return;
		}
		const liveMeeting = await readaiEndpointsNested.meetings.getLive(ctx(), {
			id: live,
			expand: ['transcript', 'chapter_summaries'],
		});
		expect(liveMeeting.id).toBe(live);
	}, 60_000);

	it('answers a well-formed id it does not know with a 404 that names no id', async () => {
		const error = await readaiEndpointsNested.meetings
			.get(ctx(), { id: '01HFYH0A6JM4R7MZ2E6X5T9BNP' })
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as ApiError).message).toBe(
			'Read AI 404: Meeting [REDACTED] not found',
		);
	}, 30_000);
});

withKeys('Read AI webhook test calls (live keys)', () => {
	it('verifies each recorded test call with its own webhook key only', () => {
		const { deliveries } = JSON.parse(
			readFileSync(
				join(__dirname, '__fixtures__', 'live-test-calls.json'),
				'utf8',
			),
		) as {
			deliveries: { headers: Record<string, string>; rawBody: string }[];
		};
		const [a, b] = deliveries;
		expect(verifyReadaiSignature(a!, keyA)).toBe(true);
		expect(verifyReadaiSignature(b!, keyB)).toBe(true);
		expect(verifyReadaiSignature(a!, `${keyB},${keyA}`)).toBe(true);
		expect(verifyReadaiSignature(a!, keyB)).toBe(false);
		expect(verifyReadaiSignature(b!, keyA)).toBe(false);
	});
});
