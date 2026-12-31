import assert from 'node:assert/strict';
import test from 'node:test';

import { operationText } from './labels';

const search =
	"Lists the user's recorded activities and workouts (runs, rides, hikes, swims), newest first. Filter by `startDate`. Each summary carries distance, duration and pace.";

test('the list keeps the whole description, a summary only its first line', () => {
	assert.deepEqual(operationText('activities.search', search), {
		label: 'Search activities',
		line: "Lists the user's recorded activities and workouts (runs, rides, hikes, swims), newest first.",
		text: search,
	});
});

test('an opening title becomes the name and is not repeated', () => {
	const { label, text } = operationText(
		'refunds.create',
		'Creates a refund. You can refund a part. The fee stays.',
	);
	assert.equal(label, 'Create a refund');
	assert.equal(text, 'You can refund a part. The fee stays.');
});

test('markup of the vendor does not reach the page', () => {
	const { text } = operationText(
		'jobs.list',
		'Returns every job of the company that the caller may see.<br/> ### Notes **Paged** by <a href="/x">cursor</a>, see `limit<id>`.',
	);
	assert.equal(
		text,
		'Returns every job of the company that the caller may see. Notes Paged by cursor, see `limit<id>`.',
	);
});

test('a table stays in the documentation', () => {
	const { text } = operationText(
		'balance.get',
		'Retrieves the credits for email and for text messages that the account still has. #### Output | Name | Type | |---|---| | data | string |',
	);
	assert.equal(
		text,
		'Retrieves the credits for email and for text messages that the account still has.',
	);
});

test('a manual ends after a whole sentence', () => {
	const { text } = operationText(
		'jobs.run',
		'This sentence has exactly nine words in it. '.repeat(40),
	);
	assert.ok(text.length <= 1000 && text.length > 900);
	assert.ok(text.endsWith('in it.'));
});

test('an abbreviation does not end a sentence', () => {
	const { line, text } = operationText(
		'integrations.getConnection',
		'Returns the status of one connection of the company (e.g. Salesforce or Slack). '.repeat(
			20,
		),
	);
	assert.ok(line.endsWith('Slack).'));
	assert.ok(text.endsWith('Slack).'));
});
