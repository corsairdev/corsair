import { createHash } from 'node:crypto';
import { z } from 'zod';
import type { file, importInput } from './endpoints/schemas';
import { identifier, importRecord, storedFile } from './endpoints/schemas';
import type { CognitoFormsContext } from './index';

type Scope = { tenantId: string; accountId: string; ref: string };
type FormId = z.output<typeof identifier>;
export type CognitoFormsImportReceipt = Scope & {
	formId: FormId;
	importId: FormId;
};

export type CognitoFormsFileStore = {
	/** Atomically claim one immutable file in this scope. Return null on expiry, reuse or mismatch. expiresAt is Unix milliseconds. */
	claim: (
		request: Scope &
			(
				| { operation: 'files.upload' }
				| { operation: 'imports.create'; formId: FormId }
			),
	) => Promise<z.input<typeof storedFile> | null>;
	/** Persist the scoped receipt before the SDK completes an import. Required for imports. */
	saveImportReceipt?: (receipt: CognitoFormsImportReceipt) => Promise<void>;
};

type Upload = { targetAccountId: string; file: z.output<typeof file> };
type Import = z.output<typeof importInput>;

function scope(args: Upload, ctx: CognitoFormsContext): Scope {
	return {
		tenantId: ctx.tenantId ?? 'default',
		accountId: args.targetAccountId,
		ref: args.file.ref,
	};
}

export async function claimFile(
	args: Upload | Import,
	ctx: CognitoFormsContext,
) {
	const store = ctx.options.fileStore;
	if (!store || ('formId' in args && !store.saveImportReceipt))
		throw new Error(
			'Configure a Cognito Forms file store and a receipt writer for imports.',
		);
	const owner = scope(args, ctx);
	const request =
		'formId' in args
			? { ...owner, operation: 'imports.create' as const, formId: args.formId }
			: { ...owner, operation: 'files.upload' as const };
	let claimed: z.input<typeof storedFile> | null;
	try {
		claimed = await store.claim(request);
	} catch {
		throw new Error(
			'Unable to claim the Cognito Forms file. Check the file store before retrying.',
		);
	}
	const result = storedFile.safeParse(claimed);
	if (!result.success || result.data.expiresAt <= Date.now())
		throw new Error('The Cognito Forms file is unavailable or expired.');
	const { filename, base64, contentType } = result.data;
	if ('formId' in args && !/\.(csv|xlsx)$/i.test(filename))
		throw new Error('Cognito Forms imports require a CSV or XLSX file.');
	if (
		createHash('sha256').update(Buffer.from(base64, 'base64')).digest('hex') !==
		args.file.sha256
	)
		throw new Error(
			'The Cognito Forms file no longer matches the approved content.',
		);
	return { filename, base64, contentType };
}

export class CognitoFormsImportError extends Error {
	constructor(
		message: string,
		readonly receipt?: CognitoFormsImportReceipt,
	) {
		super(message);
		this.name = 'CognitoFormsImportError';
	}
}

// Only a validated provider ID is needed to poll an otherwise unreadable response.
const handle = z.object({ Id: identifier });
// Until the full response has been parsed the provider may have returned arbitrary JSON.
export async function recordImport(
	args: Import,
	ctx: CognitoFormsContext,
	response: unknown,
) {
	const parsed = handle.safeParse(response);
	if (!parsed.success)
		throw new CognitoFormsImportError(
			'Missing Cognito Forms import ID. Verify the job with Cognito Forms before resubmitting.',
		);
	const receipt = {
		...scope(args, ctx),
		formId: args.formId,
		importId: parsed.data.Id,
	};
	const store = ctx.options.fileStore;
	try {
		if (!store?.saveImportReceipt) throw new Error();
		await store.saveImportReceipt({ ...receipt });
	} catch {
		throw new CognitoFormsImportError(
			'Cognito Forms returned an import ID but the receipt could not be saved. Poll this job before resubmitting.',
			receipt,
		);
	}
	if (!importRecord.safeParse(response).success)
		throw new CognitoFormsImportError(
			'Cognito Forms returned an incomplete response. The import ID has been saved. Poll that job before resubmitting.',
			receipt,
		);
}
