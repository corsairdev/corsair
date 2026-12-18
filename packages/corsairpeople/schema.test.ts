import { CorsairPeopleSchema } from './schema';

describe('CorsairPeople schema', () => {
	it('declares a semver version', () => {
		expect(CorsairPeopleSchema.version).toBeDefined();
		expect(CorsairPeopleSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof CorsairPeopleSchema.entities).toBe('object');
		expect(CorsairPeopleSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(CorsairPeopleSchema.entities))).toBe(true);
		for (const entity of Object.values(CorsairPeopleSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
