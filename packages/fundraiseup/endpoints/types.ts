import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
const idempotencyKey = z.string().regex(/^[!-~]{1,255}$/);
export const fundraiseupEndpointInputSchemas = {
	'campaigns.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		account: z
			.string()
			.optional()
			.describe(
				'The ID of the account to filter by, formatted as [A-Z\\d]{8}.',
			),
		designation: z
			.string()
			.optional()
			.describe(
				'The ID of the designation to filter by, formatted as E[A-Z\\d]{7}.',
			),
		types: z
			.array(
				z.enum([
					'regular',
					'gift_catalog',
					'pledge',
					'p2p',
					'tap_to_donate',
					'giving_station',
				]),
			)
			.optional()
			.describe(
				'An optional array of up to 6 campaign types. The response will include only campaigns of a matching type. Not passing this parameter will return regular campaigns only.',
			),
	}),
	'campaigns.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'campaigns.create': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			type: z
				.enum(['regular'])
				.describe('Campaign type. Only `regular` is accepted for now.'),
			account: z
				.string()
				.optional()
				.describe(
					'ID of the subaccount to create the campaign in. Defaults to the account of the API key.',
				),
			code: z
				.string()
				.nullable()
				.optional()
				.describe('Campaign code used for exports and integrations.'),
			content: z
				.strictObject({
					ar: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ar" language.'),
					da: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "da" language.'),
					de: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "de" language.'),
					en: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "en" language.'),
					es: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "es" language.'),
					fi: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "fi" language.'),
					fr: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "fr" language.'),
					he: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "he" language.'),
					hu: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "hu" language.'),
					it: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "it" language.'),
					ja: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ja" language.'),
					ko: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ko" language.'),
					nl: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "nl" language.'),
					no: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "no" language.'),
					pl: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "pl" language.'),
					pt: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "pt" language.'),
					ru: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ru" language.'),
					sv: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "sv" language.'),
					zh: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "zh" language.'),
				})
				.optional()
				.describe('Texts keyed by language code.'),
			end_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Date the campaign is archived automatically, in ISO 8601 format.',
				),
			formats: z
				.array(z.enum(['checkout_modal', 'campaign_page']))
				.optional()
				.describe(
					'Enabled formats. Omitted or empty means no format is enabled.',
				),
			frequencies: z
				.strictObject({
					annual: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of annual recurring donations.'),
					bimonthly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of bimonthly recurring donations.'),
					biweekly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of biweekly recurring donations.'),
					daily: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of daily recurring donations.'),
					every4weeks: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of recurring donations every 4 weeks.'),
					monthly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of monthly recurring donations.'),
					once: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of one-time donations.'),
					quarterly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of quarterly recurring donations.'),
					semiannual: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of semiannual recurring donations.'),
					weekly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of weekly recurring donations.'),
				})
				.optional()
				.describe('Donation frequencies keyed by frequency.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			media: z
				.strictObject({
					ask: z
						.strictObject({
							image_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the main image.'),
							image_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the main image. Cannot be passed together with `video_url`. Pass `null` to remove the stored image.',
								),
							logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the logo image.'),
							logo_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the logo image. Pass `null` to remove the stored logo.',
								),
							video_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'YouTube or Vimeo video URL. Cannot be passed together with `image_url`. Pass `null` to remove the video and show the image of the slot.',
								),
						})
						.optional()
						.describe(
							'Media of the Checkout Modal Ask Page. Needs the Checkout Modal format.',
						),
					campaign_page: z
						.strictObject({
							image_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the main image.'),
							image_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the main image. Cannot be passed together with `video_url`. Pass `null` to remove the stored image.',
								),
							logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the logo image.'),
							logo_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the logo image. Pass `null` to remove the stored logo.',
								),
							video_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'YouTube or Vimeo video URL. Cannot be passed together with `image_url`. Pass `null` to remove the video and show the image of the slot.',
								),
						})
						.optional()
						.describe(
							'Media of the Campaign Page. Needs the Campaign Page format.',
						),
				})
				.optional()
				.describe('Images and videos.'),
			name: z
				.string()
				.optional()
				.describe('Campaign name. Defaults to `New campaign`.'),
			settings: z
				.strictObject({
					ai_default_frequency: z
						.boolean()
						.optional()
						.describe(
							'Let Fundraise Up pick the default frequency for each supporter.',
						),
					anonymous_enabled: z
						.boolean()
						.optional()
						.describe('Let supporters donate anonymously.'),
					ask_page_enabled: z
						.boolean()
						.optional()
						.describe('Show the Ask Page in the Checkout Modal.'),
					campaign_page: z
						.strictObject({
							sharing: z
								.strictObject({
									copy_link: z
										.boolean()
										.optional()
										.describe('Show the copy-link button.'),
									email: z
										.boolean()
										.optional()
										.describe('Show the email sharing button.'),
									facebook: z
										.boolean()
										.optional()
										.describe('Show the Facebook sharing button.'),
									linkedin: z
										.boolean()
										.optional()
										.describe('Show the LinkedIn sharing button.'),
									twitter: z
										.boolean()
										.optional()
										.describe('Show the X (Twitter) sharing button.'),
								})
								.optional()
								.describe('Sharing channels on the Campaign Page.'),
							thank_you: z
								.strictObject({
									include_supporter_data: z
										.boolean()
										.optional()
										.describe('Append supporter data to the redirect URL.'),
									sharing: z
										.strictObject({
											email: z
												.boolean()
												.optional()
												.describe('Show the email sharing button.'),
											facebook: z
												.boolean()
												.optional()
												.describe('Show the Facebook sharing button.'),
											linkedin: z
												.boolean()
												.optional()
												.describe('Show the LinkedIn sharing button.'),
											twitter: z
												.boolean()
												.optional()
												.describe('Show the X (Twitter) sharing button.'),
										})
										.optional()
										.describe('Sharing channels on the thank-you screen.'),
									type: z
										.enum(['thank_you_screen', 'redirect'])
										.optional()
										.describe(
											'Thank-you type: `thank_you_screen` or `redirect`. A redirect needs `redirect_url` in the content of the default language.',
										),
								})
								.optional()
								.describe('Thank-you screen of the Campaign Page.'),
						})
						.optional()
						.describe('Campaign Page settings.'),
					comment_enabled: z
						.boolean()
						.optional()
						.describe('Show the comment field.'),
					consent: z
						.strictObject({
							customized: z
								.strictObject({
									channels: z
										.strictObject({
											email: z
												.boolean()
												.optional()
												.describe('Ask for email consent.'),
											phone_calls: z
												.boolean()
												.optional()
												.describe('Ask for phone call consent.'),
											postal_mail: z
												.boolean()
												.optional()
												.describe('Ask for postal mail consent.'),
											sms: z
												.boolean()
												.optional()
												.describe('Ask for SMS consent.'),
											social_media: z
												.boolean()
												.optional()
												.describe('Ask for social media consent.'),
										})
										.optional()
										.describe('Channels the supporter can consent to.'),
									collection_method: z
										.enum([
											'explicit_opt_in',
											'pre_checked_opt_in',
											'auto_opt_in',
										])
										.optional()
										.describe('How consent is collected.'),
									show_if_required_by_law: z
										.boolean()
										.optional()
										.describe(
											'Show the consent block only where the law requires it.',
										),
								})
								.optional()
								.describe('Options of the customized consent.'),
							general: z
								.strictObject({
									prechecked: z
										.boolean()
										.optional()
										.describe('Pre-check the consent checkbox.'),
									show_if_required_by_law: z
										.boolean()
										.optional()
										.describe(
											'Show the consent checkbox only where the law requires it.',
										),
								})
								.optional()
								.describe('Options of the general consent.'),
							type: z
								.enum(['none', 'general', 'customized'])
								.optional()
								.describe('Consent type: `none`, `general` or `customized`.'),
						})
						.optional()
						.describe('Marketing consent settings.'),
					crypto_enabled: z
						.boolean()
						.optional()
						.describe('Accept crypto donations.'),
					custom_fields: z
						.array(
							z.strictObject({
								name: z.string().describe('Custom field name.'),
								value: z.string().describe('Custom field value.'),
							}),
						)
						.optional()
						.describe(
							'Custom fields attached to donations. The listed fields are added or updated; an empty list removes every custom field of the campaign.',
						),
					default_language: z
						.string()
						.optional()
						.describe(
							'Default language of the campaign as a locale code, for example `en-US`. Must be one of the account interface languages.',
						),
					default_payment_type: z
						.enum(['money', 'crypto'])
						.optional()
						.describe('Payment type selected by default.'),
					disclaimer_enabled: z
						.boolean()
						.optional()
						.describe('Show the disclaimer text.'),
					donation_matching: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable donation matching.'),
							end_date: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Matching end date in ISO 8601 format. Required when `end_date_enabled` is true.',
								),
							end_date_enabled: z
								.boolean()
								.optional()
								.describe('Whether matching ends on `end_date`.'),
							limit: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Total matching limit in the campaign currency. Required when `limit_enabled` is true.',
								),
							limit_enabled: z
								.boolean()
								.optional()
								.describe('Whether matching stops at `limit`.'),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount that is matched, in the campaign currency. `0` matches every donation.',
								),
							ratio: z
								.enum([
									'2:1',
									'1:1',
									'1:2',
									'1:3',
									'1:4',
									'1:5',
									'1:6',
									'1:7',
									'1:8',
									'1:9',
									'1:10',
								])
								.nullable()
								.optional()
								.describe(
									'Matching ratio, for example `1:1` doubles each donation.',
								),
							sponsor_enabled: z
								.boolean()
								.optional()
								.describe('Whether the sponsor is shown.'),
							sponsor_logo: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the sponsor logo image. It is downloaded and stored by Fundraise Up. Pass `null` to remove the stored logo.',
								),
							sponsor_logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode for the sponsor logo.'),
							sponsor_name: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Sponsor name. Required when `sponsor_enabled` is true.',
								),
							start_date: z
								.string()
								.nullable()
								.optional()
								.describe('Matching start date in ISO 8601 format.'),
						})
						.optional()
						.describe('Donation matching settings.'),
					mailing_enabled: z
						.boolean()
						.optional()
						.describe('Show the mailing address fields.'),
					mailing_from_amount: z
						.string()
						.optional()
						.describe(
							'Show the mailing address from this donation amount, in the campaign currency. `0` shows it always.',
						),
					mailing_required: z
						.boolean()
						.optional()
						.describe(
							'Require the mailing address. Cannot be true together with `mailing_enabled: false`.',
						),
					mailing_required_from_amount: z
						.string()
						.optional()
						.describe(
							'Require the mailing address from this donation amount, in the campaign currency.',
						),
					money_enabled: z
						.boolean()
						.optional()
						.describe('Accept money donations.'),
					on_behalf_of_org_enabled: z
						.boolean()
						.optional()
						.describe('Let supporters donate on behalf of an organization.'),
					personalized_amounts: z
						.boolean()
						.optional()
						.describe(
							'Use personalized suggested amounts picked by Fundraise Up instead of the fixed suggested amounts.',
						),
					phone: z
						.strictObject({
							enabled: z
								.boolean()
								.describe('Indicates whether the phone field is shown.'),
							legal_text_enabled: z
								.boolean()
								.describe(
									'Indicates whether the legal text is shown under the phone field.',
								),
							required: z
								.boolean()
								.describe('Indicates whether the phone field is required.'),
						})
						.optional()
						.describe(
							'Phone field settings. Pass all three settings together, or omit the object to keep the Dashboard defaults.',
						),
					post_donation_upsell: z
						.boolean()
						.optional()
						.describe('Offer a recurring upgrade after the donation.'),
					pre_donation_upsell: z
						.boolean()
						.optional()
						.describe('Offer a recurring upgrade before the donation.'),
					questions: z
						.array(z.string())
						.optional()
						.describe(
							'IDs of the questions to ask. The list replaces the current one; an empty list clears the questions.',
						),
					questions_enabled: z
						.boolean()
						.optional()
						.describe('Show the questions step.'),
					supported_languages: z
						.array(
							z.enum([
								'en',
								'es',
								'fr',
								'nl',
								'no',
								'de',
								'fi',
								'ar',
								'sv',
								'it',
								'pt',
								'zh',
								'ja',
								'ko',
								'hu',
								'da',
								'ru',
								'pl',
								'he',
							]),
						)
						.optional()
						.describe(
							'Languages of the campaign as language codes, for example `en`. Must include the default language and be enabled for the account.',
						),
					terms_enabled: z
						.boolean()
						.optional()
						.describe('Show the terms checkbox.'),
					terms_prechecked: z
						.boolean()
						.optional()
						.describe('Pre-check the terms checkbox.'),
					thank_you: z
						.strictObject({
							include_supporter_data: z
								.boolean()
								.optional()
								.describe('Append supporter data to the redirect URL.'),
							sharing: z
								.strictObject({
									email: z
										.boolean()
										.optional()
										.describe('Show the email sharing button.'),
									facebook: z
										.boolean()
										.optional()
										.describe('Show the Facebook sharing button.'),
									linkedin: z
										.boolean()
										.optional()
										.describe('Show the LinkedIn sharing button.'),
									twitter: z
										.boolean()
										.optional()
										.describe('Show the X (Twitter) sharing button.'),
								})
								.optional()
								.describe('Sharing channels on the thank-you screen.'),
							type: z
								.enum(['thank_you_screen', 'redirect'])
								.optional()
								.describe(
									'Thank-you type: `thank_you_screen` or `redirect`. A redirect needs `redirect_url` in the content of the default language.',
								),
						})
						.optional()
						.describe('Thank-you screen of the Checkout Modal.'),
					title_enabled: z
						.boolean()
						.optional()
						.describe(
							'Show the supporter title field. Available only to accounts whose country uses titles.',
						),
					title_required: z
						.boolean()
						.optional()
						.describe(
							'Require the supporter title. Available only to accounts whose country uses titles and needs `title_enabled`.',
						),
					transaction_costs: z
						.enum([
							'default_yes',
							'default_no',
							'only_yes',
							'only_no',
							'smart_covering',
						])
						.optional()
						.describe('How supporters cover transaction costs.'),
					tribute: z
						.strictObject({
							delivery_email: z
								.boolean()
								.optional()
								.describe(
									'Let supporters send a tribute notification by email.',
								),
							delivery_postal_mail: z
								.boolean()
								.optional()
								.describe(
									'Let supporters send a tribute notification by postal mail.',
								),
							highlight_name: z
								.boolean()
								.optional()
								.describe('Highlight the honoree name in the tribute form.'),
						})
						.optional()
						.describe('Tribute options.'),
					tribute_enabled: z
						.boolean()
						.optional()
						.describe('Enable tribute donations.'),
				})
				.optional()
				.describe('Campaign settings.'),
			url_path: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Campaign URL path, unique within the account. Used in the Campaign Page URL.',
				),
		}),
	}),
	'campaigns.update': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		body: z.strictObject({
			code: z
				.string()
				.nullable()
				.optional()
				.describe('Campaign code used for exports and integrations.'),
			content: z
				.strictObject({
					ar: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ar" language.'),
					da: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "da" language.'),
					de: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "de" language.'),
					en: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "en" language.'),
					es: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "es" language.'),
					fi: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "fi" language.'),
					fr: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "fr" language.'),
					he: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "he" language.'),
					hu: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "hu" language.'),
					it: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "it" language.'),
					ja: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ja" language.'),
					ko: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ko" language.'),
					nl: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "nl" language.'),
					no: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "no" language.'),
					pl: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "pl" language.'),
					pt: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "pt" language.'),
					ru: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "ru" language.'),
					sv: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "sv" language.'),
					zh: z
						.strictObject({
							ask: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page text.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Ask Page title.'),
								})
								.optional()
								.describe('Ask Page texts.'),
							campaign_page: z
								.strictObject({
									links: z
										.array(
											z.strictObject({
												label: z.string().describe('Link label.'),
												url: z.string().describe('Link URL.'),
											}),
										)
										.max(3)
										.optional()
										.describe(
											'Up to 3 links. The list replaces the stored links.',
										),
									text: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page text.'),
									thank_you: z
										.strictObject({
											redirect_url: z
												.string()
												.nullable()
												.optional()
												.describe(
													'URL the supporter is redirected to when the thank-you type is `redirect`.',
												),
											sharing_message: z
												.string()
												.nullable()
												.optional()
												.describe('Message suggested for sharing.'),
											sharing_url: z
												.string()
												.nullable()
												.optional()
												.describe('URL suggested for sharing.'),
										})
										.optional()
										.describe('Thank-you texts of the Campaign Page.'),
									title: z
										.string()
										.nullable()
										.optional()
										.describe('Campaign Page title.'),
								})
								.optional()
								.describe('Campaign Page texts.'),
							consent: z
								.strictObject({
									additional_info: z
										.string()
										.nullable()
										.optional()
										.describe(
											'Additional information shown with the general consent.',
										),
									checkbox_text: z
										.string()
										.nullable()
										.optional()
										.describe('Text next to the consent checkbox.'),
									details: z
										.string()
										.nullable()
										.optional()
										.describe('Details shown with the customized consent.'),
								})
								.optional()
								.describe('Marketing consent texts.'),
							disclaimer_text: z
								.string()
								.nullable()
								.optional()
								.describe('Disclaimer text.'),
							phone_legal_text: z
								.string()
								.nullable()
								.optional()
								.describe('Phone legal text.'),
							terms_text: z
								.string()
								.nullable()
								.optional()
								.describe('Terms text.'),
							thank_you: z
								.strictObject({
									redirect_url: z
										.string()
										.nullable()
										.optional()
										.describe(
											'URL the supporter is redirected to when the thank-you type is `redirect`.',
										),
									sharing_message: z
										.string()
										.nullable()
										.optional()
										.describe('Message suggested for sharing.'),
									sharing_url: z
										.string()
										.nullable()
										.optional()
										.describe('URL suggested for sharing.'),
								})
								.optional()
								.describe('Thank-you texts of the Checkout Modal.'),
						})
						.optional()
						.describe('Texts in the "zh" language.'),
				})
				.optional()
				.describe('Texts keyed by language code.'),
			end_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Date the campaign is archived automatically, in ISO 8601 format.',
				),
			formats: z
				.array(z.enum(['checkout_modal', 'campaign_page']))
				.optional()
				.describe(
					'Formats the campaign is enabled in. The list replaces the current formats: an empty list disables every format. Omit the field to leave the formats unchanged.',
				),
			frequencies: z
				.strictObject({
					annual: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of annual recurring donations.'),
					bimonthly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of bimonthly recurring donations.'),
					biweekly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of biweekly recurring donations.'),
					daily: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of daily recurring donations.'),
					every4weeks: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of recurring donations every 4 weeks.'),
					monthly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of monthly recurring donations.'),
					once: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of one-time donations.'),
					quarterly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of quarterly recurring donations.'),
					semiannual: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of semiannual recurring donations.'),
					weekly: z
						.strictObject({
							default: z
								.boolean()
								.optional()
								.describe(
									'Select this frequency by default. Exactly one enabled frequency must be the default.',
								),
							default_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Suggested amount selected by default, in the campaign currency.',
								),
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Offer this frequency. Between 1 and 2 frequencies can be enabled; recurring ones must be allowed for the account.',
								),
							impact_descriptions_enabled: z
								.boolean()
								.optional()
								.describe(
									'Show impact descriptions under the suggested amounts. The descriptions are managed in the Dashboard.',
								),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount for this frequency, in the campaign currency.',
								),
							suggested_amounts: z
								.array(z.string().nullable())
								.max(6)
								.optional()
								.describe(
									'Up to 6 suggested amounts in the campaign currency, as decimal strings. `null` leaves a slot empty.',
								),
						})
						.optional()
						.describe('Settings of weekly recurring donations.'),
				})
				.optional()
				.describe('Donation frequencies keyed by frequency.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			media: z
				.strictObject({
					ask: z
						.strictObject({
							image_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the main image.'),
							image_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the main image. Cannot be passed together with `video_url`. Pass `null` to remove the stored image.',
								),
							logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the logo image.'),
							logo_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the logo image. Pass `null` to remove the stored logo.',
								),
							video_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'YouTube or Vimeo video URL. Cannot be passed together with `image_url`. Pass `null` to remove the video and show the image of the slot.',
								),
						})
						.optional()
						.describe(
							'Media of the Checkout Modal Ask Page. Needs the Checkout Modal format.',
						),
					campaign_page: z
						.strictObject({
							image_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the main image.'),
							image_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the main image. Cannot be passed together with `video_url`. Pass `null` to remove the stored image.',
								),
							logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode of the logo image.'),
							logo_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the logo image. Pass `null` to remove the stored logo.',
								),
							video_url: z
								.string()
								.nullable()
								.optional()
								.describe(
									'YouTube or Vimeo video URL. Cannot be passed together with `image_url`. Pass `null` to remove the video and show the image of the slot.',
								),
						})
						.optional()
						.describe(
							'Media of the Campaign Page. Needs the Campaign Page format.',
						),
				})
				.optional()
				.describe('Images and videos.'),
			name: z.string().optional().describe('Campaign name.'),
			settings: z
				.strictObject({
					ai_default_frequency: z
						.boolean()
						.optional()
						.describe(
							'Let Fundraise Up pick the default frequency for each supporter.',
						),
					anonymous_enabled: z
						.boolean()
						.optional()
						.describe('Let supporters donate anonymously.'),
					ask_page_enabled: z
						.boolean()
						.optional()
						.describe('Show the Ask Page in the Checkout Modal.'),
					campaign_page: z
						.strictObject({
							sharing: z
								.strictObject({
									copy_link: z
										.boolean()
										.optional()
										.describe('Show the copy-link button.'),
									email: z
										.boolean()
										.optional()
										.describe('Show the email sharing button.'),
									facebook: z
										.boolean()
										.optional()
										.describe('Show the Facebook sharing button.'),
									linkedin: z
										.boolean()
										.optional()
										.describe('Show the LinkedIn sharing button.'),
									twitter: z
										.boolean()
										.optional()
										.describe('Show the X (Twitter) sharing button.'),
								})
								.optional()
								.describe('Sharing channels on the Campaign Page.'),
							thank_you: z
								.strictObject({
									include_supporter_data: z
										.boolean()
										.optional()
										.describe('Append supporter data to the redirect URL.'),
									sharing: z
										.strictObject({
											email: z
												.boolean()
												.optional()
												.describe('Show the email sharing button.'),
											facebook: z
												.boolean()
												.optional()
												.describe('Show the Facebook sharing button.'),
											linkedin: z
												.boolean()
												.optional()
												.describe('Show the LinkedIn sharing button.'),
											twitter: z
												.boolean()
												.optional()
												.describe('Show the X (Twitter) sharing button.'),
										})
										.optional()
										.describe('Sharing channels on the thank-you screen.'),
									type: z
										.enum(['thank_you_screen', 'redirect'])
										.optional()
										.describe(
											'Thank-you type: `thank_you_screen` or `redirect`. A redirect needs `redirect_url` in the content of the default language.',
										),
								})
								.optional()
								.describe('Thank-you screen of the Campaign Page.'),
						})
						.optional()
						.describe('Campaign Page settings.'),
					comment_enabled: z
						.boolean()
						.optional()
						.describe('Show the comment field.'),
					consent: z
						.strictObject({
							customized: z
								.strictObject({
									channels: z
										.strictObject({
											email: z
												.boolean()
												.optional()
												.describe('Ask for email consent.'),
											phone_calls: z
												.boolean()
												.optional()
												.describe('Ask for phone call consent.'),
											postal_mail: z
												.boolean()
												.optional()
												.describe('Ask for postal mail consent.'),
											sms: z
												.boolean()
												.optional()
												.describe('Ask for SMS consent.'),
											social_media: z
												.boolean()
												.optional()
												.describe('Ask for social media consent.'),
										})
										.optional()
										.describe('Channels the supporter can consent to.'),
									collection_method: z
										.enum([
											'explicit_opt_in',
											'pre_checked_opt_in',
											'auto_opt_in',
										])
										.optional()
										.describe('How consent is collected.'),
									show_if_required_by_law: z
										.boolean()
										.optional()
										.describe(
											'Show the consent block only where the law requires it.',
										),
								})
								.optional()
								.describe('Options of the customized consent.'),
							general: z
								.strictObject({
									prechecked: z
										.boolean()
										.optional()
										.describe('Pre-check the consent checkbox.'),
									show_if_required_by_law: z
										.boolean()
										.optional()
										.describe(
											'Show the consent checkbox only where the law requires it.',
										),
								})
								.optional()
								.describe('Options of the general consent.'),
							type: z
								.enum(['none', 'general', 'customized'])
								.optional()
								.describe('Consent type: `none`, `general` or `customized`.'),
						})
						.optional()
						.describe('Marketing consent settings.'),
					crypto_enabled: z
						.boolean()
						.optional()
						.describe('Accept crypto donations.'),
					custom_fields: z
						.array(
							z.strictObject({
								name: z.string().describe('Custom field name.'),
								value: z.string().describe('Custom field value.'),
							}),
						)
						.optional()
						.describe(
							'Custom fields attached to donations. The listed fields are added or updated; an empty list removes every custom field of the campaign.',
						),
					default_language: z
						.string()
						.optional()
						.describe(
							'Default language of the campaign as a locale code, for example `en-US`. Must be one of the account interface languages.',
						),
					default_payment_type: z
						.enum(['money', 'crypto'])
						.optional()
						.describe('Payment type selected by default.'),
					disclaimer_enabled: z
						.boolean()
						.optional()
						.describe('Show the disclaimer text.'),
					donation_matching: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable donation matching.'),
							end_date: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Matching end date in ISO 8601 format. Required when `end_date_enabled` is true.',
								),
							end_date_enabled: z
								.boolean()
								.optional()
								.describe('Whether matching ends on `end_date`.'),
							limit: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Total matching limit in the campaign currency. Required when `limit_enabled` is true.',
								),
							limit_enabled: z
								.boolean()
								.optional()
								.describe('Whether matching stops at `limit`.'),
							minimum_amount: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Minimum donation amount that is matched, in the campaign currency. `0` matches every donation.',
								),
							ratio: z
								.enum([
									'2:1',
									'1:1',
									'1:2',
									'1:3',
									'1:4',
									'1:5',
									'1:6',
									'1:7',
									'1:8',
									'1:9',
									'1:10',
								])
								.nullable()
								.optional()
								.describe(
									'Matching ratio, for example `1:1` doubles each donation.',
								),
							sponsor_enabled: z
								.boolean()
								.optional()
								.describe('Whether the sponsor is shown.'),
							sponsor_logo: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Public URL of the sponsor logo image. It is downloaded and stored by Fundraise Up. Pass `null` to remove the stored logo.',
								),
							sponsor_logo_crop: z
								.enum([
									'smart',
									'center',
									'smart_faces',
									'smart_objects',
									'smart_faces_objects',
								])
								.optional()
								.describe('Crop mode for the sponsor logo.'),
							sponsor_name: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Sponsor name. Required when `sponsor_enabled` is true.',
								),
							start_date: z
								.string()
								.nullable()
								.optional()
								.describe('Matching start date in ISO 8601 format.'),
						})
						.optional()
						.describe('Donation matching settings.'),
					mailing_enabled: z
						.boolean()
						.optional()
						.describe('Show the mailing address fields.'),
					mailing_from_amount: z
						.string()
						.optional()
						.describe(
							'Show the mailing address from this donation amount, in the campaign currency. `0` shows it always.',
						),
					mailing_required: z
						.boolean()
						.optional()
						.describe(
							'Require the mailing address. Cannot be true together with `mailing_enabled: false`.',
						),
					mailing_required_from_amount: z
						.string()
						.optional()
						.describe(
							'Require the mailing address from this donation amount, in the campaign currency.',
						),
					money_enabled: z
						.boolean()
						.optional()
						.describe('Accept money donations.'),
					on_behalf_of_org_enabled: z
						.boolean()
						.optional()
						.describe('Let supporters donate on behalf of an organization.'),
					personalized_amounts: z
						.boolean()
						.optional()
						.describe(
							'Use personalized suggested amounts picked by Fundraise Up instead of the fixed suggested amounts.',
						),
					phone: z
						.strictObject({
							enabled: z
								.boolean()
								.describe('Indicates whether the phone field is shown.'),
							legal_text_enabled: z
								.boolean()
								.describe(
									'Indicates whether the legal text is shown under the phone field.',
								),
							required: z
								.boolean()
								.describe('Indicates whether the phone field is required.'),
						})
						.optional()
						.describe(
							'Phone field settings. Pass all three settings together, or omit the object to keep the Dashboard defaults.',
						),
					post_donation_upsell: z
						.boolean()
						.optional()
						.describe('Offer a recurring upgrade after the donation.'),
					pre_donation_upsell: z
						.boolean()
						.optional()
						.describe('Offer a recurring upgrade before the donation.'),
					questions: z
						.array(z.string())
						.optional()
						.describe(
							'IDs of the questions to ask. The list replaces the current one; an empty list clears the questions.',
						),
					questions_enabled: z
						.boolean()
						.optional()
						.describe('Show the questions step.'),
					supported_languages: z
						.array(
							z.enum([
								'en',
								'es',
								'fr',
								'nl',
								'no',
								'de',
								'fi',
								'ar',
								'sv',
								'it',
								'pt',
								'zh',
								'ja',
								'ko',
								'hu',
								'da',
								'ru',
								'pl',
								'he',
							]),
						)
						.optional()
						.describe(
							'Languages of the campaign as language codes, for example `en`. Must include the default language and be enabled for the account.',
						),
					terms_enabled: z
						.boolean()
						.optional()
						.describe('Show the terms checkbox.'),
					terms_prechecked: z
						.boolean()
						.optional()
						.describe('Pre-check the terms checkbox.'),
					thank_you: z
						.strictObject({
							include_supporter_data: z
								.boolean()
								.optional()
								.describe('Append supporter data to the redirect URL.'),
							sharing: z
								.strictObject({
									email: z
										.boolean()
										.optional()
										.describe('Show the email sharing button.'),
									facebook: z
										.boolean()
										.optional()
										.describe('Show the Facebook sharing button.'),
									linkedin: z
										.boolean()
										.optional()
										.describe('Show the LinkedIn sharing button.'),
									twitter: z
										.boolean()
										.optional()
										.describe('Show the X (Twitter) sharing button.'),
								})
								.optional()
								.describe('Sharing channels on the thank-you screen.'),
							type: z
								.enum(['thank_you_screen', 'redirect'])
								.optional()
								.describe(
									'Thank-you type: `thank_you_screen` or `redirect`. A redirect needs `redirect_url` in the content of the default language.',
								),
						})
						.optional()
						.describe('Thank-you screen of the Checkout Modal.'),
					title_enabled: z
						.boolean()
						.optional()
						.describe(
							'Show the supporter title field. Available only to accounts whose country uses titles.',
						),
					title_required: z
						.boolean()
						.optional()
						.describe(
							'Require the supporter title. Available only to accounts whose country uses titles and needs `title_enabled`.',
						),
					transaction_costs: z
						.enum([
							'default_yes',
							'default_no',
							'only_yes',
							'only_no',
							'smart_covering',
						])
						.optional()
						.describe('How supporters cover transaction costs.'),
					tribute: z
						.strictObject({
							delivery_email: z
								.boolean()
								.optional()
								.describe(
									'Let supporters send a tribute notification by email.',
								),
							delivery_postal_mail: z
								.boolean()
								.optional()
								.describe(
									'Let supporters send a tribute notification by postal mail.',
								),
							highlight_name: z
								.boolean()
								.optional()
								.describe('Highlight the honoree name in the tribute form.'),
						})
						.optional()
						.describe('Tribute options.'),
					tribute_enabled: z
						.boolean()
						.optional()
						.describe('Enable tribute donations.'),
				})
				.optional()
				.describe('Campaign settings.'),
			url_path: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Campaign URL path, unique within the account. Used in the Campaign Page URL.',
				),
		}),
	}),
	'campaigns.updateDetails': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		body: z
			.strictObject({
				code: z
					.string()
					.nullable()
					.optional()
					.describe('Campaign code used for exports and integrations.'),
				livemode: z
					.boolean()
					.default(true)
					.describe('false reads or changes test data. Defaults to live.'),
				name: z.string().optional().describe('Campaign name.'),
			})
			.refine((v) => v.name !== undefined || v.code !== undefined),
	}),
	'campaigns.enable': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'campaigns.disable': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'campaigns.archive': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'campaigns.unarchive': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'campaigns.assignDesignations': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						frequencies: z
							.array(
								z.enum([
									'once',
									'daily',
									'weekly',
									'biweekly',
									'every4weeks',
									'monthly',
									'bimonthly',
									'quarterly',
									'semiannual',
									'annual',
								]),
							)
							.describe('Donation frequencies to assign this designation to.'),
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
					}),
				)
				.min(1)
				.max(100)
				.describe('An array of designations to assign.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'campaigns.unassignDesignations': z.strictObject({
		id: segment.describe(
			'Unique identifier of the campaign, formatted as FUN[A-Z\\d]{8}.',
		),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
					}),
				)
				.min(1)
				.max(100)
				.describe('An array of designations to unassign.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designationConfigurations.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		campaign: z
			.string()
			.optional()
			.describe('The ID of the campaign to filter by.'),
		designation: z
			.string()
			.optional()
			.describe('The ID of the designation to filter by.'),
		repeat: z
			.enum(['recurring', 'one-time', 'all'])
			.optional()
			.describe(
				'Indicates payment types accepted for this designation-campaign combination.',
			),
	}),
	'designationConfigurations.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation configuration, formatted as M[A-Z\\d]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'designations.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe(
				'Filters results by the record creation date. Accepts a single date or a date range in RFC 3339 format.',
			),
		campaign: z
			.string()
			.optional()
			.describe(
				'The ID of the campaign to filter by. Returns designations assigned to the specified campaign.',
			),
	}),
	'designations.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'designations.create': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			name: z.string().describe('Designation name.'),
			code: z.string().nullable().optional().describe('Designation code.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designations.update': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
		),
		body: z.strictObject({
			code: z.string().nullable().optional().describe('Designation code.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			name: z.string().optional().describe('Designation name.'),
		}),
	}),
	'designations.remove': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
		),
	}),
	'designations.createMany': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						name: z.string().describe('Designation name.'),
						code: z
							.string()
							.nullable()
							.optional()
							.describe('Designation code.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('An array of designations to create.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designations.updateMany': z.strictObject({
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
						code: z
							.string()
							.nullable()
							.optional()
							.describe('Designation code.'),
						name: z.string().optional().describe('Designation name.'),
					}),
				)
				.min(1)
				.max(100)
				.describe('An array of designations to update.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designations.removeMany': z.strictObject({
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
					}),
				)
				.min(1)
				.max(100)
				.describe('An array of designations to delete.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designationGroups.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe(
				'Filters results by the record creation date. Accepts a single date or a date range in RFC 3339 format.',
			),
		designation: z
			.string()
			.optional()
			.describe(
				'The ID of the designation to filter by. Returns groups containing the specified designation.',
			),
	}),
	'designationGroups.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation group, formatted as L[A-Z\\d]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'designationGroups.assignDesignations': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation group, formatted as L[A-Z\\d]{7}.',
		),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
					}),
				)
				.min(1)
				.max(100)
				.describe(
					'An array of designations to assign to the designation group.',
				),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'designationGroups.unassignDesignations': z.strictObject({
		id: segment.describe(
			'Unique identifier of the designation group, formatted as L[A-Z\\d]{7}.',
		),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the designation, formatted as E[A-Z\\d]{7}.',
						),
					}),
				)
				.min(1)
				.max(100)
				.describe(
					'An array of designations to unassign from the designation group.',
				),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'donations.create': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			amount: z
				.string()
				.describe(
					'Donation amount in the selected currency. Must be a decimal string in the format `{NNN}[.nn]`. Examples: 9.99 (for USD), 200 (for JPY). The amount must be greater than $1 or its equivalent in other currencies. If a minimum amount is set for the campaign, the donation must meet or exceed that value.',
				),
			campaign: z
				.string()
				.describe(
					'Campaign ID. Must belong to the account that owns the API key, otherwise an error will occur. Must be active and accept money-based donations, otherwise an error will occur.',
				),
			currency: z
				.enum([
					'shp',
					'eur',
					'aed',
					'afn',
					'xcd',
					'all',
					'amd',
					'aoa',
					'ars',
					'usd',
					'aud',
					'ang',
					'xcg',
					'awg',
					'azn',
					'bam',
					'bbd',
					'inr',
					'pkr',
					'bdt',
					'xof',
					'bhd',
					'bif',
					'bmd',
					'myr',
					'bnd',
					'bob',
					'brl',
					'bsd',
					'btn',
					'nok',
					'zar',
					'bwp',
					'byn',
					'bzd',
					'cad',
					'cdf',
					'xaf',
					'chf',
					'nzd',
					'clp',
					'cny',
					'cop',
					'crc',
					'cve',
					'czk',
					'djf',
					'dkk',
					'dop',
					'dzd',
					'egp',
					'mad',
					'etb',
					'fjd',
					'fkp',
					'jpy',
					'gbp',
					'gel',
					'ghs',
					'gip',
					'gmd',
					'gnf',
					'gtq',
					'gyd',
					'hkd',
					'hnl',
					'htg',
					'huf',
					'idr',
					'ils',
					'isk',
					'jmd',
					'jod',
					'kes',
					'kgs',
					'khr',
					'kmf',
					'krw',
					'kwd',
					'kyd',
					'kzt',
					'lak',
					'lbp',
					'lkr',
					'lrd',
					'lsl',
					'mdl',
					'mga',
					'mkd',
					'mmk',
					'mnt',
					'mop',
					'mur',
					'mvr',
					'mwk',
					'mxn',
					'mzn',
					'nad',
					'xpf',
					'ngn',
					'nio',
					'sek',
					'npr',
					'omr',
					'pab',
					'pen',
					'pgk',
					'php',
					'pln',
					'pyg',
					'qar',
					'ron',
					'rsd',
					'rub',
					'rwf',
					'sar',
					'sbd',
					'scr',
					'sgd',
					'sle',
					'sos',
					'srd',
					'szl',
					'thb',
					'tjs',
					'tnd',
					'top',
					'try',
					'ttd',
					'twd',
					'tzs',
					'uah',
					'uyu',
					'uzs',
					'vnd',
					'vuv',
					'wst',
					'yer',
					'zmw',
				])
				.describe(
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase.',
				),
			designation: z
				.string()
				.describe(
					'The ID of the fund, program, or initiative the donation goes to. You can use the ID of any designation created in your account, whether or not it is linked to a campaign. Only one designation can be set for a single donation. To create multiple donations with different designations, make separate API calls.',
				),
			payment_method: z
				.strictObject({
					stripe: z
						.strictObject({
							id: identifier.describe(
								"The [PaymentMethod ID](https://docs.stripe.com/api/payment_methods/object#payment_method_object-id) within the organization's Stripe account. Supported payment methods are credit cards, debit cards, Apple Pay, and Google Pay.",
							),
							setup_intent_id: identifier
								.optional()
								.describe(
									'The Stripe SetupIntent ID associated with the payment method. Required for ACH US Direct Debit, BACS Direct Debit, and PAD (Canadian Pre-Authorized Debit) payments. Not applicable for card-based payment methods.',
								),
						})
						.describe(
							'Contains information about the Stripe payment method used for the transaction. When writing test code, use a `payment_method.stripe.id` such as `pm_card_visa` from the list of [Stripe test cards](https://docs.stripe.com/testing?testing-method=payment-methods#cards).',
						),
				})
				.describe('Provides details about the payment method used.'),
			supporter: z
				.strictObject({
					first_name: z
						.string()
						.describe("Supporter's first name. Maximum 256 characters."),
					last_name: z
						.string()
						.describe("Supporter's last name. Maximum 256 characters."),
					address: z
						.strictObject({
							city: z
								.string()
								.describe("Supporter's city. Maximum 64 characters."),
							line1: z
								.string()
								.nullable()
								.describe(
									"The first line of the supporter's mailing address, typically including the street address. Maximum 256 characters.",
								),
							postal_code: z
								.string()
								.describe("Supporter's postal code. Maximum 10 characters."),
							country: z
								.string()
								.optional()
								.describe(
									'[Two-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), lowercase.',
								),
							line2: z
								.string()
								.nullable()
								.optional()
								.describe(
									"The second line of the supporter's mailing address, typically including the street address. Maximum 256 characters.",
								),
							region: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Region, state, or province exactly as provided in the API request. Values are not normalized or validated. For donations created through checkout, location data uses ISO-3166 formats. If you want API-created donations to match checkout formatting, send regions using the same standard — for example, US states as two-letter codes (CA, NY).',
								),
						})
						.nullable()
						.optional()
						.describe(
							'Represents the mailing address of the supporter. This field is required if the campaign requires a mailing address, based on the "Ask for mailing address" setting and the minimum amount that triggers the request.',
						),
					email: z
						.string()
						.nullable()
						.optional()
						.describe("Supporter's email address. Maximum 254 characters."),
					employer: z
						.strictObject({
							name: z
								.string()
								.describe(
									'The name of the organization or company where the supporter works. Maximum 64 characters.',
								),
						})
						.nullable()
						.optional()
						.describe(
							"The supporter's employer. Required when `employment_status` is `employed` for US political organizations.",
						),
					employment_status: z
						.enum(['employed', 'unemployed', 'retired'])
						.nullable()
						.optional()
						.describe(
							"The supporter's employment status. Required for US political organizations. Possible values: `employed`, `unemployed`, `retired`.",
						),
					occupation: z
						.string()
						.nullable()
						.optional()
						.describe(
							"The supporter's occupation. Required when `employment_status` is `employed`. Max 200 characters.",
						),
					phone: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Supporter\'s phone number. Maximum 20 characters. Accepts phone numbers in E.164 format or with spaces, parentheses, and hyphens. Formatting is preserved as entered. Only included if the campaign setting "Ask for phone number" is enabled. Required if the campaign is configured to require the supporter to provide their phone number.',
						),
					salutation: z
						.enum(['herr', 'frau', 'divers', 'familie'])
						.nullable()
						.optional()
						.describe(
							'Supporter\'s salutation in lowercase. Available only if the campaign setting "Ask for salutation" is enabled (organizations in Germany, Austria and Switzerland): `herr`, `frau`, `divers`, `familie`. Required if the campaign requires a salutation.',
						),
					title: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Supporter's title. Accepted only if the campaign collects titles, and required if the campaign requires it. Available values depend on the organization's country: Germany, Austria and Switzerland: any value up to 100 characters. United Kingdom: `mr`, `mrs`, `miss`, `ms`, `mx`, `sir`, `dr`, `rev`, `dcn`, `fr`, `br`, `sr`, `prof`. France: `m`, `mme`, `mlle`, `autre`.",
						),
				})
				.describe('Represents the personal data of the supporter.'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Optional comment, maximum 256 characters.'),
			custom_fields: z
				.array(
					z.strictObject({
						name: z.string().describe('Name of the custom field.'),
						value: z.string().describe('Value of the custom field.'),
					}),
				)
				.optional(),
			fee_amount: z
				.string()
				.optional()
				.describe(
					'Optional amount of fees covered by the supporter. Must be a positive decimal string in the format `{NNN}[.nn]`. Use `GET /v1/donations/fee` to retrieve the calculated fee to pass here.',
				),
			livemode: z
				.boolean()
				.describe(
					'true charges and changes real donations. false works on test data.',
				),
			questions: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the question, formatted as Q[A-Z]{7}. Located in [Settings > Questions](https://dashboard.fundraiseup.com/settings/questions).',
						),
						checked: z
							.boolean()
							.optional()
							.describe(
								'Indicates whether the checkbox is checked. Required for questions with the type “Single checkbox.”.',
							),
						date: z
							.string()
							.optional()
							.describe(
								'Answer for the question in date format (YYYY-MM-DD). Required for questions with the type “Date”.',
							),
						options: z
							.array(z.string())
							.optional()
							.describe(
								'List of selected options. Required for question types “Multiple checkboxes”.',
							),
						text: z
							.string()
							.optional()
							.describe(
								'Answer for the question, maximum 256 characters. Required for questions with types “Text box”, “Text line”, “Select one option”, and “Dropdown menu”.',
							),
					}),
				)
				.optional(),
			recurring_plan: z
				.strictObject({
					frequency: z
						.enum([
							'daily',
							'weekly',
							'biweekly',
							'every4weeks',
							'monthly',
							'bimonthly',
							'quarterly',
							'semiannual',
							'annual',
						])
						.describe(
							'Recurring plan frequency. Determines how often a recurring donation is processed.',
						),
				})
				.optional()
				.describe(
					'Defines the parameters for a recurring donation plan. This must be specified if the campaign settings in the Frequency section do not include "Once" as an option for either Default Frequency or Second Frequency.',
				),
			skip_thank_you_email: z
				.boolean()
				.optional()
				.describe(
					'`false` (default) will send a donation receipt email for the first installment. `true` will prevent the donation receipt email from being sent for the first installment. Available for recurring plans only. To use this parameter, you must also include the `email` parameter. Sending this parameter for a one-time donation will return an error.',
				),
		}),
	}),
	'donations.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		include: z
			.enum(['upgrade_link'])
			.optional()
			.describe(
				'Comma-separated list of additional fields to include in the response. Supported values: upgrade_link.',
			),
	}),
	'donations.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the donation, formatted as D[A-Z]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		include: z
			.enum(['upgrade_link'])
			.optional()
			.describe(
				'Comma-separated list of additional fields to include in the response. Supported values: upgrade_link.',
			),
	}),
	'donations.update': z.strictObject({
		id: segment.describe(
			'Unique identifier of the donation, formatted as D[A-Z]{7}.',
		),
		body: z.strictObject({
			campaign: z
				.string()
				.optional()
				.describe(
					'Campaign ID. Must belong to the account that owns the API key, otherwise an error will occur. Must be active and accept money-based donations, otherwise an error will occur.',
				),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Updated comment, maximum 256 characters.'),
			custom_fields: z
				.array(
					z.strictObject({
						name: z.string().describe('Name of the custom field.'),
						value: z.string().describe('Value of the custom field.'),
					}),
				)
				.optional()
				.describe('Array of custom fields'),
			designation: z
				.string()
				.optional()
				.describe(
					'The ID of the fund, program, or initiative the donation goes to. You can use the ID of any designation created in your account, whether or not it is linked to a campaign. Only one designation can be set for a single donation. To create multiple donations with different designations, make separate API calls.',
				),
			livemode: z
				.boolean()
				.describe(
					'true charges and changes real donations. false works on test data.',
				),
			questions: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'Unique identifier of the question, formatted as Q[A-Z]{7}. Located in [Settings > Questions.](https://dashboard.fundraiseup.com/settings/questions).',
						),
						checked: z
							.boolean()
							.optional()
							.describe(
								'Indicates whether the checkbox is selected. Required for question types “Checkbox”.',
							),
						date: z
							.string()
							.optional()
							.describe(
								'Answer for the question in date format (YYYY-MM-DD). Required for questions with the type “Date”.',
							),
						options: z
							.array(z.string())
							.optional()
							.describe(
								'List of selected options. Required for question types “Select multiple options” or “Checkbox”.',
							),
						text: z
							.string()
							.optional()
							.describe(
								'Answer for the question, maximum 256 characters. Required for questions with types “Text box”, “Text line”, “Select one option”, and “Dropdown menu”.',
							),
					}),
				)
				.optional(),
			supporter: z
				.strictObject({
					address: z
						.strictObject({
							city: z
								.string()
								.optional()
								.describe("Supporter's city. Maximum 64 characters."),
							country: z
								.string()
								.optional()
								.describe(
									'[Two-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), lowercase.',
								),
							line1: z
								.string()
								.optional()
								.describe(
									"The first line of the supporter's mailing address, typically including the street address. Maximum 256 characters.",
								),
							line2: z
								.string()
								.nullable()
								.optional()
								.describe(
									"The second line of the supporter's mailing address, typically including the street address. Maximum 256 characters.",
								),
							postal_code: z
								.string()
								.optional()
								.describe("Supporter's postal code. Maximum 10 characters."),
							region: z
								.string()
								.nullable()
								.optional()
								.describe(
									"Supporter's region. Maximum 64 characters. Required for all countries except `gb` (United Kingdom), `il` (Israel), `nl` (Netherlands), `fr` (France), `de` (Germany). Can be: region, state, or province.",
								),
						})
						.nullable()
						.optional()
						.describe(
							'Represents the mailing address of the supporter. This field is required if the campaign requires a mailing address, based on the “Ask for mailing address” setting and the minimum amount that triggers the request. To remove the address, pass `null` for `supporter.address`.',
						),
					email: z
						.string()
						.nullable()
						.optional()
						.describe("Supporter's email address. Maximum 254 characters."),
					employer: z
						.strictObject({
							name: z
								.string()
								.describe(
									'The name of the organization or company where the supporter works. Maximum 64 characters.',
								),
						})
						.nullable()
						.optional()
						.describe(
							"The supporter's employer. Required when `employment_status` is `employed` for US political organizations.",
						),
					employment_status: z
						.enum(['employed', 'unemployed', 'retired'])
						.nullable()
						.optional()
						.describe(
							"The supporter's employment status. Required for US political organizations. Possible values: `employed`, `unemployed`, `retired`.",
						),
					first_name: z
						.string()
						.optional()
						.describe("Supporter's first name. Maximum 256 characters."),
					last_name: z
						.string()
						.optional()
						.describe("Supporter's last name. Maximum 256 characters."),
					occupation: z
						.string()
						.nullable()
						.optional()
						.describe(
							"The supporter's occupation. Required when `employment_status` is `employed`. Max 200 characters.",
						),
					phone: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Supporter's phone number. Maximum 20 characters. Only included if the campaign setting “Ask for phone number” is enabled. Required if the campaign is configured to require the supporter to provide their phone number.",
						),
					salutation: z
						.enum(['herr', 'frau', 'divers', 'familie'])
						.nullable()
						.optional()
						.describe(
							'Supporter\'s salutation in lowercase. Available only if the campaign setting "Ask for salutation" is enabled (organizations in Germany, Austria and Switzerland): `herr`, `frau`, `divers`, `familie`. Required if the campaign requires a salutation.',
						),
					title: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Supporter's title. Accepted only if the campaign collects titles, and required if the campaign requires it. Available values depend on the organization's country: Germany, Austria and Switzerland: any value up to 100 characters. United Kingdom: `mr`, `mrs`, `miss`, `ms`, `mx`, `sir`, `dr`, `rev`, `dcn`, `fr`, `br`, `sr`, `prof`. France: `m`, `mme`, `mlle`, `autre`.",
						),
				})
				.optional()
				.describe(
					'Represents the personal data of the supporter. Only the specified parameters are updated, the others remain unchanged.',
				),
		}),
	}),
	'donations.getFee': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		currency: z
			.enum([
				'shp',
				'eur',
				'aed',
				'afn',
				'xcd',
				'all',
				'amd',
				'aoa',
				'ars',
				'usd',
				'aud',
				'ang',
				'xcg',
				'awg',
				'azn',
				'bam',
				'bbd',
				'inr',
				'pkr',
				'bdt',
				'xof',
				'bhd',
				'bif',
				'bmd',
				'myr',
				'bnd',
				'bob',
				'brl',
				'bsd',
				'btn',
				'nok',
				'zar',
				'bwp',
				'byn',
				'bzd',
				'cad',
				'cdf',
				'xaf',
				'chf',
				'nzd',
				'clp',
				'cny',
				'cop',
				'crc',
				'cve',
				'czk',
				'djf',
				'dkk',
				'dop',
				'dzd',
				'egp',
				'mad',
				'etb',
				'fjd',
				'fkp',
				'jpy',
				'gbp',
				'gel',
				'ghs',
				'gip',
				'gmd',
				'gnf',
				'gtq',
				'gyd',
				'hkd',
				'hnl',
				'htg',
				'huf',
				'idr',
				'ils',
				'isk',
				'jmd',
				'jod',
				'kes',
				'kgs',
				'khr',
				'kmf',
				'krw',
				'kwd',
				'kyd',
				'kzt',
				'lak',
				'lbp',
				'lkr',
				'lrd',
				'lsl',
				'mdl',
				'mga',
				'mkd',
				'mmk',
				'mnt',
				'mop',
				'mur',
				'mvr',
				'mwk',
				'mxn',
				'mzn',
				'nad',
				'xpf',
				'ngn',
				'nio',
				'sek',
				'npr',
				'omr',
				'pab',
				'pen',
				'pgk',
				'php',
				'pln',
				'pyg',
				'qar',
				'ron',
				'rsd',
				'rub',
				'rwf',
				'sar',
				'sbd',
				'scr',
				'sgd',
				'sle',
				'sos',
				'srd',
				'szl',
				'thb',
				'tjs',
				'tnd',
				'top',
				'try',
				'ttd',
				'twd',
				'tzs',
				'uah',
				'uyu',
				'uzs',
				'vnd',
				'vuv',
				'wst',
				'yer',
				'zmw',
			])
			.describe(
				'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase.',
			),
		amount: z
			.string()
			.describe(
				'Donation amount in the selected currency. Must be a decimal string in the format {NNN}[.nn]. Examples: 9.99 (for USD), 200 (for JPY).',
			),
	}),
	'events.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		types: z
			.array(
				z.enum([
					'donation.created',
					'donation.success',
					'donation.pending',
					'donation.failed',
					'donation.updated',
					'donation.refunded',
					'donation.success_early_fraud_warning',
					'donation.pending_ach_verification_required',
					'donation.pending_incomplete',
					'donation.pending_scheduled',
					'donation.pending_waiting_for_transfer',
					'donation.pending_paypal_action_required',
					'donation.pending_retrying',
					'donation.personal_data_deleted',
					'donation_benefit.updated',
					'donation.success_dispute_created',
					'donation.success_dispute_lost',
					'donation.success_dispute_won',
					'donation.success_dispute_in_review',
					'recurring_plan.activated',
					'recurring_plan.scheduled',
					'recurring_plan.failed',
					'recurring_plan.completed',
					'recurring_plan.canceled',
					'recurring_plan.terms_updated',
					'recurring_plan.paused',
					'recurring_plan.retrying',
					'recurring_plan.details_updated',
					'recurring_plan.personal_data_deleted',
					'recurring_plan.reactivated_as_new_plan',
					'transaction_attempt.pending',
					'transaction_attempt.success',
					'transaction_attempt.failed',
					'tribute.created',
					'tribute.updated',
					'tribute.shared',
					'tribute.personal_data_deleted',
					'supporter.created',
					'supporter.personal_data_deleted',
					'supporter.updated',
				]),
			)
			.optional()
			.describe(
				'An optional array of up to 10 strings containing specific event types. The response will include only events with a matching type. Passing more than 10 values results in an error. Not passing this parameter will return all event types.',
			),
	}),
	'fundraisers.create': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			campaign: z
				.string()
				.describe(
					'Campaign ID. Must belong to the account that owns the API key, otherwise an error will occur. The campaign must be active and accept money-based donations, otherwise an error will occur.',
				),
			description: z.string().describe('Description of the Fundraiser'),
			name: z
				.string()
				.describe('The title of the Fundraiser, used as its main heading.'),
			code: z
				.string()
				.optional()
				.describe(
					'Identifier of up to 150 characters. Does not need to be unique.',
				),
			currency: z
				.enum([
					'shp',
					'eur',
					'aed',
					'afn',
					'xcd',
					'all',
					'amd',
					'aoa',
					'ars',
					'usd',
					'aud',
					'ang',
					'xcg',
					'awg',
					'azn',
					'bam',
					'bbd',
					'inr',
					'pkr',
					'bdt',
					'xof',
					'bhd',
					'bif',
					'bmd',
					'myr',
					'bnd',
					'bob',
					'brl',
					'bsd',
					'btn',
					'nok',
					'zar',
					'bwp',
					'byn',
					'bzd',
					'cad',
					'cdf',
					'xaf',
					'chf',
					'nzd',
					'clp',
					'cny',
					'cop',
					'crc',
					'cve',
					'czk',
					'djf',
					'dkk',
					'dop',
					'dzd',
					'egp',
					'mad',
					'etb',
					'fjd',
					'fkp',
					'jpy',
					'gbp',
					'gel',
					'ghs',
					'gip',
					'gmd',
					'gnf',
					'gtq',
					'gyd',
					'hkd',
					'hnl',
					'htg',
					'huf',
					'idr',
					'ils',
					'isk',
					'jmd',
					'jod',
					'kes',
					'kgs',
					'khr',
					'kmf',
					'krw',
					'kwd',
					'kyd',
					'kzt',
					'lak',
					'lbp',
					'lkr',
					'lrd',
					'lsl',
					'mdl',
					'mga',
					'mkd',
					'mmk',
					'mnt',
					'mop',
					'mur',
					'mvr',
					'mwk',
					'mxn',
					'mzn',
					'nad',
					'xpf',
					'ngn',
					'nio',
					'sek',
					'npr',
					'omr',
					'pab',
					'pen',
					'pgk',
					'php',
					'pln',
					'pyg',
					'qar',
					'ron',
					'rsd',
					'rub',
					'rwf',
					'sar',
					'sbd',
					'scr',
					'sgd',
					'sle',
					'sos',
					'srd',
					'szl',
					'thb',
					'tjs',
					'tnd',
					'top',
					'try',
					'ttd',
					'twd',
					'tzs',
					'uah',
					'uyu',
					'uzs',
					'vnd',
					'vuv',
					'wst',
					'yer',
					'zmw',
				])
				.optional()
				.describe(
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase.',
				),
			designation: z.string().optional().describe('Designation ID.'),
			goal: z
				.strictObject({
					amount: z
						.string()
						.describe(
							'Donation amount in the selected currency. Must be a decimal string in the format `{NNN}[.nn]`. Examples: 9.99 (for USD), 200 (for JPY). The amount must be greater than $10 or its equivalent in other currencies.',
						),
					end_date: z
						.string()
						.describe(
							'Date when the goal ends. Must be in YYYY-MM-DD format and set to a future date.',
						),
				})
				.optional()
				.describe('Goal for the Fundraiser.'),
			image: z
				.strictObject({
					upload_url: z
						.string()
						.describe(
							"The URL of the fundraiser's image. The image must be accessible with no authentication and validation.",
						),
				})
				.optional()
				.describe('Image of the Fundraiser.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			slug: z
				.string()
				.optional()
				.describe(
					'Unique identifier for the Fundraiser within the account or subaccount. The slug is not shared across accounts or subaccounts and must be unique within each. Can include up to 25 letters, numbers, underscores, or hyphens.',
				),
			status: z.enum(['active', 'paused']).optional(),
		}),
	}),
	'fundraisers.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		updated: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum modification date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum modification date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum modification date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum modification date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		campaign_id: identifier
			.optional()
			.describe(
				'The ID of the campaign to filter by. Returns fundraisers of the specified campaign.',
			),
		parent_id: identifier
			.optional()
			.describe(
				'The ID of the parent fundraiser to filter by. Returns fundraisers nested directly in the specified fundraiser; the parent fundraiser itself is not returned.',
			),
		version: z
			.union([z.literal(1), z.literal(2)])
			.optional()
			.describe(
				'Selects the Fundraiser schema of the response. With `2`, Fundraisers of the new peer-to-peer fundraising are returned in the `P2PFundraiserResponse` schema and other Fundraisers in the `GetFundraiserResponse` schema. Without the parameter or with `1`, all Fundraisers are returned in the `GetFundraiserResponse` schema.',
			),
	}),
	'fundraisers.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the Fundraiser, formatted as N[A-Z]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		version: z
			.union([z.literal(1), z.literal(2)])
			.optional()
			.describe(
				'Selects the Fundraiser schema of the response. With `2`, Fundraisers of the new peer-to-peer fundraising are returned in the `P2PFundraiserResponse` schema and other Fundraisers in the `GetFundraiserResponse` schema. Without the parameter or with `1`, all Fundraisers are returned in the `GetFundraiserResponse` schema.',
			),
	}),
	'fundraisers.update': z.strictObject({
		id: segment.describe(
			'Unique identifier of the Fundraiser, formatted as N[A-Z]{7}.',
		),
		body: z.strictObject({
			campaign: z
				.string()
				.optional()
				.describe(
					'Campaign ID. Must belong to the account that owns the API key, otherwise an error will occur. The campaign must be active and accept money-based donations, otherwise an error will occur.',
				),
			code: z
				.string()
				.optional()
				.describe(
					'Identifier of up to 150 characters. Does not need to be unique.',
				),
			description: z
				.string()
				.optional()
				.describe('Description of the Fundraiser'),
			designation: z.string().optional().describe('Designation ID.'),
			goal: z
				.strictObject({
					amount: z
						.string()
						.describe(
							'Donation amount in the selected currency. Must be a decimal string in the format `{NNN}[.nn]`. Examples: 9.99 (for USD), 200 (for JPY). The amount must be greater than $10 or its equivalent in other currencies.',
						),
					end_date: z
						.string()
						.describe(
							'Date when the goal ends. Must be in YYYY-MM-DD format and set to a future date.',
						),
				})
				.optional()
				.describe('Goal for the Fundraiser.'),
			image: z
				.strictObject({
					upload_url: z
						.string()
						.describe(
							"The URL of the fundraiser's image. The image must be accessible with no authentication and validation.",
						),
				})
				.optional()
				.describe('Image of the Fundraiser.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			name: z
				.string()
				.optional()
				.describe('The title of the Fundraiser, used as its main heading.'),
			slug: z
				.string()
				.optional()
				.describe(
					'Unique identifier for the Fundraiser within the account or subaccount. The slug is not shared across accounts or subaccounts and must be unique within each. Can include up to 25 letters, numbers, underscores, or hyphens.',
				),
			status: z.enum(['active', 'paused']).optional(),
		}),
	}),
	'recurringPlans.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
	}),
	'recurringPlans.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the recurring plan, formatted as R[A-Z]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'subaccounts.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
	}),
	'subaccounts.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the subaccount, formatted as [A-Z\\d]{8}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'subaccounts.create': z.strictObject({
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			name: z.string().describe('Subaccount name.'),
			use_parent_email_settings: z
				.boolean()
				.describe(
					'Indicates whether the subaccount uses the email settings of the parent account instead of its own.',
				),
			use_parent_payment_methods: z
				.boolean()
				.describe(
					'Indicates whether the subaccount uses the payment methods and receipt settings of the parent account. Only `true` is supported.',
				),
			code: z
				.string()
				.nullable()
				.optional()
				.describe('Subaccount code used for exports and integrations.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'subaccounts.update': z.strictObject({
		id: segment.describe(
			'Unique identifier of the subaccount, formatted as [A-Z\\d]{8}.',
		),
		body: z.strictObject({
			code: z
				.string()
				.nullable()
				.optional()
				.describe('Subaccount code. Pass `null` to clear it.'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
			name: z.string().optional().describe('Subaccount name.'),
			use_parent_email_settings: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the subaccount uses the email settings of the parent account instead of its own.',
				),
		}),
	}),
	'subaccounts.updateDetails': z.strictObject({
		id: segment.describe(
			'Unique identifier of the subaccount, formatted as [A-Z\\d]{8}.',
		),
		body: z
			.strictObject({
				code: z
					.string()
					.nullable()
					.optional()
					.describe('Subaccount code. Pass `null` to clear it.'),
				livemode: z
					.boolean()
					.default(true)
					.describe('false reads or changes test data. Defaults to live.'),
				name: z.string().optional().describe('Subaccount name.'),
			})
			.refine((v) => v.name !== undefined || v.code !== undefined),
	}),
	'supporters.list': z.strictObject({
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
		created: z
			.strictObject({
				gt: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (exclusive). Returns records after this timestamp.',
					),
				gte: z
					.string()
					.optional()
					.describe(
						'Minimum creation date (inclusive). Returns records from and after this timestamp.',
					),
				lt: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (exclusive). Returns records before this timestamp.',
					),
				lte: z
					.string()
					.optional()
					.describe(
						'Maximum creation date (inclusive). Returns records up to and including this timestamp.',
					),
			})
			.optional()
			.describe('Date range. Send at least one bound.'),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records older than the specified object ID.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for pagination. Returns records newer than the specified object ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'This parameter specifies the number of records to display per page, ranging from 1 to 100',
			),
	}),
	'supporters.get': z.strictObject({
		id: segment.describe(
			'Unique identifier of the supporter, formatted as S[A-Z]{7}.',
		),
		livemode: z
			.boolean()
			.default(true)
			.describe('false reads or changes test data. Defaults to live.'),
	}),
	'donorLinks.createForSupporter': z.strictObject({
		id: segment.describe(
			'Unique identifier of the supporter, formatted as S[A-Z]{7}.',
		),
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'donorLinks.createForPlan': z.strictObject({
		id: segment.describe(
			'Unique identifier of the recurring plan in the format R[A-Z]{7}.',
		),
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
		body: z.strictObject({
			back_url: z.string().optional().describe('Back URL'),
			livemode: z
				.boolean()
				.default(true)
				.describe('false reads or changes test data. Defaults to live.'),
		}),
	}),
	'donorLinks.createUpgrade': z.strictObject({
		id: segment.describe(
			'One-time donation ID in the format D[A-Z]{7}. The donation must be eligible for upgrade.',
		),
		idempotency_key: idempotencyKey
			.optional()
			.describe(
				'Unique to this create, up to 255 characters. Repeat the call with the same key after a timeout and Fundraise Up returns the first result.',
			),
	}),
};
export const fundraiseupEndpointOutputSchemas = {
	'campaigns.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				campaign_page_url: z.string().nullish(),
				code: z.string().nullish(),
				currency: z.string().nullish(),
				designation_mode: z.string().nullish(),
				designations: z
					.array(
						z.union([
							z.looseObject({
								code: z.string().nullish(),
								frequencies: z.array(z.string().nullable()).nullish(),
								id: identifier.nullish(),
								is_default: z.boolean().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
							}),
							z.looseObject({
								children: z.array(z.json()).nullish(),
								id: identifier.nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				end_date: z.string().nullish(),
				frequencies: z
					.array(
						z.looseObject({
							minimum_amount: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				tags: z.array(z.string().nullable()).nullish(),
				type: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'campaigns.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.create': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.update': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.updateDetails': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.enable': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.disable': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.archive': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.unarchive': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign_page_url: z.string().nullish(),
		code: z.string().nullish(),
		content: z
			.record(
				z.string(),
				z.looseObject({
					ask: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					campaign_page: z
						.looseObject({
							links: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
							text: z.string().nullish(),
							thank_you: z
								.looseObject({
									redirect_url: z.string().nullish(),
									sharing_message: z.string().nullish(),
									sharing_url: z.string().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							additional_info: z.string().nullish(),
							checkbox_text: z.string().nullish(),
							details: z.string().nullish(),
						})
						.nullish(),
					disclaimer_text: z.string().nullish(),
					phone_legal_text: z.string().nullish(),
					terms_text: z.string().nullish(),
					thank_you: z
						.looseObject({
							redirect_url: z.string().nullish(),
							sharing_message: z.string().nullish(),
							sharing_url: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		designation_mode: z.string().nullish(),
		designations: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						frequencies: z.array(z.string().nullable()).nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										frequencies: z.array(z.json().nullable()).nullish(),
										id: identifier.nullish(),
										is_default: z.boolean().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		end_date: z.string().nullish(),
		formats: z.array(z.string().nullable()).nullish(),
		frequencies: z
			.array(
				z.looseObject({
					default: z.boolean().nullish(),
					default_amount: z.string().nullish(),
					impact_descriptions_enabled: z.boolean().nullish(),
					minimum_amount: z.string().nullish(),
					suggested_amounts: z.array(z.string().nullable()).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		id: identifier.nullish(),
		media: z
			.looseObject({
				ask: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				campaign_page: z
					.looseObject({
						image: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						video: z
							.looseObject({
								provider: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		name: z.string().nullish(),
		settings: z
			.looseObject({
				ai_default_frequency: z.boolean().nullish(),
				anonymous_enabled: z.boolean().nullish(),
				ask_page_enabled: z.boolean().nullish(),
				campaign_page: z
					.looseObject({
						sharing: z
							.looseObject({
								copy_link: z.boolean().nullish(),
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						thank_you: z
							.looseObject({
								include_supporter_data: z.boolean().nullish(),
								sharing: z
									.looseObject({
										email: z.boolean().nullish(),
										facebook: z.boolean().nullish(),
										linkedin: z.boolean().nullish(),
										twitter: z.boolean().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				comment_enabled: z.boolean().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								channels: z
									.looseObject({
										email: z.boolean().nullish(),
										phone_calls: z.boolean().nullish(),
										postal_mail: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										social_media: z.boolean().nullish(),
									})
									.nullish(),
								collection_method: z.string().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						general: z
							.looseObject({
								prechecked: z.boolean().nullish(),
								show_if_required_by_law: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				crypto_enabled: z.boolean().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				default_language: z.string().nullish(),
				default_payment_type: z.string().nullish(),
				disclaimer_enabled: z.boolean().nullish(),
				donation_matching: z
					.looseObject({
						enabled: z.boolean().nullish(),
						end_date: z.string().nullish(),
						end_date_enabled: z.boolean().nullish(),
						limit: z.string().nullish(),
						limit_enabled: z.boolean().nullish(),
						minimum_amount: z.string().nullish(),
						ratio: z.string().nullish(),
						sponsor_enabled: z.boolean().nullish(),
						sponsor_logo: z
							.looseObject({
								height: z.union([z.number(), z.string()]).nullish(),
								url: z.string().nullish(),
								width: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						sponsor_name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				mailing_enabled: z.boolean().nullish(),
				mailing_from_amount: z.string().nullish(),
				mailing_required: z.boolean().nullish(),
				mailing_required_from_amount: z.string().nullish(),
				money_enabled: z.boolean().nullish(),
				on_behalf_of_org_enabled: z.boolean().nullish(),
				personalized_amounts: z.boolean().nullish(),
				phone: z
					.looseObject({
						enabled: z.boolean().nullish(),
						legal_text_enabled: z.boolean().nullish(),
						required: z.boolean().nullish(),
					})
					.nullish(),
				post_donation_upsell: z.boolean().nullish(),
				pre_donation_upsell: z.boolean().nullish(),
				questions: z.array(z.string().nullable()).nullish(),
				questions_enabled: z.boolean().nullish(),
				supported_languages: z.array(z.string().nullable()).nullish(),
				terms_enabled: z.boolean().nullish(),
				terms_prechecked: z.boolean().nullish(),
				thank_you: z
					.looseObject({
						include_supporter_data: z.boolean().nullish(),
						sharing: z
							.looseObject({
								email: z.boolean().nullish(),
								facebook: z.boolean().nullish(),
								linkedin: z.boolean().nullish(),
								twitter: z.boolean().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				title_enabled: z.boolean().nullish(),
				title_required: z.boolean().nullish(),
				transaction_costs: z.string().nullish(),
				tribute: z
					.looseObject({
						delivery_email: z.boolean().nullish(),
						delivery_postal_mail: z.boolean().nullish(),
						highlight_name: z.boolean().nullish(),
					})
					.nullish(),
				tribute_enabled: z.boolean().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		type: z.string().nullish(),
		url_path: z.string().nullish(),
	}),
	'campaigns.assignDesignations': z.looseObject({
		results: z.array(
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				frequencies: z.array(z.string().nullable()).nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'campaigns.unassignDesignations': z.looseObject({
		results: z.array(
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'designationConfigurations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				campaign: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				designation: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
				repeat: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'designationConfigurations.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		id: identifier.nullish(),
		repeat: z.string().nullish(),
	}),
	'designations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				code: z.string().nullish(),
				created_at: z.string().nullish(),
				id: identifier.nullish(),
				is_default: z.boolean().nullish(),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'designations.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		code: z.string().nullish(),
		created_at: z.string().nullish(),
		id: identifier.nullish(),
		is_default: z.boolean().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'designations.create': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		code: z.string().nullish(),
		created_at: z.string().nullish(),
		id: identifier.nullish(),
		is_default: z.boolean().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'designations.update': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		code: z.string().nullish(),
		created_at: z.string().nullish(),
		id: identifier.nullish(),
		is_default: z.boolean().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'designations.remove': z.looseObject({ id: identifier.nullish() }),
	'designations.createMany': z.looseObject({
		results: z.array(
			z.looseObject({
				designation: z
					.looseObject({
						account: z
							.looseObject({
								code: z.string().nullish(),
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						code: z.string().nullish(),
						created_at: z.string().nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'designations.updateMany': z.looseObject({
		results: z.array(
			z.looseObject({
				designation: z
					.looseObject({
						account: z
							.looseObject({
								code: z.string().nullish(),
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						code: z.string().nullish(),
						created_at: z.string().nullish(),
						id: identifier.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'designations.removeMany': z.looseObject({
		results: z.array(
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'designationGroups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				children: z
					.array(
						z.union([
							z.looseObject({
								code: z.string().nullish(),
								id: identifier.nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
							}),
							z.looseObject({
								children: z.array(z.json()).nullish(),
								id: identifier.nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'designationGroups.get': z.looseObject({
		children: z
			.array(
				z.union([
					z.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						children: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
									z.looseObject({
										children: z.array(z.json()).nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
									}),
								]),
							)
							.nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
	}),
	'designationGroups.assignDesignations': z.looseObject({
		results: z.array(
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'designationGroups.unassignDesignations': z.looseObject({
		results: z.array(
			z.looseObject({
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
				id: identifier.nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'donations.create': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		amount: z.string().nullish(),
		amount_before_fees_covered: z.string().nullish(),
		amount_before_fees_covered_in_default_currency: z.string().nullish(),
		amount_in_default_currency: z.string().nullish(),
		anonymous: z.boolean().nullish(),
		benefit: z
			.union([
				z.looseObject({ state: z.string().nullish() }),
				z.looseObject({
					code: z.string().nullish(),
					fair_market_value: z.string().nullish(),
					fair_market_value_currency: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					option: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					shipping: z
						.looseObject({
							address: z
								.looseObject({
									city: z.string().nullish(),
									country: z.string().nullish(),
									line1: z.string().nullish(),
									line2: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
								})
								.nullish(),
							recipient_first_name: z.string().nullish(),
							recipient_last_name: z.string().nullish(),
						})
						.nullish(),
					state: z.string().nullish(),
				}),
			])
			.nullish(),
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		comment: z.string().nullish(),
		consent: z
			.looseObject({
				customized: z
					.looseObject({
						email: z.string().nullish(),
						phone_calls: z.string().nullish(),
						postal_mail: z.string().nullish(),
						sms: z.string().nullish(),
						social_media: z.string().nullish(),
					})
					.nullish(),
				general: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		custom_fields: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		device: z
			.looseObject({
				browser: z.string().nullish(),
				ip: z
					.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						country_name: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				os: z.string().nullish(),
				type: z.string().nullish(),
				user_agent: z.string().nullish(),
			})
			.nullish(),
		element: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		failed_at: z.string().nullish(),
		fundraiser: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		gift_aid: z
			.looseObject({
				claimed: z.boolean().nullish(),
				legal_text: z.string().nullish(),
			})
			.nullish(),
		grouped_donation_id: identifier.nullish(),
		id: identifier.nullish(),
		installment: z.string().nullish(),
		livemode: z.boolean().nullish(),
		on_behalf_of: z.string().nullish(),
		payment: z
			.looseObject({
				bank_account: z.looseObject({ last4: z.string().nullish() }).nullish(),
				credit_card: z
					.looseObject({
						exp_month: z.string().nullish(),
						exp_year: z.string().nullish(),
						last4: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				daf_external_id: identifier.nullish(),
				daf_sponsor_fund: z.string().nullish(),
				daf_tracking_id: identifier.nullish(),
				email: z.string().nullish(),
				error_message: z.string().nullish(),
				id: identifier.nullish(),
				method: z.string().nullish(),
				processor: z.string().nullish(),
			})
			.nullish(),
		payout: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		platform_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		processing_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					checked: z.boolean().nullish(),
					options: z.array(z.string().nullable()).nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		receipt_id: identifier.nullish(),
		recurring_plan: z
			.looseObject({
				created_at: z.string().nullish(),
				ended_at: z.string().nullish(),
				frequency: z.string().nullish(),
				id: identifier.nullish(),
				next_installment_at: z.string().nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
		refunded_at: z.string().nullish(),
		source: z.string().nullish(),
		source_of_funds: z.string().nullish(),
		status: z.string().nullish(),
		succeeded_at: z.string().nullish(),
		supporter: z
			.looseObject({
				address: z
					.looseObject({
						city: z.string().nullish(),
						country: z.string().nullish(),
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				employer: z.looseObject({ name: z.string().nullish() }).nullish(),
				employment_status: z.string().nullish(),
				first_name: z.string().nullish(),
				id: identifier.nullish(),
				language: z.string().nullish(),
				last_name: z.string().nullish(),
				occupation: z.string().nullish(),
				phone: z.string().nullish(),
				salutation: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
		supporter_covered_fee: z.string().nullish(),
		supporter_covered_fee_in_default_currency: z.string().nullish(),
		tribute: z
			.looseObject({
				honoree: z.string().nullish(),
				id: identifier.nullish(),
				sharing: z
					.looseObject({
						from: z.string().nullish(),
						hide_amount: z.boolean().nullish(),
						message: z.string().nullish(),
						recipient: z
							.looseObject({
								address: z
									.looseObject({
										city: z.string().nullish(),
										country: z.string().nullish(),
										line1: z.string().nullish(),
										line2: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
									})
									.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								salutation: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		url: z.string().nullish(),
		utm: z
			.looseObject({
				campaign: z.string().nullish(),
				content: z.string().nullish(),
				medium: z.string().nullish(),
				source: z.string().nullish(),
				term: z.string().nullish(),
			})
			.nullish(),
		one_time_to_recurring_upgrade_link: z.string().nullish(),
	}),
	'donations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: z.string().nullish(),
				amount_before_fees_covered: z.string().nullish(),
				amount_before_fees_covered_in_default_currency: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				anonymous: z.boolean().nullish(),
				benefit: z
					.union([
						z.looseObject({ state: z.string().nullish() }),
						z.looseObject({
							code: z.string().nullish(),
							fair_market_value: z.string().nullish(),
							fair_market_value_currency: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							option: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									value: z.string().nullish(),
								})
								.nullish(),
							shipping: z
								.looseObject({
									address: z
										.looseObject({
											city: z.string().nullish(),
											country: z.string().nullish(),
											line1: z.string().nullish(),
											line2: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
										})
										.nullish(),
									recipient_first_name: z.string().nullish(),
									recipient_last_name: z.string().nullish(),
								})
								.nullish(),
							state: z.string().nullish(),
						}),
					])
					.nullish(),
				campaign: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				comment: z.string().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								email: z.string().nullish(),
								phone_calls: z.string().nullish(),
								postal_mail: z.string().nullish(),
								sms: z.string().nullish(),
								social_media: z.string().nullish(),
							})
							.nullish(),
						general: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				designation: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				device: z
					.looseObject({
						browser: z.string().nullish(),
						ip: z
							.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								country_name: z.string().nullish(),
								region: z.string().nullish(),
							})
							.nullish(),
						os: z.string().nullish(),
						type: z.string().nullish(),
						user_agent: z.string().nullish(),
					})
					.nullish(),
				element: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				failed_at: z.string().nullish(),
				fundraiser: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				gift_aid: z
					.looseObject({
						claimed: z.boolean().nullish(),
						legal_text: z.string().nullish(),
					})
					.nullish(),
				grouped_donation_id: identifier.nullish(),
				id: identifier.nullish(),
				installment: z.string().nullish(),
				livemode: z.boolean().nullish(),
				on_behalf_of: z.string().nullish(),
				payment: z
					.looseObject({
						bank_account: z
							.looseObject({ last4: z.string().nullish() })
							.nullish(),
						credit_card: z
							.looseObject({
								exp_month: z.string().nullish(),
								exp_year: z.string().nullish(),
								last4: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						daf_external_id: identifier.nullish(),
						daf_sponsor_fund: z.string().nullish(),
						daf_tracking_id: identifier.nullish(),
						email: z.string().nullish(),
						error_message: z.string().nullish(),
						id: identifier.nullish(),
						method: z.string().nullish(),
						processor: z.string().nullish(),
					})
					.nullish(),
				payout: z
					.looseObject({
						amount: z.string().nullish(),
						amount_in_default_currency: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				platform_fee: z
					.looseObject({
						amount: z.string().nullish(),
						amount_in_default_currency: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				processing_fee: z
					.looseObject({
						amount: z.string().nullish(),
						amount_in_default_currency: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				questions: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							checked: z.boolean().nullish(),
							options: z.array(z.string().nullable()).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
				receipt_id: identifier.nullish(),
				recurring_plan: z
					.looseObject({
						created_at: z.string().nullish(),
						ended_at: z.string().nullish(),
						frequency: z.string().nullish(),
						id: identifier.nullish(),
						next_installment_at: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				refunded_at: z.string().nullish(),
				source: z.string().nullish(),
				source_of_funds: z.string().nullish(),
				status: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				supporter: z
					.looseObject({
						address: z
							.looseObject({
								city: z.string().nullish(),
								country: z.string().nullish(),
								line1: z.string().nullish(),
								line2: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						employer: z.looseObject({ name: z.string().nullish() }).nullish(),
						employment_status: z.string().nullish(),
						first_name: z.string().nullish(),
						id: identifier.nullish(),
						language: z.string().nullish(),
						last_name: z.string().nullish(),
						occupation: z.string().nullish(),
						phone: z.string().nullish(),
						salutation: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				supporter_covered_fee: z.string().nullish(),
				supporter_covered_fee_in_default_currency: z.string().nullish(),
				tribute: z
					.looseObject({
						honoree: z.string().nullish(),
						id: identifier.nullish(),
						sharing: z
							.looseObject({
								from: z.string().nullish(),
								hide_amount: z.boolean().nullish(),
								message: z.string().nullish(),
								recipient: z
									.looseObject({
										address: z
											.looseObject({
												city: z.string().nullish(),
												country: z.string().nullish(),
												line1: z.string().nullish(),
												line2: z.string().nullish(),
												postal_code: z.string().nullish(),
												region: z.string().nullish(),
											})
											.nullish(),
										email: z.string().nullish(),
										first_name: z.string().nullish(),
										last_name: z.string().nullish(),
										salutation: z.string().nullish(),
										title: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				url: z.string().nullish(),
				utm: z
					.looseObject({
						campaign: z.string().nullish(),
						content: z.string().nullish(),
						medium: z.string().nullish(),
						source: z.string().nullish(),
						term: z.string().nullish(),
					})
					.nullish(),
				one_time_to_recurring_upgrade_link: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'donations.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		amount: z.string().nullish(),
		amount_before_fees_covered: z.string().nullish(),
		amount_before_fees_covered_in_default_currency: z.string().nullish(),
		amount_in_default_currency: z.string().nullish(),
		anonymous: z.boolean().nullish(),
		benefit: z
			.union([
				z.looseObject({ state: z.string().nullish() }),
				z.looseObject({
					code: z.string().nullish(),
					fair_market_value: z.string().nullish(),
					fair_market_value_currency: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					option: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					shipping: z
						.looseObject({
							address: z
								.looseObject({
									city: z.string().nullish(),
									country: z.string().nullish(),
									line1: z.string().nullish(),
									line2: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
								})
								.nullish(),
							recipient_first_name: z.string().nullish(),
							recipient_last_name: z.string().nullish(),
						})
						.nullish(),
					state: z.string().nullish(),
				}),
			])
			.nullish(),
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		comment: z.string().nullish(),
		consent: z
			.looseObject({
				customized: z
					.looseObject({
						email: z.string().nullish(),
						phone_calls: z.string().nullish(),
						postal_mail: z.string().nullish(),
						sms: z.string().nullish(),
						social_media: z.string().nullish(),
					})
					.nullish(),
				general: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		custom_fields: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		device: z
			.looseObject({
				browser: z.string().nullish(),
				ip: z
					.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						country_name: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				os: z.string().nullish(),
				type: z.string().nullish(),
				user_agent: z.string().nullish(),
			})
			.nullish(),
		element: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		failed_at: z.string().nullish(),
		fundraiser: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		gift_aid: z
			.looseObject({
				claimed: z.boolean().nullish(),
				legal_text: z.string().nullish(),
			})
			.nullish(),
		grouped_donation_id: identifier.nullish(),
		id: identifier.nullish(),
		installment: z.string().nullish(),
		livemode: z.boolean().nullish(),
		on_behalf_of: z.string().nullish(),
		payment: z
			.looseObject({
				bank_account: z.looseObject({ last4: z.string().nullish() }).nullish(),
				credit_card: z
					.looseObject({
						exp_month: z.string().nullish(),
						exp_year: z.string().nullish(),
						last4: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				daf_external_id: identifier.nullish(),
				daf_sponsor_fund: z.string().nullish(),
				daf_tracking_id: identifier.nullish(),
				email: z.string().nullish(),
				error_message: z.string().nullish(),
				id: identifier.nullish(),
				method: z.string().nullish(),
				processor: z.string().nullish(),
			})
			.nullish(),
		payout: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		platform_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		processing_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					checked: z.boolean().nullish(),
					options: z.array(z.string().nullable()).nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		receipt_id: identifier.nullish(),
		recurring_plan: z
			.looseObject({
				created_at: z.string().nullish(),
				ended_at: z.string().nullish(),
				frequency: z.string().nullish(),
				id: identifier.nullish(),
				next_installment_at: z.string().nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
		refunded_at: z.string().nullish(),
		source: z.string().nullish(),
		source_of_funds: z.string().nullish(),
		status: z.string().nullish(),
		succeeded_at: z.string().nullish(),
		supporter: z
			.looseObject({
				address: z
					.looseObject({
						city: z.string().nullish(),
						country: z.string().nullish(),
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				employer: z.looseObject({ name: z.string().nullish() }).nullish(),
				employment_status: z.string().nullish(),
				first_name: z.string().nullish(),
				id: identifier.nullish(),
				language: z.string().nullish(),
				last_name: z.string().nullish(),
				occupation: z.string().nullish(),
				phone: z.string().nullish(),
				salutation: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
		supporter_covered_fee: z.string().nullish(),
		supporter_covered_fee_in_default_currency: z.string().nullish(),
		tribute: z
			.looseObject({
				honoree: z.string().nullish(),
				id: identifier.nullish(),
				sharing: z
					.looseObject({
						from: z.string().nullish(),
						hide_amount: z.boolean().nullish(),
						message: z.string().nullish(),
						recipient: z
							.looseObject({
								address: z
									.looseObject({
										city: z.string().nullish(),
										country: z.string().nullish(),
										line1: z.string().nullish(),
										line2: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
									})
									.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								salutation: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		url: z.string().nullish(),
		utm: z
			.looseObject({
				campaign: z.string().nullish(),
				content: z.string().nullish(),
				medium: z.string().nullish(),
				source: z.string().nullish(),
				term: z.string().nullish(),
			})
			.nullish(),
		one_time_to_recurring_upgrade_link: z.string().nullish(),
	}),
	'donations.update': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		amount: z.string().nullish(),
		amount_before_fees_covered: z.string().nullish(),
		amount_before_fees_covered_in_default_currency: z.string().nullish(),
		amount_in_default_currency: z.string().nullish(),
		anonymous: z.boolean().nullish(),
		benefit: z
			.union([
				z.looseObject({ state: z.string().nullish() }),
				z.looseObject({
					code: z.string().nullish(),
					fair_market_value: z.string().nullish(),
					fair_market_value_currency: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					option: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					shipping: z
						.looseObject({
							address: z
								.looseObject({
									city: z.string().nullish(),
									country: z.string().nullish(),
									line1: z.string().nullish(),
									line2: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
								})
								.nullish(),
							recipient_first_name: z.string().nullish(),
							recipient_last_name: z.string().nullish(),
						})
						.nullish(),
					state: z.string().nullish(),
				}),
			])
			.nullish(),
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		comment: z.string().nullish(),
		consent: z
			.looseObject({
				customized: z
					.looseObject({
						email: z.string().nullish(),
						phone_calls: z.string().nullish(),
						postal_mail: z.string().nullish(),
						sms: z.string().nullish(),
						social_media: z.string().nullish(),
					})
					.nullish(),
				general: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		custom_fields: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		device: z
			.looseObject({
				browser: z.string().nullish(),
				ip: z
					.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						country_name: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				os: z.string().nullish(),
				type: z.string().nullish(),
				user_agent: z.string().nullish(),
			})
			.nullish(),
		element: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		failed_at: z.string().nullish(),
		fundraiser: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		gift_aid: z
			.looseObject({
				claimed: z.boolean().nullish(),
				legal_text: z.string().nullish(),
			})
			.nullish(),
		grouped_donation_id: identifier.nullish(),
		id: identifier.nullish(),
		installment: z.string().nullish(),
		livemode: z.boolean().nullish(),
		on_behalf_of: z.string().nullish(),
		payment: z
			.looseObject({
				bank_account: z.looseObject({ last4: z.string().nullish() }).nullish(),
				credit_card: z
					.looseObject({
						exp_month: z.string().nullish(),
						exp_year: z.string().nullish(),
						last4: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				daf_external_id: identifier.nullish(),
				daf_sponsor_fund: z.string().nullish(),
				daf_tracking_id: identifier.nullish(),
				email: z.string().nullish(),
				error_message: z.string().nullish(),
				id: identifier.nullish(),
				method: z.string().nullish(),
				processor: z.string().nullish(),
			})
			.nullish(),
		payout: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		platform_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		processing_fee: z
			.looseObject({
				amount: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					checked: z.boolean().nullish(),
					options: z.array(z.string().nullable()).nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		receipt_id: identifier.nullish(),
		recurring_plan: z
			.looseObject({
				created_at: z.string().nullish(),
				ended_at: z.string().nullish(),
				frequency: z.string().nullish(),
				id: identifier.nullish(),
				next_installment_at: z.string().nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
		refunded_at: z.string().nullish(),
		source: z.string().nullish(),
		source_of_funds: z.string().nullish(),
		status: z.string().nullish(),
		succeeded_at: z.string().nullish(),
		supporter: z
			.looseObject({
				address: z
					.looseObject({
						city: z.string().nullish(),
						country: z.string().nullish(),
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				employer: z.looseObject({ name: z.string().nullish() }).nullish(),
				employment_status: z.string().nullish(),
				first_name: z.string().nullish(),
				id: identifier.nullish(),
				language: z.string().nullish(),
				last_name: z.string().nullish(),
				occupation: z.string().nullish(),
				phone: z.string().nullish(),
				salutation: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
		supporter_covered_fee: z.string().nullish(),
		supporter_covered_fee_in_default_currency: z.string().nullish(),
		tribute: z
			.looseObject({
				honoree: z.string().nullish(),
				id: identifier.nullish(),
				sharing: z
					.looseObject({
						from: z.string().nullish(),
						hide_amount: z.boolean().nullish(),
						message: z.string().nullish(),
						recipient: z
							.looseObject({
								address: z
									.looseObject({
										city: z.string().nullish(),
										country: z.string().nullish(),
										line1: z.string().nullish(),
										line2: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
									})
									.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								salutation: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		url: z.string().nullish(),
		utm: z
			.looseObject({
				campaign: z.string().nullish(),
				content: z.string().nullish(),
				medium: z.string().nullish(),
				source: z.string().nullish(),
				term: z.string().nullish(),
			})
			.nullish(),
		one_time_to_recurring_upgrade_link: z.string().nullish(),
	}),
	'donations.getFee': z.looseObject({
		amount: z.string().nullish(),
		amount_with_fee: z.string().nullish(),
		fee_amount: z.string().nullish(),
	}),
	'events.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				id: identifier.nullish(),
				livemode: z.boolean().nullish(),
				payments: z
					.array(
						z.looseObject({
							donation: z.string().nullish(),
							recurring_plan: z.string().nullish(),
						}),
					)
					.nullish(),
				supporter: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'fundraisers.create': z.looseObject({
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		code: z.string().nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		description: z.string().nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		goal: z
			.looseObject({
				amount: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		id: identifier.nullish(),
		image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
		name: z.string().nullish(),
		slug: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'fundraisers.list': z.looseObject({
		data: z.array(
			z.union([
				z.looseObject({
					campaign: z
						.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					code: z.string().nullish(),
					created_at: z.string().nullish(),
					currency: z.string().nullish(),
					description: z.string().nullish(),
					designation: z
						.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					goal: z
						.looseObject({
							amount: z.string().nullish(),
							end_date: z.string().nullish(),
						})
						.nullish(),
					id: identifier.nullish(),
					image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					status: z.string().nullish(),
				}),
				z.looseObject({
					campaign: z
						.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					code: z.string().nullish(),
					created_at: z.string().nullish(),
					currency: z.string().nullish(),
					description: z.string().nullish(),
					designation: z
						.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					donation_count_offline: z.union([z.number(), z.string()]).nullish(),
					donation_count_online: z.union([z.number(), z.string()]).nullish(),
					has_public_page: z.boolean().nullish(),
					id: identifier.nullish(),
					image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
					locale: z.string().nullish(),
					media_provider: z.string().nullish(),
					name: z.string().nullish(),
					parent_id: identifier.nullish(),
					raised_offline: z.string().nullish(),
					raised_online: z.string().nullish(),
					slug: z.string().nullish(),
					status: z.string().nullish(),
					supporter_id: identifier.nullish(),
					target_amount: z.string().nullish(),
					target_date: z.string().nullish(),
					team_avatar: z
						.looseObject({ preview_url: z.string().nullish() })
						.nullish(),
					team_name: z.string().nullish(),
					team_raised_total: z.string().nullish(),
					template_type: z.string().nullish(),
					tribute_name: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
					video: z
						.looseObject({
							provider: z.string().nullish(),
							thumbnail_url: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
		has_more: z.boolean().nullish(),
	}),
	'fundraisers.get': z.union([
		z.looseObject({
			campaign: z
				.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			code: z.string().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			description: z.string().nullish(),
			designation: z
				.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			goal: z
				.looseObject({
					amount: z.string().nullish(),
					end_date: z.string().nullish(),
				})
				.nullish(),
			id: identifier.nullish(),
			image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			status: z.string().nullish(),
		}),
		z.looseObject({
			campaign: z
				.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			code: z.string().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			description: z.string().nullish(),
			designation: z
				.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			donation_count_offline: z.union([z.number(), z.string()]).nullish(),
			donation_count_online: z.union([z.number(), z.string()]).nullish(),
			has_public_page: z.boolean().nullish(),
			id: identifier.nullish(),
			image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
			locale: z.string().nullish(),
			media_provider: z.string().nullish(),
			name: z.string().nullish(),
			parent_id: identifier.nullish(),
			raised_offline: z.string().nullish(),
			raised_online: z.string().nullish(),
			slug: z.string().nullish(),
			status: z.string().nullish(),
			supporter_id: identifier.nullish(),
			target_amount: z.string().nullish(),
			target_date: z.string().nullish(),
			team_avatar: z
				.looseObject({ preview_url: z.string().nullish() })
				.nullish(),
			team_name: z.string().nullish(),
			team_raised_total: z.string().nullish(),
			template_type: z.string().nullish(),
			tribute_name: z.string().nullish(),
			type: z.string().nullish(),
			updated_at: z.string().nullish(),
			video: z
				.looseObject({
					provider: z.string().nullish(),
					thumbnail_url: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	]),
	'fundraisers.update': z.looseObject({
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		code: z.string().nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		description: z.string().nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		goal: z
			.looseObject({
				amount: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		id: identifier.nullish(),
		image: z.looseObject({ preview_url: z.string().nullish() }).nullish(),
		name: z.string().nullish(),
		slug: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'recurringPlans.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				amount: z.string().nullish(),
				amount_before_fees_covered: z.string().nullish(),
				amount_before_fees_covered_in_default_currency: z.string().nullish(),
				amount_in_default_currency: z.string().nullish(),
				anonymous: z.boolean().nullish(),
				benefit: z
					.union([
						z.looseObject({ state: z.string().nullish() }),
						z.looseObject({
							code: z.string().nullish(),
							fair_market_value: z.string().nullish(),
							fair_market_value_currency: z.string().nullish(),
							id: identifier.nullish(),
							name: z.string().nullish(),
							option: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									value: z.string().nullish(),
								})
								.nullish(),
							shipping: z
								.looseObject({
									address: z
										.looseObject({
											city: z.string().nullish(),
											country: z.string().nullish(),
											line1: z.string().nullish(),
											line2: z.string().nullish(),
											postal_code: z.string().nullish(),
											region: z.string().nullish(),
										})
										.nullish(),
									recipient_first_name: z.string().nullish(),
									recipient_last_name: z.string().nullish(),
								})
								.nullish(),
							state: z.string().nullish(),
						}),
					])
					.nullish(),
				campaign: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				cancellation_details: z.string().nullish(),
				cancellation_reason: z.string().nullish(),
				comment: z.string().nullish(),
				consent: z
					.looseObject({
						customized: z
							.looseObject({
								email: z.string().nullish(),
								phone_calls: z.string().nullish(),
								postal_mail: z.string().nullish(),
								sms: z.string().nullish(),
								social_media: z.string().nullish(),
							})
							.nullish(),
						general: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				designation: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				device: z
					.looseObject({
						browser: z.string().nullish(),
						ip: z
							.looseObject({
								address: z.string().nullish(),
								city: z.string().nullish(),
								country_name: z.string().nullish(),
								region: z.string().nullish(),
							})
							.nullish(),
						os: z.string().nullish(),
						type: z.string().nullish(),
						user_agent: z.string().nullish(),
					})
					.nullish(),
				element: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				ended_at: z.string().nullish(),
				frequency: z.string().nullish(),
				fundraiser: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				gift_aid: z
					.looseObject({
						claimed: z.boolean().nullish(),
						legal_text: z.string().nullish(),
					})
					.nullish(),
				grouped_donation_id: identifier.nullish(),
				id: identifier.nullish(),
				livemode: z.boolean().nullish(),
				next_installment_at: z.string().nullish(),
				on_behalf_of: z.string().nullish(),
				payment: z
					.looseObject({
						bank_account: z
							.looseObject({ last4: z.string().nullish() })
							.nullish(),
						credit_card: z
							.looseObject({
								exp_month: z.string().nullish(),
								exp_year: z.string().nullish(),
								last4: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						error_message: z.string().nullish(),
						method: z.string().nullish(),
						processor: z.string().nullish(),
					})
					.nullish(),
				questions: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							id: identifier.nullish(),
							checked: z.boolean().nullish(),
							options: z.array(z.string().nullable()).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
				source: z.string().nullish(),
				source_of_funds: z.string().nullish(),
				status: z.string().nullish(),
				supporter: z
					.looseObject({
						address: z
							.looseObject({
								city: z.string().nullish(),
								country: z.string().nullish(),
								line1: z.string().nullish(),
								line2: z.string().nullish(),
								postal_code: z.string().nullish(),
								region: z.string().nullish(),
							})
							.nullish(),
						email: z.string().nullish(),
						employer: z.looseObject({ name: z.string().nullish() }).nullish(),
						employment_status: z.string().nullish(),
						first_name: z.string().nullish(),
						id: identifier.nullish(),
						language: z.string().nullish(),
						last_name: z.string().nullish(),
						occupation: z.string().nullish(),
						phone: z.string().nullish(),
						salutation: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				supporter_covered_fee: z.string().nullish(),
				supporter_covered_fee_in_default_currency: z.string().nullish(),
				tribute: z
					.looseObject({
						honoree: z.string().nullish(),
						id: identifier.nullish(),
						sharing: z
							.looseObject({
								from: z.string().nullish(),
								hide_amount: z.boolean().nullish(),
								message: z.string().nullish(),
								recipient: z
									.looseObject({
										address: z
											.looseObject({
												city: z.string().nullish(),
												country: z.string().nullish(),
												line1: z.string().nullish(),
												line2: z.string().nullish(),
												postal_code: z.string().nullish(),
												region: z.string().nullish(),
											})
											.nullish(),
										email: z.string().nullish(),
										first_name: z.string().nullish(),
										last_name: z.string().nullish(),
										salutation: z.string().nullish(),
										title: z.string().nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				url: z.string().nullish(),
				utm: z
					.looseObject({
						campaign: z.string().nullish(),
						content: z.string().nullish(),
						medium: z.string().nullish(),
						source: z.string().nullish(),
						term: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'recurringPlans.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		amount: z.string().nullish(),
		amount_before_fees_covered: z.string().nullish(),
		amount_before_fees_covered_in_default_currency: z.string().nullish(),
		amount_in_default_currency: z.string().nullish(),
		anonymous: z.boolean().nullish(),
		benefit: z
			.union([
				z.looseObject({ state: z.string().nullish() }),
				z.looseObject({
					code: z.string().nullish(),
					fair_market_value: z.string().nullish(),
					fair_market_value_currency: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
					option: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					shipping: z
						.looseObject({
							address: z
								.looseObject({
									city: z.string().nullish(),
									country: z.string().nullish(),
									line1: z.string().nullish(),
									line2: z.string().nullish(),
									postal_code: z.string().nullish(),
									region: z.string().nullish(),
								})
								.nullish(),
							recipient_first_name: z.string().nullish(),
							recipient_last_name: z.string().nullish(),
						})
						.nullish(),
					state: z.string().nullish(),
				}),
			])
			.nullish(),
		campaign: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		cancellation_details: z.string().nullish(),
		cancellation_reason: z.string().nullish(),
		comment: z.string().nullish(),
		consent: z
			.looseObject({
				customized: z
					.looseObject({
						email: z.string().nullish(),
						phone_calls: z.string().nullish(),
						postal_mail: z.string().nullish(),
						sms: z.string().nullish(),
						social_media: z.string().nullish(),
					})
					.nullish(),
				general: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		currency: z.string().nullish(),
		custom_fields: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		designation: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		device: z
			.looseObject({
				browser: z.string().nullish(),
				ip: z
					.looseObject({
						address: z.string().nullish(),
						city: z.string().nullish(),
						country_name: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				os: z.string().nullish(),
				type: z.string().nullish(),
				user_agent: z.string().nullish(),
			})
			.nullish(),
		element: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		ended_at: z.string().nullish(),
		frequency: z.string().nullish(),
		fundraiser: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		gift_aid: z
			.looseObject({
				claimed: z.boolean().nullish(),
				legal_text: z.string().nullish(),
			})
			.nullish(),
		grouped_donation_id: identifier.nullish(),
		id: identifier.nullish(),
		livemode: z.boolean().nullish(),
		next_installment_at: z.string().nullish(),
		on_behalf_of: z.string().nullish(),
		payment: z
			.looseObject({
				bank_account: z.looseObject({ last4: z.string().nullish() }).nullish(),
				credit_card: z
					.looseObject({
						exp_month: z.string().nullish(),
						exp_year: z.string().nullish(),
						last4: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				error_message: z.string().nullish(),
				method: z.string().nullish(),
				processor: z.string().nullish(),
			})
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					id: identifier.nullish(),
					checked: z.boolean().nullish(),
					options: z.array(z.string().nullable()).nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		source: z.string().nullish(),
		source_of_funds: z.string().nullish(),
		status: z.string().nullish(),
		supporter: z
			.looseObject({
				address: z
					.looseObject({
						city: z.string().nullish(),
						country: z.string().nullish(),
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				employer: z.looseObject({ name: z.string().nullish() }).nullish(),
				employment_status: z.string().nullish(),
				first_name: z.string().nullish(),
				id: identifier.nullish(),
				language: z.string().nullish(),
				last_name: z.string().nullish(),
				occupation: z.string().nullish(),
				phone: z.string().nullish(),
				salutation: z.string().nullish(),
				title: z.string().nullish(),
			})
			.nullish(),
		supporter_covered_fee: z.string().nullish(),
		supporter_covered_fee_in_default_currency: z.string().nullish(),
		tribute: z
			.looseObject({
				honoree: z.string().nullish(),
				id: identifier.nullish(),
				sharing: z
					.looseObject({
						from: z.string().nullish(),
						hide_amount: z.boolean().nullish(),
						message: z.string().nullish(),
						recipient: z
							.looseObject({
								address: z
									.looseObject({
										city: z.string().nullish(),
										country: z.string().nullish(),
										line1: z.string().nullish(),
										line2: z.string().nullish(),
										postal_code: z.string().nullish(),
										region: z.string().nullish(),
									})
									.nullish(),
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								salutation: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
		url: z.string().nullish(),
		utm: z
			.looseObject({
				campaign: z.string().nullish(),
				content: z.string().nullish(),
				medium: z.string().nullish(),
				source: z.string().nullish(),
				term: z.string().nullish(),
			})
			.nullish(),
	}),
	'subaccounts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				code: z.string().nullish(),
				country: z.string().nullish(),
				created_at: z.string().nullish(),
				default_currency: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				use_parent_email_settings: z.boolean().nullish(),
				use_parent_payment_methods: z.boolean().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'subaccounts.get': z.looseObject({
		code: z.string().nullish(),
		country: z.string().nullish(),
		created_at: z.string().nullish(),
		default_currency: z.string().nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		use_parent_email_settings: z.boolean().nullish(),
		use_parent_payment_methods: z.boolean().nullish(),
	}),
	'subaccounts.create': z.looseObject({
		code: z.string().nullish(),
		country: z.string().nullish(),
		created_at: z.string().nullish(),
		default_currency: z.string().nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		use_parent_email_settings: z.boolean().nullish(),
		use_parent_payment_methods: z.boolean().nullish(),
	}),
	'subaccounts.update': z.looseObject({
		code: z.string().nullish(),
		country: z.string().nullish(),
		created_at: z.string().nullish(),
		default_currency: z.string().nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		use_parent_email_settings: z.boolean().nullish(),
		use_parent_payment_methods: z.boolean().nullish(),
	}),
	'subaccounts.updateDetails': z.looseObject({
		code: z.string().nullish(),
		country: z.string().nullish(),
		created_at: z.string().nullish(),
		default_currency: z.string().nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		use_parent_email_settings: z.boolean().nullish(),
		use_parent_payment_methods: z.boolean().nullish(),
	}),
	'supporters.list': z.looseObject({
		data: z.array(
			z.looseObject({
				account: z
					.looseObject({
						code: z.string().nullish(),
						id: identifier.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				address: z
					.looseObject({
						city: z.string().nullish(),
						country: z.string().nullish(),
						line1: z.string().nullish(),
						line2: z.string().nullish(),
						postal_code: z.string().nullish(),
						region: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				email: z.string().nullish(),
				employer: z.looseObject({ name: z.string().nullish() }).nullish(),
				employment_status: z.string().nullish(),
				first_name: z.string().nullish(),
				id: identifier.nullish(),
				language: z.string().nullish(),
				last_name: z.string().nullish(),
				livemode: z.boolean().nullish(),
				occupation: z.string().nullish(),
				phone: z.string().nullish(),
				salutation: z.string().nullish(),
				title: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
	}),
	'supporters.get': z.looseObject({
		account: z
			.looseObject({
				code: z.string().nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		address: z
			.looseObject({
				city: z.string().nullish(),
				country: z.string().nullish(),
				line1: z.string().nullish(),
				line2: z.string().nullish(),
				postal_code: z.string().nullish(),
				region: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		email: z.string().nullish(),
		employer: z.looseObject({ name: z.string().nullish() }).nullish(),
		employment_status: z.string().nullish(),
		first_name: z.string().nullish(),
		id: identifier.nullish(),
		language: z.string().nullish(),
		last_name: z.string().nullish(),
		livemode: z.boolean().nullish(),
		occupation: z.string().nullish(),
		phone: z.string().nullish(),
		salutation: z.string().nullish(),
		title: z.string().nullish(),
	}),
	'donorLinks.createForSupporter': z.looseObject({ url: z.string().nullish() }),
	'donorLinks.createForPlan': z.looseObject({ url: z.string().nullish() }),
	'donorLinks.createUpgrade': z.looseObject({ url: z.string().nullish() }),
};
