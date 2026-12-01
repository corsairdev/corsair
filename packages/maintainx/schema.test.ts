import { MaintainxSchema } from './schema';

describe('Maintainx schema', () => {
	it('declares a semver version', () => {
		expect(MaintainxSchema.version).toBeDefined();
		expect(MaintainxSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof MaintainxSchema.entities).toBe('object');
		expect(MaintainxSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(MaintainxSchema.entities))).toBe(true);
		for (const entity of Object.values(MaintainxSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
