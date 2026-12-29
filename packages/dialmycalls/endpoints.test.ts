import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { dialMyCallsEndpointsNested } from './endpoints';
import type { DialMyCallsContext } from './index';
import { dialMyCallsEndpointSchemas, dialmycalls } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeDialMyCallsRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makeDialMyCallsRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);
const id = '00000000-0000-4000-8000-000000000001';
const meta = { result: 'success', status: 200, request_id: id };

const fixtures = {
	account: { credits_available: 42, created_at: '2024-01-01T00:00:00+0000' },
	callerId: { id, name: 'Example', phone: '5550100100', approved: true },
	identifier: { id },
	callService: { id, name: 'Call', recording_id: id, pending_cancel: false },
	callRecipient: [
		{ phone: '5550100100', successful: true, status: 'live_answer' },
	],
	contact: { id, phone: '5550100100', firstname: 'Example' },
	group: { id, name: 'Example', contacts_count: 1 },
	keyword: { id, keyword: 'NOTICE', status: 'active' },
	recording: { id, name: 'Example', type: 'text', seconds: 5, processed: true },
	service: { id, name: 'Text', credit_cost: 1, total_recipients: 1 },
	textRecipient: [
		{ phone: '5550100100', successful: true, status: 'delivered' },
	],
	incomingText: {
		id,
		from_number: '5550100100',
		to_number: '5550100101',
		message: 'Hello',
	},
	vanityNumber: { id, phone: '5550100100', status: 'active', minutes_used: 0 },
	vanityVoicemail: [
		{
			id,
			from_phone: '5550100100',
			url: 'https://media.example/voicemail.wav',
		},
	],
	accessAccount: { id, name: 'Sub-account', email: 'agent@accounts.example' },
	doNotContact: [{ id, phone: '5550100100', type: 'text' }],
	shortcode: [{ id, shortcode: '12345' }],
};

function envelope(results: object): object {
	return { results, meta };
}

type ExpectedRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	results: object;
	body?: object;
	headers?: Record<string, string>;
};

function testEndpoint<Input, Output>(
	name: string,
	endpoint: CorsairEndpoint<DialMyCallsContext, Input, Output>,
	input: Input,
	expected: ExpectedRequest,
): void {
	it(name, async () => {
		const ctx = buildCtx();
		const body = envelope(expected.results);
		mockedRequest.mockResolvedValue(body);

		const result = await endpoint(ctx, input);
		expect(result).toEqual(body);
		expect(mockedRequest).toHaveBeenCalledWith(expected.path, ctx.key, {
			method: expected.method,
			...(expected.body ? { body: expected.body } : {}),
			...(expected.headers ? { headers: expected.headers } : {}),
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			`dialmycalls.${name}`,
			{},
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'5550100100',
		);

		mockedRequest.mockReset();
		mockedLogEvent.mockReset();
		await expect(
			endpoint(ctx, {
				...input,
				undocumented_callback: 'https://callback.example',
			}),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
}

function buildCtx(): DialMyCallsContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-api-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-api-key'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
}

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});

describe('DialMyCalls endpoint request matrix', () => {
	testEndpoint(
		'account.get',
		dialMyCallsEndpointsNested.account.get,
		{},
		{ method: 'GET', path: '/account', results: fixtures.account },
	);
	testEndpoint(
		'callerIds.add',
		dialMyCallsEndpointsNested.callerIds.add,
		{ phone: '5550100100', name: 'Example' },
		{
			method: 'POST',
			path: '/callerid',
			body: { phone: '5550100100', name: 'Example' },
			results: fixtures.callerId,
		},
	);
	testEndpoint(
		'callerIds.addUnverified',
		dialMyCallsEndpointsNested.callerIds.addUnverified,
		{ phone: '5550100100', name: 'Example' },
		{
			method: 'POST',
			path: '/verify/callerid',
			body: { phone: '5550100100', name: 'Example' },
			results: fixtures.callerId,
		},
	);
	testEndpoint(
		'callerIds.verify',
		dialMyCallsEndpointsNested.callerIds.verify,
		{ callerIdId: id, pin: '123456' },
		{
			method: 'PUT',
			path: `/verify/callerid/${id}`,
			body: { pin: '123456' },
			results: fixtures.callerId,
		},
	);
	testEndpoint(
		'callerIds.get',
		dialMyCallsEndpointsNested.callerIds.get,
		{ callerIdId: id },
		{ method: 'GET', path: `/callerid/${id}`, results: fixtures.callerId },
	);
	testEndpoint(
		'callerIds.update',
		dialMyCallsEndpointsNested.callerIds.update,
		{ callerIdId: id, name: 'Updated' },
		{
			method: 'PUT',
			path: `/callerid/${id}`,
			body: { name: 'Updated' },
			results: fixtures.callerId,
		},
	);
	testEndpoint(
		'callerIds.delete',
		dialMyCallsEndpointsNested.callerIds.delete,
		{ callerIdId: id },
		{ method: 'DELETE', path: `/callerid/${id}`, results: fixtures.identifier },
	);
	testEndpoint(
		'callerIds.list',
		dialMyCallsEndpointsNested.callerIds.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/callerids',
			headers: { Range: 'records=1-25' },
			results: [fixtures.callerId],
		},
	);
	testEndpoint(
		'calls.create',
		dialMyCallsEndpointsNested.calls.create,
		{
			name: 'Example',
			callerid_id: id,
			recording_id: id,
			send_immediately: true,
			contacts: [{ phone: '5550100100' }],
		},
		{
			method: 'POST',
			path: '/service/call',
			body: {
				name: 'Example',
				callerid_id: id,
				recording_id: id,
				send_immediately: true,
				contacts: [{ phone: '5550100100' }],
			},
			results: fixtures.callService,
		},
	);
	testEndpoint(
		'calls.get',
		dialMyCallsEndpointsNested.calls.get,
		{ callId: id },
		{
			method: 'GET',
			path: `/service/call/${id}`,
			results: fixtures.callService,
		},
	);
	testEndpoint(
		'calls.cancel',
		dialMyCallsEndpointsNested.calls.cancel,
		{ callId: id },
		{
			method: 'DELETE',
			path: `/service/call/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'calls.listRecipients',
		dialMyCallsEndpointsNested.calls.listRecipients,
		{ callId: id, range: 'records=1-25' },
		{
			method: 'GET',
			path: `/service/call/${id}/recipients`,
			headers: { Range: 'records=1-25' },
			results: fixtures.callRecipient,
		},
	);
	testEndpoint(
		'calls.list',
		dialMyCallsEndpointsNested.calls.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/service/calls',
			headers: { Range: 'records=1-25' },
			results: [fixtures.callService],
		},
	);
	testEndpoint(
		'contacts.add',
		dialMyCallsEndpointsNested.contacts.add,
		{ phone: '5550100100', firstname: 'Example' },
		{
			method: 'POST',
			path: '/contact',
			body: { phone: '5550100100', firstname: 'Example' },
			results: fixtures.contact,
		},
	);
	testEndpoint(
		'contacts.get',
		dialMyCallsEndpointsNested.contacts.get,
		{ contactId: id },
		{ method: 'GET', path: `/contact/${id}`, results: fixtures.contact },
	);
	testEndpoint(
		'contacts.update',
		dialMyCallsEndpointsNested.contacts.update,
		{ contactId: id, phone: '5550100100', firstname: 'Example' },
		{
			method: 'PUT',
			path: `/contact/${id}`,
			body: { phone: '5550100100', firstname: 'Example' },
			results: fixtures.contact,
		},
	);
	testEndpoint(
		'contacts.delete',
		dialMyCallsEndpointsNested.contacts.delete,
		{ contactId: id },
		{ method: 'DELETE', path: `/contact/${id}`, results: fixtures.identifier },
	);
	testEndpoint(
		'contacts.list',
		dialMyCallsEndpointsNested.contacts.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/contacts',
			headers: { Range: 'records=1-25' },
			results: [fixtures.contact],
		},
	);
	testEndpoint(
		'contacts.listInGroup',
		dialMyCallsEndpointsNested.contacts.listInGroup,
		{ groupId: id, range: 'records=1-25' },
		{
			method: 'GET',
			path: `/contacts/${id}`,
			headers: { Range: 'records=1-25' },
			results: [fixtures.contact],
		},
	);
	testEndpoint(
		'groups.add',
		dialMyCallsEndpointsNested.groups.add,
		{ name: 'Example' },
		{
			method: 'POST',
			path: '/group',
			body: { name: 'Example' },
			results: fixtures.group,
		},
	);
	testEndpoint(
		'groups.get',
		dialMyCallsEndpointsNested.groups.get,
		{ groupId: id },
		{ method: 'GET', path: `/group/${id}`, results: fixtures.group },
	);
	testEndpoint(
		'groups.update',
		dialMyCallsEndpointsNested.groups.update,
		{ groupId: id, name: 'Updated' },
		{
			method: 'PUT',
			path: `/group/${id}`,
			body: { name: 'Updated' },
			results: fixtures.group,
		},
	);
	testEndpoint(
		'groups.delete',
		dialMyCallsEndpointsNested.groups.delete,
		{ groupId: id },
		{ method: 'DELETE', path: `/group/${id}`, results: fixtures.identifier },
	);
	testEndpoint(
		'groups.list',
		dialMyCallsEndpointsNested.groups.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/groups',
			headers: { Range: 'records=1-25' },
			results: [fixtures.group],
		},
	);
	testEndpoint(
		'keywords.get',
		dialMyCallsEndpointsNested.keywords.get,
		{ keywordId: id },
		{ method: 'GET', path: `/keyword/${id}`, results: fixtures.keyword },
	);
	testEndpoint(
		'keywords.delete',
		dialMyCallsEndpointsNested.keywords.delete,
		{ keywordId: id },
		{ method: 'DELETE', path: `/keyword/${id}`, results: fixtures.identifier },
	);
	testEndpoint(
		'keywords.list',
		dialMyCallsEndpointsNested.keywords.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/keywords',
			headers: { Range: 'records=1-25' },
			results: [fixtures.keyword],
		},
	);
	testEndpoint(
		'recordings.createTts',
		dialMyCallsEndpointsNested.recordings.createTts,
		{ name: 'Example', gender: 'M', language: 'en', text: 'Example recording' },
		{
			method: 'POST',
			path: '/recording/tts',
			body: {
				name: 'Example',
				gender: 'M',
				language: 'en',
				text: 'Example recording',
			},
			results: fixtures.recording,
		},
	);
	testEndpoint(
		'recordings.createFromUrl',
		dialMyCallsEndpointsNested.recordings.createFromUrl,
		{ name: 'Example', url: 'https://media.example/audio.mp3' },
		{
			method: 'POST',
			path: '/recording/url',
			body: { name: 'Example', url: 'https://media.example/audio.mp3' },
			results: fixtures.recording,
		},
	);
	testEndpoint(
		'recordings.createByPhone',
		dialMyCallsEndpointsNested.recordings.createByPhone,
		{ name: 'Example', phone: '5550100100' },
		{
			method: 'POST',
			path: '/recording/phone',
			body: { name: 'Example', phone: '5550100100' },
			results: fixtures.recording,
		},
	);
	testEndpoint(
		'recordings.get',
		dialMyCallsEndpointsNested.recordings.get,
		{ recordingId: id },
		{ method: 'GET', path: `/recording/${id}`, results: fixtures.recording },
	);
	testEndpoint(
		'recordings.update',
		dialMyCallsEndpointsNested.recordings.update,
		{ recordingId: id, name: 'Updated' },
		{
			method: 'PUT',
			path: `/recording/${id}`,
			body: { name: 'Updated' },
			results: fixtures.recording,
		},
	);
	testEndpoint(
		'recordings.delete',
		dialMyCallsEndpointsNested.recordings.delete,
		{ recordingId: id },
		{
			method: 'DELETE',
			path: `/recording/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'recordings.list',
		dialMyCallsEndpointsNested.recordings.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/recordings',
			headers: { Range: 'records=1-25' },
			results: [fixtures.recording],
		},
	);
	testEndpoint(
		'texts.create',
		dialMyCallsEndpointsNested.texts.create,
		{
			name: 'Example',
			keyword_id: id,
			messages: ['Hello'],
			send_immediately: true,
			contacts: [{ phone: '5550100100' }],
		},
		{
			method: 'POST',
			path: '/service/text',
			body: {
				name: 'Example',
				keyword_id: id,
				messages: ['Hello'],
				send_immediately: true,
				contacts: [{ phone: '5550100100' }],
			},
			results: fixtures.service,
		},
	);
	testEndpoint(
		'texts.get',
		dialMyCallsEndpointsNested.texts.get,
		{ textId: id },
		{ method: 'GET', path: `/service/text/${id}`, results: fixtures.service },
	);
	testEndpoint(
		'texts.cancel',
		dialMyCallsEndpointsNested.texts.cancel,
		{ textId: id },
		{
			method: 'DELETE',
			path: `/service/text/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'texts.listRecipients',
		dialMyCallsEndpointsNested.texts.listRecipients,
		{ textId: id, range: 'records=1-25' },
		{
			method: 'GET',
			path: `/service/text/${id}/recipients`,
			headers: { Range: 'records=1-25' },
			results: fixtures.textRecipient,
		},
	);
	testEndpoint(
		'texts.list',
		dialMyCallsEndpointsNested.texts.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/service/texts',
			headers: { Range: 'records=1-25' },
			results: [fixtures.service],
		},
	);
	testEndpoint(
		'texts.getIncoming',
		dialMyCallsEndpointsNested.texts.getIncoming,
		{ textId: id },
		{
			method: 'GET',
			path: `/incoming/text/${id}`,
			results: fixtures.incomingText,
		},
	);
	testEndpoint(
		'texts.deleteIncoming',
		dialMyCallsEndpointsNested.texts.deleteIncoming,
		{ textId: id },
		{
			method: 'DELETE',
			path: `/incoming/text/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'texts.listIncoming',
		dialMyCallsEndpointsNested.texts.listIncoming,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/incoming/texts',
			headers: { Range: 'records=1-25' },
			results: [fixtures.incomingText],
		},
	);
	testEndpoint(
		'texts.listShortcodes',
		dialMyCallsEndpointsNested.texts.listShortcodes,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/shortcodes',
			headers: { Range: 'records=1-25' },
			results: fixtures.shortcode,
		},
	);
	testEndpoint(
		'vanityNumbers.get',
		dialMyCallsEndpointsNested.vanityNumbers.get,
		{ vanityNumberId: id },
		{
			method: 'GET',
			path: `/vanitynumber/${id}`,
			results: fixtures.vanityNumber,
		},
	);
	testEndpoint(
		'vanityNumbers.update',
		dialMyCallsEndpointsNested.vanityNumbers.update,
		{ vanityNumberId: id, call_options: { voicemail: true } },
		{
			method: 'PUT',
			path: `/vanitynumber/${id}`,
			body: { call_options: { voicemail: true } },
			results: fixtures.vanityNumber,
		},
	);
	testEndpoint(
		'vanityNumbers.delete',
		dialMyCallsEndpointsNested.vanityNumbers.delete,
		{ vanityNumberId: id },
		{
			method: 'DELETE',
			path: `/vanitynumber/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'vanityNumbers.list',
		dialMyCallsEndpointsNested.vanityNumbers.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/vanitynumbers',
			headers: { Range: 'records=1-25' },
			results: [fixtures.vanityNumber],
		},
	);
	testEndpoint(
		'vanityNumbers.listVoicemails',
		dialMyCallsEndpointsNested.vanityNumbers.listVoicemails,
		{ vanityNumberId: id, range: 'records=1-25' },
		{
			method: 'GET',
			path: `/vanitynumber/${id}/voicemails`,
			headers: { Range: 'records=1-25' },
			results: fixtures.vanityVoicemail,
		},
	);
	testEndpoint(
		'vanityNumbers.getVoicemail',
		dialMyCallsEndpointsNested.vanityNumbers.getVoicemail,
		{ vanityNumberId: id, voicemailId: id },
		{
			method: 'GET',
			path: `/vanitynumber/${id}/voicemail/${id}`,
			results: fixtures.vanityVoicemail,
		},
	);
	testEndpoint(
		'vanityNumbers.deleteVoicemail',
		dialMyCallsEndpointsNested.vanityNumbers.deleteVoicemail,
		{ vanityNumberId: id, voicemailId: id },
		{
			method: 'DELETE',
			path: `/vanitynumber/${id}/voicemail/${id}`,
			results: fixtures.vanityVoicemail,
		},
	);
	testEndpoint(
		'accessAccounts.add',
		dialMyCallsEndpointsNested.accessAccounts.add,
		{ email: 'agent@accounts.example', password: 'Example1', name: 'Example' },
		{
			method: 'POST',
			path: '/accessaccount',
			body: {
				email: 'agent@accounts.example',
				password: 'Example1',
				name: 'Example',
			},
			results: fixtures.accessAccount,
		},
	);
	testEndpoint(
		'accessAccounts.get',
		dialMyCallsEndpointsNested.accessAccounts.get,
		{ accessAccountId: id },
		{
			method: 'GET',
			path: `/accessaccount/${id}`,
			results: fixtures.accessAccount,
		},
	);
	testEndpoint(
		'accessAccounts.update',
		dialMyCallsEndpointsNested.accessAccounts.update,
		{ accessAccountId: id, name: 'Updated' },
		{
			method: 'PUT',
			path: `/accessaccount/${id}`,
			body: { name: 'Updated' },
			results: fixtures.accessAccount,
		},
	);
	testEndpoint(
		'accessAccounts.delete',
		dialMyCallsEndpointsNested.accessAccounts.delete,
		{ accessAccountId: id },
		{
			method: 'DELETE',
			path: `/accessaccount/${id}`,
			results: fixtures.identifier,
		},
	);
	testEndpoint(
		'accessAccounts.list',
		dialMyCallsEndpointsNested.accessAccounts.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/accessaccounts',
			headers: { Range: 'records=1-25' },
			results: [fixtures.accessAccount],
		},
	);
	testEndpoint(
		'doNotContacts.list',
		dialMyCallsEndpointsNested.doNotContacts.list,
		{ range: 'records=1-25' },
		{
			method: 'GET',
			path: '/donotcontacts',
			headers: { Range: 'records=1-25' },
			results: fixtures.doNotContact,
		},
	);

	it('keeps endpoint schemas and endpoint tree synchronized', () => {
		expect(Object.keys(dialMyCallsEndpointSchemas)).toHaveLength(56);
		expect(Object.keys(dialMyCallsEndpointsNested)).toHaveLength(11);
	});

	it('uses API-key-only auth and declares no webhook receiver support', () => {
		const plugin = dialmycalls({ authType: 'api_key' });
		expect(plugin.authConfig).toEqual({ api_key: {} });
		expect(plugin.webhooks).toEqual({});
		expect(plugin.options?.authType).toBe('api_key');
	});
});
