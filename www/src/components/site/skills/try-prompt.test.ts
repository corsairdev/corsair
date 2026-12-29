import assert from 'node:assert/strict';
import test from 'node:test';
import { guides } from '../use-cases/department-guides';
import { promptText } from './try-prompt';

test('a prompt asks only for the apps that are on', () => {
	for (const { apps, example } of Object.values(guides)) {
		const all = promptText(
			example,
			apps,
			apps.map(() => true),
		);
		for (const app of apps) {
			assert.ok(all.includes(app.name), all);
			const without = promptText(
				example,
				apps,
				apps.map((one) => one !== app),
			);
			assert.ok(!without.includes(app.name), without);
		}
	}
});
