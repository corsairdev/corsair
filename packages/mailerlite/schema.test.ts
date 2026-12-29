import { z } from 'zod';
import {
	AutomationSteps,
	AutomationTemplates,
	AutomationTriggers,
	Emails,
	ProductVariants,
} from './endpoints';
import {
	MailerLiteAutomationResponseSchema,
	MailerLiteAutomationTriggerUpdateResponseSchema,
	MailerLiteEndpointInputSchemas,
	MailerLiteEndpointOutputSchemas,
	MailerLiteProductResponseSchema,
} from './endpoints/types';
import { mailerLiteEndpointSchemas } from './index';
import { MailerLiteSchema } from './schema';

describe('MailerLite database schema', () => {
	it('uses a semver schema version and declares no persisted entities', () => {
		expect(MailerLiteSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(MailerLiteSchema.entities).toEqual({});
	});
});

describe('MailerLite endpoint schema registry', () => {
	it('registers input and output Zod schemas for every route operation', () => {
		const schemas = Object.values(mailerLiteEndpointSchemas);
		expect(schemas.length).toBeGreaterThan(150);
		expect(Object.keys(MailerLiteEndpointInputSchemas).sort()).toEqual(
			Object.keys(mailerLiteEndpointSchemas).sort(),
		);
		expect(Object.keys(MailerLiteEndpointOutputSchemas).sort()).toEqual(
			Object.keys(mailerLiteEndpointSchemas).sort(),
		);
		for (const schema of schemas) {
			expect(schema.input).toBeInstanceOf(z.ZodType);
			expect(schema.output).toBeInstanceOf(z.ZodType);
		}
	});

	it('uses complete schemas for compound automation, product, and email responses', () => {
		expect(AutomationSteps.copy.outputSchema).toBe(
			MailerLiteAutomationResponseSchema,
		);
		expect(AutomationSteps.reorder.outputSchema).toBe(
			MailerLiteAutomationResponseSchema,
		);
		expect(AutomationTemplates.createFromTemplate.outputSchema).toBe(
			MailerLiteAutomationResponseSchema,
		);
		expect(AutomationTriggers.get.outputSchema).not.toBe(
			MailerLiteAutomationTriggerUpdateResponseSchema,
		);
		expect(AutomationTriggers.create.outputSchema).not.toBe(
			MailerLiteAutomationTriggerUpdateResponseSchema,
		);
		expect(AutomationTriggers.update.outputSchema).toBe(
			MailerLiteAutomationTriggerUpdateResponseSchema,
		);
		expect(
			MailerLiteAutomationTriggerUpdateResponseSchema.safeParse({
				data: {
					trigger: {
						id: 'trigger-1',
						type: 'subscriber_joins_group',
						group_ids: ['group-1'],
					},
					trigger_data: { valid: true },
					qualified_subscribers_count: 10,
				},
			}).success,
		).toBe(true);
		expect(
			AutomationTriggers.get.outputSchema.safeParse({
				data: { trigger: { id: 'trigger-1' } },
			}).success,
		).toBe(false);
		for (const endpoint of [
			ProductVariants.create,
			ProductVariants.update,
			ProductVariants.delete,
		]) {
			expect(endpoint.outputSchema).toBe(MailerLiteProductResponseSchema);
		}
		expect(Emails.restoreVersion.outputSchema).toBe(Emails.get.outputSchema);
		expect(
			MailerLiteAutomationResponseSchema.parse({
				data: { id: 'automation-1', building_in_progress: true },
			}).data.building_in_progress,
		).toBe(true);
	});

	it('rejects unknown subscriber create and update keys', () => {
		const create = mailerLiteEndpointSchemas['subscribers.create']?.input;
		const update = mailerLiteEndpointSchemas['subscribers.update']?.input;
		expect(
			create?.safeParse({ body: { email: 'person@mailerlite.test' } }).success,
		).toBe(true);
		expect(
			create?.safeParse({
				body: {
					email: 'person@mailerlite.test',
					webhook_url: 'https://mailer.test',
				},
			}).success,
		).toBe(false);
		expect(
			update?.safeParse({
				id: '123',
				body: { status: 'active', resubscribe: true },
			}).success,
		).toBe(false);
	});

	it('keeps subscriber status and resubscription explicit', () => {
		const schema = mailerLiteEndpointSchemas['subscribers.create']?.input;
		expect(
			schema?.safeParse({ body: { email: 'person@mailerlite.test' } }).success,
		).toBe(true);
		expect(
			schema?.safeParse({
				body: { email: 'person@mailerlite.test', resubscribe: true },
			}).success,
		).toBe(true);
		expect(
			schema?.safeParse({ body: { email: 'not-an-email', status: 'active' } })
				.success,
		).toBe(false);
	});

	it('requires campaign messages before scheduling regular campaign drafts', () => {
		const schema = mailerLiteEndpointSchemas['campaigns.create']?.input;
		expect(
			schema?.safeParse({ body: { name: 'Monthly note', type: 'regular' } })
				.success,
		).toBe(false);
		expect(
			schema?.safeParse({
				body: {
					name: 'Monthly note',
					type: 'regular',
					emails: [
						{
							subject: 'News',
							from_name: 'Team',
							from: 'sender@mailerlite.test',
						},
					],
				},
			}).success,
		).toBe(true);
	});

	it('requires the current email etag when restoring a version', () => {
		const schema = mailerLiteEndpointSchemas['emails.restoreVersion']?.input;
		expect(
			schema?.safeParse({
				emailId: 'email-1',
				versionId: 'version-1',
				body: { etag: '42' },
			}).success,
		).toBe(true);
		expect(
			schema?.safeParse({ emailId: 'email-1', versionId: 'version-1' }).success,
		).toBe(false);
		expect(
			schema?.safeParse({
				emailId: 'email-1',
				versionId: 'version-1',
				body: { etag: '42', undocumented: true },
			}).success,
		).toBe(false);
	});

	it('validates automation step data by documented step shape', () => {
		const schema = mailerLiteEndpointSchemas['automationSteps.create']?.input;
		expect(
			schema?.safeParse({
				automationId: 'auto-1',
				body: { type: 'delay', data: { unit: 'days', value: 3 } },
			}).success,
		).toBe(true);
		expect(
			schema?.safeParse({
				automationId: 'auto-1',
				body: {
					type: 'delay',
					data: { unit: 'days', value: 3, arbitrary: true },
				},
			}).success,
		).toBe(false);
	});

	it('bounds the documented email idempotency key and validates editor block data', () => {
		const schema = mailerLiteEndpointSchemas['emails.insertBlock']?.input;
		const updateSchema = mailerLiteEndpointSchemas['emails.updateBlock']?.input;
		const body = {
			emailId: 'email-1',
			idempotencyKey: 'request-1',
			body: {
				type: 'paragraph',
				etag: '42',
				editor_content: { content: [{ type: 'text', text: 'Hello' }] },
			},
		};
		expect(schema?.safeParse(body).success).toBe(true);
		expect(
			schema?.safeParse({ ...body, idempotencyKey: 'x'.repeat(256) }).success,
		).toBe(false);
		expect(
			schema?.safeParse({ ...body, body: { ...body.body, undocumented: true } })
				.success,
		).toBe(false);
		expect(
			schema?.safeParse({
				...body,
				body: {
					type: 'social_icon',
					etag: '42',
					editor_content: {
						attrs: {
							items: [
								{
									uuid: 'icon-1',
									type: 'instagram',
									url: 'https://instagram.com/example',
									label: 'Instagram',
									linkId: 1001,
								},
							],
							shape: 'round',
							color: 'black',
							size: 24,
							alignment: 'center',
							targetBlank: true,
						},
					},
				},
			}).success,
		).toBe(true);
		expect(
			updateSchema?.safeParse({
				emailId: 'email-1',
				blockId: 'block-1',
				body: {
					etag: '42',
					editor_content: {
						attrs: {
							items: [
								{
									uuid: 'icon-1',
									type: 'instagram',
									url: 'https://instagram.com/example',
								},
							],
							color: 'black',
						},
					},
				},
			}).success,
		).toBe(true);
		expect(
			schema?.safeParse({
				...body,
				body: {
					...body.body,
					type: 'social_icon',
					editor_content: { attrs: { color: [{ type: 'not-an-item' }] } },
				},
			}).success,
		).toBe(false);
	});

	it('lets validateBlock report invalid provider-supported content', () => {
		const validate = mailerLiteEndpointSchemas['emails.validateBlock']?.input;
		const insert = mailerLiteEndpointSchemas['emails.insertBlock']?.input;
		const output = mailerLiteEndpointSchemas['emails.validateBlock']?.output;
		const unknownType = { body: { type: 'future_block', editor_content: {} } };
		const listContent = { body: { type: 'paragraph', editor_content: [] } };
		const malformedObject = {
			body: { type: 'future_block', editor_content: { attrs: { size: [] } } },
		};
		const primitiveContent = {
			body: { type: 'paragraph', editor_content: 'not-an-object-or-list' },
		};

		expect(validate?.safeParse(unknownType).success).toBe(true);
		expect(validate?.safeParse(listContent).success).toBe(true);
		expect(validate?.safeParse(malformedObject).success).toBe(true);
		expect(validate?.safeParse(primitiveContent).success).toBe(false);
		expect(insert?.safeParse(unknownType).success).toBe(false);
		expect(insert?.safeParse(listContent).success).toBe(false);
		expect(
			output?.safeParse({
				valid: false,
				errors: { 'editor_content.attrs.textAlign': ['Invalid alignment'] },
				schema: { version: '2.73.2', hash: 'provider-hash' },
			}).success,
		).toBe(true);
	});

	it('reads incomplete legacy social links but still requires complete write links', () => {
		const legacyEmail = {
			data: {
				id: 'email-1',
				type: 'builder_inline_email',
				emailable_type: 'campaigns',
				emailable_id: 'campaign-1',
				settings: {
					footer: { social_links: [{ type: 'website' }] },
				},
				blocks: [],
			},
			etag: '42',
		};
		expect(Emails.get.outputSchema.safeParse(legacyEmail).success).toBe(true);
		expect(
			Emails.updateSettings.inputSchema.safeParse({
				emailId: 'email-1',
				body: { etag: '42', footer: { social_links: [{ type: 'website' }] } },
			}).success,
		).toBe(false);
	});

	it('accepts numeric and decimal-string prices in imported order responses', () => {
		const output = mailerLiteEndpointSchemas['ecommerceImports.orders']?.output;
		const responseWithPrice = (price: number | string) => ({
			data: [
				{
					id: 'order-1',
					total: price,
					cart: {
						items: [
							{
								price,
								product: { id: 'product-1', price },
							},
						],
					},
				},
			],
		});

		expect(output?.safeParse(responseWithPrice(123.4)).success).toBe(true);
		expect(output?.safeParse(responseWithPrice('123.4')).success).toBe(true);
	});

	it('models 204 results as undefined and rejects malformed documented entities', () => {
		expect(
			mailerLiteEndpointSchemas['groups.delete']?.output.safeParse(undefined)
				.success,
		).toBe(true);
		expect(
			mailerLiteEndpointSchemas['groups.delete']?.output.safeParse({}).success,
		).toBe(false);
		expect(
			mailerLiteEndpointSchemas['subscribers.get']?.output.safeParse({
				data: { id: '1' },
			}).success,
		).toBe(true);
		expect(
			mailerLiteEndpointSchemas['subscribers.get']?.output.safeParse({
				data: {},
			}).success,
		).toBe(false);
	});
});
