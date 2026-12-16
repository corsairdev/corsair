import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { FileOutput } from 'corsair/http';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { ProcoreContext } from '../index';

/**
 * Procore's file links (file versions, attachments, photos, drawing PDFs) need
 * the Procore token to open, and Procore redirects them to its storage
 * provider. The token goes to Procore hosts only, never along a redirect to
 * another host (developers.procore.com/documentation/secure-file-access-tips).
 */
export const PROCORE_FILE_HOST = /(^|\.)procore\.com$/i;

/** Core's default file limit (25 MiB): larger files fail with that reason. */
export const PROCORE_DOWNLOAD_MAX_BYTES = 25 * 1024 * 1024;

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 120_000;

export const ProcoreFileDownloadInputSchema = z
	.object({
		url: z
			.string()
			.url()
			.describe(
				'A file link from a Procore answer (for example `file_versions[].url`, an attachment `url`, a photo `url`): an https link on any public host.',
			),
	})
	.strict();

export type ProcoreFileDownloadInput = z.infer<
	typeof ProcoreFileDownloadInputSchema
>;

export const PROCORE_FILE_DOWNLOAD_DESCRIPTION =
	"Downloads a Procore file link with the account's Procore token and returns the file. Takes a `url` from a Procore answer (file versions, attachments, photos, drawings) on any public https host. Procore redirects to its storage provider; the token is sent to Procore hosts only. Files over 25 MiB fail with that reason.";

/** Not an IP literal, localhost or an internal name: the link must be a public host. */
export function isPublicHost(hostname: string): boolean {
	const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
	if (!host.includes('.') || host.includes(':')) return false;
	if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return false;
	return !/(^|\.)(localhost|local|internal|localdomain|home|lan)$/.test(host);
}

function fail(reason: string): never {
	throw new Error(`Procore files.download: ${reason}`);
}

function filenameOf(response: Response, url: URL): string | undefined {
	const disposition = response.headers.get('content-disposition') ?? '';
	const quoted = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
	if (quoted?.[1]) {
		try {
			return decodeURIComponent(quoted[1]).slice(0, 200);
		} catch {
			return quoted[1].slice(0, 200);
		}
	}
	const last = url.pathname.split('/').filter(Boolean).pop();
	return last ? decodeURIComponent(last).slice(0, 200) : undefined;
}

/** Reads the body up to the limit; a longer body fails with the limit as its reason. */
async function readCapped(response: Response): Promise<Uint8Array> {
	const declared = Number(response.headers.get('content-length') ?? '');
	if (Number.isFinite(declared) && declared > PROCORE_DOWNLOAD_MAX_BYTES) {
		await response.body?.cancel().catch(() => undefined);
		fail(`the file is ${declared} bytes, over the 25 MiB limit`);
	}
	const reader = response.body?.getReader();
	if (!reader) return new Uint8Array();
	const parts: Uint8Array[] = [];
	let total = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.byteLength;
		if (total > PROCORE_DOWNLOAD_MAX_BYTES) {
			await reader.cancel().catch(() => undefined);
			fail('the file is over the 25 MiB limit');
		}
		parts.push(value);
	}
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const part of parts) {
		bytes.set(part, offset);
		offset += part.byteLength;
	}
	return bytes;
}

export const downloadProcoreFile: CorsairEndpoint<
	ProcoreContext,
	ProcoreFileDownloadInput,
	FileOutput
> = async (ctx, input) => {
	const parsed = ProcoreFileDownloadInputSchema.safeParse(input ?? {});
	if (!parsed.success) {
		fail(
			parsed.error.issues
				.slice(0, 3)
				.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`)
				.join('; '),
		);
	}
	if (!ctx.key) throw new AuthMissingError('procore', 'oauth_2');
	let url = new URL(parsed.data.url);
	// Procore: "developers should not assume any particular hostnames for
	// download links", so any public https host is followed; the token goes to
	// procore.com hosts only.
	if (url.protocol !== 'https:' || !isPublicHost(url.hostname)) {
		fail('the url must be an https link on a public host');
	}
	for (let hop = 0; ; hop++) {
		const procoreHost = PROCORE_FILE_HOST.test(url.hostname);
		let response: Response;
		try {
			response = await fetch(url, {
				headers: procoreHost ? { Authorization: `Bearer ${ctx.key}` } : {},
				redirect: 'manual',
				signal: AbortSignal.timeout(TIMEOUT_MS),
			});
		} catch (error) {
			if (error instanceof Error && error.name === 'TimeoutError') {
				fail(`no answer from ${url.hostname} within 120 seconds`);
			}
			fail(`could not reach ${url.hostname} (network or DNS error)`);
		}
		if (response.status >= 300 && response.status < 400) {
			await response.body?.cancel().catch(() => undefined);
			const location = response.headers.get('location');
			if (!location) fail(`a ${response.status} redirect without a Location`);
			if (hop >= MAX_REDIRECTS) fail('too many redirects');
			url = new URL(location, url);
			if (url.protocol !== 'https:' || !isPublicHost(url.hostname)) {
				fail('a redirect to a non-https or non-public link');
			}
			continue;
		}
		if (!response.ok) {
			await response.body?.cancel().catch(() => undefined);
			if (response.status === 401) {
				fail('Procore refused the token (401); reconnect the account');
			}
			if (response.status === 403) {
				fail(
					procoreHost
						? "Procore refused access to this file (403): the account can't open it"
						: 'the storage link was refused (403): it has expired; read the record again for a fresh link',
				);
			}
			if (response.status === 404) fail('no file at this link (404)');
			fail(`${url.hostname} answered HTTP ${response.status}`);
		}
		const bytes = await readCapped(response);
		await logEventFromContext(
			ctx,
			'procore.operation',
			{ operationId: 'files.download' },
			'completed',
		);
		return toFileOutput(bytes, response.headers.get('content-type'), {
			filename: filenameOf(response, url),
			maxBytes: PROCORE_DOWNLOAD_MAX_BYTES,
		});
	}
};

export const procoreFileDownloadSchemas = {
	input: ProcoreFileDownloadInputSchema,
	output: FileOutputSchema,
};
