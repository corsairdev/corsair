import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) =>
	/^-?\d+(?:\.\d+)?$/.test(String(value)),
);
// The app also sends empty IDs, for a link that is not set.
const anyId = z.union([z.string(), z.number()]);
// Free-form details and settings hold whatever the person or a client app put there, so they are read as JSON.
const custom = z.record(z.string(), z.json());
// A number this large would be milliseconds, which RescueTime reads as a date thousands of years away.
const when = z.union([
	z.iso.datetime({ offset: true }),
	z
		.number()
		.positive()
		.max(99_999_999_999, { message: 'Send Unix seconds, not milliseconds.' }),
]);
// The key of an entry is its start time and its name, as a list shows it. Characters with a meaning in an address are refused.
const entryKey = z.string().regex(/^\d+(?:\.\d+)?,[^/\\%?#\x00-\x1f\x7f]*$/);
const iso = z.iso.datetime({ offset: true });
const day = z.iso.date();
const seconds = z.number().int().min(1);
// RescueTime names most replies without printing their fields, so a record needs only something in it.
const record = z
	.looseObject({
		id: anyId.nullish(),
		name: z.string().nullish(),
		created_at: z.union([z.string(), z.number()]).nullish(),
	})
	.refine((v) => Object.keys(v).length > 0);
const entry = z
	.looseObject({
		id: anyId.nullish(),
		name: z.string().nullish(),
		start_time: anyId.nullish(),
		duration: z.number().nullish(),
		extra: custom.nullish(),
	})
	.refine((v) => Object.keys(v).length > 0);

export const rescuetimeEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'users.update': z.strictObject({
		id: segment.describe('Your user ID, from users.me.'),
		body: z.strictObject({
			user: z
				.strictObject({
					time_zone: z
						.string()
						.optional()
						.describe('Time zone name, such as America/New_York.'),
					week_start_day: z
						.union([z.literal(0), z.literal(1)])
						.optional()
						.describe('0 for Sunday, 1 for Monday.'),
					display_name: z.string().optional(),
					send_stats_email: z
						.boolean()
						.optional()
						.describe('Get the weekly stats email.'),
					alert_emails: z.boolean().optional().describe('Get alert emails.'),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'users.getSettings': z.strictObject({
		setting_id: z.number().int().optional().describe('Get only this setting.'),
	}),
	'users.updateSettings': z.strictObject({
		body: z.strictObject({
			settings: z
				.array(z.tuple([z.number().int(), z.json()]))
				.min(1)
				.describe('Pairs of setting ID and value, such as [[44,"1"]].'),
		}),
	}),
	'users.listIgnoredActivities': z.strictObject({}),
	'users.ignoreActivity': z.strictObject({
		body: z
			.strictObject({
				id: z
					.number()
					.int()
					.optional()
					.describe('ID of the activity. Send this, the name, or both.'),
				name: z
					.string()
					.min(1)
					.optional()
					.describe('Exact name of the activity, capitals included.'),
			})
			.refine((b) => b.id !== undefined || b.name !== undefined, {
				message: 'Name the activity by ID or name.',
			}),
	}),
	'users.ignoreAndDeleteActivity': z.strictObject({
		body: z
			.strictObject({
				id: z
					.number()
					.int()
					.optional()
					.describe('ID of the activity. Send this, the name, or both.'),
				name: z
					.string()
					.min(1)
					.optional()
					.describe('Exact name of the activity, capitals included.'),
			})
			.refine((b) => b.id !== undefined || b.name !== undefined, {
				message: 'Name the activity by ID or name.',
			}),
	}),
	'users.unignoreActivity': z.strictObject({
		body: z
			.strictObject({
				id: z
					.number()
					.int()
					.optional()
					.describe('ID of the activity. Send this, the name, or both.'),
				name: z
					.string()
					.min(1)
					.optional()
					.describe('Exact name of the activity, capitals included.'),
			})
			.refine((b) => b.id !== undefined || b.name !== undefined, {
				message: 'Name the activity by ID or name.',
			}),
	}),
	'accounts.get': z.strictObject({}),
	'accounts.update': z.strictObject({
		id: segment.describe('Account ID, from accounts.get.'),
		body: z.strictObject({
			account: z
				.strictObject({
					window_titles_enabled: z
						.literal(false)
						.optional()
						.describe('false stops recording window titles.'),
					global_ignore_entity_kind_adult: z
						.literal(true)
						.optional()
						.describe('true leaves adult content out of the log.'),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'accounts.startRecording': z.strictObject({
		id: segment.describe('Account ID, from accounts.get.'),
		body: z.strictObject({
			account: z
				.strictObject({
					window_titles_enabled: z
						.literal(true)
						.optional()
						.describe('true starts recording the title of every window.'),
					global_ignore_entity_kind_adult: z
						.literal(false)
						.optional()
						.describe('false starts recording adult content.'),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'accounts.setBeta': z.strictObject({
		body: z.strictObject({ opt: z.enum(['in', 'out']) }),
	}),
	'organizations.get': z.strictObject({}),
	'organizations.listTeams': z.strictObject({}),
	'organizations.listManagedTeams': z.strictObject({}),
	'organizations.listManagedUsers': z.strictObject({}),
	'organizations.listTeamMembers': z.strictObject({
		team_id: segment.describe('Team ID, from organizations.listManagedTeams.'),
	}),
	'extraWork.list': z.strictObject({
		date: day
			.optional()
			.describe('One whole day in your time zone, such as 2026-04-15.'),
		start_time: when
			.optional()
			.describe('Start of the period. Today if you name no period.'),
		end_time: when
			.optional()
			.describe(
				'End of the period. The end of the start day if you leave it out.',
			),
	}),
	'extraWork.create': z.strictObject({
		body: z.strictObject({
			labeled_time_extra_work: z.strictObject({
				name: z.string().min(1).describe('Such as meeting or recharge.'),
				start_time: when,
				duration: seconds.describe('Length in seconds.'),
				extra: custom.optional().describe('Details, such as {"notes":"…"}.'),
			}),
		}),
	}),
	'extraWork.update': z.strictObject({
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
		body: z.strictObject({
			labeled_time_extra_work: z
				.strictObject({
					duration: seconds.optional(),
					extra: custom.optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'extraWork.remove': z.strictObject({
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
	}),
	'offlineTime.list': z.strictObject({
		kind: z
			.enum(['focus', 'meeting', 'other'])
			.describe('What the time was: focused work, a meeting or anything else.'),
		date: day
			.optional()
			.describe('One whole day in your time zone, such as 2026-04-15.'),
		start_time: when
			.optional()
			.describe('Start of the period. Today if you name no period.'),
		end_time: when
			.optional()
			.describe(
				'End of the period. The end of the start day if you leave it out.',
			),
	}),
	'offlineTime.get': z.strictObject({
		kind: z
			.enum(['focus', 'meeting', 'other'])
			.describe('What the time was: focused work, a meeting or anything else.'),
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
	}),
	'offlineTime.add': z.strictObject({
		kind: z
			.enum(['focus', 'meeting', 'other'])
			.describe('What the time was: focused work, a meeting or anything else.'),
		start_time: iso.describe(
			'Start with a time zone, such as 2026-04-15T14:00:00-07:00.',
		),
		duration: seconds.describe('Length in seconds.'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Name of the entry, such as Client Review.'),
	}),
	'offlineTime.update': z.strictObject({
		kind: z
			.enum(['focus', 'meeting', 'other'])
			.describe('What the time was: focused work, a meeting or anything else.'),
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
		duration: seconds.optional(),
		extra: custom.optional(),
	}),
	'offlineTime.remove': z.strictObject({
		kind: z
			.enum(['focus', 'meeting', 'other'])
			.describe('What the time was: focused work, a meeting or anything else.'),
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
	}),
	'timeline.getDay': z.strictObject({ date: day }),
	'timeline.removeRange': z.strictObject({
		body: z
			.strictObject({
				start_time: iso.describe(
					'Start with a time zone, such as 2026-04-15T09:00:00-07:00.',
				),
				end_time: iso.describe('End with a time zone.'),
			})
			.refine((b) => +new Date(b.start_time) < +new Date(b.end_time), {
				message: 'The end must be after the start.',
			}),
	}),
	'dailySummaries.list': z.strictObject({
		start_date: day,
		end_date: day,
		verbose: z.boolean().optional().describe('Get every number of the day.'),
	}),
	'focus.startSession': z.strictObject({
		body: z.strictObject({
			duration: seconds
				.optional()
				.describe('Length in seconds. Your usual length if you leave it out.'),
			is_timer: z
				.boolean()
				.optional()
				.describe('Count up without an end instead of down.'),
			label_name: z.string().optional().describe('What you work on.'),
			location_name: z.string().optional(),
			block_apps_sites: z
				.boolean()
				.optional()
				.describe(
					'Block distracting apps and sites. RescueTime blocks them if you leave it out.',
				),
			block_comms: z
				.boolean()
				.optional()
				.describe('Also block communication apps.'),
			v2_project_id: z
				.number()
				.int()
				.optional()
				.describe('Project to log the time on, from projects.list.'),
			task_id: z.number().int().optional().describe('Task to log the time on.'),
		}),
	}),
	'focus.startStrictSession': z.strictObject({
		body: z.strictObject({
			duration: z
				.number()
				.int()
				.min(1)
				.max(28800)
				.describe('Length in seconds, at most 28800.'),
			label_name: z.string().optional().describe('What you work on.'),
			location_name: z.string().optional(),
			block_apps_sites: z
				.boolean()
				.optional()
				.describe(
					'Block distracting apps and sites. RescueTime blocks them if you leave it out.',
				),
			block_comms: z
				.boolean()
				.optional()
				.describe('Also block communication apps.'),
			v2_project_id: z
				.number()
				.int()
				.optional()
				.describe('Project to log the time on, from projects.list.'),
			task_id: z.number().int().optional().describe('Task to log the time on.'),
		}),
	}),
	'focus.startZone': z.strictObject({
		body: z.strictObject({
			duration: seconds
				.optional()
				.describe('Length in seconds. 15 minutes if you leave it out.'),
			block_apps_sites: z
				.boolean()
				.optional()
				.describe('Block distracting apps and sites.'),
		}),
	}),
	'focus.extendSession': z.strictObject({
		body: z.strictObject({
			new_duration: z
				.number()
				.int()
				.min(1)
				.max(28800)
				.describe('New total length in seconds.'),
		}),
	}),
	'focus.stopSession': z.strictObject({}),
	'focus.clear': z.strictObject({}),
	'focus.getState': z.strictObject({}),
	'focus.countBuddies': z.strictObject({}),
	'focusSessions.list': z.strictObject({
		date: day
			.optional()
			.describe('One whole day in your time zone, such as 2026-04-15.'),
		start_time: when
			.optional()
			.describe('Start of the period. Today if you name no period.'),
		end_time: when
			.optional()
			.describe(
				'End of the period. The end of the start day if you leave it out.',
			),
		timer_completed: z
			.boolean()
			.optional()
			.describe('Send false to include timers that still run.'),
	}),
	'focusSessions.create': z.strictObject({
		body: z.strictObject({
			labeled_time_focus_session: z.strictObject({
				start_time: when,
				duration: seconds.describe('Length in seconds.'),
				name: z.string().optional(),
				extra: custom
					.optional()
					.describe('Details, such as project_id, task_id or location_name.'),
			}),
		}),
	}),
	'focusSessions.update': z.strictObject({
		id: segment.describe('Start time of the session, as the list returned it.'),
		body: z.strictObject({
			labeled_time_focus_session: z
				.strictObject({
					duration: seconds.optional(),
					extra: custom.optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'focusSessions.complete': z.strictObject({
		body: z.strictObject({
			id: anyId.describe('Start time of the session, as the list returned it.'),
			completed: z
				.boolean()
				.optional()
				.describe('false marks it as not completed.'),
			mobile_distractions: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How often the phone distracted you.'),
		}),
	}),
	'focusSessions.setDistractions': z.strictObject({
		body: z.strictObject({
			id: anyId.describe('Start time of the session, as the list returned it.'),
			mobile_distractions: z.number().int().min(0),
		}),
	}),
	'focusSessions.setLocation': z.strictObject({
		body: z.strictObject({
			id: anyId.describe('Start time of the session, as the list returned it.'),
			location_name: z.string(),
		}),
	}),
	'focusSessions.remove': z.strictObject({
		id: segment.describe('Start time of the session, as the list returned it.'),
	}),
	'projects.list': z.strictObject({
		include_teams: z
			.boolean()
			.optional()
			.describe('Also include those of your organization.'),
	}),
	'projects.get': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			v2_project: z.strictObject({
				name: z.string().min(1),
				timesheets_client_id: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Client, from clients.list.'),
				billable: z.boolean().optional(),
				rate: z.number().min(0).optional().describe('Billing rate.'),
				currency: z.string().optional().describe('Currency code, such as USD.'),
				target_seconds: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Planned time in seconds.'),
				target_start_time: iso.optional(),
				target_end_time: iso.optional(),
				details: z
					.looseObject({
						notes: z.array(z.string()).optional(),
						color: z.string().optional(),
					})
					.optional()
					.describe('Notes, and a hex color such as #3f77f6.'),
			}),
			personal: z
				.boolean()
				.optional()
				.describe("true keeps it yours instead of your organization's."),
		}),
	}),
	'projects.update': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({
			v2_project: z
				.strictObject({
					name: z.string().min(1).optional(),
					timesheets_client_id: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe('Client, from clients.list.'),
					billable: z.boolean().optional(),
					rate: z.number().min(0).optional().describe('Billing rate.'),
					currency: z
						.string()
						.optional()
						.describe('Currency code, such as USD.'),
					target_seconds: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Planned time in seconds.'),
					target_start_time: iso.optional(),
					target_end_time: iso.optional(),
					details: z
						.looseObject({
							notes: z.array(z.string()).optional(),
							color: z.string().optional(),
						})
						.optional()
						.describe('Notes, and a hex color such as #3f77f6.'),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'projects.archive': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
	}),
	'projects.restore': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
	}),
	'projects.remove': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
	}),
	'projects.assignTeams': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({
			team_ids: z
				.array(z.number().int())
				.describe('All team IDs that should have it.'),
		}),
	}),
	'projects.assignUsers': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({
			user_ids: z
				.array(z.number().int())
				.describe('All user IDs that should have it.'),
		}),
	}),
	'tasks.list': z.strictObject({
		include_teams: z
			.boolean()
			.optional()
			.describe('Also include those of your organization.'),
	}),
	'tasks.get': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
	}),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			task: z.strictObject({
				name: z.string().min(1),
				billable: z.boolean().optional(),
				rate: z.number().min(0).optional().describe('Billing rate.'),
				currency: z.string().optional().describe('Currency code, such as USD.'),
				details: z.looseObject({ notes: z.string().optional() }).optional(),
			}),
			personal: z
				.boolean()
				.optional()
				.describe("true keeps it yours instead of your organization's."),
		}),
	}),
	'tasks.update': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
		body: z.strictObject({
			task: z
				.strictObject({
					name: z.string().min(1).optional(),
					billable: z.boolean().optional(),
					rate: z.number().min(0).optional().describe('Billing rate.'),
					currency: z
						.string()
						.optional()
						.describe('Currency code, such as USD.'),
					details: z.looseObject({ notes: z.string().optional() }).optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'tasks.archive': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
	}),
	'tasks.restore': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
	}),
	'tasks.remove': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
	}),
	'tasks.assignTeams': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
		body: z.strictObject({
			team_ids: z
				.array(z.number().int())
				.describe('All team IDs that should have it.'),
		}),
	}),
	'tasks.assignUsers': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
		body: z.strictObject({
			user_ids: z
				.array(z.number().int())
				.describe('All user IDs that should have it.'),
		}),
	}),
	'clients.list': z.strictObject({
		include_teams: z
			.boolean()
			.optional()
			.describe('Also include those of your organization.'),
	}),
	'clients.get': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
	}),
	'clients.create': z.strictObject({
		body: z.strictObject({
			timesheets_client: z.strictObject({
				name: z.string().min(1),
				billable: z.boolean().optional(),
				rate: z.number().min(0).optional().describe('Billing rate.'),
				currency: z.string().optional().describe('Currency code, such as USD.'),
				target_seconds: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Planned time in seconds.'),
				target_start_time: iso.optional(),
				target_end_time: iso.optional(),
				details: z.looseObject({ notes: z.string().optional() }).optional(),
			}),
			personal: z
				.boolean()
				.optional()
				.describe("true keeps it yours instead of your organization's."),
		}),
	}),
	'clients.update': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
		body: z.strictObject({
			timesheets_client: z
				.strictObject({
					name: z.string().min(1).optional(),
					billable: z.boolean().optional(),
					rate: z.number().min(0).optional().describe('Billing rate.'),
					currency: z
						.string()
						.optional()
						.describe('Currency code, such as USD.'),
					target_seconds: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Planned time in seconds.'),
					target_start_time: iso.optional(),
					target_end_time: iso.optional(),
					details: z.looseObject({ notes: z.string().optional() }).optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'clients.archive': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
	}),
	'clients.restore': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
	}),
	'clients.remove': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
	}),
	'clients.assignTeams': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
		body: z.strictObject({
			team_ids: z
				.array(z.number().int())
				.describe('All team IDs that should have it.'),
		}),
	}),
	'clients.assignUsers': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
		body: z.strictObject({
			user_ids: z
				.array(z.number().int())
				.describe('All user IDs that should have it.'),
		}),
	}),
	'projects.addTask': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({ task_id: z.number().int() }),
	}),
	'projects.createTask': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({
			task: z.strictObject({
				name: z.string().min(1),
				details: custom.optional(),
			}),
		}),
	}),
	'projects.removeTask': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
		body: z.strictObject({ task_id: z.number().int() }),
	}),
	'projects.removeClient': z.strictObject({
		id: segment.describe('Project ID, from projects.list.'),
	}),
	'tasks.linkProject': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
		body: z.strictObject({ project_id: z.number().int() }),
	}),
	'tasks.unlinkProject': z.strictObject({
		id: segment.describe('Task ID, from tasks.list.'),
		body: z.strictObject({ v2_project_id: z.number().int() }),
	}),
	'clients.linkProject': z.strictObject({
		id: segment.describe('Client ID, from clients.list.'),
		body: z.strictObject({ project_id: z.number().int() }),
	}),
	'projectTimes.list': z.strictObject({
		date: day.optional().describe('One whole day in your time zone.'),
		start_time: iso.optional(),
		end_time: iso.optional(),
		job_id: anyId.optional().describe('From the earlier reply.'),
	}),
	'projectTimes.create': z.strictObject({
		body: z
			.strictObject({
				project_id: z.number().int(),
				task_id: z
					.number()
					.int()
					.optional()
					.describe(
						'Task on the project. The project itself if you leave it out.',
					),
				start_time: iso,
				end_time: iso,
				extra: custom.optional(),
			})
			.refine((b) => +new Date(b.start_time) < +new Date(b.end_time), {
				message: 'The end must be after the start.',
			}),
	}),
	'projectTimes.replace': z.strictObject({
		body: z
			.strictObject({
				original_project_id: z.number().int(),
				original_start_time: iso.describe('Start of the entry to replace.'),
				original_task_id: z.number().int().optional(),
				project_id: z.number().int(),
				task_id: z
					.number()
					.int()
					.optional()
					.describe(
						'Task on the project. The project itself if you leave it out.',
					),
				start_time: iso,
				end_time: iso,
				comment: z.string().optional(),
			})
			.refine((b) => +new Date(b.start_time) < +new Date(b.end_time), {
				message: 'The end must be after the start.',
			}),
	}),
	'projectTimes.merge': z.strictObject({
		body: z.strictObject({
			project_id: z.number().int(),
			task_id: z
				.number()
				.int()
				.optional()
				.describe(
					'Task on the project. The project itself if you leave it out.',
				),
			start_time: iso.describe('Start of the first entry.'),
			merge_start_time: iso.describe('Start of the second entry.'),
			merge_end_time: iso.describe('End of the second entry.'),
		}),
	}),
	'projectTimes.split': z.strictObject({
		body: z
			.strictObject({
				project_id: z.number().int(),
				task_id: z
					.number()
					.int()
					.optional()
					.describe(
						'Task on the project. The project itself if you leave it out.',
					),
				start_time: iso.describe('Start of the entry.'),
				end_time: iso.describe('End of the entry.'),
				split_project_id: z.number().int(),
				split_task_id: z.number().int().optional(),
				split_start_time: iso,
				split_end_time: iso,
			})
			.refine((b) => +new Date(b.start_time) < +new Date(b.end_time), {
				message: 'The end must be after the start.',
			}),
	}),
	'projectTimes.remove': z.strictObject({
		id: entryKey.describe(
			'Key of the entry, exactly as it was returned. An entry whose name holds a slash, a backslash or one of % ? # can only be changed in RescueTime.',
		),
	}),
	'projectTimes.listUnreviewedDays': z.strictObject({}),
	'projectTimes.removeDrafts': z.strictObject({ date: day }),
	'finalizedDays.list': z.strictObject({}),
	'finalizedDays.listRange': z.strictObject({
		start_date: day,
		end_date: day,
		member_id: z
			.number()
			.int()
			.optional()
			.describe('User you manage, from organizations.listManagedUsers.'),
	}),
	'finalizedDays.set': z.strictObject({
		body: z.strictObject({
			date: day,
			finalized: z.boolean().describe('true locks the day, false opens it.'),
		}),
	}),
	'calendar.listEvents': z.strictObject({
		date: day.optional().describe('One whole day in your time zone.'),
		dt_start: iso.optional(),
		dt_end: iso.optional(),
	}),
	'calendar.listMeetings': z.strictObject({
		date: day.optional().describe('One whole day in your time zone.'),
		dt_start: iso.optional(),
		dt_end: iso.optional(),
	}),
	'calendar.getEvent': z.strictObject({
		id: segment.describe('Event ID, from calendar.listEvents.'),
	}),
	'categories.list': z.strictObject({}),
	'categories.get': z.strictObject({
		id: segment.describe('ID, from categories.list.'),
	}),
	'overviews.list': z.strictObject({}),
	'overviews.get': z.strictObject({
		id: segment.describe('ID, from overviews.list.'),
	}),
	'taxonomies.list': z.strictObject({}),
	'taxonomies.get': z.strictObject({
		id: segment.describe('ID, from taxonomies.list.'),
	}),
	'taxonomies.getTree': z.strictObject({}),
	'productivities.list': z.strictObject({}),
	'deviceTypes.list': z.strictObject({}),
	'overrides.list': z.strictObject({}),
	'overrides.get': z.strictObject({
		id: segment.describe('Override ID, from overrides.list.'),
	}),
	'overrides.set': z.strictObject({
		body: z.strictObject({
			profile_entity: z
				.strictObject({
					entity_id: z.number().int().describe('ID of the app or site.'),
					sub_entity_id: z
						.number()
						.int()
						.optional()
						.describe(
							'ID of a document or page in it, or -1 for the app or site itself.',
						),
					category_id: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe('Category for the app or site, from categories.list.'),
					score: z
						.number()
						.int()
						.min(-2)
						.max(2)
						.nullable()
						.optional()
						.describe(
							'2 is very productive, 0 neutral and -2 very distracting.',
						),
				})
				.refine((b) => b.category_id !== undefined || b.score !== undefined, {
					message: 'Send a category or a score.',
				}),
		}),
	}),
	'overrides.update': z.strictObject({
		id: segment.describe('Override ID, from overrides.list.'),
		body: z.strictObject({
			profile_entity: z
				.strictObject({
					category_id: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe('Category for the app or site, from categories.list.'),
					score: z
						.number()
						.int()
						.min(-2)
						.max(2)
						.nullable()
						.optional()
						.describe(
							'2 is very productive, 0 neutral and -2 very distracting.',
						),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'overrides.remove': z.strictObject({
		id: segment.describe('Override ID, from overrides.list.'),
	}),
	'alerts.list': z.strictObject({}),
	'alerts.create': z.strictObject({
		body: z.strictObject({
			alert: z.strictObject({
				taxonomy_id: z
					.number()
					.int()
					.describe('What kind of thing to measure, from taxonomies.list.'),
				taxon_id: z
					.number()
					.int()
					.describe('Which item of that kind, such as a category ID.'),
				amount: z
					.number()
					.positive()
					.describe('Limit in hours, such as 0.5 for 30 minutes.'),
				schedule_id: z
					.number()
					.int()
					.optional()
					.describe('When it applies, from schedules.list. 0 means always.'),
				is_blocking: z
					.literal(0)
					.default(0)
					.describe(
						'0 blocks nothing. alerts.createBlocking makes an alert that blocks.',
					),
				via_client: z
					.boolean()
					.optional()
					.describe('Show it in the RescueTime app.'),
				via_email: z
					.literal(false)
					.default(false)
					.describe('Email comes from alerts.createBlocking.'),
				message: z.string().optional(),
				display_name: z.string().optional(),
			}),
		}),
	}),
	'alerts.createBlocking': z.strictObject({
		body: z.strictObject({
			alert: z
				.strictObject({
					taxonomy_id: z
						.number()
						.int()
						.describe('What kind of thing to measure, from taxonomies.list.'),
					taxon_id: z
						.number()
						.int()
						.describe('Which item of that kind, such as a category ID.'),
					amount: z
						.number()
						.positive()
						.describe('Limit in hours, such as 0.5 for 30 minutes.'),
					schedule_id: z
						.number()
						.int()
						.optional()
						.describe('When it applies, from schedules.list. 0 means always.'),
					is_blocking: z
						.number()
						.int()
						.optional()
						.describe(
							'0 blocks nothing. A positive number blocks for that many minutes, a negative one until the end of the schedule or day.',
						),
					via_client: z
						.boolean()
						.optional()
						.describe('Show it in the RescueTime app.'),
					via_email: z.boolean().optional().describe('Email it to you.'),
					message: z.string().optional(),
					display_name: z.string().optional(),
				})
				.refine(
					(b) =>
						(b.is_blocking !== undefined && b.is_blocking !== 0) ||
						b.via_email === true,
					{
						message: 'Choose blocking or email. alerts.create is for the rest.',
					},
				),
		}),
	}),
	'alerts.updateBlocking': z.strictObject({
		id: segment.describe('Alert ID, from alerts.list.'),
		body: z.strictObject({
			alert: z
				.strictObject({
					taxonomy_id: z
						.number()
						.int()
						.optional()
						.describe('What kind of thing to measure, from taxonomies.list.'),
					taxon_id: z
						.number()
						.int()
						.optional()
						.describe('Which item of that kind, such as a category ID.'),
					amount: z
						.number()
						.positive()
						.optional()
						.describe('Limit in hours, such as 0.5 for 30 minutes.'),
					schedule_id: z
						.number()
						.int()
						.optional()
						.describe('When it applies, from schedules.list. 0 means always.'),
					is_blocking: z
						.number()
						.int()
						.optional()
						.describe(
							'0 blocks nothing. A positive number blocks for that many minutes, a negative one until the end of the schedule or day.',
						),
					via_client: z
						.boolean()
						.optional()
						.describe('Show it in the RescueTime app.'),
					via_email: z.boolean().optional().describe('Email it to you.'),
					message: z.string().optional(),
					display_name: z.string().optional(),
				})
				.refine(
					(b) =>
						(b.is_blocking !== undefined && b.is_blocking !== 0) ||
						b.via_email === true,
					{
						message: 'Choose blocking or email. alerts.create is for the rest.',
					},
				),
		}),
	}),
	'alerts.update': z.strictObject({
		id: segment.describe('Alert ID, from alerts.list.'),
		body: z.strictObject({
			alert: z
				.strictObject({
					taxonomy_id: z
						.number()
						.int()
						.optional()
						.describe('What kind of thing to measure, from taxonomies.list.'),
					taxon_id: z
						.number()
						.int()
						.optional()
						.describe('Which item of that kind, such as a category ID.'),
					amount: z
						.number()
						.positive()
						.optional()
						.describe('Limit in hours, such as 0.5 for 30 minutes.'),
					schedule_id: z
						.number()
						.int()
						.optional()
						.describe('When it applies, from schedules.list. 0 means always.'),
					is_blocking: z
						.literal(0)
						.optional()
						.describe(
							'0 blocks nothing. alerts.createBlocking makes an alert that blocks.',
						),
					via_client: z
						.boolean()
						.optional()
						.describe('Show it in the RescueTime app.'),
					via_email: z
						.literal(false)
						.optional()
						.describe('Email comes from alerts.createBlocking.'),
					message: z.string().optional(),
					display_name: z.string().optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'alerts.remove': z.strictObject({
		id: segment.describe('Alert ID, from alerts.list.'),
	}),
	'goals.list': z.strictObject({}),
	'goals.create': z.strictObject({
		body: z.strictObject({
			goal: z.strictObject({
				taxonomy_id: z
					.number()
					.int()
					.describe('What kind of thing to measure, from taxonomies.list.'),
				taxon_id: z
					.number()
					.int()
					.describe('Which item of that kind, such as a category ID.'),
				is_more: z.boolean().describe('true for more of this, false for less.'),
				amount_seconds: z.number().int().min(0).describe('Target in seconds.'),
				schedule_id: z
					.number()
					.int()
					.optional()
					.describe('When it applies, from schedules.list. 0 means always.'),
				is_dynamic: z
					.boolean()
					.optional()
					.describe('Let RescueTime adjust the target.'),
				description: z.string().optional(),
				alert_params: z
					.strictObject({
						taxonomy_id: z
							.number()
							.int()
							.optional()
							.describe('What kind of thing to measure, from taxonomies.list.'),
						taxon_id: z
							.number()
							.int()
							.optional()
							.describe('Which item of that kind, such as a category ID.'),
						amount: z
							.number()
							.positive()
							.optional()
							.describe('Limit in hours, such as 0.5 for 30 minutes.'),
						schedule_id: z
							.number()
							.int()
							.optional()
							.describe(
								'When it applies, from schedules.list. 0 means always.',
							),
						is_blocking: z
							.literal(0)
							.default(0)
							.describe(
								'0 blocks nothing. alerts.createBlocking makes an alert that blocks.',
							),
						via_client: z
							.boolean()
							.optional()
							.describe('Show it in the RescueTime app.'),
						via_email: z
							.literal(false)
							.default(false)
							.describe('Email comes from alerts.createBlocking.'),
						message: z.string().optional(),
						display_name: z.string().optional(),
					})
					.optional()
					.describe(
						'An alert to create or attach with the goal. It blocks nothing and sends no email.',
					),
			}),
		}),
	}),
	'goals.update': z.strictObject({
		id: segment.describe('Goal ID, from goals.list.'),
		body: z.strictObject({
			goal: z
				.strictObject({
					taxonomy_id: z
						.number()
						.int()
						.optional()
						.describe('What kind of thing to measure, from taxonomies.list.'),
					taxon_id: z
						.number()
						.int()
						.optional()
						.describe('Which item of that kind, such as a category ID.'),
					is_more: z
						.boolean()
						.optional()
						.describe('true for more of this, false for less.'),
					amount_seconds: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Target in seconds.'),
					schedule_id: z
						.number()
						.int()
						.optional()
						.describe('When it applies, from schedules.list. 0 means always.'),
					is_dynamic: z
						.boolean()
						.optional()
						.describe('Let RescueTime adjust the target.'),
					description: z.string().optional(),
					alert_params: z
						.strictObject({
							taxonomy_id: z
								.number()
								.int()
								.optional()
								.describe(
									'What kind of thing to measure, from taxonomies.list.',
								),
							taxon_id: z
								.number()
								.int()
								.optional()
								.describe('Which item of that kind, such as a category ID.'),
							amount: z
								.number()
								.positive()
								.optional()
								.describe('Limit in hours, such as 0.5 for 30 minutes.'),
							schedule_id: z
								.number()
								.int()
								.optional()
								.describe(
									'When it applies, from schedules.list. 0 means always.',
								),
							is_blocking: z
								.literal(0)
								.default(0)
								.describe(
									'0 blocks nothing. alerts.createBlocking makes an alert that blocks.',
								),
							via_client: z
								.boolean()
								.optional()
								.describe('Show it in the RescueTime app.'),
							via_email: z
								.literal(false)
								.default(false)
								.describe('Email comes from alerts.createBlocking.'),
							message: z.string().optional(),
							display_name: z.string().optional(),
						})
						.optional()
						.describe(
							'An alert to create or attach with the goal. It blocks nothing and sends no email.',
						),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'goals.remove': z.strictObject({
		id: segment.describe('Goal ID, from goals.list.'),
	}),
	'schedules.list': z.strictObject({}),
	'schedules.create': z.strictObject({
		body: z.strictObject({
			schedule: z.strictObject({
				name: z.string().min(1),
				schedule_times: z
					.array(
						z.strictObject({
							day: z
								.number()
								.int()
								.min(0)
								.max(6)
								.describe('0 is Sunday, 6 is Saturday.'),
							start_hour: z.number().int().min(0).max(23),
							end_hour: z.number().int().min(0).max(23),
						}),
					)
					.min(1),
			}),
		}),
	}),
	'schedules.update': z.strictObject({
		id: segment.describe('Schedule ID, from schedules.list.'),
		body: z.strictObject({
			schedule: z
				.strictObject({
					name: z.string().min(1).optional(),
					schedule_times: z
						.array(
							z.strictObject({
								day: z
									.number()
									.int()
									.min(0)
									.max(6)
									.describe('0 is Sunday, 6 is Saturday.'),
								start_hour: z.number().int().min(0).max(23),
								end_hour: z.number().int().min(0).max(23),
							}),
						)
						.min(1)
						.optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'schedules.remove': z.strictObject({
		id: segment.describe('Schedule ID, from schedules.list.'),
	}),
	'notifications.list': z.strictObject({
		filter: z.enum(['read', 'unread']).optional(),
	}),
	'notifications.count': z.strictObject({}),
	'notifications.get': z.strictObject({
		id: segment.describe('Notification ID, from notifications.list.'),
	}),
	'notifications.create': z.strictObject({
		body: z.strictObject({
			web_notification: z.strictObject({
				content: z.strictObject({
					subject: z.string().min(1),
					body: z.string().optional(),
					cta_url: z
						.url({ protocol: /^https?$/ })
						.optional()
						.describe('Where the button leads.'),
					cta_text: z.string().optional().describe('Text on the button.'),
					tags: z.array(z.string()).optional(),
				}),
			}),
		}),
	}),
	'notifications.mark': z.strictObject({
		id: segment.describe('Notification ID, from notifications.list.'),
		body: z.strictObject({
			web_notification: z
				.strictObject({
					read_at: iso
						.nullable()
						.optional()
						.describe('When it was read. null marks it unread.'),
					dismissed_at: iso
						.nullable()
						.optional()
						.describe('When it was dismissed.'),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'notifications.remove': z.strictObject({
		id: segment.describe('Notification ID, from notifications.list.'),
	}),
	'devices.list': z.strictObject({
		all: z.boolean().optional().describe('Every device ever connected.'),
		active_since: iso.optional(),
	}),
	'devices.get': z.strictObject({
		id: segment.describe('Device ID, from devices.list.'),
	}),
	'events.list': z.strictObject({
		event_description: z
			.string()
			.optional()
			.describe('Only this kind of event.'),
	}),
	'events.get': z.strictObject({
		id: segment.describe('Event ID, from events.list.'),
	}),
	'events.create': z.strictObject({
		body: z.strictObject({
			user_client_event: z.strictObject({
				event_description: z
					.string()
					.min(1)
					.describe('Kind of event, such as custom_milestone.'),
				start_time: when.optional().describe('Now if you leave it out.'),
				duration: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Length in seconds.'),
				details: custom.optional(),
			}),
		}),
	}),
	'events.update': z.strictObject({
		id: segment.describe('Event ID, from events.list.'),
		body: z.strictObject({
			user_client_event: z
				.strictObject({
					details: custom.optional(),
					duration: z.number().int().min(0).optional(),
				})
				.refine((b) => Object.values(b).some((v) => v !== undefined)),
		}),
	}),
	'data.query': z.strictObject({
		perspective: z
			.enum(['rank', 'interval'])
			.optional()
			.describe('rank sorts by time spent, interval goes along the calendar.'),
		resolution_time: z
			.enum(['month', 'week', 'day', 'hour', 'minute'])
			.optional()
			.describe('Size of each step with interval. minute means five minutes.'),
		restrict_begin: day.optional().describe('First day.'),
		restrict_end: day.optional().describe('Last day.'),
		restrict_kind: z
			.enum([
				'overview',
				'category',
				'activity',
				'productivity',
				'efficiency',
				'document',
			])
			.optional()
			.describe(
				'What to group by: top-level groups, categories, apps and sites, productivity, or single documents and pages. efficiency only works with interval.',
			),
		restrict_thing: z
			.string()
			.optional()
			.describe(
				'Only this group, category, app or site, by its exact name. A site goes without www.',
			),
		restrict_thingy: z
			.string()
			.optional()
			.describe('Only this document or page inside restrict_thing.'),
		restrict_source_type: z.enum(['computers', 'mobile', 'offline']).optional(),
		restrict_schedule_id: z
			.number()
			.int()
			.optional()
			.describe('Only time inside this schedule, from schedules.list.'),
	}),
	'dailySummaries.listFeed': z.strictObject({}),
	'alerts.listTriggered': z.strictObject({
		alert_id: z.number().int().optional().describe('Only this alert.'),
	}),
	'highlights.list': z.strictObject({}),
	'highlights.create': z.strictObject({
		highlight_date: day,
		description: z.string().min(1).max(255),
		source: z
			.string()
			.optional()
			.describe('Label that groups highlights, such as check-in.'),
	}),
	'focusSessions.listStarted': z.strictObject({}),
	'focusSessions.listEnded': z.strictObject({}),
};
export const rescuetimeEndpointOutputSchemas = {
	'users.me': z.union([
		z
			.array(
				z.looseObject({
					id: anyId,
					email: z.string().nullish(),
					display_name: z.string().nullish(),
					time_zone: z.string().nullish(),
					week_start_day: z.number().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.min(1),
		z.looseObject({
			id: anyId,
			email: z.string().nullish(),
			display_name: z.string().nullish(),
			time_zone: z.string().nullish(),
			week_start_day: z.number().nullish(),
			created_at: z.string().nullish(),
		}),
	]),
	'users.update': z.looseObject({
		id: anyId,
		email: z.string().nullish(),
		display_name: z.string().nullish(),
		time_zone: z.string().nullish(),
		week_start_day: z.number().nullish(),
		created_at: z.string().nullish(),
	}),
	'users.getSettings': z.record(
		z.string(),
		z.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			has_setting: z.boolean().nullish(),
			user_setting: z.json().optional(),
			options: z.json().optional(),
		}),
	),
	'users.updateSettings': z.record(
		z.string(),
		z.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			has_setting: z.boolean().nullish(),
			user_setting: z.json().optional(),
			options: z.json().optional(),
		}),
	),
	'users.listIgnoredActivities': z.looseObject({
		activity: record.nullish(),
		deleting_time: z.boolean().nullish(),
		ignored_activities: z.array(record),
	}),
	'users.ignoreActivity': z.looseObject({
		activity: record.nullish(),
		deleting_time: z.boolean().nullish(),
		ignored_activities: z.array(record),
	}),
	'users.ignoreAndDeleteActivity': z.looseObject({
		activity: record.nullish(),
		deleting_time: z.boolean().nullish(),
		ignored_activities: z.array(record),
	}),
	'users.unignoreActivity': z.looseObject({
		activity: record.nullish(),
		deleting_time: z.boolean().nullish(),
		ignored_activities: z.array(record),
	}),
	'accounts.get': z.union([
		z
			.array(
				z.looseObject({
					id: anyId,
					window_titles_enabled: z.boolean().nullish(),
					global_ignore_entity_kind_adult: z.boolean().nullish(),
				}),
			)
			.min(1),
		z.looseObject({
			id: anyId,
			window_titles_enabled: z.boolean().nullish(),
			global_ignore_entity_kind_adult: z.boolean().nullish(),
		}),
	]),
	'accounts.update': z.looseObject({
		id: anyId,
		window_titles_enabled: z.boolean().nullish(),
		global_ignore_entity_kind_adult: z.boolean().nullish(),
	}),
	'accounts.startRecording': z.looseObject({
		id: anyId,
		window_titles_enabled: z.boolean().nullish(),
		global_ignore_entity_kind_adult: z.boolean().nullish(),
	}),
	'accounts.setBeta': z.looseObject({
		id: anyId,
		window_titles_enabled: z.boolean().nullish(),
		global_ignore_entity_kind_adult: z.boolean().nullish(),
	}),
	'organizations.get': z.array(record),
	'organizations.listTeams': z.array(record),
	'organizations.listManagedTeams': z.array(record),
	'organizations.listManagedUsers': z.array(record),
	'organizations.listTeamMembers': z.array(record),
	'extraWork.list': z.array(entry),
	'extraWork.create': entry,
	'extraWork.update': entry,
	'extraWork.remove': z.null(),
	'offlineTime.list': z.array(entry),
	'offlineTime.get': entry,
	'offlineTime.add': entry,
	'offlineTime.update': entry,
	'offlineTime.remove': z.null(),
	'timeline.getDay': z.looseObject({
		activities: z.array(z.looseObject({})),
		activity_intervals: z.array(z.json()).nullish(),
	}),
	'timeline.removeRange': z.looseObject({
		deleted: z.boolean().nullish(),
		inline: z.boolean().nullish(),
		job_id: anyId.nullish(),
	}),
	'dailySummaries.list': z.array(z.looseObject({})),
	'focus.startSession': record,
	'focus.startStrictSession': record,
	'focus.startZone': record,
	'focus.extendSession': record,
	'focus.stopSession': z.looseObject({
		message: z.string().nullish(),
		focus_session: z.json().optional(),
	}),
	'focus.clear': z.looseObject({ success: z.boolean().nullish() }),
	'focus.getState': z.array(record),
	'focus.countBuddies': z.looseObject({
		focus_buddy_count: z.number(),
		zone_count: z.number().nullish(),
		session_count: z.number().nullish(),
	}),
	'focusSessions.list': z.array(entry),
	'focusSessions.create': entry,
	'focusSessions.update': entry,
	'focusSessions.complete': entry,
	'focusSessions.setDistractions': entry,
	'focusSessions.setLocation': entry,
	'focusSessions.remove': z.null(),
	'projects.list': z.array(record),
	'projects.get': record,
	'projects.create': record,
	'projects.update': record,
	'projects.archive': record,
	'projects.restore': record,
	'projects.remove': z.null(),
	'projects.assignTeams': record,
	'projects.assignUsers': record,
	'tasks.list': z.array(record),
	'tasks.get': record,
	'tasks.create': record,
	'tasks.update': record,
	'tasks.archive': record,
	'tasks.restore': record,
	'tasks.remove': z.null(),
	'tasks.assignTeams': record,
	'tasks.assignUsers': record,
	'clients.list': z.array(record),
	'clients.get': record,
	'clients.create': record,
	'clients.update': record,
	'clients.archive': record,
	'clients.restore': record,
	'clients.remove': z.null(),
	'clients.assignTeams': record,
	'clients.assignUsers': record,
	'projects.addTask': z.looseObject({
		project: record.nullish(),
		task: record.nullish(),
	}),
	'projects.createTask': z.looseObject({
		project: record.nullish(),
		task: record.nullish(),
	}),
	'projects.removeTask': z.looseObject({
		project: record.nullish(),
		task: record.nullish(),
	}),
	'projects.removeClient': z.looseObject({
		project: record.nullish(),
		task: record.nullish(),
	}),
	'tasks.linkProject': record,
	'tasks.unlinkProject': z.looseObject({
		project: record.nullish(),
		task: record.nullish(),
	}),
	'clients.linkProject': record,
	'projectTimes.list': z.looseObject({
		is_complete: z.boolean().nullish(),
		job_id: anyId.nullish(),
		project_times: z.array(entry),
	}),
	'projectTimes.create': entry,
	'projectTimes.replace': entry,
	'projectTimes.merge': entry,
	'projectTimes.split': z.array(entry),
	'projectTimes.remove': z.null(),
	'projectTimes.listUnreviewedDays': z.looseObject({
		unreviewed_days: z.array(z.looseObject({})),
	}),
	'projectTimes.removeDrafts': z.looseObject({ count: z.number().nullish() }),
	'finalizedDays.list': z.array(record),
	'finalizedDays.listRange': z.array(record),
	'finalizedDays.set': record,
	'calendar.listEvents': z.array(record),
	'calendar.listMeetings': z.array(record),
	'calendar.getEvent': record,
	'categories.list': z.array(record),
	'categories.get': record,
	'overviews.list': z.array(record),
	'overviews.get': record,
	'taxonomies.list': z.array(record),
	'taxonomies.get': record,
	'taxonomies.getTree': z.union([
		z.record(z.string(), z.json()).refine((v) => Object.keys(v).length > 0),
		z.array(z.json()),
	]),
	'productivities.list': z.union([
		z.record(z.string(), z.json()).refine((v) => Object.keys(v).length > 0),
		z.array(z.json()),
	]),
	'deviceTypes.list': z.array(record),
	'overrides.list': z.array(record),
	'overrides.get': record,
	'overrides.set': record,
	'overrides.update': record,
	'overrides.remove': z.null(),
	'alerts.list': z.array(record),
	'alerts.create': record,
	'alerts.createBlocking': record,
	'alerts.updateBlocking': record,
	'alerts.update': record,
	'alerts.remove': z.null(),
	'goals.list': z.array(record),
	'goals.create': record,
	'goals.update': record,
	'goals.remove': z.null(),
	'schedules.list': z.array(record),
	'schedules.create': record,
	'schedules.update': record,
	'schedules.remove': z.null(),
	'notifications.list': z.array(record),
	'notifications.count': z.looseObject({
		read: z.number(),
		unread: z.number(),
	}),
	'notifications.get': record,
	'notifications.create': record,
	'notifications.mark': record,
	'notifications.remove': z.null(),
	'devices.list': z.array(record),
	'devices.get': record,
	'events.list': z.array(record),
	'events.get': record,
	'events.create': record,
	'events.update': record,
	'data.query': z.looseObject({
		notes: z.string().nullish(),
		row_headers: z.array(z.string()),
		rows: z.array(z.array(z.json())),
	}),
	'dailySummaries.listFeed': z.array(
		z.looseObject({
			id: anyId,
			date: z.string(),
			productivity_pulse: z.number().nullish(),
			total_hours: z.number().nullish(),
		}),
	),
	'alerts.listTriggered': z.array(record),
	'highlights.list': z.array(record),
	'highlights.create': z.null(),
	'focusSessions.listStarted': z.array(record),
	'focusSessions.listEnded': z.array(record),
};
