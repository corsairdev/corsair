import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { AGENT_ROLES } from '@/lib/agent-roles';
import {
	AGENT_SETUP_PROMPT,
	BUILT_INS,
	HERO_SUBTITLE,
	HERO_TITLE,
	PILLARS,
} from '@/lib/home-content';
import { FAQ_ITEMS } from '@/lib/home-faq';
import { CORSAIR_TOOLS, MANAGED_TOOLS } from '@/lib/managed-tools';
import { AGENT_SIGNUP_URL, MCP_URL, SKILL_URL } from '@/lib/site-links';
import { buildHomeMarkdown } from './home-markdown';

describe('buildHomeMarkdown', () => {
	const markdown = buildHomeMarkdown();

	it('opens with frontmatter that points agents at skill.md and signup', () => {
		assert.ok(markdown.startsWith('---\ntitle: Corsair\n'));
		assert.ok(markdown.includes(`agent_skill: ${SKILL_URL}`));
		assert.ok(markdown.includes(`agent_signup: ${AGENT_SIGNUP_URL}`));
		assert.ok(markdown.includes(`# ${HERO_TITLE}`));
		assert.ok(markdown.includes(HERO_SUBTITLE));
	});

	it('gives agents the setup line and the MCP address', () => {
		assert.ok(markdown.includes(AGENT_SETUP_PROMPT));
		assert.ok(AGENT_SETUP_PROMPT.includes(SKILL_URL));
		assert.ok(markdown.includes(MCP_URL));
	});

	it('carries every section the page shows', () => {
		for (const pillar of PILLARS) {
			assert.ok(markdown.includes(pillar.title), pillar.title);
		}
		for (const role of AGENT_ROLES) {
			assert.ok(markdown.includes(role.prompt), role.id);
		}
		for (const tool of MANAGED_TOOLS.filter((t) => t.live)) {
			assert.ok(markdown.includes(`- ${tool.name}:`), tool.name);
		}
		for (const tool of CORSAIR_TOOLS) {
			assert.ok(markdown.includes(`- ${tool.name}: `), tool.name);
		}
		for (const item of BUILT_INS) {
			assert.ok(markdown.includes(`- ${item.name}:`), item.id);
		}
		for (const item of FAQ_ITEMS) {
			assert.ok(markdown.includes(`### ${item.question}`), item.id);
		}
	});

	it('sends people to Hub to sign up, not through /start', () => {
		assert.ok(markdown.includes('Sign up at https://hub.corsair.dev/me'));
		assert.equal(markdown.includes('corsair.dev/start'), false);
	});

	it('has no template-string indentation left in it', () => {
		assert.equal(/\n\t/.test(markdown), false);
	});
});
