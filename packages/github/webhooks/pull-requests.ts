import { saveChanges } from 'corsair/core';
import type { GithubWebhooks } from '../index';
import { toPullRequestChanges } from './changes';
import { createGithubEventMatch, verifyGithubWebhookSignature } from './types';

export const pullRequestOpened: GithubWebhooks['pullRequestOpened'] = {
	match: createGithubEventMatch('pull_request', 'opened'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;
		if (event.action !== 'opened') return { success: false, data: undefined };

		console.log('GitHub Pull Request Opened:', {
			number: event.number,
			title: event.pull_request.title,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestClosed: GithubWebhooks['pullRequestClosed'] = {
	match: createGithubEventMatch('pull_request', 'closed'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;
		if (event.action !== 'closed') return { success: false, data: undefined };

		console.log('GitHub Pull Request Closed:', {
			number: event.number,
			merged: event.pull_request.merged,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestSynchronize: GithubWebhooks['pullRequestSynchronize'] =
	{
		match: createGithubEventMatch('pull_request', 'synchronize'),

		handler: async (ctx, request) => {
			const verification = verifyGithubWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error || 'Signature verification failed',
				};
			}

			const event = request.payload;
			if (event.action !== 'synchronize')
				return { success: false, data: undefined };

			console.log('GitHub Pull Request Synchronized:', {
				number: event.number,
				before: event.before,
				after: event.after,
				repository: event.repository.full_name,
			});

			const saved = await saveChanges(ctx, toPullRequestChanges(event));
			if ('error' in saved) return saved;

			return {
				success: true,
				corsairEntityId: saved.corsairEntityId,
				data: event,
			};
		},
	};

export const pullRequestReopened: GithubWebhooks['pullRequestReopened'] = {
	match: createGithubEventMatch('pull_request', 'reopened'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'reopened') return { success: false, data: undefined };

		console.log('GitHub Pull Request Reopened:', {
			number: event.number,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestLabeled: GithubWebhooks['pullRequestLabeled'] = {
	match: createGithubEventMatch('pull_request', 'labeled'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'labeled') return { success: false, data: undefined };

		console.log('GitHub Pull Request Labeled:', {
			number: event.number,
			label: event.label?.name,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestUnlabeled: GithubWebhooks['pullRequestUnlabeled'] = {
	match: createGithubEventMatch('pull_request', 'unlabeled'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'unlabeled')
			return { success: false, data: undefined };

		console.log('GitHub Pull Request Unlabeled:', {
			number: event.number,
			label: event.label?.name,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestReviewRequested: GithubWebhooks['pullRequestReviewRequested'] =
	{
		match: createGithubEventMatch('pull_request', 'review_requested'),

		handler: async (ctx, request) => {
			const verification = verifyGithubWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error || 'Signature verification failed',
				};
			}
			const event = request.payload;
			if (event.action !== 'review_requested')
				return { success: false, data: undefined };

			console.log('GitHub Pull Request Review Requested:', {
				number: event.number,
				reviewer: event.requested_reviewer?.login,
				repository: event.repository.full_name,
			});

			const saved = await saveChanges(ctx, toPullRequestChanges(event));
			if ('error' in saved) return saved;

			return {
				success: true,
				corsairEntityId: saved.corsairEntityId,
				data: event,
			};
		},
	};

export const pullRequestReadyForReview: GithubWebhooks['pullRequestReadyForReview'] =
	{
		match: createGithubEventMatch('pull_request', 'ready_for_review'),

		handler: async (ctx, request) => {
			const verification = verifyGithubWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error || 'Signature verification failed',
				};
			}
			const event = request.payload;
			if (event.action !== 'ready_for_review')
				return { success: false, data: undefined };

			console.log('GitHub Pull Request Ready for Review:', {
				number: event.number,
				repository: event.repository.full_name,
			});

			const saved = await saveChanges(ctx, toPullRequestChanges(event));
			if ('error' in saved) return saved;

			return {
				success: true,
				corsairEntityId: saved.corsairEntityId,
				data: event,
			};
		},
	};

export const pullRequestConvertedToDraft: GithubWebhooks['pullRequestConvertedToDraft'] =
	{
		match: createGithubEventMatch('pull_request', 'converted_to_draft'),

		handler: async (ctx, request) => {
			const verification = verifyGithubWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error || 'Signature verification failed',
				};
			}
			const event = request.payload;
			if (event.action !== 'converted_to_draft')
				return { success: false, data: undefined };

			console.log('GitHub Pull Request Converted to Draft:', {
				number: event.number,
				repository: event.repository.full_name,
			});

			const saved = await saveChanges(ctx, toPullRequestChanges(event));
			if ('error' in saved) return saved;

			return {
				success: true,
				corsairEntityId: saved.corsairEntityId,
				data: event,
			};
		},
	};

export const pullRequestEdited: GithubWebhooks['pullRequestEdited'] = {
	match: createGithubEventMatch('pull_request', 'edited'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'edited') return { success: false, data: undefined };

		console.log('GitHub Pull Request Edited:', {
			number: event.number,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestAssigned: GithubWebhooks['pullRequestAssigned'] = {
	match: createGithubEventMatch('pull_request', 'assigned'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'assigned') return { success: false, data: undefined };

		console.log('GitHub Pull Request Assigned:', {
			number: event.number,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const pullRequestUnassigned: GithubWebhooks['pullRequestUnassigned'] = {
	match: createGithubEventMatch('pull_request', 'unassigned'),

	handler: async (ctx, request) => {
		const verification = verifyGithubWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}
		const event = request.payload;
		if (event.action !== 'unassigned')
			return { success: false, data: undefined };

		console.log('GitHub Pull Request Unassigned:', {
			number: event.number,
			repository: event.repository.full_name,
		});

		const saved = await saveChanges(ctx, toPullRequestChanges(event));
		if ('error' in saved) return saved;

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};
