import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { twitterapiio } from './index';

/**
 * TwitterAPI.io shut down on 19 December 2026. Each operation maps to the
 * plugin and operation that does the same job, or to null when none does.
 */
const REPLACEMENTS: Record<string, [plugin: string, op: string] | null> = {
	'tweets.getByIds': ['twittrapi', 'tweets.getById'],
	'tweets.search': ['twittrapi', 'tweets.search'],
	'tweets.advancedSearch': ['twittrapi', 'tweets.search'],
	'tweets.getUserTimeline': ['twittrapi', 'users.getTweets'],
	'tweets.getUserLastTweets': ['twittrapi', 'users.getTweets'],
	'tweets.getUserMentions': ['twittrapi', 'tweets.search'],
	'tweets.getQuotations': ['twittrapi', 'tweets.getQuotes'],
	'tweets.getRetweeters': ['twittrapi', 'tweets.getRetweeters'],
	'tweets.getThreadContext': ['twittrapi', 'tweets.getReplies'],
	'replies.get': ['twittrapi', 'tweets.getReplies'],
	'replies.getV2': ['twittrapi', 'tweets.getReplies'],
	'users.getByUsername': ['twittrapi', 'users.getByUsername'],
	'users.batchGetByIds': ['twittrapi', 'users.batchGetByIds'],
	'users.getFollowers': ['twittrapi', 'users.getFollowers'],
	'users.getVerifiedFollowers': ['twittrapi', 'users.getVerifiedFollowers'],
	'users.getFollowings': ['twittrapi', 'users.getFollowings'],
	'users.checkFollowRelationship': ['twittrapi', 'users.getFriendship'],
	'lists.getTweets': ['twittrapi', 'lists.getTweets'],
	'lists.getMembers': ['twittrapi', 'lists.getMembers'],
	'lists.getFollowers': ['twittrapi', 'lists.getFollowers'],
	'communities.getById': ['twittrapi', 'communities.getById'],
	'communities.getTweets': ['twittrapi', 'communities.getTweets'],
	'communities.getMembers': ['twittrapi', 'communities.getMembers'],
	'communities.getModerators': ['twittrapi', 'communities.getModerators'],
	'trends.get': ['twittrapi', 'trends.getByLocation'],
	'stream.addUser': ['twittrapi', 'monitors.addAccounts'],
	'stream.removeUser': ['twittrapi', 'monitors.removeAccount'],
	'stream.listUsers': ['twittrapi', 'monitors.listAccounts'],
	'users.search': ['twitter', 'users.search'],
	'users.getMe': ['twitter', 'users.me'],
	'users.follow': ['twitter', 'users.following.follow'],
	'users.unfollow': ['twitter', 'users.following.unfollow'],
	'tweets.create': ['twitter', 'posts.create'],
	'tweets.delete': ['twitter', 'posts.delete'],
	'tweets.like': ['twitter', 'users.likes.like'],
	'tweets.unlike': ['twitter', 'users.likes.unlike'],
	'tweets.retweet': ['twitter', 'users.reposts.create'],
	'api.webhooks.addRule': ['twitter', 'posts.streamRules.update'],
	'api.webhooks.updateRule': ['twitter', 'posts.streamRules.update'],
	'api.webhooks.deleteRule': ['twitter', 'posts.streamRules.update'],
	'api.webhooks.getRules': ['twitter', 'posts.streamRules.list'],
	'users.login': null,
	'communities.searchTweets': null,
	'communities.create': null,
	'communities.delete': null,
	'communities.join': null,
	'communities.leave': null,
};

const read = (...path: string[]) =>
	readFileSync(join(__dirname, ...path), 'utf8');

describe('deprecation', () => {
	it('says what replaces every operation', () => {
		expect(Object.keys(twitterapiio().endpointMeta ?? {}).sort()).toEqual(
			Object.keys(REPLACEMENTS).sort(),
		);
	});

	it('names only operations the replacements have', () => {
		const source = {
			twittrapi: read('..', 'twittrapi', 'index.ts'),
			twitter: read('..', 'twitter', 'endpoints', 'operation-types.ts'),
		} as Record<string, string>;
		const missing = Object.values(REPLACEMENTS).filter(
			(to) => to && !source[to[0]]?.includes(`'${to[1]}'`),
		);
		expect(missing).toEqual([]);
	});

	it('has the same replacement for every operation in the docs table', () => {
		const names: Record<string, string> = {
			twittrapi: 'TwittrAPI',
			twitter: 'X (Twitter)',
		};
		const rows = read('plugin-docs.yaml')
			.split('\n')
			.filter((line) => line.startsWith('  | `'))
			.map((line) =>
				line
					.split('|')
					.slice(1, 4)
					.map((cell) => cell.trim()),
			);
		const expected = Object.entries(REPLACEMENTS).map(([op, to]) => [
			`\`${op}\``,
			to ? names[to[0]] : 'None',
			to ? `\`${to[1]}\`` : '',
		]);
		expect(rows.sort()).toEqual(expected.sort());
	});

	it('keeps the plugin id existing connections use', () => {
		expect(twitterapiio().id).toBe('twitterapiio');
	});

	it('marks the package and docs deprecated', () => {
		const pkg = JSON.parse(read('package.json')) as { description: string };
		expect(pkg.description).toMatch(/^Deprecated: use @corsair-dev\/twittrapi/);
		const docs = read('plugin-docs.yaml');
		expect(docs).toMatch(/^deprecated: true$/m);
		expect(docs).toMatch(/^replacedBy: twittrapi$/m);
		expect(docs).toMatch(/^shutDownOn: '2026-12-19'$/m);
	});
});
