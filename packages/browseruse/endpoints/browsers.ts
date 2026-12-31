import { logEventFromContext } from 'corsair/core';
import { BrowserUseAPIError, send } from '../client';
import { DOWNLOAD_LINK_MS, fetchStored } from './files';
import type { BrowserUseSaveContext } from './save';
import { browserUseLogContext, logDone, saveBrowser } from './save';
import type { BrowserUseEndpointInputs } from './types';
import {
	BrowsersCreateInputSchema,
	BrowsersCreateOutputSchema,
	BrowsersGetInputSchema,
	BrowsersGetOutputSchema,
	BrowsersListInputSchema,
	BrowsersListOutputSchema,
	BrowsersStopInputSchema,
	BrowsersStopOutputSchema,
	BrowserUseEndpointInputSchemas as Input,
	BrowserUseEndpointOutputSchemas as Output,
} from './types';

export async function browsersCreate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersCreate'],
) {
	const body = BrowsersCreateInputSchema.parse(input);
	const raw = await send(ctx, '/browsers', {
		method: 'POST',
		body,
	});
	const browser = BrowsersCreateOutputSchema.parse(raw);
	await saveBrowser(ctx, browser);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.browsers.create',
		{},
		'completed',
	);
	return browser;
}

export async function browsersGet(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersGet'],
) {
	const validated = BrowsersGetInputSchema.parse(input);
	const raw = await send(ctx, `/browsers/${encodeURIComponent(validated.id)}`);
	const browser = BrowsersGetOutputSchema.parse(raw);
	await saveBrowser(ctx, browser);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.browsers.get',
		{},
		'completed',
	);
	return browser;
}

export async function browsersList(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersList'],
) {
	const query = BrowsersListInputSchema.parse(input);
	const raw = await send(ctx, '/browsers', { query });
	const page = BrowsersListOutputSchema.parse(raw);
	for (const browser of page.items) await saveBrowser(ctx, browser);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.browsers.list',
		{},
		'completed',
	);
	return page;
}

/** Closing a CDP connection does not stop the browser; this does, and refunds unused time. */
export async function browsersStop(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersStop'],
) {
	const validated = BrowsersStopInputSchema.parse(input);
	const raw = await send(ctx, `/browsers/${encodeURIComponent(validated.id)}`, {
		method: 'PATCH',
		body: { action: 'stop' },
		stops: true,
	});
	const browser = BrowsersStopOutputSchema.parse(raw);
	await saveBrowser(ctx, browser);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.browsers.stop',
		{},
		'completed',
	);
	return browser;
}

const downloadsPath = (id: string) =>
	`/browsers/${encodeURIComponent(id)}/downloads`;

/** Files the browser downloaded. */
export async function browsersListDownloads(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersListDownloads'],
) {
	const { id, ...query } = Input.browsersListDownloads.parse(input);
	const result = Output.browsersListDownloads.parse(
		await send(ctx, downloadsPath(id), { query }),
	);
	await logDone(ctx, 'browsers.listDownloads');
	return result;
}

const DOWNLOAD_PAGES = 10;

export async function browsersDownloadFile(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['browsersDownloadFile'],
) {
	const { id, path } = Input.browsersDownloadFile.parse(input);
	let cursor: string | null | undefined;
	for (let page = 0; page < DOWNLOAD_PAGES; page++) {
		const linkEndsAt = Date.now() + DOWNLOAD_LINK_MS;
		const { files, hasMore, nextCursor } = Output.browsersListDownloads.parse(
			await send(ctx, downloadsPath(id), {
				query: { includeUrls: true, limit: 100, cursor },
			}),
		);
		const file = files.find((item) => item.path === path);
		if (file || !hasMore || !nextCursor) {
			const result = Output.browsersDownloadFile.parse(
				await fetchStored(file, path, linkEndsAt),
			);
			await logDone(ctx, 'browsers.downloadFile');
			return result;
		}
		cursor = nextCursor;
	}
	throw new BrowserUseAPIError(
		`The file is not among the first ${DOWNLOAD_PAGES * 100} downloads. Page through browsers.listDownloads with includeUrls to get a link to it.`,
	);
}
