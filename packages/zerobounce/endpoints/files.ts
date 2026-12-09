import type { ResolvedFile } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { ZeroBounceEndpoints } from '..';
import {
	downloadZeroBounceFile,
	makeZeroBounceRequest,
	UPLOAD_TIMEOUT_MS,
	ZEROBOUNCE_BULK_BASE,
} from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

/**
 * Bulk jobs run on `bulkapi.zerobounce.net` and share one pattern: send a CSV
 * or TXT file (multipart, the key as a form field), poll its status, download
 * the results file, then delete it. Four families use it, under different
 * path prefixes:
 *
 * - validation `/v2/...`        (docs: v2-send-file, v2-file-status, v2-get-file, v2-delete-file)
 * - AI scoring `/v2/scoring/...` (docs: ai-scoring-api)
 * - email finder `/email-finder/...` (docs: email-finder-api/bulk-email-finder-api)
 * - domain search `/domain-search/...` (docs: domain-search-api/bulk-domain-search-api)
 */

// ZeroBounce sets no size limit on a file; this caps what a caller can make
// the plugin download and hold in memory before the upload.
export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
// A results file adds columns to every uploaded row, so it can be several
// times the upload. Above this the download fails with a size error.
export const DOWNLOAD_MAX_BYTES = 300 * 1024 * 1024;

/**
 * The file's bytes, sent as `text/csv`, which is the part type every
 * ZeroBounce upload example uses. A `.txt` name is kept as it is.
 */
export async function csvPart(
	input: Parameters<typeof resolveFileInput>[0],
): Promise<File> {
	const resolved: ResolvedFile = await resolveFileInput(input, {
		maxBytes: MAX_UPLOAD_BYTES,
		fallbackName: 'emails.csv',
	});
	const name = /\.(csv|txt)$/i.test(resolved.filename)
		? resolved.filename
		: `${resolved.filename}.csv`;
	return new File([new Uint8Array(resolved.bytes)], name, { type: 'text/csv' });
}

/** The results file as a `FileOutput`. ZeroBounce sends it as octet-stream. */
async function download(
	apiKey: string,
	path: string,
	params: Record<string, string | boolean | undefined>,
	fileId: string,
	includeContent: boolean | undefined,
) {
	const file = await downloadZeroBounceFile(apiKey, {
		base: ZEROBOUNCE_BULK_BASE,
		path,
		params,
	});
	return toFileOutput(file.bytes, file.contentType, {
		includeContent,
		// A results CSV passes core's 700 KB inline default after a few
		// thousand rows. Without a host file sink the whole file comes back
		// inline, up to DOWNLOAD_MAX_BYTES.
		maxBytes: DOWNLOAD_MAX_BYTES,
		// The response names the file only in Content-Disposition, which core
		// does not pass on, so the name is built from the id. The .csv ending
		// lets an octet-stream body come back as text.
		filename: `${fileId}.csv`,
	});
}

const statusLog = (
	{ file_id }: { file_id: string },
	result: { file_status?: string | null },
) => ({ file_id, file_status: result.file_status ?? undefined });

const idLog = ({ file_id }: { file_id: string }) => ({ file_id });

// unknown: the upload input is not logged, only the returned file id.
const acceptedLog = (_: unknown, result: { file_id: string }) => ({
	file_id: result.file_id,
});

// ── validation files ──────────────────────────────────────────────────────

export const sendValidationFile: ZeroBounceEndpoints['validationFilesSend'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'validationFiles.send',
			input: Inputs.sendValidationFile,
			output: Outputs.sendValidationFile,
		},
		input,
		async (parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'multipart',
				base: ZEROBOUNCE_BULK_BASE,
				path: '/v2/sendfile',
				fields: {
					file: await csvPart(parsed.file),
					email_address_column: parsed.email_address_column,
					first_name_column: parsed.first_name_column,
					last_name_column: parsed.last_name_column,
					gender_column: parsed.gender_column,
					ip_address_column: parsed.ip_address_column,
					has_header_row: parsed.has_header_row,
					remove_duplicate: parsed.remove_duplicate,
					allow_phase_2: parsed.allow_phase_2,
				},
				timeoutMs: UPLOAD_TIMEOUT_MS,
			}),
		acceptedLog,
	);

export const getValidationFileStatus: ZeroBounceEndpoints['validationFilesGetStatus'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'validationFiles.getStatus',
				input: Inputs.getValidationFileStatus,
				output: Outputs.getValidationFileStatus,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/v2/filestatus',
					params: { file_id },
				}),
			statusLog,
		);

export const downloadValidationFile: ZeroBounceEndpoints['validationFilesDownload'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'validationFiles.download',
				input: Inputs.downloadValidationFile,
				output: Outputs.downloadValidationFile,
			},
			input,
			(parsed) =>
				download(
					ctx.key,
					'/v2/getfile',
					{
						file_id: parsed.file_id,
						activity_data: parsed.activity_data,
						download_type: parsed.download_type,
					},
					parsed.file_id,
					parsed.includeContent,
				),
			(parsed, result) => ({
				file_id: parsed.file_id,
				bytes: result.byteLength,
			}),
		);

export const deleteValidationFile: ZeroBounceEndpoints['validationFilesDelete'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'validationFiles.delete',
				input: Inputs.deleteValidationFile,
				output: Outputs.deleteValidationFile,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/v2/deletefile',
					params: { file_id },
				}),
			idLog,
		);

// ── AI scoring files ──────────────────────────────────────────────────────

export const sendScoringFile: ZeroBounceEndpoints['scoringFilesSend'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'scoringFiles.send',
			input: Inputs.sendScoringFile,
			output: Outputs.sendScoringFile,
		},
		input,
		async (parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'multipart',
				base: ZEROBOUNCE_BULK_BASE,
				path: '/v2/scoring/sendfile',
				fields: {
					file: await csvPart(parsed.file),
					email_address_column: parsed.email_address_column,
					has_header_row: parsed.has_header_row,
					remove_duplicate: parsed.remove_duplicate,
				},
				timeoutMs: UPLOAD_TIMEOUT_MS,
			}),
		acceptedLog,
	);

export const getScoringFileStatus: ZeroBounceEndpoints['scoringFilesGetStatus'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'scoringFiles.getStatus',
				input: Inputs.getScoringFileStatus,
				output: Outputs.getScoringFileStatus,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/v2/scoring/filestatus',
					params: { file_id },
				}),
			statusLog,
		);

export const downloadScoringFile: ZeroBounceEndpoints['scoringFilesDownload'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'scoringFiles.download',
				input: Inputs.downloadScoringFile,
				output: Outputs.downloadScoringFile,
			},
			input,
			(parsed) =>
				download(
					ctx.key,
					'/v2/scoring/getfile',
					{ file_id: parsed.file_id },
					parsed.file_id,
					parsed.includeContent,
				),
			(parsed, result) => ({
				file_id: parsed.file_id,
				bytes: result.byteLength,
			}),
		);

export const deleteScoringFile: ZeroBounceEndpoints['scoringFilesDelete'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'scoringFiles.delete',
			input: Inputs.deleteScoringFile,
			output: Outputs.deleteScoringFile,
		},
		input,
		({ file_id }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'query',
				base: ZEROBOUNCE_BULK_BASE,
				path: '/v2/scoring/deletefile',
				params: { file_id },
			}),
		idLog,
	);

// ── email finder files ────────────────────────────────────────────────────

export const sendEmailFinderFile: ZeroBounceEndpoints['emailFinderFilesSend'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'emailFinderFiles.send',
				input: Inputs.sendEmailFinderFile,
				output: Outputs.sendEmailFinderFile,
			},
			input,
			async (parsed) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'multipart',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/email-finder/sendfile',
					fields: {
						file: await csvPart(parsed.file),
						domain_column: parsed.domain_column,
						first_name_column: parsed.first_name_column,
						last_name_column: parsed.last_name_column,
						middle_name_column: parsed.middle_name_column,
						full_name_column: parsed.full_name_column,
						has_header_row: parsed.has_header_row,
					},
					timeoutMs: UPLOAD_TIMEOUT_MS,
				}),
			acceptedLog,
		);

export const getEmailFinderFileStatus: ZeroBounceEndpoints['emailFinderFilesGetStatus'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'emailFinderFiles.getStatus',
				input: Inputs.getEmailFinderFileStatus,
				output: Outputs.getEmailFinderFileStatus,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/email-finder/filestatus',
					params: { file_id },
				}),
			statusLog,
		);

export const downloadEmailFinderFile: ZeroBounceEndpoints['emailFinderFilesDownload'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'emailFinderFiles.download',
				input: Inputs.downloadEmailFinderFile,
				output: Outputs.downloadEmailFinderFile,
			},
			input,
			(parsed) =>
				download(
					ctx.key,
					'/email-finder/getfile',
					{ file_id: parsed.file_id },
					parsed.file_id,
					parsed.includeContent,
				),
			(parsed, result) => ({
				file_id: parsed.file_id,
				bytes: result.byteLength,
			}),
		);

export const deleteEmailFinderFile: ZeroBounceEndpoints['emailFinderFilesDelete'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'emailFinderFiles.delete',
				input: Inputs.deleteEmailFinderFile,
				output: Outputs.deleteEmailFinderFile,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/email-finder/deletefile',
					params: { file_id },
				}),
			idLog,
		);

// ── domain search files ───────────────────────────────────────────────────

export const sendDomainSearchFile: ZeroBounceEndpoints['domainSearchFilesSend'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'domainSearchFiles.send',
				input: Inputs.sendDomainSearchFile,
				output: Outputs.sendDomainSearchFile,
			},
			input,
			async (parsed) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'multipart',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/domain-search/sendfile',
					fields: {
						file: await csvPart(parsed.file),
						domain_column: parsed.domain_column,
						has_header_row: parsed.has_header_row,
					},
					timeoutMs: UPLOAD_TIMEOUT_MS,
				}),
			acceptedLog,
		);

export const getDomainSearchFileStatus: ZeroBounceEndpoints['domainSearchFilesGetStatus'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'domainSearchFiles.getStatus',
				input: Inputs.getDomainSearchFileStatus,
				output: Outputs.getDomainSearchFileStatus,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/domain-search/filestatus',
					params: { file_id },
				}),
			statusLog,
		);

export const downloadDomainSearchFile: ZeroBounceEndpoints['domainSearchFilesDownload'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'domainSearchFiles.download',
				input: Inputs.downloadDomainSearchFile,
				output: Outputs.downloadDomainSearchFile,
			},
			input,
			(parsed) =>
				download(
					ctx.key,
					'/domain-search/getfile',
					{ file_id: parsed.file_id },
					parsed.file_id,
					parsed.includeContent,
				),
			(parsed, result) => ({
				file_id: parsed.file_id,
				bytes: result.byteLength,
			}),
		);

export const deleteDomainSearchFile: ZeroBounceEndpoints['domainSearchFilesDelete'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'domainSearchFiles.delete',
				input: Inputs.deleteDomainSearchFile,
				output: Outputs.deleteDomainSearchFile,
			},
			input,
			({ file_id }) =>
				makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/domain-search/deletefile',
					params: { file_id },
				}),
			idLog,
		);
