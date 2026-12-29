import { agentphoneOperations } from './endpoints/manifest';
import { getAgentPhoneInputSchema } from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain for the catalog icon', () => {
		expect(docs.domain).toBe('agentphone.ai');
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			agentphoneOperations.map((o) => o.id).sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			if (!getAgentPhoneInputSchema(id).safeParse(example.args).success) {
				failed.push(id);
			}
		}
		for (const example of Object.values(docs.examples)) {
			if (
				!getAgentPhoneInputSchema(example.path).safeParse(example.args).success
			) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
	it('uses a plain E.164 number in the paid lookup example', () => {
		expect(docs.apiExamples['numbers.lookup']?.args.phoneNumbers).toMatch(
			/^\+[1-9]\d{7,14}$/,
		);
	});

	it('shows fields for updating a number and routing it to a SIP trunk', () => {
		expect(docs.apiExamples['numbers.update']?.args.externalId).toEqual(
			expect.any(String),
		);
		const routing = docs.apiExamples['numbers.updateVoiceRouting']?.args;
		expect(routing).toMatchObject({
			method: 'sip_trunk',
			sipTrunkId: expect.any(String),
		});
		expect(routing?.sipTrunkId).not.toBe(routing?.numberId);
	});

	it('shows two or more campaign texts and an opt-out instruction', () => {
		const messages = docs.apiExamples['registration.register']?.args
			.message_samples as string[];
		expect(messages.length).toBeGreaterThanOrEqual(2);
		expect(messages.length).toBeLessThanOrEqual(5);
		expect(messages.every((text) => text.length >= 20)).toBe(true);
		expect(messages.some((text) => /\bSTOP\b/.test(text))).toBe(true);
	});

	it('shows a supported WhatsApp category and an authored body', () => {
		expect(docs.apiExamples['whatsapp.createTemplate']?.args).toMatchObject({
			category: 'UTILITY',
			components: expect.arrayContaining([
				expect.objectContaining({ type: 'BODY', text: expect.any(String) }),
			]),
		});
	});

	it('shows a supported reaction', () => {
		expect(docs.apiExamples['messages.sendReaction']?.args.reaction).toBe(
			'like',
		);
	});
});
