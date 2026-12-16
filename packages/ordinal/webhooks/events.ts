import { z } from 'zod';
import { event } from './verify';

const campaign = {
	approvalApproved: event(
		'campaign.approval.approved',
		'approval',
		z.looseObject({
			id: z.string().nullish(),
			isBlocking: z.boolean().nullish(),
			message: z.string().nullish(),
			dueDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			status: z.string().nullish(),
			approvedAt: z.string().nullish(),
			approvedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			requestedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	approvalRequested: event(
		'campaign.approval.requested',
		'approval',
		z.looseObject({
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdApprovals: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						requestedBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			existingApprovals: z.array(z.unknown()).nullish(),
		}),
	),
};
const post = {
	approvalApproved: event(
		'post.approval.approved',
		'approval',
		z.looseObject({
			id: z.string().nullish(),
			isBlocking: z.boolean().nullish(),
			message: z.string().nullish(),
			dueDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			status: z.string().nullish(),
			approvedAt: z.string().nullish(),
			approvedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			requestedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	approvalRequested: event(
		'post.approval.requested',
		'approval',
		z.looseObject({
			post: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdApprovals: z
				.array(
					z.looseObject({
						createdAt: z.string().nullish(),
						dueDate: z.string().nullish(),
						id: z.string().nullish(),
						isBlocking: z.boolean().nullish(),
						message: z.string().nullish(),
						requestedBy: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						user: z
							.looseObject({
								firstName: z.unknown().nullish(),
								id: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			existingApprovals: z.array(z.unknown()).nullish(),
		}),
	),
	archived: event(
		'post.archived',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			archivedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			archivedAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					tweets: z
						.array(
							z.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	commentCreated: event(
		'post.comment.created',
		'comment',
		z.looseObject({
			id: z.string().nullish(),
			message: z.string().nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
		}),
	),
	contentEdited: event(
		'post.content.edited',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			editedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			editedAt: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					tweets: z
						.array(
							z.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	created: event(
		'post.created',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
			instagram: z.unknown().nullish(),
			tikTok: z.unknown().nullish(),
			youTubeShorts: z.unknown().nullish(),
		}),
	),
	inlineCommentCreated: event(
		'post.inline_comment.created',
		'comment',
		z.looseObject({
			thread: z
				.looseObject({
					id: z.string().nullish(),
					channel: z.string().nullish(),
					highlightedText: z.string().nullish(),
					resolved: z.boolean().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.unknown().nullish(),
				})
				.nullish(),
			id: z.string().nullish(),
			message: z.string().nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
		}),
	),
	permanentlyDeleted: event(
		'post.permanently_deleted',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			deletedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			deletedAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
		}),
	),
	publishFailed: event(
		'post.publish_failed',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channel: z.string().nullish(),
			error: z.string().nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			profile: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					detail: z.string().nullish(),
				})
				.nullish(),
			scheduledPublishAt: z.string().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			createdBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			failedAt: z.string().nullish(),
		}),
	),
	published: event(
		'post.published',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channel: z.string().nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
			postUrl: z.string().nullish(),
			profile: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					detail: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			publishedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			publishedAt: z.string().nullish(),
		}),
	),
	rescheduled: event(
		'post.rescheduled',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			previousPublishAt: z.string().nullish(),
			newPublishAt: z.string().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			rescheduledBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			rescheduledAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
		}),
	),
	scheduled: event(
		'post.scheduled',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			publishAt: z.string().nullish(),
			postedImmediately: z.boolean().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			scheduledBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			scheduledAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					tweets: z
						.array(
							z.looseObject({
								assets: z.unknown().nullish(),
								copy: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	unscheduled: event(
		'post.unscheduled',
		'post',
		z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			campaign: z.unknown().nullish(),
			url: z.string().nullish(),
			labels: z
				.array(
					z.looseObject({
						backgroundColor: z.string().nullish(),
						color: z.string().nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			unscheduledBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			unscheduledAt: z.string().nullish(),
			linkedIn: z
				.looseObject({
					profile: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.nullish(),
					copy: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								duration: z.unknown().nullish(),
								height: z.unknown().nullish(),
								id: z.unknown().nullish(),
								mimetype: z.unknown().nullish(),
								name: z.unknown().nullish(),
								size: z.unknown().nullish(),
								url: z.unknown().nullish(),
								width: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			x: z.unknown().nullish(),
		}),
	),
};
const invite = {
	accepted: event(
		'invite.accepted',
		'invite',
		z.looseObject({
			id: z.string().nullish(),
			createdAt: z.string().nullish(),
			acceptedAt: z.string().nullish(),
			invitedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			acceptedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	created: event(
		'invite.created',
		'invite',
		z.looseObject({
			id: z.string().nullish(),
			createdAt: z.string().nullish(),
			invitedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			sentEmail: z.boolean().nullish(),
		}),
	),
};
const linkedin = {
	monitoringCommentCreated: event(
		'linkedin.monitoring.comment.created',
		'comment',
		z.looseObject({
			id: z.string().nullish(),
			urn: z.string().nullish(),
			commentary: z.string().nullish(),
			imageUrl: z.unknown().nullish(),
			commentUrl: z.string().nullish(),
			publishedAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			parentCommentId: z.unknown().nullish(),
			isCompanyAuthor: z.boolean().nullish(),
			author: z
				.looseObject({
					urn: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					commentary: z.string().nullish(),
					url: z.string().nullish(),
					postUrl: z.string().nullish(),
					publishedAt: z.string().nullish(),
				})
				.nullish(),
			companyPage: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
				})
				.nullish(),
			profile: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	monitoringCommentDeleted: event(
		'linkedin.monitoring.comment.deleted',
		'comment',
		z.looseObject({
			id: z.string().nullish(),
			urn: z.string().nullish(),
			commentary: z.string().nullish(),
			imageUrl: z.unknown().nullish(),
			commentUrl: z.string().nullish(),
			publishedAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			parentCommentId: z.unknown().nullish(),
			isCompanyAuthor: z.boolean().nullish(),
			author: z
				.looseObject({
					urn: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					commentary: z.string().nullish(),
					url: z.string().nullish(),
					postUrl: z.string().nullish(),
					publishedAt: z.string().nullish(),
				})
				.nullish(),
			companyPage: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
				})
				.nullish(),
			profile: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	monitoringCommentEdited: event(
		'linkedin.monitoring.comment.edited',
		'comment',
		z.looseObject({
			id: z.string().nullish(),
			urn: z.string().nullish(),
			commentary: z.string().nullish(),
			imageUrl: z.unknown().nullish(),
			commentUrl: z.string().nullish(),
			publishedAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			parentCommentId: z.unknown().nullish(),
			isCompanyAuthor: z.boolean().nullish(),
			author: z
				.looseObject({
					urn: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			post: z
				.looseObject({
					id: z.string().nullish(),
					commentary: z.string().nullish(),
					url: z.string().nullish(),
					postUrl: z.string().nullish(),
					publishedAt: z.string().nullish(),
				})
				.nullish(),
			companyPage: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
				})
				.nullish(),
			profile: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	monitoringMentionCreated: event(
		'linkedin.monitoring.mention.created',
		'mention',
		z.looseObject({
			id: z.string().nullish(),
			activityUrn: z.string().nullish(),
			commentary: z.string().nullish(),
			postUrl: z.string().nullish(),
			publishedAt: z.string().nullish(),
			lastModifiedAt: z.string().nullish(),
			isCompanyAuthor: z.boolean().nullish(),
			author: z
				.looseObject({
					urn: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			companyPage: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					profileImageUrl: z.string().nullish(),
				})
				.nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
};
const socialProfile = {
	connected: event(
		'social_profile.connected',
		'profile',
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			detail: z.string().nullish(),
			channel: z.string().nullish(),
			profileImageUrl: z.string().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			connectedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			connectedAt: z.string().nullish(),
		}),
	),
	disconnected: event(
		'social_profile.disconnected',
		'profile',
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			detail: z.string().nullish(),
			channel: z.string().nullish(),
			profileImageUrl: z.unknown().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			disconnectedBy: z
				.looseObject({
					id: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
				})
				.nullish(),
			disconnectedAt: z.string().nullish(),
			unscheduledPosts: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	reconnectNeeded: event(
		'social_profile.reconnect_needed',
		'profile',
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			detail: z.string().nullish(),
			channel: z.string().nullish(),
			profileImageUrl: z.string().nullish(),
			workspace: z
				.looseObject({
					id: z.string().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			detectedAt: z.string().nullish(),
		}),
	),
};

export const webhooks = {
	campaign: {
		approvalApproved: campaign.approvalApproved.webhook,
		approvalRequested: campaign.approvalRequested.webhook,
	},
	post: {
		approvalApproved: post.approvalApproved.webhook,
		approvalRequested: post.approvalRequested.webhook,
		archived: post.archived.webhook,
		commentCreated: post.commentCreated.webhook,
		contentEdited: post.contentEdited.webhook,
		created: post.created.webhook,
		inlineCommentCreated: post.inlineCommentCreated.webhook,
		permanentlyDeleted: post.permanentlyDeleted.webhook,
		publishFailed: post.publishFailed.webhook,
		published: post.published.webhook,
		rescheduled: post.rescheduled.webhook,
		scheduled: post.scheduled.webhook,
		unscheduled: post.unscheduled.webhook,
	},
	invite: {
		accepted: invite.accepted.webhook,
		created: invite.created.webhook,
	},
	linkedin: {
		monitoringCommentCreated: linkedin.monitoringCommentCreated.webhook,
		monitoringCommentDeleted: linkedin.monitoringCommentDeleted.webhook,
		monitoringCommentEdited: linkedin.monitoringCommentEdited.webhook,
		monitoringMentionCreated: linkedin.monitoringMentionCreated.webhook,
	},
	socialProfile: {
		connected: socialProfile.connected.webhook,
		disconnected: socialProfile.disconnected.webhook,
		reconnectNeeded: socialProfile.reconnectNeeded.webhook,
	},
} as const;

export const webhookSchemas = {
	'campaign.approvalApproved': { response: campaign.approvalApproved.schema },
	'campaign.approvalRequested': { response: campaign.approvalRequested.schema },
	'post.approvalApproved': { response: post.approvalApproved.schema },
	'post.approvalRequested': { response: post.approvalRequested.schema },
	'invite.accepted': { response: invite.accepted.schema },
	'invite.created': { response: invite.created.schema },
	'linkedin.monitoringCommentCreated': {
		response: linkedin.monitoringCommentCreated.schema,
	},
	'linkedin.monitoringCommentDeleted': {
		response: linkedin.monitoringCommentDeleted.schema,
	},
	'linkedin.monitoringCommentEdited': {
		response: linkedin.monitoringCommentEdited.schema,
	},
	'linkedin.monitoringMentionCreated': {
		response: linkedin.monitoringMentionCreated.schema,
	},
	'post.archived': { response: post.archived.schema },
	'post.commentCreated': { response: post.commentCreated.schema },
	'post.contentEdited': { response: post.contentEdited.schema },
	'post.created': { response: post.created.schema },
	'post.inlineCommentCreated': { response: post.inlineCommentCreated.schema },
	'post.permanentlyDeleted': { response: post.permanentlyDeleted.schema },
	'post.publishFailed': { response: post.publishFailed.schema },
	'post.published': { response: post.published.schema },
	'post.rescheduled': { response: post.rescheduled.schema },
	'post.scheduled': { response: post.scheduled.schema },
	'post.unscheduled': { response: post.unscheduled.schema },
	'socialProfile.connected': { response: socialProfile.connected.schema },
	'socialProfile.disconnected': { response: socialProfile.disconnected.schema },
	'socialProfile.reconnectNeeded': {
		response: socialProfile.reconnectNeeded.schema,
	},
} as const;
