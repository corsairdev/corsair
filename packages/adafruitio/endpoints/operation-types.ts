// Generated from AdafruitIO's OpenAPI spec (https://io.adafruit.com/api/docs/v2.json,
// fetched 2026-12-11); adafruitio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AdafruitIOJsonValue =
	| null
	| boolean
	| number
	| string
	| AdafruitIOJsonValue[]
	| { [key: string]: AdafruitIOJsonValue | undefined };

export const ADAFRUITIO_OPERATION_IDS = [
	'account.get',
	'account.getThrottle',
	'dashboards.create',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.list',
	'dashboards.update',
	'data.chart',
	'data.create',
	'data.createBatch',
	'data.delete',
	'data.get',
	'data.getLatest',
	'data.getOldest',
	'data.list',
	'data.update',
	'feeds.create',
	'feeds.delete',
	'feeds.get',
	'feeds.getDetails',
	'feeds.list',
	'feeds.update',
	'groups.addFeed',
	'groups.create',
	'groups.createData',
	'groups.createFeed',
	'groups.createFeedData',
	'groups.createFeedDataBatch',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.listFeedData',
	'groups.listFeeds',
	'groups.removeFeed',
	'groups.update',
] as const;

export type AdafruitIOOperationId = (typeof ADAFRUITIO_OPERATION_IDS)[number];

export type AdafruitIOBlock = {
	name?: string | null;
	description?: string | null;
	key?: string | null;
	visual_type?: string | null;
	column?: number | null;
	row?: number | null;
	size_x?: number | null;
	size_y?: number | null;
	block_feeds?: Array<AdafruitIOBlockFeed> | null;
};

export type AdafruitIOBlockFeed = {
	id?: string | null;
	feed?: AdafruitIOFeed | null;
	group?: AdafruitIOGroup | null;
};

export type AdafruitIODashboard = {
	name?: string | null;
	description?: string | null;
	key?: string | null;
	blocks?: Array<AdafruitIOBlock> | null;
	visibility?: string | null;
	color_mode?: string | null;
	show_header?: boolean | null;
	block_borders?: boolean | null;
	allow_overlap?: boolean | null;
	id?: (string | number) | null;
};

export type AdafruitIOData = {
	id?: string | null;
	value?: string | null;
	feed_id?: number | null;
	group_id?: number | null;
	expiration?: string | null;
	lat?: number | null;
	lon?: number | null;
	ele?: number | null;
	completed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	created_epoch?: number | null;
	feed_key?: string | null;
	location?: Record<string, AdafruitIOJsonValue> | null;
};

export type AdafruitIODataResponse = {
	id?: string | null;
	value?: string | null;
	feed_id?: number | null;
	group_id?: number | null;
	expiration?: string | null;
	lat?: number | null;
	lon?: number | null;
	ele?: number | null;
	completed_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	created_epoch?: number | null;
	feed_key?: string | null;
	location?: Record<string, AdafruitIOJsonValue> | null;
};

export type AdafruitIOFeed = {
	id?: number | null;
	name?: string | null;
	key?: string | null;
	group?: AdafruitIOShallowGroup | null;
	groups?: Array<AdafruitIOShallowGroup> | null;
	description?: string | null;
	/** Additional details about this feed. */
	details?: {
		/** Access control list for this feed */
		shared_with?: Array<Record<string, AdafruitIOJsonValue>> | null;
		data?: {
			first?: AdafruitIOData | null;
			last?: AdafruitIOData | null;
			/** Number of data points stored by this feed. */
			count?: number | null;
		} | null;
	} | null;
	unit_type?: string | null;
	unit_symbol?: string | null;
	history?: boolean | null;
	visibility?: string | null;
	license?: string | null;
	enabled?: boolean | null;
	last_value?: string | null;
	status?: string | null;
	/** Is status notification active? */
	status_notify?: boolean | null;
	/** Status notification timeout in minutes. */
	status_timeout?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type AdafruitIOGroup = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	feeds?: Array<AdafruitIOFeed> | null;
	created_at?: string | null;
	updated_at?: string | null;
	key?: string | null;
};

export type AdafruitIOShallowGroup = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type AdafruitIOUser = {
	id?: number | null;
	name?: string | null;
	color?: string | null;
	username?: string | null;
	time_zone?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type AdafruitIOOperationInputs = {
	'account.get': Record<string, never>;
	'account.getThrottle': Record<string, never>;
	'dashboards.create': {
		dashboard: {
			name: string;
			key?: string;
			description?: string;
			visibility?: 'private' | 'public';
			color_mode?: 'light' | 'dark';
			show_header?: boolean;
			block_borders?: boolean;
			allow_overlap?: boolean;
		};
	};
	'dashboards.delete': {
		dashboard_key: string;
	};
	'dashboards.get': {
		dashboard_key: string;
	};
	'dashboards.list': Record<string, never>;
	'dashboards.update': {
		dashboard_key: string;
		dashboard: {
			name?: string;
			key?: string;
			description?: string;
			visibility?: 'private' | 'public';
			color_mode?: 'light' | 'dark';
			show_header?: boolean;
			block_borders?: boolean;
			allow_overlap?: boolean;
		};
	};
	'data.chart': {
		/** a valid feed key */
		feed_key: string;
		/** Start time for filtering, returns records created after given time. */
		start_time?: string;
		/** End time for filtering, returns records created before give time. */
		end_time?: string;
		/** A resolution size in minutes. By giving a resolution value you will get back grouped data points aggregated over resolution-sized intervals. NOTE: time span is preferred over resolution, so if you request a span of time that includes more than max limit points you may get a larger resolution… */
		resolution?: number;
		/** The number of hours the chart should cover. */
		hours?: number;
	};
	'data.create': {
		/** a valid feed key */
		feed_key: string;
		epoch?: number;
		value: string | number;
		created_at?: string;
		lat?: number | string;
		lon?: number | string;
		ele?: number | string;
	};
	'data.createBatch': {
		/** a valid feed key */
		feed_key: string;
		data: Array<{
			epoch?: number;
			value: string | number;
			created_at?: string;
			lat?: number | string;
			lon?: number | string;
			ele?: number | string;
		}>;
	};
	'data.delete': {
		/** a valid feed key */
		feed_key: string;
		id: string;
	};
	'data.get': {
		/** a valid feed key */
		feed_key: string;
		id: string;
		/** List of Data record fields to include in response as comma separated list. Acceptable values are: `value`, `lat`, `lon`, `ele`, `id`, and `created_at`. */
		include?: string;
	};
	'data.getLatest': {
		/** a valid feed key */
		feed_key: string;
		/** List of Data record fields to include in response as comma separated list. Acceptable values are: `value`, `lat`, `lon`, `ele`, `id`, and `created_at`. */
		include?: string;
	};
	'data.getOldest': {
		/** a valid feed key */
		feed_key: string;
		/** List of Data record fields to include in response as comma separated list. Acceptable values are: `value`, `lat`, `lon`, `ele`, `id`, and `created_at`. */
		include?: string;
	};
	'data.list': {
		before?: string;
		/** a valid feed key */
		feed_key: string;
		/** Start time for filtering, returns records created after given time. */
		start_time?: string;
		/** End time for filtering, returns records created before give time. */
		end_time?: string;
		/** Limit the number of records returned. */
		limit?: number;
		/** List of Data record fields to include in response as comma separated list. Acceptable values are: `value`, `lat`, `lon`, `ele`, `id`, and `created_at`. */
		include?: string;
	};
	'data.update': {
		/** a valid feed key */
		feed_key: string;
		id: string;
		epoch?: number;
		value: string | number;
		created_at?: string;
		lat?: number | string;
		lon?: number | string;
		ele?: number | string;
	};
	'feeds.create': {
		group_key?: string;
		feed: {
			name: string;
			key?: string;
			description?: string;
			license?: string;
			visibility?: 'private' | 'public';
			history?: boolean;
			status_notify?: boolean;
			status_timeout?: number;
		};
	};
	'feeds.delete': {
		/** a valid feed key */
		feed_key: string;
	};
	'feeds.get': {
		/** a valid feed key */
		feed_key: string;
	};
	'feeds.getDetails': {
		/** a valid feed key */
		feed_key: string;
	};
	'feeds.list': {
		/** Return only public resources. */
		public?: boolean;
	};
	'feeds.update': {
		/** a valid feed key */
		feed_key: string;
		feed: {
			name?: string;
			key?: string;
			description?: string;
			license?: string;
			visibility?: 'private' | 'public';
			history?: boolean;
			status_notify?: boolean;
			status_timeout?: number;
		};
	};
	'groups.addFeed': {
		group_key: string;
		feed_key: string;
	};
	'groups.create': {
		name: string;
		description?: string;
		key?: string;
	};
	'groups.createData': {
		group_key: string;
		/** A location record with `lat`, `lon`, and [optional] `ele` properties. */
		location?: {
			lat: number;
			lon: number;
			ele?: number;
		};
		/** An array of feed data records with `key` and `value` properties. */
		feeds: Array<{
			key: string;
			value: string;
		}>;
		/** Optional created_at timestamp which will be applied to all feed values created. */
		created_at?: string;
	};
	'groups.createFeed': {
		group_key: string;
		feed: {
			name: string;
			key?: string;
			description?: string;
			license?: string;
			visibility?: 'private' | 'public';
			history?: boolean;
			status_notify?: boolean;
			status_timeout?: number;
		};
	};
	'groups.createFeedData': {
		group_key: string;
		/** a valid feed key */
		feed_key: string;
		epoch?: number;
		value: string | number;
		created_at?: string;
		lat?: number | string;
		lon?: number | string;
		ele?: number | string;
	};
	'groups.createFeedDataBatch': {
		group_key: string;
		/** a valid feed key */
		feed_key: string;
		data: Array<{
			epoch?: number;
			value: string | number;
			created_at?: string;
			lat?: number | string;
			lon?: number | string;
			ele?: number | string;
		}>;
	};
	'groups.delete': {
		group_key: string;
	};
	'groups.get': {
		group_key: string;
	};
	'groups.list': {
		/** Return only public resources. */
		public?: boolean;
	};
	'groups.listFeedData': {
		before?: string;
		group_key: string;
		/** a valid feed key */
		feed_key: string;
		/** Start time for filtering data. Returns data created after given time. */
		start_time?: string;
		/** End time for filtering data. Returns data created before give time. */
		end_time?: string;
		/** Limit the number of records returned. */
		limit?: number;
	};
	'groups.listFeeds': {
		group_key: string;
	};
	'groups.removeFeed': {
		group_key: string;
		feed_key: string;
	};
	'groups.update': {
		group_key: string;
		name?: string;
		description?: string;
		key?: string;
	};
};

type DocumentedOutputs = {
	'account.get': AdafruitIOUser;
	'account.getThrottle': {
		/** Max possible actions inside the time window (usually 1 minute). */
		data_rate_limit?: number | null;
		/** Actions taken inside the time window. */
		active_data_rate?: number | null;
	};
	'dashboards.create': AdafruitIODashboard;
	'dashboards.delete': {
		/** AdafruitIO accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.get': AdafruitIODashboard;
	'dashboards.list': Array<AdafruitIODashboard>;
	'dashboards.update': AdafruitIODashboard;
	'data.chart': {
		feed?: {
			id?: number | null;
			key?: string | null;
			name?: string | null;
		} | null;
		parameters?: Record<string, AdafruitIOJsonValue> | null;
		/** The names of the columns returned as data. */
		columns?: Array<string> | null;
		/** The actual chart data. */
		data?: Array<Array<string>> | null;
	};
	'data.create': AdafruitIOData;
	'data.createBatch': Array<AdafruitIODataResponse>;
	'data.delete': {
		/** AdafruitIO accepted the call; it answered with no body. */
		success: true;
	};
	'data.get': AdafruitIODataResponse;
	'data.getLatest': AdafruitIODataResponse;
	'data.getOldest': AdafruitIODataResponse;
	'data.list': {
		records: Array<AdafruitIODataResponse>;
		nextEndTime?: string | null;
		nextBefore?: string | null;
	};
	'data.update': AdafruitIODataResponse;
	'feeds.create': AdafruitIOFeed;
	'feeds.delete': {
		/** AdafruitIO accepted the call; it answered with no body. */
		success: true;
	};
	'feeds.get': AdafruitIOFeed;
	'feeds.getDetails': AdafruitIOFeed;
	'feeds.list': Array<AdafruitIOFeed>;
	'feeds.update': AdafruitIOFeed;
	'groups.addFeed': AdafruitIOGroup;
	'groups.create': AdafruitIOGroup;
	'groups.createData': Array<AdafruitIODataResponse>;
	'groups.createFeed': AdafruitIOFeed;
	'groups.createFeedData': AdafruitIODataResponse;
	'groups.createFeedDataBatch': Array<AdafruitIODataResponse>;
	'groups.delete': {
		/** AdafruitIO accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': AdafruitIOGroup;
	'groups.list': Array<AdafruitIOGroup>;
	'groups.listFeedData': {
		records: Array<AdafruitIODataResponse>;
		nextEndTime?: string | null;
		nextBefore?: string | null;
	};
	'groups.listFeeds': Array<AdafruitIOFeed>;
	'groups.removeFeed': AdafruitIOGroup;
	'groups.update': AdafruitIOGroup;
};

export type AdafruitIOAcknowledgement = {
	ok: true;
	status: number;
	response?: AdafruitIOJsonValue;
};

export type AdafruitIOOperationOutputs = {
	[Id in AdafruitIOOperationId]: DocumentedOutputs[Id] extends { success: true }
		? DocumentedOutputs[Id]
		: DocumentedOutputs[Id] | AdafruitIOAcknowledgement;
};
