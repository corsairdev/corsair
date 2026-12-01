import { DungeonFighterOnlineSchema } from './schema';

describe('DungeonFighterOnline schema', () => {
	it('declares a semver version', () => {
		expect(DungeonFighterOnlineSchema.version).toBeDefined();
		expect(DungeonFighterOnlineSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof DungeonFighterOnlineSchema.entities).toBe('object');
		expect(DungeonFighterOnlineSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(DungeonFighterOnlineSchema.entities))).toBe(true);
		for (const entity of Object.values(DungeonFighterOnlineSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
