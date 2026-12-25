import type { Route } from '../transport';

// https://docs.litellm.ai/docs/simple_proxy
export const routes = {
	'models.list': {
		method: 'GET',
		path: '/v1/models',
		query: ['team_id'],
		riskLevel: 'read',
		description:
			'Lists the models this key can use, by the names your apps send.',
	},
	'models.listDeployments': {
		method: 'GET',
		path: '/v2/model/info',
		query: ['model', 'page', 'size', 'search', 'blocked', 'access_group'],
		riskLevel: 'read',
		description:
			'Lists the deployments behind the model names, with their provider, limits and prices. A model name can have several.',
	},
	'models.listDeprecations': {
		method: 'GET',
		path: '/v1/model/deprecations',
		query: ['warn_within_days'],
		riskLevel: 'read',
		description:
			'Lists the models on this proxy that their provider switches off soon, with the day.',
	},
	'models.getGroups': {
		method: 'GET',
		path: '/model_group/info',
		query: ['model_group'],
		riskLevel: 'read',
		description:
			'Gives each model name with its providers, prices, limits and what it can do.',
	},
	'credentials.list': {
		method: 'GET',
		path: '/credentials',
		riskLevel: 'read',
		description:
			'Lists the stored credentials for providers by name. Their keys are not shown.',
	},
	'credentials.delete': {
		method: 'DELETE',
		path: '/credentials/{credential_name}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a stored credential. Models that use it fail, or go on with a key from the environment of the server and cost money there.',
	},
	'health.listChecks': {
		method: 'GET',
		path: '/health/history',
		query: ['model', 'status_filter', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'Lists past health checks of the models.',
	},
	'health.listLatest': {
		method: 'GET',
		path: '/health/latest',
		riskLevel: 'read',
		description:
			'Gives the newest health check of each model. No new check is made.',
	},
	'keys.create': {
		method: 'POST',
		path: '/key/generate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a virtual key from a value you choose. Whoever has it can call models and spend money through the proxy, up to its budget. It cannot manage the proxy, not even when it belongs to a proxy admin.',
	},
	'keys.createServiceAccount': {
		method: 'POST',
		path: '/key/service-account/generate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a virtual key for a team that belongs to no person, from a value you choose. It can call models and nothing else, and keeps working when people leave.',
	},
	'keys.update': {
		method: 'POST',
		path: '/key/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, models, limits or end of a virtual key. Fields left out stay. It counts for the next request.',
	},
	'keys.delete': {
		method: 'POST',
		path: '/key/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes virtual keys for good. Apps that use them stop working at once.',
	},
	'keys.get': {
		method: 'GET',
		path: '/key/info',
		query: ['key'],
		riskLevel: 'read',
		description:
			'Gives one virtual key with its limits, state and spend, a deleted one too. The key itself is not shown.',
	},
	'keys.resetSpend': {
		method: 'POST',
		path: '/key/{key}/reset_spend',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Lowers what counts as spent on a virtual key, so that it can spend again. Its budgets for a day or a week start again at 0 too. The request log stays.',
	},
	'keys.list': {
		method: 'GET',
		path: '/key/list?return_full_object=true',
		query: [
			'page',
			'size',
			'user_id',
			'team_id',
			'key_alias',
			'search',
			'status',
		],
		riskLevel: 'read',
		description:
			'Lists the virtual keys with their name, limits and spend. The keys themselves are not shown.',
	},
	'keys.block': {
		method: 'POST',
		path: '/key/block',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Blocks a virtual key. Apps that use it get an error until keys.unblock.',
	},
	'keys.unblock': {
		method: 'POST',
		path: '/key/unblock',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Lets a blocked virtual key work again.',
	},
	'users.create': {
		method: 'POST',
		path: '/user/new',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a person with a role. No key is made and no mail is sent. The person signs in the way your proxy is set up, and joins the teams its config names for new people.',
	},
	'users.get': {
		method: 'GET',
		path: '/v2/user/info',
		query: ['user_id'],
		riskLevel: 'read',
		description: 'Gives one person with role, limits, spend and teams.',
	},
	'users.update': {
		method: 'POST',
		path: '/user/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, email, models or limits of a person. Fields left out stay.',
	},
	'users.setRole': {
		method: 'POST',
		path: '/user/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes what a person may do on the proxy. The keys the person has get the new rights too: with proxy_admin, a key without limited routes controls the whole proxy.',
	},
	'users.list': {
		method: 'GET',
		path: '/user/list',
		query: [
			'role',
			'user_ids',
			'user_email',
			'search',
			'team',
			'page',
			'page_size',
		],
		comma: ['user_ids'],
		riskLevel: 'read',
		description:
			'Lists the people on the proxy with their role, limits and spend.',
	},
	'users.delete': {
		method: 'POST',
		path: '/user/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes people for good, with all their keys.',
	},
	'spend.getDaily': {
		method: 'GET',
		path: '/user/daily/activity',
		query: [
			'start_date',
			'end_date',
			'model',
			'api_key',
			'user_id',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'Gives spend, tokens and requests of each day, split by model, provider and key. The totals in metadata are those of the page, so read on while has_more is true, or use spend.getTotal.',
	},
	'spend.getTotal': {
		method: 'GET',
		path: '/user/daily/activity/aggregated',
		query: [
			'page',
			'page_size',
			'start_date',
			'end_date',
			'model',
			'api_key',
			'user_id',
		],
		riskLevel: 'read',
		description:
			'Gives spend, tokens and requests of a whole period in one reply, split by model, provider and key.',
	},
	'teams.create': {
		method: 'POST',
		path: '/team/new',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a team. Nobody else can use it until it has members or keys. LiteLLM may make the person behind the connected key its first member.',
	},
	'teams.update': {
		method: 'POST',
		path: '/team/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, models or limits of a team, for all its members and keys. Fields left out stay.',
	},
	'teams.addMembers': {
		method: 'POST',
		path: '/team/member_add',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds people to a team as plain members. They can use its models and budget.',
	},
	'teams.removeMember': {
		method: 'POST',
		path: '/team/member_delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a person out of a team and deletes the keys the person had there.',
	},
	'teams.updateMember': {
		method: 'POST',
		path: '/team/member_update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the budget or limits of one person in a team. Fields left out stay.',
	},
	'teams.delete': {
		method: 'POST',
		path: '/team/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes teams for good, with every key that belongs to them and the models that were added for the team alone, with their provider settings. The people stay.',
	},
	'teams.get': {
		method: 'GET',
		path: '/team/info',
		query: ['team_id'],
		riskLevel: 'read',
		description: 'Gives one team with its members, their budgets and its keys.',
	},
	'teams.block': {
		method: 'POST',
		path: '/team/block',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Blocks a team. Every request with one of its keys fails until teams.unblock.',
	},
	'teams.unblock': {
		method: 'POST',
		path: '/team/unblock',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Lets a blocked team work again.',
	},
	'teams.list': {
		method: 'GET',
		path: '/v2/team/list',
		query: ['user_id', 'team_id', 'team_alias', 'search', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'Lists the teams with their models, limits and spend.',
	},
	'teams.addModels': {
		method: 'POST',
		path: '/team/model/add',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Lets a team use more models. A team without a list can use every model, and still can afterwards: give that one a list with teams.update.',
	},
	'teams.removeModels': {
		method: 'POST',
		path: '/team/model/delete',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes models away from a team. The last one cannot be taken away, because LiteLLM reads an empty list as every model.',
	},
	'spend.getDailyByTeam': {
		method: 'GET',
		path: '/team/daily/activity',
		query: [
			'team_ids',
			'start_date',
			'end_date',
			'model',
			'api_key',
			'page',
			'page_size',
		],
		comma: ['team_ids'],
		riskLevel: 'read',
		description:
			'Gives spend, tokens and requests of each day, split by team. The totals in metadata are those of the page, so read on while has_more is true.',
	},
	'spend.getTeamByUser': {
		method: 'GET',
		path: '/team/spend/by_user',
		query: ['team_ids', 'start_date', 'end_date'],
		comma: ['team_ids'],
		riskLevel: 'read',
		description: 'Gives what each person spent in teams over a period.',
	},
	'customers.block': {
		method: 'POST',
		path: '/customer/block',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Marks customers as blocked. LiteLLM answers their requests all the same, unless the check for blocked users is turned on in its config. A budget of 0 stops them too, but only once a request has cost something. Set it with budgets.update, on a budget that nobody else has. An id nobody has is added as a blocked customer.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customer/new',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a customer of your app with an own limit.',
	},
	'customers.get': {
		method: 'GET',
		path: '/customer/info',
		query: ['end_user_id'],
		riskLevel: 'read',
		description: 'Gives one customer with budget and spend.',
	},
	'customers.update': {
		method: 'POST',
		path: '/customer/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, budget or default model of a customer. Fields left out stay.',
	},
	'customers.unblock': {
		method: 'POST',
		path: '/customer/update',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Takes the mark of customers.block away.',
	},
	'customers.delete': {
		method: 'POST',
		path: '/customer/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes customers for good. The next request for one of them adds the customer again, without the old limit or block.',
	},
	'customers.list': {
		method: 'GET',
		path: '/customer/list',
		query: ['page', 'page_size', 'search'],
		riskLevel: 'read',
		description:
			'Lists the customers of your apps, with their budget and spend. LiteLLM calls them end users.',
	},
	'spend.getDailyByCustomer': {
		method: 'GET',
		path: '/customer/daily/activity',
		query: [
			'end_user_ids',
			'start_date',
			'end_date',
			'model',
			'api_key',
			'page',
			'page_size',
			'team_ids',
		],
		comma: ['end_user_ids', 'team_ids'],
		riskLevel: 'read',
		description:
			'Gives spend, tokens and requests of each day, split by customer. The totals in metadata are those of the page, so read on while has_more is true.',
	},
	'budgets.list': {
		method: 'GET',
		path: '/management/v1/budgets',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the budgets, those the server made for one key, person or team among them.',
	},
	'teams.listMembers': {
		method: 'GET',
		path: '/management/v1/teams/{team_id}/members',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the members of a team with their role, spend and budget there.',
	},
	'spend.listRequests': {
		method: 'GET',
		path: '/spend/logs/v2',
		query: [
			'api_key',
			'user_id',
			'request_id',
			'team_id',
			'min_spend',
			'max_spend',
			'start_date',
			'end_date',
			'page',
			'page_size',
			'status_filter',
			'model_group',
			'key_alias',
			'end_user',
			'sort_by',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'Lists single requests with their cost, tokens, model, key and result. The texts of questions and answers are left out.',
	},
	'budgets.create': {
		method: 'POST',
		path: '/budget/new',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a budget that keys, customers and teams can share. It counts for nobody until it is given to them.',
	},
	'budgets.update': {
		method: 'POST',
		path: '/budget/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a budget for everyone who has it. Fields left out stay.',
	},
	'budgets.get': {
		method: 'POST',
		path: '/budget/info',
		body: 'json',
		riskLevel: 'read',
		description: 'Gives budgets by name. One that does not exist is left out.',
	},
	'budgets.delete': {
		method: 'POST',
		path: '/budget/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a budget. Whoever had it is left without that limit.',
	},
	'models.update': {
		method: 'PATCH',
		path: '/model/{model_id}/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a deployment that apps may be using right now. Fields left out stay.',
	},
	'models.block': {
		method: 'POST',
		path: '/model/block',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stops a deployment. It gets no more requests until models.unblock.',
	},
	'models.unblock': {
		method: 'POST',
		path: '/model/unblock',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Lets a stopped deployment take requests again.',
	},
	'models.delete': {
		method: 'POST',
		path: '/model/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a deployment. Requests for its name fail when no other deployment has it. One from the config file cannot be deleted here. The only model of a team is refused, because LiteLLM reads an empty list as every model.',
	},
	'models.create': {
		method: 'POST',
		path: '/model/new',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a deployment. Apps can use it at once, and the provider charges for what they do. The key of the provider comes from a stored credential or from the environment of the server.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tag/new',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a tag that requests can carry, with an own budget.',
	},
	'tags.update': {
		method: 'POST',
		path: '/tag/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the description, deployments or budget of a tag. Fields left out stay.',
	},
	'tags.get': {
		method: 'POST',
		path: '/tag/info',
		body: 'json',
		mixed: true,
		riskLevel: 'read',
		description: 'Gives tags by name with their models and budget.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tag/list',
		query: ['start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'Lists the tags that requests can carry, with their budget. Tags your apps made up on their own are there too.',
	},
	'tags.delete': {
		method: 'POST',
		path: '/tag/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag. Its budget and the spend that was logged stay, and requests with the tag are no longer limited by it.',
	},
	'spend.getDailyByTag': {
		method: 'GET',
		path: '/tag/daily/activity',
		query: [
			'tags',
			'start_date',
			'end_date',
			'model',
			'api_key',
			'page',
			'page_size',
		],
		comma: ['tags'],
		riskLevel: 'read',
		description:
			'Gives spend, tokens and requests of each day, split by tag. The totals in metadata are those of the page, so read on while has_more is true.',
	},
	'spend.estimate': {
		method: 'POST',
		path: '/cost/estimate',
		body: 'json',
		riskLevel: 'read',
		description:
			'Works out what requests to a model would cost. Nothing is sent to the model.',
	},
	'fallbacks.set': {
		method: 'POST',
		path: '/fallback',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets which models step in when a model fails, in place of the ones before. Requests that move there cost what those models cost.',
	},
	'fallbacks.get': {
		method: 'GET',
		path: '/fallback/{model}',
		query: ['fallback_type'],
		riskLevel: 'read',
		description: 'Gives the models that step in when a model fails.',
	},
	'fallbacks.delete': {
		method: 'DELETE',
		path: '/fallback/{model}',
		query: ['fallback_type'],
		riskLevel: 'destructive',
		description: 'Takes away the models that step in when a model fails.',
	},
	'guardrails.createFilter': {
		method: 'POST',
		path: '/guardrails',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a guardrail that blocks or hides kinds of data and words in requests. It runs on the server itself.',
	},
	'guardrails.test': {
		method: 'POST',
		path: '/guardrails/apply_guardrail',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Runs a guardrail on a text and tells whether it blocks it or what it leaves. The text goes to the service behind the guardrail, which can charge for it.',
	},
	'guardrails.getUsage': {
		method: 'GET',
		path: '/guardrails/usage/overview',
		query: ['start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'Counts how often each guardrail ran and how often it stepped in.',
	},
	'guardrails.get': {
		method: 'GET',
		path: '/guardrails/{guardrail_id}',
		riskLevel: 'read',
		description: 'Gives one guardrail.',
	},
	'guardrails.update': {
		method: 'PATCH',
		path: '/guardrails/{guardrail_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name of a guardrail, when it runs, and whether it checks every request. Fields left out stay.',
	},
	'guardrails.setFilterRules': {
		method: 'PATCH',
		path: '/guardrails/{guardrail_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces what a guardrail from guardrails.createFilter looks for, also patterns that were made in the web page. Another kind of guardrail is refused.',
	},
	'guardrails.delete': {
		method: 'DELETE',
		path: '/guardrails/{guardrail_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a guardrail. Requests are no longer checked by it.',
	},
	'guardrails.list': {
		method: 'GET',
		path: '/v2/guardrails/list',
		riskLevel: 'read',
		description:
			'Lists the guardrails with when they run and what they look for.',
	},
	'policies.list': {
		method: 'GET',
		path: '/policy/list',
		riskLevel: 'read',
		description:
			'Lists the policies that put guardrails on teams, keys and models.',
	},
	'prompts.create': {
		method: 'POST',
		path: '/prompts',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a prompt to one environment. Apps can call it by its id. An id that is there already, in any environment, is refused.',
	},
	'prompts.list': {
		method: 'GET',
		path: '/prompts/list',
		query: ['environment'],
		riskLevel: 'read',
		description:
			'Lists the prompts, each in its newest version in every environment it is in.',
	},
	'prompts.get': {
		method: 'GET',
		path: '/prompts/{prompt_id}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Gives a prompt in its newest version in one environment.',
	},
	'prompts.getVersion': {
		method: 'GET',
		path: '/prompts/{prompt_id}',
		query: ['environment', 'version'],
		riskLevel: 'read',
		description: 'Gives one version of a prompt in one environment.',
	},
	'prompts.update': {
		method: 'PUT',
		path: '/prompts/{prompt_id}',
		body: 'json',
		repeat: ['prompt_id'],
		riskLevel: 'destructive',
		description:
			'Saves a new version of a prompt in one environment. Apps that use this environment get it at once. An app that names none gets production, or else staging, or else development. The versions before stay.',
	},
	'prompts.delete': {
		method: 'DELETE',
		path: '/prompts/{prompt_id}',
		query: ['environment'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a prompt with all its versions in one environment. Apps that call it there fail, or get it from the next environment. One version alone cannot be deleted.',
	},
	'prompts.listVersions': {
		method: 'GET',
		path: '/prompts/{prompt_id}/versions',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Lists the versions of a prompt in one environment.',
	},
	'accessGroups.list': {
		method: 'GET',
		path: '/v1/access_group',
		riskLevel: 'read',
		description:
			'Lists the access groups: sets of models that teams and keys get together.',
	},
	'accessGroups.create': {
		method: 'POST',
		path: '/v1/access_group',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds an access group and lets the teams and keys in it use its models.',
	},
	'accessGroups.get': {
		method: 'GET',
		path: '/v1/access_group/{access_group_id}',
		riskLevel: 'read',
		description: 'Gives one access group with its models, teams and keys.',
	},
	'accessGroups.update': {
		method: 'PUT',
		path: '/v1/access_group/{access_group_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an access group and so what its teams and keys can use. Fields left out stay, lists are replaced.',
	},
	'accessGroups.delete': {
		method: 'DELETE',
		path: '/v1/access_group/{access_group_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an access group. Its teams and keys lose what it gave them.',
	},
} as const satisfies Record<string, Route>;
