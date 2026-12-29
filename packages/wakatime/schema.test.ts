import { WakaTimeEndpointOutputSchemas } from './endpoints/types';
import { WakaTimeSchema } from './schema';

describe('WakaTime schema', () => {
	it('declares a semver version', () => {
		expect(WakaTimeSchema.version).toBeDefined();
		expect(WakaTimeSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof WakaTimeSchema.entities).toBe('object');
		expect(WakaTimeSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(WakaTimeSchema.entities))).toBe(true);
		for (const entity of Object.values(WakaTimeSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});

	it('validates the current user response shape', () => {
		expect(
			WakaTimeEndpointOutputSchemas.getCurrentUser.parse({
				data: { id: 'user-1', email: 'user@example.com' },
			}),
		).toEqual({ data: { id: 'user-1', email: 'user@example.com' } });

		// A new account has no username yet: WakaTime sends null.
		const fresh = {
			data: {
				id: 'user-2',
				username: null,
				display_name: null,
				email: 'new@example.com',
			},
		};
		expect(WakaTimeEndpointOutputSchemas.getCurrentUser.parse(fresh)).toEqual(
			fresh,
		);

		expect(() =>
			WakaTimeEndpointOutputSchemas.getCurrentUser.parse({
				data: { id: 42 },
			}),
		).toThrow();
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
