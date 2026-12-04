import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { EversignContext } from './context';
import * as ops from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// Live run against a Xodo Sign API sandbox account. Every document is created
// with sandbox: 1 (not legally binding) and embedded signing, so signers are
// not emailed on creation. Signers are only our own test addresses. Each
// document is cancelled or trashed and then deleted at the end.
const key = process.env.EVERSIGN_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('EVERSIGN_API_KEY is not set; skipping the live Xodo Sign run');
}

const ctx = { key, options: { sandbox: true } } as unknown as EversignContext;
const SIGNER = 'pranay+eversign-test@corsair.dev';
const SIGNER_2 = 'pranay+eversign-test-2@corsair.dev';
const PDF = readFileSync(
	join(__dirname, 'test-fixtures', 'corsair-plugin-test.pdf'),
);
const failed: string[] = [];
// Documents and templates still in the account; removed in finally.
const made = new Set<string>();
let passed = 0;

// Inputs are checked by each endpoint; the helper takes any of them.
type Any = any;

async function op(
	name: string,
	fn: (ctx: EversignContext, input: Any) => Promise<unknown>,
	input: Any,
	expectError?: string,
): Promise<any> {
	try {
		const result = (await fn(ctx, input)) as Any;
		if (expectError) {
			failed.push(name);
			console.log(
				`FAIL ${name.padEnd(30)} succeeded, expected "${expectError}"`,
			);
			return result;
		}
		passed++;
		if (result?.document_hash) made.add(String(result.document_hash));
		if (/^documents\.delete/.test(name))
			made.delete(String(input.documentHash));
		const shape = Array.isArray(result)
			? `${result.length} item(s)`
			: result?.document_hash
				? `document ${String(result.document_hash).slice(0, 8)}… "${result.title}"`
				: result?.byteLength !== undefined
					? `${result.contentType}, ${result.byteLength} bytes`
					: result?.hash
						? `business email ${String(result.hash).slice(0, 8)}… (${result.status})`
						: JSON.stringify(result)
								.replace(/[^\s"]+@[^\s"]+/g, '[email]')
								.slice(0, 80);
		console.log(`PASS ${name.padEnd(30)} ${shape}`);
		return result;
	} catch (error) {
		const message = (error as Error).message;
		if (expectError && message.includes(expectError)) {
			passed++;
			console.log(`PASS ${name.padEnd(30)} refused as expected: ${message}`);
		} else {
			failed.push(name);
			console.log(`FAIL ${name.padEnd(30)} ${message.slice(0, 200)}`);
		}
		return undefined;
	}
}

live(
	'runs the Xodo Sign API in sandbox mode',
	async () => {
		try {
			await op('businesses.list', ops.businessesList, {});
			await op('businessEmails.list', ops.businessEmailsList, {});
			await op('bulkJobs.list', ops.bulkJobsList, { limit: 5 });
			await op('templates.list', ops.templatesList, { type: 'templates' });

			const upload = await op('files.upload', ops.filesUpload, {
				file: {
					base64: PDF.toString('base64'),
					filename: 'corsair-plugin-test.pdf',
				},
			});

			const doc = await op('documents.create', ops.documentsCreate, {
				title: 'corsair-plugin-test',
				message: 'Corsair plugin live test (sandbox)',
				embeddedSigningEnabled: true,
				files: [{ name: 'corsair-plugin-test.pdf', fileId: upload?.file_id }],
				signers: [{ id: 1, name: 'Corsair Plugin Test', email: SIGNER }],
				fields: [
					[
						{
							type: 'signature',
							x: 100,
							y: 200,
							width: 120,
							height: 35,
							page: 1,
							signer: 1,
							required: true,
							identifier: 'signature_1',
						},
						{
							type: 'text',
							x: 100,
							y: 260,
							width: 150,
							height: 17,
							page: 1,
							signer: 1,
							name: 'Company',
							identifier: 'company_1',
						},
					],
				],
				meta: { source: 'corsair-plugin-test' },
			});
			const documentHash = doc?.document_hash as string;
			// Checked without throwing, so the cleanup below always runs.
			if (!String(doc?.title).includes('[test-only-not-binding]'))
				failed.push('documents.create: not a sandbox document');
			if (
				!String(doc?.signers?.[0]?.embedded_signing_url).startsWith('https://')
			)
				failed.push('documents.create: no embedded signing URL');

			await op('documents.get', ops.documentsGet, { documentHash });
			await op('documents.list', ops.documentsList, {
				type: 'waiting_for_others',
				limit: 5,
			});
			await op('documents.auditLog', ops.documentsAuditLog, { documentHash });
			await op('documents.downloadOriginal', ops.documentsDownloadOriginal, {
				documentHash,
			});
			await op(
				'documents.downloadFinal',
				ops.documentsDownloadFinal,
				{ documentHash },
				'document_not_completed',
			);
			await op(
				'documents.downloadFinal (urlOnly)',
				ops.documentsDownloadFinal,
				{ documentHash, urlOnly: true },
				'document_not_completed',
			);
			await op('documents.sendReminder', ops.documentsSendReminder, {
				documentHash,
				signerId: 1,
			});
			await op('documents.reassignSigner', ops.documentsReassignSigner, {
				documentHash,
				signerId: 1,
				newSignerName: 'Corsair Plugin Test 2',
				newSignerEmail: SIGNER_2,
				reason: 'Corsair plugin live test',
			});
			await op('documents.cancel', ops.documentsCancel, { documentHash });
			await op('documents.delete', ops.documentsDelete, { documentHash });

			// A draft from a base64 file: nothing is sent; trashed, then deleted.
			const draft = await op('documents.create (draft)', ops.documentsCreate, {
				title: 'corsair-plugin-test draft',
				isDraft: true,
				files: [{ name: 'draft.pdf', fileBase64: PDF.toString('base64') }],
				signers: [{ id: 1, name: 'Corsair Plugin Test', email: SIGNER }],
			});
			await op('documents.trash', ops.documentsTrash, {
				documentHash: draft?.document_hash,
			});
			await op('documents.delete (trashed)', ops.documentsDelete, {
				documentHash: draft?.document_hash,
			});

			// Templates, documents from a template, bulk-sending CSVs.
			const template = await op('templates.create', ops.templatesCreate, {
				title: 'corsair-plugin-test template',
				files: [{ name: 'template.pdf', fileBase64: PDF.toString('base64') }],
				signers: [{ id: 1, role: 'Signer', required: true }],
				fields: [
					[
						{
							type: 'signature',
							x: 100,
							y: 200,
							width: 120,
							height: 35,
							page: 1,
							signer: 1,
							required: true,
							identifier: 'signature_1',
						},
						{
							type: 'text',
							x: 100,
							y: 260,
							width: 150,
							height: 17,
							page: 1,
							signer: 'OWNER',
							merge: true,
							name: 'Plan',
							identifier: 'plan',
						},
					],
				],
			});
			const templateHash = template?.document_hash as string | undefined;
			if (templateHash) {
				await op('templates.list (after)', ops.templatesList, {
					type: 'templates',
				});
				const fromTemplate = await op(
					'documents.useTemplate',
					ops.documentsUseTemplate,
					{
						templateId: templateHash,
						title: 'corsair-plugin-test from template',
						embeddedSigningEnabled: true,
						signers: [
							{ role: 'Signer', name: 'Corsair Plugin Test', email: SIGNER },
						],
						fields: [{ identifier: 'plan', value: 'Test plan' }],
					},
				);
				if (fromTemplate?.document_hash) {
					await op('documents.cancel (from template)', ops.documentsCancel, {
						documentHash: fromTemplate.document_hash,
					});
					await op('documents.delete (from template)', ops.documentsDelete, {
						documentHash: fromTemplate.document_hash,
					});
				}
				const blank = await op(
					'bulkSending.getBlankCsv',
					ops.bulkSendingGetBlankCsv,
					{ templateHash },
				);
				if (blank?.csv) {
					const header = String(blank.csv).trim().split(/\r?\n/)[0] ?? '';
					const cells = header
						.split(',')
						.map((h: string) =>
							/mail/i.test(h)
								? SIGNER
								: /name/i.test(h)
									? 'Corsair Plugin Test'
									: 'Test plan',
						);
					const checked = await op(
						'bulkSending.validateCsv',
						ops.bulkSendingValidateCsv,
						{ templateHash, csv: `${header}\n${cells.join(',')}\n` },
					);
					// A rejected CSV comes back as {valid: false}, not an error.
					if (checked?.valid === false)
						failed.push('bulkSending.validateCsv: CSV rejected');
				}
				await op('documents.trash (template)', ops.documentsTrash, {
					documentHash: templateHash,
				});
				await op('documents.delete (template)', ops.documentsDelete, {
					documentHash: templateHash,
				});
			}

			const email = await op(
				'businessEmails.create',
				ops.businessEmailsCreate,
				{
					emailAddress: SIGNER,
				},
			);
			if (email?.hash) {
				await op('businessEmails.get', ops.businessEmailsGet, {
					hash: email.hash,
				});
				await op('businessEmails.delete', ops.businessEmailsDelete, {
					hash: email.hash,
				});
			}

			await op(
				'documents.get (deleted)',
				ops.documentsGet,
				{ documentHash },
				'document_not_found',
			);
		} finally {
			// Whatever a failed step left behind: cancel or trash, then delete.
			for (const documentHash of made) {
				for (const step of [ops.documentsCancel, ops.documentsTrash]) {
					await step(ctx, { documentHash }).catch(() => undefined);
				}
				await ops.documentsDelete(ctx, { documentHash }).catch(() => {
					console.warn(`cleanup could not delete ${documentHash.slice(0, 8)}…`);
				});
			}
		}
		console.log(
			`\n${passed} calls passed; failed: ${failed.join(', ') || 'none'}`,
		);
		expect(failed).toEqual([]);
	},
	180_000,
);
