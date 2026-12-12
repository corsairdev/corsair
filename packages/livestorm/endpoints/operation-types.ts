// Generated from Livestorm's OpenAPI spec (https://developers.livestorm.co/reference,
// fetched 2026-12-12); livestorm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type LivestormJsonValue =
	| null
	| boolean
	| number
	| string
	| LivestormJsonValue[]
	| { [key: string]: LivestormJsonValue | undefined };

export const LIVESTORM_OPERATION_IDS = [
	'events.addTag',
	'events.create',
	'events.createSession',
	'events.delete',
	'events.get',
	'events.getPerson',
	'events.list',
	'events.listPeople',
	'events.listSessions',
	'events.removeTag',
	'events.replace',
	'events.update',
	'identity.getOrganization',
	'identity.ping',
	'jobs.get',
	'jobs.listTasks',
	'people.get',
	'people.list',
	'people.listAttributes',
	'sessions.delete',
	'sessions.get',
	'sessions.getPerson',
	'sessions.list',
	'sessions.listChatMessages',
	'sessions.listPeople',
	'sessions.listQuestions',
	'sessions.listRecordings',
	'sessions.register',
	'sessions.registerBulk',
	'sessions.removePerson',
	'sessions.removePersonByEmail',
	'sessions.replace',
	'sessions.update',
	'sessions.updatePerson',
	'users.create',
	'users.delete',
	'users.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.list',
] as const;

export type LivestormOperationId = (typeof LIVESTORM_OPERATION_IDS)[number];

export type LivestormBaseResponse = {
	/** ID */
	id?: string | null;
	/** Type */
	type?: string | null;
};

export type LivestormMeta = {
	/** Current zero-based page. */
	current_page?: number | null;
	/** Previous page, or null on the first page. */
	previous_page?: number | null;
	/** Next page, or null on the last page. */
	next_page?: number | null;
	/** Total Record Count */
	record_count?: number | null;
	/** Page Count */
	page_count?: number | null;
	/** Items per page */
	items_per_page?: number | null;
};

export type LivestormOperationInputs = {
	'events.addTag': {
		/** Event ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				/** Tag title */
				title: string;
			};
		};
	};
	'events.create': {
		data: {
			type?: string;
			attributes?: {
				copy_from_event_id?: string;
				owner_id?: string;
				title?: string;
				slug?: string;
				everyone_can_speak?: boolean;
				detailed_registration_page_enabled?: boolean;
				light_registration_page_enabled?: boolean;
				description?: string;
				recording_enabled?: boolean;
				recording_public?: boolean;
				show_in_company_page?: boolean;
				chat_enabled?: boolean;
				questions_enabled?: boolean;
				polls_enabled?: boolean;
			};
			relationships?: {
				sessions?: Array<{
					type?: string;
					attributes?: {
						estimated_started_at?: string;
						timezone?: string;
					};
				}> | null;
			};
		};
	};
	'events.createSession': {
		/** Event ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				estimated_started_at?: string | null;
				timezone?: string | null;
				name?: string | null;
			};
			relationships?: {
				people?: Array<{
					data?: {
						type?: string;
						id?: string;
						role?: string;
					};
				}> | null;
			};
		};
	};
	'events.delete': {
		/** Event ID */
		id: string;
	};
	'events.get': {
		/** Event ID */
		id: string;
		/** Include Related Data */
		include?: Array<'tags'>;
	};
	'events.getPerson': {
		/** Event ID */
		event_id: string;
		/** People ID */
		id: string;
	};
	'events.list': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter Events by title */
		'filter[title]'?: string;
		/** Filter Events by everyone_can_speak */
		'filter[everyone_can_speak]'?: string;
		/** Filter Events by scheduling_status (live, upcoming, on_demand, ended, not_started, draft, cancelled, not_scheduled) */
		'filter[scheduling_status]'?: string;
		/** Filter Events which ‘created_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_since]'?: string;
		/** Filter Events which ‘created_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_until]'?: string;
		/** Filter Events which ‘updated_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_since]'?: string;
		/** Filter Events which ‘updated_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_until]'?: string;
		/** Filter Events by tag title (case-insensitive, comma-separated for multiple tags) */
		'filter[tag]'?: string;
		/** Include Related Data */
		include?: Array<'sessions' | 'tags'>;
	};
	'events.listPeople': {
		/** Event ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter People by role : 'participant', 'team_member' */
		'filter[role]'?: string;
		/** Filter People by their email (exact match) */
		'filter[email]'?: string;
	};
	'events.listSessions': {
		/** Event ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter Sessions by status : 'upcoming', 'live', 'on_demand', 'past', 'past_not_started', 'canceled', 'draft' */
		'filter[status]'?: string;
		/** Filter Sessions which ‘estimated_started_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[date_from]'?: string;
		/** Filter Sessions which ‘estimated_started_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[date_to]'?: string;
		/** Filter Sessions which ‘created_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_since]'?: string;
		/** Filter Sessions which ‘created_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_until]'?: string;
		/** Filter Sessions which ‘updated_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_since]'?: string;
		/** Filter Sessions which ‘updated_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_until]'?: string;
		/** Filter Sessions depending upon if they are breakout room sessions or not */
		'filter[include_breakout_rooms]'?: string;
		/** Include Related Data */
		include?: Array<'event' | 'people'>;
	};
	'events.removeTag': {
		/** Event ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				/** Tag title to remove */
				title: string;
			};
		};
	};
	'events.replace': {
		/** Event ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				owner_id?: string;
				title?: string;
				slug?: string;
				status?: string;
				everyone_can_speak?: boolean;
				detailed_registration_page_enabled?: boolean;
				light_registration_page_enabled?: boolean;
				description?: string;
				recording_enabled?: boolean;
				recording_public?: boolean;
				show_in_company_page?: boolean;
				chat_enabled?: boolean;
				questions_enabled?: boolean;
				polls_enabled?: boolean;
			};
		};
	};
	'events.update': {
		/** Event ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				owner_id?: string;
				title?: string;
				slug?: string;
				status?: string;
				everyone_can_speak?: boolean;
				detailed_registration_page_enabled?: boolean;
				light_registration_page_enabled?: boolean;
				description?: string;
				recording_enabled?: boolean;
				recording_public?: boolean;
				show_in_company_page?: boolean;
				chat_enabled?: boolean;
				questions_enabled?: boolean;
				polls_enabled?: boolean;
			};
		};
	};
	'identity.getOrganization': Record<string, never>;
	'identity.ping': Record<string, never>;
	'jobs.get': {
		/** Job ID */
		id: string;
	};
	'jobs.listTasks': {
		/** Job ID */
		id: string;
		/** Zero-based page index to be returned. */
		'page[number]'?: string;
		/** Maximum number of tasks to return. */
		'page[size]'?: string;
	};
	'people.get': {
		/** People ID */
		id: string;
	};
	'people.list': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter People by role : 'participant', 'team_member' */
		'filter[role]'?: string;
		/** Filter People by their email (exact match) */
		'filter[email]'?: string;
	};
	'people.listAttributes': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Sortable Fields: (-)slug, name, placeholder, created_at, updated_at */
		sort?: string;
		/** Filter PeopleAttributes by builtin */
		'filter[builtin]'?: string;
		/** Filter PeopleAttributes by description */
		'filter[description]'?: string;
		/** Filter PeopleAttributes by name */
		'filter[name]'?: string;
		/** Filter PeopleAttributes by placeholder */
		'filter[placeholder]'?: string;
		/** Filter PeopleAttributes by slug */
		'filter[slug]'?: string;
		/** Filter PeopleAttributes by type (text, email, avatar, url, consent, unique_select, multiple_select) */
		'filter[type]'?: string;
		/** Filter PeopleAttributes by user_id */
		'filter[user_id]'?: string;
	};
	'sessions.delete': {
		/** Session ID */
		id: string;
	};
	'sessions.get': {
		/** Session ID */
		id: string;
		/** Include Related Data */
		include?: Array<
			'event' | 'people' | 'chat_messages' | 'questions' | 'recordings'
		>;
	};
	'sessions.getPerson': {
		/** Session ID */
		session_id: string;
		/** People ID */
		id: string;
	};
	'sessions.list': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter Sessions by status : 'upcoming', 'live', 'on_demand', 'past', 'past_not_started', 'canceled', 'draft' */
		'filter[status]'?: string;
		/** Filter Sessions which ‘estimated_started_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[date_from]'?: string;
		/** Filter Sessions which ‘estimated_started_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[date_to]'?: string;
		/** Filter Sessions which ‘created_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_since]'?: string;
		/** Filter Sessions which ‘created_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_until]'?: string;
		/** Filter Sessions which ‘updated_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_since]'?: string;
		/** Filter Sessions which ‘updated_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_until]'?: string;
		/** Filter Sessions depending upon if they are breakout room sessions or not */
		'filter[include_breakout_rooms]'?: string;
	};
	'sessions.listChatMessages': {
		/** Session ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Include Related Data */
		include?: Array<'people'>;
	};
	'sessions.listPeople': {
		/** Session ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter People by role : 'participant', 'team_member' */
		'filter[role]'?: string;
		/** Filter People that attend or not the Session */
		'filter[attended]'?: boolean;
		/** Filter People by their email (exact match) */
		'filter[email]'?: string;
		/** Filter People which ‘created_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_since]'?: string;
		/** Filter People which ‘created_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[created_until]'?: string;
		/** Filter People which ‘updated_at’ attribute starts from the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_since]'?: string;
		/** Filter People which ‘updated_at’ attribute ends with the given date (expressed as a Unix timestamp or an ISO 8601 date). */
		'filter[updated_until]'?: string;
		/** Include Related Data */
		include?: Array<'event' | 'session'>;
	};
	'sessions.listQuestions': {
		/** Session ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Include Related Data */
		include?: Array<'asker' | 'responder'>;
	};
	'sessions.listRecordings': {
		/** Session ID */
		id: string;
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Time before URL link expires. Accepts values between 3600 and 604800 seconds (1 hour to 7 days), and default to 12 hours if not used */
		'url_expires_in[seconds]'?: string;
	};
	'sessions.register': {
		/** Session ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				fields?: Array<{
					id?: string;
					value?: string;
				}> | null;
				referrer?: string | null;
				utm_source?: string | null;
				utm_medium?: string | null;
				utm_term?: string | null;
				utm_content?: string | null;
				utm_campaign?: string | null;
			};
		};
	};
	'sessions.registerBulk': {
		/** Session ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				tasks?: Array<{
					fields: Array<{
						id?: string;
						value?: string;
					}>;
					referrer?: string | null;
					utm_source?: string | null;
					utm_medium?: string | null;
					utm_term?: string | null;
					utm_content?: string | null;
					utm_campaign?: string | null;
				}>;
			};
		};
	};
	'sessions.removePerson': {
		/** Session ID */
		id: string;
		/** People ID */
		people_id: string;
	};
	'sessions.removePersonByEmail': {
		/** Session ID */
		id: string;
		/** Email */
		'filter[email]': string;
	};
	'sessions.replace': {
		/** Session ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				estimated_started_at?: string | null;
				timezone?: string | null;
				name?: string | null;
			};
		};
	};
	'sessions.update': {
		/** Session ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				estimated_started_at?: string | null;
				timezone?: string | null;
				name?: string | null;
			};
		};
	};
	'sessions.updatePerson': {
		/** Session ID */
		period_id: string;
		/** Contact (Person) ID */
		id: string;
		data: {
			type?: string;
			attributes?: {
				/** Referrer URL */
				referrer?: string | null;
				/** UTM source tracking parameter */
				utm_source?: string | null;
				/** UTM medium tracking parameter */
				utm_medium?: string | null;
				/** UTM term tracking parameter */
				utm_term?: string | null;
				/** UTM content tracking parameter */
				utm_content?: string | null;
				/** UTM campaign tracking parameter */
				utm_campaign?: string | null;
				/** Role of the team member on this session. Team members only. */
				session_role?: 'organizer' | 'moderator' | 'speaker' | 'viewer';
				/** Custom registration fields to update */
				fields?: Array<{
					/** Field slug identifier */
					id: string;
					/** Field value (string or array for multi-select) */
					value?: (string | Array<string>) | null;
				}> | null;
			};
		};
	};
	'users.create': {
		data: {
			type?: string;
			attributes?: {
				email?: string | null;
				role?: 'host' | 'moderator' | null;
			};
		};
	};
	'users.delete': {
		/** User ID */
		id: string;
	};
	'users.list': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter Team Members by pending_invite */
		'filter[pending_invite]'?: string;
		/** Filter People by role : 'host', 'moderator' */
		'filter[role]'?: string;
		/** Filter Team Members by their email (case insensitive) */
		'filter[email]'?: string;
	};
	'webhooks.create': {
		data: {
			type?: string;
			attributes?: {
				url?: string | null;
				event?: string | null;
			};
		};
	};
	'webhooks.delete': {
		/** Webhook ID */
		id: string;
	};
	'webhooks.list': {
		/** Page index to be returned */
		'page[number]'?: string;
		/** Number of record to be returned by page */
		'page[size]'?: string;
		/** Filter Webhooks by event : event.published, event.created, session.started, session.ended, session.created, people.registered, people.attended, people.not_attended, people.watched_replay, job.ended */
		'filter[event]'?: string;
	};
};

export type LivestormOperationOutputs = {
	'events.addTag': {
		data?: {
			/** Tag ID */
			id?: string | null;
			type?: string | null;
			attributes?: {
				/** Tag title */
				title?: string | null;
			} | null;
		} | null;
	};
	'events.create': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						title?: string | null;
						slug?: string | null;
						status?: string | null;
						detailed_registration_page_enabled?: boolean | null;
						light_registration_page_enabled?: boolean | null;
						recording_enabled?: boolean | null;
						recording_public?: boolean | null;
						show_in_company_page?: boolean | null;
						chat_enabled?: boolean | null;
						questions_enabled?: boolean | null;
						polls_enabled?: boolean | null;
						registration_link?: string | null;
						estimated_duration?: number | null;
						registration_page_enabled?: boolean | null;
						everyone_can_speak?: boolean | null;
						description?: string | null;
						language?: string | null;
						published_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						owner?: Record<string, LivestormJsonValue> | null;
						sessions_count?: number | null;
						fields?: Array<{
							id?: string | null;
							type?: string | null;
							order?: number | null;
							required?: boolean | null;
						}> | null;
					} | null;
			  })
			| null;
	};
	'events.createSession': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						event_type_id?: string | null;
						status?: string | null;
						timezone?: string | null;
						name?: string | null;
						room_link?: string | null;
						attendees_count?: number | null;
						duration?: number | null;
						estimated_started_at?: number | null;
						started_at?: number | null;
						ended_at?: number | null;
						canceled_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						registrants_count?: number | null;
					} | null;
			  })
			| null;
	};
	'events.delete': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'events.get': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						title?: string | null;
						slug?: string | null;
						status?: string | null;
						detailed_registration_page_enabled?: boolean | null;
						light_registration_page_enabled?: boolean | null;
						recording_enabled?: boolean | null;
						recording_public?: boolean | null;
						show_in_company_page?: boolean | null;
						chat_enabled?: boolean | null;
						questions_enabled?: boolean | null;
						polls_enabled?: boolean | null;
						registration_link?: string | null;
						estimated_duration?: number | null;
						registration_page_enabled?: boolean | null;
						everyone_can_speak?: boolean | null;
						description?: string | null;
						language?: string | null;
						published_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						owner?: Record<string, LivestormJsonValue> | null;
						sessions_count?: number | null;
						fields?: Array<{
							id?: string | null;
							type?: string | null;
							order?: number | null;
							required?: boolean | null;
						}> | null;
					} | null;
			  })
			| null;
	};
	'events.getPerson': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						role?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
						timezone?: string | null;
						first_name?: string | null;
						last_name?: string | null;
						email?: string | null;
						avatar_link?: string | null;
						registrant_detail?: Record<string, LivestormJsonValue> | null;
					} | null;
			  })
			| null;
	};
	'events.list': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					title?: string | null;
					slug?: string | null;
					status?: string | null;
					detailed_registration_page_enabled?: boolean | null;
					light_registration_page_enabled?: boolean | null;
					recording_enabled?: boolean | null;
					recording_public?: boolean | null;
					show_in_company_page?: boolean | null;
					chat_enabled?: boolean | null;
					questions_enabled?: boolean | null;
					polls_enabled?: boolean | null;
					registration_link?: string | null;
					estimated_duration?: number | null;
					registration_page_enabled?: boolean | null;
					everyone_can_speak?: boolean | null;
					description?: string | null;
					language?: string | null;
					published_at?: number | null;
					created_at?: number | null;
					updated_at?: number | null;
					owner?: Record<string, LivestormJsonValue> | null;
					sessions_count?: number | null;
					fields?: Array<{
						id?: string | null;
						type?: string | null;
						order?: number | null;
						required?: boolean | null;
					}> | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'events.listPeople': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					role?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
					timezone?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					email?: string | null;
					avatar_link?: string | null;
					registrant_detail?: Record<string, LivestormJsonValue> | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'events.listSessions': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					event_type_id?: string | null;
					status?: string | null;
					timezone?: string | null;
					name?: string | null;
					room_link?: string | null;
					attendees_count?: number | null;
					duration?: number | null;
					estimated_started_at?: number | null;
					started_at?: number | null;
					ended_at?: number | null;
					canceled_at?: number | null;
					created_at?: number | null;
					updated_at?: number | null;
					registrants_count?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'events.removeTag': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'events.replace': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						title?: string | null;
						slug?: string | null;
						status?: string | null;
						detailed_registration_page_enabled?: boolean | null;
						light_registration_page_enabled?: boolean | null;
						recording_enabled?: boolean | null;
						recording_public?: boolean | null;
						show_in_company_page?: boolean | null;
						chat_enabled?: boolean | null;
						questions_enabled?: boolean | null;
						polls_enabled?: boolean | null;
						registration_link?: string | null;
						estimated_duration?: number | null;
						registration_page_enabled?: boolean | null;
						everyone_can_speak?: boolean | null;
						description?: string | null;
						language?: string | null;
						published_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						owner?: Record<string, LivestormJsonValue> | null;
						sessions_count?: number | null;
						fields?: Array<{
							id?: string | null;
							type?: string | null;
							order?: number | null;
							required?: boolean | null;
						}> | null;
					} | null;
			  })
			| null;
	};
	'events.update': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						title?: string | null;
						slug?: string | null;
						status?: string | null;
						detailed_registration_page_enabled?: boolean | null;
						light_registration_page_enabled?: boolean | null;
						recording_enabled?: boolean | null;
						recording_public?: boolean | null;
						show_in_company_page?: boolean | null;
						chat_enabled?: boolean | null;
						questions_enabled?: boolean | null;
						polls_enabled?: boolean | null;
						registration_link?: string | null;
						estimated_duration?: number | null;
						registration_page_enabled?: boolean | null;
						everyone_can_speak?: boolean | null;
						description?: string | null;
						language?: string | null;
						published_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						owner?: Record<string, LivestormJsonValue> | null;
						sessions_count?: number | null;
						fields?: Array<{
							id?: string | null;
							type?: string | null;
							order?: number | null;
							required?: boolean | null;
						}> | null;
					} | null;
			  })
			| null;
	};
	'identity.getOrganization': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						name?: string | null;
						slug?: string | null;
						parent_id?: string | null;
					} | null;
			  })
			| null;
	};
	'identity.ping': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						status?: string | null;
						total_items?: number | null;
						total_processed_items?: number | null;
						total_failed?: number | null;
						total_succeeded?: number | null;
					} | null;
			  })
			| null;
	};
	'jobs.listTasks': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				status?: string | null;
				errors?: Array<{
					first_name?: string | null;
					code?: string | null;
					message?: string | null;
				}> | null;
				data?: {
					fields?: Array<
						LivestormBaseResponse & {
							email?: string | null;
						}
					> | null;
				} | null;
				/** Attributes */
				attributes?: {
					status?: string | null;
					errors?: Array<{
						first_name?: string | null;
						code?: string | null;
						message?: string | null;
					}> | null;
					data?: {
						fields?: Array<
							LivestormBaseResponse & {
								email?: string | null;
							}
						> | null;
					} | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'people.get': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						role?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
						timezone?: string | null;
						first_name?: string | null;
						last_name?: string | null;
						email?: string | null;
						avatar_link?: string | null;
					} | null;
			  })
			| null;
	};
	'people.list': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					role?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
					timezone?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					email?: string | null;
					avatar_link?: string | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'people.listAttributes': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					slug?: string | null;
					type?: string | null;
					builtin?: boolean | null;
					name?: string | null;
					placeholder?: string | null;
					description?: string | null;
					user_id?: string | null;
					options?: Array<{
						label?: string | null;
						value?: string | null;
						position?: number | null;
					}> | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.delete': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.get': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						event_type_id?: string | null;
						status?: string | null;
						timezone?: string | null;
						name?: string | null;
						room_link?: string | null;
						attendees_count?: number | null;
						duration?: number | null;
						estimated_started_at?: number | null;
						started_at?: number | null;
						ended_at?: number | null;
						canceled_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						registrants_count?: number | null;
					} | null;
			  })
			| null;
	};
	'sessions.getPerson': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						role?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
						timezone?: string | null;
						first_name?: string | null;
						last_name?: string | null;
						email?: string | null;
						avatar_link?: string | null;
						registrant_detail?: Record<string, LivestormJsonValue> | null;
						messages_count?: number | null;
						questions_count?: number | null;
						votes_count?: number | null;
						up_votes_count?: number | null;
					} | null;
			  })
			| null;
	};
	'sessions.list': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					event_type_id?: string | null;
					status?: string | null;
					timezone?: string | null;
					name?: string | null;
					room_link?: string | null;
					attendees_count?: number | null;
					duration?: number | null;
					estimated_started_at?: number | null;
					started_at?: number | null;
					ended_at?: number | null;
					canceled_at?: number | null;
					created_at?: number | null;
					updated_at?: number | null;
					registrants_count?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.listChatMessages': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					from_guest_speaker?: boolean | null;
					from_team_member?: boolean | null;
					author_id?: string | null;
					text_content?: string | null;
					html_content?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.listPeople': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					role?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
					timezone?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					email?: string | null;
					avatar_link?: string | null;
					registrant_detail?: Record<string, LivestormJsonValue> | null;
					messages_count?: number | null;
					questions_count?: number | null;
					votes_count?: number | null;
					up_votes_count?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.listQuestions': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					question?: string | null;
					session_id?: string | null;
					event_id?: string | null;
					response?: string | null;
					response_orally?: boolean | null;
					responded_at?: number | null;
					created_at?: number | null;
					updated_at?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.listRecordings': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				/** Attributes */
				attributes?: {
					event_id?: string | null;
					session_id?: string | null;
					file_type?: string | null;
					mime_type?: string | null;
					file_size?: number | null;
					file_name?: string | null;
					url?: string | null;
					url_generated_at?: number | null;
					url_expires_in?: number | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'sessions.register': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						role?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
						timezone?: string | null;
						first_name?: string | null;
						last_name?: string | null;
						email?: string | null;
						avatar_link?: string | null;
						registrant_detail?:
							| ({
									/** Participant-specific link for accessing the registered session. */
									connection_link?: string | null;
							  } & Record<string, LivestormJsonValue | undefined>)
							| null;
					} | null;
			  })
			| null;
	};
	'sessions.registerBulk': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						organization_id?: string | null;
						source?: string | null;
						status?: string | null;
						total_items?: number | null;
						total_processed_items?: number | null;
						total_failed?: number | null;
						total_succeeded?: number | null;
						total_tasks?: number | null;
						total_processed_tasks?: number | null;
						total_fail?: number | null;
						total_success?: number | null;
						avatar_link?: string | null;
						input?: Array<{
							fields?: Array<{
								id?: string | null;
								value?: string | null;
							}> | null;
							referrer?: string | null;
							utm_source?: string | null;
							utm_medium?: string | null;
							utm_term?: string | null;
							utm_content?: string | null;
							utm_campaign?: string | null;
						}> | null;
					} | null;
			  })
			| null;
	};
	'sessions.removePerson': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.removePersonByEmail': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.replace': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						event_type_id?: string | null;
						status?: string | null;
						timezone?: string | null;
						name?: string | null;
						room_link?: string | null;
						attendees_count?: number | null;
						duration?: number | null;
						estimated_started_at?: number | null;
						started_at?: number | null;
						ended_at?: number | null;
						canceled_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						registrants_count?: number | null;
					} | null;
			  })
			| null;
	};
	'sessions.update': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						event_type_id?: string | null;
						status?: string | null;
						timezone?: string | null;
						name?: string | null;
						room_link?: string | null;
						attendees_count?: number | null;
						duration?: number | null;
						estimated_started_at?: number | null;
						started_at?: number | null;
						ended_at?: number | null;
						canceled_at?: number | null;
						created_at?: number | null;
						updated_at?: number | null;
						registrants_count?: number | null;
					} | null;
			  })
			| null;
	};
	'sessions.updatePerson': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						/** Role of the person (participant or team_member) */
						role?: string | null;
						/** Creation timestamp */
						created_at?: number | null;
						/** Last update timestamp */
						updated_at?: number | null;
						/** Person's timezone */
						timezone?: string | null;
						/** First name */
						first_name?: string | null;
						/** Last name */
						last_name?: string | null;
						/** Email address */
						email?: string | null;
						/** Avatar URL */
						avatar_link?: string | null;
						/** Session-specific registration details */
						registrant_detail?: {
							/** Event ID */
							event_id?: string | null;
							/** Session ID */
							session_id?: string | null;
							/** Registration timestamp */
							created_at?: number | null;
							/** Last update timestamp */
							updated_at?: number | null;
							/** Referrer URL */
							referrer?: string | null;
							/** UTM source parameter */
							utm_source?: string | null;
							/** UTM medium parameter */
							utm_medium?: string | null;
							/** UTM term parameter */
							utm_term?: string | null;
							/** UTM content parameter */
							utm_content?: string | null;
							/** UTM campaign parameter */
							utm_campaign?: string | null;
							/** Custom registration fields */
							fields?: Array<{
								/** Field slug identifier */
								id?: string | null;
								/** Field type */
								type?: string | null;
								/** Field value (string or array for multi-select) */
								value?: (string | Array<string>) | null;
							}> | null;
						} | null;
						/** Number of messages sent */
						messages_count?: number | null;
						/** Number of questions asked */
						questions_count?: number | null;
						/** Number of votes cast */
						votes_count?: number | null;
						/** Number of upvotes received */
						up_votes_count?: number | null;
					} | null;
			  })
			| null;
	};
	'users.create': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						role?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
						timezone?: string | null;
						first_name?: string | null;
						last_name?: string | null;
						email?: string | null;
						avatar_link?: string | null;
						locale?: string | null;
						pending_invite?: boolean | null;
						website_link?: string | null;
						linkedin_link?: string | null;
						facebook_link?: string | null;
						twitter_handle?: string | null;
					} | null;
			  })
			| null;
	};
	'users.delete': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'users.list': {
		/** Data */
		data?: Array<
			LivestormBaseResponse & {
				attributes?: {
					/** Legacy webinar role. Use workspace_role instead. */
					role?: string | null;
					workspace_role?: string | null;
					account_id?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
					timezone?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					email?: string | null;
					avatar_link?: string | null;
					locale?: string | null;
					pending_invite?: boolean | null;
					website_link?: string | null;
					linkedin_link?: string | null;
					facebook_link?: string | null;
					twitter_handle?: string | null;
				} | null;
			}
		> | null;
		meta?: LivestormMeta | null;
	};
	'webhooks.create': {
		data?:
			| (LivestormBaseResponse & {
					/** Attributes */
					attributes?: {
						url?: string | null;
						event?: string | null;
						created_at?: number | null;
						updated_at?: number | null;
					} | null;
			  })
			| null;
	};
	'webhooks.delete': {
		/** Livestorm accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.list': {
		data: Array<
			LivestormBaseResponse & {
				attributes?: {
					url?: string | null;
					event?: string | null;
					created_at?: number | null;
					updated_at?: number | null;
				} | null;
			}
		>;
		meta?: LivestormMeta | null;
	};
};
