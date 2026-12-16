import { createCorsair } from 'corsair/core';
import { terraformEndpointMeta } from './endpoints';
import { terraform } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [terraform({ key, permissions: { mode: 'open' } })],
}).terraform.api;

it('projects.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				type: 'projects',
				id: 'prj-example',
				attributes: { name: 'trial-demo' },
			},
		}),
	);
	expect(
		await api.projects.create({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
		}),
	).toEqual({
		data: {
			type: 'projects',
			id: 'prj-example',
			attributes: { name: 'trial-demo' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/organizations/acme/projects',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		data: {
			type: 'projects',
			attributes: { name: 'trial-demo', description: 'Example' },
		},
	});
	expect(terraformEndpointMeta['projects.create'].riskLevel).toBe('write');
});

it('projects.update sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				type: 'projects',
				id: 'prj-example',
				attributes: { name: 'release-demo' },
			},
		}),
	);
	expect(
		await api.projects.update({
			projectId: 'prj-example',
			name: 'release-demo',
		}),
	).toEqual({
		data: {
			type: 'projects',
			id: 'prj-example',
			attributes: { name: 'release-demo' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/projects/prj-example',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		data: { type: 'projects', attributes: { name: 'release-demo' } },
	});
	expect(terraformEndpointMeta['projects.update'].riskLevel).toBe('write');
});

it('workspaces.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				type: 'workspaces',
				id: 'ws-example',
				attributes: { name: 'trial-demo' },
			},
		}),
	);
	expect(
		await api.workspaces.create({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
			projectId: 'prj-example',
		}),
	).toEqual({
		data: {
			type: 'workspaces',
			id: 'ws-example',
			attributes: { name: 'trial-demo' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/organizations/acme/workspaces',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		data: {
			type: 'workspaces',
			attributes: { name: 'trial-demo', description: 'Example' },
			relationships: {
				project: { data: { type: 'projects', id: 'prj-example' } },
			},
		},
	});
	expect(terraformEndpointMeta['workspaces.create'].riskLevel).toBe('write');
});

it('workspaces.update sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				type: 'workspaces',
				id: 'ws-example',
				attributes: { name: 'release-demo' },
			},
		}),
	);
	expect(
		await api.workspaces.update({
			workspaceId: 'ws-example',
			name: 'release-demo',
		}),
	).toEqual({
		data: {
			type: 'workspaces',
			id: 'ws-example',
			attributes: { name: 'release-demo' },
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/workspaces/ws-example',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/vnd.api+json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		data: { type: 'workspaces', attributes: { name: 'release-demo' } },
	});
	expect(terraformEndpointMeta['workspaces.update'].riskLevel).toBe('write');
});

it('projects.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.projects.delete({ projectId: 'prj-example' })).toEqual({
		status: 204,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/projects/prj-example',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(terraformEndpointMeta['projects.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('workspaces.safeDelete sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.workspaces.safeDelete({ workspaceId: 'ws-example' }),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://app.terraform.io/api/v2/workspaces/ws-example/actions/safe-delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(terraformEndpointMeta['workspaces.safeDelete'].riskLevel).toBe(
		'destructive',
	);
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [terraform({ key, permissions: { mode: 'readonly' } })],
	}).terraform.api;
	await expect(
		readonly.projects.create({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const args = {
		...({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
		} as const),
		unexpectedField: true,
	};
	await expect(api.projects.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.projects.create({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.projects.create({
			organization: 'acme',
			name: 'trial-demo',
			description: 'Example',
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects empty metadata updates and malformed project names before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.workspaces.update({ workspaceId: 'ws-example' }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.projects.update({ projectId: 'prj-example', name: 'invalid/segment' }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('does not fall back to force deletion when safe deletion finds managed resources', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ status: '409', title: 'Workspace in use' }] },
				{ status: 409 },
			),
		);
	await expect(
		api.workspaces.safeDelete({ workspaceId: 'ws-example' }),
	).rejects.toMatchObject({ status: 409 });
	expect(wire).toHaveBeenCalledTimes(1);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('POST');
});
