/**
 * Blog posts merged into another post: next.config.ts redirects (308) each
 * one, page and `.md`, to its hub, and src/lib/blog.ts reads them as
 * unpublished (index, sitemap, llms-full.txt, "Keep reading"). Their rows stay
 * published in blog_post, so removing a slug here brings the post back.
 */
const N8N_HUB = 'corsair-vs-n8n-ai-workflow-automation-agentic-orchestration';
const ZAPIER_HUB = 'corsair-vs-zapier-ai-agent-integration-layer';

export const RETIRED_POSTS: Readonly<Record<string, string>> = {
	// 2026-12-18: the corsair-vs-n8n and corsair-vs-zapier series, one hub each.
	'corsair-vs-n8n-ai-agent-tool-access': N8N_HUB,
	'corsair-vs-n8n-customer-facing-ai-integrations': N8N_HUB,
	'corsair-vs-n8n-testing-version-control-deployment': N8N_HUB,
	'corsair-vs-n8n-api-retries-duplicate-prevention': N8N_HUB,
	'corsair-vs-n8n-human-approval-ai-agent-actions': N8N_HUB,
	'corsair-vs-n8n-preventing-conflicting-updates-agents-users': N8N_HUB,
	'corsair-vs-n8n-sensitive-data-integration-logs': N8N_HUB,
	'corsair-vs-n8n-files-attachments-ai-workflows': N8N_HUB,
	'corsair-vs-zapier-ai-agent-tool-calling': ZAPIER_HUB,
	'corsair-vs-zapier-ai-agent-integrations-no-connector': ZAPIER_HUB,
	'corsair-vs-zapier-bulk-data-pagination-api-rate-limits': ZAPIER_HUB,
	'corsair-vs-zapier-ai-agent-input-validation': ZAPIER_HUB,
	'corsair-vs-zapier-verify-route-webhooks-ai-agents': ZAPIER_HUB,
	'corsair-vs-zapier-ai-agent-dashboard-sync': ZAPIER_HUB,
	'corsair-vs-zapier-ai-agent-data-filtering': ZAPIER_HUB,
};
