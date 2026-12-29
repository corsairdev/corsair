import { createCorsair } from 'corsair/core';
import { frigadeEndpointMeta } from './endpoints';
import { frigade } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [frigade({ key, permissions: { mode: 'open' } })],
}).frigade.api;

it('flows.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		data: [{ id: 12, slug: 'flow_demo', name: 'Welcome', version: 2 }],
		offset: 0,
		limit: 10,
	};
	const args: Parameters<typeof api.flows.list>[0] = { limit: 10, offset: 0 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.flows.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/public/flows?limit=10&offset=0',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['flows.list'].riskLevel).toBe('read');
});
it('flows.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.flows.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});

it('flows.get sends GET and enforces the read risk level', async () => {
	const fixture = { id: 12, slug: 'flow_demo', name: 'Welcome', version: 2 };
	const args: Parameters<typeof api.flows.get>[0] = { slug: 'flow_demo' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.flows.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/public/flows/flow_demo',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['flows.get'].riskLevel).toBe('read');
});
it('flows.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.flows.get({ slug: 'flow_demo' })).rejects.toThrow(
		/response/,
	);
});

it('flows.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { id: 12, slug: 'flow_demo', name: 'Welcome', version: 2 };
	const args: Parameters<typeof api.flows.update>[0] = {
		numericFlowId: 12,
		body: { name: 'Welcome' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.flows.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/flows/12');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(frigadeEndpointMeta['flows.update'].riskLevel).toBe('destructive');
});
it('flows.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flows.update({ numericFlowId: 12, body: { name: 'Welcome' } }),
	).rejects.toThrow(/response/);
});

it('flows.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.flows.delete>[0] = { numericFlowId: 12 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.flows.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/flows/12');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['flows.delete'].riskLevel).toBe('destructive');
});
it('flows.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.flows.delete({ numericFlowId: 12 })).rejects.toThrow(
		/response/,
	);
});

it('flowStates.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		eligibleFlows: [
			{
				flowSlug: 'flow_demo',
				$state: { completed: false, currentStepIndex: 0 },
			},
		],
		ineligibleFlows: [],
	};
	const args: Parameters<typeof api.flowStates.get>[0] = {
		userId: 'user_1',
		groupId: 'team_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.flowStates.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/public/flowStates?userId=user_1&groupId=team_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['flowStates.get'].riskLevel).toBe('read');
});
it('flowStates.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flowStates.get({ userId: 'user_1', groupId: 'team_1' }),
	).rejects.toThrow(/response/);
});

it('flowStates.update sends POST and enforces the write risk level', async () => {
	const fixture = {
		eligibleFlows: [
			{
				flowSlug: 'flow_demo',
				$state: { completed: false, currentStepIndex: 0 },
			},
		],
		ineligibleFlows: [],
	};
	const args: Parameters<typeof api.flowStates.update>[0] = {
		body: {
			userId: 'user_1',
			flowSlug: 'flow_demo',
			actionType: 'STARTED_STEP',
			stepId: 'intro',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.flowStates.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/public/flowStates');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(frigadeEndpointMeta['flowStates.update'].riskLevel).toBe('write');
});
it('flowStates.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.flowStates.update({
			body: {
				userId: 'user_1',
				flowSlug: 'flow_demo',
				actionType: 'STARTED_STEP',
				stepId: 'intro',
			},
		}),
	).rejects.toThrow(/response/);
});

it('users.get sends GET and enforces the read risk level', async () => {
	const fixture = { userId: 'user_1', isGuest: false };
	const args: Parameters<typeof api.users.get>[0] = {
		userId: 'user_1',
		foreignId: 'user_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/users?userId=user_1&foreignId=user_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['users.get'].riskLevel).toBe('read');
});
it('users.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.get({ userId: 'user_1', foreignId: 'user_1' }),
	).rejects.toThrow(/response/);
});

it('groups.get sends GET and enforces the read risk level', async () => {
	const fixture = { groupId: 'team_1', membersCount: 3 };
	const args: Parameters<typeof api.groups.get>[0] = { groupId: 'team_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/groups?groupId=team_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['groups.get'].riskLevel).toBe('read');
});
it('groups.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.groups.get({ groupId: 'team_1' })).rejects.toThrow(
		/response/,
	);
});

it('users.upsert sends POST and enforces the destructive risk level', async () => {
	const fixture = { status: 201 };
	const args: Parameters<typeof api.users.upsert>[0] = {
		body: { userId: 'user_1', events: [{ event: 'CompletedIntro' }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(await api.users.upsert(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/public/users');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(frigadeEndpointMeta['users.upsert'].riskLevel).toBe('destructive');
});
it('users.upsert rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.users.upsert({
			body: { userId: 'user_1', events: [{ event: 'CompletedIntro' }] },
		}),
	).rejects.toThrow(/response/);
});

it('users.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.users.delete>[0] = { userId: 'user_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.users.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/users?userId=user_1');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['users.delete'].riskLevel).toBe('destructive');
});
it('users.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.users.delete({ userId: 'user_1' })).rejects.toThrow(
		/response/,
	);
});

it('groups.upsert sends POST and enforces the destructive risk level', async () => {
	const fixture = { status: 201 };
	const args: Parameters<typeof api.groups.upsert>[0] = {
		body: { groupId: 'team_1', events: [{ event: 'CompletedIntro' }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(await api.groups.upsert(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.frigade.com/v1/public/groups');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(frigadeEndpointMeta['groups.upsert'].riskLevel).toBe('destructive');
});
it('groups.upsert rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.groups.upsert({
			body: { groupId: 'team_1', events: [{ event: 'CompletedIntro' }] },
		}),
	).rejects.toThrow(/response/);
});

it('groups.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.groups.delete>[0] = { groupId: 'team_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.groups.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.frigade.com/v1/groups?groupId=team_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(frigadeEndpointMeta['groups.delete'].riskLevel).toBe('destructive');
});
it('groups.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.groups.delete({ groupId: 'team_1' })).rejects.toThrow(
		/response/,
	);
});

it('blocks mutations in readonly mode before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [frigade({ key, permissions: { mode: 'readonly' } })],
	}).frigade.api;
	await expect(
		readonly.flowStates.update({
			body: {
				userId: 'user_1',
				flowSlug: 'flow_demo',
				actionType: 'STARTED_STEP',
				stepId: 'intro',
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected fields without sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.flowStates.update>[0] = {
		body: {
			userId: 'user_1',
			flowSlug: 'flow_demo',
			actionType: 'STARTED_STEP',
			stepId: 'intro',
		},
	};
	const bad = { ...valid, unexpected: true };
	await expect(api.flowStates.update(bad)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.flowStates.update({
			body: {
				userId: 'user_1',
				flowSlug: 'flow_demo',
				actionType: 'STARTED_STEP',
				stepId: 'intro',
			},
		}),
	).rejects.toMatchObject({ status: 503 });
	await expect(
		api.flowStates.update({
			body: {
				userId: 'user_1',
				flowSlug: 'flow_demo',
				actionType: 'STARTED_STEP',
				stepId: 'intro',
			},
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries temporary throttling using Retry-After', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 12, slug: 'flow_demo', name: 'Welcome', version: 2 }],
				offset: 0,
				limit: 10,
			}),
		);
	await expect(api.flows.list({ limit: 10, offset: 0 })).resolves.toEqual({
		data: [{ id: 12, slug: 'flow_demo', name: 'Welcome', version: 2 }],
		offset: 0,
		limit: 10,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});

it('requires a step identifier for step actions', async () => {
	await expect(
		api.flowStates.update({
			body: { userId: 'u', flowSlug: 'hello', actionType: 'COMPLETED_STEP' },
		}),
	).rejects.toThrow(/Invalid/);
});
it('omits user email and properties from the lookup result', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ userId: 'u', email: 'private', properties: 'private' }),
		);
	expect(await api.users.get({ userId: 'u', foreignId: 'u' })).toEqual({
		userId: 'u',
	});
});
