import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairQuestions } from './pair-questions';

const side = (name: string, events: number) => ({
	name,
	triggers: [
		{
			resource: 'messages',
			resourceLabel: 'Messages',
			actions: Array.from({ length: events }, (_, i) => ({
				id: `messages.${i}`,
				label: 'Event',
			})),
		},
	],
});

test('the questions people search for come first, word for word', () => {
	const all = pairQuestions(side('Slack', 2), side('Linear', 1), [
		'File issues',
	]);
	assert.deepEqual(
		all.slice(0, 3).map(([question]) => question),
		[
			'Can Slack connect with Linear?',
			'What can I automate between Slack and Linear?',
			'Does Corsair support real-time triggers?',
		],
	);
	assert.match(all[1][1], /^Some examples: File issues\. /);
	assert.match(all[2][1], /Slack has 2 events and Linear has 1 event/);
});

test('two apps without events promise none', () => {
	const [, , [, answer]] = pairQuestions(side('A', 0), side('B', 0), []);
	assert.match(answer, /send none to Corsair today/);
});
