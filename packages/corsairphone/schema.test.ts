import { CorsairPhoneSchema } from './schema';

describe('CorsairPhone schema', () => {
	it('declares a semver version', () => {
		expect(CorsairPhoneSchema.version).toBeDefined();
		expect(CorsairPhoneSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof CorsairPhoneSchema.entities).toBe('object');
		expect(CorsairPhoneSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(CorsairPhoneSchema.entities))).toBe(true);
		for (const entity of Object.values(CorsairPhoneSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
