import type { Route } from '../transport';

// https://docs.smallest.ai/api-reference/voice-agents
export const routes = {
	'agents.list': {
		method: 'GET',
		path: '/atoms/v1/agent',
		query: [
			'page',
			'offset',
			'search',
			'type',
			'sortField',
			'sortOrder',
			'archived',
		],
		riskLevel: 'read',
		description: 'Lists voice agents.',
	},
	'agents.create': {
		method: 'POST',
		path: '/atoms/v1/agent',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes an agent with one live branch. Write its prompt with drafts.save, then publish it.',
	},
	'agents.duplicate': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/duplicate',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copies the live settings of an agent into a new one in the same organization, without its knowledge base and values of variables. Only for the type single_prompt.',
	},
	'agents.get': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}',
		query: ['draftId', 'versionId'],
		riskLevel: 'read',
		description:
			'Gives an agent with its live settings and prompt, or those of a draft or revision. Of the addresses it calls only the server is shown.',
	},
	'agents.update': {
		method: 'PATCH',
		path: '/atoms/v1/agent/{agentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, description or visibility of an agent. Fields left out stay.',
	},
	'agents.archive': {
		method: 'DELETE',
		path: '/atoms/v1/agent/{agentId}/archive',
		riskLevel: 'destructive',
		description:
			'Archives an agent, so it takes and makes no more calls. agents.restore brings it back.',
	},
	'agents.restore': {
		method: 'DELETE',
		path: '/atoms/v1/agent/{agentId}/archive',
		riskLevel: 'destructive',
		description: 'Brings back an archived agent, which can take calls again.',
	},
	'branches.list': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/branches',
		riskLevel: 'read',
		description:
			'Lists the branches of an agent, which one is live, and which have a draft.',
	},
	'branches.create': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a branch as a copy of another one, to try something without touching live calls.',
	},
	'branches.get': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}',
		riskLevel: 'read',
		description: 'Gives one branch.',
	},
	'branches.rename': {
		method: 'PATCH',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Renames a branch. Main cannot be renamed.',
	},
	'branches.archive': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/archive',
		riskLevel: 'destructive',
		description:
			'Archives a branch for good. Main and the live branch cannot be archived.',
	},
	'branches.makeLive': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/live',
		riskLevel: 'destructive',
		description:
			'Makes a branch live: from now on, calls use its newest revision.',
	},
	'drafts.get': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/draft',
		riskLevel: 'read',
		description: 'Gives the draft of a branch with who changed what.',
	},
	'drafts.save': {
		method: 'PUT',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/draft',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the draft of a branch: prompt, voice, language and more. Calls do not change before drafts.publish. Settings left out stay. The saved ones are read first where Smallest AI takes only the whole of a part. Read agents.get with the draftId before you publish.',
	},
	'drafts.discard': {
		method: 'DELETE',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/draft',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Throws away the draft of a branch, with every change that is not published.',
	},
	'drafts.publish': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/draft/publish',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Publishes the draft of a branch. On the live branch, calls use it as soon as its security check has passed. With the state scanning it is not live yet and the old revision still answers: look at branches.listRevisions with limit 1.',
	},
	'drafts.cancelPublish': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/draft/publish/cancel',
		riskLevel: 'destructive',
		description:
			'Stops a publication whose security check still runs. cancelled is false when none was running.',
	},
	'calls.startTest': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/test-call',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Phones a real number to try a branch, a revision or a draft. Only call somebody who agreed to it. It costs credits.',
	},
	'branches.listRevisions': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/revisions',
		query: ['limit', 'skip'],
		riskLevel: 'read',
		description:
			'Lists the published revisions of a branch, newest first. With limit 1 it tells whether the last publication is done: its status is published then. Calls use it only when isLive is true for the branch in branches.list.',
	},
	'branches.getRevision': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/revisions/{revisionId}',
		riskLevel: 'read',
		description: 'Gives a revision with all its settings.',
	},
	'branches.restoreRevision': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/branches/{branchId}/revisions/{revisionId}/restore',
		riskLevel: 'destructive',
		description:
			'Publishes an older revision again as the newest one. On the live branch, calls use it at once.',
	},
	'branches.compare': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/diff',
		query: ['a', 'b'],
		riskLevel: 'read',
		description:
			'Shows what is different between two revisions or drafts of an agent.',
	},
	'agents.listTemplates': {
		method: 'GET',
		path: '/atoms/v1/agent/template',
		query: ['region'],
		riskLevel: 'read',
		description: 'Lists ready-made agents to start from.',
	},
	'agents.createFromTemplate': {
		method: 'POST',
		path: '/atoms/v1/agent/from-template',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes an agent from a template.',
	},
	'calls.list': {
		method: 'GET',
		path: '/atoms/v1/conversation',
		query: [
			'page',
			'limit',
			'agentIds',
			'campaignIds',
			'callTypes',
			'search',
			'statusFilter',
			'disconnectReasonFilter',
			'callAttemptFilter',
			'durationFilter',
			'sortBy',
			'sortOrder',
			'dateFrom',
			'dateTo',
		],
		comma: [
			'agentIds',
			'campaignIds',
			'callTypes',
			'statusFilter',
			'disconnectReasonFilter',
			'durationFilter',
		],
		riskLevel: 'read',
		description:
			'Lists calls and chats, newest first. Use webhooks to hear of new ones.',
	},
	'calls.getMany': {
		method: 'POST',
		path: '/atoms/v1/conversation/search',
		body: 'json',
		riskLevel: 'read',
		description: 'Gives up to 100 calls by their ids.',
	},
	'calls.get': {
		method: 'GET',
		path: '/atoms/v1/conversation/{callId}',
		riskLevel: 'read',
		description: 'Gives a call with its transcript, result, cost and events.',
	},
	'calls.start': {
		method: 'POST',
		path: '/atoms/v1/conversation/outbound',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Phones a real person right away and lets the agent talk to them. Only call somebody who agreed to be called by an AI voice and to be recorded, at an hour that suits them. It costs credits.',
	},
	'calls.getRecording': {
		method: 'GET',
		path: '/atoms/v1/recordings/{callId}',
		query: ['channel'],
		riskLevel: 'read',
		description:
			'Gives a link to the recording of a call, which works for one hour.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/atoms/v1/campaign',
		query: ['page', 'offset', 'status', 'search', 'sortField', 'sortOrder'],
		riskLevel: 'read',
		description: 'Lists campaigns, which call everybody in an audience.',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/atoms/v1/campaign',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a campaign as a draft. Nobody is called before campaigns.start. Everybody in the audience must have agreed to be called, and lists that were bought or rented are not allowed.',
	},
	'campaigns.createScheduled': {
		method: 'POST',
		path: '/atoms/v1/campaign',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a campaign that starts by itself at a set time, and then phones everybody in the audience, at whatever hour it is there. Who does not answer is called again, 3 times and 15 minutes apart unless you give other values. Compare the audience with calls.listDoNotCall first: Smallest AI does not say that a campaign leaves those numbers out. It costs credits.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/atoms/v1/campaign/{campaignId}',
		riskLevel: 'read',
		description: 'Gives a campaign with its results so far.',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/atoms/v1/campaign/{campaignId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a campaign for good. Pause a running one first and wait until its status is paused.',
	},
	'campaigns.start': {
		method: 'POST',
		path: '/atoms/v1/campaign/{campaignId}/start',
		riskLevel: 'destructive',
		description:
			'Starts a campaign at once, at whatever hour it is there: it phones everybody in the audience, and who does not answer again, 3 times and 15 minutes apart unless the campaign says otherwise. A paused one goes on where it stopped. What a finished one does is not documented. Compare the audience with calls.listDoNotCall first: Smallest AI does not say that a campaign leaves those numbers out. It costs credits.',
	},
	'campaigns.pause': {
		method: 'POST',
		path: '/atoms/v1/campaign/{campaignId}/pause',
		riskLevel: 'destructive',
		description:
			'Pauses a campaign. It takes a moment: campaigns.get shows when its status is paused. Calls that run already go on to their end.',
	},
	'campaigns.exportPeople': {
		method: 'GET',
		path: '/atoms/v1/campaign/{campaignId}/export/by-audience-member',
		riskLevel: 'read',
		description:
			'Gives each person of a campaign with the result and cost of every call.',
	},
	'campaigns.exportCalls': {
		method: 'GET',
		path: '/atoms/v1/campaign/{campaignId}/logs/export',
		reply: 'file',
		accept: 'text/csv',
		riskLevel: 'read',
		description: 'Gives a CSV file with one row for each call of a campaign.',
	},
	'audiences.list': {
		method: 'GET',
		path: '/atoms/v1/audience',
		riskLevel: 'read',
		description: 'Lists the audiences you made: lists of people to call.',
	},
	'audiences.create': {
		method: 'POST',
		path: '/atoms/v1/audience',
		body: 'multipart',
		files: ['file'],
		upTo: 5,
		riskLevel: 'write',
		description: 'Makes an audience from a CSV file. Nobody is called.',
	},
	'audiences.get': {
		method: 'GET',
		path: '/atoms/v1/audience/{audienceId}',
		riskLevel: 'read',
		description: 'Gives one audience.',
	},
	'audiences.delete': {
		method: 'DELETE',
		path: '/atoms/v1/audience/{audienceId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an audience for good. One that a campaign has is refused.',
	},
	'audiences.listMembers': {
		method: 'GET',
		path: '/atoms/v1/audience/{audienceId}/members',
		query: ['page', 'offset'],
		riskLevel: 'read',
		description: 'Lists the people in an audience.',
	},
	'audiences.addMembers': {
		method: 'POST',
		path: '/atoms/v1/audience/{audienceId}/members',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds people to an audience. A campaign that uses it may phone them. Read added and skipped in the reply: people who are in it already or have no phone number are skipped.',
	},
	'audiences.deleteMembers': {
		method: 'DELETE',
		path: '/atoms/v1/audience/{audienceId}/members',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes people out of an audience for good. If nobody is left, the audience itself may be deleted.',
	},
	'audiences.searchMembers': {
		method: 'GET',
		path: '/atoms/v1/audience/{audienceId}/members/search',
		query: ['query'],
		riskLevel: 'read',
		description: 'Finds people in an audience by any of their details.',
	},
	'numbers.list': {
		method: 'GET',
		path: '/atoms/v1/product/all-numbers',
		riskLevel: 'read',
		description:
			'Lists your phone numbers: rented ones and those of your own carrier.',
	},
	'numbers.searchAvailable': {
		method: 'GET',
		path: '/atoms/v1/product/get-available-numbers',
		query: ['countryCode', 'provider', 'areaCode'],
		riskLevel: 'read',
		description: 'Finds up to 5 numbers to rent in a country.',
	},
	'numbers.getRentPrice': {
		method: 'GET',
		path: '/atoms/v1/product/proration-amount',
		riskLevel: 'read',
		description:
			'Tells what renting a number costs today and each month, in US dollars.',
	},
	'numbers.rent': {
		method: 'POST',
		path: '/atoms/v1/product/rent-number',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Rents a phone number. It is charged at once and then every month: read numbers.getRentPrice first. If requiresAction is true, the payment has to be confirmed in Smallest AI.',
	},
	'numbers.release': {
		method: 'POST',
		path: '/atoms/v1/product/release-number',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Gives a rented number back for good. Somebody else can get it. One that an agent or campaign uses is refused.',
	},
	'numbers.listInboundTrunks': {
		method: 'GET',
		path: '/atoms/v1/sip-trunk/inbound',
		riskLevel: 'read',
		description: 'Lists the lines of your own carrier that agents answer on.',
	},
	'numbers.listOutboundTrunks': {
		method: 'GET',
		path: '/atoms/v1/sip-trunk/outbound',
		riskLevel: 'read',
		description: 'Lists the lines of your own carrier that agents call from.',
	},
	'numbers.listOfAgent': {
		method: 'GET',
		path: '/atoms/v1/agent/{agentId}/answers',
		riskLevel: 'read',
		description: 'Lists the numbers and lines an agent answers.',
	},
	'numbers.attach': {
		method: 'POST',
		path: '/atoms/v1/agent/{agentId}/answers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Lets an agent answer real calls on a number or line. One that another agent answers is refused. Needs an Admin.',
	},
	'numbers.detach': {
		method: 'DELETE',
		path: '/atoms/v1/agent/{agentId}/answers/{sourceId}',
		riskLevel: 'destructive',
		description:
			'Stops an agent answering on a number or line. Callers reach nobody there. Needs an Admin.',
	},
	'numbers.setTransfer': {
		method: 'PUT',
		path: '/atoms/v1/agent/{agentId}/transfer-source',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets the number an agent transfers calls from, for all its calls from now on.',
	},
	'knowledge.list': {
		method: 'GET',
		path: '/atoms/v1/knowledgebase',
		riskLevel: 'read',
		description: 'Lists knowledge bases, where agents look things up.',
	},
	'knowledge.create': {
		method: 'POST',
		path: '/atoms/v1/knowledgebase',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes an empty knowledge base.',
	},
	'knowledge.get': {
		method: 'GET',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}',
		riskLevel: 'read',
		description: 'Gives one knowledge base.',
	},
	'knowledge.update': {
		method: 'POST',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name or description of a knowledge base. Fields left out stay.',
	},
	'knowledge.delete': {
		method: 'DELETE',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a knowledge base for good. One that an agent uses is refused.',
	},
	'knowledge.listFiles': {
		method: 'GET',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/items',
		riskLevel: 'read',
		description: 'Lists the files in a knowledge base, and which are ready.',
	},
	'knowledge.deleteFile': {
		method: 'DELETE',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/items/{itemId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a file from a knowledge base.',
	},
	'knowledge.uploadFile': {
		method: 'POST',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/items/upload-media',
		body: 'multipart',
		files: ['media'],
		upTo: 25,
		riskLevel: 'destructive',
		description:
			'Adds a file to a knowledge base. Agents that use it tell callers what is in it. It is read in the background and costs credits.',
	},
	'knowledge.listSitemap': {
		method: 'POST',
		path: '/atoms/v1/knowledgebase/get-sitemap-urls',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the pages in the sitemap of a website, to choose from for knowledge.addPages.',
	},
	'knowledge.addPages': {
		method: 'POST',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/scrape-urls',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Reads web pages into a knowledge base. Agents that use it tell callers what is on them. It costs credits.',
	},
	'knowledge.listPages': {
		method: 'GET',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/scraped-urls',
		riskLevel: 'read',
		description:
			'Lists the web pages in a knowledge base, and which are ready.',
	},
	'knowledge.deletePage': {
		method: 'DELETE',
		path: '/atoms/v1/knowledgebase/{knowledgeBaseId}/scraped-urls/{pageId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a web page from a knowledge base.',
	},
	'tools.list': {
		method: 'GET',
		path: '/atoms/v1/tool',
		riskLevel: 'read',
		description:
			'Lists the tools agents can use in a call, without header and body values. Of their addresses only the server is shown.',
	},
	'tools.create': {
		method: 'POST',
		path: '/atoms/v1/tool',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a tool. An agent uses it once drafts.save has its id in toolRefs and drafts.publish has made that live.',
	},
	'tools.update': {
		method: 'PATCH',
		path: '/atoms/v1/tool/{toolId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a tool at once for every agent that uses it, also in calls. Fields left out stay. The tool is read first and then saved whole, so a change that somebody else makes in the same moment is lost.',
	},
	'tools.delete': {
		method: 'DELETE',
		path: '/atoms/v1/tool/{toolId}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a tool for good. One that an agent uses is refused.',
	},
	'tools.duplicate': {
		method: 'POST',
		path: '/atoms/v1/tool/{toolId}/duplicate',
		riskLevel: 'write',
		description: 'Copies a tool.',
	},
	'tools.listSecrets': {
		method: 'GET',
		path: '/atoms/v1/secret',
		riskLevel: 'read',
		description: 'Lists the names of saved secrets, never their values.',
	},
	'agents.listMetricTemplates': {
		method: 'GET',
		path: '/atoms/v1/disposition-metric-templates',
		riskLevel: 'read',
		description:
			'Lists ready-made questions to answer after each call, for dispositionMetrics in drafts.save.',
	},
	'analytics.getCredits': {
		method: 'GET',
		path: '/atoms/v1/analytics/usage/timeseries',
		query: ['dateFrom', 'dateTo'],
		riskLevel: 'read',
		description: 'Gives the credits spent on each day.',
	},
	'analytics.getSummary': {
		method: 'GET',
		path: '/atoms/v1/analytics/summary',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description:
			'Gives the key numbers of your calls, compared with the time before.',
	},
	'analytics.getVolume': {
		method: 'GET',
		path: '/atoms/v1/analytics/call-volume-timeseries',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Counts calls for each day by how they ended.',
	},
	'analytics.getNumbers': {
		method: 'GET',
		path: '/atoms/v1/analytics/pickup-rate-by-number',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Compares your numbers by how often people answer.',
	},
	'analytics.getHours': {
		method: 'GET',
		path: '/atoms/v1/analytics/hourly-performance',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Shows at which hour of the day people answer.',
	},
	'analytics.getOutcomes': {
		method: 'GET',
		path: '/atoms/v1/analytics/call-outcomes-timeseries',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Counts how calls ended for each day, with totals.',
	},
	'analytics.getDurations': {
		method: 'GET',
		path: '/atoms/v1/analytics/duration-stats',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Tells how long calls take.',
	},
	'analytics.getWeeks': {
		method: 'GET',
		path: '/atoms/v1/analytics/weekly-trends',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Compares weeks by calls, answers and length.',
	},
	'analytics.getAgents': {
		method: 'GET',
		path: '/atoms/v1/analytics/agent-performance',
		query: [
			'agentId',
			'campaignId',
			'callType',
			'dateFrom',
			'dateTo',
			'sortBy',
			'sortOrder',
			'limit',
		],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Compares agents by calls, answers and length.',
	},
	'analytics.getBusyMinutes': {
		method: 'GET',
		path: '/atoms/v1/analytics/concurrency',
		query: ['date', 'agentId', 'includeAgents'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Tells how many calls ran at once in each minute of a day.',
	},
	'analytics.getDay': {
		method: 'GET',
		path: '/atoms/v1/analytics/daily-call-summary',
		query: ['date', 'agentId'],
		comma: ['agentId'],
		riskLevel: 'read',
		description: 'Sums up the calls of one day, with those going on now.',
	},
	'analytics.getAttempts': {
		method: 'GET',
		path: '/atoms/v1/analytics/attempt-cohort',
		query: ['agentId', 'campaignId', 'callType', 'dateFrom', 'dateTo'],
		comma: ['agentId'],
		riskLevel: 'read',
		description:
			'Shows how many people answer at the first, second and third try.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/atoms/v1/webhook',
		riskLevel: 'read',
		description:
			'Lists webhooks and the agents they belong to, without signing secrets. Of their addresses only the server is shown.',
	},
	'account.getConcurrency': {
		method: 'GET',
		path: '/atoms/v1/concurrency',
		riskLevel: 'read',
		description:
			'Tells how many calls can run at once, and what is kept free for each agent.',
	},
	'account.setConcurrency': {
		method: 'PUT',
		path: '/atoms/v1/concurrency/reservations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets how many calls at once are kept free for agents. Fewer are left for the others. Needs an Owner or Admin.',
	},
	'account.getBalance': {
		method: 'GET',
		path: '/atoms/v1/payment/v1/credits/balance',
		riskLevel: 'read',
		description: 'Gives the credits left, in US dollars.',
	},
	'account.listCredits': {
		method: 'GET',
		path: '/atoms/v1/payment/v1/credits/ledger',
		query: ['limit', 'cursor', 'from', 'to', 'type'],
		riskLevel: 'read',
		description:
			'Lists what credits were spent on and bought: the last 7 days unless you give from, and at most 90 days.',
	},
	'account.getSpend': {
		method: 'GET',
		path: '/atoms/v1/payment/v1/credits/usage/breakdown',
		riskLevel: 'read',
		description: 'Gives all credits spent since March 2026, split by product.',
	},
	'account.listInvoices': {
		method: 'GET',
		path: '/atoms/v1/payment/v1/invoices',
		query: ['limit', 'startingAfter'],
		riskLevel: 'read',
		description: 'Lists invoices, newest first.',
	},
	'account.getInvoicePdf': {
		method: 'GET',
		path: '/atoms/v1/payment/v1/invoices/{invoiceId}/pdf',
		riskLevel: 'read',
		description: 'Gives a short-lived link to the PDF of an invoice.',
	},
	'account.get': {
		method: 'GET',
		path: '/atoms/v1/user',
		riskLevel: 'read',
		description: 'Tells whose key this is, and what it may use.',
	},
	'account.getPlan': {
		method: 'GET',
		path: '/atoms/v1/user/subscription',
		riskLevel: 'read',
		description: 'Gives the plan with its limits, features and credits.',
	},
	'calls.listRetries': {
		method: 'GET',
		path: '/atoms/v1/conversation/{callId}/retries',
		riskLevel: 'read',
		description: 'Lists every try of a campaign to reach the same person.',
	},
	'calls.stop': {
		method: 'POST',
		path: '/atoms/v1/conversation/abort',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Ends a call, also one that is waiting or going on. A call that was answered is still charged, and a stopped call of a campaign is not tried again.',
	},
	'calls.listDoNotCall': {
		method: 'GET',
		path: '/atoms/v1/dnc',
		query: ['agentId', 'search', 'sortField', 'sortOrder', 'page', 'offset'],
		riskLevel: 'read',
		description: 'Lists numbers that are not to be called.',
	},
	'speech.create': {
		method: 'POST',
		path: '/waves/v1/tts',
		body: 'json',
		reply: 'file',
		accept: 'application/octet-stream',
		riskLevel: 'destructive',
		description:
			'Turns text into spoken audio and gives the file. It costs credits.',
	},
	'voices.list': {
		method: 'GET',
		path: '/waves/v1/{model}/get_voices',
		riskLevel: 'read',
		description: 'Lists the ready-made voices.',
	},
	'voices.listClones': {
		method: 'GET',
		path: '/waves/v1/voice-cloning',
		riskLevel: 'read',
		description: 'Lists voices made from recordings.',
	},
	'voices.clone': {
		method: 'POST',
		path: '/waves/v1/voice-cloning',
		body: 'multipart',
		files: ['file'],
		upTo: 5,
		riskLevel: 'destructive',
		description:
			'Makes a voice that sounds like the person in a recording. Only do this for somebody who agreed to it. Smallest AI can ask for proof of that.',
	},
	'pronunciations.list': {
		method: 'GET',
		path: '/waves/v1/pronunciation-dicts',
		riskLevel: 'read',
		description: 'Lists the word lists that say how words are spoken.',
	},
	'pronunciations.create': {
		method: 'POST',
		path: '/waves/v1/pronunciation-dicts',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes a word list for speech.create.',
	},
	'pronunciations.update': {
		method: 'PUT',
		path: '/waves/v1/pronunciation-dicts',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Replaces all words of a word list.',
	},
	'pronunciations.delete': {
		method: 'DELETE',
		path: '/waves/v1/pronunciation-dicts',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a word list for good.',
	},
	'speech.transcribe': {
		method: 'POST',
		path: '/waves/v1/stt/',
		query: [
			'model',
			'language',
			'word_timestamps',
			'diarize',
			'keywords',
			'redact_pii',
			'redact_pci',
		],
		body: 'raw',
		whole: true,
		upTo: 25,
		riskLevel: 'read',
		description: 'Turns a recording into text. It costs credits.',
	},
	'account.getModelUsage': {
		method: 'GET',
		path: '/waves/v1/analytics/usage/breakdown',
		query: ['from', 'to', 'model'],
		riskLevel: 'read',
		description:
			'Counts what you used of each speech and language model, over at most 92 days.',
	},
} as const satisfies Record<string, Route>;
