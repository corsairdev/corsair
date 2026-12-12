import { z } from 'zod';
export const output0 = z.looseObject({
	data: z
		.looseObject({
			roles: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						description: z.string().nullish(),
						example: z.string().nullish(),
						duration: z.number().nullish(),
						loop: z.boolean().nullish(),
						capability: z.string().nullish(),
					}),
				)
				.nullish(),
			looks: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						preview: z
							.looseObject({
								video: z.unknown().nullish(),
								poster: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			tiers: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						creditsPerSecond: z.number().nullish(),
					}),
				)
				.nullish(),
			durations: z
				.looseObject({
					min: z.number().nullish(),
					max: z.number().nullish(),
					presets: z.array(z.number()).nullish(),
				})
				.nullish(),
			rates: z
				.looseObject({
					image: z.number().nullish(),
					text: z.number().nullish(),
					videoPerSecond: z
						.looseObject({
							hd: z.number().nullish(),
							fhd: z.number().nullish(),
							'2k': z.number().nullish(),
						})
						.nullish(),
					minBilledSeconds: z.number().nullish(),
				})
				.nullish(),
			topup: z
				.looseObject({
					credits: z.number().nullish(),
					amountUsd: z.number().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output1 = z.looseObject({
	data: z
		.looseObject({
			capability: z.string().nullish(),
			credits: z.number().nullish(),
			seconds: z.number().nullish(),
			tier: z.string().nullish(),
		})
		.nullish(),
});
export const output2 = z.looseObject({
	id: z.number().nullish(),
	status: z.string().nullish(),
	finished: z.boolean().nullish(),
	created_at: z.string().nullish(),
	self: z.string().nullish(),
});
export const output3 = z.looseObject({
	comment: z
		.looseObject({
			id: z.number().nullish(),
			templateId: z.number().nullish(),
			parentId: z.unknown().nullish(),
			author: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					role: z.string().nullish(),
				})
				.nullish(),
			body: z.string().nullish(),
			anchor: z.unknown().nullish(),
			item: z.unknown().nullish(),
			resolvedAt: z.unknown().nullish(),
			editedAt: z.unknown().nullish(),
			deletedAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output4 = z.looseObject({
	comments: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				templateId: z.number().nullish(),
				parentId: z.unknown().nullish(),
				author: z
					.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
					})
					.nullish(),
				body: z.string().nullish(),
				anchor: z.unknown().nullish(),
				item: z
					.looseObject({
						id: z.number().nullish(),
						stageId: z.number().nullish(),
					})
					.nullish(),
				resolvedAt: z.unknown().nullish(),
				editedAt: z.unknown().nullish(),
				deletedAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.unknown().nullish(),
});
export const output5 = z.looseObject({
	deleted: z.boolean().nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output6 = z.looseObject({
	comment: z
		.looseObject({
			id: z.number().nullish(),
			templateId: z.number().nullish(),
			parentId: z.unknown().nullish(),
			author: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					role: z.string().nullish(),
				})
				.nullish(),
			body: z.string().nullish(),
			anchor: z.unknown().nullish(),
			item: z.unknown().nullish(),
			resolvedAt: z.unknown().nullish(),
			editedAt: z.string().nullish(),
			deletedAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output7 = z.looseObject({
	comment: z
		.looseObject({
			id: z.number().nullish(),
			templateId: z.number().nullish(),
			parentId: z.unknown().nullish(),
			author: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					role: z.string().nullish(),
				})
				.nullish(),
			body: z.string().nullish(),
			anchor: z.unknown().nullish(),
			item: z.unknown().nullish(),
			resolvedAt: z.string().nullish(),
			editedAt: z.string().nullish(),
			deletedAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output8 = z.looseObject({
	item: z
		.looseObject({
			id: z.number().nullish(),
			flow: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					color: z.unknown().nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					currentVersion: z.string().nullish(),
					folderId: z.unknown().nullish(),
					tags: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			revision: z.number().nullish(),
			approvals: z.unknown().nullish(),
			changesRequested: z.unknown().nullish(),
			commentCount: z.number().nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			heldBack: z.unknown().nullish(),
			dueAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	decision: z
		.looseObject({
			id: z.number().nullish(),
			itemId: z.number().nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			decision: z.string().nullish(),
			outputs: z.unknown().nullish(),
			conditions: z
				.looseObject({
					fields: z
						.looseObject({
							headline: z
								.looseObject({ maxLength: z.unknown().nullish() })
								.nullish(),
						})
						.nullish(),
					v: z.number().nullish(),
				})
				.nullish(),
			actor: z
				.looseObject({
					id: z.string().nullish(),
					name: z.unknown().nullish(),
					role: z.unknown().nullish(),
				})
				.nullish(),
			via: z.string().nullish(),
			client: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			supersededAt: z.unknown().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output9 = z.looseObject({
	items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				flow: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						category: z.string().nullish(),
						color: z.unknown().nullish(),
					})
					.nullish(),
				template: z
					.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						currentVersion: z.string().nullish(),
						folderId: z.unknown().nullish(),
						tags: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				reviewRound: z.number().nullish(),
				revision: z.number().nullish(),
				approvals: z.unknown().nullish(),
				changesRequested: z.unknown().nullish(),
				commentCount: z.number().nullish(),
				canRender: z
					.looseObject({
						image: z.boolean().nullish(),
						pdf: z.boolean().nullish(),
						video: z.boolean().nullish(),
					})
					.nullish(),
				heldBack: z.unknown().nullish(),
				dueAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	failed: z.array(z.unknown()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output10 = z.looseObject({
	item: z
		.looseObject({
			id: z.number().nullish(),
			flow: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					color: z.unknown().nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					currentVersion: z.string().nullish(),
					folderId: z.unknown().nullish(),
					tags: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			revision: z.number().nullish(),
			approvals: z.unknown().nullish(),
			changesRequested: z
				.looseObject({
					by: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								role: z.unknown().nullish(),
							}),
						)
						.nullish(),
					stage: z
						.looseObject({
							id: z.number().nullish(),
							slug: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			commentCount: z.number().nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			heldBack: z.unknown().nullish(),
			dueAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	decision: z
		.looseObject({
			id: z.number().nullish(),
			itemId: z.number().nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			decision: z.string().nullish(),
			outputs: z.unknown().nullish(),
			conditions: z.unknown().nullish(),
			actor: z
				.looseObject({
					id: z.string().nullish(),
					name: z.unknown().nullish(),
					role: z.unknown().nullish(),
				})
				.nullish(),
			via: z.string().nullish(),
			client: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			supersededAt: z.unknown().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output11 = z.looseObject({
	item: z
		.looseObject({
			id: z.number().nullish(),
			flow: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					color: z.unknown().nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					currentVersion: z.string().nullish(),
					folderId: z.unknown().nullish(),
					tags: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			revision: z.number().nullish(),
			approvals: z
				.looseObject({
					mode: z.string().nullish(),
					required: z.number().nullish(),
					approvedBy: z.array(z.unknown()).nullish(),
					changesRequestedBy: z.array(z.unknown()).nullish(),
					submitter: z.looseObject({ id: z.string().nullish() }).nullish(),
				})
				.nullish(),
			changesRequested: z.unknown().nullish(),
			commentCount: z.number().nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			heldBack: z.unknown().nullish(),
			dueAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output12 = z.looseObject({
	events: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				kind: z.string().nullish(),
				label: z.string().nullish(),
				actor: z
					.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
					})
					.nullish(),
				via: z.string().nullish(),
				source: z.string().nullish(),
				client: z.unknown().nullish(),
				subject: z
					.looseObject({ type: z.string().nullish(), id: z.number().nullish() })
					.nullish(),
				flowId: z.unknown().nullish(),
				itemId: z.unknown().nullish(),
				payload: z
					.looseObject({
						template: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullish(),
						commentId: z.number().nullish(),
						parentId: z.unknown().nullish(),
						excerpt: z.string().nullish(),
						mentioned: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.string().nullish(),
});
export const output13 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.unknown().nullish(),
			presetVersion: z.unknown().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output14 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.unknown().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.unknown().nullish(),
			presetVersion: z.unknown().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			stages: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						color: z.unknown().nullish(),
						category: z.string().nullish(),
						rules: z
							.looseObject({
								editable: z.unknown().nullish(),
								render: z.unknown().nullish(),
								enter: z.unknown().nullish(),
								approval: z.unknown().nullish(),
								next: z.unknown().nullish(),
								onEdit: z.unknown().nullish(),
								dueHours: z.unknown().nullish(),
							})
							.nullish(),
						sortKey: z.string().nullish(),
						archivedAt: z.unknown().nullish(),
						itemCount: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output15 = z.looseObject({
	flows: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				slug: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				color: z.unknown().nullish(),
				blocksRenders: z.boolean().nullish(),
				settings: z
					.looseObject({
						entry: z
							.looseObject({
								mode: z.unknown().nullish(),
								stage: z.unknown().nullish(),
								filters: z.unknown().nullish(),
								includeEmbedTemplates: z.unknown().nullish(),
							})
							.nullish(),
						onEdit: z.string().nullish(),
					})
					.nullish(),
				presetSlug: z.string().nullish(),
				presetVersion: z.number().nullish(),
				sortKey: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				archivedAt: z.unknown().nullish(),
				overPlanLimit: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
export const output16 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.string().nullish(),
			presetVersion: z.number().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			stages: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						color: z.unknown().nullish(),
						category: z.string().nullish(),
						rules: z
							.looseObject({
								editable: z.unknown().nullish(),
								render: z.unknown().nullish(),
								enter: z.unknown().nullish(),
								approval: z.unknown().nullish(),
								next: z.unknown().nullish(),
								onEdit: z.unknown().nullish(),
								dueHours: z.unknown().nullish(),
							})
							.nullish(),
						sortKey: z.string().nullish(),
						archivedAt: z.unknown().nullish(),
						itemCount: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	unmatchedGrantees: z.array(z.string()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output17 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.string().nullish(),
			presetVersion: z.number().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			stages: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						color: z.unknown().nullish(),
						category: z.string().nullish(),
						rules: z
							.looseObject({
								editable: z.unknown().nullish(),
								render: z.unknown().nullish(),
								enter: z.unknown().nullish(),
								approval: z.unknown().nullish(),
								next: z.unknown().nullish(),
								onEdit: z.unknown().nullish(),
								dueHours: z.unknown().nullish(),
							})
							.nullish(),
						sortKey: z.string().nullish(),
						archivedAt: z.unknown().nullish(),
						itemCount: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output18 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.string().nullish(),
			presetVersion: z.number().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			stages: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						color: z.unknown().nullish(),
						category: z.string().nullish(),
						rules: z
							.looseObject({
								editable: z.unknown().nullish(),
								render: z.unknown().nullish(),
								enter: z.unknown().nullish(),
								approval: z.unknown().nullish(),
								next: z.unknown().nullish(),
								onEdit: z.unknown().nullish(),
								dueHours: z.unknown().nullish(),
							})
							.nullish(),
						sortKey: z.string().nullish(),
						archivedAt: z.unknown().nullish(),
						itemCount: z.number().nullish(),
					}),
				)
				.nullish(),
			viewer: z
				.looseObject({
					capabilities: z.array(z.string()).nullish(),
					stages: z
						.looseObject({
							'1': z.array(z.unknown()).nullish(),
							'2': z.array(z.unknown()).nullish(),
							'3': z.array(z.unknown()).nullish(),
							'4': z.array(z.unknown()).nullish(),
							'5': z.array(z.unknown()).nullish(),
						})
						.nullish(),
					canArchive: z.boolean().nullish(),
				})
				.nullish(),
			overPlanLimit: z.boolean().nullish(),
		})
		.nullish(),
});
export const output19 = z.looseObject({
	flow: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.unknown().nullish(),
			blocksRenders: z.boolean().nullish(),
			settings: z
				.looseObject({
					entry: z
						.looseObject({
							mode: z.string().nullish(),
							stage: z.unknown().nullish(),
							filters: z
								.looseObject({
									folderIds: z.unknown().nullish(),
									tags: z.unknown().nullish(),
								})
								.nullish(),
							includeEmbedTemplates: z.boolean().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
				})
				.nullish(),
			presetSlug: z.unknown().nullish(),
			presetVersion: z.unknown().nullish(),
			sortKey: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output20 = z.looseObject({
	group: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			archivedAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output21 = z.looseObject({
	group: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			members: z.array(z.unknown()).nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output22 = z.looseObject({
	groups: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				slug: z.string().nullish(),
				name: z.string().nullish(),
				archivedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
export const output23 = z.looseObject({
	group: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output24 = z.looseObject({
	group: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output25 = z.looseObject({
	group: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output26 = z.looseObject({
	items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				flow: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						category: z.string().nullish(),
						color: z.unknown().nullish(),
					})
					.nullish(),
				template: z
					.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						currentVersion: z.string().nullish(),
						folderId: z.unknown().nullish(),
						tags: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				reviewRound: z.number().nullish(),
				revision: z.number().nullish(),
				approvals: z
					.looseObject({
						mode: z.string().nullish(),
						required: z.number().nullish(),
						approvedBy: z.array(z.unknown()).nullish(),
						changesRequestedBy: z.array(z.unknown()).nullish(),
						submitter: z.looseObject({ id: z.unknown().nullish() }).nullish(),
					})
					.nullish(),
				changesRequested: z.unknown().nullish(),
				commentCount: z.number().nullish(),
				canRender: z
					.looseObject({
						image: z.boolean().nullish(),
						pdf: z.boolean().nullish(),
						video: z.boolean().nullish(),
					})
					.nullish(),
				heldBack: z.unknown().nullish(),
				dueAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.unknown().nullish(),
});
export const output27 = z.looseObject({
	item: z
		.looseObject({
			id: z.number().nullish(),
			flow: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					color: z.unknown().nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					currentVersion: z.string().nullish(),
					folderId: z.unknown().nullish(),
					tags: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			revision: z.number().nullish(),
			approvals: z.unknown().nullish(),
			changesRequested: z.unknown().nullish(),
			commentCount: z.number().nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			heldBack: z.unknown().nullish(),
			dueAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output28 = z.looseObject({
	items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				flow: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						category: z.string().nullish(),
						color: z.unknown().nullish(),
					})
					.nullish(),
				template: z
					.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						currentVersion: z.string().nullish(),
						folderId: z.unknown().nullish(),
						tags: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				reviewRound: z.number().nullish(),
				revision: z.number().nullish(),
				approvals: z.unknown().nullish(),
				changesRequested: z.unknown().nullish(),
				commentCount: z.number().nullish(),
				canRender: z
					.looseObject({
						image: z.boolean().nullish(),
						pdf: z.boolean().nullish(),
						video: z.boolean().nullish(),
					})
					.nullish(),
				heldBack: z.unknown().nullish(),
				dueAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.string().nullish(),
});
export const output29 = z.looseObject({
	items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				flow: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						category: z.string().nullish(),
						color: z.unknown().nullish(),
					})
					.nullish(),
				template: z
					.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						currentVersion: z.string().nullish(),
						folderId: z.unknown().nullish(),
						tags: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				reviewRound: z.number().nullish(),
				revision: z.number().nullish(),
				approvals: z.unknown().nullish(),
				changesRequested: z.unknown().nullish(),
				commentCount: z.number().nullish(),
				canRender: z
					.looseObject({
						image: z.boolean().nullish(),
						pdf: z.boolean().nullish(),
						video: z.boolean().nullish(),
					})
					.nullish(),
				heldBack: z.unknown().nullish(),
				dueAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	skipped: z.array(z.unknown()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output30 = z.looseObject({
	items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				flow: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
						category: z.string().nullish(),
						color: z.unknown().nullish(),
					})
					.nullish(),
				template: z
					.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						currentVersion: z.string().nullish(),
						folderId: z.unknown().nullish(),
						tags: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				reviewRound: z.number().nullish(),
				revision: z.number().nullish(),
				approvals: z
					.looseObject({
						mode: z.string().nullish(),
						required: z.number().nullish(),
						approvedBy: z.array(z.unknown()).nullish(),
						changesRequestedBy: z.array(z.unknown()).nullish(),
						submitter: z.looseObject({ id: z.unknown().nullish() }).nullish(),
					})
					.nullish(),
				changesRequested: z.unknown().nullish(),
				commentCount: z.number().nullish(),
				canRender: z
					.looseObject({
						image: z.boolean().nullish(),
						pdf: z.boolean().nullish(),
						video: z.boolean().nullish(),
					})
					.nullish(),
				heldBack: z.unknown().nullish(),
				dueAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	failed: z.array(z.unknown()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output31 = z.looseObject({
	removed: z.boolean().nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output32 = z.looseObject({
	item: z
		.looseObject({
			id: z.number().nullish(),
			flow: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			stage: z
				.looseObject({
					id: z.number().nullish(),
					slug: z.string().nullish(),
					name: z.string().nullish(),
					category: z.string().nullish(),
					color: z.unknown().nullish(),
				})
				.nullish(),
			template: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					currentVersion: z.string().nullish(),
					folderId: z.unknown().nullish(),
					tags: z.array(z.unknown()).nullish(),
				})
				.nullish(),
			reviewRound: z.number().nullish(),
			revision: z.number().nullish(),
			approvals: z.unknown().nullish(),
			changesRequested: z.unknown().nullish(),
			commentCount: z.number().nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			heldBack: z.unknown().nullish(),
			editSession: z
				.looseObject({
					mode: z.string().nullish(),
					startedAt: z.string().nullish(),
					by: z
						.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							role: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			dueAt: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output33 = z.looseObject({
	updated: z.number().nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output34 = z.looseObject({
	notifications: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				event: z
					.looseObject({
						id: z.number().nullish(),
						kind: z.string().nullish(),
						label: z.string().nullish(),
						actor: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								role: z.unknown().nullish(),
							})
							.nullish(),
						via: z.string().nullish(),
						source: z.string().nullish(),
						client: z.unknown().nullish(),
						subject: z
							.looseObject({
								type: z.unknown().nullish(),
								id: z.unknown().nullish(),
							})
							.nullish(),
						flowId: z.number().nullish(),
						itemId: z.number().nullish(),
						payload: z
							.looseObject({
								template: z.unknown().nullish(),
								commentId: z.unknown().nullish(),
								parentId: z.unknown().nullish(),
								excerpt: z.unknown().nullish(),
								mentioned: z.unknown().nullish(),
								flow: z.unknown().nullish(),
								from: z.unknown().nullish(),
								to: z.unknown().nullish(),
								reason: z.unknown().nullish(),
								revision: z.unknown().nullish(),
								round: z.unknown().nullish(),
								bulkId: z.unknown().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullish(),
					})
					.nullish(),
				readAt: z.unknown().nullish(),
				archivedAt: z.unknown().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
	unreadCount: z.number().nullish(),
	nextCursor: z.string().nullish(),
});
export const output35 = z.looseObject({
	people: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				role: z.string().nullish(),
				avatarUrl: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
export const output36 = z.looseObject({
	grants: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				grantee: z
					.looseObject({
						type: z.string().nullish(),
						id: z.unknown().nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				permission: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
	stagesWithoutApprover: z.array(z.unknown()).nullish(),
});
export const output37 = z.looseObject({
	grants: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				stage: z
					.looseObject({
						id: z.number().nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				grantee: z
					.looseObject({
						type: z.string().nullish(),
						id: z.unknown().nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				permission: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
	stagesWithoutApprover: z.array(z.unknown()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output38 = z.looseObject({
	preferences: z.array(z.unknown()).nullish(),
	timezone: z.unknown().nullish(),
});
export const output39 = z.looseObject({
	preferences: z
		.array(
			z.looseObject({
				workspaceId: z.unknown().nullish(),
				eventKind: z.string().nullish(),
				channel: z.string().nullish(),
				mode: z.string().nullish(),
			}),
		)
		.nullish(),
	timezone: z.string().nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output40 = z.looseObject({
	presets: z
		.array(
			z.looseObject({
				slug: z.string().nullish(),
				version: z.number().nullish(),
				label: z.string().nullish(),
				summary: z.string().nullish(),
				stages: z
					.array(
						z.looseObject({
							slug: z.unknown().nullish(),
							name: z.unknown().nullish(),
							category: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export const output41 = z.looseObject({
	stage: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			color: z.unknown().nullish(),
			category: z.string().nullish(),
			rules: z
				.looseObject({
					editable: z.boolean().nullish(),
					render: z
						.looseObject({
							image: z.boolean().nullish(),
							pdf: z.boolean().nullish(),
							video: z.boolean().nullish(),
						})
						.nullish(),
					enter: z
						.looseObject({
							from: z.string().nullish(),
							requireComment: z.boolean().nullish(),
							requires: z.string().nullish(),
						})
						.nullish(),
					approval: z
						.looseObject({
							mode: z.string().nullish(),
							count: z.number().nullish(),
							allowSelf: z.boolean().nullish(),
							perOutput: z.boolean().nullish(),
							allowConditions: z.boolean().nullish(),
						})
						.nullish(),
					next: z
						.looseObject({
							onApproved: z.unknown().nullish(),
							onChangesRequested: z.unknown().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
					dueHours: z.unknown().nullish(),
				})
				.nullish(),
			sortKey: z.string().nullish(),
			archivedAt: z.string().nullish(),
		})
		.nullish(),
	movedItems: z.number().nullish(),
	rerouted: z.array(z.unknown()).nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output42 = z.looseObject({
	stage: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			color: z.unknown().nullish(),
			category: z.string().nullish(),
			rules: z
				.looseObject({
					editable: z.boolean().nullish(),
					render: z
						.looseObject({
							image: z.boolean().nullish(),
							pdf: z.boolean().nullish(),
							video: z.boolean().nullish(),
						})
						.nullish(),
					enter: z
						.looseObject({
							from: z.string().nullish(),
							requireComment: z.boolean().nullish(),
							requires: z.string().nullish(),
						})
						.nullish(),
					approval: z
						.looseObject({
							mode: z.string().nullish(),
							count: z.number().nullish(),
							allowSelf: z.boolean().nullish(),
							perOutput: z.boolean().nullish(),
							allowConditions: z.boolean().nullish(),
						})
						.nullish(),
					next: z
						.looseObject({
							onApproved: z.unknown().nullish(),
							onChangesRequested: z.unknown().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
					dueHours: z.unknown().nullish(),
				})
				.nullish(),
			sortKey: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
			itemCount: z.number().nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				path: z.string().nullish(),
				code: z.string().nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output43 = z.looseObject({
	stages: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				slug: z.string().nullish(),
				name: z.string().nullish(),
				color: z.unknown().nullish(),
				category: z.string().nullish(),
				rules: z
					.looseObject({
						editable: z.boolean().nullish(),
						render: z
							.looseObject({
								image: z.unknown().nullish(),
								pdf: z.unknown().nullish(),
								video: z.unknown().nullish(),
							})
							.nullish(),
						enter: z
							.looseObject({
								from: z.unknown().nullish(),
								requireComment: z.unknown().nullish(),
								requires: z.unknown().nullish(),
							})
							.nullish(),
						approval: z
							.looseObject({
								mode: z.unknown().nullish(),
								count: z.unknown().nullish(),
								allowSelf: z.unknown().nullish(),
								perOutput: z.unknown().nullish(),
								allowConditions: z.unknown().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								onApproved: z.unknown().nullish(),
								onChangesRequested: z.unknown().nullish(),
							})
							.nullish(),
						onEdit: z.string().nullish(),
						dueHours: z.unknown().nullish(),
					})
					.nullish(),
				sortKey: z.string().nullish(),
				archivedAt: z.unknown().nullish(),
				itemCount: z.number().nullish(),
			}),
		)
		.nullish(),
});
export const output44 = z.looseObject({
	stages: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				slug: z.string().nullish(),
				name: z.string().nullish(),
				color: z.unknown().nullish(),
				category: z.string().nullish(),
				rules: z
					.looseObject({
						editable: z.boolean().nullish(),
						render: z
							.looseObject({
								image: z.unknown().nullish(),
								pdf: z.unknown().nullish(),
								video: z.unknown().nullish(),
							})
							.nullish(),
						enter: z
							.looseObject({
								from: z.unknown().nullish(),
								requireComment: z.unknown().nullish(),
								requires: z.unknown().nullish(),
							})
							.nullish(),
						approval: z
							.looseObject({
								mode: z.unknown().nullish(),
								count: z.unknown().nullish(),
								allowSelf: z.unknown().nullish(),
								perOutput: z.unknown().nullish(),
								allowConditions: z.unknown().nullish(),
							})
							.nullish(),
						next: z
							.looseObject({
								onApproved: z.unknown().nullish(),
								onChangesRequested: z.unknown().nullish(),
							})
							.nullish(),
						onEdit: z.string().nullish(),
						dueHours: z.unknown().nullish(),
					})
					.nullish(),
				sortKey: z.string().nullish(),
				archivedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				path: z.string().nullish(),
				code: z.string().nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output45 = z.looseObject({
	stage: z
		.looseObject({
			id: z.number().nullish(),
			slug: z.string().nullish(),
			name: z.string().nullish(),
			color: z.unknown().nullish(),
			category: z.string().nullish(),
			rules: z
				.looseObject({
					editable: z.boolean().nullish(),
					render: z
						.looseObject({
							image: z.boolean().nullish(),
							pdf: z.boolean().nullish(),
							video: z.boolean().nullish(),
						})
						.nullish(),
					enter: z
						.looseObject({
							from: z.string().nullish(),
							requireComment: z.boolean().nullish(),
							requires: z.string().nullish(),
						})
						.nullish(),
					approval: z
						.looseObject({
							mode: z.string().nullish(),
							count: z.number().nullish(),
							allowSelf: z.boolean().nullish(),
							perOutput: z.boolean().nullish(),
							allowConditions: z.boolean().nullish(),
						})
						.nullish(),
					next: z
						.looseObject({
							onApproved: z.unknown().nullish(),
							onChangesRequested: z.unknown().nullish(),
						})
						.nullish(),
					onEdit: z.string().nullish(),
					dueHours: z.unknown().nullish(),
				})
				.nullish(),
			sortKey: z.string().nullish(),
			archivedAt: z.unknown().nullish(),
		})
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				path: z.string().nullish(),
				code: z.string().nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output46 = z.looseObject({
	status: z
		.looseObject({
			templateId: z.number().nullish(),
			currentVersion: z.string().nullish(),
			flows: z
				.array(
					z.looseObject({
						flow: z
							.looseObject({
								id: z.unknown().nullish(),
								slug: z.unknown().nullish(),
								name: z.unknown().nullish(),
								blocksRenders: z.unknown().nullish(),
							})
							.nullish(),
						stage: z
							.looseObject({
								id: z.unknown().nullish(),
								slug: z.unknown().nullish(),
								name: z.unknown().nullish(),
								category: z.unknown().nullish(),
								color: z.unknown().nullish(),
							})
							.nullish(),
						item: z
							.looseObject({
								id: z.unknown().nullish(),
								revision: z.unknown().nullish(),
								reviewRound: z.unknown().nullish(),
							})
							.nullish(),
						overPlanLimit: z.boolean().nullish(),
						approvals: z
							.looseObject({
								mode: z.unknown().nullish(),
								required: z.unknown().nullish(),
								approvedBy: z.unknown().nullish(),
								changesRequestedBy: z.unknown().nullish(),
								submitter: z.unknown().nullish(),
							})
							.nullish(),
						changesRequested: z.unknown().nullish(),
						viewer: z
							.looseObject({
								can: z.unknown().nullish(),
								reasons: z.unknown().nullish(),
							})
							.nullish(),
						editSession: z.unknown().nullish(),
						editChoice: z.unknown().nullish(),
					}),
				)
				.nullish(),
			canRender: z
				.looseObject({
					image: z.boolean().nullish(),
					pdf: z.boolean().nullish(),
					video: z.boolean().nullish(),
				})
				.nullish(),
			blockers: z
				.array(
					z.looseObject({
						flow: z
							.looseObject({
								id: z.unknown().nullish(),
								slug: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullish(),
						stage: z
							.looseObject({
								id: z.unknown().nullish(),
								slug: z.unknown().nullish(),
								name: z.unknown().nullish(),
								category: z.unknown().nullish(),
							})
							.nullish(),
						reason: z.string().nullish(),
						waitingOn: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
			locked: z.boolean().nullish(),
		})
		.nullish(),
});
export const output47 = z.looseObject({
	state: z.string().nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output48 = z.looseObject({
	id: z.number().nullish(),
	status: z.string().nullish(),
	finished: z.boolean().nullish(),
});
export const output49 = z.looseObject({
	id: z.number().nullish(),
	status: z.string().nullish(),
	finished: z.boolean().nullish(),
	result: z
		.looseObject({
			data: z.looseObject({ content: z.string().nullish() }).nullish(),
		})
		.nullish(),
});
export const output50 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				status: z.string().nullish(),
				finished: z.boolean().nullish(),
				created_at: z.string().nullish(),
				result: z.looseObject({}).nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			has_more: z.boolean().nullish(),
			next_cursor: z.number().nullish(),
		})
		.nullish(),
});
export const output51 = z.looseObject({
	message: z.string().nullish(),
	id: z.string().nullish(),
});
export const output52 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				direct_url: z.string().nullish(),
				file_name: z.string().nullish(),
				file_size: z.number().nullish(),
				meta: z
					.looseObject({
						description: z.string().nullish(),
						category: z.string().nullish(),
					})
					.nullish(),
				tags: z.array(z.string()).nullish(),
				workspace_id: z.number().nullish(),
				user_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output53 = z.looseObject({
	data: z
		.looseObject({
			asset: z
				.looseObject({
					id: z.number().nullish(),
					created_at: z.string().nullish(),
					direct_url: z.string().nullish(),
					file_name: z.string().nullish(),
					file_size: z.number().nullish(),
					tags: z.array(z.string()).nullish(),
					workspace_id: z.number().nullish(),
					user_id: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
export const output54 = z.looseObject({
	images: z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
						tags: z.array(z.unknown()).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	colors: z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						colorType: z.string().nullish(),
						value: z.string().nullish(),
						tags: z.array(z.unknown()).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	fonts: z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						fontFamily: z.string().nullish(),
						url: z.string().nullish(),
						tags: z.array(z.unknown()).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	videos: z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
						thumbnailUrl: z.unknown().nullish(),
						duration: z.number().nullish(),
						tags: z.array(z.unknown()).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	audios: z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
						duration: z.number().nullish(),
						tags: z.array(z.unknown()).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	page: z.number().nullish(),
	limit: z.number().nullish(),
});
export const output55 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			created_at: z.string().nullish(),
			direct_url: z.string().nullish(),
			file_name: z.string().nullish(),
			file_size: z.number().nullish(),
			meta: z.looseObject({}).nullish(),
			tags: z.array(z.string()).nullish(),
			workspace_id: z.number().nullish(),
			user_id: z.string().nullish(),
		})
		.nullish(),
});
export const output56 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				name: z.string().nullish(),
				original_filename: z.string().nullish(),
				file_size: z.number().nullish(),
				direct_url: z.string().nullish(),
				duration: z.number().nullish(),
				format: z.string().nullish(),
				mime_type: z.string().nullish(),
				waveform_url: z.unknown().nullish(),
				metadata: z.looseObject({}).nullish(),
				tags: z.array(z.string()).nullish(),
				workspace_id: z.number().nullish(),
				user_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output57 = z.looseObject({
	data: z
		.looseObject({
			audio: z
				.looseObject({
					id: z.number().nullish(),
					created_at: z.string().nullish(),
					name: z.string().nullish(),
					original_filename: z.string().nullish(),
					file_size: z.number().nullish(),
					direct_url: z.string().nullish(),
					duration: z.number().nullish(),
					format: z.string().nullish(),
					mime_type: z.string().nullish(),
					waveform_url: z.unknown().nullish(),
					metadata: z
						.looseObject({
							duration: z.number().nullish(),
							description: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.string()).nullish(),
					workspace_id: z.number().nullish(),
					user_id: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
export const output58 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			created_at: z.string().nullish(),
			name: z.string().nullish(),
			original_filename: z.string().nullish(),
			file_size: z.number().nullish(),
			direct_url: z.string().nullish(),
			duration: z.number().nullish(),
			format: z.string().nullish(),
			mime_type: z.string().nullish(),
			waveform_url: z.unknown().nullish(),
			metadata: z.looseObject({}).nullish(),
			tags: z.array(z.string()).nullish(),
			workspace_id: z.number().nullish(),
			user_id: z.string().nullish(),
		})
		.nullish(),
});
export const output59 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				type: z.string().nullish(),
				value: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				workspace_id: z.number().nullish(),
				user_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output60 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			created_at: z.string().nullish(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			workspace_id: z.number().nullish(),
			user_id: z.string().nullish(),
		})
		.nullish(),
});
export const output61 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				name: z.string().nullish(),
				original_filename: z.string().nullish(),
				file_size: z.number().nullish(),
				direct_url: z.string().nullish(),
				width: z.number().nullish(),
				height: z.number().nullish(),
				duration: z.number().nullish(),
				format: z.string().nullish(),
				mime_type: z.string().nullish(),
				thumbnail_url: z.unknown().nullish(),
				metadata: z.looseObject({}).nullish(),
				tags: z.array(z.string()).nullish(),
				workspace_id: z.number().nullish(),
				user_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output62 = z.looseObject({
	data: z
		.looseObject({
			video: z
				.looseObject({
					id: z.number().nullish(),
					created_at: z.string().nullish(),
					name: z.string().nullish(),
					original_filename: z.string().nullish(),
					file_size: z.number().nullish(),
					direct_url: z.string().nullish(),
					width: z.number().nullish(),
					height: z.number().nullish(),
					duration: z.number().nullish(),
					format: z.string().nullish(),
					mime_type: z.string().nullish(),
					thumbnail_url: z.unknown().nullish(),
					metadata: z
						.looseObject({
							description: z.string().nullish(),
							category: z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.string()).nullish(),
					workspace_id: z.number().nullish(),
					user_id: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
export const output63 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			created_at: z.string().nullish(),
			name: z.string().nullish(),
			original_filename: z.string().nullish(),
			file_size: z.number().nullish(),
			direct_url: z.string().nullish(),
			width: z.number().nullish(),
			height: z.number().nullish(),
			duration: z.number().nullish(),
			format: z.string().nullish(),
			mime_type: z.string().nullish(),
			thumbnail_url: z.unknown().nullish(),
			metadata: z.looseObject({}).nullish(),
			tags: z.array(z.string()).nullish(),
			workspace_id: z.number().nullish(),
			user_id: z.string().nullish(),
		})
		.nullish(),
});
export const output64 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				font_family: z.string().nullish(),
				file_name: z.string().nullish(),
				file_url: z.string().nullish(),
				file_size: z.number().nullish(),
				file_type: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				workspace_id: z.number().nullish(),
				user_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output65 = z.looseObject({
	data: z
		.looseObject({
			font: z
				.looseObject({
					id: z.number().nullish(),
					created_at: z.string().nullish(),
					font_family: z.string().nullish(),
					file_name: z.string().nullish(),
					file_url: z.string().nullish(),
					file_size: z.number().nullish(),
					file_type: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					workspace_id: z.number().nullish(),
					user_id: z.string().nullish(),
				})
				.nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
export const output66 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			created_at: z.string().nullish(),
			font_family: z.string().nullish(),
			file_name: z.string().nullish(),
			file_url: z.string().nullish(),
			file_size: z.number().nullish(),
			file_type: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			workspace_id: z.number().nullish(),
			user_id: z.string().nullish(),
		})
		.nullish(),
});
export const output67 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			pages: z.number().nullish(),
			canvas_width: z.number().nullish(),
			canvas_height: z.number().nullish(),
			fonts: z
				.looseObject({
					substituted: z
						.array(
							z.looseObject({
								font: z.unknown().nullish(),
								usedInstead: z.unknown().nullish(),
							}),
						)
						.nullish(),
					missingStyles: z
						.array(
							z.looseObject({
								font: z.unknown().nullish(),
								weight: z.unknown().nullish(),
								style: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			placeholders: z.array(z.string()).nullish(),
			modifications: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						id: z.string().nullish(),
						type: z.string().nullish(),
						description: z.string().nullish(),
						example: z.string().nullish(),
						element_name: z.string().nullish(),
						page_number: z.number().nullish(),
						page_id: z.string().nullish(),
					}),
				)
				.nullish(),
			assets: z
				.looseObject({
					copied: z.number().nullish(),
					total: z.number().nullish(),
					videos: z.number().nullish(),
				})
				.nullish(),
			tookMs: z.number().nullish(),
		})
		.nullish(),
	dryRun: z.boolean().nullish(),
	name: z.string().nullish(),
	pages: z.number().nullish(),
	canvas_width: z.number().nullish(),
	canvas_height: z.number().nullish(),
	fonts: z
		.looseObject({
			substituted: z
				.array(
					z.looseObject({
						font: z.string().nullish(),
						usedInstead: z.string().nullish(),
					}),
				)
				.nullish(),
			missingStyles: z.array(z.unknown()).nullish(),
		})
		.nullish(),
	placeholders: z.array(z.unknown()).nullish(),
	tookMs: z.number().nullish(),
});
export const output68 = z.looseObject({
	success: z.boolean().nullish(),
	source_template_id: z.string().nullish(),
	source_page: z.number().nullish(),
	source_page_id: z.string().nullish(),
	output_mode: z.string().nullish(),
	variants: z
		.array(
			z.looseObject({
				variant_index: z.number().nullish(),
				width: z.number().nullish(),
				height: z.number().nullish(),
				page_index: z.number().nullish(),
				page_id: z.string().nullish(),
				page_name: z.string().nullish(),
				template_id: z.number().nullish(),
				template_name: z.string().nullish(),
				thumbnail_url: z.string().nullish(),
				thumbnails: z
					.looseObject({
						success: z.boolean().nullish(),
						pages: z.array(z.unknown()).nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
export const output69 = z.looseObject({
	success: z.boolean().nullish(),
	created: z.number().nullish(),
	failed: z.number().nullish(),
	templates: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				canvas_width: z.number().nullish(),
				canvas_height: z.number().nullish(),
				thumbnails: z
					.looseObject({
						success: z.boolean().nullish(),
						pages: z.array(z.unknown()).nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
export const output70 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			canvas_width: z.number().nullish(),
			canvas_height: z.number().nullish(),
			tags: z.array(z.unknown()).nullish(),
			pages_count: z.number().nullish(),
			modifications: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						id: z.string().nullish(),
						type: z.string().nullish(),
						description: z.string().nullish(),
						helpText: z.string().nullish(),
						help_text: z.string().nullish(),
						element_name: z.string().nullish(),
						example: z.string().nullish(),
						page_number: z.number().nullish(),
						page_id: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			thumbnails: z
				.looseObject({
					success: z.boolean().nullish(),
					pages: z
						.array(
							z.looseObject({
								page: z.unknown().nullish(),
								page_id: z.unknown().nullish(),
								thumbnail_url: z.unknown().nullish(),
								error: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output71 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			updated_at: z.string().nullish(),
			thumbnails: z
				.looseObject({
					success: z.boolean().nullish(),
					pages: z
						.array(
							z.looseObject({
								page: z.unknown().nullish(),
								page_id: z.unknown().nullish(),
								thumbnail_url: z.unknown().nullish(),
								error: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output72 = z.looseObject({
	success: z.boolean().nullish(),
	changed: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
			pages: z
				.array(
					z.looseObject({
						page: z.number().nullish(),
						page_id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	results: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				op: z.string().nullish(),
				status: z.string().nullish(),
				page: z.number().nullish(),
				page_id: z.string().nullish(),
				element_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output73 = z.looseObject({
	success: z.boolean().nullish(),
	template_id: z.string().nullish(),
	applied: z
		.array(
			z.looseObject({
				page: z.number().nullish(),
				page_id: z.string().nullish(),
				key: z.string().nullish(),
				type: z.string().nullish(),
				content: z.union([z.unknown(), z.string()]).nullish(),
				prop: z.string().nullish(),
			}),
		)
		.nullish(),
	thumbnails: z
		.looseObject({
			success: z.boolean().nullish(),
			pages: z
				.array(
					z.looseObject({
						page: z.number().nullish(),
						page_id: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
						error: z.unknown().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output74 = z.looseObject({
	success: z.boolean().nullish(),
	changed: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
			pages: z
				.array(
					z.looseObject({
						page: z.number().nullish(),
						page_id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	results: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				op: z.string().nullish(),
				status: z.string().nullish(),
				page_id: z.string().nullish(),
				source_page_id: z.string().nullish(),
				page: z.number().nullish(),
			}),
		)
		.nullish(),
	reindexed: z
		.array(
			z.looseObject({
				page_id: z.string().nullish(),
				from: z.number().nullish(),
				to: z.number().nullish(),
			}),
		)
		.nullish(),
});
export const output75 = z.looseObject({
	data: z
		.looseObject({
			user_id: z.string().nullish(),
			name: z.string().nullish(),
			acting_user: z
				.looseObject({
					user_id: z.string().nullish(),
					name: z.string().nullish(),
					role: z.string().nullish(),
				})
				.nullish(),
			workspaces: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
					}),
				)
				.nullish(),
			plan: z
				.looseObject({
					title: z.string().nullish(),
					type: z.string().nullish(),
					interval: z.string().nullish(),
					is_trial: z.boolean().nullish(),
					render_credits: z
						.looseObject({
							used: z.number().nullish(),
							limit: z.number().nullish(),
							remaining: z.number().nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
					ai_credits: z
						.looseObject({
							used: z.number().nullish(),
							limit: z.number().nullish(),
							remaining: z.number().nullish(),
							unit: z.string().nullish(),
							image: z
								.looseObject({
									allowed: z.unknown().nullish(),
									credits_per_image: z.unknown().nullish(),
								})
								.nullish(),
							video: z
								.looseObject({
									allowed: z.unknown().nullish(),
									speech: z.unknown().nullish(),
									max_clip_seconds: z.unknown().nullish(),
									max_speech_seconds: z.unknown().nullish(),
									credits_per_second: z.unknown().nullish(),
									credits_per_second_full_hd: z.unknown().nullish(),
								})
								.nullish(),
							audio: z
								.looseObject({
									allowed: z.unknown().nullish(),
									premium_voices: z.unknown().nullish(),
									max_chars_per_render: z.unknown().nullish(),
									byok: z.unknown().nullish(),
									credits_per_10s: z.unknown().nullish(),
									premium_credits_per_10s: z.unknown().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					limits: z
						.looseObject({
							members: z.number().nullish(),
							workspaces: z.number().nullish(),
							rate_per_minute: z.number().nullish(),
						})
						.nullish(),
					workflows: z
						.looseObject({
							allowed: z.boolean().nullish(),
							max_steps: z.number().nullish(),
							max_active_workflows: z.number().nullish(),
						})
						.nullish(),
					embed: z.looseObject({ allowed: z.boolean().nullish() }).nullish(),
					video: z
						.looseObject({
							allowed: z.boolean().nullish(),
							max_seconds: z.number().nullish(),
							max_audio_tracks_per_page: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output76 = z.looseObject({
	data: z.looseObject({ updated: z.array(z.string()).nullish() }).nullish(),
});
export const output77 = z.looseObject({
	data: z
		.union([
			z.looseObject({
				content: z.string().nullish(),
				format: z.string().nullish(),
				type: z.string().nullish(),
				responseTime: z.number().nullish(),
			}),
			z.array(
				z.looseObject({
					page: z.number().nullish(),
					pageId: z.string().nullish(),
					content: z.string().nullish(),
				}),
			),
			z.array(
				z.looseObject({
					page: z.number().nullish(),
					pageId: z.string().nullish(),
					content: z.string().nullish(),
					sourcePageId: z.string().nullish(),
					sourcePageNumber: z.number().nullish(),
					flowPage: z.number().nullish(),
				}),
			),
		])
		.nullish(),
	format: z.string().nullish(),
	type: z.string().nullish(),
	responseTime: z.number().nullish(),
	totalPages: z.number().nullish(),
	renderedPages: z.number().nullish(),
	flowTotalPages: z.number().nullish(),
	id: z.number().nullish(),
	status: z.string().nullish(),
	finished: z.boolean().nullish(),
});
export const output78 = z.looseObject({
	data: z
		.looseObject({
			content: z.string().nullish(),
			format: z.string().nullish(),
			type: z.string().nullish(),
			responseTime: z.number().nullish(),
		})
		.nullish(),
});
export const output79 = z.looseObject({
	data: z
		.looseObject({
			success: z.boolean().nullish(),
			disconnected: z.boolean().nullish(),
			message: z.string().nullish(),
			account: z
				.looseObject({
					id: z.number().nullish(),
					platform: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					external_id: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output80 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				platform: z.string().nullish(),
				account_name: z.string().nullish(),
				account_username: z.string().nullish(),
				account_avatar: z.string().nullish(),
				connected_at: z.string().nullish(),
				external_id: z.string().nullish(),
				connect_source: z.string().nullish(),
				provider: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output81 = z.looseObject({
	data: z
		.looseObject({
			accounts: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						avatar: z.string().nullish(),
						follower_count: z.number().nullish(),
						following_count: z.unknown().nullish(),
						media_count: z.unknown().nullish(),
						growth_percentage: z.number().nullish(),
						history: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output82 = z.looseObject({
	data: z
		.looseObject({
			daily: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						post_count: z.number().nullish(),
						platforms: z
							.looseObject({
								linkedin: z.unknown().nullish(),
								twitter: z.unknown().nullish(),
							})
							.nullish(),
						metrics: z
							.looseObject({
								impressions: z.unknown().nullish(),
								likes: z.unknown().nullish(),
								comments: z.unknown().nullish(),
								clicks: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			platform_breakdown: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						post_count: z.number().nullish(),
						metrics: z
							.looseObject({
								impressions: z.unknown().nullish(),
								likes: z.unknown().nullish(),
								comments: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output83 = z.looseObject({
	data: z
		.looseObject({
			best_times: z
				.array(
					z.looseObject({
						day_of_week: z.number().nullish(),
						hour_utc: z.number().nullish(),
						avg_engagement: z.number().nullish(),
						post_count: z.number().nullish(),
					}),
				)
				.nullish(),
			frequency: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						posts_per_week: z.number().nullish(),
						avg_engagement_rate: z.number().nullish(),
						avg_engagement: z.number().nullish(),
						weeks_observed: z.number().nullish(),
					}),
				)
				.nullish(),
			decay: z
				.array(
					z.looseObject({
						order: z.number().nullish(),
						label: z.string().nullish(),
						pct_of_final_engagement: z.number().nullish(),
						post_count: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output84 = z.looseObject({
	data: z
		.looseObject({
			analytics_available: z.boolean().nullish(),
			overview: z
				.looseObject({
					total_posts: z.number().nullish(),
					published_posts: z.number().nullish(),
					scheduled_posts: z.number().nullish(),
					last_sync: z.string().nullish(),
					stale_accounts: z.number().nullish(),
					refresh_triggered: z.boolean().nullish(),
				})
				.nullish(),
			posts: z
				.array(
					z.looseObject({
						analytics_post_id: z.string().nullish(),
						post_id: z.number().nullish(),
						is_external: z.boolean().nullish(),
						content: z.string().nullish(),
						status: z.string().nullish(),
						published_at: z.string().nullish(),
						platform: z.string().nullish(),
						post_url: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
						media_type: z.string().nullish(),
						media_urls: z.array(z.unknown()).nullish(),
						metrics: z
							.looseObject({
								impressions: z.unknown().nullish(),
								reach: z.unknown().nullish(),
								likes: z.unknown().nullish(),
								comments: z.unknown().nullish(),
								shares: z.unknown().nullish(),
								saves: z.unknown().nullish(),
								clicks: z.unknown().nullish(),
								engagement_rate: z.unknown().nullish(),
								last_updated: z.unknown().nullish(),
							})
							.nullish(),
						platforms: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
			accounts: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						follower_count: z.number().nullish(),
						followers_last_updated: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: z.number().nullish(),
					limit: z.number().nullish(),
					total: z.number().nullish(),
					has_more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output85 = z.looseObject({
	data: z
		.looseObject({
			post: z
				.looseObject({
					analytics_post_id: z.string().nullish(),
					post_id: z.number().nullish(),
					is_external: z.boolean().nullish(),
					content: z.string().nullish(),
					status: z.string().nullish(),
					published_at: z.string().nullish(),
					platform: z.string().nullish(),
					post_url: z.string().nullish(),
					thumbnail_url: z.string().nullish(),
					media_type: z.string().nullish(),
					media_urls: z.array(z.string()).nullish(),
					metrics: z
						.looseObject({
							impressions: z.number().nullish(),
							reach: z.number().nullish(),
							likes: z.number().nullish(),
							comments: z.number().nullish(),
							shares: z.number().nullish(),
							saves: z.number().nullish(),
							clicks: z.number().nullish(),
							engagement_rate: z.number().nullish(),
							last_updated: z.string().nullish(),
						})
						.nullish(),
					platforms: z
						.array(
							z.looseObject({
								platform: z.unknown().nullish(),
								metrics: z.unknown().nullish(),
								sync_status: z.unknown().nullish(),
								post_url: z.unknown().nullish(),
							}),
						)
						.nullish(),
					sync_status: z.string().nullish(),
					sync_message: z.unknown().nullish(),
				})
				.nullish(),
			timeline: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						platform: z.string().nullish(),
						impressions: z.number().nullish(),
						likes: z.number().nullish(),
						comments: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output86 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				kind: z.string().nullish(),
				platform: z.string().nullish(),
				accountId: z.number().nullish(),
				text: z.string().nullish(),
				author: z
					.looseObject({
						id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						avatar: z.string().nullish(),
					})
					.nullish(),
				isOwn: z.boolean().nullish(),
				rating: z.unknown().nullish(),
				permalink: z.string().nullish(),
				state: z.string().nullish(),
				liked: z.boolean().nullish(),
				postId: z.number().nullish(),
				providerPostId: z.string().nullish(),
				parentId: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				answeredAt: z.unknown().nullish(),
				can: z
					.looseObject({
						reply: z.boolean().nullish(),
						attach: z.boolean().nullish(),
						privateReply: z.boolean().nullish(),
						hide: z.boolean().nullish(),
						like: z.boolean().nullish(),
						delete: z.boolean().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.string().nullish(),
});
export const output87 = z.looseObject({
	data: z
		.looseObject({
			open: z.number().nullish(),
			byKind: z
				.looseObject({
					comment: z.number().nullish(),
					mention: z.number().nullish(),
					review: z.number().nullish(),
				})
				.nullish(),
			byAccount: z
				.array(
					z.looseObject({
						accountId: z.number().nullish(),
						platform: z.string().nullish(),
						open: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output88 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			kind: z.string().nullish(),
			platform: z.string().nullish(),
			accountId: z.number().nullish(),
			text: z.string().nullish(),
			author: z
				.looseObject({
					id: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					avatar: z.string().nullish(),
				})
				.nullish(),
			isOwn: z.boolean().nullish(),
			rating: z.unknown().nullish(),
			permalink: z.string().nullish(),
			state: z.string().nullish(),
			liked: z.boolean().nullish(),
			postId: z.number().nullish(),
			providerPostId: z.string().nullish(),
			parentId: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			answeredAt: z.unknown().nullish(),
			can: z
				.looseObject({
					reply: z.boolean().nullish(),
					attach: z.boolean().nullish(),
					privateReply: z.boolean().nullish(),
					hide: z.boolean().nullish(),
					like: z.boolean().nullish(),
					delete: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output89 = z.looseObject({ success: z.boolean().nullish() });
export const output90 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			state: z.string().nullish(),
			answeredAt: z.string().nullish(),
			'...': z.string().nullish(),
		})
		.nullish(),
	reply: z
		.looseObject({
			id: z.number().nullish(),
			isOwn: z.boolean().nullish(),
			parentId: z.string().nullish(),
			text: z.string().nullish(),
			'...': z.string().nullish(),
		})
		.nullish(),
});
export const output91 = z.looseObject({
	data: z
		.looseObject({
			id: z.string().nullish(),
			object: z.string().nullish(),
			status: z.string().nullish(),
			platform: z.string().nullish(),
			completed_at: z.string().nullish(),
			error: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output92 = z.looseObject({
	data: z
		.looseObject({
			id: z.string().nullish(),
			object: z.string().nullish(),
			status: z.string().nullish(),
			platform: z.string().nullish(),
			external_id: z.string().nullish(),
			post_id: z.unknown().nullish(),
			reconnect_account_id: z.unknown().nullish(),
			return_url: z.string().nullish(),
			created_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			opened_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			account: z
				.looseObject({
					id: z.number().nullish(),
					platform: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					avatar_url: z.string().nullish(),
					connected_at: z.string().nullish(),
					external_id: z.string().nullish(),
					reconnected: z.boolean().nullish(),
				})
				.nullish(),
			attached_posts: z.number().nullish(),
			error: z.unknown().nullish(),
		})
		.nullish(),
});
export const output93 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				platform: z.string().nullish(),
				accountId: z.number().nullish(),
				participant: z
					.looseObject({
						id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						avatar: z.string().nullish(),
					})
					.nullish(),
				preview: z.string().nullish(),
				state: z.string().nullish(),
				unreadCount: z.number().nullish(),
				lastMessageAt: z.string().nullish(),
				replyWindow: z
					.looseObject({
						open: z.boolean().nullish(),
						endsAt: z.string().nullish(),
						reason: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.unknown().nullish(),
});
export const output94 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			platform: z.string().nullish(),
			accountId: z.number().nullish(),
			participant: z
				.looseObject({
					id: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					avatar: z.string().nullish(),
				})
				.nullish(),
			preview: z.string().nullish(),
			state: z.string().nullish(),
			unreadCount: z.number().nullish(),
			lastMessageAt: z.string().nullish(),
			replyWindow: z
				.looseObject({
					open: z.boolean().nullish(),
					endsAt: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output95 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				direction: z.string().nullish(),
				text: z.string().nullish(),
				attachments: z.array(z.unknown()).nullish(),
				sender: z
					.looseObject({
						id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						avatar: z.string().nullish(),
					})
					.nullish(),
				sentAt: z.string().nullish(),
				sentBy: z.unknown().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.unknown().nullish(),
});
export const output96 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				direction: z.string().nullish(),
				text: z.string().nullish(),
				attachments: z.array(z.unknown()).nullish(),
				sentAt: z.string().nullish(),
				sentBy: z.string().nullish(),
			}),
		)
		.nullish(),
	conversation: z
		.looseObject({
			id: z.number().nullish(),
			state: z.string().nullish(),
			replyWindow: z
				.looseObject({
					open: z.boolean().nullish(),
					endsAt: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const output97 = z.looseObject({
	data: z.looseObject({ success: z.boolean().nullish() }).nullish(),
});
export const output98 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			status: z.string().nullish(),
			content: z.string().nullish(),
			media_urls: z.array(z.string()).nullish(),
			platforms: z.array(z.string()).nullish(),
			accounts: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						url: z.string().nullish(),
						error: z.string().nullish(),
						action: z.string().nullish(),
					}),
				)
				.nullish(),
			is_editable: z.boolean().nullish(),
			is_discardable: z.boolean().nullish(),
			scheduled_for: z.unknown().nullish(),
			published_at: z.string().nullish(),
			created_at: z.string().nullish(),
			render_id: z.number().nullish(),
		})
		.nullish(),
});
export const output99 = z.looseObject({
	data: z
		.looseObject({
			post: z
				.looseObject({
					id: z.number().nullish(),
					status: z.string().nullish(),
					content: z.string().nullish(),
					media_urls: z.array(z.string()).nullish(),
					platforms: z.array(z.string()).nullish(),
					accounts: z
						.array(
							z.looseObject({
								account_id: z.unknown().nullish(),
								platform: z.unknown().nullish(),
								username: z.unknown().nullish(),
								name: z.unknown().nullish(),
								status: z.unknown().nullish(),
							}),
						)
						.nullish(),
					is_editable: z.boolean().nullish(),
					scheduled_for: z.unknown().nullish(),
					published_at: z.unknown().nullish(),
					created_at: z.string().nullish(),
					render_id: z.number().nullish(),
				})
				.nullish(),
			platforms: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output100 = z.looseObject({
	data: z
		.looseObject({
			post: z
				.looseObject({
					id: z.number().nullish(),
					status: z.string().nullish(),
					content: z.string().nullish(),
					is_editable: z.boolean().nullish(),
					published_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			platforms: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output101 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				status: z.string().nullish(),
				content: z.string().nullish(),
				media_urls: z.array(z.string()).nullish(),
				platforms: z.array(z.string()).nullish(),
				accounts: z
					.array(
						z.looseObject({
							account_id: z.unknown().nullish(),
							platform: z.unknown().nullish(),
							username: z.unknown().nullish(),
							name: z.unknown().nullish(),
							status: z.unknown().nullish(),
						}),
					)
					.nullish(),
				is_editable: z.boolean().nullish(),
				scheduled_for: z.unknown().nullish(),
				published_at: z.unknown().nullish(),
				created_at: z.string().nullish(),
				render_id: z.number().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			limit: z.number().nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.unknown().nullish(),
		})
		.nullish(),
});
export const output102 = z.looseObject({
	data: z
		.looseObject({
			post_id: z.number().nullish(),
			status: z.string().nullish(),
			platforms: z
				.array(
					z.looseObject({
						account_id: z.number().nullish(),
						platform: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			post_ids: z.array(z.number()).nullish(),
		})
		.nullish(),
});
export const output103 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			updated_at: z.string().nullish(),
			workspace_id: z.number().nullish(),
		})
		.nullish(),
});
export const output104 = z.looseObject({
	id: z.number().nullish(),
	created_at: z.string().nullish(),
	workspace_id: z.number().nullish(),
	canvas_width: z.number().nullish(),
	canvas_height: z.number().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	thumbnail_url: z.string().nullish(),
	embed_user_id: z.unknown().nullish(),
	modifications: z
		.array(
			z.looseObject({
				key: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				help_text: z.string().nullish(),
				element_name: z.string().nullish(),
				example: z.string().nullish(),
				page_number: z.number().nullish(),
				page_id: z.string().nullish(),
			}),
		)
		.nullish(),
	modifications_json: z.looseObject({}).nullish(),
	pages_data: z
		.array(
			z.looseObject({
				page_id: z.string().nullish(),
				name: z.string().nullish(),
				thumbnail_url: z.string().nullish(),
				video_thumbnail_url: z.unknown().nullish(),
				has_motion: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
export const output105 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				workspace_id: z.number().nullish(),
				canvas_width: z.number().nullish(),
				canvas_height: z.number().nullish(),
				updated_at: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				thumbnail_url: z.string().nullish(),
				embed_user_id: z.unknown().nullish(),
				pages_data: z
					.array(
						z.looseObject({
							page_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							thumbnail_url: z.unknown().nullish(),
							video_thumbnail_url: z.unknown().nullish(),
							has_motion: z.unknown().nullish(),
						}),
					)
					.nullish(),
				modifications: z
					.array(
						z.looseObject({
							key: z.unknown().nullish(),
							id: z.unknown().nullish(),
							type: z.unknown().nullish(),
							description: z.unknown().nullish(),
							help_text: z.unknown().nullish(),
							element_name: z.unknown().nullish(),
							example: z.unknown().nullish(),
							page_number: z.unknown().nullish(),
							page_id: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			limit: z.number().nullish(),
			totalTemplates: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
export const output106 = z.looseObject({
	success: z.boolean().nullish(),
	template_id: z.number().nullish(),
	folder_id: z.number().nullish(),
});
export const output107 = z.looseObject({
	folder: z
		.looseObject({ id: z.number().nullish(), name: z.string().nullish() })
		.nullish(),
});
export const output108 = z.looseObject({
	folders: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				sort_order: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output109 = z.looseObject({
	folder: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			sort_order: z.number().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
export const output110 = z.looseObject({
	enabled: z.boolean().nullish(),
	allow_duplication: z.boolean().nullish(),
	share_url: z.string().nullish(),
	embed_url: z.string().nullish(),
	embed_code: z.string().nullish(),
	stats: z
		.looseObject({ views: z.number().nullish(), copies: z.number().nullish() })
		.nullish(),
	created_at: z.string().nullish(),
});
export const output111 = z.looseObject({
	success: z.boolean().nullish(),
	version: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			label: z.string().nullish(),
			protected: z.boolean().nullish(),
			row_updated_at: z.string().nullish(),
			page_count: z.number().nullish(),
			previews: z.array(z.string()).nullish(),
		})
		.nullish(),
});
export const output112 = z.looseObject({
	template_id: z.number().nullish(),
	total: z.number().nullish(),
	named: z.number().nullish(),
	hidden: z.number().nullish(),
	plan: z
		.looseObject({
			restore: z.boolean().nullish(),
			visible: z.number().nullish(),
			restorable: z.number().nullish(),
			named: z.number().nullish(),
		})
		.nullish(),
	current: z
		.looseObject({
			updated_at: z.string().nullish(),
			current_version: z.string().nullish(),
			page_count: z.number().nullish(),
			previews: z.array(z.string()).nullish(),
		})
		.nullish(),
	versions: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				number: z.number().nullish(),
				kind: z.string().nullish(),
				source: z.string().nullish(),
				label: z.string().nullish(),
				protected: z.boolean().nullish(),
				ref_version_id: z.number().nullish(),
				row_updated_at: z.string().nullish(),
				page_count: z.number().nullish(),
				previews: z.array(z.string()).nullish(),
				meta: z
					.looseObject({
						summary: z
							.looseObject({
								text: z.unknown().nullish(),
								media: z.unknown().nullish(),
								changed_pages: z.unknown().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				restorable: z.boolean().nullish(),
				created_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output113 = z.looseObject({
	success: z.boolean().nullish(),
	id: z.number().nullish(),
});
export const output114 = z.looseObject({
	version: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			label: z.string().nullish(),
			protected: z.boolean().nullish(),
			row_updated_at: z.string().nullish(),
			page_count: z.number().nullish(),
		})
		.nullish(),
	snapshot: z
		.looseObject({
			name: z.string().nullish(),
			description: z.string().nullish(),
			canvas_width: z.number().nullish(),
			canvas_height: z.number().nullish(),
			pages_data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						elements: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const output115 = z.looseObject({
	success: z.boolean().nullish(),
	version: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			label: z.string().nullish(),
			protected: z.boolean().nullish(),
		})
		.nullish(),
});
export const output116 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
			workspace_id: z.number().nullish(),
		})
		.nullish(),
	from: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			label: z.unknown().nullish(),
		})
		.nullish(),
});
export const output117 = z.looseObject({
	success: z.boolean().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
			current_version: z.string().nullish(),
			page_count: z.number().nullish(),
		})
		.nullish(),
	restored: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			label: z.unknown().nullish(),
		})
		.nullish(),
	version: z
		.looseObject({
			id: z.number().nullish(),
			number: z.number().nullish(),
			kind: z.string().nullish(),
			ref_version_id: z.number().nullish(),
		})
		.nullish(),
});
export const output118 = z.looseObject({
	workflow: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			trigger_type: z.string().nullish(),
			required_connections: z.array(z.string()).nullish(),
			steps: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						type: z.string().nullish(),
						config: z
							.looseObject({
								folderId: z.unknown().nullish(),
								pollInterval: z.unknown().nullish(),
								templateId: z.unknown().nullish(),
								format: z.unknown().nullish(),
								mapping: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			schedule_config: z
				.looseObject({
					poll: z.boolean().nullish(),
					frequency: z.string().nullish(),
					intervalMinutes: z.number().nullish(),
				})
				.nullish(),
			next_run_at: z.unknown().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output119 = z.looseObject({
	workflows: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				status: z.string().nullish(),
				trigger_type: z.string().nullish(),
				next_run_at: z.string().nullish(),
				run_count: z.number().nullish(),
				success_count: z.number().nullish(),
				last_run_at: z.string().nullish(),
				last_status: z.string().nullish(),
				required_connections: z.array(z.string()).nullish(),
				template_ref: z.unknown().nullish(),
				attribution: z.looseObject({}).nullish(),
				is_shared: z.boolean().nullish(),
				share_slug: z.unknown().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output120 = z.looseObject({ ok: z.boolean().nullish() });
export const output121 = z.looseObject({
	workflow: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			trigger_type: z.string().nullish(),
			steps: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						type: z.string().nullish(),
						config: z
							.looseObject({
								folderId: z.unknown().nullish(),
								pollInterval: z.unknown().nullish(),
								templateId: z.unknown().nullish(),
								format: z.unknown().nullish(),
								mapping: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			schedule_config: z
				.looseObject({
					poll: z.boolean().nullish(),
					frequency: z.string().nullish(),
					intervalMinutes: z.number().nullish(),
				})
				.nullish(),
			next_run_at: z.string().nullish(),
			run_count: z.number().nullish(),
			success_count: z.number().nullish(),
			last_run_at: z.string().nullish(),
			last_status: z.string().nullish(),
			required_connections: z.array(z.string()).nullish(),
			is_shared: z.boolean().nullish(),
			share_slug: z.unknown().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	compatibility: z.array(z.unknown()).nullish(),
});
export const output122 = z.looseObject({
	workflow: z
		.looseObject({
			id: z.number().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			next_run_at: z.string().nullish(),
			'...': z.string().nullish(),
		})
		.nullish(),
	warnings: z.array(z.unknown()).nullish(),
});
export const output123 = z.looseObject({
	run: z
		.looseObject({
			id: z.number().nullish(),
			status: z.string().nullish(),
			trigger_type: z.string().nullish(),
			rows_total: z.number().nullish(),
			rows_succeeded: z.number().nullish(),
			rows_failed: z.number().nullish(),
			automation_credits_used: z.number().nullish(),
			render_credits_used: z.number().nullish(),
			created_at: z.string().nullish(),
			finished_at: z.string().nullish(),
		})
		.nullish(),
	node_runs: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				node_index: z.number().nullish(),
				node_key: z.string().nullish(),
				node_type: z.string().nullish(),
				status: z.string().nullish(),
				rows_in: z.number().nullish(),
				rows_out: z.number().nullish(),
				output: z
					.looseObject({
						count: z.number().nullish(),
						sample: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				error: z.unknown().nullish(),
				started_at: z.string().nullish(),
				finished_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output124 = z.looseObject({
	runId: z.number().nullish(),
	status: z.string().nullish(),
});
export const output125 = z.looseObject({
	runs: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				status: z.string().nullish(),
				trigger_type: z.string().nullish(),
				rows_total: z.number().nullish(),
				rows_succeeded: z.number().nullish(),
				rows_failed: z.number().nullish(),
				rows_skipped: z.number().nullish(),
				automation_credits_used: z.number().nullish(),
				render_credits_used: z.number().nullish(),
				error: z.unknown().nullish(),
				created_at: z.string().nullish(),
				started_at: z.string().nullish(),
				finished_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const output126 = z.looseObject({
	enabled: z.boolean().nullish(),
	slug: z.string().nullish(),
	includeTemplate: z.boolean().nullish(),
	url: z.string().nullish(),
	embed_url: z.string().nullish(),
});
export const output127 = z.looseObject({
	data: z
		.looseObject({
			id: z.number().nullish(),
			title: z.string().nullish(),
			slug: z.string().nullish(),
			url: z.string().nullish(),
			website_url: z.string().nullish(),
			icon_url: z.unknown().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
export const output128 = z.looseObject({
	data: z
		.looseObject({
			updated: z.array(z.string()).nullish(),
			title: z.string().nullish(),
			slug: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
export const output129 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				created_at: z.string().nullish(),
				status: z.number().nullish(),
				source: z.string().nullish(),
				source_client: z.unknown().nullish(),
				template_id: z.string().nullish(),
				template_type: z.string().nullish(),
				format: z.string().nullish(),
				type: z.string().nullish(),
				response_time_ms: z.number().nullish(),
				response: z
					.looseObject({
						url: z.string().nullish(),
						totalPages: z.number().nullish(),
						renderedPages: z.number().nullish(),
					})
					.nullish(),
				credits_used: z.number().nullish(),
				is_overage: z.boolean().nullish(),
				error: z.unknown().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			limit: z.number().nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.number().nullish(),
		})
		.nullish(),
});
export const output130 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				url: z.string().nullish(),
				description: z.string().nullish(),
				active: z.boolean().nullish(),
				events: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
export const output131 = z.looseObject({
	data: z
		.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			active: z.boolean().nullish(),
			events: z.array(z.string()).nullish(),
		})
		.nullish(),
});
export const output132 = z.looseObject({
	data: z.array(z.unknown()).nullish(),
	next_cursor: z.unknown().nullish(),
});
