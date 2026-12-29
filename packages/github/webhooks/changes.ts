import type { EntityChange } from 'corsair/core';
import {
	commentRecordFromWebhook,
	issueRecordFromWebhook,
	pullRequestRecordFromWebhook,
} from '../persistence';
import type { Comment, Issue, PullRequest } from './types';

// Deletes stay soft: the row is kept with deletedAt set.
const deletedAt = (action: string) =>
	action === 'deleted' ? { deletedAt: new Date() } : undefined;

export function toIssueChanges(event: {
	action: string;
	issue: Issue;
}): EntityChange[] {
	return [
		{
			type: 'issues',
			id: event.issue.id.toString(),
			data: issueRecordFromWebhook(event.issue, deletedAt(event.action)),
			newerBy: 'updatedAt',
		},
	];
}

export function toCommentChanges(event: {
	action: string;
	comment: Comment;
}): EntityChange[] {
	return [
		{
			type: 'comments',
			id: event.comment.id.toString(),
			data: commentRecordFromWebhook(event.comment, deletedAt(event.action)),
			newerBy: 'updatedAt',
		},
	];
}

export function toPullRequestChanges(event: {
	pull_request: PullRequest;
}): EntityChange[] {
	return [
		{
			type: 'pullRequests',
			id: event.pull_request.id.toString(),
			data: pullRequestRecordFromWebhook(event.pull_request),
			newerBy: 'updatedAt',
		},
	];
}
