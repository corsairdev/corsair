import type { DownloadDeps } from 'corsair/http';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { makeCartaRequest } from '../client';
import type { CartaOperationEndpoint } from './operations';
import { parseCartaInput } from './operations';

/**
 * How the document is fetched: core's resolver and pinned transport by
 * default. Tests swap in their own (`DownloadDeps`) so no socket is opened.
 */
export const documentDownload: { deps: DownloadDeps } = { deps: {} };

/** The route that answers with a document's short-lived download link. */
const DOWNLOAD_ROUTE =
	'/v1alpha1/portfolios/{portfolioId}/fundInvestmentDocuments/{documentId}:download';

// `unknown` because the answer is untrusted JSON until it is read here.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/** The download link, checked before anything is fetched: https only. */
// `unknown` because the link comes from Carta's JSON answer.
function downloadLink(value: unknown): URL {
	if (typeof value !== 'string' || value.length === 0) {
		throw new Error('Carta answered without a download link for the document');
	}
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error("Carta's download link is not a URL");
	}
	if (url.protocol !== 'https:') {
		throw new Error(
			"Carta's download link is not https; the plugin does not follow it",
		);
	}
	return url;
}

/** Why a download from the link failed, without the link itself (Y55). */
function downloadReason(error: unknown): string {
	const message = error instanceof Error ? error.message : String(error);
	if (error instanceof Error && error.name === 'TimeoutError')
		return 'the download timed out';
	if (/\(403\)/.test(message)) {
		return 'the storage refused the link (403); the link may have expired, so download the document again';
	}
	if (/\(404\)/.test(message)) return 'the file is gone (404)';
	// Core's size cap: "The file is larger than the 25 MB limit."
	if (/larger than|too large|exceeds/i.test(message)) return message;
	if (/Could not resolve/.test(message))
		return 'the storage could not be reached';
	return message;
}

/**
 * Downloads a fund investment document (Y20, Y54): asks Carta for the
 * document's short-lived link, then fetches the file through core's capped
 * public download. The link never reaches the caller.
 */
export const downloadFundInvestmentDocument: CartaOperationEndpoint<
	'portfolios.downloadFundInvestmentDocument'
> = async (ctx, input) => {
	const valid = parseCartaInput(
		'portfolios.downloadFundInvestmentDocument',
		input,
	) as {
		portfolioId: string;
		documentId: string;
	};
	const answer = await makeCartaRequest(ctx, {
		method: 'GET',
		path: DOWNLOAD_ROUTE,
		pathParameters: {
			portfolioId: valid.portfolioId,
			documentId: valid.documentId,
		},
	});
	// `unknown` because the answer is untrusted JSON.
	let json: unknown;
	try {
		json = JSON.parse(new TextDecoder().decode(answer.body.bytes));
	} catch {
		throw new Error('Carta answered the document download without JSON');
	}
	const document = recordOf(json);
	const url = downloadLink(document?.downloadUrl);
	const name =
		typeof document?.documentName === 'string' && document.documentName
			? document.documentName
			: `document-${valid.documentId}`;
	const file = await downloadPublicFile(
		url.toString(),
		{},
		documentDownload.deps,
	).catch((error: unknown) => {
		throw new Error(
			`Could not download fund investment document ${valid.documentId}: ${downloadReason(error)}`,
		);
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: file.filename ?? name,
	});
};
