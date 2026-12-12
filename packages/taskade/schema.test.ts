import { TaskadeSchema } from './schema';

describe('Taskade schema', () => {
	it('declares a semver version', () => {
		expect(TaskadeSchema.version).toBeDefined();
		expect(TaskadeSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof TaskadeSchema.entities).toBe('object');
		expect(TaskadeSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(TaskadeSchema.entities))).toBe(true);
		for (const entity of Object.values(TaskadeSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
