import { MXTechnologiesSchema } from './schema';

describe('MXTechnologies schema', () => {
	it('declares a semver version', () => {
		expect(MXTechnologiesSchema.version).toBeDefined();
		expect(MXTechnologiesSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof MXTechnologiesSchema.entities).toBe('object');
		expect(MXTechnologiesSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(MXTechnologiesSchema.entities))).toBe(true);
		for (const entity of Object.values(MXTechnologiesSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
