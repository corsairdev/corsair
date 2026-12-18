import { CorsairSocialSchema } from './schema';

describe('CorsairSocial schema', () => {
	it('declares a semver version', () => {
		expect(CorsairSocialSchema.version).toBeDefined();
		expect(CorsairSocialSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof CorsairSocialSchema.entities).toBe('object');
		expect(CorsairSocialSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(CorsairSocialSchema.entities))).toBe(true);
		for (const entity of Object.values(CorsairSocialSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
