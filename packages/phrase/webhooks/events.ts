// Generated from Phrase's published webhook payload schemas
// (https://app.phrase.com/webhook_schemas/<event>.json, fetched 2026-12-08) by
// kits/plugin-gen/x3/phrase-webhook-events.py. Objects are loose; fields a schema
// marks required are required, the rest are nullish.
import { z } from 'zod';

export const branchesCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		base_project_id: z.string().nullable(),
		branch_project_id: z.string().nullable(),
		name: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		merged_at: z.string().nullable(),
		merged_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		created_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		state: z.string(),
	}),
});

export const branchesMergePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		base_project_id: z.string().nullable(),
		branch_project_id: z.string().nullable(),
		name: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		merged_at: z.string().nullable(),
		merged_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		created_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		state: z.string(),
	}),
});

export const branchesMergeConflictPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		base_project_id: z.string().nullable(),
		branch_project_id: z.string().nullable(),
		name: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		merged_at: z.string().nullable(),
		merged_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		created_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		state: z.string(),
	}),
});

export const branchesMergeErrorPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		base_project_id: z.string().nullable(),
		branch_project_id: z.string().nullable(),
		name: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		merged_at: z.string().nullable(),
		merged_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		created_by: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
		state: z.string(),
	}),
});

export const branchesSyncPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z.null(),
	}),
	branch: z.looseObject({
		name: z.string(),
		base_project_id: z.string(),
		branch_project_id: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		merged_at: z.null(),
		state: z.string(),
		child_branches: z.array(z.string()),
		created_by: z.looseObject({
			id: z.string(),
			username: z.string(),
			name: z.string(),
			gravatar_uid: z.string(),
		}),
		merged_by: z.null(),
	}),
});

export const commentsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	comment: z
		.looseObject({
			id: z.string(),
			message: z.string(),
			user: z
				.looseObject({
					id: z.string(),
					username: z.string(),
					name: z.string().nullable(),
					gravatar_uid: z.string().nullable(),
				})
				.nullable(),
			created_at: z.string(),
			updated_at: z.string(),
			mentioned_users: z.array(
				z.looseObject({
					id: z.string(),
					username: z.string(),
					name: z.string().nullable(),
					gravatar_uid: z.string().nullable(),
				}),
			),
			key: z
				.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.string().nullable(),
					name_hash: z.string().nullable(),
					plural: z.boolean(),
					max_characters_allowed: z.number().nullable(),
					tags: z.array(z.string()),
					created_at: z.string(),
					updated_at: z.string(),
				})
				.nullish(),
		})
		.nullish(),
});

export const customMetadataValuesBatchUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z.null(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	custom_metadata_value: z.looseObject({
		id: z.string(),
		name: z.string(),
		value: z.string(),
	}),
	keys: z.array(
		z.looseObject({
			id: z.string(),
			name: z.string(),
			plural: z.boolean(),
			data_type: z.string(),
			tags: z.array(z.unknown()),
		}),
	),
});

export const customMetadataValuesUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z.null(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	custom_metadata_value: z.looseObject({
		id: z.string(),
		name: z.string(),
		value: z.string(),
	}),
	key: z.looseObject({
		id: z.string(),
		name: z.string(),
		plural: z.boolean(),
		data_type: z.string(),
		tags: z.array(z.unknown()),
	}),
});

export const jobsCompletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			owner: z.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
			}),
			briefing: z.string().nullable(),
			due_date: z.string().nullable(),
			review_due_date: z.string().nullable().nullish(),
			state: z.string().nullable(),
			ticket_url: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
		})
		.nullish(),
});

export const jobsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			owner: z.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
			}),
			briefing: z.string().nullable(),
			due_date: z.string().nullable(),
			review_due_date: z.string().nullable().nullish(),
			state: z.string().nullable(),
			ticket_url: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
		})
		.nullish(),
});

export const jobsLocaleCompletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z.looseObject({
		id: z.string(),
		name: z.string().nullable(),
		owner: z.looseObject({
			id: z.string(),
			username: z.string(),
			name: z.string().nullable(),
		}),
		briefing: z.string().nullable(),
		due_date: z.string().nullable(),
		review_due_date: z.string().nullable().nullish(),
		state: z.string().nullable(),
		ticket_url: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const jobsLocaleReopenedPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z.looseObject({
		id: z.string(),
		name: z.string().nullable(),
		owner: z.looseObject({
			id: z.string(),
			username: z.string(),
			name: z.string().nullable(),
		}),
		briefing: z.string().nullable(),
		due_date: z.string().nullable(),
		review_due_date: z.string().nullable().nullish(),
		state: z.string().nullable(),
		ticket_url: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const jobsLocaleReviewCompletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z.looseObject({
		id: z.string(),
		name: z.string().nullable(),
		owner: z.looseObject({
			id: z.string(),
			username: z.string(),
			name: z.string().nullable(),
		}),
		briefing: z.string().nullable(),
		due_date: z.string().nullable(),
		review_due_date: z.string().nullable().nullish(),
		state: z.string().nullable(),
		ticket_url: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const jobsLocaleReviewReopenPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z.looseObject({
		id: z.string(),
		name: z.string().nullable(),
		owner: z.looseObject({
			id: z.string(),
			username: z.string(),
			name: z.string().nullable(),
		}),
		briefing: z.string().nullable(),
		due_date: z.string().nullable(),
		review_due_date: z.string().nullable().nullish(),
		state: z.string().nullable(),
		ticket_url: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const jobsReopenedPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			owner: z.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
			}),
			briefing: z.string().nullable(),
			due_date: z.string().nullable(),
			review_due_date: z.string().nullable().nullish(),
			state: z.string().nullable(),
			ticket_url: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
		})
		.nullish(),
});

export const jobsStartPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			owner: z.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
			}),
			briefing: z.string().nullable(),
			due_date: z.string().nullable(),
			review_due_date: z.string().nullable().nullish(),
			state: z.string().nullable(),
			ticket_url: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
		})
		.nullish(),
});

export const jobsUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: z.string(),
			name: z.string().nullable(),
			owner: z.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
			}),
			briefing: z.string().nullable(),
			due_date: z.string().nullable(),
			review_due_date: z.string().nullable().nullish(),
			state: z.string().nullable(),
			ticket_url: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
		})
		.nullish(),
});

export const keyLinksCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string().nullish(),
		main_format: z.string().nullable(),
		project_image_url: z.string().nullable().nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable()
			.nullish(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullable()
		.nullish(),
	parent_key: z.looseObject({
		id: z.string(),
		name: z.string(),
		plural: z.boolean(),
		use_ordinal_rules: z.boolean(),
		data_type: z.string(),
		tags: z.array(z.string()),
	}),
	children: z.array(
		z.looseObject({
			id: z.string(),
			name: z.string(),
		}),
	),
});

export const keyLinksDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string().nullish(),
		main_format: z.string().nullable(),
		project_image_url: z.string().nullable().nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable()
			.nullish(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullable()
		.nullish(),
	parent_key: z.looseObject({
		id: z.string(),
		name: z.string(),
		plural: z.boolean(),
		use_ordinal_rules: z.boolean(),
		data_type: z.string(),
		tags: z.array(z.string()),
	}),
	children: z.array(
		z.looseObject({
			id: z.string(),
			name: z.string(),
		}),
	),
});

export const keysBatchDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
});

export const keysCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	key: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		name_hash: z.string().nullable(),
		plural: z.boolean(),
		max_characters_allowed: z.number().nullable(),
		tags: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const keysDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	key: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		name_hash: z.string().nullable(),
		plural: z.boolean(),
		max_characters_allowed: z.number().nullable(),
		tags: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const keysTagsBatchCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string().nullish(),
		main_format: z.string().nullable(),
		project_image_url: z.string().nullable().nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable()
			.nullish(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullable()
		.nullish(),
	keys: z.array(
		z.looseObject({
			id: z.string(),
			tags: z.array(
				z.looseObject({
					name: z.string(),
				}),
			),
		}),
	),
});

export const keysTagsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string().nullish(),
		main_format: z.string().nullable(),
		project_image_url: z.string().nullable().nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable()
			.nullish(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullable()
		.nullish(),
	key: z.looseObject({
		id: z.string(),
		name: z.string(),
		plural: z.boolean(),
		use_ordinal_rules: z.boolean(),
		data_type: z.string(),
		tags: z.array(z.string()),
	}),
	tags: z.array(z.string()),
});

export const keysUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	key: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullable(),
		name_hash: z.string().nullable(),
		plural: z.boolean(),
		max_characters_allowed: z.number().nullable(),
		tags: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const localesCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const localesDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const localesUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	locale: z.looseObject({
		id: z.string(),
		name: z.string(),
		code: z.string(),
		default: z.boolean(),
		main: z.boolean(),
		rtl: z.boolean(),
		plural_forms: z.array(z.string()),
		source_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		fallback_locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const projectUpdatePayload = z.looseObject({
	event: z.literal('project:update'),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string().nullable(),
		main_format: z.string().nullable(),
		project_image_url: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		account: z.looseObject({
			id: z.string(),
			name: z.string(),
			slug: z.string().nullable(),
			company: z.string().nullable(),
			created_at: z.string(),
			updated_at: z.string(),
			company_logo_url: z.string().nullable(),
		}),
		space: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				slug: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
				projects_count: z.number(),
			})
			.nullable(),
		point_of_contact: z
			.looseObject({
				id: z.string(),
				username: z.string(),
				name: z.string().nullable(),
				gravatar_uid: z.string().nullable(),
			})
			.nullable(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
});

export const releasesCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	release: z.looseObject({
		id: z.string(),
		version: z.number(),
		app_min_version: z.string(),
		app_max_version: z.string(),
		description: z.string().nullable().nullish(),
		platforms: z.array(z.string()),
		environments: z.array(z.string()),
		locale_codes: z.array(z.string()),
		tags: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const releasesDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	release: z.looseObject({
		id: z.string(),
		version: z.number(),
		app_min_version: z.string(),
		app_max_version: z.string(),
		description: z.string().nullable().nullish(),
		platforms: z.array(z.string()),
		environments: z.array(z.string()),
		locale_codes: z.array(z.string()),
		tags: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const screenshotsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	screenshot: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		screenshot_url: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		markers_count: z.number(),
	}),
});

export const screenshotsDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	screenshot: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		screenshot_url: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		markers_count: z.number(),
	}),
});

export const screenshotsUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	screenshot: z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		screenshot_url: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		markers_count: z.number(),
	}),
});

export const translationsBatchDeletePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	deleted_translations_count: z.number(),
});

export const translationsBatchIncludePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullable().nullish(),
				gravatar_uid: z.string().nullable().nullish(),
			})
			.nullable(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	translations: z.array(
		z.looseObject({
			id: z.string(),
			content: z.string(),
			unverified: z.boolean(),
			excluded: z.boolean(),
			plural_suffix: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			placeholders: z.array(z.unknown()),
			state: z.string(),
			key: z.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
				data_type: z.string(),
				tags: z.array(z.unknown()),
			}),
			locale: z.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			}),
		}),
	),
});

export const translationsBatchReviewPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullable().nullish(),
				gravatar_uid: z.string().nullable().nullish(),
			})
			.nullable(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	translations: z.array(
		z.looseObject({
			id: z.string(),
			content: z.string(),
			unverified: z.boolean(),
			excluded: z.boolean(),
			plural_suffix: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			placeholders: z.array(z.unknown()),
			state: z.string(),
			key: z.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
				data_type: z.string(),
				tags: z.array(z.unknown()),
			}),
			locale: z.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			}),
		}),
	),
});

export const translationsBatchUnreviewPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullable().nullish(),
				gravatar_uid: z.string().nullable().nullish(),
			})
			.nullable(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	translations: z.array(
		z.looseObject({
			id: z.string(),
			content: z.string(),
			unverified: z.boolean(),
			excluded: z.boolean(),
			plural_suffix: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			placeholders: z.array(z.unknown()),
			state: z.string(),
			key: z.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
				data_type: z.string(),
				tags: z.array(z.unknown()),
			}),
			locale: z.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			}),
		}),
	),
});

export const translationsBatchUnverifyPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullable().nullish(),
				gravatar_uid: z.string().nullable().nullish(),
			})
			.nullable(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	translations: z.array(
		z.looseObject({
			id: z.string(),
			content: z.string(),
			unverified: z.boolean(),
			excluded: z.boolean(),
			plural_suffix: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			placeholders: z.array(z.unknown()),
			state: z.string(),
			key: z.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
				data_type: z.string(),
				tags: z.array(z.unknown()),
			}),
			locale: z.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			}),
		}),
	),
});

export const translationsBatchVerifyPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string(),
		gravatar_uid: z.string(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		slug: z.string(),
		main_format: z.string(),
		project_image_url: z.null(),
		created_at: z.string(),
		updated_at: z.string(),
		point_of_contact: z
			.looseObject({
				id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullable().nullish(),
				gravatar_uid: z.string().nullable().nullish(),
			})
			.nullable(),
	}),
	branch: z.looseObject({
		name: z.string(),
	}),
	translations: z.array(
		z.looseObject({
			id: z.string(),
			content: z.string(),
			unverified: z.boolean(),
			excluded: z.boolean(),
			plural_suffix: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			placeholders: z.array(z.unknown()),
			state: z.string(),
			key: z.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
				data_type: z.string(),
				tags: z.array(z.unknown()),
			}),
			locale: z.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string(),
			}),
		}),
	),
});

export const translationsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsDeliverPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsExcludePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsIncludePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsReviewPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsUnreviewPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsUnverifyPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsUpdatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const translationsVerifyPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	translation: z.looseObject({
		id: z.string(),
		content: z.string().nullable(),
		unverified: z.boolean(),
		excluded: z.boolean(),
		plural_suffix: z.string().nullable(),
		key: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				plural: z.boolean(),
			})
			.nullable(),
		locale: z
			.looseObject({
				id: z.string(),
				name: z.string(),
				code: z.string().nullable(),
			})
			.nullable(),
		placeholders: z.array(z.string()),
		state: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const uploadsCreatePayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	upload: z.looseObject({
		id: z.string(),
		filename: z.string(),
		format: z.string(),
		state: z.string().nullable(),
		tag: z.string().nullable(),
		tags: z.array(z.string()).nullish(),
		summary: z
			.looseObject({
				locales_created: z.number().nullish(),
				translation_keys_created: z.number().nullish(),
				translation_keys_updated: z.number().nullish(),
				translation_keys_unmentioned: z.number().nullish(),
				translations_created: z.number().nullish(),
				translations_updated: z.number().nullish(),
				tags_created: z.number().nullish(),
				translation_keys_ignored: z.number().nullish(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const uploadsProcessingPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
	user: z.looseObject({
		id: z.string(),
		username: z.string(),
		name: z.string().nullable(),
		gravatar_uid: z.string().nullable(),
	}),
	project: z.looseObject({
		id: z.string(),
		name: z.string(),
		main_format: z.string().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	branch: z
		.looseObject({
			name: z.string(),
		})
		.nullish(),
	upload: z.looseObject({
		id: z.string(),
		filename: z.string(),
		format: z.string(),
		state: z.string().nullable(),
		tag: z.string().nullable(),
		tags: z.array(z.string()).nullish(),
		summary: z
			.looseObject({
				locales_created: z.number().nullish(),
				translation_keys_created: z.number().nullish(),
				translation_keys_updated: z.number().nullish(),
				translation_keys_unmentioned: z.number().nullish(),
				translations_created: z.number().nullish(),
				translations_updated: z.number().nullish(),
				tags_created: z.number().nullish(),
				translation_keys_ignored: z.number().nullish(),
			})
			.nullable(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
});

export const testEventPayload = z.looseObject({
	event: z.string(),
	message: z.string(),
	sent_at: z.string().nullish(),
});
