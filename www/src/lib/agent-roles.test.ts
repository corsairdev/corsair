import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { AGENT_ROLES } from './agent-roles';
import { creditsInUsd, MANAGED_TOOLS, priceText } from './managed-tools';
import { getUseCase, starterPrompt } from './use-cases';

describe('agent roles', () => {
	it('have unique ids and read as "Turn Claude into a/an …"', () => {
		const ids = AGENT_ROLES.map((r) => r.id);
		assert.equal(new Set(ids).size, ids.length);
		for (const role of AGENT_ROLES) assert.match(role.title, /^an? [a-z]/i);
	});

	it('show only apps a step uses, and name each one in the prompt', () => {
		for (const role of AGENT_ROLES) {
			assert.ok(
				role.steps.length >= 4 && role.steps.length <= 5,
				`${role.id} has ${role.steps.length} steps`,
			);
			const apps = role.apps.map((a) => a.id);
			assert.equal(
				new Set(apps).size,
				apps.length,
				`${role.id} repeats an app`,
			);
			const used = [...new Set(role.steps.map((s) => s.app))];
			assert.deepEqual(
				apps,
				used,
				`${role.id}: apps must match the steps, in order`,
			);
			for (const app of role.apps) {
				assert.ok(
					role.prompt.includes(app.name),
					`${role.id}: the prompt never names ${app.name}`,
				);
			}
			for (const step of role.steps) {
				assert.match(step.tool, /^[a-zA-Z]+(\.[a-zA-Z]+)+$/);
				assert.ok(
					step.result.length > 0,
					`${role.id}: ${step.tool} has no result`,
				);
			}
			assert.ok(role.answer.length > 0, `${role.id} has no answer`);
		}
	});

	it("mark the recruiter's stage change as approved by the user", () => {
		const recruiter = AGENT_ROLES.find((r) => r.id === 'recruiter');
		const approved = recruiter?.steps.filter((s) => s.approved) ?? [];
		assert.deepEqual(
			approved.map((s) => `${s.app}.${s.tool}`),
			['ashby.application.changeStage'],
		);
	});

	it('link only to use cases that exist', () => {
		for (const role of AGENT_ROLES) {
			if (role.useCase) assert.ok(getUseCase(role.useCase), role.useCase);
		}
	});

	it('name a time zone when a prompt runs on a schedule', () => {
		for (const role of AGENT_ROLES) {
			if (/\bevery\b.*\b\d{1,2}(:\d{2})?(am|pm)\b/i.test(role.prompt)) {
				assert.match(
					role.prompt,
					/(am|pm) [A-Z][a-z]+( [A-Z][a-z]+)* time\b/,
					role.id,
				);
			}
		}
	});
});

describe('managed tools', () => {
	it('price every live call in whole credits, and list each call once', () => {
		for (const tool of MANAGED_TOOLS) {
			const calls = tool.calls.map((c) => c.tool);
			assert.equal(new Set(calls).size, calls.length, tool.app);
			for (const call of tool.calls) {
				if (!tool.live) continue;
				assert.ok(call.price, `${tool.app}.${call.tool} is live with no price`);
				assert.ok(
					Number.isInteger(call.price.credits) && call.price.credits > 0,
					`${tool.app}.${call.tool}`,
				);
			}
		}
		const apps = MANAGED_TOOLS.map((t) => t.app);
		assert.equal(new Set(apps).size, apps.length);
	});

	it('prices credits in dollars at 1,000 per $1', () => {
		assert.equal(creditsInUsd(1), '$0.001');
		assert.equal(creditsInUsd(10), '$0.01');
		assert.equal(creditsInUsd(15), '$0.015');
		assert.equal(creditsInUsd(400), '$0.40');
	});

	it('says how each kind of price is charged', () => {
		assert.deepEqual(priceText({ kind: 'flat', credits: 10 }), {
			credits: '10 credits',
			usd: '$0.01',
		});
		assert.deepEqual(priceText({ kind: 'per', credits: 20, unit: 'page' }), {
			credits: '20 credits / page',
			usd: '$0.02 / page',
		});
		assert.equal(
			priceText({ kind: 'from', credits: 1 }).credits,
			'from 1 credit',
		);
		assert.equal(priceText({ kind: 'upTo', credits: 40 }).usd, 'up to $0.04');
	});
});

describe('starterPrompt', () => {
	it('asks for a read-only example in the named app', () => {
		const prompt = starterPrompt('TextRazor');
		assert.match(prompt, /^Using Corsair, /);
		assert.match(prompt, /TextRazor/);
		assert.match(prompt, /read-only/);
	});
});
