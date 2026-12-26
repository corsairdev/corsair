import assert from 'node:assert/strict';
import test from 'node:test';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { modeNote, modes, operationOutcome } from './access-modes';

test('YouTube changes require approval even in Open and never override a block', () => {
	const row = (risk: IntegrationRiskLevel) =>
		modes.map(({ actions }) => operationOutcome('youtube', risk, actions));
	assert.deepEqual(row('read'), ['Runs', 'Runs', 'Runs', 'Runs']);
	assert.deepEqual(row('write'), [
		'Blocked',
		'Ask first',
		'Ask first',
		'Ask first',
	]);
	assert.deepEqual(row('destructive'), [
		'Blocked',
		'Ask first',
		'Blocked',
		'Ask first',
	]);
	assert.equal(operationOutcome('slack', 'write', modes[1].actions), 'Runs');
	const [read, cautious, strict, open] = modes;
	assert.equal(modeNote('youtube', open), modeNote('youtube', cautious));
	assert.match(modeNote('youtube', open), /needs your approval/);
	assert.equal(modeNote('youtube', read), read.note);
	assert.equal(modeNote('youtube', strict), strict.note);
	assert.equal(modeNote('slack', open), open.note);
});
