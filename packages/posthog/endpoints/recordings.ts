import type { BinaryResponse } from 'corsair/http';
import { PostHogAPIError } from '../client';
import type { ReplayPart } from '../replay';
import {
	ReplayTimeline,
	readReplayPart,
	sinceLastPage,
	tabsWithoutPage,
} from '../replay';
import type { ApiRequest } from './api';
import {
	defineApiEndpoint,
	defineApiEndpointWith,
	ENVIRONMENT,
	PROJECT,
	pathId,
} from './api';
import { SnapshotSourcesSchema } from './read-types';

// Recordings live under the environment path; for most teams the environment
// id is the project id.

export const sessionRecordingsList = defineApiEndpoint<'sessionRecordingsList'>(
	'sessionRecordingsList',
	'posthog.sessionRecordings.list',
	(input) => ({
		path: `${ENVIRONMENT}/session_recordings/`,
		// PostHog takes these lists as JSON text.
		query: Object.fromEntries(
			Object.entries(input).map(([key, value]) => [
				key,
				Array.isArray(value) ? JSON.stringify(value) : value,
			]),
		),
		log: {
			date_from: input.date_from,
			date_to: input.date_to,
			limit: input.limit,
			offset: input.offset,
		},
	}),
);

export const sessionRecordingsGet = defineApiEndpoint<'sessionRecordingsGet'>(
	'sessionRecordingsGet',
	'posthog.sessionRecordings.get',
	(input) => ({
		path: `${ENVIRONMENT}/session_recordings/${pathId(input.id)}/`,
		log: { id: input.id },
	}),
);

export const sessionRecordingPlaylistsList =
	defineApiEndpoint<'sessionRecordingPlaylistsList'>(
		'sessionRecordingPlaylistsList',
		'posthog.sessionRecordingPlaylists.list',
		(input) => ({
			path: `${PROJECT}/session_recording_playlists/`,
			query: input,
			log: input,
		}),
	);

const recording = (id: string) =>
	`${ENVIRONMENT}/session_recordings/${pathId(id)}`;

/** The parts a recording is stored in, or the bytes of a range of them. */
const partsRequest = (id: string): ApiRequest => ({
	path: `${recording(id)}/snapshots/`,
	query: { blob_v2: true },
	noWait: true,
});
const rangeRequest = (id: string, first: number, last: number): ApiRequest => ({
	path: `${recording(id)}/snapshots/`,
	query: { source: 'blob_v2', start_blob_key: first, end_blob_key: last },
	binary: true,
	noWait: true,
});

async function readRange(
	// Unknown from `send`: readReplayPart checks every line it reads.
	send: (request: ApiRequest) => Promise<unknown>,
	id: string,
	first: number,
	last: number,
) {
	const file = (await send(rangeRequest(id, first, last))) as BinaryResponse;
	return readReplayPart(file.bytes);
}

export const sessionRecordingsSnapshots =
	defineApiEndpointWith<'sessionRecordingsSnapshots'>(
		'sessionRecordingsSnapshots',
		'posthog.sessionRecordings.snapshots',
		async ({ id, start_blob_key, end_blob_key }, send) => {
			if (start_blob_key === undefined)
				return { result: await send(partsRequest(id)), log: { id } };
			const { events, skipped } = await readRange(
				send,
				id,
				start_blob_key,
				end_blob_key ?? start_blob_key,
			);
			return {
				result: { events, skipped_events: skipped },
				log: { id, start_blob_key, end_blob_key },
			};
		},
	);

type TabEvent = ReplayPart['events'][number];

// A part is up to about 1 MB; eight at a time keeps one download small.
const PARTS_PER_REQUEST = 8;
const PARTS_PER_CALL = 48;

export const sessionRecordingsTimeline =
	defineApiEndpointWith<'sessionRecordingsTimeline'>(
		'sessionRecordingsTimeline',
		'posthog.sessionRecordings.timeline',
		async ({ id, start_blob_key, max_steps = 300 }, send) => {
			const { sources } = SnapshotSourcesSchema.parse(
				await send(partsRequest(id)),
			);
			const parts = sources.filter((part) => part.source === 'blob_v2');
			if (sources.length && !parts.length)
				throw new Error(
					`[posthog] this recording is stored as ${sources[0]?.source}, which the timeline can't read; open it in PostHog instead`,
				);
			const keys = parts.map((part) => Number(part.blob_key));
			const oldest = Math.min(...keys);
			const last = Math.max(-1, ...keys);
			const first = start_blob_key ?? oldest;
			const timeline = new ReplayTimeline(
				Date.parse(parts[0]?.start_timestamp ?? '') || 0,
			);
			let skipped = 0;
			const follow = ({ window_id, event }: TabEvent, quiet = false) => {
				try {
					timeline.add(window_id, event, quiet);
				} catch {
					skipped += 1;
				}
			};

			// A later piece can start in the middle of a page. PostHog takes a new
			// snapshot every few minutes, so the page is usually one request back.
			const searched = new Set<string>();
			const counted = new Set<number>();
			// For the whole call, however many tabs need an earlier page.
			let lookback = PARTS_PER_CALL;
			const restorePages = async (events: TabEvent[]) => {
				const waiting = new Map<string, TabEvent[]>();
				for (const tab of tabsWithoutPage(events))
					if (!timeline.knows(tab) && !searched.has(tab)) {
						waiting.set(tab, []);
						// The same parts would give the same answer next time.
						searched.add(tab);
					}
				let end = first - 1;
				while (waiting.size && end >= oldest && lookback > 0) {
					const begin = Math.max(oldest, end - PARTS_PER_REQUEST + 1);
					const earlier = await readRange(send, id, begin, end);
					// The page may miss what these events changed.
					if (!counted.has(begin)) skipped += earlier.skipped;
					counted.add(begin);
					lookback -= end - begin + 1;
					for (const [tab, later] of waiting) {
						const own = [
							...earlier.events.filter(({ window_id }) => window_id === tab),
							...later,
						];
						const page = sinceLastPage(own);
						waiting.set(tab, own);
						if (!page) continue;
						for (const event of page) follow(event, true);
						waiting.delete(tab);
					}
					end = begin - 1;
				}
			};

			let next = first;
			while (
				next <= last &&
				next < first + PARTS_PER_CALL &&
				timeline.steps.length < max_steps
			) {
				const end = Math.min(next + PARTS_PER_REQUEST - 1, last);
				let part: ReplayPart;
				try {
					part = await readRange(send, id, next, end);
					if (first > oldest) await restorePages(part.events);
				} catch (error) {
					// PostHog's limit partway: give what is read, and where to go on.
					const limited =
						error instanceof PostHogAPIError && error.status === 429;
					if (limited && next > first) break;
					throw error;
				}
				skipped += part.skipped;
				for (const event of part.events) follow(event);
				next = end + 1;
			}
			return {
				result: {
					id,
					// Parts of different tabs overlap in time. `at` is exact and sorts as
					// text; `seconds` is rounded.
					steps: [...timeline.steps].sort((a, b) =>
						a.at < b.at ? -1 : a.at > b.at ? 1 : 0,
					),
					next_blob_key: next <= last ? next : null,
					skipped_events: skipped + timeline.unreadChanges,
					foreign_elements: [...timeline.foreignElements],
				},
				log: { id, start_blob_key },
			};
		},
	);

export const sessionRecordingsConsoleLogs =
	defineApiEndpoint<'sessionRecordingsConsoleLogs'>(
		'sessionRecordingsConsoleLogs',
		'posthog.sessionRecordings.consoleLogs',
		({ id, ...query }) => ({
			path: `${PROJECT}/session_recordings/${pathId(id)}/console_logs/`,
			query,
			log: { id, level: query.level },
		}),
	);

// PostHog's own summary, the one its replay player's Summarize button makes.
export const sessionRecordingsSummarize =
	defineApiEndpoint<'sessionRecordingsSummarize'>(
		'sessionRecordingsSummarize',
		'posthog.sessionRecordings.summarize',
		({ id }) => ({
			path: `${PROJECT}/vision/scanners/inline_scan/`,
			method: 'POST',
			body: { built_in: 'summarize_recording', session_ids: [id] },
			// It uses credits, so nothing sends it a second time.
			noWait: true,
			log: { id },
		}),
	);

export const sessionRecordingsSummaries =
	defineApiEndpoint<'sessionRecordingsSummaries'>(
		'sessionRecordingsSummaries',
		'posthog.sessionRecordings.summaries',
		({ id, scan_id, ...query }) => ({
			path: scan_id
				? `${PROJECT}/vision/scanners/${pathId(scan_id)}/observations/`
				: `${PROJECT}/vision/observations/`,
			query: { session_id: id, ...query },
			log: { id, scan_id },
		}),
	);
