// Generated from the VivaEngage API reference (https://learn.microsoft.com/en-us/rest/api/yammer/yammer-core-apis,
// fetched 2026-12-08); vivaengage-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the Zod output schemas parse. Update the manifest, types, and catalog together
// when changing a contract. Run pnpm generate:docs -- --plugin=vivaengage.

export type VivaEngageJsonValue =
	| null
	| boolean
	| number
	| string
	| VivaEngageJsonValue[]
	| { [key: string]: VivaEngageJsonValue | undefined };

export const VIVAENGAGE_OPERATION_IDS = [
	'groups.listForUser',
	'memberships.add',
	'memberships.remove',
	'messages.delete',
	'messages.like',
	'messages.list',
	'messages.listAboutTopic',
	'messages.listFeed',
	'messages.listFollowing',
	'messages.listInGroup',
	'messages.listInThread',
	'messages.listPrivate',
	'messages.listReceived',
	'messages.listSent',
	'messages.listTop',
	'messages.send',
	'messages.unlike',
	'networks.getCurrent',
	'search.query',
	'subscriptions.listForTopic',
	'threads.get',
	'topics.get',
	'users.delete',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.listByEmail',
	'users.listInGroup',
	'users.listReactions',
] as const;

export type VivaEngageOperationId = (typeof VIVAENGAGE_OPERATION_IDS)[number];

interface MessageDestinations {
	replied_to_id: number | string;
	direct_to_user_ids: Array<number | string>;
	group_id: number | string;
	network_id: number | string;
}

type MessageDestination = {
	[Key in keyof MessageDestinations]: Pick<MessageDestinations, Key> &
		Partial<Record<Exclude<keyof MessageDestinations, Key>, never>>;
}[keyof MessageDestinations];

export type VivaEngageOperationInputs = {
	'groups.listForUser': {
		user_id: number | string;
	};
	'memberships.add': {
		group_id: number | string;
		user_id?: number | string;
		email?: string;
	};
	'memberships.remove': {
		group_id: number | string;
		user_id: number | string;
	};
	'messages.delete': {
		message_id: number | string;
		purge?: boolean;
	};
	'messages.like': {
		message_id: number | string;
	};
	'messages.list': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listAboutTopic': {
		topic_id: number | string;
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listFeed': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listFollowing': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listInGroup': {
		group_id: number | string;
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listInThread': {
		thread_id: number | string;
		include_topics?: boolean;
	};
	'messages.listPrivate': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listReceived': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listSent': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.listTop': {
		older_than?: number | string;
		newer_than?: number | string;
		threaded?: boolean | 'extended';
		limit?: number;
	};
	'messages.send': {
		body: string;
		og_url?: string;
		og_title?: string;
		og_description?: string;
		og_image?: string;
		'attached_objects[]'?: Array<string>;
		topic_authorization_token1?: string;
		topic_authorization_token2?: string;
		topic_authorization_token3?: string;
		topic_authorization_token4?: string;
		topic_authorization_token5?: string;
		topic_authorization_token6?: string;
		topic_authorization_token7?: string;
		topic_authorization_token8?: string;
		topic_authorization_token9?: string;
		topic_authorization_token10?: string;
		topic_authorization_token11?: string;
		topic_authorization_token12?: string;
		topic_authorization_token13?: string;
		topic_authorization_token14?: string;
		topic_authorization_token15?: string;
		topic_authorization_token16?: string;
		topic_authorization_token17?: string;
		topic_authorization_token18?: string;
		topic_authorization_token19?: string;
		topic_authorization_token20?: string;
	} & MessageDestination;
	'messages.unlike': {
		message_id: number | string;
	};
	'networks.getCurrent': {
		include_suspended?: boolean;
		exclude_own_messages_from_unseen?: boolean;
	};
	'search.query': {
		search: string;
		page?: number;
		num_per_page?: number;
		search_group?: number | string;
		model_types?: 'MESSAGETHREAD' | 'USER' | 'GROUP' | 'TOPIC' | 'UPLOADEDFILE';
	};
	'subscriptions.listForTopic': {
		topic_id: (number | string) | string;
	};
	'threads.get': {
		thread_id: number | string;
	};
	'topics.get': {
		topic_id: (number | string) | string;
		preauthorize_topics?: boolean;
	};
	'users.delete': {
		user_id: number | string;
		delete?: boolean;
		gdpr_delete?: boolean;
	};
	'users.get': {
		user_id: number | string;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		page?: number;
		num_per_page?: number;
		letter?: string;
		reverse?: boolean;
		sort_by?: 'messages' | 'followers';
	};
	'users.listByEmail': {
		email: string;
	};
	'users.listInGroup': {
		group_id: number | string;
		page?: number;
	};
	'users.listReactions': {
		message_id: number | string;
		page?: number;
	};
};

export type VivaEngageOperationOutputs = {
	'groups.listForUser': Array<Record<string, VivaEngageJsonValue>>;
	'memberships.add': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'memberships.remove': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'messages.delete': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'messages.like': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'messages.list': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listAboutTopic': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listFeed': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listFollowing': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listInGroup': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listInThread': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listPrivate': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listReceived': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listSent': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.listTop': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.send': {
		messages?: Array<{
			id?: (number | string) | null;
			sender_id?: (number | string) | null;
			network_id?: (number | string) | null;
			group_id?: (number | string) | null;
			thread_id?: (number | string) | null;
			created_at?: string | null;
			privacy?: string | null;
			notified_user_ids?: Array<number | string> | null;
			body?: {
				plain?: string | null;
				parsed?: string | null;
				rich?: string | null;
			} | null;
		}> | null;
		references?: Array<Record<string, VivaEngageJsonValue>> | null;
		meta?: {
			older_available?: boolean | null;
		} | null;
	};
	'messages.unlike': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'networks.getCurrent': Array<Record<string, VivaEngageJsonValue>>;
	'search.query': Record<string, VivaEngageJsonValue>;
	'subscriptions.listForTopic': Array<Record<string, VivaEngageJsonValue>>;
	'threads.get': Record<string, VivaEngageJsonValue>;
	'topics.get': Record<string, VivaEngageJsonValue>;
	'users.delete': {
		/** VivaEngage accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	};
	'users.getCurrent': {
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	};
	'users.list': Array<{
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	}>;
	'users.listByEmail': Array<{
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	}>;
	'users.listInGroup': Array<{
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	}>;
	'users.listReactions': Array<{
		id?: (number | string) | null;
		name?: string | null;
		full_name?: string | null;
		email?: string | null;
	}>;
};
