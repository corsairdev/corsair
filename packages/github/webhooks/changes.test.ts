import {
	toCommentChanges,
	toIssueChanges,
	toPullRequestChanges,
} from './changes';
import { commentPayload, issuePayload, pullRequestPayload } from './fixtures';

describe('toIssueChanges', () => {
	it('maps an issue to one issues change keyed by the issue id', () => {
		const changes = toIssueChanges({
			action: 'opened',
			issue: issuePayload(),
		} as never);
		expect(changes).toEqual([
			{
				type: 'issues',
				id: '700',
				newerBy: 'updatedAt',
				data: expect.objectContaining({
					id: 700,
					number: 7,
					title: 'Crash on start',
					state: 'open',
					updatedAt: new Date('2026-12-01T10:00:00Z'),
				}),
			},
		]);
		expect(
			(changes[0]?.data as object) &&
				'deletedAt' in (changes[0]?.data as object),
		).toBe(false);
	});

	it('keeps a deleted issue as data with deletedAt set', () => {
		const [change] = toIssueChanges({
			action: 'deleted',
			issue: issuePayload(),
		} as never);
		expect(change?.deleted).toBeUndefined();
		expect(change?.data).toMatchObject({
			id: 700,
			deletedAt: expect.any(Date),
		});
	});
});

describe('toCommentChanges', () => {
	it('maps a created comment', () => {
		expect(
			toCommentChanges({
				action: 'created',
				comment: commentPayload(),
			} as never),
		).toEqual([
			{
				type: 'comments',
				id: '900',
				newerBy: 'updatedAt',
				data: expect.objectContaining({
					id: 900,
					body: 'Looking',
					updatedAt: new Date('2026-12-01T11:00:00Z'),
				}),
			},
		]);
	});

	it('keeps a deleted comment as data with deletedAt set', () => {
		const [change] = toCommentChanges({
			action: 'deleted',
			comment: commentPayload(),
		} as never);
		expect(change?.data).toMatchObject({
			id: 900,
			deletedAt: expect.any(Date),
		});
	});
});

describe('toPullRequestChanges', () => {
	it('maps a pull request keyed by its id', () => {
		expect(
			toPullRequestChanges({
				action: 'edited',
				number: 8,
				pull_request: pullRequestPayload({ title: 'Fix the crash' }),
			} as never),
		).toEqual([
			{
				type: 'pullRequests',
				id: '800',
				newerBy: 'updatedAt',
				data: expect.objectContaining({
					id: 800,
					title: 'Fix the crash',
					updatedAt: new Date('2026-12-01T12:00:00Z'),
				}),
			},
		]);
	});
});
