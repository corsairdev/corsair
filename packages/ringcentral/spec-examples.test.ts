// Every example RingCentral's spec documents (rc-platform.yml, `components.examples`,
// RingCentral OpenAPI 1.0.58-20240529-47eda8bd), copied here word for word: the six 2xx
// answers parse with each operation's output schema, and the thirteen request bodies go
// out unchanged. The spec documents no other request or response examples; its EDI-*
// error examples are covered in client-errors.test.ts.
import { createRingCentralOperation } from './endpoints';
import type { RingCentralContext } from './index';

type Sent = { url: string; method: string; body: unknown };
let sent: Sent[] = [];

function respond(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			body: init?.body,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

const context = {
	key: 'U1BCMDFUMDRKV1MwMXxzLFSvXdw5PHMsVLEn_MrtcyxUsw',
	options: {},
	db: {},
	$getAccountId: async () => '',
} as unknown as RingCentralContext;

// `unknown` because each example is the spec's raw JSON.
const examples: Record<string, Record<string, unknown>> = {
	ListAccountPhoneNumbersResponse: {
		records: [
			{
				id: '1162821004',
				phoneNumber: '+18002024080',
				tollType: 'TollFree',
				usageType: 'Inventory',
				byocNumber: false,
				status: 'Normal',
			},
			{
				id: '1162822004',
				phoneNumber: '+18332023665',
				tollType: 'Toll',
				usageType: 'DirectNumber',
				type: 'VoiceFax',
				byocNumber: false,
				status: 'Normal',
				extension: {
					id: '697477005',
					extensionNumber: '10022',
				},
			},
			{
				id: '1272824004',
				phoneNumber: '+18332023678',
				tollType: 'Toll',
				usageType: 'MainCompanyNumber',
				byocNumber: false,
				type: 'VoiceOnly',
				status: 'Normal',
			},
		],
		paging: {
			page: 1,
			perPage: 1,
			pageStart: 1,
			pageEnd: 1,
			totalPages: 1,
			totalElements: 3,
		},
	},
	DeletePhoneNumbersRequest: {
		records: [
			{
				phoneNumber: '+18002024080',
			},
			{
				phoneNumber: '+18332456789',
			},
		],
	},
	DeletePhoneNumbersResponse: {
		records: [
			{
				bulkItemSuccessful: true,
				id: '1162820004',
				phoneNumber: '+18002024080',
			},
			{
				bulkItemSuccessful: false,
				id: '1162820005',
				phoneNumber: '+18332456789',
				bulkItemErrors: [
					{
						errorCode: 'CMN-1000',
						message: 'Some error msg',
					},
				],
			},
		],
	},
	AssignPhoneNumberRequest: {
		usageType: 'DirectNumber',
		extension: {
			id: '20498230948',
		},
		type: 'VoiceFax',
	},
	AssignPhoneNumberResponse: {
		id: '1162822004',
		phoneNumber: '+18332023665',
		tollType: 'Toll',
		usageType: 'DirectNumber',
		type: 'VoiceFax',
		status: 'Normal',
		extension: {
			id: '20498230948',
			extensionNumber: '10022',
		},
	},
	AddPhoneNumbersRequest: {
		records: [
			{
				phoneNumber: '+18002024080',
				usageType: 'Inventory',
			},
			{
				phoneNumber: '+16501234567',
				usageType: 'Inventory',
			},
		],
	},
	AddPhoneNumbersResponse: {
		records: [
			{
				bulkItemSuccessful: true,
				id: '1162820004',
				phoneNumber: '+18002024080',
			},
			{
				bulkItemSuccessful: false,
				phoneNumber: '+16501234567',
				bulkItemErrors: [
					{
						errorCode: 'CMN-1000',
						message: 'Some error msg',
					},
				],
			},
		],
	},
	CreateSubscriptionRequestWebhook: {
		eventFilters: [
			'/restapi/v1.0/account/~/extension/~/presence',
			'/restapi/v1.0/account/~/extension/~/message-store',
		],
		deliveryMode: {
			transportType: 'WebHook',
			address: 'https://consumer-host.example.com/consumer/path',
		},
	},
	CreateSubscriptionResponseWebhook: {
		uri: 'https://platform.ringcentral.com/restapi/v1.0/subscription/dd2f0ff2-580e-4581-a277-76f9c9a54bc9',
		id: 'dd2f0ff2-580e-4581-a277-76f9c9a54bc9',
		creationTime: '2016-03-30T11:16:23.162Z',
		status: 'Active',
		eventFilters: [
			'/restapi/v1.0/account/10366034004/extension/10366034004/presence',
			'/restapi/v1.0/account/10366034004/extension/10366034004/message-store',
		],
		expirationTime: '2016-04-06T11:16:23.177Z',
		expiresIn: 604799,
		deliveryMode: {
			transportType: 'WebHook',
			encryption: false,
			address: 'https://consumer-host.example.com/consumer/path',
		},
	},
	CreateSubscriptionRequestPubnub: {
		eventFilters: [
			'/restapi/v1.0/account/~/extension/~/presence?detailedTelephonyState=true',
		],
		deliveryMode: {
			transportType: 'PubNub',
			encryption: true,
		},
	},
	CreateSubscriptionResponsePubnub: {
		uri: 'https://platform.ringcentral.com/restapi/v1.0/subscription/ed329ec1-0600-4560-b6dc-c764399e9a54',
		id: 'ed329ec1-0600-4560-b6dc-c764399e9a54',
		creationTime: '2016-02-17T15:41:45.601Z',
		status: 'Active',
		eventFilters: [
			'/restapi/v1.0/account/2021383004/extension/2021383004/presence?detailedTelephonyState=true',
		],
		expirationTime: '2016-02-17T15:56:45.617Z',
		expiresIn: 899,
		deliveryMode: {
			transportType: 'PubNub',
			encryption: true,
			address: '54770517599294_6dda849e',
			subscriberKey: 'sub-c-b8b9cd8c-e906-11e2-b383-02ee2ddab7fe',
			secretKey: 'y943yr9834ry394yriy4489yr93y4r983y4r3894ry94',
			encryptionAlgorithm: 'AES',
			encryptionKey: '0mWk/6SMiSz191u2dV5drg==',
		},
	},
	CreateContentWithInReplyToContentId: {
		inReplyToContentId: '541014e17aa58d8ccf000023',
		body: 'content body',
	},
	CreateContentWithSourceId: {
		sourceId: '541014e17aa58d8ccf000023',
		body: 'This is a sample content body',
	},
	CreateContentWithAttachments: {
		authorIdentityId: '541014e17aa58d8ccf000023',
		inReplyToContentId: '541014e17aa58d8ccf000023',
		body: 'This is a sample body for a private content with attachments',
		public: false,
		attachmentIds: ['541014e17aa58d8ccf000023', '541014e17aa58d8ccf000043'],
	},
	CreateContentWithAuthorIdentityId: {
		authorIdentityId: '541014e17aa58d8ccf000023',
		inReplyToContentId: '541014e17aa58d8ccf000063',
		body: 'This is a sample content body for a private content with authorIdentityId specified',
		public: false,
	},
	CreateContentWithContextData: {
		inReplyToContentId: '541014e17aa58d8ccf000093',
		body: 'This is a sample content body for a content with contextData',
		contextData: {
			additionalContextData1: 'context data 1',
			additionalContextData2: 'context data 2',
		},
	},
	CreateContentOnEmailChannel: {
		title: 'Title of the message',
		to: ['test@example.com'],
		cc: ['test.cc@test.com'],
		bcc: ['test.bcc@test.com'],
		body: 'Sample email content',
		sourceId: '541014e17aa58d8ccf000093',
	},
	ReplyContentOnEmailChannel: {
		inReplyToContentId: '541014e17aa58d8ccf001023',
		title: 'Reply to the message',
		to: ['test@example.com'],
		cc: ['test.cc@test.com'],
		bcc: ['test.bcc@test.com'],
		body: 'Sample email content',
	},
	CreateOutboundContentOnWhatsappChannel: {
		sourceId: '5c1bd9c7d6cb0053da1e9d78',
		to: ['+33620202020'],
		templateName: 'test_template_name',
		templateLanguage: 'en',
	},
	ReplyContentOnWhatsappChannel: {
		body: 'test whatsapp content',
		inReplyToContentId: '63e664a9713368687b6ef4e4',
	},
};

describe('RingCentral spec examples', () => {
	it('phoneNumbers.list: sends the documented body and parses the documented answer', async () => {
		respond(200, examples.ListAccountPhoneNumbersResponse);
		const result = await createRingCentralOperation('phoneNumbers.list')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{
				accountId: '~',
			} as never,
		);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v2/accounts/~/phone-numbers',
		);
		expect(sent[0]?.body).toBeUndefined();
		expect(result).toEqual(examples.ListAccountPhoneNumbersResponse);
		expect(result).toHaveProperty('records.0.id', '1162821004');
	});

	it('phoneNumbers.deleteMany: sends the documented body and parses the documented answer', async () => {
		respond(200, examples.DeletePhoneNumbersResponse);
		const result = await createRingCentralOperation('phoneNumbers.deleteMany')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{ accountId: '~', ...examples.DeletePhoneNumbersRequest } as never,
		);
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v2/accounts/~/phone-numbers',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(
			examples.DeletePhoneNumbersRequest,
		);
		expect(result).toEqual(examples.DeletePhoneNumbersResponse);
		expect(result).toHaveProperty(
			'records.1.bulkItemErrors.0.errorCode',
			'CMN-1000',
		);
	});

	it('phoneNumbers.assign: sends the documented body and parses the documented answer', async () => {
		respond(200, examples.AssignPhoneNumberResponse);
		const result = await createRingCentralOperation('phoneNumbers.assign')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{
				...{
					accountId: '~',
					phoneNumberId: '1162822004',
				},
				...examples.AssignPhoneNumberRequest,
			} as never,
		);
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v2/accounts/~/phone-numbers/1162822004',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(
			examples.AssignPhoneNumberRequest,
		);
		expect(result).toEqual(examples.AssignPhoneNumberResponse);
		expect(result).toHaveProperty('extension.extensionNumber', '10022');
	});

	it('phoneNumbers.addMany: sends the documented body and parses the documented answer', async () => {
		respond(200, examples.AddPhoneNumbersResponse);
		const result = await createRingCentralOperation('phoneNumbers.addMany')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{ accountId: '~', ...examples.AddPhoneNumbersRequest } as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v2/accounts/~/phone-numbers/bulk-add',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(
			examples.AddPhoneNumbersRequest,
		);
		expect(result).toEqual(examples.AddPhoneNumbersResponse);
		expect(result).toHaveProperty('records.0.bulkItemSuccessful', true);
	});

	it('subscriptions.create (WebHook): sends the documented body and parses the documented answer', async () => {
		respond(200, examples.CreateSubscriptionResponseWebhook);
		const result = await createRingCentralOperation('subscriptions.create')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{ ...examples.CreateSubscriptionRequestWebhook } as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/subscription',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(
			examples.CreateSubscriptionRequestWebhook,
		);
		expect(result).toEqual(examples.CreateSubscriptionResponseWebhook);
		expect(result).toHaveProperty('status', 'Active');
	});

	it('subscriptions.create (PubNub): sends the documented body and parses the documented answer', async () => {
		respond(200, examples.CreateSubscriptionResponsePubnub);
		const result = await createRingCentralOperation('subscriptions.create')(
			context,
			// `never` because the spec's raw JSON is checked by the input schema at run time.
			{ ...examples.CreateSubscriptionRequestPubnub } as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/restapi/v1.0/subscription',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(
			examples.CreateSubscriptionRequestPubnub,
		);
		// The PubNub channel keys are credentials: they never come back (X6).
		const { deliveryMode, ...rest } =
			examples.CreateSubscriptionResponsePubnub ?? {};
		expect(result).toEqual({
			...rest,
			deliveryMode: {
				transportType: 'PubNub',
				encryption: true,
				address: '54770517599294_6dda849e',
				encryptionAlgorithm: 'AES',
			},
		});
		expect(deliveryMode).toHaveProperty('secretKey');
		expect(JSON.stringify(result)).not.toMatch(
			/secretKey|subscriberKey|encryptionKey/,
		);
		expect(result).toHaveProperty('status', 'Active');
	});

	it.each([
		'CreateContentWithInReplyToContentId',
		'CreateContentWithSourceId',
		'CreateContentWithAttachments',
		'CreateContentWithAuthorIdentityId',
		'CreateContentWithContextData',
		'CreateContentOnEmailChannel',
		'ReplyContentOnEmailChannel',
		'CreateOutboundContentOnWhatsappChannel',
		'ReplyContentOnWhatsappChannel',
	])('socialContents.create sends the %s example unchanged', async (name) => {
		respond(200, {
			id: '541014e17aa58d8ccf000123',
			body: 'content body',
			creationTime: '2024-05-29T10:00:00.000Z',
		});
		await createRingCentralOperation('socialContents.create')(
			context,
			// `never` because the examples vary per channel and the schema checks them at run time.
			examples[name] as never,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://platform.ringcentral.com/cx/social-messaging/v1/contents',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual(examples[name]);
	});
});
