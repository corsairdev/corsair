import { MnemoverseSchema } from './schema';

describe('Mnemoverse schema', () => {
	it('declares a semver version', () => {
		expect(MnemoverseSchema.version).toBeDefined();
		expect(MnemoverseSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an empty entities map: the plugin stores nothing locally', () => {
		expect(typeof MnemoverseSchema.entities).toBe('object');
		expect(MnemoverseSchema.entities).not.toBeNull();
		expect(Object.keys(MnemoverseSchema.entities)).toEqual([]);
	});
});
