import type { ZeroBounceEndpoints } from '..';
import type { ZeroBounceValue } from '../client';
import { makeZeroBounceRequest, ZEROBOUNCE_BULK_BASE } from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// Bulk jobs on files already in the account's Amazon S3 bucket or SFTP
// server. The bucket or server credentials are saved in the ZeroBounce
// dashboard first (Integrations); without them ZeroBounce answers 404 "Could
// not find any AWS credentials for this user". These take `remove_duplicates`
// (plural), unlike sendfile's `remove_duplicate`, and refuse a job without a
// `return_url`.
// Reference: https://www.zerobounce.net/docs/api-integrations/amazon-s3-bulk-api
// and https://www.zerobounce.net/docs/api-integrations/sftp_bulk_api

type JobInput = {
	file_name: string;
	has_header_row: boolean;
	remove_duplicates?: boolean;
	return_url: string;
};

const form = (
	path: string,
	params: Record<string, ZeroBounceValue | undefined>,
) => ({ kind: 'form', base: ZEROBOUNCE_BULK_BASE, path, params }) as const;

const jobParams = (input: JobInput) => ({
	file_name: input.file_name,
	has_header_row: input.has_header_row,
	remove_duplicates: input.remove_duplicates,
	return_url: input.return_url,
});

// The file name can carry a customer's name, so the log keeps the result only.
const jobLog = (
	_: JobInput,
	result: {
		success?: string | number | boolean | null;
		file_id?: string | null;
	},
) => ({
	success: String(result.success ?? ''),
	file_id: result.file_id ?? undefined,
});

// The docs show `{success, files}`; some clients expect a bare list.
// unknown: the raw body, shaped into the output here.
function fileList(body: unknown): unknown {
	return Array.isArray(body) ? { success: true, files: body } : body;
}

export const listS3: ZeroBounceEndpoints['s3FilesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 's3Files.list',
			input: Inputs.listS3Files,
			output: Outputs.listS3Files,
		},
		input,
		async (parsed) =>
			fileList(
				await makeZeroBounceRequest(ctx.key, {
					kind: 'query',
					base: ZEROBOUNCE_BULK_BASE,
					path: '/listS3files',
					params: { bucket: parsed.bucket, search: parsed.search },
				}),
			),
		(_, result) => ({ count: result.files.length }),
	);

export const validateS3: ZeroBounceEndpoints['s3FilesValidate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 's3Files.validate',
			input: Inputs.validateS3File,
			output: Outputs.validateS3File,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/validateS3file', jobParams(parsed)),
			),
		jobLog,
	);

export const scoreS3: ZeroBounceEndpoints['s3FilesScore'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 's3Files.score',
			input: Inputs.scoreS3File,
			output: Outputs.scoreS3File,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, form('/scoreS3file', jobParams(parsed))),
		jobLog,
	);

export const findEmailsS3: ZeroBounceEndpoints['s3FilesFindEmails'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 's3Files.findEmails',
			input: Inputs.findEmailsS3File,
			output: Outputs.findEmailsS3File,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/emailFinderS3file', jobParams(parsed)),
			),
		jobLog,
	);

export const searchDomainsS3: ZeroBounceEndpoints['s3FilesSearchDomains'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 's3Files.searchDomains',
			input: Inputs.searchDomainsS3File,
			output: Outputs.searchDomainsS3File,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/domainSearchS3file', jobParams(parsed)),
			),
		jobLog,
	);

export const exportS3: ZeroBounceEndpoints['s3FilesExport'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 's3Files.export',
			input: Inputs.exportS3File,
			output: Outputs.exportS3File,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/exportS3file', {
					file_id: parsed.file_id,
					export_bucket: parsed.export_bucket,
				}),
			),
		({ file_id }, result) => ({
			file_id,
			success: String(result.success ?? ''),
		}),
	);

export const validateSftp: ZeroBounceEndpoints['sftpFilesValidate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'sftpFiles.validate',
			input: Inputs.validateSftpFile,
			output: Outputs.validateSftpFile,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/validateSFTPfile', jobParams(parsed)),
			),
		jobLog,
	);

export const scoreSftp: ZeroBounceEndpoints['sftpFilesScore'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'sftpFiles.score',
			input: Inputs.scoreSftpFile,
			output: Outputs.scoreSftpFile,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, form('/scoreSFTPfile', jobParams(parsed))),
		jobLog,
	);

export const findEmailsSftp: ZeroBounceEndpoints['sftpFilesFindEmails'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'sftpFiles.findEmails',
			input: Inputs.findEmailsSftpFile,
			output: Outputs.findEmailsSftpFile,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/emailFinderSFTPfile', jobParams(parsed)),
			),
		jobLog,
	);

export const searchDomainsSftp: ZeroBounceEndpoints['sftpFilesSearchDomains'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'sftpFiles.searchDomains',
				input: Inputs.searchDomainsSftpFile,
				output: Outputs.searchDomainsSftpFile,
			},
			input,
			(parsed) =>
				makeZeroBounceRequest(
					ctx.key,
					form('/domainSearchSFTPfile', jobParams(parsed)),
				),
			jobLog,
		);

export const exportSftp: ZeroBounceEndpoints['sftpFilesExport'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'sftpFiles.export',
			input: Inputs.exportSftpFile,
			output: Outputs.exportSftpFile,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(
				ctx.key,
				form('/exportSFTPfile', {
					file_id: parsed.file_id,
					export_path: parsed.export_path,
				}),
			),
		({ file_id }, result) => ({
			file_id,
			success: String(result.success ?? ''),
		}),
	);
