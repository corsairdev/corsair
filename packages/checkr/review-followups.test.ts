// Follow-ups from the AI review of the merged plugin PR (corsair#3353).

import { createCheckrOperation, isCheckrUnreadableWrite } from './endpoints';
import { checkrEndpointMeta } from './endpoints/catalog';
import type { CheckrContext } from './index';
import { matchCheckrWebhook } from './webhooks';

function context(): CheckrContext {
	return {
		key: 'checkr-test-key-91f3c2',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CheckrContext;
}

function answer(
	status: number,
	body: string,
	contentType = 'application/json',
) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(body, {
				status,
				headers: { 'content-type': contentType },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

it('sends the new name and tier on nodes.update', async () => {
	const fetchMock = answer(
		200,
		JSON.stringify({
			custom_id: '337729',
			name: 'Operations',
			tier: 'Department',
		}),
	);
	await createCheckrOperation('nodes.update')(context(), {
		custom_id: '337729',
		name: 'Operations',
		tier: 'Department',
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toMatch(/\/v1\/nodes\/337729$/);
	expect(init?.method).toBe('PATCH');
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Operations',
		tier: 'Department',
	});
});

it('fails a read whose JSON body does not parse instead of reporting success', async () => {
	answer(200, '{');
	await expect(
		createCheckrOperation('packages.list')(context(), {}),
	).rejects.toThrow(
		'Checkr packages.list answered with JSON that does not parse',
	);
});

it('asks for the multi-MVR format on screenings.getMotorVehicleReport', async () => {
	const fetchMock = answer(
		200,
		JSON.stringify({
			id: 'mvr_1',
			object: 'motor_vehicle_report',
			license_reports: [],
		}),
		'application/vnd.checkr.multimvr+json',
	);
	await createCheckrOperation('screenings.getMotorVehicleReport')(context(), {
		id: 'mvr_1',
	}).catch(() => undefined);
	const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
	expect(headers.get('accept')).toBe('application/vnd.checkr.multimvr+json');
});

it('accepts a non-US work location without a state', async () => {
	const fetchMock = answer(
		201,
		JSON.stringify({ id: 'c_1', object: 'candidate' }),
	);
	await createCheckrOperation('candidates.create')(context(), {
		email: 'john.smith@gmail.com',
		work_locations: [{ country: 'GB', city: 'London' }],
	}).catch(() => undefined);
	expect(fetchMock).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
		work_locations: [{ country: 'GB', city: 'London' }],
	});
});

it("doesn't claim another provider's unsigned event envelope", () => {
	const stripe = JSON.stringify({
		id: 'evt_1NG8Du2eZvKYlo2CUI79vXWy',
		object: 'event',
		type: 'payment_intent.succeeded',
		api_version: '2024-06-20',
		created: 1686089970,
		data: { object: { id: 'pi_1' } },
	});
	expect(matchCheckrWebhook({ headers: {}, body: stripe })).toBe(false);
	expect(
		matchCheckrWebhook({
			headers: { 'x-checkr-signature': 'a'.repeat(64) },
			body: stripe,
		}),
	).toBe(true);
});

it('needs approval for reads that hand out candidate document links', () => {
	for (const id of [
		'documents.get',
		'documents.listForCandidate',
		'formsI9.getPdf',
	] as const) {
		expect(checkrEndpointMeta[id].riskLevel).toBe('destructive');
	}
});

it('says a landed write had an unreadable body, without the body', async () => {
	answer(201, '{"id": "c_1", "email": "john.smith@gmail.com"');
	const result = await createCheckrOperation('candidates.create')(context(), {
		email: 'john.smith@gmail.com',
	});
	expect(result).toMatchObject({ success: true, responseUnreadable: true });
	expect(isCheckrUnreadableWrite(result)).toBe(true);
	expect(isCheckrUnreadableWrite({ id: 'c_1' })).toBe(false);
	expect(JSON.stringify(result)).not.toContain('john.smith');
});

it('still needs a state for a US work location, or one with no country', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	for (const location of [
		{ country: 'US', city: 'Austin' },
		{ city: 'Austin' },
	]) {
		await expect(
			createCheckrOperation('candidates.create')(context(), {
				email: 'john.smith@gmail.com',
				work_locations: [location],
			}),
		).rejects.toThrow(/state is required when country is US or left out/);
	}
	expect(fetchMock).not.toHaveBeenCalled();
	const sent = answer(201, JSON.stringify({ id: 'c_1', object: 'candidate' }));
	await createCheckrOperation('candidates.create')(context(), {
		email: 'john.smith@gmail.com',
		work_locations: [{ country: 'US', state: 'TX', city: 'Austin' }],
	}).catch(() => undefined);
	expect(sent).toHaveBeenCalledTimes(1);
});
