import { ScheduleonceSchema } from './schema';

describe('Scheduleonce schema', () => {
	it('declares a semver version', () => {
		expect(ScheduleonceSchema.version).toBeDefined();
		expect(ScheduleonceSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an empty entities map', () => {
		expect(Array.isArray(ScheduleonceSchema.entities)).toBe(false);
		expect(ScheduleonceSchema.entities).toEqual({});
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
