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

it('sends variables and variations back as a read gave them, with their id', async () => {
	const variables = [
		{ id: 1, variableName: 'a', dataType: 'integer' as const, defaultValue: 3 },
	];
	const variations = [
		{
			id: 4,
			name: 'A',
			key: 'a',
			isControl: true,
			variables: [{ variableId: 1, value: 5 }],
		},
	];
	const goals = [{ metricId: 5, name: 'Orders' }];
	mock.mockResolvedValueOnce(Response.json({ _data: { id: 1 } }));
	await app.flags.update({ ...at, feature: 'a', goals, variables, variations });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		goals,
		variables,
		variations,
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

it.each([null, {}, { _data: null }, { _data: [] }, { _data: 'x' }])(
	'takes %j for no billing details',
	async (body) => {
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(app.billing.get({})).rejects.toThrow(
			'shape this operation does not know',
		);
	},
);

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

it('hides what opens another tool, and only that', async () => {
	const settings = {
		enabled: true,
		slot: 4,
		connectionId: 'c-1',
		accessToken: 'a1',
		client_secret: 'a2',
		refresh_token: 'a3',
		writeKey: 'a4',
		credentials: { user: 'a5' },
		url: 'https://hooks.slack.com/services/a6',
		targets: ['https://example.org/a7'],
	};
	const shown = {
		enabled: true,
		slot: 4,
		connectionId: 'c-1',
		accessToken: '[set]',
		client_secret: '[set]',
		refresh_token: '[set]',
		writeKey: '[set]',
		credentials: '[set]',
		url: '[set]',
		targets: ['[set]'],
	};
	mock.mockImplementation(async () =>
		Response.json({ _data: { slack: settings, isGaPremium: false } }),
	);
	const reply = { _data: { slack: shown, isGaPremium: false } };
	expect(await app.integrations.list(at)).toEqual(reply);
	expect(
		await app.integrations.delete({ ...at, connection_id: 'c-1' }),
	).toEqual(reply);
});

it('takes the mark as a name, not as a value', async () => {
	const flag = (defaultValue: { [name: string]: string | boolean }) =>
		app.flags.update({
			...at,
			feature: 'a',
			variables: [{ variableName: 'a', dataType: 'json', defaultValue }],
		});
	mock.mockResolvedValueOnce(Response.json({}));
	await flag({ '[set]': true });
	expect(mock).toHaveBeenCalledTimes(1);
	await expect(flag({ deep: '[set]' })).rejects.toThrow('Nothing was changed');
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each(['Failed', 'false', '{"status":"rejected"}', '{"success":"failed"}'])(
	'does not take %s for a done change',
	async (body) => {
		mock.mockImplementation(async () => new Response(body));
		const feature = { ...at, feature: 'a' };
		for (const change of [
			() => app.flags.delete(feature),
			() =>
				app.flags.setEnabled({ ...feature, environment: 1, isEnabled: true }),
			() => app.goals.delete({ ...at, campaign_id: 1, goal_id: 1 }),
		])
			await expect(change()).rejects.toThrow('Check the outcome');
	},
);

it('takes the documented answers of a change', async () => {
	const feature = { ...at, feature: 'a' };
	mock.mockResolvedValueOnce(new Response('{}'));
	await app.flags.setEnabled({ ...feature, environment: 1, isEnabled: false });
	mock.mockResolvedValueOnce(new Response('{"success":"ok"}'));
	expect(await app.flags.delete(feature)).toEqual({ success: 'ok' });
});
