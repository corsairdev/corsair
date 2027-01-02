/** The tools of Framer's MCP server that this plugin calls. */
export const FRAMER_TOOLS = [
	'list_workspaces',
	'list_projects',
	'create_project',
	'open_project',
	'exec',
	'read_only_exec',
	'read_docs',
	'create_upload_url',
] as const;
export type FramerTool = (typeof FRAMER_TOOLS)[number];

/**
 * The tools it leaves out, and why. A test compares both lists with the one in
 * ./test-data/tools.json, so a new tool of Framer's is noticed.
 */
export const LEFT_OUT: Record<string, string> = {
	find_open_editors: 'for the editor Framer shows inside a chat',
	open_canvas: 'shows the editor inside a chat',
	open_preview: 'shows the preview inside a chat',
	open_cms: 'shows the CMS inside a chat',
	open_settings: 'shows the settings inside a chat',
	open_localization: 'shows the translations inside a chat',
	open_analytics: 'shows the analytics inside a chat',
	show_projects: 'shows the projects inside a chat',
	mention_projects: 'for @-mentions in ChatGPT',
	follow_agent: "for Framer's widget only",
	get_editor_url: "for Framer's widgets only",
	get_guest_claim_token: "for Framer's editor only",
	login: 'for guests without an account',
	view_image:
		'shows an image inside a chat; pages.screenshot gives its address',
	export_analytics: 'analytics.query reads the same events',
	get_export_status: 'analytics.query reads the same events',
	submit_feedback: 'sends Framer a report about its own tools',
};
