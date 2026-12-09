import { ReconnectRequiredError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { twilioCall } from './call';
import {
	packTwilioManagedCredentials,
	TwilioAPIError,
	unpackTwilioManagedCredentials,
} from './client';

const managedKey = packTwilioManagedCredentials({
	hub: {
		apiUrl: 'https://auth.corsair.dev/',
		projectApiKey: 'ck_project',
		instanceKey: 'inst',
	},
	tenantId: 'tenant-1',
});

const ctx = (key: string) => ({
	key,
	options: {},
	keys: { get_accountSid: async () => null },
});

const hubAnswer = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});

let fetchMock: jest.Mock;

beforeEach(() => {
	fetchMock = jest.fn();
	global.fetch = fetchMock as unknown as typeof fetch;
});

describe('managed credentials', () => {
	it('round-trip and are told apart from a key', () => {
		expect(unpackTwilioManagedCredentials(managedKey)).toMatchObject({
			kind: 'twilio_managed',
			tenantId: 'tenant-1',
		});
		expect(unpackTwilioManagedCredentials('AC123:token')).toBeNull();
		expect(unpackTwilioManagedCredentials('token')).toBeNull();
	});

	it('stop on unreadable JSON rather than send it to Twilio', () => {
		expect(() => unpackTwilioManagedCredentials('{"kind":"other"}')).toThrow(
			TwilioAPIError,
		);
	});
});

describe('twilioCall through Hub', () => {
	it('sends a message as a form, without the undefined fields, to Hub', async () => {
		fetchMock.mockResolvedValue(
			hubAnswer(200, { status: 201, body: { sid: 'SM1', status: 'queued' } }),
		);
		const result = await twilioCall(ctx(managedKey), 'Messages.json', {
			method: 'POST',
			body: {
				To: '+15550001111',
				From: '+15550002222',
				Body: 'hi',
				MediaUrl: ['https://a/1'],
				StatusCallback: undefined,
			},
		});
		expect(result).toEqual({ sid: 'SM1', status: 'queued' });
		const [url, init] = fetchMock.mock.calls[0];
		expect(url).toBe('https://auth.corsair.dev/managed/twilio/request');
		expect(init.headers).toMatchObject({
			authorization: 'Bearer ck_project',
			'x-corsair-instance-key': 'inst',
		});
		expect(JSON.parse(init.body)).toEqual({
			tenantId: 'tenant-1',
			method: 'POST',
			path: 'Messages.json',
			form: {
				To: '+15550001111',
				From: '+15550002222',
				Body: 'hi',
				MediaUrl: ['https://a/1'],
			},
		});
	});

	it('reads with a query and no form', async () => {
		fetchMock.mockResolvedValue(
			hubAnswer(200, { status: 200, body: { calls: [] } }),
		);
		await twilioCall(ctx(managedKey), 'Calls.json', {
			method: 'GET',
			query: { To: undefined, PageSize: 5 },
		});
		expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
			tenantId: 'tenant-1',
			method: 'GET',
			path: 'Calls.json',
			query: { PageSize: 5 },
		});
	});

	it("raises Twilio's own error as an ApiError with its status", async () => {
		fetchMock.mockResolvedValue(
			hubAnswer(200, {
				status: 400,
				body: { code: 21211, message: "The 'To' number is not valid." },
			}),
		);
		const error = await twilioCall(ctx(managedKey), 'Messages.json', {
			method: 'POST',
			body: { To: 'x' },
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as Error).message).toContain('is not valid');
	});

	it('turns a reconnect answer from Hub into ReconnectRequiredError', async () => {
		fetchMock.mockResolvedValue(
			hubAnswer(401, {
				error: 'Twilio is not connected for this tenant',
				errorType: 'reconnect_required',
				connectUrl: 'https://app.corsair.dev/connect/x',
				plugin: 'twilio',
				tenantId: 'tenant-1',
			}),
		);
		await expect(
			twilioCall(ctx(managedKey), 'Messages.json'),
		).rejects.toBeInstanceOf(ReconnectRequiredError);
	});

	it("reports Hub's other refusals plainly", async () => {
		fetchMock.mockResolvedValue(
			hubAnswer(403, {
				error: "Twilio call refused: GET Keys.json isn't offered.",
			}),
		);
		await expect(twilioCall(ctx(managedKey), 'Keys.json')).rejects.toThrow(
			/Corsair Hub refused the Twilio call \(HTTP 403\)/,
		);
	});
});
