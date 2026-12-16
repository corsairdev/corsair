import { logEventFromContext } from 'corsair/core';
import type { MuralEndpointRuntimeContext } from './endpoints/operation';
import { muralEndpointFunctions } from './endpoints/registry';
import type { MuralEndpointInputs } from './endpoints/types';
import { MuralEndpointOutputSchemas } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

type CapturedCall = {
	url: string;
	method: string;
	headers: Headers;
	body?: string;
};
const calls: CapturedCall[] = [];
// unknown because tests swap in each documented response fixture before transport parsing.
let responseFixture: unknown = {};
let responseStatus = 200;
const ctx = {
	endpoints: {},
	key: 'mural-test-token',
	$getAccountId: async () => 'test-account',
} satisfies MuralEndpointRuntimeContext;

beforeEach(() => {
	calls.length = 0;
	responseFixture = {};
	responseStatus = 200;
	jest.clearAllMocks();
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = input instanceof Request ? input.url : String(input);
		const headers = new Headers(init?.headers);
		const body = typeof init?.body === 'string' ? init.body : undefined;
		calls.push({ url, method: init?.method ?? 'GET', headers, body });
		if (responseStatus === 204) return new Response(null, { status: 204 });
		return new Response(JSON.stringify(responseFixture), {
			status: responseStatus,
			headers: { 'content-type': 'application/json' },
		});
	});
});

afterEach(() => jest.restoreAllMocks());

describe('Mural Public API operations', () => {
	it('POST /murals (createMural)', async () => {
		const input: MuralEndpointInputs['createMural'] = { body: { roomId: 1 } };
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createMural(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				backgroundColor: '#FAFAFAFF',
				height: 3000,
				title: 'x',
				roomId: 1,
				workspaceId: 'xxxxx',
				width: 3000,
				timerSoundTheme: 'airplane',
				visitorAvatarTheme: 'animals',
				id: 'xxxxxxx',
				visitorsSettings: {
					visitors: 'read',
					workspaceMembers: 'read',
					link: 'https://mural.test/resource',
					expiresOn: 1,
				},
				sharingSettings: {
					confidential: false,
					link: 'https://mural.test/resource',
				},
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				folderId: 'x',
				updatedOn: 1,
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				thumbnailUrl: 'https://mural.test/resource',
				embedLink: 'x',
				favorite: false,
				infinite: false,
				state: 'x',
				status: 'active',
				viewOnly: false,
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createMural(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createMural.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.createMural',
			{ operation: 'murals.createMural' },
			'completed',
		);
	});

	it('GET /murals/{muralId} (getMuralById)', async () => {
		const input: MuralEndpointInputs['getMuralById'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				backgroundColor: '#FAFAFAFF',
				height: 3000,
				title: 'x',
				roomId: 1,
				workspaceId: 'xxxxx',
				width: 3000,
				timerSoundTheme: 'airplane',
				visitorAvatarTheme: 'animals',
				id: 'xxxxxxx',
				visitorsSettings: {
					visitors: 'read',
					workspaceMembers: 'read',
					link: 'https://mural.test/resource',
					expiresOn: 1,
				},
				sharingSettings: {
					confidential: false,
					link: 'https://mural.test/resource',
				},
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				folderId: 'x',
				updatedOn: 1,
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				thumbnailUrl: 'https://mural.test/resource',
				embedLink: 'x',
				favorite: false,
				infinite: false,
				state: 'x',
				status: 'active',
				viewOnly: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.getMuralById',
			{ operation: 'murals.getMuralById' },
			'completed',
		);
	});

	it('DELETE /murals/{muralId} (deleteMuralById)', async () => {
		const input: MuralEndpointInputs['deleteMuralById'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteMuralById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteMuralById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteMuralById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.deleteMuralById',
			{ operation: 'murals.deleteMuralById' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId} (updateMuralById)', async () => {
		const input: MuralEndpointInputs['updateMuralById'] = {
			path: { muralId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateMuralById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateMuralById(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				backgroundColor: '#FAFAFAFF',
				height: 3000,
				title: 'x',
				roomId: 1,
				workspaceId: 'xxxxx',
				width: 3000,
				timerSoundTheme: 'airplane',
				visitorAvatarTheme: 'animals',
				id: 'xxxxxxx',
				visitorsSettings: {
					visitors: 'read',
					workspaceMembers: 'read',
					link: 'https://mural.test/resource',
					expiresOn: 1,
				},
				sharingSettings: {
					confidential: false,
					link: 'https://mural.test/resource',
				},
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				folderId: 'x',
				updatedOn: 1,
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				thumbnailUrl: 'https://mural.test/resource',
				embedLink: 'x',
				favorite: false,
				infinite: false,
				state: 'x',
				status: 'active',
				viewOnly: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateMuralById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateMuralById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.updateMuralById',
			{ operation: 'murals.updateMuralById' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/access-info (muralAccessInfo)', async () => {
		const input: MuralEndpointInputs['muralAccessInfo'] = {
			path: { muralId: 'x' },
			body: { muralState: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.muralAccessInfo(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.muralAccessInfo(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: { visitors: 'read', workspaceMembers: 'read' } };
		responseStatus = 200;
		const result = await muralEndpointFunctions.muralAccessInfo(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.muralAccessInfo.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/access-info');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(null);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.muralAccessInfo',
			{ operation: 'murals.muralAccessInfo' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/duplicate (duplicateMural)', async () => {
		const input: MuralEndpointInputs['duplicateMural'] = {
			path: { muralId: 'x' },
			body: { roomId: 1, title: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.duplicateMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.duplicateMural(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				backgroundColor: '#FAFAFAFF',
				height: 3000,
				title: 'x',
				roomId: 1,
				workspaceId: 'xxxxx',
				width: 3000,
				timerSoundTheme: 'airplane',
				visitorAvatarTheme: 'animals',
				id: 'xxxxxxx',
				visitorsSettings: {
					visitors: 'read',
					workspaceMembers: 'read',
					link: 'https://mural.test/resource',
					expiresOn: 1,
				},
				sharingSettings: {
					confidential: false,
					link: 'https://mural.test/resource',
				},
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				folderId: 'x',
				updatedOn: 1,
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				thumbnailUrl: 'https://mural.test/resource',
				embedLink: 'x',
				favorite: false,
				infinite: false,
				state: 'x',
				status: 'active',
				viewOnly: false,
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.duplicateMural(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.duplicateMural.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/duplicate');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.duplicateMural',
			{ operation: 'murals.duplicateMural' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/export (exportMural)', async () => {
		const input: MuralEndpointInputs['exportMural'] = {
			path: { muralId: 'x' },
			body: { downloadFormat: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.exportMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.exportMural(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: { exportId: 'x' } };
		responseStatus = 202;
		const result = await muralEndpointFunctions.exportMural(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.exportMural.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/export');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.exportMural',
			{ operation: 'murals.exportMural' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/exports/{exportId} (exportURLMural)', async () => {
		const input: MuralEndpointInputs['exportURLMural'] = {
			path: { muralId: 'x', exportId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.exportURLMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				createdOn: 1,
				expireOn: 1,
				exportId: 'x',
				muralId: 'xxxxxxx',
				url: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.exportURLMural(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.exportURLMural.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/exports/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.exportURLMural',
			{ operation: 'murals.exportURLMural' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/murals (getWorkspaceMurals)', async () => {
		const input: MuralEndpointInputs['getWorkspaceMurals'] = {
			path: { workspaceId: 'x' },
			query: { status: 'active', sortBy: 'lastCreated', limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspaceMurals(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspaceMurals(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspaceMurals.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces/x/murals');
		expect(requestUrl.searchParams.size).toBe(4);
		expect(requestUrl.searchParams.getAll('status')).toEqual(['active']);
		expect(requestUrl.searchParams.getAll('sortBy')).toEqual(['lastCreated']);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.getWorkspaceMurals',
			{ operation: 'murals.getWorkspaceMurals' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/send-request-access (sendRequestAccessToMural)', async () => {
		const input: MuralEndpointInputs['sendRequestAccessToMural'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.sendRequestAccessToMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.sendRequestAccessToMural(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.sendRequestAccessToMural.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/send-request-access',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.sendRequestAccessToMural',
			{ operation: 'murals.sendRequestAccessToMural' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/murals/recent (getWorkspaceRecentMurals)', async () => {
		const input: MuralEndpointInputs['getWorkspaceRecentMurals'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspaceRecentMurals(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspaceRecentMurals(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspaceRecentMurals.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/workspaces/x/murals/recent',
		);
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.getWorkspaceRecentMurals',
			{ operation: 'murals.getWorkspaceRecentMurals' },
			'completed',
		);
	});

	it('GET /rooms/{roomId}/murals (getRoomMurals)', async () => {
		const input: MuralEndpointInputs['getRoomMurals'] = {
			path: { roomId: 1 },
			query: {
				folderId: 'x',
				status: 'active',
				sortBy: 'lastCreated',
				limit: 1,
				next: 'x',
			},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getRoomMurals(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getRoomMurals(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getRoomMurals.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/murals');
		expect(requestUrl.searchParams.size).toBe(5);
		expect(requestUrl.searchParams.getAll('folderId')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('status')).toEqual(['active']);
		expect(requestUrl.searchParams.getAll('sortBy')).toEqual(['lastCreated']);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.getRoomMurals',
			{ operation: 'murals.getRoomMurals' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/visitor-settings (updateMuralVisitorSettings)', async () => {
		const input: MuralEndpointInputs['updateMuralVisitorSettings'] = {
			path: { muralId: 'x' },
			body: { visitors: 'read', workspaceMembers: 'read' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateMuralVisitorSettings(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateMuralVisitorSettings(
					ctx,
					invalidBodyInput,
				),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				visitors: 'read',
				workspaceMembers: 'read',
				link: 'https://mural.test/resource',
				expiresOn: 1,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateMuralVisitorSettings(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateMuralVisitorSettings.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/visitor-settings',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.updateMuralVisitorSettings',
			{ operation: 'murals.updateMuralVisitorSettings' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/visitor-settings/reset-link (resetVisitorLink)', async () => {
		const input: MuralEndpointInputs['resetVisitorLink'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.resetVisitorLink(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				visitors: 'read',
				workspaceMembers: 'read',
				link: 'https://mural.test/resource',
				expiresOn: 1,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.resetVisitorLink(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.resetVisitorLink.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/visitor-settings/reset-link',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.murals.resetVisitorLink',
			{ operation: 'murals.resetVisitorLink' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/assets (createAsset)', async () => {
		const input: MuralEndpointInputs['createAsset'] = {
			path: { muralId: 'x' },
			body: { fileExtension: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createAsset(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createAsset(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				name: 'x',
				url: 'x',
				headers: { 'x-ms-blob-type': 'BlockBlob' },
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createAsset(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createAsset.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/assets');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createAsset',
			{ operation: 'contents.createAsset' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/tags (getMuralTags)', async () => {
		const input: MuralEndpointInputs['getMuralTags'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralTags(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [] };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralTags(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralTags.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/tags');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralTags',
			{ operation: 'contents.getMuralTags' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/private-mode/start (startPrivateMode)', async () => {
		const input: MuralEndpointInputs['startPrivateMode'] = {
			path: { muralId: 'x' },
			body: { hideAuthors: false },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.startPrivateMode(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.startPrivateMode(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				active: false,
				initialTimestamp: 1,
				startedBy: 'x',
				hideAuthors: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.startPrivateMode(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.startPrivateMode.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/private-mode/start',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.startPrivateMode',
			{ operation: 'contents.startPrivateMode' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/tags (createMuralTag)', async () => {
		const input: MuralEndpointInputs['createMuralTag'] = {
			path: { muralId: 'x' },
			body: { text: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createMuralTag(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createMuralTag(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				text: 'x',
				backgroundColor: '#FAFAFAFF',
				borderColor: '#FAFAFAFF',
				color: '#FAFAFAFF',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createMuralTag(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createMuralTag.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/tags');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createMuralTag',
			{ operation: 'contents.createMuralTag' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/private-mode (getPrivateMode)', async () => {
		const input: MuralEndpointInputs['getPrivateMode'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getPrivateMode(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				active: false,
				initialTimestamp: 1,
				startedBy: 'x',
				hideAuthors: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getPrivateMode(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getPrivateMode.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/private-mode');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getPrivateMode',
			{ operation: 'contents.getPrivateMode' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/tags/{tagId} (getTagById)', async () => {
		const input: MuralEndpointInputs['getTagById'] = {
			path: { muralId: 'x', tagId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getTagById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				id: 'x',
				text: 'x',
				backgroundColor: '#FAFAFAFF',
				borderColor: '#FAFAFAFF',
				color: '#FAFAFAFF',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getTagById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getTagById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/tags/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getTagById',
			{ operation: 'contents.getTagById' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/private-mode/end (stopPrivateMode)', async () => {
		const input: MuralEndpointInputs['stopPrivateMode'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.stopPrivateMode(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.stopPrivateMode(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.stopPrivateMode.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/private-mode/end',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.stopPrivateMode',
			{ operation: 'contents.stopPrivateMode' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/tags/{tagId} (updateTagById)', async () => {
		const input: MuralEndpointInputs['updateTagById'] = {
			path: { muralId: 'x', tagId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateTagById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateTagById(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				text: 'x',
				backgroundColor: '#FAFAFAFF',
				borderColor: '#FAFAFAFF',
				color: '#FAFAFAFF',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateTagById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateTagById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/tags/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateTagById',
			{ operation: 'contents.updateTagById' },
			'completed',
		);
	});

	it('DELETE /murals/{muralId}/tags/{tagId} (deleteTagById)', async () => {
		const input: MuralEndpointInputs['deleteTagById'] = {
			path: { muralId: 'x', tagId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteTagById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteTagById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteTagById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/tags/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.deleteTagById',
			{ operation: 'contents.deleteTagById' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/voting-sessions (getMuralVotingSessions)', async () => {
		const input: MuralEndpointInputs['getMuralVotingSessions'] = {
			path: { muralId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralVotingSessions(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralVotingSessions(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralVotingSessions.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/voting-sessions');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralVotingSessions',
			{ operation: 'contents.getMuralVotingSessions' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/timer (getMuralTimer)', async () => {
		const input: MuralEndpointInputs['getMuralTimer'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralTimer(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				duration: 1,
				initialTimestamp: 1,
				now: 1,
				pausedTimestamp: 1,
				remainingSeconds: 1,
				serverTimestamp: 1,
				soundEnabled: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralTimer(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralTimer.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/timer');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralTimer',
			{ operation: 'contents.getMuralTimer' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/voting-sessions/{votingSessionId} (getMuralVotingSessionById)', async () => {
		const input: MuralEndpointInputs['getMuralVotingSessionById'] = {
			path: { muralId: 'x', votingSessionId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralVotingSessionById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: { id: 'x', title: 'x' } };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralVotingSessionById(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralVotingSessionById.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralVotingSessionById',
			{ operation: 'contents.getMuralVotingSessionById' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/timer/start (startMuralTimer)', async () => {
		const input: MuralEndpointInputs['startMuralTimer'] = {
			path: { muralId: 'x' },
			body: { duration: 1, soundEnabled: false },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.startMuralTimer(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.startMuralTimer(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				duration: 1,
				initialTimestamp: 1,
				now: 1,
				pausedTimestamp: null,
				remainingSeconds: 1,
				serverTimestamp: 1,
				soundEnabled: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.startMuralTimer(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.startMuralTimer.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/timer/start');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.startMuralTimer',
			{ operation: 'contents.startMuralTimer' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/voting-sessions/{votingSessionId}/results (getMuralVotingSessionResults)', async () => {
		const input: MuralEndpointInputs['getMuralVotingSessionResults'] = {
			path: { muralId: 'x', votingSessionId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralVotingSessionResults(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralVotingSessionResults(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralVotingSessionResults.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/x/results',
		);
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralVotingSessionResults',
			{ operation: 'contents.getMuralVotingSessionResults' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/timer/end (stopMuralTimer)', async () => {
		const input: MuralEndpointInputs['stopMuralTimer'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.stopMuralTimer(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.stopMuralTimer(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.stopMuralTimer.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/timer/end');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.stopMuralTimer',
			{ operation: 'contents.stopMuralTimer' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/widgets (getMuralWidgets)', async () => {
		const input: MuralEndpointInputs['getMuralWidgets'] = {
			path: { muralId: 'x' },
			query: { type: ['areas', 'arrows'], parentId: 'x', limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralWidgets(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralWidgets(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralWidgets.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets');
		expect(requestUrl.searchParams.size).toBe(4);
		expect(requestUrl.searchParams.getAll('type')).toEqual(['areas,arrows']);
		expect(requestUrl.searchParams.getAll('parentId')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralWidgets',
			{ operation: 'contents.getMuralWidgets' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/timer (updateMuralTimer)', async () => {
		const input: MuralEndpointInputs['updateMuralTimer'] = {
			path: { muralId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateMuralTimer(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateMuralTimer(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				duration: 1,
				initialTimestamp: 1,
				now: 1,
				pausedTimestamp: 1,
				remainingSeconds: 1,
				serverTimestamp: 1,
				soundEnabled: false,
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.updateMuralTimer(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateMuralTimer.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/timer');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateMuralTimer',
			{ operation: 'contents.updateMuralTimer' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/widgets/files (getMuralFileWidgets)', async () => {
		const input: MuralEndpointInputs['getMuralFileWidgets'] = {
			path: { muralId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralFileWidgets(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralFileWidgets(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralFileWidgets.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/files');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralFileWidgets',
			{ operation: 'contents.getMuralFileWidgets' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/widgets/{widgetId} (getMuralWidget)', async () => {
		const input: MuralEndpointInputs['getMuralWidget'] = {
			path: { muralId: 'x', widgetId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralWidget(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'area',
				style: {
					backgroundColor: '#FAFAFAFF',
					borderColor: '#FAFAFAFF',
					borderStyle: 'solid',
					borderWidth: 1,
					titleFontSize: 1,
				},
				layout: 'free',
				showTitle: false,
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralWidget(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralWidget.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.getMuralWidget',
			{ operation: 'contents.getMuralWidget' },
			'completed',
		);
	});

	it('DELETE /murals/{muralId}/widgets/{widgetId} (deleteWidgetById)', async () => {
		const input: MuralEndpointInputs['deleteWidgetById'] = {
			path: { muralId: 'x', widgetId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteWidgetById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteWidgetById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteWidgetById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.deleteWidgetById',
			{ operation: 'contents.deleteWidgetById' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/area (createArea)', async () => {
		const input: MuralEndpointInputs['createArea'] = {
			path: { muralId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createArea(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createArea(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'area',
				style: {
					backgroundColor: '#FAFAFAFF',
					borderColor: '#FAFAFAFF',
					borderStyle: 'solid',
					borderWidth: 1,
					titleFontSize: 1,
				},
				layout: 'free',
				showTitle: false,
				title: 'x',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createArea(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createArea.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/area');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createArea',
			{ operation: 'contents.createArea' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/area/{widgetId} (updateArea)', async () => {
		const input: MuralEndpointInputs['updateArea'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateArea(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateArea(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'area',
				style: {
					backgroundColor: '#FAFAFAFF',
					borderColor: '#FAFAFAFF',
					borderStyle: 'solid',
					borderWidth: 1,
					titleFontSize: 1,
				},
				layout: 'free',
				showTitle: false,
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateArea(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateArea.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/area/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateArea',
			{ operation: 'contents.updateArea' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/arrow (createArrow)', async () => {
		const input: MuralEndpointInputs['createArrow'] = {
			path: { muralId: 'x' },
			body: { height: 1, points: [{}, {}], width: 1, x: 1, y: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createArrow(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createArrow(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'arrow',
				arrowType: 'straight',
				tip: 'no tip',
				stackable: false,
				points: [
					{ x: 1, y: 1 },
					{ x: 1, y: 1 },
				],
				style: {
					strokeColor: '#FAFAFAFF',
					strokeStyle: 'solid',
					strokeWidth: 1,
				},
				startRefId: 'x',
				endRefId: 'x',
				label: {
					format: {
						color: '#FAFAFAFF',
						fontFamily: 'adelle',
						bold: false,
						italic: false,
						textAlign: 'left',
						fontSize: 1,
					},
					labels: [],
				},
				title: 'x',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createArrow(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createArrow.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/arrow');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createArrow',
			{ operation: 'contents.createArrow' },
			'completed',
		);
	});

	it('DELETE /murals/{muralId}/voting-sessions/{votingSessionId} (deleteMuralVotingSessionById)', async () => {
		const input: MuralEndpointInputs['deleteMuralVotingSessionById'] = {
			path: { muralId: 'x', votingSessionId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteMuralVotingSessionById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteMuralVotingSessionById(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteMuralVotingSessionById.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.deleteMuralVotingSessionById',
			{ operation: 'contents.deleteMuralVotingSessionById' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/arrow/{widgetId} (updateArrow)', async () => {
		const input: MuralEndpointInputs['updateArrow'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateArrow(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateArrow(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'arrow',
				arrowType: 'straight',
				tip: 'no tip',
				stackable: false,
				points: [
					{ x: 1, y: 1 },
					{ x: 1, y: 1 },
				],
				style: {
					strokeColor: '#FAFAFAFF',
					strokeStyle: 'solid',
					strokeWidth: 1,
				},
				startRefId: 'x',
				endRefId: 'x',
				label: {
					format: {
						color: '#FAFAFAFF',
						fontFamily: 'adelle',
						bold: false,
						italic: false,
						textAlign: 'left',
						fontSize: 1,
					},
					labels: [],
				},
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateArrow(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateArrow.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/arrow/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateArrow',
			{ operation: 'contents.updateArrow' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/voting-sessions/vote/{widgetId} (voteWidgetMuralVotingSession)', async () => {
		const input: MuralEndpointInputs['voteWidgetMuralVotingSession'] = {
			path: { muralId: 'x', widgetId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.voteWidgetMuralVotingSession(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.voteWidgetMuralVotingSession(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.voteWidgetMuralVotingSession.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/vote/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.voteWidgetMuralVotingSession',
			{ operation: 'contents.voteWidgetMuralVotingSession' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/file (createFile)', async () => {
		const input: MuralEndpointInputs['createFile'] = {
			path: { muralId: 'x' },
			body: { name: 'x', x: 1, y: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createFile(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createFile(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'file',
				expiresInMinutes: 1,
				link: 'https://mural.test/resource',
				url: 'https://mural.test/resource',
				scanning: false,
				previewUrl: 'x',
				title: 'x',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createFile(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createFile.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/file');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createFile',
			{ operation: 'contents.createFile' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/file/{widgetId} (updateFile)', async () => {
		const input: MuralEndpointInputs['updateFile'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateFile(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateFile(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'file',
				expiresInMinutes: 1,
				link: 'https://mural.test/resource',
				url: 'https://mural.test/resource',
				scanning: false,
				previewUrl: 'x',
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateFile(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateFile.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/file/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateFile',
			{ operation: 'contents.updateFile' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/voting-sessions/start (startMuralVotingSession)', async () => {
		const input: MuralEndpointInputs['startMuralVotingSession'] = {
			path: { muralId: 'x' },
			body: { title: 'x', numberOfVotes: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.startMuralVotingSession(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.startMuralVotingSession(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: { id: 'x', title: 'x' } };
		responseStatus = 200;
		const result = await muralEndpointFunctions.startMuralVotingSession(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.startMuralVotingSession.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/start',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.startMuralVotingSession',
			{ operation: 'contents.startMuralVotingSession' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/image (createImage)', async () => {
		const input: MuralEndpointInputs['createImage'] = {
			path: { muralId: 'x' },
			body: { height: 1, name: 'x', width: 1, x: 1, y: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createImage(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createImage(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'image',
				aspectRatio: 1,
				border: false,
				caption: 'x',
				description: 'x',
				expiresInMinutes: 1,
				link: 'https://mural.test/resource',
				mask: { top: 1, left: 1, height: 1, width: 1 },
				naturalHeight: 1,
				naturalWidth: 1,
				showCaption: false,
				thumbnailUrl: 'https://mural.test/resource',
				url: 'https://mural.test/resource',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createImage(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createImage.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/image');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createImage',
			{ operation: 'contents.createImage' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/voting-sessions/end (endMuralVotingSession)', async () => {
		const input: MuralEndpointInputs['endMuralVotingSession'] = {
			path: { muralId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.endMuralVotingSession(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.endMuralVotingSession(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.endMuralVotingSession.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/voting-sessions/end',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.endMuralVotingSession',
			{ operation: 'contents.endMuralVotingSession' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/image/{widgetId} (updateImage)', async () => {
		const input: MuralEndpointInputs['updateImage'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateImage(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateImage(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'image',
				aspectRatio: 1,
				border: false,
				caption: 'x',
				description: 'x',
				expiresInMinutes: 1,
				link: 'https://mural.test/resource',
				mask: { top: 1, left: 1, height: 1, width: 1 },
				naturalHeight: 1,
				naturalWidth: 1,
				showCaption: false,
				thumbnailUrl: 'https://mural.test/resource',
				url: 'https://mural.test/resource',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateImage(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateImage.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/image/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateImage',
			{ operation: 'contents.updateImage' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/shape (createShapeWidget)', async () => {
		const input: MuralEndpointInputs['createShapeWidget'] = {
			path: { muralId: 'x' },
			body: [{ shape: 'circle', x: 1, y: 1 }],
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createShapeWidget(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = input.body.map((item) => ({
				...item,
				webhookUrl: 'https://mural.test/webhook',
			}));
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createShapeWidget(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createShapeWidget(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createShapeWidget.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/shape');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createShapeWidget',
			{ operation: 'contents.createShapeWidget' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/shape/{widgetId} (updateShapeWidget)', async () => {
		const input: MuralEndpointInputs['updateShapeWidget'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateShapeWidget(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateShapeWidget(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				htmlText: 'x',
				type: 'shape',
				shape: 'circle',
				style: {
					backgroundColor: '#FAFAFAFF',
					borderColor: '#FAFAFAFF',
					borderStyle: 'solid',
					borderWidth: 1,
					bold: false,
					italic: false,
					underline: false,
					strike: false,
					font: 'adelle',
					fontColor: '#FAFAFAFF',
					fontSize: 1,
					textAlign: 'left',
				},
				text: 'x',
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateShapeWidget(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateShapeWidget.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/shape/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateShapeWidget',
			{ operation: 'contents.updateShapeWidget' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/sticky-note (createStickyNote)', async () => {
		const input: MuralEndpointInputs['createStickyNote'] = {
			path: { muralId: 'x' },
			body: [{ shape: 'circle', x: 1, y: 1 }],
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createStickyNote(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = input.body.map((item) => ({
				...item,
				webhookUrl: 'https://mural.test/webhook',
			}));
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createStickyNote(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createStickyNote(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createStickyNote.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/widgets/sticky-note',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createStickyNote',
			{ operation: 'contents.createStickyNote' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/sticky-note/{widgetId} (updateStickyNote)', async () => {
		const input: MuralEndpointInputs['updateStickyNote'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateStickyNote(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateStickyNote(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				htmlText: 'x',
				type: 'sticky note',
				shape: 'circle',
				style: {
					backgroundColor: '#FAFAFAFF',
					bold: false,
					border: false,
					italic: false,
					underline: false,
					strike: false,
					font: 'adelle',
					fontSize: 1,
					textAlign: 'left',
				},
				text: 'x',
				hyperlink: 'https://mural.test/resource',
				hyperlinkTitle: 'x',
				minLines: 1,
				tags: [],
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateStickyNote(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateStickyNote.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/widgets/sticky-note/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateStickyNote',
			{ operation: 'contents.updateStickyNote' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/table (createTable)', async () => {
		const input: MuralEndpointInputs['createTable'] = {
			path: { muralId: 'x' },
			body: {
				cells: [{ columnId: 'x', height: 1, rowId: 'x', width: 1, x: 1, y: 1 }],
				columns: [{ columnId: 'x', width: 1 }],
				rows: [{ height: 1, rowId: 'x' }],
				x: 1,
				y: 1,
			},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createTable(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createTable(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createTable(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createTable.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/table');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createTable',
			{ operation: 'contents.createTable' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/title (createTitle)', async () => {
		const input: MuralEndpointInputs['createTitle'] = {
			path: { muralId: 'x' },
			body: [{}],
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createTitle(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = input.body.map((item) => ({
				...item,
				webhookUrl: 'https://mural.test/webhook',
			}));
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createTitle(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createTitle(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createTitle.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/title');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createTitle',
			{ operation: 'contents.createTitle' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/title/{widgetId} (updateTitle)', async () => {
		const input: MuralEndpointInputs['updateTitle'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateTitle(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateTitle(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'text',
				style: {
					backgroundColor: '#FAFAFAFF',
					font: 'adelle',
					fontSize: 1,
					textAlign: 'left',
				},
				text: 'x',
				hyperlink: 'https://mural.test/resource',
				hyperlinkTitle: 'x',
				fixedWidth: false,
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateTitle(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateTitle.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/title/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateTitle',
			{ operation: 'contents.updateTitle' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/textbox (createTextbox)', async () => {
		const input: MuralEndpointInputs['createTextbox'] = {
			path: { muralId: 'x' },
			body: [{}],
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createTextbox(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = input.body.map((item) => ({
				...item,
				webhookUrl: 'https://mural.test/webhook',
			}));
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createTextbox(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createTextbox(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createTextbox.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/textbox');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createTextbox',
			{ operation: 'contents.createTextbox' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/textbox/{widgetId} (updateTextbox)', async () => {
		const input: MuralEndpointInputs['updateTextbox'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateTextbox(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateTextbox(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'text',
				style: {
					backgroundColor: '#FAFAFAFF',
					font: 'adelle',
					fontSize: 1,
					textAlign: 'left',
				},
				text: 'x',
				hyperlink: 'https://mural.test/resource',
				hyperlinkTitle: 'x',
				fixedWidth: false,
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateTextbox(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateTextbox.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/widgets/textbox/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateTextbox',
			{ operation: 'contents.updateTextbox' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/widgets/comment (createComment)', async () => {
		const input: MuralEndpointInputs['createComment'] = {
			path: { muralId: 'x' },
			body: { message: 'x', x: 1, y: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createComment(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createComment(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'comment',
				message: 'x',
				replies: [],
				timestamp: 1,
				referenceWidgetId: 'x',
				resolvedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				resolvedOn: 1,
				title: 'x',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createComment(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createComment.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/widgets/comment');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.createComment',
			{ operation: 'contents.createComment' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/widgets/comment/{widgetId} (updateComment)', async () => {
		const input: MuralEndpointInputs['updateComment'] = {
			path: { muralId: 'x', widgetId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateComment(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateComment(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				height: 1,
				width: 1,
				x: 1,
				y: 1,
				aiAttribution: { aiUsed: true },
				invisible: false,
				contentEditedOn: 1,
				contentEditedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				createdOn: 1,
				createdBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				updatedOn: 1,
				updatedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				rotation: 1,
				stackingOrder: 1,
				hidden: false,
				hideEditor: false,
				hideOwner: false,
				instruction: 'x',
				locked: false,
				lockedByFacilitator: false,
				parentId: 'x',
				presentationIndex: 1,
				viewLink: 'https://mural.test/resource',
				type: 'comment',
				message: 'x',
				replies: [],
				timestamp: 1,
				referenceWidgetId: 'x',
				resolvedBy: {
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
					firstName: 'x',
					lastName: 'x',
				},
				resolvedOn: 1,
				title: 'x',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateComment(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateComment.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/widgets/comment/x',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.contents.updateComment',
			{ operation: 'contents.updateComment' },
			'completed',
		);
	});

	it('GET /murals/{muralId}/users (getMuralUsers)', async () => {
		const input: MuralEndpointInputs['getMuralUsers'] = {
			path: { muralId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getMuralUsers(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getMuralUsers(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getMuralUsers.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/users');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.getMuralUsers',
			{ operation: 'users.getMuralUsers' },
			'completed',
		);
	});

	it('PATCH /murals/{muralId}/users/{userId}/permissions (updateMuralMemberPermissions)', async () => {
		const input: MuralEndpointInputs['updateMuralMemberPermissions'] = {
			path: { muralId: 'x', userId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateMuralMemberPermissions(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateMuralMemberPermissions(
					ctx,
					invalidBodyInput,
				),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.updateMuralMemberPermissions(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateMuralMemberPermissions.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/murals/x/users/x/permissions',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.updateMuralMemberPermissions',
			{ operation: 'users.updateMuralMemberPermissions' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/users/invite (inviteUsersToMural)', async () => {
		const input: MuralEndpointInputs['inviteUsersToMural'] = {
			path: { muralId: 'x' },
			body: { invitations: [{ email: 'reader@example.com' }] },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.inviteUsersToMural(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.inviteUsersToMural(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.inviteUsersToMural(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.inviteUsersToMural.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/users/invite');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.inviteUsersToMural',
			{ operation: 'users.inviteUsersToMural' },
			'completed',
		);
	});

	it('POST /murals/{muralId}/users/remove (removeMuralUsers)', async () => {
		const input: MuralEndpointInputs['removeMuralUsers'] = {
			path: { muralId: 'x' },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.removeMuralUsers(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.removeMuralUsers(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 200;
		const result = await muralEndpointFunctions.removeMuralUsers(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.removeMuralUsers.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/murals/x/users/remove');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.removeMuralUsers',
			{ operation: 'users.removeMuralUsers' },
			'completed',
		);
	});

	it('GET /rooms/{roomId}/users (getRoomMembers)', async () => {
		const input: MuralEndpointInputs['getRoomMembers'] = {
			path: { roomId: 1 },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getRoomMembers(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getRoomMembers(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getRoomMembers.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/users');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.getRoomMembers',
			{ operation: 'users.getRoomMembers' },
			'completed',
		);
	});

	it('PATCH /rooms/{roomId}/users/permissions (updateRoomMemberPermissions)', async () => {
		const input: MuralEndpointInputs['updateRoomMemberPermissions'] = {
			path: { roomId: 1 },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateRoomMemberPermissions(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateRoomMemberPermissions(
					ctx,
					invalidBodyInput,
				),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.updateRoomMemberPermissions(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateRoomMemberPermissions.parse(
				responseFixture,
			),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/rooms/1/users/permissions',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.updateRoomMemberPermissions',
			{ operation: 'users.updateRoomMemberPermissions' },
			'completed',
		);
	});

	it('POST /rooms/{roomId}/users/invite (inviteUsersToRoom)', async () => {
		const input: MuralEndpointInputs['inviteUsersToRoom'] = {
			path: { roomId: 1 },
			body: { invitations: [{}] },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.inviteUsersToRoom(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.inviteUsersToRoom(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.inviteUsersToRoom(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.inviteUsersToRoom.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/users/invite');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.inviteUsersToRoom',
			{ operation: 'users.inviteUsersToRoom' },
			'completed',
		);
	});

	it('POST /rooms/{roomId}/users/remove (removeRoomUsers)', async () => {
		const input: MuralEndpointInputs['removeRoomUsers'] = {
			path: { roomId: 1 },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.removeRoomUsers(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.removeRoomUsers(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 200;
		const result = await muralEndpointFunctions.removeRoomUsers(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.removeRoomUsers.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/users/remove');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.removeRoomUsers',
			{ operation: 'users.removeRoomUsers' },
			'completed',
		);
	});

	it('GET /users/me (getCurrentMember)', async () => {
		const input: MuralEndpointInputs['getCurrentMember'] = {};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getCurrentMember(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				email: 'person@mural.test',
				avatar: 'https://mural.test/resource',
				firstName: 'x',
				lastName: 'x',
				createdOn: 1,
				companyId: 'x',
				companyName: 'x',
				type: 'member',
				lastActiveWorkspace: 'xxxxx',
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getCurrentMember(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getCurrentMember.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/users/me');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.getCurrentMember',
			{ operation: 'users.getCurrentMember' },
			'completed',
		);
	});

	it('POST /workspaces/{workspaceId}/users/invite (inviteUsersToWorkspace)', async () => {
		const input: MuralEndpointInputs['inviteUsersToWorkspace'] = {
			path: { workspaceId: 'x' },
			body: { invitations: [{ email: 'x' }] },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.inviteUsersToWorkspace(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.inviteUsersToWorkspace(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: [] };
		responseStatus = 201;
		const result = await muralEndpointFunctions.inviteUsersToWorkspace(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.inviteUsersToWorkspace.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/workspaces/x/users/invite',
		);
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.users.inviteUsersToWorkspace',
			{ operation: 'users.inviteUsersToWorkspace' },
			'completed',
		);
	});

	it('POST /rooms (createRoom)', async () => {
		const input: MuralEndpointInputs['createRoom'] = {
			body: { name: 'x', type: 'open', workspaceId: 'xxxxx' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createRoom(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createRoom(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 1,
				name: 'x',
				description: 'x',
				favorite: false,
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				updatedOn: 1,
				type: 'open',
				confidential: false,
				workspaceId: 'xxxxx',
				isMember: false,
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createRoom(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createRoom.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.createRoom',
			{ operation: 'rooms.createRoom' },
			'completed',
		);
	});

	it('GET /rooms/{roomId} (getRoomInfoById)', async () => {
		const input: MuralEndpointInputs['getRoomInfoById'] = {
			path: { roomId: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getRoomInfoById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			id: 1,
			name: 'x',
			description: 'x',
			favorite: false,
			createdOn: 1,
			createdBy: {
				firstName: 'x',
				lastName: 'x',
				id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
			},
			updatedBy: {
				firstName: 'x',
				lastName: 'x',
				id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
			},
			updatedOn: 1,
			type: 'open',
			confidential: false,
			workspaceId: 'xxxxx',
			isMember: false,
			sharingSettings: { link: 'https://mural.test/resource' },
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getRoomInfoById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getRoomInfoById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.getRoomInfoById',
			{ operation: 'rooms.getRoomInfoById' },
			'completed',
		);
	});

	it('DELETE /rooms/{roomId} (deleteRoomById)', async () => {
		const input: MuralEndpointInputs['deleteRoomById'] = {
			path: { roomId: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteRoomById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteRoomById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteRoomById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.deleteRoomById',
			{ operation: 'rooms.deleteRoomById' },
			'completed',
		);
	});

	it('PATCH /rooms/{roomId} (updateRoomById)', async () => {
		const input: MuralEndpointInputs['updateRoomById'] = {
			path: { roomId: 1 },
			body: {},
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.updateRoomById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.updateRoomById(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 1,
				name: 'x',
				description: 'x',
				favorite: false,
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				updatedOn: 1,
				type: 'open',
				confidential: false,
				workspaceId: 'xxxxx',
				isMember: false,
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.updateRoomById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.updateRoomById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('PATCH');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.updateRoomById',
			{ operation: 'rooms.updateRoomById' },
			'completed',
		);
	});

	it('POST /rooms/{roomId}/folders (createRoomFolder)', async () => {
		const input: MuralEndpointInputs['createRoomFolder'] = {
			path: { roomId: 1 },
			body: { name: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createRoomFolder(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createRoomFolder(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = { value: { children: [], id: 'x', name: 'x' } };
		responseStatus = 201;
		const result = await muralEndpointFunctions.createRoomFolder(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createRoomFolder.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/folders');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.createRoomFolder',
			{ operation: 'rooms.createRoomFolder' },
			'completed',
		);
	});

	it('GET /rooms/{roomId}/folders (getRoomFolders)', async () => {
		const input: MuralEndpointInputs['getRoomFolders'] = {
			path: { roomId: 1 },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getRoomFolders(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getRoomFolders(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getRoomFolders.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/folders');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.getRoomFolders',
			{ operation: 'rooms.getRoomFolders' },
			'completed',
		);
	});

	it('DELETE /rooms/{roomId}/folders/{folderId} (deleteFolderById)', async () => {
		const input: MuralEndpointInputs['deleteFolderById'] = {
			path: { roomId: 1, folderId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteFolderById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteFolderById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteFolderById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/rooms/1/folders/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.deleteFolderById',
			{ operation: 'rooms.deleteFolderById' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/rooms (getWorkspaceRooms)', async () => {
		const input: MuralEndpointInputs['getWorkspaceRooms'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspaceRooms(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspaceRooms(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspaceRooms.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces/x/rooms');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.getWorkspaceRooms',
			{ operation: 'rooms.getWorkspaceRooms' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/rooms/open (getWorkspaceOpenRooms)', async () => {
		const input: MuralEndpointInputs['getWorkspaceOpenRooms'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspaceOpenRooms(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspaceOpenRooms(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspaceOpenRooms.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces/x/rooms/open');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.rooms.getWorkspaceOpenRooms',
			{ operation: 'rooms.getWorkspaceOpenRooms' },
			'completed',
		);
	});

	it('GET /templates (getDefaultTemplates)', async () => {
		const input: MuralEndpointInputs['getDefaultTemplates'] = {
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getDefaultTemplates(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getDefaultTemplates(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getDefaultTemplates.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/templates');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.getDefaultTemplates',
			{ operation: 'templates.getDefaultTemplates' },
			'completed',
		);
	});

	it('POST /templates (createCustomTemplate)', async () => {
		const input: MuralEndpointInputs['createCustomTemplate'] = {
			body: { title: 'x', muralId: 'xxxxxxx' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createCustomTemplate(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createCustomTemplate(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				id: 'x',
				name: 'x',
				description: 'x',
				createdOn: 1,
				createdBy: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				updatedBy: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				updatedOn: 1,
				type: 'custom',
				workspaceId: 'xxxxx',
				thumbUrl: 'https://mural.test/resource',
				viewLink: 'https://mural.test/resource',
				muralId: 'xxxxxxx',
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createCustomTemplate(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createCustomTemplate.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/templates');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.createCustomTemplate',
			{ operation: 'templates.createCustomTemplate' },
			'completed',
		);
	});

	it('DELETE /templates/{templateId} (deleteTemplateById)', async () => {
		const input: MuralEndpointInputs['deleteTemplateById'] = {
			path: { templateId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.deleteTemplateById(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = null;
		responseStatus = 204;
		const result = await muralEndpointFunctions.deleteTemplateById(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.deleteTemplateById.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/templates/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.deleteTemplateById',
			{ operation: 'templates.deleteTemplateById' },
			'completed',
		);
	});

	it('POST /templates/{templateId}/murals (createMuralFromTemplate)', async () => {
		const input: MuralEndpointInputs['createMuralFromTemplate'] = {
			path: { templateId: 'x' },
			body: { title: 'x', roomId: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.createMuralFromTemplate(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		if (input.body) {
			const invalidBody = Object.assign({}, input.body, {
				webhookUrl: 'https://mural.test/webhook',
			});
			const invalidBodyInput = Object.assign({}, input, { body: invalidBody });
			await expect(
				muralEndpointFunctions.createMuralFromTemplate(ctx, invalidBodyInput),
			).rejects.toThrow();
			expect(calls).toHaveLength(0);
		}
		responseFixture = {
			value: {
				backgroundColor: '#FAFAFAFF',
				height: 3000,
				title: 'x',
				roomId: 1,
				workspaceId: 'xxxxx',
				width: 3000,
				timerSoundTheme: 'airplane',
				visitorAvatarTheme: 'animals',
				id: 'xxxxxxx',
				visitorsSettings: {
					visitors: 'read',
					workspaceMembers: 'read',
					link: 'https://mural.test/resource',
					expiresOn: 1,
				},
				sharingSettings: {
					confidential: false,
					link: 'https://mural.test/resource',
				},
				createdOn: 1,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				folderId: 'x',
				updatedOn: 1,
				updatedBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
				thumbnailUrl: 'https://mural.test/resource',
				embedLink: 'x',
				favorite: false,
				infinite: false,
				state: 'x',
				status: 'active',
				viewOnly: false,
			},
		};
		responseStatus = 201;
		const result = await muralEndpointFunctions.createMuralFromTemplate(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.createMuralFromTemplate.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/templates/x/murals');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBe(JSON.stringify(input.body));
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.createMuralFromTemplate',
			{ operation: 'templates.createMuralFromTemplate' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/templates (getTemplatesByWorkspace)', async () => {
		const input: MuralEndpointInputs['getTemplatesByWorkspace'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x', withoutDefault: false },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getTemplatesByWorkspace(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getTemplatesByWorkspace(
			ctx,
			input,
		);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getTemplatesByWorkspace.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces/x/templates');
		expect(requestUrl.searchParams.size).toBe(3);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('withoutDefault')).toEqual(['false']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.getTemplatesByWorkspace',
			{ operation: 'templates.getTemplatesByWorkspace' },
			'completed',
		);
	});

	it('GET /workspaces/{workspaceId}/templates/recent (getRecentTemplates)', async () => {
		const input: MuralEndpointInputs['getRecentTemplates'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x', withoutDefault: false },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getRecentTemplates(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getRecentTemplates(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getRecentTemplates.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe(
			'/api/public/v1/workspaces/x/templates/recent',
		);
		expect(requestUrl.searchParams.size).toBe(3);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('withoutDefault')).toEqual(['false']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.templates.getRecentTemplates',
			{ operation: 'templates.getRecentTemplates' },
			'completed',
		);
	});

	it('GET /workspaces (getWorkspaces)', async () => {
		const input: MuralEndpointInputs['getWorkspaces'] = {
			query: { limit: 1, next: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspaces(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspaces(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspaces.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces');
		expect(requestUrl.searchParams.size).toBe(2);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.workspaces.getWorkspaces',
			{ operation: 'workspaces.getWorkspaces' },
			'completed',
		);
		jest.mocked(logEventFromContext).mockClear();
		responseFixture = { value: 'invalid' };
		await expect(
			muralEndpointFunctions.getWorkspaces(ctx, input),
		).rejects.toThrow();
		expect(logEventFromContext).not.toHaveBeenCalled();
	});

	it('GET /workspaces/{workspaceId} (getWorkspace)', async () => {
		const input: MuralEndpointInputs['getWorkspace'] = {
			path: { workspaceId: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.getWorkspace(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = {
			value: {
				id: 'xxxxx',
				name: 'x',
				description: 'x',
				sharingSettings: { link: 'https://mural.test/resource' },
				locked: false,
				suspended: false,
				companyId: 'x',
				createdOn: 1,
				trialEnds: '2026-01-01',
				trialExtended: false,
				createdBy: {
					firstName: 'x',
					lastName: 'x',
					id: 'xxxxxxxxxxxxxxxxxxxxxxxxx',
				},
			},
		};
		responseStatus = 200;
		const result = await muralEndpointFunctions.getWorkspace(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.getWorkspace.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/workspaces/x');
		expect(requestUrl.searchParams.size).toBe(0);

		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.workspaces.getWorkspace',
			{ operation: 'workspaces.getWorkspace' },
			'completed',
		);
	});

	it('GET /search/{workspaceId}/murals (searchMurals)', async () => {
		const input: MuralEndpointInputs['searchMurals'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x', q: 'x', roomId: 1 },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.searchMurals(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.searchMurals(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.searchMurals.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/search/x/murals');
		expect(requestUrl.searchParams.size).toBe(4);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('q')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('roomId')).toEqual(['1']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.search.searchMurals',
			{ operation: 'search.searchMurals' },
			'completed',
		);
	});

	it('GET /search/{workspaceId}/rooms (searchRooms)', async () => {
		const input: MuralEndpointInputs['searchRooms'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x', q: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.searchRooms(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.searchRooms(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.searchRooms.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/search/x/rooms');
		expect(requestUrl.searchParams.size).toBe(3);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('q')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.search.searchRooms',
			{ operation: 'search.searchRooms' },
			'completed',
		);
	});

	it('GET /search/{workspaceId}/templates (searchTemplates)', async () => {
		const input: MuralEndpointInputs['searchTemplates'] = {
			path: { workspaceId: 'x' },
			query: { limit: 1, next: 'x', q: 'x' },
		};
		const invalidTopLevel = Object.assign({}, input, {
			callbackUrl: 'https://mural.test/callback',
		});
		await expect(
			muralEndpointFunctions.searchTemplates(ctx, invalidTopLevel),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);

		responseFixture = { value: [], next: 'x' };
		responseStatus = 200;
		const result = await muralEndpointFunctions.searchTemplates(ctx, input);
		expect(result).toEqual(
			MuralEndpointOutputSchemas.searchTemplates.parse(responseFixture),
		);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('GET');
		const requestUrl = new URL(calls[0]?.url ?? 'https://app.mural.co');
		expect(requestUrl.pathname).toBe('/api/public/v1/search/x/templates');
		expect(requestUrl.searchParams.size).toBe(3);
		expect(requestUrl.searchParams.getAll('limit')).toEqual(['1']);
		expect(requestUrl.searchParams.getAll('next')).toEqual(['x']);
		expect(requestUrl.searchParams.getAll('q')).toEqual(['x']);
		expect(calls[0]?.body).toBeUndefined();
		expect(calls[0]?.headers.get('authorization')).toBe(
			'Bearer mural-test-token',
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'mural.search.searchTemplates',
			{ operation: 'search.searchTemplates' },
			'completed',
		);
	});
});

it('keeps invite details out of event logs', async () => {
	responseFixture = { value: [] };
	responseStatus = 201;
	const input: MuralEndpointInputs['inviteUsersToMural'] = {
		path: { muralId: 'x' },
		body: { invitations: [{}] },
	};
	await muralEndpointFunctions.inviteUsersToMural(ctx, input);
	const loggedCalls = JSON.stringify(
		jest.mocked(logEventFromContext).mock.calls,
	);
	expect(loggedCalls).not.toContain('person@mural.test');
	expect(loggedCalls).not.toContain('webhookUrl');
});
