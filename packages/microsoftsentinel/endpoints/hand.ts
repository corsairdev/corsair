import type { DownloadDeps, FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { MicrosoftSentinelOperationEndpoint } from './operations';
import {
	parseMicrosoftSentinelInput,
	runMicrosoftSentinelOperation,
} from './operations';

/**
 * File imports hand their files over through signed Azure Storage links
 * (`fileContentUri`, a SAS URL on `<account>.blob.core.windows.net`). The
 * plugin uses those links itself and never returns them (Y20, Y32): a create
 * uploads the caller's file, and downloadErrorFile fetches the error file.
 */
const STORAGE_HOST = /^[a-z0-9]{3,24}\.blob\.core\.windows\.net$/;

/**
 * How the error file is fetched: core's resolver and pinned transport by
 * default. Tests swap in their own (`DownloadDeps`) so no socket is opened.
 */
export const errorFileDownload: { deps: DownloadDeps } = { deps: {} };

/** The longest an upload to the storage link may take. */
const UPLOAD_TIMEOUT_MS = 120_000;

/** A signed storage link, checked before anything is sent to it. */
// `unknown` because the link comes from Sentinel's JSON answer.
function storageLink(value: unknown, what: string): URL | undefined {
	if (typeof value !== 'string' || value.length === 0) return undefined;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(`Sentinel's ${what} link is not a URL`);
	}
	if (url.protocol !== 'https:' || !STORAGE_HOST.test(url.hostname)) {
		throw new Error(
			`Sentinel's ${what} link points outside Azure Blob Storage (${url.hostname}); the plugin only uses *.blob.core.windows.net links`,
		);
	}
	return url;
}

// `unknown` because the answer is untrusted JSON until its schema parses it.
function fileLink(json: unknown, file: 'importFile' | 'errorFile'): unknown {
	if (typeof json !== 'object' || json === null) return undefined;
	const properties = (json as { properties?: unknown }).properties;
	if (typeof properties !== 'object' || properties === null) return undefined;
	const entry = (properties as Record<string, unknown>)[file];
	if (typeof entry !== 'object' || entry === null) return undefined;
	return (entry as { fileContentUri?: unknown }).fileContentUri;
}

/** Azure Storage's error code from its XML answer (`<Code>AuthenticationFailed</Code>`). */
function storageCode(text: string): string | undefined {
	return /<Code>([A-Za-z]+)<\/Code>/.exec(text)?.[1];
}

/**
 * Creates the file import, then uploads `file` to the signed link Sentinel
 * answers with. Sentinel starts validating and ingesting once the upload
 * completes; fileImports.get shows the state. `importFile.fileSize` is set
 * from the file, and `importFile.fileName` from its name when left out.
 */
export const createFileImport: MicrosoftSentinelOperationEndpoint<
	'fileImports.create'
> = async (ctx, input) => {
	// The whole input is checked before the file is read or anything is sent.
	parseMicrosoftSentinelInput('fileImports.create', input);
	// Core's own size cap (25 MiB) and failure reasons apply (Y55).
	const resolved = await resolveFileInput(input.file as FileInput, {
		fallbackName: 'import',
	});
	const { properties } = input;
	const importFile = {
		...properties.importFile,
		fileName: properties.importFile?.fileName ?? resolved.filename,
		fileSize: resolved.bytes.byteLength,
	};
	let link: unknown;
	const created = await runMicrosoftSentinelOperation(
		'fileImports.create',
		ctx,
		{ ...input, properties: { ...properties, importFile } },
		{ onJson: (json) => (link = fileLink(json, 'importFile')) },
	);
	const id = input.fileImportId;
	const url = storageLink(link, 'upload');
	if (!url) {
		throw new Error(
			`Sentinel created file import ${id} without an upload link; delete it with fileImports.delete and create it again`,
		);
	}
	const response = await fetch(url, {
		method: 'PUT',
		headers: {
			'x-ms-blob-type': 'BlockBlob',
			'content-type': resolved.contentType,
		},
		body: resolved.file,
		redirect: 'error',
		signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
	}).catch((error: unknown) => {
		const reason =
			error instanceof Error && error.name === 'TimeoutError'
				? `timed out after ${UPLOAD_TIMEOUT_MS / 1000} s`
				: 'could not reach Azure Storage';
		throw new Error(
			`Sentinel created file import ${id}, but the upload ${reason}; delete it with fileImports.delete and create it again`,
		);
	});
	if (!response.ok) {
		const code = storageCode(await response.text().catch(() => ''));
		throw new Error(
			`Sentinel created file import ${id}, but Azure Storage refused the upload (${response.status}${code ? ` ${code}` : ''}); delete it with fileImports.delete and create it again`,
		);
	}
	return created;
};

/** Why a download from the error file's link failed, without the link itself (Y55). */
function downloadReason(error: unknown): string {
	const message = error instanceof Error ? error.message : String(error);
	if (error instanceof Error && error.name === 'TimeoutError')
		return 'the download timed out';
	if (/\(403\)/.test(message)) {
		return 'Azure Storage refused the link (403); the link may have expired, so read the import again with fileImports.get and retry';
	}
	if (/\(404\)/.test(message)) {
		return 'the file is gone (404); Sentinel deletes import files after filesValidUntilTimeUTC';
	}
	// Core's size cap: "The file is larger than the 25 MB limit."
	if (/larger than|too large|exceeds/i.test(message)) return message;
	if (/Could not resolve/.test(message))
		return 'Azure Storage could not be reached';
	return message;
}

/**
 * Downloads the error file of a file import: the records that failed
 * validation, each with its reason. Reads the import, then fetches its error
 * file through the signed link (core's capped public download).
 */
export const downloadFileImportErrorFile: MicrosoftSentinelOperationEndpoint<
	'fileImports.downloadErrorFile'
> = async (ctx, input) => {
	parseMicrosoftSentinelInput('fileImports.downloadErrorFile', input);
	let link: unknown;
	await runMicrosoftSentinelOperation('fileImports.get', ctx, input, {
		onJson: (json) => (link = fileLink(json, 'errorFile')),
	});
	const url = storageLink(link, 'error file');
	if (!url) {
		throw new Error(
			`File import ${input.fileImportId} has no error file: Sentinel writes one when records fail validation`,
		);
	}
	const file = await downloadPublicFile(
		url.toString(),
		{},
		errorFileDownload.deps,
	).catch((error: unknown) => {
		throw new Error(
			`Could not download the error file of file import ${input.fileImportId}: ${downloadReason(error)}`,
		);
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename ?? `${input.fileImportId}-errors.json`,
	});
};
