// Literal requests and responses from GetResponse's API v3 reference
// (apireference.getresponse.com, OpenAPI 3.2026-10-19): URLs, bodies,
// field examples and the documented error bodies, copied from the docs.
import { ApiError } from 'corsair/http';
import {
	bindGetResponseCredential,
	reportDownloadDeps,
	withoutRequestData,
} from './client';
import { createGetResponseOperation } from './endpoints';
import { getresponseEndpointMeta } from './endpoints/catalog';
import type { GetResponseContext } from './index';

const KEY = 'gr-test-key-4b9e1d';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(key = KEY): GetResponseContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as GetResponseContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: new URL(String(request?.url ?? input)),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		return body === undefined
			? new Response(null, { status, headers })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json', ...headers },
				});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// The account in the docs' "Get account information" example.
const ACCOUNT = {
	accountId: 'VfEy1',
	email: 'john.smith@test.com',
	firstName: 'John',
	lastName: 'Smith',
	companyName: 'MyBigCompany',
	phone: '+00155555555',
	state: 'Oklahoma',
	city: 'Alderson',
	street: 'Sunset blv.',
	zipCode: '81-611',
	countryCode: { countryCodeId: '175', countryCode: 'PL' },
	industryTag: { industryTagId: '1' },
	numberOfEmployees: '500',
	timeFormat: '24h',
	timeZone: { name: 'Europe/Warsaw', offset: '+01:00' },
	href: 'https://api.getresponse.com/v3/accounts',
};

// One contact from the docs' "Get contact list" example.
const CONTACT = {
	contactId: 'pV3r',
	href: 'https://api.getresponse.com/v3/contacts/pV3r',
	name: 'John Doe',
	email: 'john.doe@contoso.com',
	note: null,
	origin: 'api',
	dayOfCycle: '42',
	changedOn: '2017-12-19T13:11:48+0000',
	timeZone: 'Europe/Warsaw',
	ipAddress: '1.2.3.4',
	activities: 'https://api.getresponse.com/v3/contacts/pV3r/activities',
	campaign: {
		campaignId: 'C',
		href: 'https://api.getresponse.com/v3/campaigns/C',
		name: 'Promo campaign',
	},
	createdOn: '2017-03-02T07:30:49+0000',
	scoring: 8,
	engagementScore: 3,
};

// The documented error bodies (every route lists these).
const NOT_FOUND = {
	httpStatus: 404,
	code: 1013,
	codeDescription: 'The requested resource was not found',
	message: 'Resource not found',
	moreInfo: 'https://apidocs.getresponse.com/en/v3/errors/1013',
	context: { contactId: 'pVyRW' },
	uuid: '87b90a96-5ee5-4ca4-8180-ac00adcf62c7',
};
const VALIDATION = {
	httpStatus: 400,
	code: 1000,
	codeDescription:
		'General error of validation process, more details should be in context section',
	message: 'Validation error, see context section for more information',
	moreInfo: 'https://apidocs.getresponse.com/en/v3/errors/1000',
	context: {
		validationType: 'searchFilter[query]',
		fieldName: 'name',
		originalName: 'spring-banner',
		errorDescription: 'Not allowed search field',
	},
	uuid: '77dabfd1-1fa7-4f9f-8d3f-487b4403e3aa',
};
const TOO_MANY = {
	httpStatus: 429,
	code: 1015,
	codeDescription:
		'Too many request to API, quota reached, please wait till next quota window',
	message:
		'You have reached your requests limit for this time window, please wait...',
	moreInfo: 'https://apidocs.getresponse.com/en/v3/errors/1015',
	context: { currentLimit: 30000, timeToReset: '100 seconds' },
	uuid: '510c6726-7f65-46b7-a798-ca403133924f',
};

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	const error = await promise.then(
		() => undefined,
		(caught: unknown) => caught,
	);
	expect(error).toBeInstanceOf(ApiError);
	return error as ApiError;
}

describe('GetResponse API v3, literal docs examples', () => {
	it('sends the API key as `X-Auth-Token: api-key <key>` to api.getresponse.com', async () => {
		respond([200, ACCOUNT]);
		const account = await createGetResponseOperation('accounts.get')(
			context(),
			{},
		);
		expect(account).toMatchObject({ accountId: 'VfEy1', city: 'Alderson' });
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.href).toBe('https://api.getresponse.com/v3/accounts');
		expect(sent[0]?.headers.get('x-auth-token')).toBe(`api-key ${KEY}`);
		expect(sent[0]?.headers.get('authorization')).toBeNull();
		expect(sent[0]?.headers.get('x-domain')).toBeNull();
	});

	it('pages the contact list with page/perPage and a `query[email]` filter, keeping the paging headers', async () => {
		respond(
			[200, [CONTACT], { CurrentPage: '1', TotalPages: '1', TotalCount: '1' }],
			[200, [], { CurrentPage: '2', TotalPages: '1', TotalCount: '1' }],
		);
		const list = createGetResponseOperation('contacts.list');
		const first = await list(context(), {
			'query[email]': 'john.doe@contoso.com',
			page: 1,
			perPage: 100,
		});
		expect(first).toEqual({
			items: [expect.objectContaining({ contactId: 'pV3r' })],
			currentPage: 1,
			totalPages: 1,
			totalCount: 1,
		});
		// A page past the last one is an empty list, not an error.
		const past = await list(context(), {
			'query[email]': 'john.doe@contoso.com',
			page: 2,
			perPage: 100,
		});
		expect(past).toEqual({
			items: [],
			currentPage: 2,
			totalPages: 1,
			totalCount: 1,
		});
		expect(sent.map((call) => call.url.pathname)).toEqual([
			'/v3/contacts',
			'/v3/contacts',
		]);
		expect(sent[0]?.url.searchParams.get('query[email]')).toBe(
			'john.doe@contoso.com',
		);
		expect(sent[0]?.url.searchParams.get('page')).toBe('1');
		expect(sent[1]?.url.searchParams.get('page')).toBe('2');
		expect(sent[1]?.url.searchParams.get('perPage')).toBe('100');
	});

	it('creates a tag with exactly the documented body', async () => {
		respond([
			201,
			{
				tagId: 'vBd5',
				href: 'https://api.getresponse.com/v3/tags/vBd5',
				name: 'webinar_attendee',
				color: '',
				createdAt: '2024-07-20T06:24:14+0000',
			},
		]);
		const tag = await createGetResponseOperation('tags.create')(context(), {
			name: 'webinar_attendee',
		});
		expect(tag).toMatchObject({ tagId: 'vBd5', name: 'webinar_attendee' });
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.getresponse.com/v3/tags');
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			name: 'webinar_attendee',
		});
	});

	it('adds a contact to a list: 202 Accepted with no body', async () => {
		respond([202, undefined]);
		await createGetResponseOperation('contacts.create')(context(), {
			email: 'john.doe@contoso.com',
			name: 'John Doe',
			campaign: { campaignId: 'V3J' },
			dayOfCycle: '42',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.getresponse.com/v3/contacts');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			email: 'john.doe@contoso.com',
			name: 'John Doe',
			campaign: { campaignId: 'V3J' },
			dayOfCycle: '42',
		});
	});

	it('deletes a contact as an unsubscribe from a message (204)', async () => {
		respond([204, undefined]);
		await createGetResponseOperation('contacts.delete')(context(), {
			contactId: 'pV3r',
			messageId: 'N',
			ipAddress: '1.2.3.4',
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url.pathname).toBe('/v3/contacts/pV3r');
		expect(sent[0]?.url.searchParams.get('messageId')).toBe('N');
		expect(sent[0]?.url.searchParams.get('ipAddress')).toBe('1.2.3.4');
		expect(sent[0]?.body ?? null).toBeNull();
	});

	it("raises GetResponse's 404 reason and code, not a bare status text", async () => {
		respond([404, NOT_FOUND]);
		const error = await failure(
			createGetResponseOperation('contacts.get')(context(), {
				contactId: 'pVyRW',
			}),
		);
		expect(error.status).toBe(404);
		expect(error.message).toBe(
			'GetResponse 404: Resource not found [code 1013] (error id 87b90a96-5ee5-4ca4-8180-ac00adcf62c7)',
		);
		expect(sent).toHaveLength(1);
	});

	it('names the field a 400 validation error points at', async () => {
		respond([400, VALIDATION]);
		const error = await failure(
			createGetResponseOperation('contacts.list')(context(), {
				'query[name]': 'spring-banner',
			}),
		);
		expect(error.status).toBe(400);
		expect(error.message).toContain(
			'Validation error, see context section for more information (name: Not allowed search field) [code 1000]',
		);
	});

	it('retries a 429 after the X-RateLimit-Reset seconds, then succeeds', async () => {
		respond(
			[
				429,
				TOO_MANY,
				{ 'X-RateLimit-Reset': '1', 'X-RateLimit-Limit': '30000' },
			],
			[200, [CONTACT]],
		);
		const started = Date.now();
		const contacts = await createGetResponseOperation('contacts.list')(
			context(),
			{},
		);
		expect(contacts.items).toHaveLength(1);
		expect(sent).toHaveLength(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(900);
	});

	it('fails a 429 at once when the window resets in 100 seconds (over a minute)', async () => {
		respond([429, TOO_MANY, { 'X-RateLimit-Reset': '100' }]);
		const error = await failure(
			createGetResponseOperation('campaigns.list')(context(), {}),
		);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(100_000);
		expect(sent).toHaveLength(1);
		// The reset and limit GetResponse puts in `context`, and its error id (Y51).
		expect(error.message).toBe(
			'GetResponse 429: You have reached your requests limit for this time window, please wait... (resets in 100 seconds, limit 30000) [code 1015] (error id 510c6726-7f65-46b7-a798-ca403133924f)',
		);
	});

	it('stops when the waits of one call would add up past a minute (Y64)', async () => {
		jest.useFakeTimers({ now: Date.UTC(2026, 11, 10, 6, 0, 0) });
		try {
			respond(
				[429, TOO_MANY, { 'X-RateLimit-Reset': '35' }],
				[429, TOO_MANY, { 'X-RateLimit-Reset': '35' }],
				[200, [CONTACT]],
			);
			const pending = failure(
				createGetResponseOperation('contacts.list')(context(), {}),
			);
			await jest.advanceTimersByTimeAsync(35_000);
			const error = await pending;
			expect(error.status).toBe(429);
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it("waits the body's `timeToReset` when the header is missing or has a unit (Y72)", async () => {
		jest.useFakeTimers({ now: Date.UTC(2026, 11, 10, 6, 0, 0) });
		try {
			const soon = {
				...TOO_MANY,
				context: { currentLimit: 30000, timeToReset: '35 seconds' },
			};
			respond(
				[429, soon, { 'X-RateLimit-Reset': '35 seconds' }],
				[200, [CONTACT]],
			);
			const pending = createGetResponseOperation('contacts.list')(
				context(),
				{},
			);
			await jest.advanceTimersByTimeAsync(34_000);
			expect(sent).toHaveLength(1);
			await jest.advanceTimersByTimeAsync(1_000);
			expect((await pending).items).toHaveLength(1);
			expect(sent).toHaveLength(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it("fails at once when the body's `timeToReset` is over a minute and no header says otherwise (Y72)", async () => {
		respond([429, TOO_MANY]);
		const error = await failure(
			createGetResponseOperation('campaigns.list')(context(), {}),
		);
		expect(error.status).toBe(429);
		expect(sent).toHaveLength(1);
	});

	it('sends a newsletter create once: its 256-calls-a-day quota is never retried', async () => {
		respond([429, TOO_MANY, { 'X-RateLimit-Reset': '1' }]);
		await failure(
			createGetResponseOperation('newsletters.create')(context(), {
				name: 'Spring sale',
				subject: 'Spring sale starts today',
				fromField: { fromFieldId: 'TTzW' },
				campaign: { campaignId: '3Va2e' },
				content: {
					html: '<h1>Spring sale</h1><p>Our spring collection is here.</p>',
					plain: 'Spring sale. Our spring collection is here.',
				},
				sendSettings: {
					selectedCampaigns: ['3Va2e'],
					timeTravel: 'false',
					perfectTiming: 'false',
				},
			}),
		);
		expect(sent).toHaveLength(1);
	});
});

describe('GetResponse MAX and OAuth credentials', () => {
	it('sends MAX US calls to api3.getresponse360.com with the X-Domain header', async () => {
		respond([200, ACCOUNT]);
		await createGetResponseOperation('accounts.get')(
			context(
				bindGetResponseCredential({
					key: KEY,
					auth: 'api_key',
					environment: 'max-us',
					domain: 'news.contoso.com',
				}),
			),
			{},
		);
		expect(sent[0]?.url.href).toBe(
			'https://api3.getresponse360.com/v3/accounts',
		);
		expect(sent[0]?.headers.get('x-domain')).toBe('news.contoso.com');
		expect(sent[0]?.headers.get('x-auth-token')).toBe(`api-key ${KEY}`);
	});

	it('sends MAX PL calls to api3.getresponse360.pl', async () => {
		respond([200, [CONTACT]]);
		await createGetResponseOperation('contacts.list')(
			context(
				bindGetResponseCredential({
					key: KEY,
					auth: 'api_key',
					environment: 'max-pl',
					domain: 'news.contoso.pl',
				}),
			),
			{},
		);
		expect(sent[0]?.url.href).toBe(
			'https://api3.getresponse360.pl/v3/contacts',
		);
		expect(sent[0]?.headers.get('x-domain')).toBe('news.contoso.pl');
	});

	it('refuses a MAX credential without its domain before sending anything', async () => {
		respond([200, ACCOUNT]);
		await expect(
			createGetResponseOperation('accounts.get')(
				context(
					JSON.stringify({ key: KEY, auth: 'api_key', environment: 'max-us' }),
				),
				{},
			),
		).rejects.toThrow(/domain/i);
		expect(sent).toHaveLength(0);
	});

	it('sends an OAuth access token as a Bearer token, without X-Auth-Token', async () => {
		respond([200, ACCOUNT]);
		await createGetResponseOperation('accounts.get')(
			context(
				bindGetResponseCredential({
					key: 'oauth-access-token-1f9',
					auth: 'oauth_2',
					environment: 'getresponse',
				}),
			),
			{},
		);
		expect(sent[0]?.url.href).toBe('https://api.getresponse.com/v3/accounts');
		expect(sent[0]?.headers.get('authorization')).toBe(
			'Bearer oauth-access-token-1f9',
		);
		expect(sent[0]?.headers.get('x-auth-token')).toBeNull();
	});
});

describe('GetResponse uploads, files and nested bodies (literal routes and bodies)', () => {
	it('uploads an image as multipart/form-data with one `file` part', async () => {
		respond([
			201,
			{
				imageId: '123456',
				originalImageUrl:
					'https://multimedia.getresponse.com/getresponse-hUXzv/photos/123456.gif',
				size: '1234567',
				name: 'spring-banner',
				thumbnailUrl:
					'https://us-re.gr-cdn.com/114x/https://multimedia.getresponse.com/getresponse-hUXzv/photos/123456.jpg',
				url: 'https://multimedia.getresponse.com/getresponse-hUXzv/photos/123456.jpg',
				extension: 'gif',
			},
		]);
		const image = await createGetResponseOperation('images.upload')(context(), {
			file: {
				base64: 'R0lGODlhAQABAAAAACw=',
				filename: 'spring-banner.gif',
				contentType: 'image/gif',
			},
		});
		expect(image).toMatchObject({ imageId: '123456' });
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.href).toBe('https://api.getresponse.com/v3/multimedia');
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect([...form.keys()]).toEqual(['file']);
		const file = form.get('file') as File;
		expect(file.name).toBe('spring-banner.gif');
		expect(file.type).toBe('image/gif');
		expect(Buffer.from(await file.arrayBuffer()).toString('base64')).toBe(
			'R0lGODlhAQABAAAAACw=',
		);
		// fetch writes the multipart boundary itself.
		expect(sent[0]?.headers.get('content-type') ?? '').not.toContain(
			'application/json',
		);
	});

	it("returns a newsletter's thumbnail as a file", async () => {
		const png = new Uint8Array([
			0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
		]);
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			sent.push({
				url: new URL(String(input instanceof Request ? input.url : input)),
				method: String(init?.method ?? 'GET'),
				headers: new Headers(init?.headers),
				body: init?.body,
			});
			return new Response(png, {
				status: 200,
				headers: { 'content-type': 'image/png' },
			});
		});
		const thumbnail = await createGetResponseOperation(
			'newsletters.getThumbnail',
		)(context(), { newsletterId: 'N' });
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.href).toBe(
			'https://api.getresponse.com/v3/newsletters/N/thumbnail',
		);
		expect(thumbnail).toMatchObject({ contentType: 'image/png' });
		expect(JSON.stringify(thumbnail)).toContain(
			'getresponse-newsletters-get-thumbnail',
		);
	});

	it("leaves the External Lexpad token out of a newsletter it reads (the customer's own credential)", async () => {
		respond([
			200,
			{
				newsletterId: 'N',
				href: 'https://api.getresponse.com/v3/newsletters/N',
				name: 'New message',
				type: 'broadcast',
				status: 'enabled',
				subject: 'Annual report',
				campaign: { campaignId: 'C', name: 'Promo campaign' },
				sendSettings: {
					selectedCampaigns: ['V'],
					timeTravel: 'true',
					perfectTiming: 'false',
					externalLexpad: {
						dataSourceUrl: 'https://data.contoso.com/lexpad',
						dataSourceToken: 'lexpad-token-9f2c41',
					},
				},
			},
		]);
		const newsletter = await createGetResponseOperation('newsletters.get')(
			context(),
			{ newsletterId: 'N' },
		);
		expect(sent[0]?.url.href).toBe(
			'https://api.getresponse.com/v3/newsletters/N',
		);
		expect(newsletter).toMatchObject({
			newsletterId: 'N',
			sendSettings: {
				externalLexpad: { dataSourceUrl: 'https://data.contoso.com/lexpad' },
			},
		});
		expect(JSON.stringify(newsletter)).not.toContain('lexpad-token-9f2c41');
		expect(JSON.stringify(newsletter)).not.toContain('dataSourceToken');
	});

	// Route, method and exact JSON body for each nested-body write, from the docs'
	// field examples; the answer is the documented shape with its id.
	it.each([
		[
			'transactionalEmails.send',
			'/v3/transactional-emails',
			{
				fromField: { fromFieldId: 'TTzW' },
				recipients: { to: { email: 'john.doe@acme.com' } },
				contentType: 'direct',
				subject: 'Order Confirmation - Example Shop',
				content: {
					plain:
						'Your order has been confirmed. Thank you for shopping with us!',
					html: '<h1>Your order has been confirmed</h1><strong>Thank you for shopping with us!</strong>',
				},
			},
			{},
			[201, { transactionalEmailId: 'tRe4i' }],
		],
		[
			'sms.send',
			'/v3/sms',
			{
				name: 'New message',
				content: 'Sample SMS content',
				recipientsType: 'contacts',
				sendSettings: {
					senderNameId: 'SnId',
					contacts: {
						phoneNumberCustomFieldId: 'c2',
						selectedCampaigns: ['cZx'],
					},
				},
			},
			{},
			[201, { smsId: 'N', name: 'New message', recipientsType: 'contacts' }],
		],
		[
			'imports.create',
			'/v3/imports',
			{
				campaignId: '3Va2e',
				fieldMapping: ['email'],
				contacts: [['jane.doe@contoso.com']],
			},
			{},
			[201, { importId: 'o6gE', status: 'uploaded' }],
		],
		[
			'orders.create',
			'/v3/shops/pf3/orders',
			{
				contactId: 'pV3r',
				totalPrice: 716,
				currency: 'PLN',
				selectedVariants: [
					{ variantId: 'VTB', price: 840, priceTax: 428, quantity: 2 },
				],
			},
			{ shopId: 'pf3' },
			[201, { orderId: 'fOh', totalPrice: 716, currency: 'PLN' }],
		],
		[
			'contacts.upsertCustomFields',
			'/v3/contacts/pV3r/custom-fields',
			{ customFieldValues: [{ customFieldId: 'pas', value: ['18-35'] }] },
			{ contactId: 'pV3r' },
			[200, [{ customFieldId: 'pas', name: 'age', value: ['18-35'] }]],
		],
		[
			'customEvents.trigger',
			'/v3/custom-events/trigger',
			{ name: 'lesson_finished', contactId: 'pV3r' },
			{},
			[202, undefined],
		],
	] as const)(
		'%s posts to %s with exactly its body',
		async (id, path, body, pathArgs, [status, reply]) => {
			respond([status, reply]);
			await createGetResponseOperation(id)(context(), {
				...pathArgs,
				...body,
			} as never);
			expect(sent).toHaveLength(1);
			expect(sent[0]?.method).toBe('POST');
			const url = sent[0]?.url;
			expect(`${url?.origin}${url?.pathname}`).toBe(
				`https://api.getresponse.com${path}`,
			);
			expect(JSON.parse(String(sent[0]?.body))).toEqual(body);
		},
	);
});

describe('GetResponse inputs and OAuth errors', () => {
	it('refuses an unknown key at the top and inside a nested body object, sending nothing (Y36)', async () => {
		respond([202, undefined]);
		const create = createGetResponseOperation('contacts.create');
		await expect(
			create(context(), {
				email: 'jane.smith@contoso.com',
				campaign: { campaignId: 'V' },
				extra: 1,
			} as never),
		).rejects.toThrow(/Invalid input/);
		await expect(
			create(context(), {
				email: 'jane.smith@contoso.com',
				campaign: { campaignId: 'V', extra: 1 },
			} as never),
		).rejects.toThrow(/Invalid input/);
		expect(sent).toHaveLength(0);
	});

	it("names zod's reason for a value outside an enum, never the value (Y47)", async () => {
		await expect(
			createGetResponseOperation('contacts.list')(context(), {
				'sort[createdOn]': 'newest-first',
			} as never),
		).rejects.toThrow(
			/^Invalid input for getresponse contacts\.list: sort\[createdOn\]: Invalid option: expected one of "ASC"\|"DESC"$/,
		);
		expect(sent).toHaveLength(0);
	});

	it("keeps the enum values it sent in GetResponse's reason and scrubs the free text (Y49)", async () => {
		respond([
			400,
			{
				...VALIDATION,
				context: {
					validationType: 'searchFilter[sort]',
					fieldName: 'createdOn',
					originalName: 'DESC',
					errorDescription:
						'Sort DESC is not allowed with query[name] spring-banner',
				},
			},
		]);
		const error = await failure(
			createGetResponseOperation('contacts.list')(context(), {
				'query[name]': 'spring-banner',
				'sort[createdOn]': 'DESC',
				fields: 'name',
			}),
		);
		expect(error.message).toContain(
			'(createdOn: Sort DESC is not allowed with query[name] [REDACTED])',
		);
		expect(error.message).not.toContain('spring-banner');
		expect(sent[0]?.url.searchParams.get('fields')).toBe('name');
	});

	it('keeps the description of an OAuth 2 error body (RFC 6749 shape)', async () => {
		respond([
			401,
			{
				error: 'invalid_token',
				error_description: 'The access token provided is invalid',
			},
		]);
		await expect(
			createGetResponseOperation('accounts.get')(context(), {}),
		).rejects.toThrow(
			'GetResponse 401: The access token provided is invalid (invalid_token)',
		);
	});
});

describe('GetResponse risk levels', () => {
	const meta = getresponseEndpointMeta as Record<
		string,
		{ riskLevel: string; irreversible?: boolean }
	>;

	it("reads callbacks as a read: the receiver's secret on the URL comes back redacted (Y50)", () => {
		expect(meta['callbacks.get']?.riskLevel).toBe('read');
	});

	it('rates suppression lists like the blocklists: both stop mail to addresses (X46)', () => {
		for (const id of [
			'suppressions.create',
			'suppressions.update',
			'accounts.updateBlocklist',
			'campaigns.updateBlocklist',
		]) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
	});

	it('rates the contact search POST a read', () => {
		expect(meta['searchContacts.search']?.riskLevel).toBe('read');
	});

	it('a blocklist update replaces the whole list unless a flag says add or delete (Y73)', () => {
		for (const id of [
			'accounts.updateBlocklist',
			'campaigns.updateBlocklist',
		]) {
			expect([id, meta[id]]).toMatchObject([
				id,
				{ riskLevel: 'destructive', irreversible: true },
			]);
			const text = (
				getresponseEndpointMeta as Record<string, { description: string }>
			)[id]?.description;
			expect(text).toContain('Replaces the whole');
			expect(text).toContain('`add`');
			expect(text).toContain('`delete`');
		}
	});

	it('rates list create and update destructive: `optinTypes` single turns off confirmed opt-in (Y71)', () => {
		for (const id of ['campaigns.create', 'campaigns.update']) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
	});

	it('rates the writes that change account defaults for every later message destructive, and says what changes (Y87, Y73)', () => {
		const described = getresponseEndpointMeta as Record<
			string,
			{ description: string }
		>;
		for (const [id, says] of [
			['fromFields.setDefault', 'the account default'],
			['accounts.updateBadge', '`referral`'],
			[
				'customFields.update',
				"replaces the field's whole list of assigned values",
			],
		] as const) {
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
			expect(described[id]?.description).toContain(says);
		}
	});

	it('rates the report download a read: it hands back bytes, never the link (Y56)', () => {
		expect(meta['customReports.downloadFile']?.riskLevel).toBe('read');
	});

	it('a cancelled newsletter goes back to drafts; a cancelled A/B test is gone (X76)', () => {
		expect(meta['newsletters.cancel']).toMatchObject({
			riskLevel: 'destructive',
		});
		expect(meta['newsletters.cancel']?.irreversible).not.toBe(true);
		expect(meta['abTests.cancel']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});
});

describe('GetResponse callbacks: the URL secret is a key (Y50)', () => {
	const ACTIONS = {
		open: true,
		click: true,
		subscribe: true,
		unsubscribe: true,
		survey: false,
	};
	const URL_WITH_SECRET =
		'https://hooks.contoso.com/getresponse?tenantId=acme&secret=f4c2-receiver-secret';
	const REDACTED_URL =
		'https://hooks.contoso.com/getresponse?tenantId=acme&secret=[REDACTED]';

	it("reads the callback URL with the receiver's secret redacted, the rest of the link kept", async () => {
		respond([200, { url: URL_WITH_SECRET, actions: ACTIONS }]);
		const callbacks = await createGetResponseOperation('callbacks.get')(
			context(),
			{},
		);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.href).toBe(
			'https://api.getresponse.com/v3/accounts/callbacks',
		);
		expect(callbacks).toEqual({ url: REDACTED_URL, actions: ACTIONS });
		expect(JSON.stringify(callbacks)).not.toContain('f4c2-receiver-secret');
	});

	it('redacts it in the answer to an update too (same object, same mask, Y44)', async () => {
		respond([200, { url: URL_WITH_SECRET, actions: ACTIONS }]);
		const callbacks = await createGetResponseOperation('callbacks.update')(
			context(),
			{ url: URL_WITH_SECRET, actions: ACTIONS },
		);
		expect(sent[0]?.method).toBe('POST');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			url: URL_WITH_SECRET,
			actions: ACTIONS,
		});
		expect(callbacks).toEqual({ url: REDACTED_URL, actions: ACTIONS });
	});

	it('leaves a link without a key parameter as it is', async () => {
		respond([
			200,
			{
				url: 'https://hooks.contoso.com/getresponse?tenantId=acme',
				actions: ACTIONS,
			},
		]);
		await expect(
			createGetResponseOperation('callbacks.get')(context(), {}),
		).resolves.toEqual({
			url: 'https://hooks.contoso.com/getresponse?tenantId=acme',
			actions: ACTIONS,
		});
	});
});

describe('GetResponse blocklists (Y73)', () => {
	it('adds masks with the documented `additionalFlags=add,noResponse` combination', async () => {
		// `noResponse` removes the response body: GetResponse answers 200 with none.
		respond([200, undefined]);
		await expect(
			createGetResponseOperation('accounts.updateBlocklist')(context(), {
				masks: ['jack@contoso.com', '@spammer.net'],
				additionalFlags: 'add,noResponse',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.pathname).toBe('/v3/accounts/blocklists');
		expect(sent[0]?.url.searchParams.get('additionalFlags')).toBe(
			'add,noResponse',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			masks: ['jack@contoso.com', '@spammer.net'],
		});
	});
});

describe('GetResponse link keys: any parameter name that holds a key (Y50)', () => {
	const ACTIONS = {
		open: true,
		click: true,
		subscribe: true,
		unsubscribe: true,
		survey: false,
	};

	it.each([
		['webhook_secret', 'webhook_secret'],
		['auth', 'auth'],
		['percent-encoded secret', '%73ecret'],
		['Azure Functions code', 'code'],
		['S3 signature', 'X-Amz-Signature'],
	])('redacts %s', async (_, name) => {
		respond([
			200,
			{
				url: `https://hooks.contoso.com/gr?tenantId=acme&${name}=k3y-v4lue-91`,
				actions: ACTIONS,
			},
		]);
		const answer = await createGetResponseOperation('callbacks.get')(
			context(),
			{},
		);
		expect(answer).toEqual({
			url: `https://hooks.contoso.com/gr?tenantId=acme&${name}=[REDACTED]`,
			actions: ACTIONS,
		});
	});
});

describe('GetResponse custom report download (Y54, Y55)', () => {
	const CSV = 'email,opened\njane.smith@contoso.com,1\n';
	const LINK = 'https://reports.contoso.com/cRiF2.csv?X-Amz-Signature=abc123';
	const REPORT = {
		customReportId: 'cRi',
		name: 'Example Report',
		files: [
			{
				customReportFileId: 'cRiF1',
				downloadUrl: 'https://reports.contoso.com/cRiF1.csv',
				status: 'ready',
				expiresAt: '2024-02-09T00:00:00+0000',
			},
			{
				customReportFileId: 'cRiF2',
				downloadUrl: LINK,
				status: 'ready',
				expiresAt: '2024-02-10T00:00:00+0000',
			},
			{
				customReportFileId: 'cRiF3',
				downloadUrl: 'https://reports.contoso.com/cRiF3.csv',
				status: 'in-progress',
				expiresAt: '2024-02-11T00:00:00+0000',
			},
		],
	};
	let fetched: Array<{ url: string; addresses: readonly string[] }> = [];

	function host(status: number, body = CSV) {
		fetched = [];
		reportDownloadDeps.current = {
			resolve: async () => ['93.184.216.34'],
			transport: async (url, addresses) => {
				fetched.push({ url: url.toString(), addresses });
				return {
					status,
					headers: { 'content-type': 'text/csv' },
					body: (async function* () {
						yield new TextEncoder().encode(body);
					})(),
				};
			},
		};
	}

	afterEach(() => {
		reportDownloadDeps.current = {};
	});

	it('reads the report with the key, then fetches the newest ready file from its link with no GetResponse credential', async () => {
		respond([200, REPORT]);
		host(200);
		const file = (await createGetResponseOperation(
			'customReports.downloadFile',
		)(context(), { customReportId: 'cRi' })) as unknown as Record<
			string,
			unknown
		>;
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url.href).toBe(
			'https://api.getresponse.com/v3/custom-reports/cRi',
		);
		expect(sent[0]?.headers.get('x-auth-token')).toBe(`api-key ${KEY}`);
		// The transport takes only the URL and the checked address: no headers, so no key.
		expect(fetched).toEqual([{ url: LINK, addresses: ['93.184.216.34'] }]);
		expect(JSON.stringify(file)).not.toContain('X-Amz-Signature');
		expect(file.contentType).toBe('text/csv');
	});

	it('fetches the file asked for by id', async () => {
		respond([200, REPORT]);
		host(200);
		await createGetResponseOperation('customReports.downloadFile')(context(), {
			customReportId: 'cRi',
			customReportFileId: 'cRiF1',
		});
		expect(fetched[0]?.url).toBe('https://reports.contoso.com/cRiF1.csv');
		expect(sent[0]?.url.searchParams.has('customReportFileId')).toBe(false);
	});

	it('names a file that is not ready yet instead of fetching it', async () => {
		respond([200, REPORT]);
		host(200);
		await expect(
			createGetResponseOperation('customReports.downloadFile')(context(), {
				customReportId: 'cRi',
				customReportFileId: 'cRiF3',
			}),
		).rejects.toThrow(
			'GetResponse report file cRiF3 is in-progress, not ready',
		);
		expect(fetched).toHaveLength(0);
	});

	it('says the 5-minute link was refused on a 403, and never shows the link', async () => {
		respond([200, REPORT]);
		host(403, '<Error>AccessDenied</Error>');
		const error = await createGetResponseOperation(
			'customReports.downloadFile',
		)(context(), { customReportId: 'cRi' }).then(
			() => undefined,
			(caught: unknown) => caught as Error,
		);
		expect(error?.message).toBe(
			'GetResponse report file cRiF2 could not be downloaded: the link was refused (403); it is valid for 5 minutes, so call customReports.downloadFile again for a fresh one',
		);
		expect(error?.message).not.toContain('abc123');
	});

	it('keeps a different reason for a missing file (404)', async () => {
		respond([200, REPORT]);
		host(404, '');
		await expect(
			createGetResponseOperation('customReports.downloadFile')(context(), {
				customReportId: 'cRi',
			}),
		).rejects.toThrow('the file is no longer there (404); it may have expired');
	});
});

describe('GetResponse error scrub (Y49, review 4)', () => {
	function failedWith(
		request: ConstructorParameters<typeof ApiError>[0],
		message: string,
	) {
		return new ApiError(
			request,
			{
				url: 'https://api.getresponse.com/v3/x',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { message },
			},
			'Bad Request',
		);
	}

	it('scrubs a value sent under a credential key even when it equals a vendor word', () => {
		const error = withoutRequestData(
			failedWith(
				{ method: 'POST', url: '/x', body: { secret: 'DESC', sort: 'DESC' } },
				'secret DESC was not accepted',
			),
			KEY,
			undefined,
			['DESC'],
		);
		expect(error.message).toBe(
			'GetResponse 400: secret [REDACTED] was not accepted',
		);
	});

	it('scrubs a name sent as a filter even when the same text is also the `fields` list', async () => {
		respond([400, { ...VALIDATION, message: 'No contact named Alice' }]);
		const error = await failure(
			createGetResponseOperation('contacts.list')(context(), {
				'query[name]': 'Alice',
				fields: 'Alice',
			}),
		);
		expect(error.message).toContain('No contact named [REDACTED]');
		expect(error.message).not.toContain('Alice');
	});

	it('leaves a short free value in the reason, and still scrubs a short id', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'GET',
					url: '/x',
					path: { contactId: 'N' },
					query: { 'query[name]': 'in' },
				},
				'operation in is not supported for contact N',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: operation in is not supported for contact [REDACTED]',
		);
	});

	it('keeps every word of the reason a sent value collides with, and drops only the id and the email (Y79)', async () => {
		respond([
			409,
			{
				httpStatus: 409,
				code: 1008,
				codeDescription: 'Resource already exists',
				message:
					'Contact maya@contoso.com already added to campaign V by spring-banners',
				moreInfo: 'https://apidocs.getresponse.com/en/v3/errors/1008',
				context: [],
				uuid: 'c2e9a1f0-5d3b-4b8e-9f6a-2a7d1e4b8c90',
			},
		]);
		const error = await failure(
			createGetResponseOperation('contacts.create')(context(), {
				email: 'maya@contoso.com',
				// A field name, and a word that only sits inside another one in the reason.
				name: 'campaign',
				campaign: { campaignId: 'V' },
				customFieldValues: [{ customFieldId: 'pL4e', value: ['banner'] }],
			}),
		);
		expect(error.message).toBe(
			'GetResponse 409: Contact [email] already added to campaign [REDACTED] by spring-banners [code 1008] (error id c2e9a1f0-5d3b-4b8e-9f6a-2a7d1e4b8c90)',
		);
	});

	it('scrubs values sent under secret names, and keeps `country_code` and `page_number` ones (Y78)', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/x',
					query: { page_number: 2 },
					body: { otp_code: 'ab', webhook_secret: 'DESC', country_code: 'PL' },
				},
				'Page 2 cannot sort DESC with otp_code ab in PL',
			),
			KEY,
			undefined,
			['DESC'],
		);
		expect(error.message).toBe(
			'GetResponse 400: Page 2 cannot sort [REDACTED] with otp_code [REDACTED] in PL',
		);
	});

	it('reads path values, multipart fields and caller headers by their own names (Y81)', () => {
		const form = new FormData();
		form.append('upload_token', 'ab');
		form.append('kind', 'pn');
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/multimedia',
					path: { format: 'gz', contactId: 'Xy' },
					headers: {
						'Content-Type': 'multipart/form-data',
						'X-Request-Ref': 'ref-7f3a',
					},
					body: form,
				},
				'Format gz for Xy as multipart/form-data: upload token ab refused for kind pn (ref-7f3a)',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Format gz for [REDACTED] as multipart/form-data: upload token [REDACTED] refused for kind pn ([REDACTED])',
		);
	});

	it('keeps the whole reason when a value was sent empty, under a secret or personal name or a plain one (Y91)', () => {
		const reason =
			"Field 'email': '' is not valid. See https://apireference.getresponse.com/#/errors (a-b).";
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/contacts',
					path: { contactId: '' },
					body: {
						email: '',
						name: '',
						note: '',
						campaign: { campaignId: '' },
						webhook_secret: '',
					},
				},
				reason,
			),
			KEY,
		);
		expect(error.message).toBe(`GetResponse 400: ${reason}`);
	});

	it('scrubs a short postal code and last name, and keeps a country code (CodeRabbit, Y78)', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/accounts',
					body: { zipCode: '02', lastName: 'Li', countryCode: 'PL' },
				},
				'Invalid ZIP 02 for Li in PL',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Invalid ZIP [REDACTED] for [REDACTED] in PL',
		);
	});

	it('matches a string sent both as a link and as a token anywhere, as the token needs (CodeRabbit)', () => {
		const error = withoutRequestData(
			failedWith(
				{
					method: 'POST',
					url: '/autoresponders/x',
					body: {
						dataSourceUrl: 'lexpad-7f3a9c',
						dataSourceToken: 'lexpad-7f3a9c',
					},
				},
				'Token lexpad-7f3a9cZ was rejected',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Token [REDACTED]Z was rejected',
		);
	});
});

describe('GetResponse rules Y90, Y94, Y97, Y98', () => {
	const TAG = {
		tagId: 'vBd5',
		href: 'https://api.getresponse.com/v3/tags/vBd5',
		name: 'webinar_attendee',
		color: '',
		createdAt: '2024-07-20T06:24:14+0000',
	};
	// The API reference's "Refresh Token flow" error, word for word.
	const EXPIRED = {
		httpStatus: 401,
		code: 1014,
		codeDescription: 'Problem during authentication process, check headers!',
		message: 'The access token provided is expired',
		moreInfo: 'https://apidocs.getresponse.com/v3/errors/1014',
		context: { sentToken: 'oauth-access-token-1f9' },
	};

	function oauth(refresh?: () => Promise<string>): GetResponseContext {
		return {
			...context(
				bindGetResponseCredential({
					key: 'oauth-access-token-1f9',
					auth: 'oauth_2',
					environment: 'getresponse',
				}),
			),
			_refreshAuth: refresh,
		} as unknown as GetResponseContext;
	}

	/** A reply that is not JSON (a proxy or login page). */
	function respondText(status: number, text: string, contentType: string) {
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: new URL(String(request?.url ?? input)),
				method: String(init?.method ?? request?.method ?? 'GET'),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			return new Response(text, {
				status,
				headers: { 'content-type': contentType },
			});
		});
	}

	it('refreshes an expired OAuth token once and sends a write again (Y94)', async () => {
		respond([401, EXPIRED], [201, TAG]);
		const refresh = jest.fn(async () => 'oauth-access-token-2c7');
		await expect(
			createGetResponseOperation('tags.create')(oauth(refresh), {
				name: 'webinar_attendee',
			}),
		).resolves.toMatchObject({ tagId: 'vBd5' });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent.map((call) => call.method)).toEqual(['POST', 'POST']);
		expect(sent.map((call) => call.headers.get('authorization'))).toEqual([
			'Bearer oauth-access-token-1f9',
			'Bearer oauth-access-token-2c7',
		]);
	});

	it('refreshes at most once a call, and never for an API key (Y94)', async () => {
		respond([401, EXPIRED]);
		const refresh = jest.fn(async () => 'oauth-access-token-2c7');
		const error = await createGetResponseOperation('tags.create')(
			oauth(refresh),
			{ name: 'webinar_attendee' },
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).not.toContain('oauth-access-token');
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent).toHaveLength(2);

		jest.restoreAllMocks();
		sent = [];
		respond([401, EXPIRED]);
		const apiKeyRefresh = jest.fn(async () => 'never');
		await expect(
			createGetResponseOperation('tags.create')(
				{
					...context(),
					_refreshAuth: apiKeyRefresh,
				} as unknown as GetResponseContext,
				{ name: 'webinar_attendee' },
			),
		).rejects.toBeInstanceOf(ApiError);
		expect(apiKeyRefresh).not.toHaveBeenCalled();
		expect(sent).toHaveLength(1);
	});

	it('returns a write GetResponse accepted with an undocumented answer as done; a read still fails (Y90)', async () => {
		respondText(201, '<!doctype html><p>Saved</p>', 'text/html');
		await expect(
			createGetResponseOperation('tags.create')(context(), {
				name: 'webinar_attendee',
			}),
		).resolves.toMatchObject({
			done: true,
			note: "GetResponse accepted tags.create (2xx), but it answered with an HTML page, not JSON. It has happened: don't send it again.",
		});
		jest.restoreAllMocks();
		// contacts.create is documented as 202 with no body.
		respond([202, { contactId: 'pV3r' }]);
		await expect(
			createGetResponseOperation('contacts.create')(context(), {
				email: 'john.doe@contoso.com',
				campaign: { campaignId: 'V' },
			}),
		).resolves.toMatchObject({
			done: true,
			note: expect.stringContaining(
				'it answered with a body; the route is documented without one',
			),
			answer: { contactId: 'pV3r' },
		});
		jest.restoreAllMocks();
		respondText(200, '<html>login</html>', 'text/html');
		await expect(
			createGetResponseOperation('accounts.get')(context(), {}),
		).rejects.toThrow(
			'GetResponse accounts.get answered with an HTML page, not JSON',
		);
	});

	it("keeps GetResponse's support address and a plain number sent in the reason (Y97, Y98)", () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/tags',
					body: { name: 'support', limit: 4000 },
				},
				{
					url: 'https://api.getresponse.com/v3/tags',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						message:
							'Tag support is over the 4000 tag limit: write to support@getresponse.com or see https://support.getresponse.com',
					},
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Tag [REDACTED] is over the 4000 tag limit: write to support@getresponse.com or see https://support.getresponse.com',
		);
	});
});

describe('GetResponse review 6 (12-10)', () => {
	it('answers `{ success: true }` to a blocklist update sent with `noResponse` and answered with no body (200 or 204)', async () => {
		respond([204, undefined]);
		await expect(
			createGetResponseOperation('campaigns.updateBlocklist')(context(), {
				campaignId: '3Va2e',
				masks: ['jack@contoso.com'],
				additionalFlags: 'delete,noResponse',
			}),
		).resolves.toEqual({ success: true });
		jest.restoreAllMocks();
		respond([200, undefined]);
		await expect(
			createGetResponseOperation('accounts.updateBlocklist')(context(), {
				masks: ['jack@contoso.com'],
				additionalFlags: 'noResponse',
			}),
		).resolves.toEqual({ success: true });
	});

	it('still returns the masks when GetResponse sends them despite `noResponse`', async () => {
		respond([200, { masks: ['jack@contoso.com'] }]);
		await expect(
			createGetResponseOperation('accounts.updateBlocklist')(context(), {
				masks: ['jack@contoso.com'],
				additionalFlags: 'add,noResponse',
			}),
		).resolves.toEqual({ masks: ['jack@contoso.com'] });
	});

	it('answers `{ success: true }` to any empty 2xx, on a write and a read; an empty list is an empty page (Y105)', async () => {
		respond([201, undefined]);
		await expect(
			createGetResponseOperation('tags.create')(context(), {
				name: 'spring_sale',
			}),
		).resolves.toEqual({ success: true });
		jest.restoreAllMocks();
		respond([204, undefined]);
		await expect(
			createGetResponseOperation('accounts.get')(context(), {}),
		).resolves.toEqual({ success: true });
		jest.restoreAllMocks();
		respond([
			200,
			undefined,
			{ TotalCount: '0', TotalPages: '0', CurrentPage: '1' },
		]);
		await expect(
			createGetResponseOperation('tags.list')(context(), {}),
		).resolves.toMatchObject({ items: [] });
	});

	it('redacts link parameters named for a key by whole words, and keeps keyword, design, author, signup and passive', async () => {
		const actions = {
			open: true,
			click: true,
			subscribe: true,
			unsubscribe: true,
			survey: false,
		};
		respond([
			200,
			{
				url: 'https://hooks.contoso.com/gr?keyword=spring&design=a1&author=jo&signup=yes&passive=on&access_token=t0k3n91&apiKey=k3y91&key=k91&sig=s91&x_auth=a91&password=p91',
				actions,
			},
		]);
		await expect(
			createGetResponseOperation('callbacks.get')(context(), {}),
		).resolves.toEqual({
			url: 'https://hooks.contoso.com/gr?keyword=spring&design=a1&author=jo&signup=yes&passive=on&access_token=[REDACTED]&apiKey=[REDACTED]&key=[REDACTED]&sig=[REDACTED]&x_auth=[REDACTED]&password=[REDACTED]',
			actions,
		});
	});

	it("keeps a MAX account's getresponse360 hosts and emails whole, and only those (Y117)", () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/tags',
					body: {
						name: 'Private Client support@getresponse360.pl',
						description: 'Northwind.getresponse360.com.evil.net',
						email: 'bob@notgetresponse360.com',
					},
				},
				{
					url: 'https://api3.getresponse360.com/v3/tags',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						message:
							'Tag Private Client support@getresponse360.pl and host Northwind.getresponse360.com.evil.net refused for bob@notgetresponse360.com; see api3.getresponse360.pl or write to support@getresponse360.com',
					},
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Tag [REDACTED] and host [REDACTED] refused for [email]; see api3.getresponse360.pl or write to support@getresponse360.com',
		);
	});

	it('leaves the reason whole when a sent value has no letter or digit (Y106)', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/tags',
					body: { name: '---', description: '***', email: ' . ' },
				},
				{
					url: 'https://api.getresponse.com/v3/tags',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						message:
							'Tag name --- is invalid: use letters (a-z) or digits; *** and . are not allowed',
					},
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Tag name --- is invalid: use letters (a-z) or digits; *** and . are not allowed',
		);
	});

	it("refuses an input that breaks the spec's format before sending it, and takes GetResponse's own forms (Y103)", async () => {
		respond([200, []]);
		await expect(
			createGetResponseOperation('newsletters.list')(context(), {
				'query[sendOn][from]': 'yesterday',
			}),
		).rejects.toThrow('Invalid date: expected YYYY-MM-DD');
		await expect(
			createGetResponseOperation('landingPages.list')(context(), {
				'stats[from]': 'last week',
			}),
		).rejects.toThrow('Invalid date-time: expected ISO 8601');
		await expect(
			createGetResponseOperation('fromFields.create')(context(), {
				email: 'jane.smith at contoso.com',
				name: 'Jane Smith',
			}),
		).rejects.toThrow('Invalid email address');
		await expect(
			createGetResponseOperation('callbacks.update')(context(), {
				url: 'hooks.contoso.com/getresponse',
			}),
		).rejects.toThrow('Invalid URL: expected an absolute URL');
		expect(sent).toHaveLength(0);
		// GetResponse's own examples pass: a plain date, and a date-time with a +0000 offset.
		await createGetResponseOperation('newsletters.list')(context(), {
			'query[sendOn][from]': '2023-01-20',
		});
		await createGetResponseOperation('landingPages.list')(context(), {
			'stats[from]': '2018-01-15T13:30:42+0000',
		});
		expect(sent).toHaveLength(2);
		expect(sent[1]?.url.searchParams.get('stats[from]')).toBe(
			'2018-01-15T13:30:42+0000',
		);
	});

	it("scrubs a callback URL's `secret` on its own when GetResponse echoes it apart from the URL, as sent or encoded (Y115)", () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/accounts/callbacks',
					body: {
						url: 'https://hooks.contoso.com/gr?tenantId=acme&secret=my%20long%20passphrase',
						actions: { open: true },
					},
				},
				{
					url: 'https://api.getresponse.com/v3/accounts/callbacks',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						message:
							'Callback refused: parameter secret=my long passphrase (my%20long%20passphrase) is not allowed for tenantId acme',
					},
				},
				'Bad Request',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Callback refused: parameter secret=[REDACTED] ([REDACTED]) is not allowed for tenantId acme',
		);
	});

	describe('report download failures (Y55, Y86)', () => {
		const REPORT = {
			customReportId: 'cRi',
			name: 'Example Report',
			files: [
				{
					customReportFileId: 'cRiF2',
					downloadUrl:
						'https://reports.contoso.com/cRiF2.csv?X-Amz-Signature=abc123',
					status: 'ready',
					expiresAt: '2024-02-10T00:00:00+0000',
				},
			],
		};

		afterEach(() => {
			reportDownloadDeps.current = {};
		});

		async function failure() {
			return createGetResponseOperation('customReports.downloadFile')(
				context(),
				{
					customReportId: 'cRi',
				},
			).then(
				() => undefined,
				(caught: unknown) => caught as Error,
			);
		}

		it("keeps core's size cap as the reason for a file over 25 MB", async () => {
			respond([200, REPORT]);
			reportDownloadDeps.current = {
				resolve: async () => ['93.184.216.34'],
				transport: async () => ({
					status: 200,
					headers: {
						'content-type': 'text/csv',
						'content-length': String(26 * 1024 * 1024),
					},
					body: (async function* () {
						yield new TextEncoder().encode('email\n');
					})(),
				}),
			};
			const error = await failure();
			expect(error?.message).toBe(
				'GetResponse report file cRiF2 could not be downloaded: The file is larger than the 25 MB limit.',
			);
			expect(error?.message).not.toContain('abc123');
		});

		it('says the file host did not answer when the download times out', async () => {
			respond([200, REPORT]);
			reportDownloadDeps.current = {
				resolve: async () => ['93.184.216.34'],
				transport: async () => {
					throw new DOMException(
						'The operation was aborted due to timeout',
						'TimeoutError',
					);
				},
			};
			const error = await failure();
			expect(error?.message).toBe(
				'GetResponse report file cRiF2 could not be downloaded: the file host did not answer within 30 seconds',
			);
		});
	});
});

describe('CodeRabbit round 3 (12-10, ship mode)', () => {
	const TAG = {
		tagId: 'vBd5',
		href: 'https://api.getresponse.com/v3/tags/vBd5',
		name: 'webinar_attendee',
		color: '',
		createdAt: '2024-07-20T06:24:14+0000',
	};
	const EXPIRED = {
		httpStatus: 401,
		code: 1014,
		codeDescription: 'Problem during authentication process, check headers!',
		message: 'The access token provided is expired',
		moreInfo: 'https://apidocs.getresponse.com/v3/errors/1014',
		context: { sentToken: 'oauth-access-token-1f9' },
	};

	function oauth(refresh?: () => Promise<string>): GetResponseContext {
		return {
			...context(
				bindGetResponseCredential({
					key: 'oauth-access-token-1f9',
					auth: 'oauth_2',
					environment: 'getresponse',
				}),
			),
			_refreshAuth: refresh,
		} as unknown as GetResponseContext;
	}

	function rejected(body: unknown, message: string, status = 400) {
		return new ApiError(
			{ method: 'POST', url: '/contacts', body },
			{
				url: 'https://api.getresponse.com/v3/contacts',
				ok: false,
				status,
				statusText: 'Bad Request',
				body: { message },
			},
			'Bad Request',
		);
	}

	afterEach(() => jest.restoreAllMocks());

	it('refreshes a paged OAuth read once on a 401 and sends it again with the Bearer header', async () => {
		respond([401, EXPIRED], [200, [TAG]]);
		const refresh = jest.fn(async () => 'oauth-access-token-2c7');
		await expect(
			createGetResponseOperation('tags.list')(oauth(refresh), {}),
		).resolves.toMatchObject({
			items: [expect.objectContaining({ tagId: 'vBd5' })],
		});
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(sent.map((call) => call.headers.get('authorization'))).toEqual([
			'Bearer oauth-access-token-1f9',
			'Bearer oauth-access-token-2c7',
		]);
		expect(sent.map((call) => call.headers.get('x-auth-token'))).toEqual([
			null,
			null,
		]);
	});

	it('scrubs the token a refresh replaced from the error body, paged or not', async () => {
		for (const [id, args] of [
			['tags.create', { name: 'webinar_attendee' }],
			['tags.list', {}],
		] as const) {
			jest.restoreAllMocks();
			respond([401, EXPIRED]);
			const error = (await createGetResponseOperation(id)(
				oauth(async () => 'oauth-access-token-2c7'),
				args,
			).catch((caught: unknown) => caught)) as ApiError;
			expect(error).toBeInstanceOf(ApiError);
			expect(JSON.stringify(error.body)).not.toContain('oauth-access-token');
			expect(error.message).not.toContain('oauth-access-token');
		}
	});

	it('scrubs an `x_auth` value echoed apart from its callback URL, as the answer does', () => {
		const error = withoutRequestData(
			rejected(
				{ url: 'https://hooks.contoso.com/gr?tenantId=acme&x_auth=Zq81mNpQ' },
				'Callback refused: x_auth Zq81mNpQ is not allowed for tenantId acme',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Callback refused: x_auth [REDACTED] is not allowed for tenantId acme',
		);
	});

	it('scrubs a credential of punctuation only, and keeps any other such value (Y106)', () => {
		const error = withoutRequestData(
			rejected(
				{ password: '-_-!', name: '---' },
				'Password -_-! is too weak and name --- is invalid',
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 400: Password [REDACTED] is too weak and name --- is invalid',
		);
	});

	it("masks a sent email on a GetResponse domain, and keeps GetResponse's own address", () => {
		const error = withoutRequestData(
			rejected(
				{ email: 'jane@getresponse.com' },
				'Contact jane@getresponse.com already added; ask support@getresponse.com',
				409,
			),
			KEY,
		);
		expect(error.message).toBe(
			'GetResponse 409: Contact [REDACTED] already added; ask support@getresponse.com',
		);
	});
});
