import { createCorsair } from 'corsair/core';
import { dixaEndpointMeta } from './endpoints';
import { dixa } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [dixa({ key, permissions: { mode: 'open' } })],
}).dixa.api;

it('agents.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
				displayName: 'Demo',
				createdAt: '2026-04-01T16:00:00Z',
			},
		}),
	);
	expect(
		await api.agents.create({
			displayName: 'Demo',
			email: 'agent@example.test',
		}),
	).toEqual({
		data: {
			id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			displayName: 'Demo',
			createdAt: '2026-04-01T16:00:00Z',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://dev.dixa.io/v1/agents');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		displayName: 'Demo',
		email: 'agent@example.test',
	});
	expect(dixaEndpointMeta['agents.create'].riskLevel).toBe('destructive');
});

it('agents.update sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
				displayName: 'Demo',
				createdAt: '2026-04-01T16:00:00Z',
			},
		}),
	);
	expect(
		await api.agents.update({
			agentId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			displayName: 'Demo',
		}),
	).toEqual({
		data: {
			id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			displayName: 'Demo',
			createdAt: '2026-04-01T16:00:00Z',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/agents/5270f181-dd42-49b7-9f69-6de3de88e4bc',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ displayName: 'Demo' });
	expect(dixaEndpointMeta['agents.update'].riskLevel).toBe('write');
});

it('agents.downgrade sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.agents.downgrade({
			agentId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/agents/5270f181-dd42-49b7-9f69-6de3de88e4bc',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(dixaEndpointMeta['agents.downgrade'].riskLevel).toBe('destructive');
});

it('teams.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { id: '5270f181-dd42-49b7-9f69-6de3de88e4bc', name: 'Support' },
		}),
	);
	expect(await api.teams.create({ name: 'Support' })).toEqual({
		data: { id: '5270f181-dd42-49b7-9f69-6de3de88e4bc', name: 'Support' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://dev.dixa.io/v1/teams');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Support' });
	expect(dixaEndpointMeta['teams.create'].riskLevel).toBe('write');
});

it('teams.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.teams.delete({ teamId: '5270f181-dd42-49b7-9f69-6de3de88e4bc' }),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/teams/5270f181-dd42-49b7-9f69-6de3de88e4bc',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(dixaEndpointMeta['teams.delete'].riskLevel).toBe('destructive');
});

it('teams.addAgents sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		await api.teams.addAgents({
			teamId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
		}),
	).toEqual({ status: 200 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/teams/5270f181-dd42-49b7-9f69-6de3de88e4bc/agents',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
	});
	expect(dixaEndpointMeta['teams.addAgents'].riskLevel).toBe('write');
});

it('teams.removeAgents sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.teams.removeAgents({
			teamId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/teams/5270f181-dd42-49b7-9f69-6de3de88e4bc/agents',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
	});
	expect(dixaEndpointMeta['teams.removeAgents'].riskLevel).toBe('destructive');
});

it('queues.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
				organizationId: 'f13e562a-24a7-4ea0-b186-1adc1e26ff24',
				name: 'Demo',
				isDefault: false,
				slaCalculationMethod: 'BusinessHours',
			},
		}),
	);
	expect(
		await api.queues.create({
			request: {
				name: 'Demo',
				callFunctionality: false,
				isDefault: false,
				isDoNotOfferEnabled: false,
			},
		}),
	).toEqual({
		data: {
			id: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			organizationId: 'f13e562a-24a7-4ea0-b186-1adc1e26ff24',
			name: 'Demo',
			isDefault: false,
			slaCalculationMethod: 'BusinessHours',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://dev.dixa.io/v1/queues');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		request: {
			name: 'Demo',
			callFunctionality: false,
			isDefault: false,
			isDoNotOfferEnabled: false,
		},
	});
	expect(dixaEndpointMeta['queues.create'].riskLevel).toBe('write');
});

it('queues.addMembers sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [{ data: 'f13e562a-24a7-4ea0-b186-1adc1e26ff24' }],
		}),
	);
	expect(
		await api.queues.addMembers({
			queueId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
		}),
	).toEqual({ data: [{ data: 'f13e562a-24a7-4ea0-b186-1adc1e26ff24' }] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/queues/5270f181-dd42-49b7-9f69-6de3de88e4bc/members',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
	});
	expect(dixaEndpointMeta['queues.addMembers'].riskLevel).toBe('write');
});

it('queues.removeMembers sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.queues.removeMembers({
			queueId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://dev.dixa.io/v1/queues/5270f181-dd42-49b7-9f69-6de3de88e4bc/members',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agentIds: ['f13e562a-24a7-4ea0-b186-1adc1e26ff24'],
	});
	expect(dixaEndpointMeta['queues.removeMembers'].riskLevel).toBe(
		'destructive',
	);
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [dixa({ key, permissions: { mode: 'readonly' } })],
	}).dixa.api;
	await expect(
		readonly.agents.create({
			displayName: 'Demo',
			email: 'agent@example.test',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.agents.create>[0] = {
		displayName: 'Demo',
		email: 'agent@example.test',
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.agents.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.agents.create({ displayName: 'Demo', email: 'agent@example.test' }),
	).rejects.toThrow(/response/);
	await expect(
		api.agents.create({ displayName: 'Demo', email: 'agent@example.test' }),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('retains identifiers and error categories for partial queue membership failures', async () => {
	const success = 'f13e562a-24a7-4ea0-b186-1adc1e26ff24';
	const missing = 'bfcb878b-ef27-413f-9719-c2d273f2231e';
	const failure = { id: missing, _type: 'NotFound' };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [{ data: success }, { error: { ...failure, message: 'private' } }],
		}),
	);
	expect(
		await api.queues.addMembers({
			queueId: '5270f181-dd42-49b7-9f69-6de3de88e4bc',
			agentIds: [success, missing],
		}),
	).toEqual({ data: [{ data: success }, { error: failure }] });
});
