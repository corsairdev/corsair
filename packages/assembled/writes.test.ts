import { createCorsair } from 'corsair/core';
import { assembledEndpointMeta } from './endpoints';
import { assembled } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [assembled({ key, permissions: { mode: 'open' } })],
}).assembled.api;

it('people.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
			agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
			first_name: 'Taylor',
			last_name: 'Example',
			staffable: true,
		}),
	);
	expect(
		await api.people.create({
			first_name: 'Taylor',
			last_name: 'Example',
			email: 'person@example.test',
			timezone: 'America/New_York',
			role: 'd96bf99f-9293-42d8-be9d-76d572333101',
			staffable: true,
		}),
	).toEqual({
		id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
		agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
		first_name: 'Taylor',
		last_name: 'Example',
		staffable: true,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/people');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		people: [
			{
				first_name: 'Taylor',
				last_name: 'Example',
				email: 'person@example.test',
				timezone: 'America/New_York',
				role: 'd96bf99f-9293-42d8-be9d-76d572333101',
				staffable: true,
				send_invite_email: false,
			},
		],
	});
	expect(assembledEndpointMeta['people.create'].riskLevel).toBe('destructive');
});

it('people.update sends the validated PATCH and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			message: 'person successfully updated',
			people: [
				{
					id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
					agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
					first_name: 'Taylor',
					last_name: 'Example',
					staffable: false,
					teams: [],
				},
			],
		}),
	);
	expect(
		await api.people.update({
			id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
			staffable: false,
			teams: [],
		}),
	).toEqual({
		message: 'person successfully updated',
		people: [
			{
				id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
				agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
				first_name: 'Taylor',
				last_name: 'Example',
				staffable: false,
				teams: [],
			},
		],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.assembledhq.com/v0/people/d15f6430-f372-48be-91d7-3bf3ff3b422a',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		staffable: false,
		teams: [],
	});
	expect(assembledEndpointMeta['people.update'].riskLevel).toBe('destructive');
});

it('people.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
			message: 'person successfully deleted',
		}),
	);
	expect(
		await api.people.delete({ id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a' }),
	).toEqual({
		id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
		message: 'person successfully deleted',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.assembledhq.com/v0/people/d15f6430-f372-48be-91d7-3bf3ff3b422a',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(assembledEndpointMeta['people.delete'].riskLevel).toBe('destructive');
});

it('activities.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'event_a',
			agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
			type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			start_time: 1782212400,
			end_time: 1782214200,
		}),
	);
	expect(
		await api.activities.create({
			agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
			type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			allow_conflicts: true,
			start_time: 1782212400,
			end_time: 1782214200,
		}),
	).toEqual({
		id: 'event_a',
		agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
		type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
		start_time: 1782212400,
		end_time: 1782214200,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/activities');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
		type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
		allow_conflicts: true,
		start_time: 1782212400,
		end_time: 1782214200,
	});
	expect(assembledEndpointMeta['activities.create'].riskLevel).toBe(
		'destructive',
	);
});

it('activities.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			activities: {
				event_a: {
					id: 'event_a',
					agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
					type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
					start_time: 1782212400,
					end_time: 1782214200,
				},
			},
		}),
	);
	expect(
		await api.activities.delete({
			agent_ids: ['1b9b4dc5-0686-401c-943c-b222d6d83433'],
			start_time: 1782212400,
			end_time: 1782214200,
		}),
	).toEqual({
		activities: {
			event_a: {
				id: 'event_a',
				agent_id: '1b9b4dc5-0686-401c-943c-b222d6d83433',
				type_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
				start_time: 1782212400,
				end_time: 1782214200,
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/activities');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		agent_ids: ['1b9b4dc5-0686-401c-943c-b222d6d83433'],
		start_time: 1782212400,
		end_time: 1782214200,
	});
	expect(assembledEndpointMeta['activities.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('teams.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			teams: {
				'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
					id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
					name: 'Support',
					parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
				},
			},
		}),
	);
	expect(
		await api.teams.create({
			teams: [
				{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
			],
		}),
	).toEqual({
		teams: {
			'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
				id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
				name: 'Support',
				parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/teams');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		teams: [
			{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
		],
	});
	expect(assembledEndpointMeta['teams.create'].riskLevel).toBe('write');
});

it('sites.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			sites: {
				'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
					id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
					name: 'Support',
					parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
				},
			},
		}),
	);
	expect(
		await api.sites.create({
			sites: [
				{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
			],
		}),
	).toEqual({
		sites: {
			'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
				id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
				name: 'Support',
				parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/sites');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		sites: [
			{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
		],
	});
	expect(assembledEndpointMeta['sites.create'].riskLevel).toBe('write');
});

it('queues.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			queues: {
				'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
					id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
					name: 'Support',
					parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
				},
			},
		}),
	);
	expect(
		await api.queues.create({
			queues: [
				{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
			],
		}),
	).toEqual({
		queues: {
			'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
				id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
				name: 'Support',
				parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/queues');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		queues: [
			{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
		],
	});
	expect(assembledEndpointMeta['queues.create'].riskLevel).toBe('write');
});

it('skills.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			skills: {
				'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
					id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
					name: 'Support',
					parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
				},
			},
		}),
	);
	expect(
		await api.skills.create({
			skills: [
				{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
			],
		}),
	).toEqual({
		skills: {
			'd15f6430-f372-48be-91d7-3bf3ff3b422a': {
				id: 'd15f6430-f372-48be-91d7-3bf3ff3b422a',
				name: 'Support',
				parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101',
			},
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.assembledhq.com/v0/skills');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		skills: [
			{ name: 'Support', parent_id: 'd96bf99f-9293-42d8-be9d-76d572333101' },
		],
	});
	expect(assembledEndpointMeta['skills.create'].riskLevel).toBe('write');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [assembled({ key, permissions: { mode: 'readonly' } })],
	}).assembled.api;
	await expect(
		readonly.people.create({
			first_name: 'Taylor',
			last_name: 'Example',
			email: 'person@example.test',
			timezone: 'America/New_York',
			role: 'd96bf99f-9293-42d8-be9d-76d572333101',
			staffable: true,
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.people.create>[0] = {
		first_name: 'Taylor',
		last_name: 'Example',
		email: 'person@example.test',
		timezone: 'America/New_York',
		role: 'd96bf99f-9293-42d8-be9d-76d572333101',
		staffable: true,
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.people.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.people.create({
			first_name: 'Taylor',
			last_name: 'Example',
			email: 'person@example.test',
			timezone: 'America/New_York',
			role: 'd96bf99f-9293-42d8-be9d-76d572333101',
			staffable: true,
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.people.create({
			first_name: 'Taylor',
			last_name: 'Example',
			email: 'person@example.test',
			timezone: 'America/New_York',
			role: 'd96bf99f-9293-42d8-be9d-76d572333101',
			staffable: true,
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects empty or reversed deletion windows and empty agent selections before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const agent_ids = ['1b9b4dc5-0686-401c-943c-b222d6d83433'];
	await expect(
		api.activities.delete({ start_time: 120, end_time: 120, agent_ids }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.activities.delete({ start_time: 120, end_time: 60, agent_ids }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.activities.delete({ start_time: 60, end_time: 120, agent_ids: [] }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects an empty person update and prevents a hard delete request', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const id = 'd15f6430-f372-48be-91d7-3bf3ff3b422a';
	const hardDelete = { id, hard: true };
	await expect(api.people.update({ id })).rejects.toThrow(/Invalid/);
	await expect(api.people.delete(hardDelete)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
