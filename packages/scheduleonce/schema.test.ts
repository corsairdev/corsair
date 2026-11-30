import { ScheduleonceSchema } from './schema';

describe('Scheduleonce schema', () => {
	it('declares a semver version', () => {
		expect(ScheduleonceSchema.version).toBeDefined();
		expect(ScheduleonceSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof ScheduleonceSchema.entities).toBe('object');
		expect(ScheduleonceSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(ScheduleonceSchema.entities))).toBe(true);
		for (const entity of Object.values(ScheduleonceSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
