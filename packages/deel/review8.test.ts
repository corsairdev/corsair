// Review 5 of #3305 (BATCH-Y REVIEW-Y5, "Lane Y2 second PR"): Beta-only routes send `X-Beta: true`
// (item 1), the IT asset survey link and national ids leave answers (items 2, 3, 9), ratings
// (items 4, 8, 15, 17), uploads take their file (item 5), file links leave the reads and download
// ops return the file (item 7), the link scrub knows `code`/`secret`/`pwd`/`passcode` (item 10),
// and the signed-link read says what failed (item 14). Shapes from Deel's spec (endpoints-5.json).
import { deelEndpointMeta, deelEndpointsNested } from './endpoints/catalog';
import { DEEL_BETA_OPERATIONS } from './endpoints/versions';
import type { DeelContext } from './index';
import {
	isSignedLink,
	sensitiveOptionsFor,
	withoutSensitive,
} from './sensitive';
import {
	DEEL_DOWNLOAD_MAX_BYTES,
	DEEL_RECORD_DOWNLOADS,
	DEEL_RECORD_MAX_PAGES,
	readSignedFile,
} from './transfers';

const KEY = 'deel-test-token-3e9b51';
const BASE = 'https://api.letsdeel.com/rest';
const SIGNED =
	'https://deel-files.s3.amazonaws.com/f/4c1e.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Signature=5d41402abc4b2a76';
const OTHER =
	'https://deel-files.s3.amazonaws.com/f/9a07.pdf?X-Amz-Signature=7215ee9c7d9dc229';
const PDF = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55, 10]);

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

type Sent = { url: string; headers: Headers };
let sent: Sent[] = [];

function ctx(): DeelContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DeelContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = deelEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because each reply is a JSON body or file bytes.
type Reply = [number, unknown, Record<string, string>?];

/** fetch answers each request with `answer(url)`; the URLs and headers are kept. */
function serve(answer: (url: string, call: number) => Reply) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			const url = String(request?.url ?? input);
			sent.push({
				url,
				headers: new Headers(init?.headers ?? request?.headers),
			});
			const [status, body, headers = {}] = answer(url, sent.length - 1);
			if (body instanceof Uint8Array) {
				return new Response(body, { status, headers });
			}
			return new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json', ...headers },
			});
		});
}

function inOrder(...replies: Reply[]) {
	return serve(
		(_url, call) => replies[call] ?? [500, { message: 'unexpected' }],
	);
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('Beta-only routes send X-Beta: true (item 1, Y99)', () => {
	// The 29 ops review 5 listed, plus the two immigration download ops that read Beta routes.
	const beta = [
		'atsApplications.sendInterviewBookingLink',
		'atsJobs.listActivities',
		'immigration.getRightToWorkDocument',
		'immigration.listWorkerDocuments',
		'immigration.uploadRightToWorkDocument',
		'intents.cancelChildAccountOnboarding',
		'intents.createChildAccountOnboarding',
		'intents.createEorHire',
		'intents.getChildAccountOnboarding',
		'intents.getChildAccountOnboardingType',
		'intents.getEorHire',
		'intents.inviteEorHireWorker',
		'intents.list',
		'intents.runChildAccountOnboardingAction',
		'intents.signEorHireQuote',
		'itServiceRequests.cancelItem',
		'payrollGroups.create',
		'payrollReports.getCycleTotals',
		'scopesOfWork.list',
		'secureVault.listItems',
		'timeTracking.listInterpretedHours',
		'timeTrackingProjects.assignContracts',
		'timeTrackingProjects.create',
		'timeTrackingProjects.delete',
		'timeTrackingProjects.get',
		'timeTrackingProjects.list',
		'timeTrackingProjects.listContracts',
		'timeTrackingProjects.removeContract',
		'timeTrackingProjects.update',
		'immigration.downloadRightToWorkDocument',
		'immigration.downloadWorkerDocument',
	];

	it('marks exactly those routes', () => {
		expect([...DEEL_BETA_OPERATIONS].sort()).toEqual([...beta].sort());
	});

	it.each(beta)('%s sends X-Beta: true', async (id) => {
		inOrder([200, {}]);
		await endpointFor(id)(ctx(), docs.apiExamples[id]?.args ?? {}).catch(
			() => undefined,
		);
		expect(sent.length).toBeGreaterThan(0);
		expect(sent[0]?.headers.get('x-beta')).toBe('true');
	});

	it('a stable route sends no X-Beta', async () => {
		inOrder([200, { data: [], page: { total_rows: 0 } }]);
		await endpointFor('contracts.list')(ctx(), {}).catch(() => undefined);
		expect(sent[0]?.headers.get('x-beta')).toBeNull();
		expect(sent[0]?.headers.get('x-version')).toBeTruthy();
	});
});

describe('identifiers and sign-in links leave answers (items 2, 3, 9, Y100)', () => {
	it('drops the IT asset survey link, a path token with no query (item 2)', () => {
		expect(
			withoutSensitive(
				{
					data: {
						id: 'asset-1',
						collection_survey: {
							status: 'PENDING',
							link: 'https://app.deel.com/it/survey/q8Zr4kLm2PxT',
						},
					},
				},
				sensitiveOptionsFor('itAssets.get'),
			),
		).toEqual({
			data: { id: 'asset-1', collection_survey: { status: 'PENDING' } },
		});
	});

	it('drops personal_id, vat_id and the national id list (items 3, 9)', () => {
		expect(
			withoutSensitive(
				{
					data: {
						id: 'w-1',
						personal_id: 'X1234567',
						vat_id: 'DE811907980',
						additional_details: [{ key: 'national_id', value: '850101-1234' }],
						nationalities: ['DE'],
					},
				},
				sensitiveOptionsFor('people.getPersonal'),
			),
		).toEqual({ data: { id: 'w-1', nationalities: ['DE'] } });
	});

	it('keeps additional_details where it is not that list (an offer note)', () => {
		expect(
			withoutSensitive(
				{ data: [{ additional_details: 'Relocation budget included' }] },
				sensitiveOptionsFor('atsOffers.list'),
			),
		).toEqual({ data: [{ additional_details: 'Relocation budget included' }] });
	});

	it("drops a worker's bank and branch codes, keeps them on Deel's collection account", () => {
		const bank = {
			data: [
				{
					bank_name: 'Sparkasse',
					bank_code: '10050000',
					branch_code: '001',
					bsb_code: '062-000',
					ifsc_code: 'HDFC0000001',
				},
			],
		};
		expect(
			withoutSensitive(bank, sensitiveOptionsFor('gpWorkers.listBanks')),
		).toEqual({ data: [{ bank_name: 'Sparkasse' }] });
		expect(
			withoutSensitive(bank, sensitiveOptionsFor('payments.getStatement')),
		).toEqual(bank);
	});
});

describe('the link scrub knows codes, secrets and passcodes (item 10)', () => {
	it.each([
		['https://hooks.example.com/deel?code=7f3a9c', true],
		['https://zoom.us/j/81234567890?pwd=bXk5TjFvR0pLQ', true],
		['https://meet.example.com/r/42?passcode=581204', true],
		['https://hooks.example.com/deel?secret=s3cr3t', true],
		['https://hooks.example.com/deel?country_code=DE', false],
	])('%s is signed: %s', (url, signed) => {
		expect(isSignedLink(url)).toBe(signed);
	});

	it('drops a webhook url with ?code= and a meeting url with ?pwd=', () => {
		expect(
			withoutSensitive(
				{
					data: {
						id: 'wh-1',
						url: 'https://hooks.example.com/deel?code=7f3a9c',
					},
				},
				sensitiveOptionsFor('webhooks.get'),
			),
		).toEqual({ data: { id: 'wh-1' } });
		expect(
			withoutSensitive(
				{
					data: [
						{
							id: 'iv-1',
							meeting_url: 'https://zoom.us/j/81234567890?pwd=bXk5',
						},
					],
				},
				sensitiveOptionsFor('atsInterviews.list'),
			),
		).toEqual({ data: [{ id: 'iv-1' }] });
	});
});

describe('ratings (items 4, 8, 15, 17)', () => {
	const meta = (id: string) =>
		deelEndpointMeta[id as keyof typeof deelEndpointMeta] as {
			riskLevel: string;
			irreversible?: boolean;
		};

	it.each([
		'contracts.getInviteLink',
		'atsApplications.moveToStage',
		'people.createWithoutContract',
		'orgStructures.update',
		'orgStructures.updateByExternalId',
		'contracts.uploadDocument',
		'atsJobs.create',
		'payrollMigrationImports.create',
	])('%s is destructive', (id) => {
		expect(meta(id).riskLevel).toBe('destructive');
	});

	it.each([
		'eorAmendments.update',
		'itServiceRequests.cancelItem',
		'shifts.deleteMany',
		'timeOffs.cancel',
		'timeOffs.review',
		'eorOffboarding.reviewResignationPto',
	])('%s is irreversible', (id) => {
		expect(meta(id)).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});

	it('the download ops are reads', () => {
		for (const id of Object.keys(DEEL_RECORD_DOWNLOADS)) {
			expect(meta(id).riskLevel).toBe('read');
		}
	});
});

describe('uploads take their file (item 5, Y59)', () => {
	it.each([
		['contracts.uploadDocument', { contract_id: '3kx9m2p' }, 'file'],
		[
			'vendorBills.uploadAttachment',
			{ vendor_bill_id: '593eb5a5-dd5b-5b14-8ad6-c57a01b61398', data: {} },
			'data.file',
		],
		[
			'immigration.uploadRightToWorkDocument',
			{
				case_id: '845615e7-e259-52af-a21b-5b27de6e6673',
				data: {
					...((docs.apiExamples['immigration.uploadRightToWorkDocument']?.args
						.data ?? {}) as Record<string, unknown>),
					files: [],
				},
			},
			'data.files',
		],
	])('%s with no file fails before any request', async (id, input, field) => {
		const fetchSpy = inOrder([200, {}]);
		const error = await failure(endpointFor(id)(ctx(), input));
		expect(error.message).toContain(`Invalid input for deel ${id}`);
		expect(error.message).toContain(field);
		expect(fetchSpy).not.toHaveBeenCalled();
	});
});

describe('download ops: the record, then the file (item 7, Y50, Y54)', () => {
	const benefitArgs = docs.apiExamples['eorHiring.downloadBenefitAttachment']
		?.args as Record<string, unknown>;
	const atsArgs = {
		attachable_type_slug: 'CANDIDATE',
		attachable_id: 'c7a5bf97-dc21-54e9-86cb-1ba791289007',
		attachment_type_slug: 'CV',
	};
	const cases: Array<
		[
			string,
			Record<string, unknown>,
			unknown,
			string,
			Record<string, string>,
			string | undefined,
		]
	> = [
		[
			'immigration.downloadRightToWorkDocument',
			{ case_id: 'case-41', file_index: 1 },
			{ data: { document: { id: 'd-1', download_link: [OTHER, SIGNED] } } },
			'/rest/immigration/cases/case-41/right-to-work-document',
			{},
			undefined,
		],
		[
			'immigration.downloadWorkerDocument',
			{ worker_id: 'w-7', document: 'right_to_work_document' },
			{
				data: {
					identity_document: { download_link: [OTHER] },
					right_to_work_document: { download_link: [SIGNED] },
				},
			},
			'/rest/immigration/workers/w-7/documents',
			{},
			undefined,
		],
		[
			'eorHiring.downloadBenefitAttachment',
			{ ...benefitArgs, attachment_id: 'att-2' },
			{
				data: [
					{
						providers: [
							{
								attachments: [{ id: 'att-1', url: OTHER }],
								plans: [{ attachments: [{ id: 'att-2', url: SIGNED }] }],
							},
						],
					},
				],
			},
			'/rest/eor/benefits',
			{ country_code: 'NL' },
			undefined,
		],
		[
			'timeTrackingTimesheets.downloadFile',
			{ timesheet_id: 'ts-9' },
			{
				data: {
					id: 'ts-9',
					file_data: { file_name: 'week-14.csv', download_url: SIGNED },
				},
			},
			'/rest/time-tracking/timesheets/ts-9',
			{ extend: 'file_data' },
			'week-14.csv',
		],
		[
			'invoiceAdjustments.downloadAttachment',
			{ id: 'ia-3' },
			{
				data: {
					id: 'ia-3',
					attachment: { filename: 'receipt.pdf', download_url: SIGNED },
				},
			},
			'/rest/invoice-adjustments/ia-3',
			{},
			'receipt.pdf',
		],
		[
			'timesheets.downloadAttachment',
			{ contract_id: '3kx9m2p', timesheet_id: 'ts-2' },
			{
				data: [
					{
						id: 'ts-1',
						attachment: { filename: 'a.pdf', download_url: OTHER },
					},
					{
						id: 'ts-2',
						attachment: { filename: 'hours.pdf', download_url: SIGNED },
					},
				],
				page: { total_rows: 2 },
			},
			'/rest/contracts/3kx9m2p/timesheets',
			{ limit: '50', offset: '0' },
			'hours.pdf',
		],
		[
			'atsAttachments.download',
			{ ...atsArgs, attachment_id: 'f-2' },
			{
				data: [
					{ id: 'f-1', file_name: 'old-cv.pdf', url: OTHER },
					{ id: 'f-2', file_name: 'cv.pdf', url: SIGNED },
				],
				has_more: false,
			},
			`/rest/ats/attachments/CANDIDATE/${atsArgs.attachable_id}/CV`,
			{ limit: '100' },
			'cv.pdf',
		],
	];

	it('covers every download op', () => {
		expect(cases.map(([id]) => id).sort()).toEqual(
			Object.keys(DEEL_RECORD_DOWNLOADS).sort(),
		);
	});

	it.each(cases)(
		'%s reads the record with Deel credentials, the file without them',
		async (id, input, record, path, query, filename) => {
			inOrder([200, record], [200, PDF, { 'content-type': 'application/pdf' }]);
			const file = await endpointFor(id)(ctx(), input);
			expect(sent).toHaveLength(2);
			const first = new URL(String(sent[0]?.url));
			expect(`${first.origin}${first.pathname}`).toBe(
				`https://api.letsdeel.com${path}`,
			);
			expect(first.pathname).not.toContain('#');
			for (const [name, value] of Object.entries(query)) {
				expect(first.searchParams.get(name)).toBe(value);
			}
			// The selectors pick the file; Deel never sees them.
			for (const name of DEEL_RECORD_DOWNLOADS[id]?.selectors ?? []) {
				expect(first.searchParams.has(name)).toBe(false);
			}
			expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			expect(sent[1]?.url).toBe(SIGNED);
			expect(sent[1]?.headers.get('authorization')).toBeNull();
			expect(file).toMatchObject({
				contentType: 'application/pdf',
				contentBase64: Buffer.from(PDF).toString('base64'),
				...(filename ? { filename } : {}),
			});
			expect(JSON.stringify(file)).not.toContain('X-Amz');
		},
	);

	it.each([
		[
			'eorHiring.downloadBenefitAttachment',
			{ ...benefitArgs, attachment_id: 'att-404' },
			{
				data: [{ providers: [{ attachments: [{ id: 'att-1', url: OTHER }] }] }],
			},
			"Deel eorHiring.downloadBenefitAttachment: Deel's answer has no benefit attachment with that id",
		],
		[
			'timesheets.downloadAttachment',
			{ contract_id: '3kx9m2p', timesheet_id: 'ts-404' },
			{ data: [{ id: 'ts-1' }], page: { total_rows: 1 } },
			"Deel timesheets.downloadAttachment: Deel's answer has no timesheet entry with that id",
		],
		[
			'atsAttachments.download',
			{ ...atsArgs, attachment_id: 'f-404' },
			{ data: [{ id: 'f-1', url: OTHER }], has_more: false },
			"Deel atsAttachments.download: Deel's answer has no attachment with that id",
		],
	])('%s says the record is not there', async (id, input, record, message) => {
		inOrder([200, record]);
		const error = await failure(endpointFor(id)(ctx(), input));
		expect(error.message).toBe(message);
		expect(sent).toHaveLength(1);
		expect(error.message).not.toContain('X-Amz');
	});

	it.each([
		[
			'immigration.downloadRightToWorkDocument',
			{ case_id: 'case-41' },
			{ data: { document: { id: 'd-1', download_link: [] } } },
			'Deel immigration.downloadRightToWorkDocument: the right to work document has no files',
		],
		[
			'immigration.downloadRightToWorkDocument',
			{ case_id: 'case-41', file_index: 2 },
			{ data: { document: { id: 'd-1', download_link: [OTHER, SIGNED] } } },
			'Deel immigration.downloadRightToWorkDocument: the right to work document has 2 files; file_index starts at 0',
		],
		[
			'immigration.downloadWorkerDocument',
			{ worker_id: 'w-7', document: 'identity_document' },
			{ data: { right_to_work_document: { download_link: [SIGNED] } } },
			'Deel immigration.downloadWorkerDocument: there is no identity document',
		],
		[
			'timeTrackingTimesheets.downloadFile',
			{ timesheet_id: 'ts-9' },
			{ data: { id: 'ts-9' } },
			'Deel timeTrackingTimesheets.downloadFile: the timesheet has no uploaded file',
		],
		[
			'invoiceAdjustments.downloadAttachment',
			{ id: 'ia-3' },
			{ data: { id: 'ia-3', attachment: null } },
			'Deel invoiceAdjustments.downloadAttachment: the invoice adjustment has no attachment',
		],
		[
			'timesheets.downloadAttachment',
			{ contract_id: '3kx9m2p', timesheet_id: 'ts-1' },
			{
				data: [
					{ id: 'ts-1', attachment: { filename: 'a.pdf', download_url: null } },
				],
				page: { total_rows: 1 },
			},
			'Deel timesheets.downloadAttachment: the timesheet entry has no attachment',
		],
	])('%s says the record has no file', async (id, input, record, message) => {
		inOrder([200, record]);
		const error = await failure(endpointFor(id)(ctx(), input));
		expect(error.message).toBe(message);
		expect(sent).toHaveLength(1);
	});

	it('refuses a link that is not https', async () => {
		inOrder([
			200,
			{
				data: {
					id: 'ia-3',
					attachment: { download_url: 'http://files.example.com/r.pdf' },
				},
			},
		]);
		const error = await failure(
			endpointFor('invoiceAdjustments.downloadAttachment')(ctx(), {
				id: 'ia-3',
			}),
		);
		expect(error.message).toBe(
			'Deel invoiceAdjustments.downloadAttachment answered with a file link that is not https',
		);
		expect(sent).toHaveLength(1);
	});

	it('pages a contract timesheet list by offset until the entry turns up', async () => {
		inOrder(
			[200, { data: [{ id: 'ts-1' }], page: { total_rows: 2 } }],
			[
				200,
				{
					data: [{ id: 'ts-2', attachment: { download_url: SIGNED } }],
					page: { total_rows: 2 },
				},
			],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		await endpointFor('timesheets.downloadAttachment')(ctx(), {
			contract_id: '3kx9m2p',
			timesheet_id: 'ts-2',
		});
		expect(sent).toHaveLength(3);
		expect(new URL(String(sent[1]?.url)).searchParams.get('offset')).toBe('1');
		expect(sent[2]?.url).toBe(SIGNED);
	});

	it('pages ATS attachments by cursor, and stops after the page limit', async () => {
		inOrder(
			[
				200,
				{
					data: [{ id: 'f-1', url: OTHER }],
					has_more: true,
					next_cursor: 'cur-2',
				},
			],
			[200, { data: [{ id: 'f-2', url: SIGNED }], has_more: false }],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		await endpointFor('atsAttachments.download')(ctx(), {
			...atsArgs,
			attachment_id: 'f-2',
		});
		expect(new URL(String(sent[1]?.url)).searchParams.get('cursor')).toBe(
			'cur-2',
		);

		sent = [];
		jest.restoreAllMocks();
		serve((_url, call) => [
			200,
			{
				data: [{ id: `f-x${call}` }],
				has_more: true,
				next_cursor: `cur-${call + 1}`,
			},
		]);
		const error = await failure(
			endpointFor('atsAttachments.download')(ctx(), {
				...atsArgs,
				attachment_id: 'f-2',
			}),
		);
		expect(error.message).toBe(
			`Deel atsAttachments.download: the attachment was not in the first ${DEEL_RECORD_MAX_PAGES} pages`,
		);
		expect(sent).toHaveLength(DEEL_RECORD_MAX_PAGES);
	});

	it('the timesheet search keeps the filters that narrow it, and says so when it gives up', async () => {
		serve((_url, call) => [
			200,
			{ data: [{ id: `ts-x${call}` }], page: { total_rows: 10_000 } },
		]);
		const error = await failure(
			endpointFor('timesheets.downloadAttachment')(ctx(), {
				contract_id: '3kx9m2p',
				timesheet_id: 'ts-2',
				date_from: '2026-04-01',
			}),
		);
		expect(new URL(String(sent[0]?.url)).searchParams.get('date_from')).toBe(
			'2026-04-01',
		);
		expect(error.message).toBe(
			`Deel timesheets.downloadAttachment: the timesheet entry was not in the first ${DEEL_RECORD_MAX_PAGES} pages; narrow it with date_from, date_to, statuses or reporter_id`,
		);
	});
});

describe('reading a signed link says what failed (item 14, Y55, Y86)', () => {
	it('a link that times out', async () => {
		jest.spyOn(globalThis, 'fetch').mockRejectedValue(
			Object.assign(new Error('The operation was aborted due to timeout'), {
				name: 'TimeoutError',
			}),
		);
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file link did not answer within 120 seconds; call invoices.download again',
		);
		expect(error.message).not.toContain('X-Amz');
	});

	it('a link whose host does not resolve', async () => {
		jest.spyOn(globalThis, 'fetch').mockRejectedValue(
			Object.assign(new TypeError('fetch failed'), {
				cause: { code: 'ENOTFOUND', hostname: 'deel-files.s3.amazonaws.com' },
			}),
		);
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file link could not be reached (network error); call invoices.download again',
		);
		expect(error.message).not.toContain('amazonaws');
	});

	it('a link that answers an error status', async () => {
		inOrder([403, { message: 'Request has expired' }]);
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file link answered 403; it lasts minutes, so call invoices.download again',
		);
	});

	it('a file declared larger than the cap is not read', async () => {
		inOrder([
			200,
			PDF,
			{ 'content-length': String(DEEL_DOWNLOAD_MAX_BYTES + 1) },
		]);
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file is larger than the plugin reads (100 MB)',
		);
	});

	it('a file larger than the cap without a declared length is refused after reading', async () => {
		const big = new Uint8Array(DEEL_DOWNLOAD_MAX_BYTES + 1);
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(big, { status: 200 }));
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file is larger than the plugin reads (100 MB)',
		);
	});
});
