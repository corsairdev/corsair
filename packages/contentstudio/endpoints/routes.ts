export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/v1/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the ContentStudio user behind this API key.',
	},
	'workspaces.list': {
		method: 'GET',
		path: '/api/v1/workspaces',
		query: ['search', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the workspaces of the account. Almost every other operation needs a workspace_id from here.',
	},
	'workspaces.create': {
		method: 'POST',
		path: '/api/v1/workspaces',
		query: [],
		riskLevel: 'write',
		description:
			'Create a workspace. It counts against the workspace limit of the plan.',
	},
	'workspaces.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, logo, note, first day of the week or report branding of a workspace. Fields you leave out stay. workspaces.setPublishing changes the time zone and how Instagram posts go out.',
	},
	'workspaces.setPublishing': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the time zone of a workspace, or how all its Instagram posts go out. Posts that are scheduled keep their moment after a new time zone, but the times of queues and categories are read in it, so posts that are queued from then on go out at another moment.',
	},
	'workspaces.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a workspace with its content. ContentStudio schedules the permanent removal.',
	},
	'workspaces.getSettings': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/settings',
		query: [],
		riskLevel: 'read',
		description: 'Read the settings of a workspace.',
	},
	'workspaces.getLimits': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/limits',
		query: [],
		riskLevel: 'read',
		description:
			'Read the plan limits of a workspace and how much of each is used, API requests and AI credits included.',
	},
	'workspaces.pausePosting': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posting/pause',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop all publishing in a workspace. Scheduled posts, posts in review with a future time and drafts that wait for approval become drafts on hold. RSS and evergreen automations are locked too, and resuming does not unlock them.',
	},
	'workspaces.resumePosting': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posting/resume',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start publishing again. With resume, posts whose time is still ahead go out as planned, and posts whose time passed stay drafts. With recurring, every held post gets a new time, starting now. With custom, all of them stay drafts. Automations stay locked.',
	},
	'accounts.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/accounts',
		query: ['platform', 'search', 'validity', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the connected social accounts. The id of each is what posts, queues and analytics take.',
		csv: ['platform', 'validity'],
	},
	'accounts.createConnectLink': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/connect/{platform}',
		query: ['process', 'account_id', 'return_url'],
		riskLevel: 'destructive',
		description:
			'Get a one-time link that connects a social account to the workspace, or reconnects one. Whoever opens it adds their own account, so give it only to the owner of the account. reconnect and analytics need account_id.',
	},
	'accounts.disconnect': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/accounts/{account_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Disconnect a social account from the workspace.',
	},
	'queue.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/accounts/{account_id}/queue',
		query: [],
		riskLevel: 'read',
		description:
			'Read the weekly queue of an account: the times at which queued posts go out, in the time zone of the workspace.',
	},
	'queue.replace': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/accounts/{account_id}/queue',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the whole weekly queue of an account. A day you leave out has no times any more. Posts that wait in the queue of the account get new times, so what goes out when can change.',
	},
	'queue.addSlot': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/accounts/{account_id}/queue/slots',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a time to a day of the queue and turn the day on. Posts that wait in the queue of the account get new times, so what goes out when can change.',
	},
	'queue.removeSlot': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/accounts/{account_id}/queue/slots/{day}/{time}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a time from a day of the queue. A day without a time is turned off. Posts that wait in the queue of the account get new times, so what goes out when can change.',
	},
	'queue.getOptimalTimes': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/scheduling/optimal-times',
		query: [],
		riskLevel: 'read',
		description:
			'Find the best times to post from the past results of the accounts. The times are in the time zone of the workspace.',
	},
	'posts.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/posts',
		query: [
			'status',
			'date_from',
			'date_to',
			'page',
			'per_page',
			'approval_assigned_to',
			'approval_requested_by',
			'labels',
			'campaigns',
			'content_category',
			'created_by',
			'comment_status',
			'platform',
			'accounts',
		],
		riskLevel: 'read',
		description:
			'List posts, filtered by status, date, network, account, label or campaign.',
		csv: ['platform', 'accounts'],
		lists: 'brackets',
	},
	'posts.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one post with its content, accounts, schedule and status.',
	},
	'posts.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a post, or schedule or queue one, on the social accounts you name. With content_category_id it goes to every account of that category too. now publishes at once, for everyone to see, and is refused together with a review. repeat creates more posts by itself. approval or approval_workflow sends it to reviewers first. posts.createDraft saves one without publishing. ContentStudio attaches a workflow after it saves the post, and only warns when that fails. So this reads the workflow first and refuses one that is missing, a draft or without members, and it reports the post with an error when a warning comes back. ContentStudio does not name the defaults for who can see a YouTube or TikTok video, so a post to one of those has to say it in youtube_options.privacy_status or tiktok_options.privacy_level. The plugin looks up the accounts first when it is missing.',
	},
	'posts.createDraft': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posts',
		query: [],
		riskLevel: 'write',
		description:
			'Save a post as a draft. Nothing is published until someone schedules it.',
	},
	'posts.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a post that is not published yet: its text, accounts, schedule and options. Send the whole post, because what you leave out is removed. posts.get names some of it differently (common.content for content, campaign for campaign_id) and does not show the TikTok and Instagram overrides, collaborators on Facebook, trial reels, or the TikTok cover, organic and commercial settings: ask the person before you replace a post that may have them. now publishes it at once. A repeat that is enabled adds more posts, also if the post repeats already. approval_workflow can also restart or remove a review. ContentStudio attaches a workflow after it saves the post, and only warns when that fails. So this reads the workflow first and refuses one that is missing, a draft or without members, and it reports the post with an error when a warning comes back. ContentStudio does not say that an approved post is reviewed again after a change: send approval or approval_workflow if it has to be. ContentStudio does not name the defaults for who can see a YouTube or TikTok video, so a post to one of those has to say it in youtube_options.privacy_status or tiktok_options.privacy_level. The plugin looks up the accounts first when it is missing.',
	},
	'posts.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a post from ContentStudio. With delete_from_social it also tries to delete it from the social networks, on all accounts where it was published unless you name account_ids. Posts on Instagram and TikTok, Facebook stories, posts in Facebook groups and videos on Google Business Profile can only be deleted on the network itself. The reply has a result for each account, and some can fail while others are gone.',
	},
	'posts.review': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}/approval',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve or reject a post that waits for review. An approved post can go out on its accounts.',
	},
	'posts.listComments': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}/comments',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the comments and internal notes that the team left on a post in ContentStudio.',
	},
	'posts.addComment': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/posts/{post_id}/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Leave a comment or an internal note on a post in ContentStudio, not on the social network. Clients and people with a share link may see a comment, and the people you mention may be told.',
	},
	'posts.listFacebookBackgrounds': {
		method: 'GET',
		path: '/api/v1/facebook/text-backgrounds',
		query: [],
		riskLevel: 'read',
		description: 'List the colored backgrounds for text posts on Facebook.',
	},
	'labels.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/labels',
		query: ['page', 'per_page', 'search'],
		riskLevel: 'read',
		description: 'List the labels of a workspace.',
	},
	'labels.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/labels',
		query: [],
		riskLevel: 'write',
		description: 'Create a label.',
	},
	'labels.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/labels/{label_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or color of a label.',
	},
	'labels.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/labels/{label_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a label for good.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/campaigns',
		query: ['page', 'per_page', 'search'],
		riskLevel: 'read',
		description: 'List the campaigns of a workspace.',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/campaigns',
		query: [],
		riskLevel: 'write',
		description: 'Create a campaign, the folder that groups posts.',
	},
	'campaigns.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/campaigns/{campaign_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or color of a campaign.',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/campaigns/{campaign_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a campaign for good. Its posts stay, without a campaign.',
	},
	'categories.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/content-categories',
		query: ['page', 'per_page', 'search'],
		riskLevel: 'read',
		description:
			'List the content categories. A category has its own accounts and weekly times.',
	},
	'categories.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one content category.',
	},
	'categories.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/content-categories',
		query: [],
		riskLevel: 'write',
		description:
			'Create a content category. Without allowed_member_ids everyone in the workspace sees it.',
	},
	'categories.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a content category. Fields you leave out stay, but accounts replaces the whole list of accounts that its posts go to.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a content category with its weekly times. Posts that are scheduled in it stay scheduled.',
	},
	'categories.listSlots': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}/slots',
		query: [],
		riskLevel: 'read',
		description: 'List the weekly times of a category.',
	},
	'categories.addSlot': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}/slots',
		query: [],
		riskLevel: 'write',
		description:
			'Add a weekly time to a category. It is used after the last post that is already scheduled there. Hour 12 AM is midnight, 12 PM is noon.',
	},
	'categories.updateSlot': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}/slots/{slot_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a weekly time of a category to another day or hour. New posts of the category go out at the new time.',
	},
	'categories.deleteSlot': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/content-categories/{category_id}/slots/{slot_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a weekly time from a category.',
	},
	'media.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/media',
		query: [
			'page',
			'per_page',
			'type',
			'search',
			'sort',
			'archived',
			'folder_id',
		],
		riskLevel: 'read',
		description: 'List the images and videos in the content library.',
	},
	'media.addFromUrl': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/media',
		query: [],
		riskLevel: 'write',
		description:
			'Add an image or video to the content library from a public link. The reply has the media ID for posts.',
		form: true,
	},
	'media.setArchived': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/media/archive',
		query: [],
		riskLevel: 'write',
		description:
			'Archive media, or bring it back. Posts that use it keep working.',
	},
	'media.move': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/media/move',
		query: [],
		riskLevel: 'write',
		description:
			'Move media to a folder. null is the top level. Media in the archive comes out of it.',
	},
	'media.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/media/{media_id}',
		query: ['confirmed'],
		riskLevel: 'destructive',
		description:
			'Delete an image or video for good. If a post that is not published yet uses it, ContentStudio refuses unless confirmed is true, and then those posts lose it.',
	},
	'media.listFolders': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/media/folders',
		query: [],
		riskLevel: 'read',
		description: 'List the folders of the content library.',
	},
	'media.createFolder': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/media/folders',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder in the content library.',
	},
	'media.renameFolder': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/media/folders/{folder_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a folder of the content library.',
	},
	'media.deleteFolder': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/media/folders/{folder_id}',
		query: ['confirmed'],
		riskLevel: 'destructive',
		description:
			'Delete a folder with every folder and file in it, for good. If it is not empty, ContentStudio refuses and says how much is in it, unless confirmed is true.',
	},
	'approvalWorkflows.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows',
		query: [],
		riskLevel: 'read',
		description:
			'List the approval workflows: who has to approve a post, level by level.',
	},
	'approvalWorkflows.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/{workflow_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one approval workflow.',
	},
	'approvalWorkflows.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows',
		query: [],
		riskLevel: 'write',
		description:
			'Create an approval workflow with up to 5 levels. It is used when a post names it or when it becomes the default. A draft with levels nobody is in yet can be saved with is_draft true.',
	},
	'approvalWorkflows.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/{workflow_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an approval workflow, so other people may decide what is published. levels replaces all levels. With confirmed, posts that are in review move to the new levels too. As a draft it reviews nothing.',
	},
	'approvalWorkflows.setDefault': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/{workflow_id}/set-default',
		query: [],
		riskLevel: 'destructive',
		description:
			'Use this workflow for the workspace by default. The present default stops being it.',
	},
	'approvalWorkflows.removeDefault': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/{workflow_id}/remove-default',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop using this workflow by default. The workspace then has no default, so new posts can go out without a review.',
	},
	'approvalWorkflows.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/{workflow_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete an approval workflow. If posts are in review with it, ContentStudio refuses unless force is true.',
	},
	'approvalWorkflows.getJob': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/approval-workflows/cascade-jobs/{cascade_job_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how far a change to posts in review is, after approvalWorkflows.update or delete gave a cascade_job_id.',
	},
	'shareLinks.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/share-links',
		query: ['page', 'per_page', 'search'],
		riskLevel: 'read',
		description:
			'List the public links to posts and calendars. The addresses are left out, because anyone who has one can open it: shareLinks.reveal reads one.',
		hide: ['data.*.url', 'data.*.link_id'],
	},
	'shareLinks.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/share-links/{link_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the settings of a public link, without its address.',
		hide: ['data.url', 'data.link_id'],
	},
	'shareLinks.reveal': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/share-links/{link_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read a public link with its address. Anyone who has the address can see the posts behind it, unless the link has a password.',
	},
	'shareLinks.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/share-links',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a public link to posts or to a calendar. Anyone who has it can see them without an account, unless you set a password. Say whether visitors may comment and approve: with allow_external_approval_actions they can.',
	},
	'shareLinks.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/share-links/{link_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a public link, or turn it off with is_disabled. Fields you leave out stay. Turning the password off opens the link to anyone who has it. Turning approval_flow off ends the invitations that are out. The posts of a link cannot change.',
		hide: ['data.url', 'data.link_id'],
	},
	'shareLinks.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/share-links/{link_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a public link. It stops working at once, also for people who still have to approve something.',
	},
	'shareLinks.sendInvitations': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/share-links/{link_id}/send-invitations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email people a link with which they can approve the posts, without an account. If you send it to someone again, their earlier link stops working.',
	},
	'team.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/team-members',
		query: ['search', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List the members of a workspace with their role and rights.',
	},
	'team.invite': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/team-members',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite a person to the workspace by email. They get the role and rights you send.',
		mayBeEmpty: true,
	},
	'team.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/team-members/{member_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the role and rights of a member. member_id is the member_id of team.list, not the user ID.',
	},
	'team.getAccounts': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/team-members/{member_id}/social-accounts',
		query: [],
		riskLevel: 'read',
		description: 'List the social accounts a member may use.',
	},
	'team.setAccounts': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/team-members/{member_id}/social-accounts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set which social accounts a member may use. Each network you name is replaced by your list, an empty list removes all of it, and networks you leave out stay. Posts the member scheduled still go out.',
	},
	'team.remove': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/team-members/{member_id}',
		query: ['confirmed'],
		riskLevel: 'destructive',
		description:
			'Remove a member from the workspace. If they are part of approvals or posts in progress, ContentStudio refuses unless confirmed is true.',
	},
	'rssAutomations.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss',
		query: ['page', 'limit', 'search'],
		riskLevel: 'read',
		description:
			'List the automations that turn new items of an RSS feed into posts.',
	},
	'rssAutomations.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one RSS automation.',
	},
	'rssAutomations.checkFeed': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/validate-feed',
		query: [],
		riskLevel: 'read',
		description: 'Check whether an RSS feed can be read, before you use it.',
	},
	'rssAutomations.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an automation that posts new items of an RSS feed to the accounts by itself, from now on. With review_content the posts wait for a review first. ContentStudio does not say who sees a video that an automation publishes on YouTube or TikTok.',
	},
	'rssAutomations.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an RSS automation. account_selection is always needed and replaces the accounts. Other fields you leave out stay.',
	},
	'rssAutomations.setActive': {
		method: 'PATCH',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}/status',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn an RSS automation on or off. When it is on, it publishes by itself.',
	},
	'rssAutomations.pullNow': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}/history-pull',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read the feed of an automation now. It can publish new posts at once. Items that were published before are skipped.',
	},
	'rssAutomations.listPosts': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}/posts',
		query: ['status', 'page', 'limit'],
		riskLevel: 'read',
		description:
			'List the posts an RSS automation made, or the ones it publishes next.',
	},
	'rssAutomations.listHistory': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}/history',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'List what each reading of the feed found.',
	},
	'rssAutomations.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/automations/rss/{automation_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an RSS automation and the posts it has scheduled, for good. rssAutomations.setActive only pauses it.',
	},
	'evergreenAutomations.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen',
		query: ['page', 'limit', 'search'],
		riskLevel: 'read',
		description:
			'List the automations that publish a set of posts again and again.',
	},
	'evergreenAutomations.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen/{automation_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one evergreen automation with its posts.',
	},
	'evergreenAutomations.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an automation that publishes a set of posts again and again on a schedule, by itself. With the schedule_type fix it stops at end_time. Otherwise it goes on until evergreenAutomations.setActive or delete stops it. ContentStudio does not say who sees a video that an automation publishes on YouTube or TikTok.',
	},
	'evergreenAutomations.addPosts': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen/{automation_id}/posts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add posts to an evergreen automation. It publishes them again and again.',
	},
	'evergreenAutomations.setActive': {
		method: 'PATCH',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen/{automation_id}/status',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn an evergreen automation on or off. When it is on, it publishes by itself.',
	},
	'evergreenAutomations.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/automations/evergreen/{automation_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an evergreen automation and the posts it has scheduled, for good. evergreenAutomations.setActive only pauses it.',
	},
	'inbox.search': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/search',
		query: [],
		riskLevel: 'read',
		description:
			'Search the social inbox: conversations, posts with comments, and reviews.',
	},
	'inbox.getSummary': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/summary',
		query: [],
		riskLevel: 'read',
		description: 'Count the items in the inbox, by state.',
	},
	'inbox.updateItems': {
		method: 'PATCH',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements',
		query: [],
		riskLevel: 'write',
		description:
			'Mark up to 100 inbox items as done or pending, or archive them or bring them back: one of the two in a call. The reply can name items that were not found.',
		mayBeEmpty: true,
	},
	'inbox.markRead': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/{element_ref}/read',
		query: [],
		riskLevel: 'write',
		description: 'Mark an inbox item as read.',
		mayBeEmpty: true,
	},
	'inbox.listMessages': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/inbox/conversations/{conversation_id}/messages',
		query: ['page', 'limit', 'sort_order'],
		riskLevel: 'read',
		description:
			'List the messages of a conversation. conversation_id is the element_id of inbox.search.',
	},
	'inbox.sendMessage': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/conversations/{conversation_id}/messages',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a direct message to a person on Facebook or Instagram. A 409 can mean that nobody knows whether it arrived: read the conversation with inbox.listMessages before you try again.',
		headers: { 'Idempotency-Key': 'idempotency_key' },
		form: true,
	},
	'inbox.listNotes': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/inbox/conversations/{conversation_id}/notes',
		query: [],
		riskLevel: 'read',
		description: 'List the internal notes on a conversation.',
	},
	'inbox.addNote': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/conversations/{conversation_id}/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Add an internal note to a conversation. Only the team sees it.',
		mayBeEmpty: true,
	},
	'inbox.listComments': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/inbox/posts/{post_id}/comments',
		query: ['page', 'limit'],
		riskLevel: 'read',
		description: 'List the comments people left on a published post.',
	},
	'inbox.addComment': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/posts/{post_id}/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Comment on a published post as the account, or answer a comment with comment_id. A 409 can mean that nobody knows whether it arrived: read the comments before you try again. Everyone who sees the post can see it.',
		headers: { 'Idempotency-Key': 'idempotency_key' },
		form: true,
	},
	'inbox.sendPrivateReply': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/posts/{post_id}/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Answer a Facebook comment with a private message to the person who wrote it. A 409 can mean that nobody knows whether it arrived: look before you try again.',
		headers: { 'Idempotency-Key': 'idempotency_key' },
		form: true,
	},
	'inbox.hideComment': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/inbox/comments/{comment_id}/hidden',
		query: [],
		riskLevel: 'destructive',
		description: 'Hide a comment on Facebook or Instagram from other people.',
		mayBeEmpty: true,
	},
	'inbox.showComment': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/inbox/comments/{comment_id}/hidden',
		query: ['platform_type', 'platform_id'],
		riskLevel: 'destructive',
		description: 'Show a hidden comment again.',
		mayBeEmpty: true,
	},
	'inbox.deleteComment': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/inbox/comments/{comment_id}',
		query: ['platform_type', 'platform_id'],
		riskLevel: 'destructive',
		description: 'Delete a comment from the social network.',
		mayBeEmpty: true,
	},
	'inbox.setReviewReply': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/inbox/reviews/{review_id}/reply',
		query: [],
		riskLevel: 'destructive',
		description:
			'Answer a review in public, or replace the answer that is there.',
		mayBeEmpty: true,
	},
	'inbox.deleteReviewReply': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/inbox/reviews/{review_id}/reply',
		query: ['platform_id'],
		riskLevel: 'destructive',
		description: 'Delete the public answer to a review.',
		mayBeEmpty: true,
	},
	'inbox.getContact': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/{element_ref}/contact',
		query: ['platform_id'],
		riskLevel: 'read',
		description:
			'Read the contact details saved for the person behind an inbox item.',
	},
	'inbox.listTags': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/inbox/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags for inbox items.',
	},
	'inbox.createTag': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag for inbox items.',
		mayBeEmpty: true,
	},
	'inbox.addTags': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/{element_ref}/tags',
		query: [],
		riskLevel: 'write',
		description: 'Put tags on an inbox item.',
		mayBeEmpty: true,
	},
	'inbox.removeTag': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/inbox/elements/{element_ref}/tags/{tag_id}',
		query: ['platform_id', 'inbox_type'],
		riskLevel: 'write',
		description: 'Take a tag off an inbox item.',
		mayBeEmpty: true,
	},
	'ai.listImageModels': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/images/models',
		query: [],
		riskLevel: 'read',
		description:
			'List the models for images with their options and cost in credits.',
	},
	'ai.generateImage': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/ai/images/generate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make or change an image with AI and save it in the content library. It uses AI credits.',
	},
	'ai.listVideoModels': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/videos/models',
		query: [],
		riskLevel: 'read',
		description:
			'List the models for videos with their options and cost in credits.',
	},
	'ai.estimateVideo': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/videos/estimate',
		query: [
			'duration_seconds',
			'model',
			'resolution',
			'generation_mode',
			'enable_audio',
			'aspect_ratio',
			'enhance_prompt',
		],
		riskLevel: 'read',
		description: 'Calculate how many credits a video would use.',
	},
	'ai.generateVideo': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/ai/videos/generate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start making a video with AI. The reply has a job_id for ai.getJob. The model, length and resolution decide the price: ask ai.estimateVideo with the same values first. It uses AI credits.',
	},
	'ai.listCarouselTemplates': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/carousels/templates',
		query: [],
		riskLevel: 'read',
		description: 'List the templates for carousels.',
	},
	'ai.estimateCarousel': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/ai/carousels/estimate',
		query: [],
		riskLevel: 'read',
		description:
			'Calculate how many credits a carousel would use. Nothing is made or charged.',
	},
	'ai.generateCarousel': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/ai/carousels/generate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a carousel with AI and save its slides in the content library. It can take 3 minutes, and ContentStudio charges the slides it made even when nobody waits for the answer. If your side stops waiting earlier, the caption and carousel_id are lost and a second call makes and charges a second carousel: look in media.list for the slides first. ai.estimateCarousel gives the price. It uses AI credits.',
		timeout: 300000,
	},
	'ai.listJobs': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/jobs',
		query: ['status', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List the AI jobs of the workspace.',
	},
	'ai.getJob': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/ai/jobs/{job_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read how far an AI job is, and its result.',
	},
	'ai.cancelJob': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/ai/jobs/{job_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel an AI job that still runs. What was made until then can be charged.',
	},
	'brand.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/brand',
		query: [],
		riskLevel: 'read',
		description:
			'Read the brand of the workspace: its style, profile and voice.',
	},
	'brand.update': {
		method: 'PATCH',
		path: '/api/v1/workspaces/{workspace_id}/brand',
		query: [],
		riskLevel: 'write',
		description:
			'Change the brand that AI uses to write and draw. Fields you leave out stay, but a list you send replaces the old one.',
	},
	'analytics.getSummary': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/summary',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read the main numbers of an account for a period: followers, posts, reach, engagement and more. gmb is Google Business Profile and twitter is X. platform_id is the id from accounts.list.',
	},
	'analytics.getAudienceGrowth': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/audience-growth',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read how the followers of an account changed over a period. platform_id is the id from accounts.list.',
	},
	'analytics.getEngagement': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/engagement',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read likes, comments, shares and other engagement per day. platform_id is the id from accounts.list.',
	},
	'analytics.getImpressions': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/impressions',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read how often the content of an account was shown, per day. platform_id is the id from accounts.list.',
	},
	'analytics.getPublishingBehaviour': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/publishing-behaviour',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read how often an account posted, and how that did. platform_id is the id from accounts.list.',
	},
	'analytics.getDemographics': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/demographics',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read the age, gender, job or place of the audience, as far as the network gives it. platform_id is the id from accounts.list.',
	},
	'analytics.getAudienceLocation': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/audience-location',
		query: ['platform_id', 'start_date', 'end_date', 'timezone', 'country'],
		riskLevel: 'read',
		description:
			'Read the countries and cities of the audience. platform_id is the id from accounts.list.',
	},
	'analytics.getHashtags': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/hashtags',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read how the hashtags of an account did. platform_id is the id from accounts.list.',
	},
	'analytics.listTopPosts': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/top-posts',
		query: [
			'platform_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'List the best posts of an account in a period. platform_id is the id from accounts.list.',
	},
	'analytics.getPost': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/post',
		query: ['platform_id', 'timezone', 'post_id'],
		riskLevel: 'read',
		description:
			'Read the numbers of one published post. post_id is the ID on the network. platform_id is the id from accounts.list.',
	},
	'analytics.getReels': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/reels-performance',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read how the reels of an account did. platform_id is the id from accounts.list.',
	},
	'analytics.getInstagramStories': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/instagram/stories-performance',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description: 'Read how the stories of an Instagram account did.',
	},
	'analytics.listTopTweets': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/twitter/top-tweets',
		query: [
			'platform_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
			'order_by',
			'sort_order',
			'order_direction',
			'tweet_type',
		],
		riskLevel: 'read',
		description: 'List the best posts of an X account in a period.',
		csv: ['tweet_type'],
	},
	'analytics.getTweet': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/twitter/tweet',
		query: ['platform_id', 'timezone', 'post_id'],
		riskLevel: 'read',
		description: 'Read the numbers of one post on X.',
	},
	'analytics.getPin': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/pinterest/pin',
		query: ['platform_id', 'post_id', 'timezone'],
		riskLevel: 'read',
		description: 'Read the numbers of one pin.',
	},
	'analytics.listTopPins': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/pinterest/top-pins',
		query: [
			'platform_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
			'order_by',
			'order_direction',
			'media_type',
		],
		riskLevel: 'read',
		description: 'List the best pins of an account in a period.',
		csv: ['media_type'],
	},
	'analytics.getYouTubeVideo': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/youtube/video',
		query: ['platform_id', 'timezone', 'post_id'],
		riskLevel: 'read',
		description: 'Read the numbers of one YouTube video.',
	},
	'analytics.getYouTubeWatchTime': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/youtube/watch-time-trend',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description: 'Read the watch time of a YouTube channel.',
	},
	'analytics.getBusinessReviews': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/gmb/reviews',
		query: ['platform_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description: 'Read the reviews and the rating on Google Business Profile.',
	},
	'analytics.getCampaignSummary': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/campaigns-labels/summary',
		query: [],
		riskLevel: 'read',
		description:
			'Read the results of all posts with the given campaigns or labels, over several networks.',
	},
	'analytics.listCampaignPosts': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/campaigns-labels/posts',
		query: [],
		riskLevel: 'read',
		description:
			'List the posts with the given campaigns or labels and their results.',
	},
	'ads.listAccounts': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{channel}/accounts',
		query: ['limit', 'offset', 'search'],
		riskLevel: 'read',
		description:
			'List the connected ad accounts of Google Ads or Meta, with their currency.',
	},
	'ads.getSummary': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{channel}/summary',
		query: ['account_id', 'start_date', 'end_date', 'timezone'],
		riskLevel: 'read',
		description:
			'Read spend, clicks and results of an ad account. Amounts are in the currency of the ad account. account_id comes from ads.listAccounts.',
	},
	'ads.listCampaigns': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{channel}/campaigns',
		query: [
			'account_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
			'search',
			'order_by',
			'order_dir',
			'status',
		],
		riskLevel: 'read',
		description:
			'List ad campaigns with their results. account_id comes from ads.listAccounts.',
	},
	'ads.listAds': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{channel}/ads',
		query: [
			'account_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
			'search',
			'order_by',
			'order_dir',
			'campaign_id',
			'status',
		],
		riskLevel: 'read',
		description:
			'List ads with their results. account_id comes from ads.listAccounts.',
	},
	'ads.getPerformanceOverTime': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{channel}/performance-over-time',
		query: [
			'account_id',
			'start_date',
			'end_date',
			'timezone',
			'metrics',
			'metric',
		],
		riskLevel: 'read',
		description:
			'Read the results of an ad account per day. account_id comes from ads.listAccounts.',
	},
	'ads.listKeywords': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/google-ads/keywords',
		query: [
			'account_id',
			'start_date',
			'end_date',
			'timezone',
			'limit',
			'offset',
			'search',
			'order_by',
			'order_dir',
			'campaign_id',
			'ad_group_id',
			'status',
			'match_type',
		],
		riskLevel: 'read',
		description:
			'List the keywords of Google Ads with their results. account_id comes from ads.listAccounts.',
	},
	'competitors.search': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-search',
		query: ['platform_type', 'search'],
		riskLevel: 'read',
		description: 'Find a competitor on a network, to add it to a report.',
	},
	'competitors.listReports': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-reports',
		query: ['platforms'],
		riskLevel: 'read',
		description: 'List the saved competitor reports.',
	},
	'competitors.getReport': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-reports/{report_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read which competitors are in a report.',
	},
	'competitors.createReport': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-reports',
		query: [],
		riskLevel: 'write',
		description:
			'Save a report with up to 5 competitors. Take them from competitors.search.',
		mayBeEmpty: true,
	},
	'competitors.updateReport': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-reports/{report_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a competitor report. A competitor you leave out is removed.',
		mayBeEmpty: true,
	},
	'competitors.deleteReport': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/analytics/competitor-reports/{report_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a competitor report.',
		mayBeEmpty: true,
	},
	'competitors.compare': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/competitor/data-table-metrics',
		query: [
			'competitor_report_id',
			'start_date',
			'end_date',
			'timezone',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'Compare the numbers of the competitors in a report. competitor_report_id comes from competitors.listReports.',
	},
	'competitors.getFollowerGrowth': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/competitor/followers-growth-comparison',
		query: [
			'competitor_report_id',
			'start_date',
			'end_date',
			'timezone',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'Compare how the followers of the competitors changed. competitor_report_id comes from competitors.listReports.',
	},
	'competitors.listTopPosts': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/{network}/competitor/top-and-least-performing-posts',
		query: [
			'competitor_report_id',
			'start_date',
			'end_date',
			'timezone',
			'sort_order',
		],
		riskLevel: 'read',
		description:
			'List the best and the weakest posts of the competitors. competitor_report_id comes from competitors.listReports.',
	},
	'analyticsLinks.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/share-links',
		query: [],
		riskLevel: 'read',
		description:
			'List the public links to analytics. The addresses are left out, because anyone who has one can open it.',
		hide: ['share_links.*.share_url', 'share_links.*.link_id'],
	},
	'analyticsLinks.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/share-links',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a public link to the analytics of an account. Anyone who has it can read them without an account, unless you set a password. With expires_at null it never ends.',
		mayBeEmpty: true,
	},
	'analyticsLinks.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/analytics/share-links/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a public link to analytics. It stops working at once.',
		mayBeEmpty: true,
	},
	'reports.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/reports',
		query: [],
		riskLevel: 'read',
		description: 'List the reports that were made.',
	},
	'reports.listOptions': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/reports/options',
		query: ['platform_type'],
		riskLevel: 'read',
		description:
			'List the kinds of report and the sections each can have. ContentStudio leaves out a section it does not know, without an error.',
	},
	'reports.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/reports/{report_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one report. export_url is there when its status is completed.',
	},
	'reports.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/reports',
		query: [],
		riskLevel: 'write',
		description:
			'Make a report as a file. It is not ready at once: read it with reports.get until its status is completed.',
	},
	'reports.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/analytics/reports/{report_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a report.',
		mayBeEmpty: true,
	},
	'reportSchedules.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules',
		query: [],
		riskLevel: 'read',
		description: 'List the reports that are made and emailed on a schedule.',
		hide: ['schedules.*.callback_url'],
	},
	'reportSchedules.get': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules/{schedule_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one report schedule.',
		hide: ['schedule.callback_url'],
	},
	'reportSchedules.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make and email a report every day, week or month, from now on. For a week send day_of_week, 0 is Sunday. For a month send day_of_month.',
		mayBeEmpty: true,
	},
	'reportSchedules.setActive': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules/{schedule_id}/state',
		query: [],
		riskLevel: 'destructive',
		description: 'Pause a report schedule, or let it email reports again.',
		mayBeEmpty: true,
	},
	'reportSchedules.runNow': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules/{schedule_id}/run',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make the report of a schedule now and email it to its recipients. The next planned run stays.',
		mayBeEmpty: true,
	},
	'reportSchedules.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/analytics/report-schedules/{schedule_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Stop a report schedule for good. Reports it made stay.',
		mayBeEmpty: true,
	},
	'webhookEndpoints.listEventTypes': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/webhooks/event-types',
		query: [],
		riskLevel: 'read',
		description: 'List the events a webhook can get.',
	},
	'webhookEndpoints.list': {
		method: 'GET',
		path: '/api/v1/workspaces/{workspace_id}/webhooks',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks. Only the host of each address shows, and custom headers are left out, because both can hold a key. Webhooks belong to the owner of the API key. The workspace only pays for the request.',
		maskUrls: ['data.*.url'],
		hide: ['data.*.custom_headers'],
	},
	'webhookEndpoints.create': {
		method: 'POST',
		path: '/api/v1/workspaces/{workspace_id}/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events to an address of yours. Content of posts and messages goes to it from then on. ContentStudio sends a test first and refuses the address if it does not answer. The reply shows the signing secret once. Webhooks belong to the owner of the API key. The workspace only pays for the request.',
		maskUrls: ['data.url'],
		hide: ['data.custom_headers'],
	},
	'webhookEndpoints.update': {
		method: 'PUT',
		path: '/api/v1/workspaces/{workspace_id}/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the address or events of a webhook, or turn it off or on. Fields you leave out stay.',
		maskUrls: ['data.url'],
		hide: ['data.custom_headers'],
	},
	'webhookEndpoints.delete': {
		method: 'DELETE',
		path: '/api/v1/workspaces/{workspace_id}/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook. Events stop at once.',
	},
} as const satisfies Record<string, Route>;
