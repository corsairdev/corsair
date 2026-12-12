// Generated from Aimfox's OpenAPI spec (https://docs.aimfox.com/openapi/v3.json,
// fetched v3); aimfox-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AimfoxJsonValue =
	| null
	| boolean
	| number
	| string
	| AimfoxJsonValue[]
	| { [key: string]: AimfoxJsonValue | undefined };

export const AIMFOX_OPERATION_IDS = [
	'accounts.downloadFile',
	'accounts.get',
	'accounts.getLimits',
	'accounts.list',
	'accounts.setLimits',
	'analytics.listInteractions',
	'analytics.listRecentLeads',
	'blacklist.addCompanies',
	'blacklist.addProfile',
	'blacklist.addProfiles',
	'blacklist.listCompanies',
	'blacklist.removeCompany',
	'blacklist.removeProfile',
	'blacklist.searchProfiles',
	'campaigns.addAccount',
	'campaigns.addTargets',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.deleteTargets',
	'campaigns.exportTargets',
	'campaigns.get',
	'campaigns.getMetrics',
	'campaigns.getTargetVariables',
	'campaigns.list',
	'campaigns.listCancelledTargets',
	'campaigns.listCustomVariables',
	'campaigns.removeAccount',
	'campaigns.removeTarget',
	'campaigns.searchTargets',
	'campaigns.setTargetVariables',
	'campaigns.update',
	'labels.create',
	'labels.delete',
	'labels.list',
	'labels.update',
	'leads.addLabel',
	'leads.count',
	'leads.createNote',
	'leads.deleteNote',
	'leads.get',
	'leads.getCustomVariables',
	'leads.listFacets',
	'leads.listNotes',
	'leads.removeLabel',
	'leads.search',
	'leads.updateNote',
	'lists.create',
	'lists.createSource',
	'lists.delete',
	'lists.get',
	'lists.list',
	'lists.listCustomVariables',
	'lists.listSources',
	'lists.searchLeads',
	'lists.setTargetVariables',
	'lists.update',
	'messages.delete',
	'messages.edit',
	'messages.getConversation',
	'messages.getLeadConversation',
	'messages.listConversations',
	'messages.markRead',
	'messages.react',
	'messages.send',
	'messages.sendAudio',
	'messages.startConversation',
	'messages.startWithAudio',
	'messages.uploadFile',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.update',
] as const;

export type AimfoxOperationId = (typeof AIMFOX_OPERATION_IDS)[number];

export type AimfoxOperationInputs = {
	'accounts.downloadFile': {
		account_id: string;
		/** Raw HTTPS LinkedIn attachment URL. The client URL-encodes the query parameter. */
		url: string;
	};
	'accounts.get': {
		account_id: string;
	};
	'accounts.getLimits': {
		account_id: string;
	};
	'accounts.list': Record<string, never>;
	'accounts.setLimits': {
		account_id: string;
		/** Connection request limit, `1`-`1000`. We recommend `50`-`200`. A value equal to the workspace default is stored as "use the default", so it follows future changes to the default. */
		connect?: number;
		/** InMail limit, `1`-`1000`. We recommend `50`-`200`. Stored as "use the default" when equal to the workspace default. */
		inmail?: number;
		/** Warm-up settings. Sending it replaces all warm-up settings; omitted fields are reset to their defaults. */
		warmup?: {
			/** Turns warm-up on or off. */
			enabled?: boolean;
			/** Starting connection request limit for the warm-up, `1`-`1000`. Default `10`. */
			connect?: number;
			/** Starting InMail limit for the warm-up, `1`-`1000`. Default `10`. */
			inmail?: number;
			/** How fast the limits rise: `LOW`, `MEDIUM` or `HIGH`. Default `MEDIUM`. */
			speed?: string;
		};
	};
	'analytics.listInteractions': {
		/** Grouping interval: `15 minutes`, `30 minutes`, `1 hour`, `2 hours`, `12 hours`, `1 day` or `1 week`. Defaults to `1 hour`. */
		bucket?: string;
		/** Start of the range, a Unix timestamp in milliseconds. Defaults to 24 hours ago. */
		from?: string;
		/** End of the range, a Unix timestamp in milliseconds. Defaults to now. */
		to?: string;
		/** Only interactions from this campaign. */
		campaign_id?: string;
		/** Return only interactions of these accounts. Each ID must belong to the workspace. Leave it out to include all accounts. */
		account_ids?: Array<string>;
		/** Only count interactions of leads that took these A/B branches: `{ "<split step id>": "split_a" }`, or several branches of one step as an array (`["split_a", "split_c"]`). With several steps a lead has to match all of them (a path through nested splits). The step ids are the keys of `splits` on… */
		splits?: Record<string, string | Array<string>>;
	};
	'analytics.listRecentLeads': {
		/** Return only leads of these accounts. Each ID must belong to the workspace. Leave it out to include all of the workspace's accounts. */
		account_ids?: Array<string>;
	};
	'blacklist.addCompanies': {
		/** Companies to blacklist: LinkedIn company URLs (`https://www.linkedin.com/company/<name>/`), or company objects as described below. Do not mix the two forms. URLs that cannot be resolved are returned in `failed`. */
		companies: Array<
			| string
			| {
					/** Company URN. Required when passing company objects. */
					urn?: string;
					/** Company name. Required when passing company objects. */
					name?: string;
					/** URL of the company logo. */
					logo_url?: string;
					/** Company description. */
					description?: string;
					/** Company's LinkedIn universal name (the part after `/company/` in its URL). */
					universal_name?: string;
			  }
		>;
	};
	'blacklist.addProfile': {
		urn: string;
	};
	'blacklist.addProfiles': {
		/** LinkedIn profile URLs to blacklist. Required when `urns` is not sent. */
		urls?: Array<string>;
		/** LinkedIn profile URNs to blacklist. Required when `urls` is not sent. Both can be sent together. */
		urns?: Array<string>;
	};
	'blacklist.listCompanies': {
		/** Page number, starting at `0`. Defaults to `0`. */
		page?: string;
		/** Companies per page, 1–1000. Defaults to `20`. */
		size?: string;
	};
	'blacklist.removeCompany': {
		company_urn: string;
	};
	'blacklist.removeProfile': {
		urn: string;
	};
	'blacklist.searchProfiles': {
		/** Page number, starting at `0`. Defaults to `0`. */
		page?: string;
		/** Profiles per page. Defaults to `10`. */
		size?: string;
		/** Free-text search over the blacklisted profiles. Default `""`. */
		keyword?: string;
		/** Match profiles in any of these locations, using the values from `facets`. An empty array means no filter. */
		locations?: Array<string>;
		/** Match profiles currently working at any of these companies, using the values from `facets`. */
		current_companies?: Array<string>;
		/** Match profiles who previously worked at any of these companies, using the values from `facets`. */
		past_companies?: Array<string>;
		/** Match profiles who attended any of these schools, using the values from `facets`. */
		schools?: Array<string>;
		/** Match profiles who speak any of these languages, using the values from `facets`. */
		languages?: Array<string>;
		/** `true` returns only LinkedIn Premium members, `false` only non-Premium members. Leave it out to return both. */
		premium?: boolean;
	};
	'campaigns.addAccount': {
		campaign_id: string;
		/** The LinkedIn account to add. It must belong to your workspace. */
		account_id: number;
	};
	'campaigns.addTargets': {
		campaign_id: string;
		/** How each profile is identified: `profile_url`, `public_identifier` or `urn`. */
		type: string;
		/** Profiles to add, at least one. */
		profiles: Array<{
			/** LinkedIn profile URL. Required when `type` is `profile_url`. */
			profile_url?: string;
			/** Custom variables for this target as name/value pairs; `{}` when there are none. Names are saved cleaned: trimmed, spaces turned into `_`, every character other than an English letter, digit or `_` removed, then upper-cased, for example `first name` becomes `FIRST_NAME`, `city-name` becomes… */
			custom_variables: Record<string, string>;
			/** The part of the profile URL after `/in/`. Required when `type` is `public_identifier`. */
			public_identifier?: string;
			/** The profile's LinkedIn URN. Required when `type` is `urn`. */
			urn?: string;
		}>;
	};
	'campaigns.create': {
		/** Campaign name. Must not be empty; at most 255 characters. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name: string;
		/** IDs of the LinkedIn accounts that run the campaign. Targets are spread across them. An ID that isn't an account of your workspace returns `400` `account_id does not belong to workspace`, and no campaign is created. */
		account_ids: Array<string>;
		/** *Ignored.* Was how the campaign engages its targets — see below. */
		outreach_type?: string;
		/** ID of an existing list the campaign runs on. Omit it to create a new, empty list named `<campaign name> (list)`. A `list_id` that isn't a list of your workspace, or a list that was deleted, returns `404` `ListNotFound`. */
		list_id?: string;
		/** *Ignored.* Was: send InMails in the most credit-efficient way. Set this up in the campaign's flow instead. */
		inmail_optimization?: boolean;
		/** *Ignored.* Was: exclude targets that don't have a profile picture. Set this up in the campaign's flow instead (a profile picture filter). */
		no_pfp?: boolean;
		/** Exclude profiles currently being targeted by another active campaign. Defaults to `true`. */
		exclude_active_targets?: boolean;
		/** Exclude profiles you've already targeted in previous campaigns. Defaults to `true`. */
		exclude_previous_targets?: boolean;
	};
	'campaigns.delete': {
		campaign_id: string;
	};
	'campaigns.deleteTargets': {
		campaign_id: string;
		/** URNs of the targets to remove, at least one. When sent, the filter fields below are ignored. */
		urns?: Array<string>;
		/** Target states to match, as in each target's `state` (for example `init`, `done` or `cancelled`). */
		states?: Array<string>;
		/** ID of the sending account the target is assigned to, or `NO_OWNER` for targets with no account yet. An empty string doesn't filter. */
		owner?: string;
		/** Cancel reasons to match, as in each target's `cancel_transition`. Only cancelled targets match; `UNKNOWN` matches cancellations with no recorded reason. */
		cancel_transitions?: Array<string>;
		/** Case-insensitive match on the target's full name or occupation. Default `""` (no filter). */
		keyword?: string;
	};
	'campaigns.exportTargets': {
		campaign_id: string;
		/** Target states to match, as in each target's `state` (for example `init`, `done` or `cancelled`). */
		states?: Array<string>;
		/** Case-insensitive match on the target's full name or occupation. Default `""` (no filter). */
		keyword?: string;
		/** URNs of the targets to export, at least one. When sent, the filter fields below are ignored. */
		urns?: Array<string>;
		/** ID of the sending account the target is assigned to, or `NO_OWNER` for targets with no account yet. An empty string doesn't filter. */
		owner?: string;
		/** Cancel reasons to match, as in each target's `cancel_transition`. Only cancelled targets match; `UNKNOWN` matches cancellations with no recorded reason. */
		cancel_transitions?: Array<string>;
		/** Location URNs, as in `facets.locations` of **Search Campaign Targets**. `NO_LOCATION` matches targets without a location. */
		locations?: Array<string>;
		/** Company URNs of the target's current positions. */
		current_companies?: Array<string>;
		/** Company URNs of the target's past positions. */
		past_companies?: Array<string>;
		/** School names. `NO_SCHOOL` matches targets without education. */
		schools?: Array<string>;
		/** Language names. `NO_LANGUAGE` matches targets without languages. */
		languages?: Array<string>;
		/** `true` matches only Premium profiles, `false` only non-Premium ones. Leave it out to match both. */
		premium?: boolean;
	};
	'campaigns.get': {
		campaign_id: string;
	};
	'campaigns.getMetrics': {
		campaign_id: string;
		/** IDs of LinkedIn accounts in your workspace to count activity for. Defaults to all of the workspace's accounts. An ID from another workspace returns `400`. */
		account_ids?: Array<string>;
		/** Only count activity of leads that took these A/B branches: `{ "<split step id>": "split_a" }`, or several branches of one step as an array (`["split_a", "split_c"]`). With several steps a lead has to match all of them (a path through nested splits). The step ids are the keys of `splits` on each… */
		splits?: Record<string, string | Array<string>>;
	};
	'campaigns.getTargetVariables': {
		campaign_id: string;
		urn: string;
	};
	'campaigns.list': {
		/** Ignored — no longer filters (flow builder). */
		outreach_type?: string;
		/** IDs of LinkedIn accounts in your workspace. Narrows each campaign's `owners` to these accounts; the campaigns themselves aren't filtered. Defaults to all of the workspace's accounts. An ID from another workspace returns `400`. */
		account_ids?: Array<string>;
	};
	'campaigns.listCancelledTargets': {
		campaign_id: string;
	};
	'campaigns.listCustomVariables': {
		campaign_id: string;
	};
	'campaigns.removeAccount': {
		campaign_id: string;
		account_id: string;
	};
	'campaigns.removeTarget': {
		campaign_id: string;
		public_identifier: string;
	};
	'campaigns.searchTargets': {
		campaign_id: string;
		/** Page number, starting at `0`. Defaults to `0`. */
		page?: string;
		/** Targets per page, 1–100. Defaults to `20`. */
		size?: string;
		/** Target states to match, as in each target's `state` (for example `init`, `done` or `cancelled`). */
		states?: Array<string>;
		/** Case-insensitive match on the target's full name or occupation. Default `""` (no filter). */
		keyword?: string;
		/** Location URNs, as in `facets.locations` of the response. `NO_LOCATION` matches targets without a location. */
		locations?: Array<string>;
		/** Company URNs of the target's current positions. */
		current_companies?: Array<string>;
		/** Company URNs of the target's past positions. */
		past_companies?: Array<string>;
		/** School names. `NO_SCHOOL` matches targets without education. */
		schools?: Array<string>;
		/** Language names. `NO_LANGUAGE` matches targets without languages. */
		languages?: Array<string>;
		/** `true` matches only Premium profiles, `false` only non-Premium ones. Leave it out to match both. */
		premium?: boolean;
		/** ID of the sending account the target is assigned to, or `NO_OWNER` for targets with no account yet. An empty string doesn't filter. */
		owner?: string;
		/** Cancel reasons to match, as in each target's `cancel_transition`. Only cancelled targets match; `UNKNOWN` matches cancellations with no recorded reason. */
		cancel_transitions?: Array<string>;
	};
	'campaigns.setTargetVariables': {
		campaign_id: string;
		/** One entry per target. */
		custom_variables: Array<{
			/** URN of a target in the campaign's list. */
			target_urn: string;
			/** Variable names and values. They're merged into the target's existing variables, overwriting values with the same name. Names are saved cleaned: trimmed, spaces turned into `_`, every character other than an English letter, digit or `_` removed, then upper-cased, for example `first name` becomes… */
			variables: Record<string, string>;
		}>;
	};
	'campaigns.update': {
		campaign_id: string;
		/** Campaign name. Must not be empty; at most 255 characters. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name?: string;
		/** New state: `ACTIVE`, `PAUSED`, `STOP_ENROLLING` or `ARCHIVED`. See the state changes below. */
		state?: 'ACTIVE' | 'PAUSED' | 'STOP_ENROLLING' | 'ARCHIVED';
		/** Exclude profiles currently being targeted by another active campaign. */
		exclude_active_targets?: boolean;
		/** Exclude profiles you've already targeted in previous campaigns. */
		exclude_previous_targets?: boolean;
		/** IDs of workspace labels added to a lead when the target accepts the connection request or replies. Replaces the current list. */
		autolabel_ids?: Array<string>;
		/** *Ignored* — no longer has any effect. */
		inmail_optimization?: boolean;
		/** *Ignored* — no longer has any effect. */
		no_pfp?: boolean;
	};
	'labels.create': {
		/** Label name, up to 255 characters. Must be unique in the workspace. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name: string;
		/** Label color. Allowed values: `quaternary`, `secondary`, `danger`, `yellow`, `info`, `success`, `orange`, `magenta`. */
		color: string;
	};
	'labels.delete': {
		label_id: string;
	};
	'labels.list': Record<string, never>;
	'labels.update': {
		label_id: string;
		/** New label name, up to 255 characters. Must be unique in the workspace. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name?: string;
		/** New label color. Allowed values: `quaternary`, `secondary`, `danger`, `yellow`, `info`, `success`, `orange`, `magenta`. */
		color?: string;
	};
	'leads.addLabel': {
		lead_id: string;
		label_id: string;
		/** IDs of the workspace's LinkedIn accounts the lead must belong to; the request fails with `NotLeadError` if the lead belongs to none of them. Each ID must belong to the workspace; leave it out to include all of the workspace's accounts. */
		account_ids?: Array<string>;
	};
	'leads.count': {
		/** Matches leads whose full name, occupation or email starts with this phrase. An empty string applies no filter. */
		keywords?: string;
		/** Location URNs. Matches leads in any of the listed locations. */
		locations?: Array<string>;
		/** LinkedIn account IDs. Matches leads of any of the listed accounts. */
		lead_of?: Array<string>;
		/** IDs of the workspace's LinkedIn accounts whose leads are searched. Each ID must belong to the workspace; leave it out to search all of the workspace's accounts. */
		account_ids?: Array<string>;
		/** Lead origin IDs, such as a campaign ID or `PROFILE_CONNECTIONS`. Matches leads with any of them. */
		origins?: Array<string>;
		/** Company URNs. Matches leads currently at every listed company. */
		current_companies?: Array<string>;
		/** Company URNs. Matches leads previously at every listed company. */
		past_companies?: Array<string>;
		/** Label IDs. Matches leads with any of the listed labels; `NO_LABEL` matches leads without a label. */
		labels?: Array<string>;
		/** Interest names. Matches leads with every listed interest. */
		interests?: Array<string>;
		/** Skill names. Matches leads with every listed skill. */
		skills?: Array<string>;
		/** School names. Matches leads who attended every listed school. */
		education?: Array<string>;
		/** Language names. Matches leads with every listed language. */
		languages?: Array<string>;
		/** `true` returns only favorite leads; `false` excludes them. */
		favorite?: boolean;
		/** `true` returns only leads who replied; `false` excludes them. */
		replied?: boolean;
		/** `true` returns only LinkedIn Premium leads; `false` applies no filter. */
		premium?: boolean;
		/** Connection-count ranges; matches any of them. Allowed values: `0-500`, `500-1000`, `1000-5000`, `5000-10000`, `10000+`, `UNKNOWN`. */
		connections?: Array<string>;
		/** Follower-count ranges; matches any of them. Same allowed values as `connections`. */
		followers?: Array<string>;
		/** Accepted for parity with **Search Leads**; it does not change the count. */
		order?: string;
	};
	'leads.createNote': {
		lead_id: string;
		/** Note text. Must contain at least one visible character: text made only of spaces or invisible characters, such as a zero-width space, returns `422` like an empty text. It is saved as typed, spaces and line breaks included. */
		text: string;
	};
	'leads.deleteNote': {
		lead_id: string;
		note_id: string;
	};
	'leads.get': {
		lead_id: string;
		/** IDs of the workspace's LinkedIn accounts whose data is included for the lead. Each ID must belong to the workspace; leave it out to include all of the workspace's accounts. */
		account_ids?: Array<string>;
	};
	'leads.getCustomVariables': {
		account_id: string;
		lead_urn: string;
	};
	'leads.listFacets': {
		name: string;
		/** Matches leads whose full name, occupation or email starts with this phrase. An empty string applies no filter. */
		keywords?: string;
		/** Location URNs. Matches leads in any of the listed locations. */
		locations?: Array<string>;
		/** LinkedIn account IDs. Matches leads of any of the listed accounts. */
		lead_of?: Array<string>;
		/** IDs of the workspace's LinkedIn accounts whose leads are searched. Each ID must belong to the workspace; leave it out to search all of the workspace's accounts. */
		account_ids?: Array<string>;
		/** Lead origin IDs, such as a campaign ID or `PROFILE_CONNECTIONS`. Matches leads with any of them. */
		origins?: Array<string>;
		/** Company URNs. Matches leads currently at every listed company. */
		current_companies?: Array<string>;
		/** Company URNs. Matches leads previously at every listed company. */
		past_companies?: Array<string>;
		/** Label IDs. Matches leads with any of the listed labels; `NO_LABEL` matches leads without a label. */
		labels?: Array<string>;
		/** Interest names. Matches leads with every listed interest. */
		interests?: Array<string>;
		/** Skill names. Matches leads with every listed skill. */
		skills?: Array<string>;
		/** School names. Matches leads who attended every listed school. */
		education?: Array<string>;
		/** Language names. Matches leads with every listed language. */
		languages?: Array<string>;
		/** `true` returns only favorite leads; `false` excludes them. */
		favorite?: boolean;
		/** `true` returns only leads who replied; `false` excludes them. */
		replied?: boolean;
		/** `true` returns only LinkedIn Premium leads; `false` applies no filter. */
		premium?: boolean;
		/** Connection-count ranges; matches any of them. Allowed values: `0-500`, `500-1000`, `1000-5000`, `5000-10000`, `10000+`, `UNKNOWN`. */
		connections?: Array<string>;
		/** Follower-count ranges; matches any of them. Same allowed values as `connections`. */
		followers?: Array<string>;
		/** Accepted for parity with **Search Leads**; it does not change the facet counts. */
		order?: string;
	};
	'leads.listNotes': {
		lead_id: string;
	};
	'leads.removeLabel': {
		lead_id: string;
		label_id: string;
		/** IDs of the workspace's LinkedIn accounts the lead must belong to; the request fails with `NotLeadError` if the lead belongs to none of them. Each ID must belong to the workspace; leave it out to include all of the workspace's accounts. */
		account_ids?: Array<string>;
	};
	'leads.search': {
		/** How many leads to skip, for paging. Defaults to `0`. */
		start?: string;
		/** How many leads to return. Defaults to `10`. */
		count?: string;
		/** Matches leads whose full name, occupation or email starts with this phrase. An empty string applies no filter. */
		keywords?: string;
		/** Location URNs. Matches leads in any of the listed locations. */
		locations?: Array<string>;
		/** LinkedIn account IDs. Matches leads of any of the listed accounts. */
		lead_of?: Array<string>;
		/** IDs of the workspace's LinkedIn accounts whose leads are searched. Each ID must belong to the workspace; leave it out to search all of the workspace's accounts. */
		account_ids?: Array<string>;
		/** Lead origin IDs, such as a campaign ID or `PROFILE_CONNECTIONS`. Matches leads with any of them. */
		origins?: Array<string>;
		/** Company URNs. Matches leads currently at every listed company. */
		current_companies?: Array<string>;
		/** Company URNs. Matches leads previously at every listed company. */
		past_companies?: Array<string>;
		/** Label IDs. Matches leads with any of the listed labels; `NO_LABEL` matches leads without a label. */
		labels?: Array<string>;
		/** Interest names. Matches leads with every listed interest. */
		interests?: Array<string>;
		/** Skill names. Matches leads with every listed skill. */
		skills?: Array<string>;
		/** School names. Matches leads who attended every listed school. */
		education?: Array<string>;
		/** Language names. Matches leads with every listed language. */
		languages?: Array<string>;
		/** `true` returns only favorite leads; `false` excludes them. */
		favorite?: boolean;
		/** `true` returns only leads who replied; `false` excludes them. */
		replied?: boolean;
		/** `true` returns only LinkedIn Premium leads; `false` applies no filter. */
		premium?: boolean;
		/** Connection-count ranges; matches any of them. Allowed values: `0-500`, `500-1000`, `1000-5000`, `5000-10000`, `10000+`, `UNKNOWN`. */
		connections?: Array<string>;
		/** Follower-count ranges; matches any of them. Same allowed values as `connections`. */
		followers?: Array<string>;
		/** Sort order by full name: `asc` (default) or `desc`. */
		order?: string;
	};
	'leads.updateNote': {
		lead_id: string;
		note_id: string;
		/** New note text. Must contain at least one visible character: text made only of spaces or invisible characters, such as a zero-width space, returns `422` like an empty text. It is saved as typed, spaces and line breaks included. It is the only field this route updates, so send it on every request. */
		text?: string;
	};
	'lists.create': {
		/** List name. Must not be empty. At most 255 characters. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name: string;
	};
	'lists.createSource': {
		list_id: string;
		/** Required for a drip source. */
		leads_group_id?: string;
		/** Source type: `search`, `post`, `event`, `group`, `list`, `crm`, `drip` or `navigator`. */
		type: string;
		/** Targeting settings; the fields depend on `type` (see the rows below). */
		settings: {
			/** `list` / `crm`: LinkedIn public identifiers (the part after `linkedin.com/in/`) to add. Send either this or `url_column` + `profiles`. */
			identifiers?: Array<string>;
			/** `list` / `crm`: name of the column in `profiles` that holds the LinkedIn profile URL. Required with `profiles`. */
			url_column?: string;
			/** `list` / `crm`: one object per row of a CSV-style upload. Columns other than `url_column` become custom variables. Required with `url_column`. */
			profiles?: Array<Record<string, AimfoxJsonValue>>;
			/** `post`: ID of the LinkedIn post. Required for `post`. */
			post_id?: string;
			/** `post`: collect people who reacted to the post. Required for `post`. */
			likes?: boolean;
			/** `post`: collect people who commented. Required for `post`. */
			comments?: boolean;
			/** `post`: collect people who reposted. Required for `post`. */
			reposts?: boolean;
			/** `event`: ID of the LinkedIn event. Required for `event`. */
			event_id?: string;
			/** `group`: ID of the LinkedIn group. Required for `group`. */
			group_id?: string;
			/** `navigator`: a Sales Navigator people search URL (must contain `linkedin.com/sales/search/people`). Send either this or `settings.filters`. */
			url?: string;
			/** `navigator`: Sales Navigator filters, each with `type`, `values` and optional `selectedSubFilter`. */
			filters?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: keyword filters, each with `text` (required), `type` (`general`, `title`, `company` or `school`) and `modifier` (`excluded`, `required`, `optional` or `raw`). For `navigator` and `drip` it is a plain keyword string instead. */
			keywords?: string | Array<Record<string, AimfoxJsonValue>>;
			/** `search`: locations, each with `name` and `urn`. Drip sources use id and name pairs. */
			locations?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: current companies, each with `name`, `urn`, `logo_url` and `description`. Drip sources use id and name pairs. */
			current_companies?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: past companies, same shape as `current_companies`. Drip sources use id and name pairs. */
			past_companies?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: schools, same shape as `current_companies`. */
			schools?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: industries, each with `name` and `urn`. */
			industries?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: skills, each with `name` and `urn`. Drip sources use id and name pairs. */
			skills?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: profile languages, each with `name` and `urn`. Drip sources use id and name pairs. */
			languages?: Array<Record<string, AimfoxJsonValue>>;
			/** `search`: connection degrees to include: `F` (1st), `S` (2nd), `O` (3rd and beyond). */
			network_depths?: Array<string>;
			/** `search`: a LinkedIn profile whose followers to collect (`id`, `full_name`, `public_identifier`, `urn` and so on), or `null`. */
			followers_of?: Record<string, AimfoxJsonValue> | null;
			/** `drip`: accounts whose leads to collect, each with `id` and `name`. Required for `drip`. */
			lead_of?: Array<Record<string, AimfoxJsonValue>>;
			/** `drip`: `true` collects only leads marked as favorite. `drip` also accepts the filters `origins`, `current_companies`, `past_companies`, `locations`, `labels`, `interests`, `skills`, `education` and `languages`, each an array of objects with `id` and `name`. */
			favorite?: boolean;
			/** Drip source origins filters. */
			origins?: Array<{
				id: string;
				name: string;
			}>;
			/** Drip source labels filters. */
			labels?: Array<{
				id: string;
				name: string;
			}>;
			/** Drip source interests filters. */
			interests?: Array<{
				id: string;
				name: string;
			}>;
			/** Drip source education filters. */
			education?: Array<{
				id: string;
				name: string;
			}>;
		};
		/** Source name, up to 255 characters. Defaults to the type label and a number, for example "Search #2". */
		name?: string;
		/** ID of the account that collects the profiles. Required for every type except `list`, `crm` and `drip`; ignored for those. */
		miner?: number;
		/** CRM the profiles came from, for `crm` sources: `instantly`, `smartlead`, `emailbison` or `plusvibe`. */
		crm_type?: string;
		/** `drip` only: IDs of the accounts to collect from. Defaults to an empty list. A `drip` source also needs the `leads_group_id` query parameter. */
		account_ids?: Array<string>;
	};
	'lists.delete': {
		list_id: string;
	};
	'lists.get': {
		list_id: string;
	};
	'lists.list': Record<string, never>;
	'lists.listCustomVariables': {
		list_id: string;
	};
	'lists.listSources': {
		list_id: string;
	};
	'lists.searchLeads': {
		list_id: string;
		/** Page number, starting at `0`. Defaults to `0`. */
		page?: string;
		/** Leads per page. Defaults to `10`. */
		size?: string;
		/** Free-text search over the leads' profiles. Default `""`. */
		keyword?: string;
		/** Match leads in any of these locations, using the values from `facets`. An empty array means no filter. */
		locations?: Array<string>;
		/** Match leads currently working at any of these companies, using the values from `facets`. */
		current_companies?: Array<string>;
		/** Match leads who previously worked at any of these companies, using the values from `facets`. */
		past_companies?: Array<string>;
		/** Match leads who attended any of these schools, using the values from `facets`. */
		schools?: Array<string>;
		/** Match leads who speak any of these languages, using the values from `facets`. */
		languages?: Array<string>;
		/** `true` returns only LinkedIn Premium members, `false` only non-Premium members. */
		premium?: boolean;
		/** Match leads added by any of these list sources. */
		source_ids?: Array<string>;
		/** `true` returns only leads removed from the list, `false` only leads still in it. */
		removed?: boolean;
		/** `true` returns only blacklisted leads, `false` only leads that are not blacklisted. */
		blacklisted?: boolean;
		/** `true` returns only leads added directly (not through a source), `false` the rest. */
		direct?: boolean;
		/** `true` returns only leads blacklisted as a person (not through their company), `false` the rest. */
		blacklisted_by_person?: boolean;
		/** Match leads whose company is blacklisted under any of these company URNs. */
		blacklisted_company_urns?: Array<string>;
	};
	'lists.setTargetVariables': {
		list_id: string;
		/** One entry per lead. */
		custom_variables: Array<{
			/** LinkedIn URN of the lead. */
			target_urn: string;
			/** Variable names mapped to their values for this lead, for example `{ "company": "Brightlane d.o.o." }`. Names are stored cleaned and upper-cased: `first name` becomes `FIRST_NAME`. */
			variables: Record<string, string>;
		}>;
	};
	'lists.update': {
		list_id: string;
		/** New list name. Must not be empty. At most 255 characters. Spaces at the start and end are removed, and a name of only spaces or invisible characters (such as a zero-width space) is rejected like an empty one. */
		name?: string;
	};
	'messages.delete': {
		account_id: string;
		conversation_urn: string;
		message_id: string;
	};
	'messages.edit': {
		account_id: string;
		conversation_urn: string;
		message_id: string;
		/** The new text of the message. Only messages sent in the last hour can be edited. */
		message: string;
	};
	'messages.getConversation': {
		account_id: string;
		conversation_urn: string;
	};
	'messages.getLeadConversation': {
		account_id: string;
		lead_id: string;
	};
	'messages.listConversations': {
		/** IDs of the LinkedIn accounts whose conversations to return. Each must belong to the workspace. Defaults to all of the workspace's accounts. */
		account_ids?: Array<string>;
		/** Number of conversations to return. Default `15`. */
		count?: number;
		/** Unix timestamp in milliseconds. Returns conversations with activity before this time; use it to page. Defaults to now. Overrides the `before` query parameter. */
		before?: number;
		/** Full-text search over conversations and their messages. */
		keywords?: string;
		/** When `true`, only unread conversations are returned. Default `false`. Overrides the `unread` query parameter. */
		unread?: boolean;
		/** Filter by who sent the last message. Allowed values: `incoming`, `outgoing`. */
		last_message_direction?: string;
		/** Unix timestamp in milliseconds. Only conversations with activity at or after this time. */
		from?: number;
		/** Unix timestamp in milliseconds. Only conversations with activity at or before this time. */
		to?: number;
		/** Campaign IDs. Only conversations with leads contacted by these campaigns. `NO_CAMPAIGN` matches leads never contacted from a campaign. Overrides the `campaigns` query parameter. */
		campaigns?: Array<string>;
		/** Label IDs. Only conversations whose lead has any of these labels. `NO_LABEL` matches leads with no labels. */
		labels?: Array<string>;
		/** `true` returns only favorite leads, `false` only non-favorite ones. */
		favorite?: boolean;
		/** `true` returns only leads who replied, `false` only leads who didn't. */
		replied?: boolean;
		/** Allowed values: `INBOX` (LinkedIn inbox), `SALES_NAVIGATOR`. */
		source?: string;
		/** `true` returns only conversations that contain an InMail, `false` only ones that don't. */
		inmail?: boolean;
	};
	'messages.markRead': {
		account_id: string;
		conversation_urn: string;
	};
	'messages.react': {
		account_id: string;
		conversation_urn: string;
		message_id: string;
		/** The emoji to react with, e.g. `👍`. */
		emoji: string;
		/** When `true`, removes this reaction instead of adding it. Default `false`. A message can have at most 20 reactions. */
		unreact?: boolean;
	};
	'messages.send': {
		account_id: string;
		conversation_urn: string;
		/** The text of the message. May be empty when `file_identifiers` is set. Required when `file_identifiers` is missing or empty. */
		message?: string;
		/** File identifiers from **Upload File** to attach. Default `[]`. Required when `message` is not set. */
		file_identifiers?: Array<string>;
	};
	'messages.sendAudio': {
		account_id: string;
		conversation_urn: string;
		/** The audio file. It is converted to M4A before sending. Maximum 10 MB. */
		file: FileInput;
		/** The file name including extension, e.g. `voice.mp4`. */
		file_name: string;
	};
	'messages.startConversation': {
		account_id: string;
		/** The text of the message. May be empty when `file_identifiers` is set. Required when `file_identifiers` is missing or empty. */
		message?: string;
		/** The recipients' LinkedIn profile IDs (a lead's `id`); numeric strings are accepted. Required when `recipient_urns` is not set. */
		recipients?: Array<number | string>;
		/** The recipients' LinkedIn profile URNs (a lead's `urn`). Required when `recipients` is not set. */
		recipient_urns?: Array<string>;
		/** File identifiers from **Upload File** to attach. Default `[]`. Required when `message` is not set. */
		file_identifiers?: Array<string>;
	};
	'messages.startWithAudio': {
		account_id: string;
		/** The audio file. It is converted to M4A before sending. Maximum 10 MB. */
		file: FileInput;
		/** The file name including extension, e.g. `voice.mp4`. */
		file_name: string;
		/** The recipients' LinkedIn profile IDs (a lead's `id`); repeat the field for several recipients. Required when `recipient_urns` is not set. */
		recipients?: Array<number>;
		/** The recipients' LinkedIn profile URNs (a lead's `urn`); repeat the field for several recipients. Required when `recipients` is not set. */
		recipient_urns?: Array<string>;
	};
	'messages.uploadFile': {
		account_id: string;
		/** The file to upload. Maximum 10 MB. Allowed types: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, CSV, TXT, JPEG, PNG, GIF, BMP, MP4; other types are rejected with `415`. */
		file: FileInput;
		/** The file name including extension, e.g. `report.pdf`. The recipient sees this name. */
		file_name: string;
	};
	'templates.create': {
		/** Template name. */
		name: string;
		/** Allowed values: `MESSAGE_TEMPLATE`, `NOTE_TEMPLATE`, `INMAIL_TEMPLATE`, `VOICE_TEMPLATE`. Decides which other fields apply. */
		type: string;
		/** The message text. Can use template variables, e.g. `{{LINKEDIN.FIRST_NAME}}`. Required when `type` is `MESSAGE_TEMPLATE`, `NOTE_TEMPLATE` or `INMAIL_TEMPLATE`; ignored for `VOICE_TEMPLATE`. A `NOTE_TEMPLATE` message is at most 300 characters, not counting its variables (they're replaced with the… */
		message?: string;
		/** InMail subject line. Required when `type` is `INMAIL_TEMPLATE`; ignored otherwise. */
		subject?: string;
		/** IDs of attachments already in your workspace, for example from an existing template's `attachments`. Default `[]`. Required when `type` is `VOICE_TEMPLATE` (exactly one audio file); ignored for `NOTE_TEMPLATE`. */
		attachments?: Array<string>;
		/** Maps AI variable names to prompts, e.g. `{ "VAR_1": "Write one sentence about their latest post." }`, used as `{{AI.VAR_1}}` in `message`. Default `{}`. Not used by `VOICE_TEMPLATE`. */
		ai_descriptors?: Record<string, AimfoxJsonValue>;
	};
	'templates.delete': {
		template_id: string;
	};
	'templates.get': {
		template_id: string;
	};
	'templates.list': Record<string, never>;
	'templates.update': {
		template_id: string;
		/** New template name. */
		name?: string;
		/** New message text. A `NOTE_TEMPLATE` message is at most 300 characters, not counting its variables (they're replaced with the lead's details when sent); a longer one returns `422`. */
		message?: string;
		/** New InMail subject line. */
		subject?: string;
		/** Replaces the AI variable prompts, e.g. `{ "VAR_1": "Write one sentence about their latest post." }`. */
		ai_descriptors?: Record<string, AimfoxJsonValue>;
		/** IDs of attachments already in your workspace, for example from an existing template's `attachments`. Replaces the template's current attachments. */
		attachments?: Array<string>;
	};
	'webhooks.create': {
		/** Webhook name, at most 255 characters. Spaces at the start and end are removed, and a name of only spaces is rejected. */
		name?: string;
		events: Array<
			| 'account_logged_in'
			| 'account_logged_out'
			| 'new_connection'
			| 'view'
			| 'connect'
			| 'accepted'
			| 'inmail'
			| 'message'
			| 'new_reply'
			| 'reply'
			| 'inmail_reply'
			| 'lead_label_added'
			| 'campaign_ended'
			| 'campaign_created'
			| 'campaign_started'
			| 'inbox_event'
			| 'campaign_reply'
		>;
		/** `http` or `https` URL that receives the event payloads, up to 500 characters. It can't contain a username or password: send credentials in `headers` instead. */
		url: string;
	};
	'webhooks.delete': {
		webhook_id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		webhook_id: string;
		/** Webhook name, at most 255 characters. Spaces at the start and end are removed, and a name of only spaces is rejected. */
		name?: string;
		events?: Array<
			| 'account_logged_in'
			| 'account_logged_out'
			| 'new_connection'
			| 'view'
			| 'connect'
			| 'accepted'
			| 'inmail'
			| 'message'
			| 'new_reply'
			| 'reply'
			| 'inmail_reply'
			| 'lead_label_added'
			| 'campaign_ended'
			| 'campaign_created'
			| 'campaign_started'
			| 'inbox_event'
			| 'campaign_reply'
		>;
		/** `http` or `https` URL that receives the event payloads, up to 500 characters. It can't contain a username or password: send credentials in `headers` instead. */
		url?: string;
	};
};

export type AimfoxOperationOutputs = {
	'accounts.downloadFile': FileOutput;
	'accounts.get': {
		status?: string | null;
		profile?: {
			id?: string | null;
			public_identifier?: string | null;
			urn?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			premium?: boolean | null;
			occupation?: string | null;
			picture_url?: string | null;
			full_name?: string | null;
			followers?: (number | string) | null;
			connections?: (number | string) | null;
			verified?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'accounts.getLimits': {
		status?: string | null;
		limit?: {
			id?: (number | string) | null;
			connect?: (number | string) | null;
			inmail?: (number | string) | null;
			warmup?: {
				enabled?: boolean | null;
				connect?: (number | string) | null;
				inmail?: (number | string) | null;
				speed?: string | null;
			} | null;
		} | null;
	};
	'accounts.list': {
		status?: string | null;
		accounts?: Array<{
			id?: (number | string) | null;
			urn?: string | null;
			public_identifier?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			email?: string | null;
			occupation?: string | null;
			picture_url?: string | null;
			premium?: boolean | null;
			first_scraped_at?: string | null;
			last_scraped_at?: string | null;
			state?: string | null;
			sales_navigator?: boolean | null;
			workspace_id?: string | null;
			type?: string | null;
			disabled?: boolean | null;
			license?: {
				account_id?: string | null;
				status?: string | null;
				lifetime?: boolean | null;
				expires_at?: (number | string) | null;
				source?: string | null;
			} | null;
		}> | null;
	};
	'accounts.setLimits': {
		status?: string | null;
		limit?: {
			id?: (number | string) | null;
			connect?: (number | string) | null;
			inmail?: (number | string) | null;
			warmup?: {
				enabled?: boolean | null;
				connect?: (number | string) | null;
				inmail?: (number | string) | null;
				speed?: string | null;
			} | null;
		} | null;
	};
	'analytics.listInteractions': {
		status?: string | null;
		count?: (number | string) | null;
		buckets?: Array<{
			timestamp?: (number | string) | null;
			sent_connections?: (number | string) | null;
			accepted_connections?: (number | string) | null;
			sent_messages?: (number | string) | null;
			sent_inmails?: (number | string) | null;
			replies?: (number | string) | null;
			views?: (number | string) | null;
			sent_likes?: (number | string) | null;
			sent_endorsements?: (number | string) | null;
		}> | null;
	};
	'analytics.listRecentLeads': {
		status?: string | null;
		leads?: Array<{
			timestamp?: string | null;
			campaign_id?: string | null;
			flow_id?: string | null;
			target_id?: string | null;
			target_urn?: string | null;
			transition?: string | null;
			template_id?: AimfoxJsonValue | null;
			campaign_name?: string | null;
			owner?: string | null;
			target?: {
				id?: string | null;
				urn?: string | null;
				public_identifier?: string | null;
				full_name?: string | null;
				occupation?: string | null;
				picture_url?: string | null;
				location?: {
					name?: string | null;
					urn?: string | null;
				} | null;
				education?: Array<{
					school?: {
						name?: string | null;
					} | null;
					field_of_study?: {
						entity?: {
							name?: string | null;
						} | null;
					} | null;
					degree?: {
						entity?: {
							urn?: string | null;
							name?: string | null;
						} | null;
					} | null;
					start_date?: {
						year?: (number | string) | null;
					} | null;
					end_date?: {
						year?: (number | string) | null;
					} | null;
					description?: string | null;
				}> | null;
				first_name?: string | null;
				industry_urn?: string | null;
				interests?: Array<{
					name?: string | null;
					type?: string | null;
					url?: string | null;
					logo_url?: string | null;
				}> | null;
				languages?: Array<{
					name?: string | null;
					proficiency?: string | null;
					id?: (number | string) | null;
				}> | null;
				last_name?: string | null;
				last_scraped_at?: string | null;
				skills?: Array<{
					name?: string | null;
					category?: string | null;
				}> | null;
				current_experience?: Array<{
					company?: {
						urn?: string | null;
						name?: string | null;
						universal_name?: string | null;
						logo_url?: string | null;
					} | null;
					job_title?: string | null;
					employment_type?: {
						urn?: string | null;
						name?: string | null;
					} | null;
					start_date?: {
						month?: (number | string) | null;
						year?: (number | string) | null;
					} | null;
					location?: {
						name?: string | null;
						urn?: string | null;
					} | null;
				}> | null;
				work_experience?: Array<{
					company?: {
						urn?: string | null;
						name?: string | null;
						universal_name?: string | null;
						logo_url?: string | null;
					} | null;
					job_title?: string | null;
					employment_type?: {
						urn?: string | null;
						name?: string | null;
					} | null;
					start_date?: {
						month?: (number | string) | null;
						year?: (number | string) | null;
					} | null;
					location?: {
						name?: string | null;
						urn?: string | null;
					} | null;
				}> | null;
				certifications?: Array<AimfoxJsonValue> | null;
				volunteer_experience?: Array<AimfoxJsonValue> | null;
				twitter_handles?: Array<AimfoxJsonValue> | null;
				phones?: Array<AimfoxJsonValue> | null;
				is_lead?: boolean | null;
				origins?: Array<{
					id?: string | null;
					name?: string | null;
				}> | null;
				notes?: Array<AimfoxJsonValue> | null;
				labels?: Array<AimfoxJsonValue> | null;
				lead_of?: Array<string> | null;
			} | null;
		}> | null;
	};
	'blacklist.addCompanies': {
		status?: string | null;
		companies?: Array<{
			urn?: string | null;
			name?: string | null;
			description?: string | null;
			logo_url?: string | null;
			universal_name?: string | null;
		}> | null;
		failed?: Array<AimfoxJsonValue> | null;
	};
	'blacklist.addProfile': {
		status?: string | null;
	};
	'blacklist.addProfiles': {
		status?: string | null;
	};
	'blacklist.listCompanies': {
		status?: string | null;
		companies?: Array<{
			urn?: string | null;
			name?: string | null;
			universal_name?: string | null;
			logo_url?: string | null;
			description?: string | null;
		}> | null;
		total?: (number | string) | null;
		page?: (number | string) | null;
		size?: (number | string) | null;
	};
	'blacklist.removeCompany': {
		status?: string | null;
		removed?: string | null;
		was_blacklisted?: boolean | null;
	};
	'blacklist.removeProfile': {
		status?: string | null;
		was_blacklisted?: boolean | null;
	};
	'blacklist.searchProfiles': {
		status?: string | null;
		profiles?: Array<{
			id?: string | null;
			full_name?: string | null;
			public_identifier?: string | null;
			picture_url?: string | null;
			occupation?: string | null;
			urn?: string | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
		}> | null;
		total?: (number | string) | null;
		facets?: Record<string, AimfoxJsonValue> | null;
		page?: (number | string) | null;
		size?: (number | string) | null;
	};
	'campaigns.addAccount': {
		status?: string | null;
	};
	'campaigns.addTargets': {
		status?: string | null;
		profiles?: Array<{
			id?: string | null;
			full_name?: string | null;
			public_identifier?: string | null;
			picture_url?: string | null;
			occupation?: string | null;
			urn?: string | null;
			headless?: boolean | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			custom_variables?: {
				'first name'?: string | null;
				'last name'?: string | null;
			} | null;
		}> | null;
		already_in_list?: Array<{
			profile_url?: string | null;
			custom_variables?: {
				'favorite topic'?: string | null;
			} | null;
		}> | null;
		failed?: Array<{
			profile_url?: string | null;
			custom_variables?: Record<string, AimfoxJsonValue> | null;
		}> | null;
	};
	'campaigns.create': {
		status?: string | null;
		campaign?: {
			id?: string | null;
			list_id?: string | null;
			state?: string | null;
			completed?: boolean | null;
			schedule?: {
				timezone?: {
					name?: AimfoxJsonValue | null;
					offset?: AimfoxJsonValue | null;
				} | null;
				sunday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				monday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				tuesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				wednesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				thursday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				friday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				saturday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
			} | null;
			name?: string | null;
			outreach_type?: AimfoxJsonValue | null;
			inmail_optimization?: AimfoxJsonValue | null;
			created_at?: string | null;
			completion?: (number | string) | null;
			owners?: Array<string> | null;
			template_variables?: {
				custom?: Array<AimfoxJsonValue> | null;
				source?: Array<AimfoxJsonValue> | null;
			} | null;
			autolabel_ids?: AimfoxJsonValue | null;
			start_date?: AimfoxJsonValue | null;
			labels?: Array<AimfoxJsonValue> | null;
			no_pfp?: AimfoxJsonValue | null;
			exclude_active_targets?: boolean | null;
			exclude_previous_targets?: boolean | null;
			uses_connection_note?: AimfoxJsonValue | null;
		} | null;
	};
	'campaigns.delete': {
		status?: string | null;
	};
	'campaigns.deleteTargets': {
		status?: string | null;
		cancelled?: Array<string> | null;
	};
	'campaigns.exportTargets': FileOutput;
	'campaigns.get': {
		status?: string | null;
		campaign?: {
			id?: string | null;
			list_id?: string | null;
			state?: string | null;
			completed?: boolean | null;
			schedule?: {
				timezone?: {
					name?: AimfoxJsonValue | null;
					offset?: AimfoxJsonValue | null;
				} | null;
				sunday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				monday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				tuesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				wednesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				thursday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				friday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				saturday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
			} | null;
			name?: string | null;
			outreach_type?: string | null;
			inmail_optimization?: boolean | null;
			created_at?: (number | string) | null;
			completion?: (number | string) | null;
			owners?: Array<string> | null;
			template_variables?: {
				custom?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
				source?: Array<AimfoxJsonValue> | null;
			} | null;
			autolabel_ids?: Array<AimfoxJsonValue> | null;
			autolabels?: Array<AimfoxJsonValue> | null;
			start_date?: AimfoxJsonValue | null;
			labels?: Array<AimfoxJsonValue> | null;
			no_pfp?: boolean | null;
			exclude_active_targets?: boolean | null;
			exclude_previous_targets?: boolean | null;
			uses_connection_note?: boolean | null;
		} | null;
	};
	'campaigns.getMetrics': {
		status?: string | null;
		metrics?: {
			sent_connections?: (number | string) | null;
			accepted_connections?: (number | string) | null;
			sent_messages?: (number | string) | null;
			replies?: (number | string) | null;
			inmail_replies?: (number | string) | null;
			sent_inmails?: (number | string) | null;
			sent_endorsements?: (number | string) | null;
			views?: (number | string) | null;
			sent_likes?: (number | string) | null;
		} | null;
	};
	'campaigns.getTargetVariables': {
		status?: string | null;
		custom_variable_keys?: Array<string> | null;
		custom_variables?: {
			target_urn?: string | null;
			variables?: {
				CUSTOM_MESSAGE?: string | null;
			} | null;
		} | null;
	};
	'campaigns.list': {
		status?: string | null;
		campaigns?: Array<{
			id?: string | null;
			list_id?: string | null;
			name?: string | null;
			state?: string | null;
			completed?: boolean | null;
			created_at?: (number | string) | null;
			outreach_type?: AimfoxJsonValue | null;
			owners?: Array<string> | null;
			start_date?: AimfoxJsonValue | null;
			uses_connection_note?: AimfoxJsonValue | null;
			labels?: Array<AimfoxJsonValue> | null;
		}> | null;
	};
	'campaigns.listCancelledTargets': {
		status?: string | null;
		targets?: Array<
			| {
					timestamp?: (number | string) | null;
					target_id?: string | null;
					target_urn?: string | null;
					metadata?: {
						variables?: Array<string> | null;
					} | null;
					transition?: string | null;
			  }
			| {
					timestamp?: (number | string) | null;
					target_id?: string | null;
					target_urn?: string | null;
					metadata?: AimfoxJsonValue | null;
					transition?: string | null;
			  }
		> | null;
	};
	'campaigns.listCustomVariables': {
		status?: string | null;
		custom_variable_keys?: Array<string> | null;
		custom_variables?: Array<{
			target_urn?: string | null;
			variables?: {
				FIRST_NAME?: string | null;
				FULL_NAME?: string | null;
				LAST_NAME?: string | null;
				GENERATED_MESSAGE?: string | null;
			} | null;
		}> | null;
	};
	'campaigns.removeAccount': {
		status?: string | null;
	};
	'campaigns.removeTarget': {
		status?: string | null;
		profile?: string | null;
	};
	'campaigns.searchTargets': {
		status?: string | null;
		targets?: Array<{
			id?: string | null;
			full_name?: string | null;
			public_identifier?: string | null;
			picture_url?: string | null;
			occupation?: string | null;
			urn?: string | null;
			headless?: boolean | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			state?: string | null;
			owner?: AimfoxJsonValue | null;
			flow_version_id?: string | null;
			splits?: Record<string, string> | null;
			company?: string | null;
			premium?: boolean | null;
			custom_variables?: Record<string, AimfoxJsonValue> | null;
			source_variables?: Record<string, AimfoxJsonValue> | null;
		}> | null;
		custom_variable_keys?: Array<AimfoxJsonValue> | null;
		total?: (number | string) | null;
		page?: (number | string) | null;
		size?: (number | string) | null;
		facets?: Record<string, AimfoxJsonValue> | null;
	};
	'campaigns.setTargetVariables': {
		status?: string | null;
		response?: Array<{
			custom_variable_keys?: Array<string> | null;
			custom_variables?: {
				target_urn?: string | null;
				variables?: {
					CUSTOM_MESSAGE?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'campaigns.update': {
		status?: string | null;
		campaign?: {
			id?: string | null;
			list_id?: string | null;
			state?: string | null;
			completed?: boolean | null;
			schedule?: {
				timezone?: {
					name?: AimfoxJsonValue | null;
					offset?: AimfoxJsonValue | null;
				} | null;
				sunday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				monday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				tuesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				wednesday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				thursday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				friday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
				saturday?: {
					intervals?: Array<{
						start?: (number | string) | null;
						end?: (number | string) | null;
					}> | null;
				} | null;
			} | null;
			name?: string | null;
			outreach_type?: string | null;
			inmail_optimization?: boolean | null;
			created_at?: (number | string) | null;
			completion?: (number | string) | null;
			owners?: Array<string> | null;
			template_variables?: {
				custom?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
				source?: Array<AimfoxJsonValue> | null;
			} | null;
			autolabel_ids?: Array<AimfoxJsonValue> | null;
			autolabels?: Array<AimfoxJsonValue> | null;
			start_date?: AimfoxJsonValue | null;
			labels?: Array<AimfoxJsonValue> | null;
			no_pfp?: boolean | null;
			exclude_active_targets?: boolean | null;
			exclude_previous_targets?: boolean | null;
			uses_connection_note?: boolean | null;
		} | null;
	};
	'labels.create': {
		status?: string | null;
		label?: {
			id?: string | null;
			agency_id?: string | null;
			name?: string | null;
			color?: string | null;
		} | null;
	};
	'labels.delete': {
		status?: string | null;
	};
	'labels.list': {
		status?: string | null;
		labels?: Array<{
			id?: string | null;
			agency_id?: string | null;
			name?: string | null;
			color?: string | null;
			count?: (number | string) | null;
		}> | null;
	};
	'labels.update': {
		status?: string | null;
		label?: {
			id?: string | null;
			agency_id?: string | null;
			name?: string | null;
			color?: string | null;
		} | null;
	};
	'leads.addLabel': {
		status?: string | null;
	};
	'leads.count': {
		status?: string | null;
		total_leads?: (number | string) | null;
		sync?: boolean | null;
		accounts_sync?: {
			'885983605'?: boolean | null;
			'1222885447'?: boolean | null;
		} | null;
	};
	'leads.createNote': {
		status?: string | null;
		note?: {
			id?: string | null;
			text?: string | null;
			created_at?: string | null;
		} | null;
	};
	'leads.deleteNote': {
		status?: string | null;
	};
	'leads.get': {
		status?: string | null;
		lead?: {
			id?: string | null;
			urn?: string | null;
			public_identifier?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			industry_urn?: string | null;
			occupation?: string | null;
			picture_url?: string | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			work_experience?: Array<{
				company?: {
					urn?: string | null;
					name?: string | null;
					universal_name?: string | null;
					logo_url?: string | null;
				} | null;
				job_title?: string | null;
				employment_type?: {
					urn?: string | null;
					name?: string | null;
				} | null;
				start_date?: {
					month?: (number | string) | null;
					year?: (number | string) | null;
				} | null;
			}> | null;
			education?: Array<{
				school?: {
					name?: string | null;
					urn?: string | null;
					logo_url?: string | null;
				} | null;
				field_of_study?: {
					entity?: {
						urn?: string | null;
						name?: string | null;
					} | null;
				} | null;
				degree?: {
					entity?: {
						urn?: string | null;
						name?: string | null;
					} | null;
				} | null;
			}> | null;
			interests?: Array<{
				name?: string | null;
				type?: string | null;
				url?: string | null;
				logo_url?: string | null;
			}> | null;
			first_scraped_at?: string | null;
			last_scraped_at?: string | null;
			premium?: boolean | null;
			email?: string | null;
			current_experience?: Array<{
				company?: {
					urn?: string | null;
					name?: string | null;
					universal_name?: string | null;
					logo_url?: string | null;
				} | null;
				job_title?: string | null;
				employment_type?: {
					urn?: string | null;
					name?: string | null;
				} | null;
				start_date?: {
					month?: (number | string) | null;
					year?: (number | string) | null;
				} | null;
			}> | null;
			certifications?: Array<AimfoxJsonValue> | null;
			languages?: Array<AimfoxJsonValue> | null;
			skills?: Array<AimfoxJsonValue> | null;
			volunteer_experience?: Array<AimfoxJsonValue> | null;
			twitter_handles?: Array<AimfoxJsonValue> | null;
			phones?: Array<AimfoxJsonValue> | null;
			is_lead?: boolean | null;
			origins?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			notes?: Array<AimfoxJsonValue> | null;
			labels?: Array<AimfoxJsonValue> | null;
			lead_of?: Array<string> | null;
		} | null;
	};
	'leads.getCustomVariables': {
		status?: string | null;
		campaign_id?: string | null;
		flow_id?: string | null;
		state?: string | null;
		custom_variable_keys?: Array<string> | null;
		custom_variables?: {
			first_name?: string | null;
			last_name?: string | null;
		} | null;
	};
	'leads.listFacets': {
		status?: string | null;
		lead_of?: Array<{
			id?: string | null;
			name?: string | null;
			target_count?: (number | string) | null;
		}> | null;
	};
	'leads.listNotes': {
		status?: string | null;
		notes?: Array<{
			id?: string | null;
			text?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'leads.removeLabel': {
		status?: string | null;
	};
	'leads.search': {
		status?: string | null;
		leads?: Array<{
			id?: string | null;
			is_lead?: boolean | null;
			lead_of?: Array<string> | null;
			origins?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			notes?: Array<AimfoxJsonValue> | null;
			labels?: Array<{
				id?: string | null;
				group_id?: string | null;
				agency_id?: string | null;
				name?: string | null;
				color?: string | null;
			}> | null;
			favorite?: boolean | null;
			urn?: string | null;
			public_identifier?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			picture_url?: string | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			occupation?: string | null;
		}> | null;
	};
	'leads.updateNote': {
		status?: string | null;
		note?: {
			id?: string | null;
			text?: string | null;
			created_at?: string | null;
		} | null;
	};
	'lists.create': {
		status?: string | null;
		list?: {
			id?: string | null;
			agency_id?: string | null;
			group_id?: string | null;
			name?: string | null;
			lead_count?: (number | string) | null;
			hidden?: boolean | null;
			next_source_index?: (number | string) | null;
			created_at?: string | null;
			sources?: Array<AimfoxJsonValue> | null;
		} | null;
	};
	'lists.createSource': {
		status?: string | null;
		source?: {
			id?: string | null;
			list_id?: string | null;
			type?: string | null;
			state?: string | null;
			miner?: AimfoxJsonValue | null;
			crm_type?: AimfoxJsonValue | null;
			settings?: {
				identifiers?: Array<string> | null;
			} | null;
			created_at?: string | null;
			progress?: (number | string) | null;
			total?: (number | string) | null;
		} | null;
	};
	'lists.delete': {
		status?: string | null;
	};
	'lists.get': {
		status?: string | null;
		list?: {
			id?: string | null;
			agency_id?: string | null;
			group_id?: string | null;
			name?: string | null;
			lead_count?: (number | string) | null;
			hidden?: boolean | null;
			next_source_index?: (number | string) | null;
			created_at?: string | null;
			campaign_ids?: Array<string> | null;
			last_updated_at?: string | null;
			sources?: Array<{
				id?: string | null;
				list_id?: string | null;
				type?: string | null;
				state?: string | null;
				miner?: string | null;
				crm_type?: AimfoxJsonValue | null;
				settings?: Record<string, AimfoxJsonValue> | null;
				created_at?: string | null;
				progress?: (number | string) | null;
				total?: (number | string) | null;
			}> | null;
		} | null;
	};
	'lists.list': {
		status?: string | null;
		lists?: Array<{
			id?: string | null;
			agency_id?: string | null;
			group_id?: string | null;
			name?: string | null;
			lead_count?: (number | string) | null;
			hidden?: boolean | null;
			next_source_index?: (number | string) | null;
			created_at?: string | null;
			last_updated_at?: string | null;
		}> | null;
	};
	'lists.listCustomVariables': {
		status?: string | null;
		custom_variable_keys?: Array<string> | null;
		custom_variables?: Array<{
			target_urn?: string | null;
			variables?: {
				FIRST_NAME?: string | null;
				COMPANY?: string | null;
			} | null;
		}> | null;
		source_variables?: Record<string, AimfoxJsonValue> | null;
	};
	'lists.listSources': {
		status?: string | null;
		sources?: Array<{
			id?: string | null;
			list_id?: string | null;
			type?: string | null;
			state?: string | null;
			miner?: string | null;
			crm_type?: AimfoxJsonValue | null;
			settings?: Record<string, AimfoxJsonValue> | null;
			created_at?: string | null;
			progress?: (number | string) | null;
			total?: (number | string) | null;
		}> | null;
	};
	'lists.searchLeads': {
		status?: string | null;
		people?: Array<{
			id?: string | null;
			full_name?: string | null;
			public_identifier?: string | null;
			picture_url?: string | null;
			occupation?: string | null;
			urn?: string | null;
			headless?: boolean | null;
			location?: {
				name?: string | null;
				urn?: string | null;
			} | null;
			premium?: boolean | null;
			source_ids?: Array<string> | null;
			direct?: boolean | null;
			removed?: boolean | null;
			blacklisted?: boolean | null;
			custom_variables?: Record<string, AimfoxJsonValue> | null;
			source_variables?: Record<string, AimfoxJsonValue> | null;
		}> | null;
		custom_variable_keys?: Array<AimfoxJsonValue> | null;
		total?: (number | string) | null;
		facets?: Record<string, AimfoxJsonValue> | null;
	};
	'lists.setTargetVariables': {
		status?: string | null;
		response?: Array<{
			target_urn?: string | null;
			variables?: {
				FIRST_NAME?: string | null;
				COMPANY?: string | null;
			} | null;
		}> | null;
	};
	'lists.update': {
		status?: string | null;
		list?: {
			id?: string | null;
			name?: string | null;
		} | null;
	};
	'messages.delete': {
		status?: string | null;
	};
	'messages.edit': {
		status?: string | null;
	};
	'messages.getConversation': {
		status?: string | null;
		messages?: Array<{
			urn?: string | null;
			type?: string | null;
			subject?: AimfoxJsonValue | null;
			body?: string | null;
			sender?: {
				id?: string | null;
				full_name?: string | null;
			} | null;
			created_at?: (number | string) | null;
		}> | null;
	};
	'messages.getLeadConversation': {
		status?: string | null;
		conversation_urn?: string | null;
	};
	'messages.listConversations': {
		status?: string | null;
		conversations?: Array<{
			unread_count?: (number | string) | null;
			connected?: boolean | null;
			last_activity_at?: string | null;
			conversation_urn?: string | null;
			last_message?: {
				urn?: string | null;
				conversation_urn?: string | null;
				created_at?: (number | string) | null;
				subject?: AimfoxJsonValue | null;
				body?: string | null;
				deleted?: boolean | null;
				edited?: boolean | null;
				declined?: boolean | null;
				sender?: {
					id?: string | null;
					full_name?: string | null;
				} | null;
				gif?: AimfoxJsonValue | null;
				links?: Array<AimfoxJsonValue> | null;
				updated_at?: string | null;
				inmail?: boolean | null;
				audio?: AimfoxJsonValue | null;
			} | null;
			participants?: Array<{
				id?: string | null;
				urn?: string | null;
				public_identifier?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				full_name?: string | null;
				picture_url?: string | null;
				location?: {
					name?: string | null;
					urn?: string | null;
				} | null;
				occupation?: string | null;
				is_lead?: boolean | null;
				lead_of?: Array<string> | null;
				labels?: Array<AimfoxJsonValue> | null;
				favorite?: boolean | null;
			}> | null;
			owner?: string | null;
		}> | null;
	};
	'messages.markRead': {
		status?: string | null;
	};
	'messages.react': {
		status?: string | null;
	};
	'messages.send': {
		status?: string | null;
		conversation_urn?: string | null;
		created_at?: (number | string) | null;
		message_urn?: string | null;
	};
	'messages.sendAudio': {
		conversation_urn?: string | null;
		created_at?: (number | string) | null;
		message_urn?: string | null;
		status?: string | null;
	};
	'messages.startConversation': {
		conversation_urn?: string | null;
		created_at?: (number | string) | null;
		message_urn?: string | null;
		status?: string | null;
	};
	'messages.startWithAudio': {
		conversation_urn?: string | null;
		created_at?: (number | string) | null;
		message_urn?: string | null;
		status?: string | null;
	};
	'messages.uploadFile': {
		file_identifier?: string | null;
		file_input?: {
			originalname?: string | null;
			encoding?: string | null;
			mimetype?: string | null;
			size?: (number | string) | null;
		} | null;
		status?: string | null;
	};
	'templates.create': {
		status?: string | null;
		template?: {
			id?: string | null;
			group_id?: string | null;
			agency_id?: string | null;
			type?: string | null;
			name?: string | null;
			message?: string | null;
			subject?: AimfoxJsonValue | null;
			ai_descriptors?: Record<string, AimfoxJsonValue> | null;
			created_at?: string | null;
			edited_at?: AimfoxJsonValue | null;
			attachments?: Array<AimfoxJsonValue> | null;
		} | null;
	};
	'templates.delete': {
		status?: string | null;
	};
	'templates.get': {
		status?: string | null;
		template?: {
			id?: string | null;
			group_id?: string | null;
			agency_id?: string | null;
			type?: string | null;
			name?: string | null;
			message?: string | null;
			subject?: string | null;
			ai_descriptors?: Record<string, AimfoxJsonValue> | null;
			created_at?: string | null;
			edited_at?: AimfoxJsonValue | null;
			attachments?: Array<AimfoxJsonValue> | null;
		} | null;
	};
	'templates.list': {
		status?: string | null;
		templates?: Array<{
			id?: string | null;
			group_id?: string | null;
			agency_id?: string | null;
			type?: string | null;
			name?: string | null;
			message?: string | null;
			subject?: AimfoxJsonValue | null;
			ai_descriptors?: Record<string, AimfoxJsonValue> | null;
			created_at?: string | null;
			edited_at?: AimfoxJsonValue | null;
			attachments?: Array<AimfoxJsonValue> | null;
		}> | null;
	};
	'templates.update': {
		status?: string | null;
		template?: {
			id?: string | null;
			group_id?: string | null;
			agency_id?: string | null;
			type?: string | null;
			name?: string | null;
			message?: string | null;
			subject?: AimfoxJsonValue | null;
			ai_descriptors?: Record<string, AimfoxJsonValue> | null;
			created_at?: string | null;
			edited_at?: string | null;
			attachments?: Array<AimfoxJsonValue> | null;
		} | null;
	};
	'webhooks.create': {
		status?: string | null;
		webhook?: {
			id?: string | null;
			workspace_id?: string | null;
			name?: string | null;
			events?: Array<string> | null;
			url?: string | null;
			account_id?: AimfoxJsonValue | null;
			deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			integration?: boolean | null;
		} | null;
	};
	'webhooks.delete': {
		status?: string | null;
	};
	'webhooks.list': {
		status?: string | null;
		webhooks?: Array<{
			id?: string | null;
			workspace_id?: string | null;
			name?: string | null;
			events?: Array<string> | null;
			url?: string | null;
			account_id?: AimfoxJsonValue | null;
			deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			integration?: boolean | null;
		}> | null;
	};
	'webhooks.update': {
		status?: string | null;
		webhook?: {
			id?: string | null;
			workspace_id?: string | null;
			name?: string | null;
			events?: Array<string> | null;
			url?: string | null;
			account_id?: AimfoxJsonValue | null;
			deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			integration?: boolean | null;
		} | null;
	};
};
