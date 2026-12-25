import { createCorsair } from 'corsair/core';
import { vwo } from './index';

const app = createCorsair({
	plugins: [vwo({ key: 'main', permissions: { mode: 'open' } })],
}).vwo.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const at = { account_id: 'current' } as const;

it('hides the SDK keys of environments', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			_data: [
				{
					id: 1,
					environments: [{ id: 1, name: 'Live', token: '1111808b7365' }],
				},
			],
		}),
	);
	const reply = await app.projects.list(at);
	expect(reply).toEqual({
		_data: [{ id: 1, environments: [{ id: 1, name: 'Live', token: '[set]' }] }],
	});
});

it('refuses to save a draft or flag with a hidden value in it', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			_data: { draftId: 1, type: 'ab', variations: [], push: { token: 'x1' } },
		}),
	);
	const { _data: draft } = await app.drafts.get({ ...at, draft_id: 1 });
	expect(draft).toMatchObject({ push: { token: '[set]' } });
	await expect(
		// What the read gave, sent back as it is.
		app.drafts.update({ ...at, draft_id: 1, body: draft as never }),
	).rejects.toThrow('Nothing was changed');
	expect(mock).toHaveBeenCalledTimes(1);
});

it('sends variables back as a read gave them, with their id', async () => {
	const variables = [
		{
			id: 1,
			variableName: 'a',
			dataType: 'string' as const,
			defaultValue: 'b',
		},
	];
	mock.mockResolvedValueOnce(Response.json({ _data: { id: 1 } }));
	await app.flags.update({ ...at, feature: 'a', variables });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		variables,
	});
});

it('checks a long value quickly', async () => {
	const values = [`${'a'.repeat(200_000)}\nB`];
	const start = performance.now();
	await expect(
		app.attributeLists.create({ ...at, name: 'a', values }),
	).rejects.toThrow('one line');
	expect(performance.now() - start).toBeLessThan(1000);
});

it('leaves out the address that changes the payment method', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			_data: {
				paymentMethod: 'credit-card',
				changeBillingUrl: 'https://a.b/?c=1',
			},
		}),
	);
	expect(await app.billing.get({})).toEqual({
		_data: { paymentMethod: 'credit-card' },
	});
});

it('reports a wrong token as 401 and an error in a good status', async () => {
	// The answer of the live server.
	const refusal = { _errors: [{ code: 401, message: 'Invalid API token' }] };
	mock.mockResolvedValueOnce(Response.json(refusal, { status: 401 }));
	await expect(app.workspaces.get(at)).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(Response.json(refusal));
	await expect(
		app.campaigns.setStatus({ ...at, ids: [1], status: 'RUNNING' }),
	).rejects.toThrow('reports an error 401. Check the outcome');
});
