// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { ack, define } from './define';

const outputSchema1 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				entityType: z.string().nullish(),
				contactsCount: z.number().nullish(),
				companiesCount: z.number().nullish(),
				createdAt: z.string().nullish(),
				folderId: z.unknown().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageNum: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalRecords: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema2 = z.looseObject({
	list: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			entityType: z.string().nullish(),
			contactsCount: z.number().nullish(),
			companiesCount: z.number().nullish(),
			createdAt: z.string().nullish(),
			folderId: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema3 = z.looseObject({
	list: z
		.looseObject({
			id: z.string().nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			entityType: z.string().nullish(),
			folderId: z.union([z.string(), z.null()]).nullish(),
			completionStatus: z.union([z.string(), z.null()]).nullish(),
			totalRecords: z.number().nullish(),
			metrics: z
				.union([
					z.looseObject({
						totalEnriched: z.unknown().nullish(),
						totalWithLinkedin: z.unknown().nullish(),
						totalWithProfessionalEmail: z.unknown().nullish(),
						totalWithPersonalEmail: z.unknown().nullish(),
						totalWithValidPhone: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			columns: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const inputSchema4 = z.strictObject({
	name: z.string().min(1).max(255).optional(),
	folderId: z.union([z.string(), z.null()]).optional(),
	folderName: z.string().min(1).max(120).optional(),
});
const outputSchema5 = z.looseObject({
	list: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			folderId: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema6 = z.strictObject({
	sourceListId: z.string(),
	limit: z.int().min(1).max(10000),
	filters: z
		.strictObject({
			name: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			title: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			dept: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			level: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			industryName: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			country: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			state: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			personalLocation: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyName: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyIndustry: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyHeadQuartersCountry: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyLocation: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			website: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			numberOfEmployees: z
				.union([
					z
						.array(z.union([z.string().min(1).max(500), z.number()]))
						.min(1)
						.max(200),
					z.strictObject({
						include: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
						exclude: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
					}),
				])
				.optional(),
			revenue: z
				.union([
					z
						.array(z.union([z.string().min(1).max(500), z.number()]))
						.min(1)
						.max(200),
					z.strictObject({
						include: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
						exclude: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
					}),
				])
				.optional(),
			keywords: z.string().min(1).max(500).optional(),
			linkedinUrl: z.string().min(1).max(500).optional(),
			enrichedEmail: z
				.strictObject({
					include: z
						.array(z.enum(['enriched', 'not_enriched', 'no_emails_found']))
						.optional(),
					exclude: z
						.array(z.enum(['enriched', 'not_enriched', 'no_emails_found']))
						.optional(),
				})
				.optional(),
			enrichedPhone: z
				.strictObject({
					include: z.array(z.enum(['enriched', 'not_enriched'])).optional(),
					exclude: z.array(z.enum(['enriched', 'not_enriched'])).optional(),
				})
				.optional(),
			emailValidity: z
				.strictObject({
					include: z
						.array(
							z.enum([
								'valid',
								'invalid',
								'catch-all',
								'unknown',
								'do_not_mail',
								'personal',
								'unverified',
							]),
						)
						.optional(),
					exclude: z
						.array(
							z.enum([
								'valid',
								'invalid',
								'catch-all',
								'unknown',
								'do_not_mail',
								'personal',
								'unverified',
							]),
						)
						.optional(),
				})
				.optional(),
			icpMatch: z
				.union([
					z.array(z.enum(['yes', 'no'])).min(1),
					z.strictObject({
						include: z.array(z.enum(['yes', 'no'])).optional(),
						exclude: z.array(z.enum(['yes', 'no'])).optional(),
					}),
				])
				.optional(),
			campaignEngagement: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			otherLists: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			customColumns: z.strictObject({}).optional(),
		})
		.optional(),
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
});
const outputSchema7 = z.looseObject({
	list: z
		.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	sourceContacts: z.union([z.number(), z.null()]).nullish(),
});
const outputSchema8 = z.looseObject({
	entityType: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				firstName: z.unknown().nullish(),
				lastName: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				profilePictureUrl: z.unknown().nullish(),
				jobTitle: z.unknown().nullish(),
				companyName: z.unknown().nullish(),
				companyDomain: z.unknown().nullish(),
				emails: z
					.array(
						z.looseObject({
							email: z.unknown().nullish(),
							status: z.unknown().nullish(),
							isPersonal: z.unknown().nullish(),
						}),
					)
					.nullish(),
				phones: z
					.array(
						z.looseObject({
							phoneNumber: z.unknown().nullish(),
							status: z.unknown().nullish(),
						}),
					)
					.nullish(),
				primaryEmail: z.unknown().nullish(),
				primaryPhone: z.unknown().nullish(),
				icpMatch: z.unknown().nullish(),
				name: z.unknown().nullish(),
				domain: z.unknown().nullish(),
				industry: z.unknown().nullish(),
				employeeCount: z.unknown().nullish(),
				revenue: z.unknown().nullish(),
				headquartersCountry: z.unknown().nullish(),
				engagement: z.unknown().nullish(),
				source: z.unknown().nullish(),
				lists: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						}),
					)
					.nullish(),
				location: z.unknown().nullish(),
				columnValues: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageNum: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalRecords: z.number().nullish(),
		})
		.nullish(),
});
const inputSchema9 = z.strictObject({
	contacts: z
		.array(
			z.strictObject({
				firstName: z.string().max(200).optional(),
				lastName: z.string().max(200).optional(),
				email: z.email().max(320).optional(),
				phone: z.string().max(50).optional(),
				linkedinUrl: z.string().max(500).optional(),
				jobTitle: z.string().max(300).optional(),
				companyName: z.string().max(300).optional(),
				companyDomain: z.string().max(300).optional(),
			}),
		)
		.min(1)
		.max(500),
});
const outputSchema10 = z.looseObject({
	columns: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema11 = z.strictObject({
	name: z.string().min(1).max(100),
	prompt: z.string().min(1).max(2000),
	runOn: z.enum(['first_1', 'first_10', 'first_100', 'first_1000', 'all']),
	engine: z.enum(['standard', 'deep_research']).optional(),
	filters: z.strictObject({}).optional(),
	providerIds: z.array(z.string().min(1).max(64)).min(1).max(50).optional(),
});
const outputSchema12 = z.looseObject({
	jobId: z.union([z.string(), z.null()]).nullish(),
	column: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			engine: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema13 = z.looseObject({
	job: z
		.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
			runOn: z.string().nullish(),
			totalRows: z.number().nullish(),
			processedRows: z.number().nullish(),
			successfulRows: z.number().nullish(),
			failedRows: z.number().nullish(),
			creditsUsed: z.number().nullish(),
			creditsPerRow: z.number().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.union([z.string(), z.null()]).nullish(),
			completedAt: z.union([z.string(), z.null()]).nullish(),
			cancelledAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema14 = z.looseObject({
	column: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			prompt: z.string().nullish(),
			engine: z.string().nullish(),
			providerIds: z.union([z.array(z.unknown()), z.null()]).nullish(),
			refreshableRowCount: z.number().nullish(),
			creditsPerRow: z.number().nullish(),
			hasActiveJob: z.boolean().nullish(),
		})
		.nullish(),
});
const inputSchema15 = z.strictObject({
	name: z.string().min(1).max(100).optional(),
	prompt: z.string().min(1).max(2000).optional(),
	providerIds: z
		.union([z.array(z.string().min(1).max(64)).min(1).max(50), z.null()])
		.optional(),
});
const outputSchema16 = z.looseObject({
	column: z
		.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	jobId: z.union([z.string(), z.null()]).nullish(),
});
const outputSchema17 = z.looseObject({
	provenance: z
		.looseObject({
			reasoning: z.union([z.string(), z.null()]).nullish(),
			researchSteps: z.array(z.string()).nullish(),
			sourceUrls: z.array(z.string()).nullish(),
			errorMessage: z.union([z.string(), z.null()]).nullish(),
			fetchedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema18 = z.strictObject({
	values: z
		.array(
			z.strictObject({
				contactId: z.string(),
				value: z.union([
					z.string().max(5000),
					z.number(),
					z.boolean(),
					z.strictObject({
						label: z.string().min(1).max(5000),
						value: z.string().min(1).max(5000),
					}),
				]),
			}),
		)
		.min(1)
		.max(500),
});
const inputSchema19 = z.strictObject({
	mode: z.enum([
		'email',
		'phone',
		'phone_and_email',
		'validate_emails',
		'demographics',
	]),
	offset: z.int().min(0).optional(),
	filters: z
		.strictObject({
			name: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			title: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			dept: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			level: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			industryName: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			country: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			state: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			personalLocation: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyName: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyIndustry: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyHeadQuartersCountry: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			companyLocation: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			website: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			numberOfEmployees: z
				.union([
					z
						.array(z.union([z.string().min(1).max(500), z.number()]))
						.min(1)
						.max(200),
					z.strictObject({
						include: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
						exclude: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
					}),
				])
				.optional(),
			revenue: z
				.union([
					z
						.array(z.union([z.string().min(1).max(500), z.number()]))
						.min(1)
						.max(200),
					z.strictObject({
						include: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
						exclude: z
							.array(z.union([z.string().min(1).max(500), z.number()]))
							.max(200)
							.optional(),
					}),
				])
				.optional(),
			keywords: z.string().min(1).max(500).optional(),
			linkedinUrl: z.string().min(1).max(500).optional(),
			enrichedEmail: z
				.strictObject({
					include: z
						.array(z.enum(['enriched', 'not_enriched', 'no_emails_found']))
						.optional(),
					exclude: z
						.array(z.enum(['enriched', 'not_enriched', 'no_emails_found']))
						.optional(),
				})
				.optional(),
			enrichedPhone: z
				.strictObject({
					include: z.array(z.enum(['enriched', 'not_enriched'])).optional(),
					exclude: z.array(z.enum(['enriched', 'not_enriched'])).optional(),
				})
				.optional(),
			emailValidity: z
				.strictObject({
					include: z
						.array(
							z.enum([
								'valid',
								'invalid',
								'catch-all',
								'unknown',
								'do_not_mail',
								'personal',
								'unverified',
							]),
						)
						.optional(),
					exclude: z
						.array(
							z.enum([
								'valid',
								'invalid',
								'catch-all',
								'unknown',
								'do_not_mail',
								'personal',
								'unverified',
							]),
						)
						.optional(),
				})
				.optional(),
			icpMatch: z
				.union([
					z.array(z.enum(['yes', 'no'])).min(1),
					z.strictObject({
						include: z.array(z.enum(['yes', 'no'])).optional(),
						exclude: z.array(z.enum(['yes', 'no'])).optional(),
					}),
				])
				.optional(),
			campaignEngagement: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			otherLists: z
				.union([
					z.array(z.string().min(1).max(500)).min(1).max(200),
					z.strictObject({
						include: z.array(z.string().min(1).max(500)).max(200).optional(),
						exclude: z.array(z.string().min(1).max(500)).max(200).optional(),
					}),
				])
				.optional(),
			customColumns: z.strictObject({}).optional(),
		})
		.optional(),
	contactIds: z.array(z.string()).min(1).max(500).optional(),
	limit: z.int().min(1).max(10000).optional(),
	providers: z.enum(['fuse', 'waterfall']).optional(),
});
const outputSchema20 = z.looseObject({
	listIds: z.array(z.string()).nullish(),
	mode: z.string().nullish(),
	totalContacts: z.number().nullish(),
	estimatedMinutes: z.number().nullish(),
	jobId: z.string().nullish(),
	status: z.string().nullish(),
});
const outputSchema21 = z.looseObject({
	id: z.string().nullish(),
	emails: z
		.array(
			z.looseObject({
				email: z.string().nullish(),
				status: z.unknown().nullish(),
				isPersonal: z.boolean().nullish(),
			}),
		)
		.nullish(),
	phones: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				status: z.unknown().nullish(),
			}),
		)
		.nullish(),
	primaryEmail: z.union([z.string(), z.null()]).nullish(),
	primaryPhone: z.union([z.string(), z.null()]).nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema22 = z.strictObject({
	crm: z.enum([
		'hubspot',
		'salesforce',
		'zoho',
		'attio',
		'pipedrive',
		'gohighlevel',
		'notion',
	]),
	contactIds: z.array(z.string()).min(1).max(500).optional(),
});
const outputSchema23 = z.looseObject({
	exportJob: z
		.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
			rowCount: z.union([z.number(), z.null()]).nullish(),

			error: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema24 = z.strictObject({
	campaignName: z.string().min(1).max(200),
	listId: z.string().optional(),
	listIds: z.array(z.string()).min(1).max(10).optional(),
	channels: z
		.array(
			z.enum(['email', 'linkedin_connection', 'linkedin_message', 'inmail']),
		)
		.min(1)
		.max(10)
		.optional(),
	campaignStartDate: z.string().optional(),
	timezone: z.string().optional(),
	emailDays: z
		.array(
			z.enum([
				'Monday',
				'Tuesday',
				'Wednesday',
				'Thursday',
				'Friday',
				'Saturday',
				'Sunday',
			]),
		)
		.min(1)
		.max(7)
		.optional(),
	excludeLists: z.array(z.string()).max(10).optional(),
	excludeCompanyLists: z.array(z.string()).max(20).optional(),
	excludeContacted: z
		.enum([
			'none',
			'ever',
			'last_1_month',
			'last_3_months',
			'last_6_months',
			'last_1_year',
		])
		.optional(),
	excludeEngagedContacts: z.boolean().optional(),
	isDynamic: z.boolean().optional(),
	useLinkedinPosts: z.boolean().optional(),
	addUnsubscribeLink: z.literal(true).optional(),
	openRateTrackingEnabledAt: z.union([z.string(), z.null()]).optional(),
	clickTrackingEnabledAt: z.union([z.string(), z.null()]).optional(),
	sendOnlyToValidatedEmailsEnabledAt: z
		.union([z.string(), z.null()])
		.optional(),
	validateEmailsBeforeSendEnabledAt: z.union([z.string(), z.null()]).optional(),
	dailyEmailLimit: z.union([z.int().min(1).max(10000), z.null()]).optional(),
	dailyLinkedinConnectionLimit: z
		.union([z.int().min(1).max(10000), z.null()])
		.optional(),
	dailyLinkedinMessageLimit: z
		.union([z.int().min(1).max(10000), z.null()])
		.optional(),
	delegates: z.array(z.string()).optional(),
	campaignType: z.enum(['ai-generated', 'manual']).optional(),
	templateId: z.union([z.string(), z.null()]).optional(),
	userPrompt: z.union([z.string().max(5000), z.null()]).optional(),
	ctaLink: z.union([z.string().max(2000), z.null()]).optional(),
	writingStyleId: z.union([z.string(), z.null()]).optional(),
	knowledgeHubId: z.string().optional(),
	trackingDomainId: z.union([z.string(), z.null()]).optional(),
});
const outputSchema25 = z.looseObject({
	campaigns: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				status: z.unknown().nullish(),
				isCompleted: z.boolean().nullish(),
				type: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				startDate: z.unknown().nullish(),
				folderId: z.unknown().nullish(),
				createdBy: z.unknown().nullish(),
				leadsStatus: z.unknown().nullish(),
				initializationError: z.unknown().nullish(),
				autoReply: z.boolean().nullish(),
				isDynamic: z.boolean().nullish(),
				channels: z.array(z.string()).nullish(),
				lists: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						}),
					)
					.nullish(),
				recipients: z.number().nullish(),
				messagesSent: z.number().nullish(),
				completedActions: z
					.looseObject({
						emails: z.number().nullish(),
						linkedinMessages: z.number().nullish(),
						linkedinInvites: z.number().nullish(),
						inmails: z.number().nullish(),
						profileVisits: z.number().nullish(),
						postsLiked: z.number().nullish(),
						callsMade: z.number().nullish(),
					})
					.nullish(),
				opened: z
					.looseObject({
						count: z.number().nullish(),
						rate: z.number().nullish(),
					})
					.nullish(),
				clicked: z
					.looseObject({
						count: z.number().nullish(),
						rate: z.number().nullish(),
					})
					.nullish(),
				replied: z
					.looseObject({
						count: z.number().nullish(),
						rate: z.number().nullish(),
					})
					.nullish(),
				positiveReplied: z
					.looseObject({
						count: z.number().nullish(),
						rate: z.number().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema26 = z.looseObject({
	campaign: z
		.looseObject({
			id: z.string().nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			type: z.union([z.string(), z.null()]).nullish(),
			status: z.union([z.string(), z.null()]).nullish(),
			initializationStatus: z.union([z.string(), z.null()]).nullish(),
			initializationError: z.union([z.string(), z.null()]).nullish(),
			listIds: z.array(z.string()).nullish(),
			clickTrackingEnabledAt: z.union([z.string(), z.null()]).nullish(),
			trackingDomainId: z.union([z.string(), z.null()]).nullish(),
			campaignStartDate: z.string().nullish(),
			timezone: z.string().nullish(),
			emailDays: z.array(z.string()).nullish(),
			isDynamic: z.boolean().nullish(),
			excludeLists: z.array(z.string()).nullish(),
			excludeCompanyLists: z.array(z.string()).nullish(),
			excludeContacted: z.string().nullish(),
			excludeEngagedContacts: z.boolean().nullish(),
			addUnsubscribeLink: z.boolean().nullish(),
			openRateTrackingEnabledAt: z.string().nullish(),
			ctaLink: z.string().nullish(),
		})
		.nullish(),
});
const inputSchema27 = z.strictObject({
	campaignName: z.string().min(1).max(200).optional(),
	campaignStartDate: z.string().optional(),
	timezone: z.string().optional(),
	emailDays: z
		.array(
			z.enum([
				'Monday',
				'Tuesday',
				'Wednesday',
				'Thursday',
				'Friday',
				'Saturday',
				'Sunday',
			]),
		)
		.min(1)
		.optional(),
	listIds: z.array(z.string()).min(1).max(10).optional(),
	excludeLists: z.array(z.string()).max(10).optional(),
	excludeCompanyLists: z.array(z.string()).max(20).optional(),
	excludeContacted: z
		.enum([
			'none',
			'ever',
			'last_1_month',
			'last_3_months',
			'last_6_months',
			'last_1_year',
		])
		.optional(),
	excludeEngagedContacts: z.boolean().optional(),
	isDynamic: z.boolean().optional(),
	useLinkedinPosts: z.boolean().optional(),
	addUnsubscribeLink: z.literal(true).optional(),
	openRateTrackingEnabledAt: z.union([z.string(), z.null()]).optional(),
	clickTrackingEnabledAt: z.union([z.string(), z.null()]).optional(),
	sendOnlyToValidatedEmailsEnabledAt: z
		.union([z.string(), z.null()])
		.optional(),
	validateEmailsBeforeSendEnabledAt: z.union([z.string(), z.null()]).optional(),
	dailyEmailLimit: z.union([z.int().min(1).max(10000), z.null()]).optional(),
	dailyLinkedinConnectionLimit: z
		.union([z.int().min(1).max(10000), z.null()])
		.optional(),
	dailyLinkedinMessageLimit: z
		.union([z.int().min(1).max(10000), z.null()])
		.optional(),
	delegates: z.array(z.string()).optional(),
	ctaLink: z.union([z.string().max(2000), z.null()]).optional(),
	trackingDomainId: z.union([z.string(), z.null()]).optional(),
});
const outputSchema28 = z.looseObject({
	steps: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				channel: z.unknown().nullish(),
				type: z.unknown().nullish(),
				sequenceNumber: z.unknown().nullish(),
				daysBetween: z.unknown().nullish(),
				title: z.unknown().nullish(),
				topic: z.unknown().nullish(),
				subject: z.unknown().nullish(),
				body: z.unknown().nullish(),
				cc: z.array(z.string()).nullish(),
				parentStepId: z.unknown().nullish(),
				branchKey: z.unknown().nullish(),
				conditionType: z.unknown().nullish(),
				splitArms: z.unknown().nullish(),
				splitWeightsChangedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema29 = z.strictObject({
	channel: z.enum([
		'email',
		'linkedin_connection',
		'linkedin_message',
		'linkedin_visit',
		'linkedin_like',
		'inmail',
		'dialer',
		'todo',
		'condition',
	]),
	type: z.enum(['manual', 'ai_generated', 'ai_reply']).optional(),
	sequenceNumber: z.int().min(0).max(50),
	daysBetween: z.int().min(0).max(90),
	subject: z.string().max(500).optional(),
	body: z.json().optional(),
	topic: z.string().min(1).max(500).optional(),
	cc: z.array(z.email().max(320)).max(10).optional(),
	parentStepId: z.union([z.string(), z.null()]).optional(),
	branchKey: z
		.union([
			z.union([
				z.literal('yes'),
				z.literal('no'),
				z.literal('a'),
				z.literal('b'),
				z.literal(null),
			]),
			z.null(),
		])
		.optional(),
	conditionType: z
		.enum(['invite_accepted', 'clicked_link', 'ab_split'])
		.optional(),
	splitArms: z
		.array(
			z.strictObject({
				key: z.enum(['a', 'b']),
				label: z.union([z.string().max(40), z.null()]).optional(),
				weight: z.int().min(0).max(100),
			}),
		)
		.optional(),
});
const outputSchema30 = z.looseObject({
	step: z
		.looseObject({
			id: z.string().nullish(),
			channel: z.union([z.string(), z.null()]).nullish(),
			type: z.union([z.string(), z.null()]).nullish(),
			sequenceNumber: z.union([z.number(), z.null()]).nullish(),
			daysBetween: z.union([z.number(), z.null()]).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			topic: z.union([z.string(), z.null()]).nullish(),
			subject: z.union([z.string(), z.null()]).nullish(),
			body: z.union([z.string(), z.null()]).nullish(),
			cc: z.array(z.string()).nullish(),
			parentStepId: z.union([z.string(), z.null()]).nullish(),
			branchKey: z.union([z.string(), z.null()]).nullish(),
			conditionType: z.union([z.string(), z.null()]).nullish(),
			splitArms: z.union([z.array(z.unknown()), z.null()]).nullish(),
			splitWeightsChangedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema31 = z.strictObject({
	subject: z.string().max(500).optional(),
	body: z.string().max(50000).optional(),
	topic: z.string().max(1000).optional(),
	daysBetween: z.int().min(0).max(365).optional(),
	splitArms: z
		.array(
			z.strictObject({
				key: z.enum(['a', 'b']),
				label: z.union([z.string().max(40), z.null()]).optional(),
				weight: z.int().min(0).max(100),
			}),
		)
		.optional(),
});
const outputSchema32 = z.looseObject({
	campaignId: z.string().nullish(),
	ready: z.boolean().nullish(),
	reason: z.union([z.string(), z.null()]).nullish(),
	contacts: z
		.looseObject({
			total: z.number().nullish(),
			withEmail: z.number().nullish(),
			withoutEmail: z.number().nullish(),
			withLinkedin: z.number().nullish(),
		})
		.nullish(),
	dueNow: z
		.looseObject({
			queuedSends: z.number().nullish(),
			steps: z
				.array(
					z.looseObject({
						stepId: z.unknown().nullish(),
						queuedSends: z.number().nullish(),
					}),
				)
				.nullish(),
			leadsToStart: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema33 = z.looseObject({
	knowledgeHubs: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.unknown().nullish(),
				companyName: z.unknown().nullish(),
				status: z.unknown().nullish(),
				isDefault: z.boolean().nullish(),
				createdAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema34 = z.strictObject({
	name: z.string().min(1).max(100).optional(),
	websites: z
		.array(
			z.strictObject({
				url: z.string().min(4).max(2048),
				includeSubPages: z.boolean().optional(),
				isCompetitor: z.boolean().optional(),
			}),
		)
		.min(1)
		.max(20),
	notes: z
		.array(
			z.strictObject({
				text: z.string().min(1).max(60000),
				filename: z.string().min(1).max(255).optional(),
				isCompetitor: z.boolean().optional(),
			}),
		)
		.max(50)
		.optional(),
	isDefault: z.boolean().optional(),
});
const outputSchema35 = z.looseObject({
	knowledgeHub: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			companyName: z.union([z.string(), z.null()]).nullish(),
			status: z.union([z.string(), z.null()]).nullish(),
			isDefault: z.boolean().nullish(),
			websites: z
				.array(
					z.looseObject({
						url: z.unknown().nullish(),
						includeSubPages: z.boolean().nullish(),
						isCompetitor: z.boolean().nullish(),
						parentUrl: z.unknown().nullish(),
						lastCrawledAt: z.unknown().nullish(),
					}),
				)
				.nullish(),
			notes: z
				.array(
					z.looseObject({
						id: z.unknown().nullish(),
						text: z.unknown().nullish(),
						filename: z.unknown().nullish(),
						isCompetitor: z.boolean().nullish(),
						hasAttachment: z.boolean().nullish(),
					}),
				)
				.nullish(),
			createdAt: z.union([z.string(), z.null()]).nullish(),
			updatedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema36 = z.looseObject({
	facts: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				claim: z.unknown().nullish(),
				category: z.unknown().nullish(),
				confidence: z.unknown().nullish(),
				channels: z.array(z.string()).nullish(),
				sourceCount: z.number().nullish(),
				asOf: z.unknown().nullish(),
				isOwn: z.boolean().nullish(),
				createdAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema37 = z.strictObject({
	claim: z.string().min(1).max(1000).optional(),
	category: z
		.enum([
			'overview',
			'products',
			'pricing',
			'icp-use-cases',
			'differentiators',
			'competitors',
			'faq',
			'source-digest',
			'custom',
			'objection',
			'faq-insight',
		])
		.optional(),
});
const outputSchema38 = z.looseObject({
	fact: z
		.looseObject({
			id: z.string().nullish(),
			claim: z.union([z.string(), z.null()]).nullish(),
			category: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema39 = z.strictObject({
	name: z.string().min(1).max(100).optional(),
	websites: z
		.array(
			z.strictObject({
				url: z.string().min(4).max(2048),
				includeSubPages: z.boolean().optional(),
				isCompetitor: z.boolean().optional(),
			}),
		)
		.min(1)
		.max(20)
		.optional(),
	notes: z
		.array(
			z.strictObject({
				text: z.string().min(1).max(60000),
				isCompetitor: z.boolean().optional(),
				filename: z.string().min(1).max(255),
			}),
		)
		.min(1)
		.max(50)
		.optional(),
});
const outputSchema40 = z.looseObject({
	pages: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				title: z.unknown().nullish(),
				content: z.unknown().nullish(),
				category: z.unknown().nullish(),
				origin: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema41 = z.strictObject({
	title: z.string().min(1).max(200),
	content: z.string().min(1).max(60000),
	category: z
		.enum([
			'overview',
			'products',
			'pricing',
			'icp-use-cases',
			'differentiators',
			'competitors',
			'faq',
			'source-digest',
			'custom',
		])
		.optional(),
});
const outputSchema42 = z.looseObject({
	page: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			content: z.union([z.string(), z.null()]).nullish(),
			category: z.union([z.string(), z.null()]).nullish(),
			origin: z.union([z.string(), z.null()]).nullish(),
			createdAt: z.union([z.string(), z.null()]).nullish(),
			updatedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema43 = z.looseObject({
	page: z
		.looseObject({
			id: z.string().nullish(),
			title: z.union([z.string(), z.null()]).nullish(),
			content: z.union([z.string(), z.null()]).nullish(),
			origin: z.union([z.string(), z.null()]).nullish(),
			updatedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema44 = z.strictObject({
	noteId: z.string(),
	fileBase64: z.string().max(10485760),
	filename: z.string().min(1).max(255),
	contentType: z.enum([
		'application/pdf',
		'text/plain',
		'text/csv',
		'application/msword',
		'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		'application/rtf',
	]),
});
const outputSchema45 = z.looseObject({
	attachment: z
		.looseObject({
			noteId: z.string().nullish(),
			filename: z.union([z.string(), z.null()]).nullish(),
			contentType: z.union([z.string(), z.null()]).nullish(),
			byteSize: z.union([z.number(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema46 = z.looseObject({
	attachment: z
		.looseObject({
			noteId: z.string().nullish(),
			filename: z.union([z.string(), z.null()]).nullish(),
			contentType: z.union([z.string(), z.null()]).nullish(),
			byteSize: z.union([z.number(), z.null()]).nullish(),
		})
		.nullish(),
});
const inputSchema47 = z.strictObject({
	filename: z.string().min(1).max(500),
	contentType: z.enum([
		'text/csv',
		'application/vnd.ms-excel',
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	]),
});
const outputSchema48 = z.looseObject({
	upload: z
		.looseObject({
			importId: z.string().nullish(),
			uploadUrl: z.string().nullish(),
			method: z.string().nullish(),
			expiresIn: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema49 = z.looseObject({
	import: z
		.looseObject({
			importId: z.string().nullish(),
			filename: z.union([z.string(), z.null()]).nullish(),
			rowCount: z.number().nullish(),
			headers: z.array(z.string()).nullish(),
			sampleRows: z.array(z.record(z.string(), z.json())).nullish(),
			suggestedMapping: z
				.union([z.record(z.string(), z.unknown()), z.null()])
				.nullish(),
		})
		.nullish(),
});
const inputSchema50 = z.strictObject({
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
	mapping: z.record(z.string(), z.string().nullable()).optional(),
	enrich: z
		.enum(['none', 'email', 'phone', 'phone_and_email', 'demographics'])
		.optional(),
	onDuplicate: z.enum(['merge', 'skip', 'replace']).optional(),
});
const outputSchema51 = z.looseObject({
	import: z
		.looseObject({
			importId: z.string().nullish(),
			listId: z.string().nullish(),
			jobId: z.string().nullish(),
			mapping: z.record(z.string(), z.unknown()).nullish(),
			ignoredHeaders: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema52 = z.looseObject({
	range: z.string().nullish(),
	email: z
		.looseObject({
			trend: z
				.union([
					z.looseObject({
						totals: z.unknown().nullish(),
						series: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
	linkedin: z
		.looseObject({
			trend: z
				.union([
					z.looseObject({
						totals: z.unknown().nullish(),
						series: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			topCampaigns: z.union([z.array(z.unknown()), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema53 = z.looseObject({
	range: z.string().nullish(),
	campaigns: z
		.looseObject({
			trend: z
				.union([
					z.looseObject({
						totals: z.unknown().nullish(),
						series: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
	powerDialer: z
		.looseObject({
			trend: z
				.union([
					z.looseObject({
						totals: z.unknown().nullish(),
						series: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
});
const outputSchema54 = z.looseObject({
	range: z.string().nullish(),
	enrichment: z
		.union([
			z.looseObject({
				emailsEnriched: z
					.looseObject({
						totalSince: z.unknown().nullish(),
						mode: z.unknown().nullish(),
						series: z.unknown().nullish(),
					})
					.nullish(),
				phonesEnriched: z
					.looseObject({
						totalSince: z.unknown().nullish(),
						mode: z.unknown().nullish(),
						series: z.unknown().nullish(),
					})
					.nullish(),
				contactsSaved: z
					.looseObject({
						totalSince: z.unknown().nullish(),
						mode: z.unknown().nullish(),
						series: z.unknown().nullish(),
					})
					.nullish(),
				contactsSearched: z
					.looseObject({
						totalSince: z.unknown().nullish(),
						mode: z.unknown().nullish(),
						series: z.unknown().nullish(),
					})
					.nullish(),
			}),
			z.null(),
		])
		.nullish(),
});
const outputSchema55 = z.looseObject({
	range: z.string().nullish(),
	metrics: z
		.looseObject({
			totalVisits: z.number().nullish(),
			uniqueCompanies: z.number().nullish(),
			uniquePeople: z.number().nullish(),
			highConfidenceVisits: z.number().nullish(),
		})
		.nullish(),
	timeSeries: z
		.array(
			z.looseObject({
				date: z.string().nullish(),
				isoDate: z.string().nullish(),
				companies: z.number().nullish(),
				people: z.number().nullish(),
			}),
		)
		.nullish(),
	topVisitors: z
		.looseObject({
			companies: z
				.array(
					z.looseObject({
						companyName: z.unknown().nullish(),
						companyWebsite: z.unknown().nullish(),
						companyIndustry: z.unknown().nullish(),
						companySize: z.unknown().nullish(),
						companyLinkedin: z.unknown().nullish(),
						personName: z.unknown().nullish(),
						personLinkedin: z.unknown().nullish(),
						department: z.unknown().nullish(),
						location: z.unknown().nullish(),
						count: z.number().nullish(),
						lastVisitDate: z.unknown().nullish(),
						confidenceInterval: z.unknown().nullish(),
						page: z.unknown().nullish(),
					}),
				)
				.nullish(),
			people: z
				.array(
					z.looseObject({
						companyName: z.unknown().nullish(),
						companyWebsite: z.unknown().nullish(),
						companyIndustry: z.unknown().nullish(),
						companySize: z.unknown().nullish(),
						companyLinkedin: z.unknown().nullish(),
						personName: z.unknown().nullish(),
						personLinkedin: z.unknown().nullish(),
						department: z.unknown().nullish(),
						location: z.unknown().nullish(),
						count: z.number().nullish(),
						lastVisitDate: z.unknown().nullish(),
						confidenceInterval: z.unknown().nullish(),
						page: z.unknown().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const outputSchema56 = z.looseObject({
	range: z.string().nullish(),
	agents: z
		.looseObject({
			totals: z
				.looseObject({
					totalAgents: z.number().nullish(),
					activeAgents: z.number().nullish(),
					totalProspects: z.number().nullish(),
					peopleProspects: z.number().nullish(),
					companyProspects: z.number().nullish(),
				})
				.nullish(),
			byType: z
				.array(
					z.looseObject({
						monitorType: z.string().nullish(),
						listType: z.string().nullish(),
						agentCount: z.number().nullish(),
						prospects: z.number().nullish(),
						maxContacts: z.number().nullish(),
					}),
				)
				.nullish(),
			byStatus: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						count: z.number().nullish(),
					}),
				)
				.nullish(),
			prospectsOverTime: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						isoDate: z.string().nullish(),
						people: z.number().nullish(),
						companies: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const outputSchema57 = z.looseObject({
	visitors: z
		.array(
			z.looseObject({
				companyName: z.unknown().nullish(),
				companyWebsite: z.unknown().nullish(),
				companyIndustry: z.unknown().nullish(),
				companySize: z.unknown().nullish(),
				companyLinkedin: z.unknown().nullish(),
				personName: z.unknown().nullish(),
				personLinkedin: z.unknown().nullish(),
				department: z.unknown().nullish(),
				location: z.unknown().nullish(),
				count: z.number().nullish(),
				lastVisitDate: z.unknown().nullish(),
				confidenceInterval: z.unknown().nullish(),
				page: z.unknown().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			total: z.number().nullish(),
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema58 = z.looseObject({
	tracking: z
		.looseObject({
			domains: z.array(z.string()).nullish(),
			trackedPages: z.array(z.string()).nullish(),
			script: z.union([z.string(), z.null()]).nullish(),
			credits: z
				.looseObject({
					limit: z.unknown().nullish(),
					used: z.number().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const inputSchema59 = z.strictObject({
	domains: z.array(z.string().min(3).max(255)).min(0).max(50).optional(),
	trackedPages: z.array(z.string().min(1).max(2048)).max(200).optional(),
	monthlyCreditLimit: z
		.union([z.int().min(0).max(10000000), z.null()])
		.optional(),
});
const outputSchema60 = z.looseObject({
	publicIdentifier: z.string().nullish(),
	status: z.string().nullish(),
	connectedAccountIds: z.array(z.string()).nullish(),
	sentInvitations: z
		.array(
			z.looseObject({
				accountId: z.unknown().nullish(),
				invitationId: z.unknown().nullish(),
				invitedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	receivedInvitations: z
		.array(
			z.looseObject({
				accountId: z.unknown().nullish(),
				invitationId: z.unknown().nullish(),
				invitedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema61 = z.looseObject({
	invitations: z
		.array(
			z.looseObject({
				invitationId: z.string().nullish(),
				accountId: z.string().nullish(),
				type: z.string().nullish(),
				name: z.unknown().nullish(),
				headline: z.unknown().nullish(),
				publicIdentifier: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				invitedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema62 = z.looseObject({
	invitation: z
		.looseObject({
			invitationId: z.union([z.string(), z.null()]).nullish(),
			accountId: z.string().nullish(),
			publicIdentifier: z.union([z.string(), z.null()]).nullish(),
			linkedinUrl: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema63 = z.looseObject({
	connections: z
		.array(
			z.looseObject({
				accountId: z.string().nullish(),
				firstName: z.unknown().nullish(),
				lastName: z.unknown().nullish(),
				headline: z.unknown().nullish(),
				publicIdentifier: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema64 = z.looseObject({
	chats: z
		.array(
			z.looseObject({
				chatId: z.string().nullish(),
				accountId: z.string().nullish(),
				campaignId: z.unknown().nullish(),
				participants: z
					.array(
						z.looseObject({
							name: z.unknown().nullish(),
							linkedinUrl: z.unknown().nullish(),
						}),
					)
					.nullish(),
				lastMessage: z.unknown().nullish(),
				unreadCount: z.number().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema65 = z.looseObject({
	chatId: z.string().nullish(),
	messages: z
		.array(
			z.looseObject({
				text: z.unknown().nullish(),
				sentAt: z.unknown().nullish(),
				direction: z.string().nullish(),
				sender: z
					.looseObject({
						name: z.unknown().nullish(),
						linkedinUrl: z.unknown().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const outputSchema66 = z.looseObject({
	data: z
		.array(
			z.union([
				z.looseObject({
					conversationId: z.string().nullish(),
					channel: z.string().nullish(),
					mailbox: z.unknown().nullish(),
					subject: z.unknown().nullish(),
					participants: z.array(z.unknown()).nullish(),
					messageCount: z.number().nullish(),
					unreadCount: z.number().nullish(),
					labels: z.array(z.unknown()).nullish(),
					lastMessage: z.unknown().nullish(),
				}),
				z.looseObject({
					conversationId: z.string().nullish(),
					channel: z.string().nullish(),
					accountId: z.string().nullish(),
					campaignId: z.unknown().nullish(),
					participants: z.array(z.unknown()).nullish(),
					lastMessage: z.unknown().nullish(),
					unreadCount: z.number().nullish(),
				}),
			]),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const inputSchema67 = z.strictObject({
	channel: z.enum(['email']),
	conversationIds: z.array(z.string().min(1).max(2048)).min(1).max(50),
	isRead: z.boolean().optional(),
	isFavorite: z.boolean().optional(),
	isArchived: z.boolean().optional(),
	isSpam: z.boolean().optional(),
	isDeleted: z.boolean().optional(),
});
const outputSchema68 = z.looseObject({
	channel: z.string().nullish(),
	results: z
		.array(
			z.looseObject({
				conversationId: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema69 = z.looseObject({
	channel: z.string().nullish(),
	counts: z
		.looseObject({
			inbox: z.number().nullish(),
			sent: z.number().nullish(),
			unread: z.number().nullish(),
			favorite: z.number().nullish(),
			archived: z.number().nullish(),
			spam: z.number().nullish(),
			trash: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema70 = z.union([
	z.looseObject({
		conversationId: z.string().nullish(),
		channel: z.string().nullish(),
		mailbox: z.string().nullish(),
		subject: z.union([z.string(), z.null()]).nullish(),
		participants: z.array(z.string()).nullish(),
		labels: z.array(z.string()).nullish(),
		messages: z
			.array(
				z.looseObject({
					messageId: z.unknown().nullish(),
					direction: z.string().nullish(),
					from: z.unknown().nullish(),
					to: z.array(z.unknown()).nullish(),
					cc: z.array(z.unknown()).nullish(),
					bcc: z.array(z.unknown()).nullish(),
					subject: z.unknown().nullish(),
					body: z.unknown().nullish(),
					sentAt: z.unknown().nullish(),
					isRead: z.boolean().nullish(),
					labels: z.array(z.unknown()).nullish(),
					attachments: z.array(z.unknown()).nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		conversationId: z.string().nullish(),
		channel: z.string().nullish(),
		messages: z
			.array(
				z.looseObject({
					text: z.unknown().nullish(),
					sentAt: z.unknown().nullish(),
					direction: z.string().nullish(),
					sender: z
						.looseObject({
							name: z.unknown().nullish(),
							linkedinUrl: z.unknown().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
]);
const inputSchema71 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	isRead: z.boolean().optional(),
	isFavorite: z.boolean().optional(),
	isArchived: z.boolean().optional(),
	isSpam: z.boolean().optional(),
	isDeleted: z.boolean().optional(),
	label: z
		.union([
			z.union([
				z.literal('interested'),
				z.literal('not_interested'),
				z.literal(null),
			]),
			z.null(),
		])
		.optional(),
});
const outputSchema72 = z.looseObject({
	conversationId: z.string().nullish(),
	channel: z.string().nullish(),
	isRead: z.boolean().nullish(),
	isFavorite: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	isSpam: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
	label: z.union([z.string(), z.null()]).nullish(),
});
const inputSchema73 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	content: z.string().max(100000),
	cc: z.array(z.email().max(320)).max(50).optional(),
	bcc: z.array(z.email().max(320)).max(50).optional(),
	inReplyToMessageId: z.string().min(1).max(1000).optional(),
});
const outputSchema74 = z.looseObject({
	message: z
		.looseObject({
			channel: z.string().nullish(),
			conversationId: z.union([z.string(), z.null()]).nullish(),
			messageId: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
});
const inputSchema75 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	content: z.string().max(100000),
	from: z.email().max(320).optional(),
	to: z.array(z.email().max(320)).min(1).max(50).optional(),
	cc: z.array(z.email().max(320)).max(50).optional(),
	bcc: z.array(z.email().max(320)).max(50).optional(),
	subject: z.string().max(998).optional(),
	scheduledDateTime: z.iso.datetime({ offset: true }).optional(),
	accountId: z.string().min(1).max(100).optional(),
	linkedinUrl: z.string().max(500).optional(),
	inMail: z.boolean().optional(),
});
const outputSchema76 = z.looseObject({
	channel: z.string().nullish(),
	accounts: z
		.array(
			z.union([
				z.looseObject({
					id: z.string().nullish(),
					emailAddress: z.string().nullish(),
					name: z.unknown().nullish(),
					provider: z.string().nullish(),
					isActive: z.boolean().nullish(),
					isConnected: z.boolean().nullish(),
					dailyCapacity: z.number().nullish(),
					availableCapacity: z.number().nullish(),
					needsReauthAt: z.unknown().nullish(),
					needsReauthReason: z.unknown().nullish(),
					warmup: z.unknown().nullish(),
				}),
				z.looseObject({
					id: z.string().nullish(),
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
					publicIdentifier: z.unknown().nullish(),
					type: z.string().nullish(),
					isActive: z.boolean().nullish(),
					isConnected: z.boolean().nullish(),
				}),
			]),
		)
		.nullish(),
});
const outputSchema77 = z.looseObject({
	channel: z.string().nullish(),
	account: z
		.union([
			z.looseObject({
				id: z.string().nullish(),
				emailAddress: z.string().nullish(),
				name: z.unknown().nullish(),
				provider: z.string().nullish(),
				isActive: z.boolean().nullish(),
				isConnected: z.boolean().nullish(),
				dailyCapacity: z.number().nullish(),
				availableCapacity: z.number().nullish(),
				needsReauthAt: z.unknown().nullish(),
				needsReauthReason: z.unknown().nullish(),
				warmup: z.unknown().nullish(),
				signature: z.string().nullish(),
			}),
			z.looseObject({
				id: z.string().nullish(),
				name: z.unknown().nullish(),
				email: z.unknown().nullish(),
				publicIdentifier: z.unknown().nullish(),
				type: z.string().nullish(),
				isActive: z.boolean().nullish(),
				isConnected: z.boolean().nullish(),
				status: z.unknown().nullish(),
				dailyLimits: z
					.looseObject({
						invitations: z.unknown().nullish(),
						messages: z.unknown().nullish(),
					})
					.nullish(),
				dailyRemaining: z
					.looseObject({
						invitations: z.unknown().nullish(),
						messages: z.unknown().nullish(),
					})
					.nullish(),
				weeklyLimits: z
					.looseObject({
						invitations: z.unknown().nullish(),
						messages: z.unknown().nullish(),
					})
					.nullish(),
				weeklyRemaining: z
					.looseObject({
						invitations: z.unknown().nullish(),
						messages: z.unknown().nullish(),
					})
					.nullish(),
				signature: z.string().nullish(),
			}),
		])
		.nullish(),
});
const inputSchema78 = z.union([
	z.strictObject({
		name: z.string().max(200).optional(),
		dailyCapacity: z.int().min(1).max(15).optional(),
		signature: z.string().max(10000).optional(),
	}),
	z.strictObject({
		dailyLimits: z
			.strictObject({
				invitations: z.int().min(0).max(10000),
				messages: z.int().min(0).max(10000),
			})
			.optional(),
		weeklyLimits: z
			.strictObject({
				invitations: z.int().min(0).max(10000),
				messages: z.int().min(0).max(10000),
			})
			.optional(),
		signature: z.string().max(2000).optional(),
	}),
]);
const inputSchema79 = z.strictObject({
	emailAddress: z.email().max(320),
	name: z.string().max(200).optional(),
	smtpHost: z.string(),
	smtpPort: z.number().optional(),
	smtpSecure: z.boolean().optional(),
	imapHost: z.string(),
	imapPort: z.number().optional(),
	imapSecure: z.boolean().optional(),
	authUser: z.string().max(320).optional(),
	password: z.string().min(1).max(1024),
});
const outputSchema80 = z.looseObject({
	channel: z.string().nullish(),
	account: z
		.looseObject({
			id: z.string().nullish(),
			emailAddress: z.string().nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			provider: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isConnected: z.boolean().nullish(),
			dailyCapacity: z.number().nullish(),
			availableCapacity: z.number().nullish(),
			needsReauthAt: z.union([z.string(), z.null()]).nullish(),
			needsReauthReason: z.union([z.string(), z.null()]).nullish(),
			warmup: z
				.union([
					z.looseObject({
						status: z.unknown().nullish(),
						startedAt: z.unknown().nullish(),
						daysActive: z.unknown().nullish(),
						last7Days: z.unknown().nullish(),
						dnsGrade: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
});
const inputSchema81 = z.strictObject({
	mailboxes: z
		.array(
			z.strictObject({
				emailAddress: z.email().max(320),
				name: z.string().max(200).optional(),
				smtpHost: z.string(),
				smtpPort: z.number().optional(),
				smtpSecure: z.boolean().optional(),
				imapHost: z.string(),
				imapPort: z.number().optional(),
				imapSecure: z.boolean().optional(),
				authUser: z.string().max(320).optional(),
				password: z.string().min(1).max(1024),
			}),
		)
		.min(1)
		.max(250),
});
const outputSchema82 = z.looseObject({
	totalRows: z.number().nullish(),
	connectingRows: z.number().nullish(),
	skipped: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema83 = z.looseObject({
	channel: z.string().nullish(),
	account: z
		.looseObject({
			id: z.string().nullish(),
			emailAddress: z.string().nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
			provider: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isConnected: z.boolean().nullish(),
			dailyCapacity: z.number().nullish(),
			availableCapacity: z.number().nullish(),
			needsReauthAt: z.union([z.string(), z.null()]).nullish(),
			needsReauthReason: z.union([z.string(), z.null()]).nullish(),
			warmup: z
				.union([
					z.looseObject({
						status: z.unknown().nullish(),
						startedAt: z.unknown().nullish(),
						daysActive: z.unknown().nullish(),
						last7Days: z.unknown().nullish(),
						dnsGrade: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			signature: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema84 = z.looseObject({
	members: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				email: z.unknown().nullish(),
				name: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema85 = z.looseObject({
	writingStyles: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				isDefault: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema86 = z.looseObject({
	integrations: z
		.looseObject({
			crm: z.union([z.string(), z.null()]).nullish(),
			connected: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outputSchema87 = z.looseObject({
	job: z
		.looseObject({
			jobId: z.string().nullish(),
			type: z.union([z.string(), z.null()]).nullish(),
			status: z.string().nullish(),
			rowCount: z.union([z.number(), z.null()]).nullish(),

			error: z.union([z.string(), z.null()]).nullish(),
			listIds: z.array(z.string()).nullish(),
			progress: z
				.looseObject({
					totalContacts: z.number().nullish(),
					processedContacts: z.number().nullish(),
					enrichedContacts: z.number().nullish(),
					notFoundContacts: z.number().nullish(),
					alreadyEnrichedContacts: z.number().nullish(),
					failedContacts: z.number().nullish(),
					creditsCharged: z.number().nullish(),
				})
				.nullish(),
			pausedReason: z.string().nullish(),
			providers: z.string().nullish(),
			foundByTier: z
				.looseObject({
					email: z
						.looseObject({
							fuse: z.number().nullish(),
							waterfall: z.number().nullish(),
						})
						.nullish(),
					phone: z
						.looseObject({
							fuse: z.number().nullish(),
							waterfall: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			people: z
				.array(
					z.looseObject({
						index: z.number().nullish(),
						status: z.string().nullish(),
						contactId: z.unknown().nullish(),
						emails: z.array(z.unknown()).nullish(),
						phones: z.array(z.unknown()).nullish(),
						primaryEmail: z.unknown().nullish(),
						primaryPhone: z.unknown().nullish(),
						found: z
							.looseObject({
								email: z.unknown().nullish(),
								phone: z.unknown().nullish(),
							})
							.nullish(),
						creditsCharged: z.number().nullish(),
						error: z.unknown().nullish(),
						duplicateOf: z.unknown().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const inputSchema88 = z.strictObject({
	since: z.iso.datetime({ offset: true }),
	to: z.iso.datetime({ offset: true }).optional(),
	timezone: z.string().max(64).optional(),
	memberIds: z.array(z.string()).max(200).optional(),
});
const outputSchema89 = z.looseObject({
	since: z.string().nullish(),
	to: z.union([z.string(), z.null()]).nullish(),
	memberIds: z.array(z.string()).nullish(),
	usage: z
		.union([
			z.looseObject({
				used: z.number().nullish(),
				available: z.number().nullish(),
				total: z.number().nullish(),
				periodStartDate: z.string().nullish(),
				periodEndDate: z.string().nullish(),
				oneTimeCreditsHoldback: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	spendByDateByProduct: z
		.union([
			z.array(
				z.looseObject({
					date: z.unknown().nullish(),
					isoDate: z.unknown().nullish(),
					products: z.unknown().nullish(),
				}),
			),
			z.null(),
		])
		.nullish(),
});
const outputSchema90 = z.looseObject({
	user: z
		.looseObject({
			id: z.string().nullish(),
			email: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema91 = z.looseObject({
	plan: z
		.looseObject({
			name: z.string().nullish(),
			apis: z
				.array(
					z.looseObject({
						api: z.string().nullish(),
						credits: z.number().nullish(),
						perMinute: z.number().nullish(),
						perDay: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const inputSchema92 = z.strictObject({
	filters: z
		.strictObject({
			industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_levels: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_role: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_size: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_inferred_revenue: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.levels': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.role': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'languages.name': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'education.degrees': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_name: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_website: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			linkedin_url: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.company.name': z
				.union([
					z.string().min(1).max(500),
					z
						.array(
							z.union([
								z.string().min(1).max(500),
								z.strictObject({
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
									status: z.enum(['include']),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			full_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			first_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			last_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			work_email: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			personal_emails: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			mobile_phone: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			job_title: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_company_location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'education.school.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.title.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.company.website': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_start_date: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			skills: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'certifications.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			keywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			excludedKeywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			is_open_to_work: z.literal(true).optional(),
			is_unemployed: z.literal(true).optional(),
			rangeInputs: z
				.strictObject({
					job_company_employee_count: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					inferred_years_experience: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					job_company_total_funding_raised: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
				})
				.optional(),
			company_filters: z
				.strictObject({
					status: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum(['active', 'acquired', 'closed']),
							}),
						)
						.optional(),
					tags: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'venture-backed-startup',
									'is-school',
									'is-government',
									'raised-from-top-vc',
								]),
							}),
						)
						.optional(),
					acceleratorsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					stage: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'no_funding_yet',
									'pre_seed',
									'seed',
									'series_a',
									'series_b',
									'series_c',
									'series_d',
									'series_e',
									'series_f',
									'series_g',
									'series_h',
									'series_i',
									'series_j',
									'private_equity',
									'venture_other',
									'public',
									'acquired',
									'closed',
									'unknown',
								]),
							}),
						)
						.optional(),
					investors: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					technologies: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					industriesV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					linkedinIndustries: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					crunchbaseCategories: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					naicsCodes: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					officeLocationsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					fortuneRankings: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								value: z.enum(['fortune-500', 'forbes-global-2000']),
								status: z.enum(['include']),
							}),
						)
						.optional(),
					keywords: z.array(z.string()).optional(),
					crunchbaseCategoryGroups: z.array(z.string()).optional(),
					linkedinSlugs: z.array(z.string()).optional(),
					lastFundingUSD: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					foundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
					lastFundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
});
const outputSchema93 = z.looseObject({
	status: z.string().nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	unresolvedCriteria: z.array(z.string()).nullish(),
	closestCompanyMatches: z
		.array(
			z.looseObject({
				requestedName: z.string().nullish(),
				name: z.string().nullish(),
				domain: z.string().nullish(),
			}),
		)
		.nullish(),
	ignoredFilterKeys: z.array(z.string()).nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema94 = z.strictObject({
	filters: z
		.strictObject({
			nameLike: z.array(z.string().max(500)).optional(),
			domains: z.array(z.string()).optional(),
			keywords: z.array(z.string()).optional(),
			status: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			tags: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			industriesV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinIndustries: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategories: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategoryGroups: z.array(z.string()).optional(),
			naicsCodes: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCountryCode: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersStateName: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCity: z.array(z.string().min(1).max(200)).max(25).optional(),
			employeeCountV2: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			revenueUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			totalFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			lastFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			stage: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			technologies: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			investors: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			foundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			lastFundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			acceleratorsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			fortuneRankings: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			officeLocationsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinSlugs: z.array(z.string()).optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
});
const outputSchema95 = z.looseObject({
	status: z.string().nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	unresolvedCriteria: z.array(z.string()).nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema96 = z.strictObject({
	name: z.string().min(1).max(255).optional(),
	domain: z.string().min(1).max(253).optional(),
	linkedinUrl: z.string().min(1).max(2048).optional(),
});
const outputSchema97 = z.looseObject({
	status: z.string().nullish(),
	company: z
		.union([
			z.looseObject({
				name: z.string().nullish(),
				domain: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				logoUrl: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema98 = z.strictObject({
	company: z.strictObject({
		name: z.string().min(1).max(255).optional(),
		domain: z.string().min(1).max(253).optional(),
		linkedinUrl: z.string().min(1).max(2048).optional(),
	}),
	filters: z
		.strictObject({
			industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_levels: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_role: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_size: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_inferred_revenue: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.levels': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.role': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'languages.name': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'education.degrees': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			linkedin_url: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			full_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			first_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			last_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			work_email: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			personal_emails: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			mobile_phone: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			job_title: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_company_location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'education.school.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.title.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_start_date: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			skills: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'certifications.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			keywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			excludedKeywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			is_open_to_work: z.literal(true).optional(),
			is_unemployed: z.literal(true).optional(),
			rangeInputs: z
				.strictObject({
					job_company_employee_count: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					inferred_years_experience: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					job_company_total_funding_raised: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
				})
				.optional(),
			company_filters: z
				.strictObject({
					status: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum(['active', 'acquired', 'closed']),
							}),
						)
						.optional(),
					tags: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'venture-backed-startup',
									'is-school',
									'is-government',
									'raised-from-top-vc',
								]),
							}),
						)
						.optional(),
					acceleratorsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					stage: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'no_funding_yet',
									'pre_seed',
									'seed',
									'series_a',
									'series_b',
									'series_c',
									'series_d',
									'series_e',
									'series_f',
									'series_g',
									'series_h',
									'series_i',
									'series_j',
									'private_equity',
									'venture_other',
									'public',
									'acquired',
									'closed',
									'unknown',
								]),
							}),
						)
						.optional(),
					investors: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					technologies: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					industriesV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					linkedinIndustries: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					crunchbaseCategories: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					naicsCodes: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					officeLocationsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					fortuneRankings: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								value: z.enum(['fortune-500', 'forbes-global-2000']),
								status: z.enum(['include']),
							}),
						)
						.optional(),
					keywords: z.array(z.string()).optional(),
					crunchbaseCategoryGroups: z.array(z.string()).optional(),
					linkedinSlugs: z.array(z.string()).optional(),
					lastFundingUSD: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					foundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
					lastFundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		})
		.optional(),
	size: z.int().min(1).max(25).optional(),
	scrollToken: z.string().optional(),
});
const outputSchema99 = z.looseObject({
	status: z.string().nullish(),
	company: z
		.union([
			z.looseObject({
				name: z.string().nullish(),
				domain: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				logoUrl: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	people: z
		.array(
			z.looseObject({
				linkedinMemberId: z.string().nullish(),
				linkedin_url: z.string().nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				profile_picture_url: z.string().nullish(),
				job_title: z.string().nullish(),
				job_title_levels: z.array(z.string()).nullish(),
				job_title_role: z.string().nullish(),
				job_title_sub_role: z.string().nullish(),
				job_company_name: z.string().nullish(),
				job_company_website: z.string().nullish(),
				job_company_linkedin_url: z.string().nullish(),
				job_company_industry: z.string().nullish(),
				job_company_employee_count: z.number().nullish(),
				job_end_date: z.string().nullish(),
				industry: z.string().nullish(),
				location_name: z.string().nullish(),
				summary: z.string().nullish(),
				experience: z
					.array(
						z.looseObject({
							company: z.unknown().nullish(),
							title: z.unknown().nullish(),
							start_date: z.unknown().nullish(),
							end_date: z.unknown().nullish(),
							summary: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	scrollToken: z.union([z.string(), z.null()]).nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema100 = z.strictObject({
	linkedinUrl: z.string().min(1).max(2048).optional(),
	name: z.string().min(1).max(255).optional(),
	companyName: z.string().min(1).max(255).optional(),
	companyDomain: z.string().min(1).max(253).optional(),
});
const outputSchema101 = z.looseObject({
	status: z.string().nullish(),
	email: z
		.union([
			z.looseObject({
				value: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	linkedinUrl: z.union([z.string(), z.null()]).nullish(),
	creditsCharged: z.number().nullish(),
});
const outputSchema102 = z.looseObject({
	status: z.string().nullish(),
	phone: z
		.union([z.looseObject({ value: z.string().nullish() }), z.null()])
		.nullish(),
	linkedinUrl: z.union([z.string(), z.null()]).nullish(),
	creditsCharged: z.number().nullish(),
});
const outputSchema103 = z.looseObject({
	status: z.string().nullish(),
	person: z
		.union([
			z.looseObject({
				linkedinMemberId: z.string().nullish(),
				linkedin_url: z.string().nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				profile_picture_url: z.string().nullish(),
				job_title: z.string().nullish(),
				job_title_levels: z.array(z.unknown()).nullish(),
				job_title_role: z.string().nullish(),
				job_title_sub_role: z.string().nullish(),
				job_company_name: z.string().nullish(),
				job_company_website: z.string().nullish(),
				job_company_linkedin_url: z.string().nullish(),
				job_company_industry: z.string().nullish(),
				job_company_employee_count: z.number().nullish(),
				job_end_date: z.string().nullish(),
				industry: z.string().nullish(),
				location_name: z.string().nullish(),
				summary: z.string().nullish(),
				experience: z.array(z.unknown()).nullish(),
			}),
			z.null(),
		])
		.nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema104 = z.strictObject({
	people: z
		.array(
			z.strictObject({
				linkedinUrl: z.string().min(1).max(2048).optional(),
				name: z.string().min(1).max(255).optional(),
				companyName: z.string().min(1).max(255).optional(),
				companyDomain: z.string().min(1).max(253).optional(),
			}),
		)
		.min(1)
		.max(100),
	find: z.array(z.enum(['email', 'phone'])).min(1),
});
const outputSchema105 = z.looseObject({
	jobId: z.string().nullish(),
	status: z.string().nullish(),
	total: z.number().nullish(),
	processed: z.number().nullish(),
	found: z.number().nullish(),
	creditsCharged: z.number().nullish(),
	rows: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				status: z.string().nullish(),
				email: z.unknown().nullish(),
				phone: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				creditsCharged: z.number().nullish(),
			}),
		)
		.nullish(),
	stoppedReason: z.union([z.string(), z.null()]).nullish(),
});
const outputSchema106 = z.looseObject({
	jobId: z.string().nullish(),
	status: z.string().nullish(),
	total: z.number().nullish(),
	processed: z.number().nullish(),
	creditsCharged: z.number().nullish(),
	rows: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				email: z.string().nullish(),
				status: z.string().nullish(),
				creditsCharged: z.number().nullish(),
			}),
		)
		.nullish(),
	stoppedReason: z.union([z.string(), z.null()]).nullish(),
});
const inputSchema107 = z.enum([
	'industry',
	'job_title_levels',
	'job_title_role',
	'job_company_size',
	'job_company_inferred_revenue',
	'job_company_industry',
	'job_company_location_country',
	'job_company_location_region',
	'experience.title.levels',
	'experience.title.role',
	'languages.name',
	'location_country',
	'location_region',
	'education.degrees',
	'job_company_name',
	'job_company_website',
	'linkedin_url',
	'experience.company.name',
	'full_name',
	'first_name',
	'last_name',
	'work_email',
	'personal_emails',
	'mobile_phone',
	'job_title',
	'job_company_location_name',
	'location_name',
	'education.school.name',
	'experience.title.name',
	'experience.company.website',
	'job_start_date',
	'skills',
	'certifications.name',
]);
const outputSchema108 = z.looseObject({
	filterOptions: z
		.looseObject({
			fields: z
				.record(
					z.string(),
					z.looseObject({
						valueShape: z.string().nullish(),
						autocomplete: z.string().nullish(),
						values: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
			jobTitleRoleToSubRole: z
				.record(z.string(), z.array(z.string()))
				.nullish(),
		})
		.nullish(),
});
const outputSchema109 = z.looseObject({
	field: z.string().nullish(),
	suggestions: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				domain: z.string().nullish(),
				liOrgId: z.string().nullish(),
				countries: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const inputSchema110 = z.strictObject({
	filters: z
		.strictObject({
			industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_levels: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_role: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_size: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_inferred_revenue: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.levels': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.role': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'languages.name': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'education.degrees': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_name: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_website: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			linkedin_url: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.company.name': z
				.union([
					z.string().min(1).max(500),
					z
						.array(
							z.union([
								z.string().min(1).max(500),
								z.strictObject({
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
									status: z.enum(['include']),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			full_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			first_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			last_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			work_email: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			personal_emails: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			mobile_phone: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			job_title: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_company_location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'education.school.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.title.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.company.website': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_start_date: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			skills: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'certifications.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			keywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			excludedKeywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			is_open_to_work: z.literal(true).optional(),
			is_unemployed: z.literal(true).optional(),
			rangeInputs: z
				.strictObject({
					job_company_employee_count: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					inferred_years_experience: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					job_company_total_funding_raised: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
				})
				.optional(),
			company_filters: z
				.strictObject({
					status: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum(['active', 'acquired', 'closed']),
							}),
						)
						.optional(),
					tags: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'venture-backed-startup',
									'is-school',
									'is-government',
									'raised-from-top-vc',
								]),
							}),
						)
						.optional(),
					acceleratorsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					stage: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'no_funding_yet',
									'pre_seed',
									'seed',
									'series_a',
									'series_b',
									'series_c',
									'series_d',
									'series_e',
									'series_f',
									'series_g',
									'series_h',
									'series_i',
									'series_j',
									'private_equity',
									'venture_other',
									'public',
									'acquired',
									'closed',
									'unknown',
								]),
							}),
						)
						.optional(),
					investors: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					technologies: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					industriesV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					linkedinIndustries: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					crunchbaseCategories: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					naicsCodes: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					officeLocationsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					fortuneRankings: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								value: z.enum(['fortune-500', 'forbes-global-2000']),
								status: z.enum(['include']),
							}),
						)
						.optional(),
					keywords: z.array(z.string()).optional(),
					crunchbaseCategoryGroups: z.array(z.string()).optional(),
					linkedinSlugs: z.array(z.string()).optional(),
					lastFundingUSD: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					foundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
					lastFundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
	size: z.int().min(1).max(100).optional(),
	scrollToken: z.string().optional(),
	linkedinUrl: z.string().optional(),
});
const outputSchema111 = z.looseObject({
	profiles: z
		.array(
			z.looseObject({
				linkedinMemberId: z.string().nullish(),
				linkedin_url: z.string().nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				profile_picture_url: z.string().nullish(),
				job_title: z.string().nullish(),
				job_title_levels: z.array(z.string()).nullish(),
				job_title_role: z.string().nullish(),
				job_title_sub_role: z.string().nullish(),
				industry: z.string().nullish(),
				job_company_name: z.string().nullish(),
				job_company_website: z.string().nullish(),
				job_company_linkedin_url: z.string().nullish(),
				job_company_industry: z.string().nullish(),
				job_company_employee_count: z.number().nullish(),
				job_end_date: z.string().nullish(),
				is_open_to_work: z.boolean().nullish(),
				location_name: z.string().nullish(),
				summary: z.string().nullish(),
				experience: z
					.array(
						z.looseObject({
							company: z.unknown().nullish(),
							title: z.unknown().nullish(),
							start_date: z.unknown().nullish(),
							end_date: z.unknown().nullish(),
							summary: z.unknown().nullish(),
						}),
					)
					.nullish(),
				savedProfile: z.boolean().nullish(),
				savedBy: z.unknown().nullish(),
				linkedinConnectedAccountIds: z.array(z.string()).nullish(),
				linkedinInvitationSentAccountIds: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	scrollToken: z.union([z.string(), z.null()]).nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	ignoredFilterKeys: z.array(z.string()).nullish(),
	unresolvedCriteria: z.array(z.string()).nullish(),
	closestCompanyMatches: z
		.array(
			z.looseObject({
				requestedName: z.string().nullish(),
				name: z.string().nullish(),
				domain: z.string().nullish(),
			}),
		)
		.nullish(),
	unappliedCompanyNames: z
		.array(
			z.looseObject({
				field: z.string().nullish(),
				unappliedCount: z.number().nullish(),
				pendingLookupCount: z.number().nullish(),
				totalCount: z.number().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema112 = z.strictObject({
	filters: z
		.strictObject({
			industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_levels: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_title_role: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_size: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_inferred_revenue: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_industry: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.levels': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.title.role': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'languages.name': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_country: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			location_region: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'education.degrees': z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_name: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			job_company_website: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			linkedin_url: z
				.union([
					z.string().max(500),
					z
						.array(
							z.union([
								z.string().max(500),
								z.strictObject({
									status: z.enum(['include', 'exclude']),
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			'experience.company.name': z
				.union([
					z.string().min(1).max(500),
					z
						.array(
							z.union([
								z.string().min(1).max(500),
								z.strictObject({
									value: z.string().max(500),
									label: z.string().max(500).optional(),
									liOrgId: z.string().min(1).max(32).optional(),
									domain: z.string().min(1).max(500).optional(),
									status: z.enum(['include']),
								}),
							]),
						)
						.max(1000),
				])
				.optional(),
			full_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			first_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			last_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			work_email: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			personal_emails: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			mobile_phone: z
				.union([
					z.string().min(1).max(254),
					z.array(z.string().min(1).max(254)).max(10),
				])
				.optional(),
			job_title: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_company_location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			location_name: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'education.school.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.title.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'experience.company.website': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			job_start_date: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			skills: z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			'certifications.name': z
				.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
				.optional(),
			keywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			excludedKeywords: z.array(z.string().min(1).max(200)).max(50).optional(),
			is_open_to_work: z.literal(true).optional(),
			is_unemployed: z.literal(true).optional(),
			rangeInputs: z
				.strictObject({
					job_company_employee_count: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					inferred_years_experience: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					job_company_total_funding_raised: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
				})
				.optional(),
			company_filters: z
				.strictObject({
					status: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum(['active', 'acquired', 'closed']),
							}),
						)
						.optional(),
					tags: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'venture-backed-startup',
									'is-school',
									'is-government',
									'raised-from-top-vc',
								]),
							}),
						)
						.optional(),
					acceleratorsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					stage: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
								value: z.enum([
									'no_funding_yet',
									'pre_seed',
									'seed',
									'series_a',
									'series_b',
									'series_c',
									'series_d',
									'series_e',
									'series_f',
									'series_g',
									'series_h',
									'series_i',
									'series_j',
									'private_equity',
									'venture_other',
									'public',
									'acquired',
									'closed',
									'unknown',
								]),
							}),
						)
						.optional(),
					investors: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					technologies: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					industriesV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					linkedinIndustries: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					crunchbaseCategories: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					naicsCodes: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					officeLocationsV2: z
						.array(
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
						)
						.optional(),
					fortuneRankings: z
						.array(
							z.strictObject({
								label: z.string().min(1).max(500),
								value: z.enum(['fortune-500', 'forbes-global-2000']),
								status: z.enum(['include']),
							}),
						)
						.optional(),
					keywords: z.array(z.string()).optional(),
					crunchbaseCategoryGroups: z.array(z.string()).optional(),
					linkedinSlugs: z.array(z.string()).optional(),
					lastFundingUSD: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					foundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
					lastFundedOn: z
						.strictObject({
							start: z.string().optional(),
							end: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
	limit: z.int().min(1).max(10000),
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
	enrich: z.enum(['none', 'email', 'phone', 'phone_and_email']).optional(),
	campaignId: z.string().optional(),
	campaignName: z.string().min(1).max(255).optional(),
});
const outputSchema113 = z.looseObject({
	listIds: z.array(z.string()).nullish(),
	enrich: z.string().nullish(),
	totalContacts: z.number().nullish(),
	estimatedMinutes: z.number().nullish(),
	jobId: z.string().nullish(),
	status: z.string().nullish(),
	campaign: z
		.looseObject({ id: z.string().nullish(), attached: z.boolean().nullish() })
		.nullish(),
});
const inputSchema114 = z.strictObject({
	people: z
		.array(
			z.strictObject({
				linkedinUrl: z.string().max(500).optional(),
				fullName: z.string().min(1).max(200).optional(),
				firstName: z.string().min(1).max(100).optional(),
				lastName: z.string().min(1).max(100).optional(),
				title: z.string().min(1).max(200).optional(),
				companyName: z.string().min(1).max(200).optional(),
				companyDomain: z.string().min(1).max(253).optional(),
				email: z.email().max(254).optional(),
			}),
		)
		.min(1)
		.max(1000),
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
	saveUnmatchedAsCustom: z.boolean().optional(),
});
const outputSchema115 = z.looseObject({
	list: z
		.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	saved: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				contactId: z.string().nullish(),
				fullName: z.string().nullish(),
				title: z.unknown().nullish(),
				company: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				kind: z.string().nullish(),
			}),
		)
		.nullish(),
	notFound: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				query: z.string().nullish(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
	creditsCharged: z.number().nullish(),
});
const outputSchema116 = z.looseObject({
	campaign: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			name: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema117 = z.looseObject({
	variables: z
		.array(
			z.looseObject({
				token: z.string().nullish(),
				name: z.unknown().nullish(),
				type: z.unknown().nullish(),
				listId: z.unknown().nullish(),
				listName: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema118 = z.looseObject({
	stats: z
		.looseObject({
			totalSent: z.number().nullish(),
			totalOpened: z.number().nullish(),
			totalClicked: z.number().nullish(),
			totalReplied: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema119 = z.looseObject({
	leads: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				contactId: z.unknown().nullish(),
				name: z.unknown().nullish(),
				email: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				companyName: z.unknown().nullish(),
				companyUrl: z.unknown().nullish(),
				status: z.unknown().nullish(),
				outcome: z.unknown().nullish(),
				sentSteps: z.number().nullish(),
				totalSteps: z.number().nullish(),
				openCount: z.number().nullish(),
				clickCount: z.number().nullish(),
				hasOpened: z.boolean().nullish(),
				hasClicked: z.boolean().nullish(),
				hasReplied: z.boolean().nullish(),
				hasConnected: z.boolean().nullish(),
				repliedInOtherCampaignAt: z.unknown().nullish(),
				repliedInOtherCampaignId: z.unknown().nullish(),
				firstMessageReceivedAt: z.unknown().nullish(),
				firstSentBy: z
					.looseObject({
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
						channel: z.unknown().nullish(),
					})
					.nullish(),
				arms: z
					.array(
						z.looseObject({
							splitStepId: z.unknown().nullish(),
							branchKey: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema120 = z.looseObject({
	lead: z.looseObject({ id: z.string().nullish() }).nullish(),
	nextSend: z
		.union([
			z.looseObject({
				id: z.unknown().nullish(),
				status: z.unknown().nullish(),
				channel: z.unknown().nullish(),
				scheduledAt: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
});
const outputSchema121 = z.looseObject({
	campaign: z
		.looseObject({
			id: z.string().nullish(),
			listIds: z.array(z.string()).nullish(),
		})
		.nullish(),
	alreadyPresent: z.boolean().nullish(),
	enrollmentStarted: z.boolean().nullish(),
});
const outputSchema122 = z.looseObject({
	addedCount: z.number().nullish(),
	activationStarted: z.boolean().nullish(),
	creditsCharged: z.number().nullish(),
	contacts: z
		.array(
			z.looseObject({
				contactId: z.string().nullish(),
				outcome: z.string().nullish(),
				leadId: z.unknown().nullish(),
				name: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema123 = z.looseObject({
	splits: z
		.array(
			z.looseObject({
				splitStepId: z.string().nullish(),
				arms: z
					.array(
						z.looseObject({
							key: z.unknown().nullish(),
							label: z.unknown().nullish(),
							weight: z.unknown().nullish(),
						}),
					)
					.nullish(),
				weightsChangedAt: z.unknown().nullish(),
				waiting: z.number().nullish(),
				allTime: z
					.looseObject({
						entered: z.number().nullish(),
						replied: z.number().nullish(),
						isSmallSample: z.boolean().nullish(),
						arms: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				sinceChange: z.unknown().nullish(),
				replySeries: z
					.array(
						z.looseObject({
							date: z.unknown().nullish(),
							isoDate: z.unknown().nullish(),
							a: z.unknown().nullish(),
							b: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const outputSchema124 = z.looseObject({
	stepId: z.string().nullish(),
	preview: z
		.looseObject({
			subject: z.union([z.string(), z.null()]).nullish(),
			body: z.union([z.string(), z.null()]).nullish(),
			channel: z.union([z.string(), z.null()]).nullish(),
			type: z.union([z.string(), z.null()]).nullish(),
			contact: z
				.looseObject({
					id: z.unknown().nullish(),
					name: z.unknown().nullish(),
					email: z.unknown().nullish(),
					jobTitle: z.unknown().nullish(),
					companyName: z.unknown().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outputSchema125 = z.looseObject({
	sends: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				campaignId: z.unknown().nullish(),
				status: z.unknown().nullish(),
				channel: z.unknown().nullish(),
				type: z.unknown().nullish(),
				stepId: z.unknown().nullish(),
				subject: z.unknown().nullish(),
				body: z.unknown().nullish(),
				scheduledAt: z.unknown().nullish(),
				sentAt: z.unknown().nullish(),
				outcome: z.unknown().nullish(),
				fromEmail: z.unknown().nullish(),
				fromLinkedInAccount: z.unknown().nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
				contact: z
					.looseObject({
						id: z.unknown().nullish(),
						name: z.unknown().nullish(),
						email: z.unknown().nullish(),
						linkedinUrl: z.unknown().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema126 = z.looseObject({
	send: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			replacedSendId: z.string().nullish(),
			status: z.string().nullish(),
			subject: z.string().nullish(),
			scheduledAt: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema127 = z.looseObject({
	templates: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				type: z.string().nullish(),
				timezone: z.unknown().nullish(),
				emailDays: z.array(z.string()).nullish(),
				emailStartHour: z.unknown().nullish(),
				emailEndHour: z.unknown().nullish(),
				listIds: z.array(z.string()).nullish(),
				generalTopic: z.unknown().nullish(),
				createdAt: z.unknown().nullish(),
				steps: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							sequenceNumber: z.unknown().nullish(),
							channel: z.unknown().nullish(),
							daysBetween: z.unknown().nullish(),
							topic: z.unknown().nullish(),
							subject: z.unknown().nullish(),
							body: z.unknown().nullish(),
							parentStepId: z.unknown().nullish(),
							branchKey: z.unknown().nullish(),
							conditionType: z.unknown().nullish(),
							splitArms: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			page: z.number().nullish(),
			pageSize: z.number().nullish(),
			total: z.number().nullish(),
			totalPages: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema128 = z.looseObject({
	trackingDomains: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				hostname: z.string().nullish(),
				status: z.string().nullish(),
				dnsTarget: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				verifiedAt: z.unknown().nullish(),
				lastCheckedAt: z.unknown().nullish(),
				lastError: z.unknown().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema129 = z.looseObject({
	trackingDomain: z
		.looseObject({
			id: z.string().nullish(),
			hostname: z.string().nullish(),
			status: z.string().nullish(),
			dnsTarget: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			verifiedAt: z.union([z.string(), z.null()]).nullish(),
			lastCheckedAt: z.union([z.string(), z.null()]).nullish(),
			lastError: z.union([z.string(), z.null()]).nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema130 = z.looseObject({
	signalTypes: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				title: z.string().nullish(),
				category: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema131 = z.looseObject({
	agents: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.unknown().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				entityType: z.string().nullish(),
				listId: z.unknown().nullish(),
				sourceListIds: z.array(z.string()).nullish(),
				contactsFound: z.number().nullish(),
				maxContacts: z.unknown().nullish(),
				expirationDate: z.unknown().nullish(),
				folderId: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageNum: z.number().nullish(),
			totalPages: z.number().nullish(),
			totalRecords: z.number().nullish(),
		})
		.nullish(),
});
const inputSchema132 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string().min(1),
	entityType: z.enum(['person', 'company']),
	prompt: z.string().min(1).max(2000),
	searchPeriod: z.enum(['1h', '6h', '1d', '7d']).optional(),
	numResults: z.int().min(1).max(100).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
});
const outputSchema133 = z.looseObject({
	agent: z
		.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			started: z.boolean().nullish(),
		})
		.nullish(),
});
const inputSchema134 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string().min(1),
	industries: z.array(z.string()).min(1).max(1),
	authorCompany: z.array(z.string()).optional(),
	authorTitle: z.array(z.string()).optional(),
	currentCompany: z.array(z.string()).optional(),
	pastCompany: z.array(z.string()).optional(),
	currentTitle: z.array(z.string()).optional(),
	pastTitle: z.array(z.string()).optional(),
	leadCompanyHeadcount: z.array(z.string()).optional(),
	leadCompanyCountries: z.array(z.string()).optional(),
	reactors: z.boolean().optional(),
	detailedReactorData: z.boolean().optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
});
const inputSchema135 = z.strictObject({
	start: z.boolean().optional(),
	keywords: z.array(z.string()).min(1),
	listName: z.string(),
	companyHeadcount: z.array(z.string()).optional(),
	companyCountries: z.array(z.string()).optional(),
	industries: z.array(z.string()).max(1).optional(),
	authorCompany: z.array(z.string()).optional(),
	authorTitle: z.array(z.string()).optional(),
	authorLocation: z.array(z.string()).max(1).optional(),
	actorType: z
		.array(z.enum(['person', 'company']))
		.max(2)
		.optional(),
	reactors: z.boolean().optional(),
	detailedReactorData: z.boolean().optional(),
	postIntent: z.array(z.string()).max(1).optional(),
	postCategory: z.array(z.string()).optional(),
	currentCompany: z.array(z.string()).optional(),
	pastCompany: z.array(z.string()).optional(),
	currentTitle: z.array(z.string()).optional(),
	pastTitle: z.array(z.string()).optional(),
	leadCompanyHeadcount: z.array(z.string()).optional(),
	leadCompanyCountries: z.array(z.string()).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
});
const inputSchema136 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	regions: z.array(z.string()).optional(),
	industries: z.array(z.string()).optional(),
	currentCompany: z.array(z.string()).optional(),
	pastCompany: z.array(z.string()).optional(),
	currentTitle: z.array(z.string()).optional(),
	pastTitle: z.array(z.string()).optional(),
	companyHeadcount: z.array(z.string()).optional(),
	companyCountries: z.array(z.string()).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
});
const inputSchema137 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	regions: z.array(z.string()).min(1).max(1),
	titles: z.array(z.string()).optional(),
	descriptions: z.array(z.string()).max(1).optional(),
	companyHeadcount: z.array(z.string()).optional(),
	companyCountries: z.array(z.string()).optional(),
	industries: z.array(z.string()).optional(),
	exactKeywordMatch: z.boolean().optional(),
	exactIndustryMatch: z.boolean().optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema138 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	regions: z.array(z.string()).min(1).max(1),
	industries: z.array(z.string()).optional(),
	companyHeadcount: z.array(z.string()).optional(),
	companyCountries: z.array(z.string()).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema139 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	companyDepartment: z.array(z.string()).min(1).max(1),
	industries: z.array(z.string()).min(1).max(1),
	regions: z.array(z.string()).min(1).max(1),
	companyHeadcount: z.array(z.string()).min(1).max(1),
	annualRevenue: z
		.strictObject({
			min: z.number(),
			max: z.number(),
			subFilter: z.enum(['USD']).optional(),
		})
		.optional(),
	numOfFollowers: z.array(z.string()).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema140 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	industries: z.array(z.string()).min(1).max(1),
	regions: z.array(z.string()).min(1).max(1),
	companyHeadcount: z.array(z.string()).min(1).max(1),
	companyHeadcountGrowth: z
		.strictObject({ min: z.number(), max: z.number() })
		.optional(),
	annualRevenue: z
		.strictObject({
			min: z.number(),
			max: z.number(),
			subFilter: z.enum(['USD']).optional(),
		})
		.optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema141 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	companyHeadcountGrowth: z.strictObject({
		min: z.number().min(0),
		max: z.number().min(0),
	}),
	industries: z.array(z.string()).min(1).max(1),
	regions: z.array(z.string()).min(1).max(1),
	companyHeadcount: z.array(z.string()).min(1).max(1),
	companyCountries: z.array(z.string()).optional(),
	annualRevenue: z
		.strictObject({
			min: z.number(),
			max: z.number(),
			subFilter: z.enum(['USD']).optional(),
		})
		.optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema142 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	regions: z.array(z.string()).min(1).max(1),
	timeframe: z.array(z.string()).min(1).max(1),
	industries: z.array(z.string()).min(1).max(1),
	baselineHeadcount: z.array(z.number()).min(1).max(1),
	companyHeadcountGrowthFromBaseline: z.array(z.number()).min(1).max(1),
	annualRevenue: z
		.strictObject({
			min: z.number(),
			max: z.number(),
			subFilter: z.enum(['USD']).optional(),
		})
		.optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema143 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	departmentHeadcount: z.strictObject({
		min: z.number(),
		max: z.number(),
		department: z.string(),
	}),
	industries: z.array(z.string()).min(1).max(1),
	regions: z.array(z.string()).min(1).max(1),
	companyHeadcount: z.array(z.string()).max(1).optional(),
	annualRevenue: z
		.strictObject({
			min: z.number(),
			max: z.number(),
			subFilter: z.enum(['USD']).optional(),
		})
		.optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema144 = z.strictObject({
	start: z.boolean().optional(),
	listName: z.string(),
	fundingRoundTypes: z.array(z.string()),
	companyHeadcount: z.array(z.string()).optional(),
	industries: z.array(z.string()).optional(),
	companyCountries: z.array(z.string()).optional(),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	notificationCount: z.int().optional(),
});
const inputSchema145 = z.strictObject({
	start: z.boolean().optional(),
	listId: z.string().min(1).optional(),
	listIds: z.array(z.string().min(1)).min(1).optional(),
	listName: z.string().min(1),
	eventType: z.enum([
		'linkedin-person-profile-updates',
		'linkedin-person-post-updates',
		'linkedin-person-post-engagement',
		'linkedin-person-open-to-work',
		'linkedin-person-hiring',
	]),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	frequency: z.int().min(1).max(90).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
	signalFilters: z
		.strictObject({
			toSeniority: z
				.array(
					z.enum([
						'Internship',
						'Entry level',
						'Associate',
						'Mid-Senior level',
						'Director',
						'Executive',
					]),
				)
				.min(1)
				.optional(),
			titleKeywords: z.array(z.string().min(1)).min(1).optional(),
			keywords: z.array(z.string().min(1)).min(1).optional(),
			reactionTypes: z
				.array(
					z.enum([
						'LIKE',
						'LOVE',
						'INSIGHTFUL',
						'CELEBRATE',
						'SUPPORT',
						'FUNNY',
					]),
				)
				.min(1)
				.optional(),
		})
		.optional(),
});
const inputSchema146 = z.strictObject({
	start: z.boolean().optional(),
	listId: z.string().min(1).optional(),
	listIds: z.array(z.string().min(1)).min(1).optional(),
	listName: z.string().min(1),
	eventType: z.enum([
		'company-watch-linkedin-job-postings',
		'company-watch-linkedin-posts',
		'company-watch-press-mentions',
		'company-watch-funding-milestones',
		'company-watch-new-hires',
		'company-watch-status-changes',
		'company-watch-new-technologies',
		'company-watch-acquisitions',
		'company-watch-layoffs',
	]),
	expirationDate: z.union([z.string(), z.null()]).optional(),
	keywords: z.array(z.string()).min(1).optional(),
	jobPostingLocationTypes: z
		.array(z.enum(['remote', 'on_site', 'hybrid']))
		.min(1)
		.optional(),
	signalFilters: z
		.strictObject({
			titleKeywords: z.array(z.string().min(1)).min(1).optional(),
			minNewHires: z.int().min(1).optional(),
			toStatuses: z
				.array(z.enum(['acquired', 'ipo', 'closed', 'subsidiary', 'operating']))
				.min(1)
				.optional(),
			technologies: z.array(z.string().min(1)).min(1).optional(),
			minPriceUsd: z.number().min(0).optional(),
			minPeopleAffected: z.int().min(1).optional(),
			minPercentAffected: z.number().max(100).optional(),
		})
		.optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
	frequency: z.int().min(1).max(90).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
});
const inputSchema147 = z.strictObject({
	start: z.boolean().optional(),
	listId: z.string().min(1).optional(),
	listIds: z.array(z.string().min(1)).min(1).optional(),
	listName: z.string().min(1),
	frequency: z.union([z.literal(30), z.literal(7), z.literal(1)]).optional(),
	maxContacts: z.int().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
});
const inputSchema148 = z.strictObject({
	start: z.boolean().optional(),
	profileUrl: z.string().optional(),
	profileUrls: z.array(z.string()).min(1).max(50).optional(),
	fieldsToScrape: z.array(z.enum(['likes', 'comments'])).min(1),
	maxPosts: z.int().min(1).max(100).optional(),
	includeReposts: z.boolean().optional(),
	postedLimit: z.enum(['24h', 'week', 'month', '3months', 'year']).optional(),
	listName: z.string(),
	enableRecurring: z.boolean().optional(),
	recurringExpiresAt: z.string().optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
});
const inputSchema149 = z.strictObject({
	start: z.boolean().optional(),
	postUrl: z.string().optional(),
	postUrls: z.array(z.string()).min(1).max(50).optional(),
	fieldsToScrape: z.array(z.enum(['likes', 'comments'])).min(1),
	listName: z.string(),
	enableRecurring: z.boolean().optional(),
	enrichPhone: z.boolean().optional(),
	enrichEmail: z.boolean().optional(),
	maxCreditSpend: z.int().min(1000).max(200000).optional(),
});
const outputSchema150 = z.looseObject({
	agent: z
		.looseObject({
			id: z.string().nullish(),
			type: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
			isReconstructed: z.boolean().nullish(),
			lossyFields: z.array(z.string()).nullish(),
			sourceLists: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.unknown().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const outputSchema151 = z.looseObject({
	providers: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				label: z.string().nullish(),
				category: z.string().nullish(),
				description: z.unknown().nullish(),
				iconUrl: z.unknown().nullish(),
				docsUrl: z.string().nullish(),
				keyMode: z.string().nullish(),
				hasUserKey: z.boolean().nullish(),
				allowedInRuns: z.boolean().nullish(),
				source: z.string().nullish(),
				enrichment: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema152 = z.looseObject({
	runs: z
		.array(
			z.looseObject({
				runId: z.unknown().nullish(),
				prompt: z.unknown().nullish(),
				status: z.unknown().nullish(),
				turnCount: z.number().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema153 = z.looseObject({
	run: z
		.looseObject({
			runId: z.union([z.string(), z.null()]).nullish(),
			prompt: z.union([z.string(), z.null()]).nullish(),
			status: z.union([z.string(), z.null()]).nullish(),
			turnCount: z.number().nullish(),
			createdAt: z.union([z.string(), z.null()]).nullish(),
			updatedAt: z.union([z.string(), z.null()]).nullish(),
			effort: z.union([z.string(), z.null()]).nullish(),
			spend: z
				.looseObject({
					reservedCredits: z.number().nullish(),
					settledCredits: z.number().nullish(),
					capCredits: z.number().nullish(),
				})
				.nullish(),
			resultListId: z.union([z.string(), z.null()]).nullish(),
			reportMarkdown: z.union([z.string(), z.null()]).nullish(),
			errorCode: z.union([z.string(), z.null()]).nullish(),
			cancelRequestedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema154 = z.looseObject({
	runId: z.string().nullish(),
	events: z
		.array(
			z.looseObject({
				seq: z.number().nullish(),
				type: z.string().nullish(),
				payload: z.record(z.string(), z.json()).nullish(),
				ts: z.string().nullish(),
			}),
		)
		.nullish(),
	nextSinceSeq: z.union([z.number(), z.null()]).nullish(),
	status: z.string().nullish(),
});
const inputSchema155 = z.enum([
	'nameLike',
	'domains',
	'keywords',
	'status',
	'tags',
	'industriesV2',
	'linkedinIndustries',
	'crunchbaseCategories',
	'crunchbaseCategoryGroups',
	'naicsCodes',
	'headquartersCountryCode',
	'headquartersStateName',
	'headquartersCity',
	'employeeCountV2',
	'revenueUSD',
	'totalFundingUSD',
	'lastFundingUSD',
	'stage',
	'technologies',
	'investors',
	'foundedOn',
	'lastFundedOn',
	'acceleratorsV2',
	'fortuneRankings',
	'officeLocationsV2',
	'linkedinSlugs',
]);
const outputSchema156 = z.looseObject({
	filterOptions: z
		.looseObject({
			fields: z
				.record(
					z.string(),
					z.looseObject({
						valueShape: z.string().nullish(),
						values: z.array(z.unknown()).nullish(),
						autocomplete: z.string().nullish(),
					}),
				)
				.nullish(),
			fiberIndustries: z.array(z.string()).nullish(),
			fundingStages: z.array(z.string()).nullish(),
			statuses: z.array(z.string()).nullish(),
			fortuneRankings: z.array(z.string()).nullish(),
			technologies: z.array(z.string()).nullish(),
			crunchbaseIndustries: z.array(z.string()).nullish(),
			crunchbaseCategoryGroups: z.array(z.string()).nullish(),
			linkedinIndustries: z.array(z.string()).nullish(),
			companyTags: z.array(z.string()).nullish(),
			naicsCodes: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
			countries: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						apiCode: z.string().nullish(),
						isoCodeAlpha2: z.string().nullish(),
						flag: z.string().nullish(),
					}),
				)
				.nullish(),
			accelerators: z
				.array(
					z.looseObject({
						acceleratorSlug: z.string().nullish(),
						acceleratorName: z.string().nullish(),
						numCompanies: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const outputSchema157 = z.looseObject({
	field: z.string().nullish(),
	suggestions: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				domain: z.string().nullish(),
				country: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema158 = z.strictObject({
	filters: z
		.strictObject({
			nameLike: z.array(z.string().max(500)).optional(),
			domains: z.array(z.string()).optional(),
			keywords: z.array(z.string()).optional(),
			status: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			tags: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			industriesV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinIndustries: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategories: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategoryGroups: z.array(z.string()).optional(),
			naicsCodes: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCountryCode: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersStateName: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCity: z.array(z.string().min(1).max(200)).max(25).optional(),
			employeeCountV2: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			revenueUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			totalFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			lastFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			stage: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			technologies: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			investors: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			foundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			lastFundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			acceleratorsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			fortuneRankings: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			officeLocationsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinSlugs: z.array(z.string()).optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
	size: z.int().min(1).max(100).optional(),
	cursor: z.union([z.string(), z.null()]).optional(),
});
const outputSchema159 = z.looseObject({
	companies: z
		.array(
			z.looseObject({
				isSaved: z.boolean().nullish(),
				preferred_name: z.string().nullish(),
				names: z.array(z.string()).nullish(),
				domains: z.array(z.string()).nullish(),
				linkedin_primary_slug: z.unknown().nullish(),
				standard_industries: z.array(z.string()).nullish(),
				naics_codes: z.array(z.string()).nullish(),
				tags: z.array(z.string()).nullish(),
				status_consensus: z.unknown().nullish(),
				funding_stage: z.unknown().nullish(),
				employee_count_consensus: z.unknown().nullish(),
				location_consensus: z.unknown().nullish(),
			}),
		)
		.nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	nextCursor: z.union([z.string(), z.null()]).nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	unresolvedCriteria: z.array(z.string()).nullish(),
});
const inputSchema160 = z.strictObject({
	filters: z
		.strictObject({
			nameLike: z.array(z.string().max(500)).optional(),
			domains: z.array(z.string()).optional(),
			keywords: z.array(z.string()).optional(),
			status: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			tags: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			industriesV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinIndustries: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategories: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			crunchbaseCategoryGroups: z.array(z.string()).optional(),
			naicsCodes: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCountryCode: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersStateName: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			headquartersCity: z.array(z.string().min(1).max(200)).max(25).optional(),
			employeeCountV2: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			revenueUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			totalFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			lastFundingUSD: z
				.strictObject({
					min: z.number().optional(),
					max: z.number().optional(),
				})
				.optional(),
			stage: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			technologies: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			investors: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			foundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			lastFundedOn: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
			acceleratorsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			fortuneRankings: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			officeLocationsV2: z
				.array(
					z.union([
						z.strictObject({
							value: z.string().min(1).max(500),
							label: z.string().min(1).max(500),
							status: z.enum(['include', 'exclude']),
						}),
						z.string().min(1).max(500),
					]),
				)
				.optional(),
			linkedinSlugs: z.array(z.string()).optional(),
		})
		.optional(),
	savedSearchId: z.string().optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	query: z.string().min(1).max(2000).optional(),
	limit: z.int().min(1).max(10000),
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
});
const inputSchema161 = z.strictObject({
	companies: z
		.array(
			z.strictObject({
				preferred_name: z.string().optional(),
				names: z.union([z.array(z.string()), z.null()]).optional(),
				domains: z.union([z.array(z.string()), z.null()]).optional(),
				websites: z.union([z.array(z.string()), z.null()]).optional(),
				short_description: z.union([z.string(), z.null()]).optional(),
				long_description: z.union([z.string(), z.null()]).optional(),
				standard_industries: z
					.union([z.array(z.string()), z.null()])
					.optional(),
				employee_count_consensus: z
					.union([
						z.number(),
						z.strictObject({
							gte: z.union([z.number(), z.null()]).optional(),
							lte: z.union([z.number(), z.null()]).optional(),
						}),
					])
					.optional(),
				revenue_estimate: z
					.union([
						z.strictObject({
							sources: z.array(z.string()).optional(),
							fiscal_year: z.number().optional(),
							value_usd: z
								.strictObject({
									gte: z.union([z.number(), z.null()]).optional(),
									lte: z.union([z.number(), z.null()]).optional(),
								})
								.optional(),
						}),
						z.null(),
					])
					.optional(),
				total_funding_consensus: z.union([z.number(), z.null()]).optional(),
				latest_funding_consensus: z.union([z.number(), z.null()]).optional(),
				funding_stage: z.union([z.string(), z.null()]).optional(),
				founded_on_consensus: z.union([z.string(), z.null()]).optional(),
				location_consensus: z.union([z.strictObject({}), z.null()]).optional(),
				linkedin_primary_slug: z.union([z.string(), z.null()]).optional(),
				logo_url: z.union([z.string(), z.null()]).optional(),
				tags: z.union([z.array(z.string()), z.null()]).optional(),
				naics_codes: z.union([z.array(z.string()), z.null()]).optional(),
				status_consensus: z.union([z.string(), z.null()]).optional(),
				twitter_handles: z.union([z.array(z.string()), z.null()]).optional(),
				facebook_urls: z.union([z.array(z.string()), z.null()]).optional(),
				instagram_handles: z.union([z.array(z.string()), z.null()]).optional(),
				youtube_urls: z.union([z.array(z.string()), z.null()]).optional(),
				github_usernames: z.union([z.array(z.string()), z.null()]).optional(),
				linkedin_id: z.union([z.string(), z.number()]).optional(),
				linkedin_slugs: z.union([z.array(z.string()), z.null()]).optional(),
			}),
		)
		.min(1)
		.max(100),
	listId: z.string().optional(),
	listName: z.string().min(1).max(255).optional(),
});
const outputSchema162 = z.looseObject({
	listId: z.string().nullish(),
	companyIds: z.array(z.string()).nullish(),
	notFound: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema163 = z.looseObject({
	savedSearches: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				filters: z.unknown().nullish(),
				ignoredFilterKeys: z.array(z.string()).nullish(),
				searchType: z.string().nullish(),
				createdAt: z.unknown().nullish(),
				updatedAt: z.unknown().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema164 = z.strictObject({
	title: z.string().min(1).max(255),
	type: z.enum(['people', 'company']).optional(),
	filters: z
		.union([
			z.strictObject({
				nameLike: z.array(z.string().max(500)).optional(),
				domains: z.array(z.string()).optional(),
				keywords: z.array(z.string()).optional(),
				status: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				tags: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				industriesV2: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				linkedinIndustries: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				crunchbaseCategories: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				crunchbaseCategoryGroups: z.array(z.string()).optional(),
				naicsCodes: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				headquartersCountryCode: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				headquartersStateName: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				headquartersCity: z
					.array(z.string().min(1).max(200))
					.max(25)
					.optional(),
				employeeCountV2: z
					.strictObject({
						min: z.number().optional(),
						max: z.number().optional(),
					})
					.optional(),
				revenueUSD: z
					.strictObject({
						min: z.number().optional(),
						max: z.number().optional(),
					})
					.optional(),
				totalFundingUSD: z
					.strictObject({
						min: z.number().optional(),
						max: z.number().optional(),
					})
					.optional(),
				lastFundingUSD: z
					.strictObject({
						min: z.number().optional(),
						max: z.number().optional(),
					})
					.optional(),
				stage: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				technologies: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				investors: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				foundedOn: z
					.strictObject({
						start: z.string().optional(),
						end: z.string().optional(),
					})
					.optional(),
				lastFundedOn: z
					.strictObject({
						start: z.string().optional(),
						end: z.string().optional(),
					})
					.optional(),
				acceleratorsV2: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				fortuneRankings: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				officeLocationsV2: z
					.array(
						z.union([
							z.strictObject({
								value: z.string().min(1).max(500),
								label: z.string().min(1).max(500),
								status: z.enum(['include', 'exclude']),
							}),
							z.string().min(1).max(500),
						]),
					)
					.optional(),
				linkedinSlugs: z.array(z.string()).optional(),
			}),
			z.strictObject({
				industry: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_title_levels: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_title_role: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_size: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_inferred_revenue: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_industry: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_location_country: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_location_region: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				'experience.title.levels': z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				'experience.title.role': z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				'languages.name': z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				location_country: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				location_region: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				'education.degrees': z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_name: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				job_company_website: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				linkedin_url: z
					.union([
						z.string().max(500),
						z
							.array(
								z.union([
									z.string().max(500),
									z.strictObject({
										status: z.enum(['include', 'exclude']),
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				'experience.company.name': z
					.union([
						z.string().min(1).max(500),
						z
							.array(
								z.union([
									z.string().min(1).max(500),
									z.strictObject({
										value: z.string().max(500),
										label: z.string().max(500).optional(),
										liOrgId: z.string().min(1).max(32).optional(),
										domain: z.string().min(1).max(500).optional(),
										status: z.enum(['include']),
									}),
								]),
							)
							.max(1000),
					])
					.optional(),
				full_name: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				first_name: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				last_name: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				work_email: z
					.union([
						z.string().min(1).max(254),
						z.array(z.string().min(1).max(254)).max(10),
					])
					.optional(),
				personal_emails: z
					.union([
						z.string().min(1).max(254),
						z.array(z.string().min(1).max(254)).max(10),
					])
					.optional(),
				mobile_phone: z
					.union([
						z.string().min(1).max(254),
						z.array(z.string().min(1).max(254)).max(10),
					])
					.optional(),
				job_title: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				job_company_location_name: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				location_name: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				'education.school.name': z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				'experience.title.name': z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				'experience.company.website': z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				job_start_date: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				skills: z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				'certifications.name': z
					.union([z.string(), z.number(), z.boolean(), z.array(z.string())])
					.optional(),
				keywords: z.array(z.string().min(1).max(200)).max(50).optional(),
				excludedKeywords: z
					.array(z.string().min(1).max(200))
					.max(50)
					.optional(),
				is_open_to_work: z.literal(true).optional(),
				is_unemployed: z.literal(true).optional(),
				rangeInputs: z
					.strictObject({
						job_company_employee_count: z
							.strictObject({
								min: z.number().optional(),
								max: z.number().optional(),
							})
							.optional(),
						inferred_years_experience: z
							.strictObject({
								min: z.number().optional(),
								max: z.number().optional(),
							})
							.optional(),
						job_company_total_funding_raised: z
							.strictObject({
								min: z.number().optional(),
								max: z.number().optional(),
							})
							.optional(),
					})
					.optional(),
				company_filters: z
					.strictObject({
						status: z
							.array(
								z.strictObject({
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
									value: z.enum(['active', 'acquired', 'closed']),
								}),
							)
							.optional(),
						tags: z
							.array(
								z.strictObject({
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
									value: z.enum([
										'venture-backed-startup',
										'is-school',
										'is-government',
										'raised-from-top-vc',
									]),
								}),
							)
							.optional(),
						acceleratorsV2: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						stage: z
							.array(
								z.strictObject({
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
									value: z.enum([
										'no_funding_yet',
										'pre_seed',
										'seed',
										'series_a',
										'series_b',
										'series_c',
										'series_d',
										'series_e',
										'series_f',
										'series_g',
										'series_h',
										'series_i',
										'series_j',
										'private_equity',
										'venture_other',
										'public',
										'acquired',
										'closed',
										'unknown',
									]),
								}),
							)
							.optional(),
						investors: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						technologies: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						industriesV2: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						linkedinIndustries: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						crunchbaseCategories: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						naicsCodes: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						officeLocationsV2: z
							.array(
								z.strictObject({
									value: z.string().min(1).max(500),
									label: z.string().min(1).max(500),
									status: z.enum(['include', 'exclude']),
								}),
							)
							.optional(),
						fortuneRankings: z
							.array(
								z.strictObject({
									label: z.string().min(1).max(500),
									value: z.enum(['fortune-500', 'forbes-global-2000']),
									status: z.enum(['include']),
								}),
							)
							.optional(),
						keywords: z.array(z.string()).optional(),
						crunchbaseCategoryGroups: z.array(z.string()).optional(),
						linkedinSlugs: z.array(z.string()).optional(),
						lastFundingUSD: z
							.strictObject({
								min: z.number().optional(),
								max: z.number().optional(),
							})
							.optional(),
						foundedOn: z
							.strictObject({
								start: z.string().optional(),
								end: z.string().optional(),
							})
							.optional(),
						lastFundedOn: z
							.strictObject({
								start: z.string().optional(),
								end: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		])
		.optional(),
});
const outputSchema165 = z.looseObject({
	savedSearch: z
		.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			filters: z.union([z.record(z.string(), z.json()), z.null()]).nullish(),
			ignoredFilterKeys: z.array(z.string()).nullish(),
			searchType: z.string().nullish(),
			createdAt: z.union([z.string(), z.null()]).nullish(),
			updatedAt: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema166 = z.looseObject({
	profiles: z
		.array(
			z.looseObject({
				linkedinMemberId: z.string().nullish(),
				linkedin_url: z.string().nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				profile_picture_url: z.string().nullish(),
				job_title: z.string().nullish(),
				job_title_levels: z.array(z.string()).nullish(),
				job_title_role: z.string().nullish(),
				job_title_sub_role: z.string().nullish(),
				industry: z.string().nullish(),
				job_company_name: z.string().nullish(),
				job_company_website: z.string().nullish(),
				job_company_linkedin_url: z.string().nullish(),
				job_company_industry: z.string().nullish(),
				job_company_employee_count: z.number().nullish(),
				job_end_date: z.string().nullish(),
				is_open_to_work: z.boolean().nullish(),
				location_name: z.string().nullish(),
				summary: z.string().nullish(),
				experience: z
					.array(
						z.looseObject({
							company: z.unknown().nullish(),
							title: z.unknown().nullish(),
							start_date: z.unknown().nullish(),
							end_date: z.unknown().nullish(),
							summary: z.unknown().nullish(),
						}),
					)
					.nullish(),
				savedProfile: z.boolean().nullish(),
				savedBy: z.unknown().nullish(),
				linkedinConnectedAccountIds: z.array(z.string()).nullish(),
				linkedinInvitationSentAccountIds: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	scrollToken: z.union([z.string(), z.null()]).nullish(),
	total: z.union([z.number(), z.null()]).nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	ignoredFilterKeys: z.array(z.string()).nullish(),
	unappliedCompanyNames: z
		.array(
			z.looseObject({
				field: z.string().nullish(),
				unappliedCount: z.number().nullish(),
				pendingLookupCount: z.number().nullish(),
				totalCount: z.number().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema167 = z.looseObject({
	folders: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema168 = z.looseObject({
	folder: z
		.looseObject({
			id: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema169 = z.looseObject({
	exclusions: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				listId: z.string().nullish(),
				listName: z.string().nullish(),
				listEntityType: z.string().nullish(),
				matchedPeopleCount: z.number().nullish(),
				matchedCompanyCount: z.number().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema170 = z.looseObject({
	exclusion: z
		.looseObject({
			id: z.string().nullish(),
			listId: z.string().nullish(),
			listName: z.string().nullish(),
			listEntityType: z.string().nullish(),
			matchedPeopleCount: z.number().nullish(),
			matchedCompanyCount: z.number().nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
});
const inputSchema171 = z.strictObject({
	contactId: z.string().optional(),
	linkedinUrl: z.string().max(500).optional(),
	firstName: z.string().max(200).optional(),
	lastName: z.string().max(200).optional(),
	fullName: z.string().max(400).optional(),
	companyName: z.string().max(300).optional(),
	companyDomain: z.string().max(300).optional(),
	mode: z.enum(['email', 'phone', 'phone_and_email']),
	providers: z.enum(['fuse', 'waterfall']).optional(),
});
const outputSchema172 = z.looseObject({
	contactId: z.string().nullish(),
	emails: z
		.array(
			z.looseObject({
				email: z.string().nullish(),
				status: z.unknown().nullish(),
				isPersonal: z.boolean().nullish(),
			}),
		)
		.nullish(),
	phones: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				status: z.unknown().nullish(),
			}),
		)
		.nullish(),
	primaryEmail: z.union([z.string(), z.null()]).nullish(),
	primaryPhone: z.union([z.string(), z.null()]).nullish(),
	found: z
		.looseObject({
			email: z
				.looseObject({
					email: z.string().nullish(),
					status: z.string().nullish(),
					isPersonal: z.boolean().nullish(),
					tier: z.string().nullish(),
				})
				.nullish(),
			phone: z
				.looseObject({
					phoneNumber: z.string().nullish(),
					tier: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	creditsCharged: z.number().nullish(),
});
const inputSchema173 = z.strictObject({
	people: z
		.array(
			z.strictObject({
				contactId: z.string().optional(),
				linkedinUrl: z.string().max(500).optional(),
				firstName: z.string().max(200).optional(),
				lastName: z.string().max(200).optional(),
				fullName: z.string().max(400).optional(),
				companyName: z.string().max(300).optional(),
				companyDomain: z.string().max(300).optional(),
			}),
		)
		.min(1)
		.max(100),
	mode: z.enum(['email', 'phone', 'phone_and_email']),
	providers: z.enum(['fuse', 'waterfall']).optional(),
});
const outputSchema174 = z.looseObject({
	jobId: z.string().nullish(),
	status: z.string().nullish(),
	mode: z.string().nullish(),
	providers: z.string().nullish(),
	totalPeople: z.number().nullish(),
	uniquePeople: z.number().nullish(),
});
const outputSchema175 = z.looseObject({
	contact: z
		.looseObject({
			id: z.string().nullish(),
			firstName: z.union([z.string(), z.null()]).nullish(),
			lastName: z.union([z.string(), z.null()]).nullish(),
			linkedinUrl: z.union([z.string(), z.null()]).nullish(),
			profilePictureUrl: z.union([z.string(), z.null()]).nullish(),
			jobTitle: z.union([z.string(), z.null()]).nullish(),
			companyName: z.union([z.string(), z.null()]).nullish(),
			companyDomain: z.union([z.string(), z.null()]).nullish(),
			emails: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						status: z.unknown().nullish(),
						isPersonal: z.boolean().nullish(),
					}),
				)
				.nullish(),
			phones: z
				.array(
					z.looseObject({
						phoneNumber: z.string().nullish(),
						status: z.unknown().nullish(),
					}),
				)
				.nullish(),
			primaryEmail: z.union([z.string(), z.null()]).nullish(),
			primaryPhone: z.union([z.string(), z.null()]).nullish(),
			engagement: z.union([z.string(), z.null()]).nullish(),
			source: z.union([z.string(), z.null()]).nullish(),
			location: z
				.union([
					z.looseObject({
						city: z.unknown().nullish(),
						state: z.unknown().nullish(),
						country: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
});
const outputSchema176 = z.looseObject({
	contact: z
		.looseObject({
			id: z.string().nullish(),
			primaryEmail: z.union([z.string(), z.null()]).nullish(),
			primaryPhone: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const outputSchema177 = z.looseObject({
	contactId: z.string().nullish(),
	activities: z
		.array(
			z.looseObject({
				id: z.unknown().nullish(),
				channel: z.unknown().nullish(),
				status: z.unknown().nullish(),
				direction: z.unknown().nullish(),
				campaignId: z.unknown().nullish(),
				subject: z.unknown().nullish(),
				body: z.unknown().nullish(),
				sentAt: z.unknown().nullish(),
				receivedAt: z.unknown().nullish(),
				scheduledAt: z.unknown().nullish(),
				from: z.unknown().nullish(),
				to: z
					.array(
						z.looseObject({
							name: z.unknown().nullish(),
							address: z.unknown().nullish(),
						}),
					)
					.nullish(),
				linkedinUrl: z.unknown().nullish(),
				phoneNumber: z.unknown().nullish(),
				callTranscript: z.unknown().nullish(),
				callRecordingUrl: z.unknown().nullish(),
				callDisposition: z.unknown().nullish(),
			}),
		)
		.nullish(),
	nextCursor: z.union([z.string(), z.null()]).nullish(),
});
const outputSchema178 = z.looseObject({
	emails: z
		.array(
			z.looseObject({
				email: z.string().nullish(),
				status: z.unknown().nullish(),
				isPersonal: z.boolean().nullish(),
			}),
		)
		.nullish(),
	primaryEmail: z.union([z.string(), z.null()]).nullish(),
});
const outputSchema179 = z.looseObject({
	phones: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				status: z.unknown().nullish(),
			}),
		)
		.nullish(),
	primaryPhone: z.union([z.string(), z.null()]).nullish(),
});
const inputSchema180 = z.strictObject({
	matchFields: z
		.array(
			z.enum([
				'linkedinUrl',
				'email',
				'phone',
				'fullName',
				'jobTitle',
				'industry',
				'location',
				'companyName',
				'companyDomain',
			]),
		)
		.min(1)
		.max(9),
});
const outputSchema181 = z.looseObject({
	dedupeJob: z
		.looseObject({
			jobId: z.string().nullish(),
			kind: z.string().nullish(),
			status: z.string().nullish(),
			scanResult: z
				.union([
					z.looseObject({
						matchFields: z.unknown().nullish(),
						totalGroups: z.unknown().nullish(),
						totalDuplicateContacts: z.unknown().nullish(),
						totalContactsScanned: z.unknown().nullish(),
						truncated: z.unknown().nullish(),
						skippedOversizedGroups: z.unknown().nullish(),
						pagination: z.unknown().nullish(),
						groups: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			mergeResult: z
				.union([
					z.looseObject({
						mergedGroups: z.unknown().nullish(),
						archivedContacts: z.unknown().nullish(),
						skippedGroups: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			error: z.union([z.string(), z.null()]).nullish(),
		})
		.nullish(),
});
const operations = {
	'lists.list': define(
		'GET',
		'/business/lists',
		{
			limit: z.int().min(1).max(1000).optional(),
			pageNum: z.int().min(1).optional(),
			entityType: z.enum(['contactList', 'companyList']).optional(),
			folderId: z.string().optional(),
			search: z.string().min(1).max(200).optional(),
		},
		outputSchema1,
		{
			query: ['limit', 'pageNum', 'entityType', 'folderId', 'search'],
			read: true,
		},
	),
	'lists.create': define(
		'POST',
		'/business/lists',
		{
			body: z.strictObject({
				name: z.string().min(1).max(255),
				entityType: z.enum(['contactList', 'companyList']).optional(),
			}),
		},
		outputSchema2,
		{ body: true },
	),
	'lists.get': define(
		'GET',
		'/business/lists/{listId}',
		{ listId: z.string(), include: z.enum(['columns']).optional() },
		outputSchema3,
		{ query: ['include'], read: true },
	),
	'lists.update': define(
		'PATCH',
		'/business/lists/{listId}',
		{ listId: z.string(), body: inputSchema4 },
		outputSchema5,
		{ body: true },
	),
	'lists.delete': define(
		'DELETE',
		'/business/lists/{listId}',
		{ listId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'lists.copyListRows': define(
		'POST',
		'/business/lists/save-to-list',
		{ body: inputSchema6 },
		z.looseObject({ listIds: z.array(z.string()).nullish() }),
		{ body: true },
	),
	'lists.deriveCompanyList': define(
		'POST',
		'/business/lists/{listId}/derive-company-list',
		{
			listId: z.string(),
			body: z.strictObject({ name: z.string().min(1).max(255) }),
		},
		outputSchema7,
		{ body: true },
	),
	'lists.getListFilterValues': define(
		'GET',
		'/business/lists/{listId}/filter-values',
		{
			listId: z.string(),
			field: z.enum(['name', 'domain']),
			start: z.int().min(1).optional(),
			amount: z.int().min(1).max(1000).optional(),
		},
		z.looseObject({
			field: z.string().nullish(),
			values: z.array(z.string()).nullish(),
			total: z.number().nullish(),
		}),
		{ query: ['field', 'start', 'amount'], read: true },
	),
	'lists.listListRows': define(
		'GET',
		'/business/lists/{listId}/rows',
		{
			listId: z.string(),
			limit: z.int().min(1).max(1000).optional(),
			pageNum: z.int().min(1).optional(),
			sortBy: z.string().min(1).max(100).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
			filters: z.string().max(8000).optional(),
		},
		outputSchema8,
		{
			query: ['limit', 'pageNum', 'sortBy', 'sortOrder', 'filters'],
			read: true,
		},
	),
	'lists.addListMembers': define(
		'POST',
		'/business/lists/{listId}/members',
		{
			listId: z.string(),
			body: z.strictObject({
				contactIds: z.array(z.string()).min(1).max(5000),
			}),
		},
		z.looseObject({
			submittedCount: z.number().nullish(),
			addedCount: z.number().nullish(),
		}),
		{ body: true },
	),
	'lists.removeListMembers': define(
		'DELETE',
		'/business/lists/{listId}/members',
		{
			listId: z.string(),
			body: z.strictObject({
				contactIds: z.array(z.string()).min(1).max(5000),
			}),
		},
		z.looseObject({ submittedCount: z.number().nullish() }),
		{ body: true },
	),
	'lists.uploadListContacts': define(
		'POST',
		'/business/lists/{listId}/contacts',
		{ listId: z.string(), body: inputSchema9 },
		z.looseObject({
			addedCount: z.number().nullish(),
			contactIds: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'lists.listListColumns': define(
		'GET',
		'/business/lists/{listId}/columns',
		{ listId: z.string() },
		outputSchema10,
		{ read: true },
	),
	'lists.createListColumn': define(
		'POST',
		'/business/lists/{listId}/columns',
		{
			listId: z.string(),
			body: z.strictObject({
				name: z.string().min(1).max(100),
				type: z.enum(['string', 'number', 'date', 'boolean', 'url']).optional(),
			}),
		},
		z.looseObject({
			column: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'lists.deleteListColumn': define(
		'DELETE',
		'/business/lists/{listId}/columns/{columnId}',
		{ listId: z.string(), columnId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'smartColumns.createSmartColumn': define(
		'POST',
		'/business/lists/{listId}/smart-columns',
		{ listId: z.string(), body: inputSchema11 },
		outputSchema12,
		{ body: true },
	),
	'smartColumns.getSmartColumnJobStatus': define(
		'GET',
		'/business/lists/{listId}/smart-columns/{jobId}/status',
		{ listId: z.string(), jobId: z.string() },
		outputSchema13,
		{ read: true },
	),
	'smartColumns.getSmartColumn': define(
		'GET',
		'/business/lists/{listId}/smart-columns/{columnId}',
		{ listId: z.string(), columnId: z.string() },
		outputSchema14,
		{ read: true },
	),
	'smartColumns.updateSmartColumn': define(
		'PATCH',
		'/business/lists/{listId}/smart-columns/{columnId}',
		{ listId: z.string(), columnId: z.string(), body: inputSchema15 },
		outputSchema16,
		{ body: true },
	),
	'smartColumns.rerunSmartColumn': define(
		'POST',
		'/business/lists/{listId}/smart-columns/{columnId}/rerun',
		{
			listId: z.string(),
			columnId: z.string(),
			body: z.strictObject({ mode: z.enum(['all', 'new_only']).optional() }),
		},
		z.looseObject({
			jobId: z.union([z.string(), z.null()]).nullish(),
			columnId: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		{ body: true },
	),
	'lists.getSmartColumnCellProvenance': define(
		'GET',
		'/business/lists/{listId}/rows/{contactId}/columns/{columnId}/provenance',
		{ listId: z.string(), contactId: z.string(), columnId: z.string() },
		outputSchema17,
		{ read: true },
	),
	'lists.updateColumnValues': define(
		'PATCH',
		'/business/lists/{listId}/columns/{columnId}/values',
		{ listId: z.string(), columnId: z.string(), body: inputSchema18 },
		z.looseObject({ updatedCount: z.number().nullish() }),
		{ body: true },
	),
	'lists.enrichList': define(
		'POST',
		'/business/lists/{listId}/enrich',
		{ listId: z.string(), body: inputSchema19 },
		outputSchema20,
		{ body: true },
	),
	'lists.enrichListRow': define(
		'POST',
		'/business/lists/{listId}/rows/{contactId}/enrich',
		{
			listId: z.string(),
			contactId: z.string(),
			body: z.strictObject({
				mode: z.enum(['email', 'phone', 'phone_and_email']),
			}),
		},
		outputSchema21,
		{ body: true, long: true },
	),
	'lists.pushListToCrm': define(
		'POST',
		'/business/lists/{listId}/crm-push',
		{ listId: z.string(), body: inputSchema22 },
		z.looseObject({
			crm: z.string().nullish(),
			listIds: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'lists.exportList': define(
		'POST',
		'/business/lists/{listId}/export',
		{ listId: z.string() },
		z.looseObject({ jobId: z.string().nullish() }),
		{},
	),
	'exports.download': define(
		'GET',
		'/business/exports/{jobId}',
		{ jobId: z.string() },
		FileOutputSchema,
		{ read: true, download: 'exportJob' },
	),
	'exports.get': define(
		'GET',
		'/business/exports/{jobId}',
		{ jobId: z.string() },
		outputSchema23,
		{ read: true },
	),
	'campaigns.create': define(
		'POST',
		'/business/campaigns',
		{ body: inputSchema24 },
		z.looseObject({
			campaignId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: true },
	),
	'campaigns.list': define(
		'GET',
		'/business/campaigns',
		{
			limit: z.int().min(1).max(100).optional(),
			pageNum: z.int().min(1).optional(),
			search: z.string().min(1).max(200).optional(),
			type: z.enum(['ai-generated', 'manual']).optional(),
			status: z
				.enum([
					'active',
					'initializing',
					'initialization_failed',
					'stopped',
					'paused_manual',
					'completed',
				])
				.optional(),
			folderId: z.string().optional(),
		},
		outputSchema25,
		{
			query: ['limit', 'pageNum', 'search', 'type', 'status', 'folderId'],
			read: true,
		},
	),
	'campaigns.get': define(
		'GET',
		'/business/campaigns/{campaignId}',
		{ campaignId: z.string() },
		outputSchema26,
		{ read: true },
	),
	'campaigns.update': define(
		'PATCH',
		'/business/campaigns/{campaignId}',
		{ campaignId: z.string(), body: inputSchema27 },
		outputSchema26,
		{ body: true },
	),
	'campaigns.delete': define(
		'DELETE',
		'/business/campaigns/{campaignId}',
		{ campaignId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'campaignSteps.listCampaignSteps': define(
		'GET',
		'/business/campaigns/{campaignId}/steps',
		{ campaignId: z.string() },
		outputSchema28,
		{ read: true },
	),
	'campaignSteps.createCampaignStep': define(
		'POST',
		'/business/campaigns/{campaignId}/steps',
		{ campaignId: z.string(), body: inputSchema29 },
		outputSchema30,
		{ body: true },
	),
	'campaignSteps.updateCampaignStep': define(
		'PATCH',
		'/business/campaigns/{campaignId}/steps/{stepId}',
		{ campaignId: z.string(), stepId: z.string(), body: inputSchema31 },
		z.looseObject({ stepId: z.string().nullish() }),
		{ body: true },
	),
	'campaignSteps.deleteCampaignStep': define(
		'DELETE',
		'/business/campaigns/{campaignId}/steps/{stepId}',
		{ campaignId: z.string(), stepId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.approveCampaign': define(
		'POST',
		'/business/campaigns/{campaignId}/approve',
		{ campaignId: z.string() },
		z.looseObject({
			campaignId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'campaigns.getCampaignReadiness': define(
		'GET',
		'/business/campaigns/{campaignId}/readiness',
		{ campaignId: z.string() },
		outputSchema32,
		{ read: true },
	),
	'knowledgeHubs.list': define(
		'GET',
		'/business/knowledge-hubs',
		{},
		outputSchema33,
		{ read: true },
	),
	'knowledgeHubs.create': define(
		'POST',
		'/business/knowledge-hubs',
		{ body: inputSchema34 },
		outputSchema35,
		{ body: true },
	),
	'knowledgeHubs.setDefaultKnowledgeHub': define(
		'POST',
		'/business/knowledge-hubs/default',
		{ body: z.strictObject({ hubId: z.string() }) },
		z.looseObject({
			knowledgeHub: z
				.looseObject({
					id: z.string().nullish(),
					isDefault: z.boolean().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'knowledgeHubs.listLearnedFacts': define(
		'GET',
		'/business/knowledge-hubs/learned-facts',
		{},
		outputSchema36,
		{ read: true },
	),
	'knowledgeHubs.updateLearnedFact': define(
		'PATCH',
		'/business/knowledge-hubs/learned-facts/{factId}',
		{ factId: z.string(), body: inputSchema37 },
		outputSchema38,
		{ body: true },
	),
	'knowledgeHubs.deleteLearnedFact': define(
		'DELETE',
		'/business/knowledge-hubs/learned-facts/{factId}',
		{ factId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.get': define(
		'GET',
		'/business/knowledge-hubs/{hubId}',
		{ hubId: z.string() },
		outputSchema35,
		{ read: true },
	),
	'knowledgeHubs.update': define(
		'PATCH',
		'/business/knowledge-hubs/{hubId}',
		{ hubId: z.string(), body: inputSchema39 },
		outputSchema35,
		{ body: true },
	),
	'knowledgeHubs.delete': define(
		'DELETE',
		'/business/knowledge-hubs/{hubId}',
		{ hubId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.refreshKnowledgeHubWebsite': define(
		'POST',
		'/business/knowledge-hubs/{hubId}/refresh',
		{
			hubId: z.string(),
			body: z.strictObject({ url: z.string().min(4).max(2048) }),
		},
		z.looseObject({
			knowledgeHub: z
				.looseObject({ id: z.string().nullish(), status: z.string().nullish() })
				.nullish(),
		}),
		{ body: true },
	),
	'knowledgeHubs.listKnowledgeHubPages': define(
		'GET',
		'/business/knowledge-hubs/{hubId}/pages',
		{ hubId: z.string() },
		outputSchema40,
		{ read: true },
	),
	'knowledgeHubs.createKnowledgeHubPage': define(
		'POST',
		'/business/knowledge-hubs/{hubId}/pages',
		{ hubId: z.string(), body: inputSchema41 },
		outputSchema42,
		{ body: true },
	),
	'knowledgeHubs.updateKnowledgeHubPage': define(
		'PATCH',
		'/business/knowledge-hubs/{hubId}/pages/{pageId}',
		{
			hubId: z.string(),
			pageId: z.string(),
			body: z.strictObject({
				title: z.string().min(1).max(200).optional(),
				content: z.string().min(1).max(60000).optional(),
			}),
		},
		outputSchema43,
		{ body: true },
	),
	'knowledgeHubs.deleteKnowledgeHubPage': define(
		'DELETE',
		'/business/knowledge-hubs/{hubId}/pages/{pageId}',
		{ hubId: z.string(), pageId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.regenerateKnowledgeHubPage': define(
		'POST',
		'/business/knowledge-hubs/{hubId}/pages/{pageId}/regenerate',
		{ hubId: z.string(), pageId: z.string() },
		outputSchema43,
		{},
	),
	'knowledgeHubs.uploadKnowledgeHubAttachment': define(
		'POST',
		'/business/knowledge-hubs/{hubId}/attachments',
		{ hubId: z.string(), body: inputSchema44 },
		outputSchema45,
		{ body: true },
	),
	'knowledgeHubs.downloadAttachment': define(
		'GET',
		'/business/knowledge-hubs/{hubId}/attachments/{noteId}',
		{ hubId: z.string(), noteId: z.string() },
		FileOutputSchema,
		{ read: true, download: 'attachment' },
	),
	'knowledgeHubs.getKnowledgeHubAttachment': define(
		'GET',
		'/business/knowledge-hubs/{hubId}/attachments/{noteId}',
		{ hubId: z.string(), noteId: z.string() },
		outputSchema46,
		{ read: true },
	),
	'knowledgeHubs.deleteKnowledgeHubAttachment': define(
		'DELETE',
		'/business/knowledge-hubs/{hubId}/attachments/{noteId}',
		{ hubId: z.string(), noteId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'imports.uploadLarge': define(
		'POST',
		'/business/imports/presign',
		{ body: inputSchema47.extend({ file: FileInputSchema }) },
		z.object({ importId: z.string(), uploaded: z.literal(true) }),
		{ body: true, upload: true, long: true },
	),
	'imports.create': define(
		'POST',
		'/business/imports',
		{ body: z.strictObject({ importId: z.string().min(8).max(800) }) },
		outputSchema49,
		{ body: true, preserveOutputField: 'import.headers' },
	),
	'imports.parseFile': define(
		'POST',
		'/business/imports',
		{ body: z.strictObject({ file: FileInputSchema }) },
		outputSchema49,
		{
			body: true,
			preserveOutputField: 'import.headers',
			multipart: true,
			long: true,
		},
	),
	'imports.commitImport': define(
		'POST',
		'/business/imports/{importId}/commit',
		{ importId: z.string().min(8).max(800), body: inputSchema50 },
		outputSchema51,
		{ body: true },
	),
	'analytics.getCampaignAnalytics': define(
		'GET',
		'/business/analytics/campaigns',
		{
			range: z.enum(['7d', '30d', '90d']).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema52,
		{ query: ['range', 'timezone'], read: true },
	),
	'analytics.getDialerAnalytics': define(
		'GET',
		'/business/analytics/dialer',
		{
			range: z.enum(['7d', '30d', '90d']).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema53,
		{ query: ['range', 'timezone'], read: true },
	),
	'analytics.getEnrichmentAnalytics': define(
		'GET',
		'/business/analytics/enrichment',
		{
			range: z.enum(['7d', '30d', '90d']).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema54,
		{ query: ['range', 'timezone'], read: true },
	),
	'analytics.getWebsiteIntentAnalytics': define(
		'GET',
		'/business/analytics/website-intent',
		{
			range: z.enum(['7d', '30d', '90d']).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema55,
		{ query: ['range', 'timezone'], read: true },
	),
	'analytics.getAgentAnalytics': define(
		'GET',
		'/business/analytics/agents',
		{
			range: z.enum(['7d', '30d', '90d']).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema56,
		{ query: ['range', 'timezone'], read: true },
	),
	'websiteVisitors.list': define(
		'GET',
		'/business/website-visitors',
		{
			type: z.enum(['people', 'companies']),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			page: z.int().min(1).max(10000).optional(),
			pageSize: z.int().min(1).max(100).optional(),
			search: z.string().min(1).max(200).optional(),
			sortBy: z
				.enum([
					'lastVisitDate',
					'count',
					'companyName',
					'name',
					'companySize',
					'companyIndustry',
					'department',
					'location',
					'confidenceInterval',
				])
				.optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
		},
		outputSchema57,
		{
			query: [
				'type',
				'since',
				'to',
				'page',
				'pageSize',
				'search',
				'sortBy',
				'sortOrder',
			],
			read: true,
		},
	),
	'websiteTracking.get': define(
		'GET',
		'/business/website-tracking',
		{},
		outputSchema58,
		{ read: true },
	),
	'websiteTracking.update': define(
		'PATCH',
		'/business/website-tracking',
		{ body: inputSchema59 },
		outputSchema58,
		{ body: true },
	),
	'linkedin.getLinkedinConnectionStatus': define(
		'GET',
		'/business/linkedin/connection-status',
		{ linkedinUrl: z.string().max(500) },
		outputSchema60,
		{ query: ['linkedinUrl'], read: true },
	),
	'linkedin.listLinkedinInvitations': define(
		'GET',
		'/business/linkedin/invitations',
		{
			type: z.enum(['sent', 'received']).optional(),
			accountId: z.string().min(1).max(100).optional(),
			linkedinUrl: z.string().max(500).optional(),
			pageNum: z.int().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		outputSchema61,
		{
			query: ['type', 'accountId', 'linkedinUrl', 'pageNum', 'limit'],
			read: true,
		},
	),
	'linkedin.sendLinkedinInvitation': define(
		'POST',
		'/business/linkedin/invitations',
		{
			idempotencyKey: z.string().min(8).max(200).optional(),
			body: z.strictObject({
				accountId: z.string().min(1).max(100),
				linkedinUrl: z.string().max(500),
				note: z.string().max(200).optional(),
			}),
		},
		outputSchema62,
		{ idempotency: true, body: true },
	),
	'linkedin.listLinkedinConnections': define(
		'GET',
		'/business/linkedin/connections',
		{
			accountId: z.string().min(1).max(100).optional(),
			search: z.string().min(1).max(200).optional(),
			pageNum: z.int().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		outputSchema63,
		{ query: ['accountId', 'search', 'pageNum', 'limit'], read: true },
	),
	'linkedin.listLinkedinChats': define(
		'GET',
		'/business/linkedin/chats',
		{
			accountId: z.string().min(1).max(100).optional(),
			campaignId: z.string().optional(),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			search: z.string().min(1).max(200).optional(),
			pageNum: z.int().min(1).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		outputSchema64,
		{
			query: [
				'accountId',
				'campaignId',
				'since',
				'to',
				'search',
				'pageNum',
				'limit',
			],
			read: true,
		},
	),
	'linkedin.getLinkedinChat': define(
		'GET',
		'/business/linkedin/chats/{chatId}',
		{ chatId: z.string().min(1).max(100) },
		outputSchema65,
		{ read: true },
	),
	'conversations.list': define(
		'GET',
		'/business/conversations',
		{
			channel: z.enum(['email', 'linkedin']),
			pageNum: z.int().min(1).max(10000).optional(),
			limit: z.int().min(1).max(100).optional(),
			campaignId: z.string().optional(),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			search: z.string().min(1).max(200).optional(),
			folder: z
				.enum([
					'inbox',
					'sent',
					'unread',
					'favorite',
					'archived',
					'spam',
					'trash',
				])
				.optional(),
			mailbox: z.string().max(6420).optional(),
			repliesOnly: z.boolean().optional(),
			accountId: z.string().min(1).max(100).optional(),
		},
		outputSchema66,
		{
			query: [
				'channel',
				'pageNum',
				'limit',
				'campaignId',
				'since',
				'to',
				'search',
				'folder',
				'mailbox',
				'repliesOnly',
				'accountId',
			],
			read: true,
		},
	),
	'conversations.bulkUpdateConversations': define(
		'PATCH',
		'/business/conversations',
		{ body: inputSchema67 },
		outputSchema68,
		{ body: true },
	),
	'conversations.countConversations': define(
		'GET',
		'/business/conversations/counts',
		{
			channel: z.enum(['email']),
			folders: z.string().max(100).optional(),
			mailbox: z.string().max(6420).optional(),
		},
		outputSchema69,
		{ query: ['channel', 'folders', 'mailbox'], read: true },
	),
	'conversations.get': define(
		'GET',
		'/business/conversations/{conversationId}',
		{
			conversationId: z.string().min(1).max(2048),
			channel: z.enum(['email', 'linkedin']),
		},
		outputSchema70,
		{ query: ['channel'], read: true },
	),
	'conversations.update': define(
		'PATCH',
		'/business/conversations/{conversationId}',
		{ conversationId: z.string().min(1).max(2048), body: inputSchema71 },
		outputSchema72,
		{ body: true },
	),
	'conversations.replyToConversation': define(
		'POST',
		'/business/conversations/{conversationId}/reply',
		{
			conversationId: z.string().min(1).max(2048),
			idempotencyKey: z.string().min(8).max(200).optional(),
			body: inputSchema73,
		},
		outputSchema74,
		{ idempotency: true, body: true },
	),
	'messages.sendMessage': define(
		'POST',
		'/business/messages',
		{
			idempotencyKey: z.string().min(8).max(200).optional(),
			body: inputSchema75,
		},
		outputSchema74,
		{ idempotency: true, body: true },
	),
	'messages.cancelScheduledEmails': define(
		'POST',
		'/business/messages/scheduled/cancel',
		{},
		z.looseObject({ cancelledCount: z.number().nullish() }),
		{},
	),
	'accounts.list': define(
		'GET',
		'/business/accounts',
		{ channel: z.enum(['email', 'linkedin']) },
		outputSchema76,
		{ query: ['channel'], read: true },
	),
	'accounts.getSendingAccount': define(
		'GET',
		'/business/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.union([z.email().max(320), z.string().min(1).max(100)]),
		},
		outputSchema77,
		{ read: true, preserveOutputField: 'account.signature' },
	),
	'accounts.updateSendingAccount': define(
		'PATCH',
		'/business/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.union([z.email().max(320), z.string().min(1).max(100)]),
			body: inputSchema78,
		},
		outputSchema77,
		{ body: true, preserveOutputField: 'account.signature' },
	),
	'accounts.disconnectSendingAccount': define(
		'DELETE',
		'/business/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.union([z.email().max(320), z.string().min(1).max(100)]),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'accounts.connectSmtpMailbox': define(
		'POST',
		'/business/accounts/email/smtp',
		{ body: inputSchema79 },
		outputSchema80,
		{ body: true },
	),
	'accounts.importSmtpMailboxes': define(
		'POST',
		'/business/accounts/email/smtp/bulk',
		{ body: inputSchema81 },
		outputSchema82,
		{ body: true },
	),
	'accounts.getSmtpMailboxImportStatus': define(
		'GET',
		'/business/accounts/email/smtp/bulk/status',
		{},
		z.looseObject({
			isImporting: z.boolean().nullish(),
			startedAt: z.union([z.string(), z.null()]).nullish(),
		}),
		{ read: true },
	),
	'accounts.pauseMailbox': define(
		'POST',
		'/business/accounts/email/{accountId}/pause',
		{ accountId: z.email().max(320) },
		outputSchema83,
		{ preserveOutputField: 'account.signature' },
	),
	'accounts.resumeMailbox': define(
		'POST',
		'/business/accounts/email/{accountId}/resume',
		{ accountId: z.email().max(320) },
		outputSchema83,
		{ preserveOutputField: 'account.signature' },
	),
	'accounts.startMailboxWarmup': define(
		'POST',
		'/business/accounts/email/{accountId}/warmup/start',
		{
			accountId: z.email().max(320),
			body: z.strictObject({
				appPassword: z.string().min(1).max(100).optional(),
			}),
		},
		outputSchema83,
		{ body: true, preserveOutputField: 'account.signature' },
	),
	'accounts.pauseMailboxWarmup': define(
		'POST',
		'/business/accounts/email/{accountId}/warmup/pause',
		{ accountId: z.email().max(320) },
		outputSchema83,
		{ preserveOutputField: 'account.signature' },
	),
	'team.listTeamMembers': define(
		'GET',
		'/business/team/members',
		{},
		outputSchema84,
		{ read: true },
	),
	'writingStyles.list': define(
		'GET',
		'/business/writing-styles',
		{},
		outputSchema85,
		{ read: true },
	),
	'integrations.list': define(
		'GET',
		'/business/integrations',
		{},
		outputSchema86,
		{ read: true },
	),
	'jobs.get': define(
		'GET',
		'/business/jobs/{jobId}',
		{ jobId: z.string() },
		outputSchema87,
		{ read: true },
	),
	'jobs.cancelJob': define(
		'POST',
		'/business/jobs/{jobId}/cancel',
		{ jobId: z.string() },
		z.looseObject({
			job: z
				.looseObject({
					jobId: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'jobs.resumeJob': define(
		'POST',
		'/business/jobs/{jobId}/resume',
		{ jobId: z.string() },
		z.looseObject({
			job: z
				.looseObject({
					jobId: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'account.getCreditsUsage': define(
		'POST',
		'/business/credits/usage',
		{ body: inputSchema88 },
		outputSchema89,
		{ body: true, read: true },
	),
	'account.getMe': define('GET', '/business/me', {}, outputSchema90, {
		read: true,
	}),
	'account.getCredits': define(
		'GET',
		'/business/credits',
		{},
		z.looseObject({ balance: z.number().nullish() }),
		{ read: true },
	),
	'pricing.getDataPricing': define(
		'GET',
		'/business/data/pricing',
		{},
		outputSchema91,
		{ read: true },
	),
	'people.countPeople': define(
		'POST',
		'/business/data/people/count',
		{ body: inputSchema92 },
		outputSchema93,
		{ body: true, read: true },
	),
	'companies.countCompanies': define(
		'POST',
		'/business/data/companies/count',
		{ body: inputSchema94 },
		outputSchema95,
		{ body: true, read: true },
	),
	'companies.resolveCompany': define(
		'POST',
		'/business/data/companies/resolve',
		{ body: inputSchema96 },
		outputSchema97,
		{ body: true, read: true },
	),
	'companies.listCompanyPeople': define(
		'POST',
		'/business/data/companies/people',
		{ body: inputSchema98 },
		outputSchema99,
		{ body: true },
	),
	'people.findPersonEmail': define(
		'POST',
		'/business/data/people/email',
		{ body: inputSchema100 },
		outputSchema101,
		{ body: true, long: true },
	),
	'people.findPersonPhone': define(
		'POST',
		'/business/data/people/phone',
		{ body: inputSchema100 },
		outputSchema102,
		{ body: true, long: true },
	),
	'people.findPersonByEmail': define(
		'POST',
		'/business/data/people/reverse-email',
		{ body: z.strictObject({ email: z.email().max(320) }) },
		outputSchema103,
		{ body: true, long: true },
	),
	'people.findPersonByPhone': define(
		'POST',
		'/business/data/people/reverse-phone',
		{ body: z.strictObject({ phone: z.string().min(1).max(40) }) },
		outputSchema103,
		{ body: true, long: true },
	),
	'emails.verifyEmail': define(
		'POST',
		'/business/data/emails/verify',
		{ body: z.strictObject({ email: z.email().max(320) }) },
		z.looseObject({
			email: z.string().nullish(),
			status: z.string().nullish(),
			creditsCharged: z.number().nullish(),
		}),
		{ body: true, long: true },
	),
	'people.startPeopleEnrichJob': define(
		'POST',
		'/business/data/people/enrich-jobs',
		{ body: inputSchema104 },
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: true },
	),
	'people.getPeopleEnrichJob': define(
		'GET',
		'/business/data/people/enrich-jobs/{jobId}',
		{ jobId: z.string() },
		outputSchema105,
		{ read: true },
	),
	'emails.startEmailVerifyJob': define(
		'POST',
		'/business/data/emails/verify-jobs',
		{
			body: z.strictObject({
				emails: z.array(z.email().max(320)).min(1).max(100),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: true },
	),
	'emails.getEmailVerifyJob': define(
		'GET',
		'/business/data/emails/verify-jobs/{jobId}',
		{ jobId: z.string() },
		outputSchema106,
		{ read: true },
	),
	'prospects.getProspectFilterOptions': define(
		'GET',
		'/business/prospects/filter-options',
		{ field: inputSchema107.optional() },
		outputSchema108,
		{ query: ['field'], read: true },
	),
	'prospects.autocompleteProspectSearchField': define(
		'GET',
		'/business/prospects/autocomplete',
		{
			field: z.enum([
				'company',
				'website',
				'location',
				'region',
				'title',
				'school',
				'skill',
			]),
			q: z.string().min(1).max(100),
		},
		outputSchema109,
		{ query: ['field', 'q'], read: true },
	),
	'prospects.searchProspects': define(
		'POST',
		'/business/prospects/search',
		{ body: inputSchema110 },
		outputSchema111,
		{ body: true },
	),
	'prospects.saveProspectSearchToList': define(
		'POST',
		'/business/prospects/search/save-to-list',
		{ body: inputSchema112 },
		outputSchema113,
		{ body: true },
	),
	'prospects.savePeopleToList': define(
		'POST',
		'/business/prospects/save-people-to-list',
		{ body: inputSchema114 },
		outputSchema115,
		{ body: true },
	),
	'campaigns.stopCampaign': define(
		'POST',
		'/business/campaigns/{campaignId}/stop',
		{ campaignId: z.string() },
		z.looseObject({
			campaign: z
				.looseObject({ id: z.string().nullish(), status: z.string().nullish() })
				.nullish(),
		}),
		{},
	),
	'campaigns.duplicateCampaign': define(
		'POST',
		'/business/campaigns/{campaignId}/duplicate',
		{ campaignId: z.string() },
		outputSchema116,
		{},
	),
	'campaigns.listCampaignVariables': define(
		'GET',
		'/business/campaigns/{campaignId}/variables',
		{ campaignId: z.string() },
		outputSchema117,
		{ read: true, preserveOutputField: 'variables.token' },
	),
	'campaigns.getCampaignStats': define(
		'GET',
		'/business/campaigns/{campaignId}/stats',
		{ campaignId: z.string(), since: z.string().optional() },
		outputSchema118,
		{ query: ['since'], read: true },
	),
	'campaigns.listCampaignLeads': define(
		'GET',
		'/business/campaigns/{campaignId}/leads',
		{
			campaignId: z.string(),
			limit: z.int().min(1).max(100).optional(),
			pageNum: z.int().min(1).optional(),
			search: z.string().min(1).max(200).optional(),
		},
		outputSchema119,
		{ query: ['limit', 'pageNum', 'search'], read: true },
	),
	'campaigns.exportCampaignLeads': define(
		'POST',
		'/business/campaigns/{campaignId}/leads/export',
		{ campaignId: z.string() },
		z.looseObject({ csv: z.string().nullish() }),
		{},
	),
	'campaigns.removeCampaignLead': define(
		'DELETE',
		'/business/campaigns/{campaignId}/leads/{leadId}',
		{ campaignId: z.string(), leadId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.stopCampaignLead': define(
		'POST',
		'/business/campaigns/{campaignId}/leads/{leadId}/stop',
		{ campaignId: z.string(), leadId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.resumeCampaignLead': define(
		'POST',
		'/business/campaigns/{campaignId}/leads/{leadId}/resume',
		{ campaignId: z.string(), leadId: z.string() },
		outputSchema120,
		{},
	),
	'campaigns.addCampaignList': define(
		'POST',
		'/business/campaigns/{campaignId}/lists',
		{ campaignId: z.string(), body: z.strictObject({ listId: z.string() }) },
		outputSchema121,
		{ body: true },
	),
	'campaigns.addCampaignContacts': define(
		'POST',
		'/business/campaigns/{campaignId}/contacts',
		{
			campaignId: z.string(),
			body: z.strictObject({
				contactIds: z.array(z.string()).min(1).max(60),
				enrichMissingContactData: z.boolean().optional(),
			}),
		},
		outputSchema122,
		{ body: true },
	),
	'campaigns.stopContactInCampaigns': define(
		'POST',
		'/business/campaigns/contacts/{contactId}/stop',
		{
			contactId: z.string(),
			body: z.strictObject({ campaignIds: z.array(z.string()).min(1).max(50) }),
		},
		ack,
		{ body: true, emptyStatus: 204 },
	),
	'campaignSteps.copyCampaignSplitArm': define(
		'POST',
		'/business/campaigns/{campaignId}/steps/{stepId}/copy-arm',
		{
			campaignId: z.string(),
			stepId: z.string(),
			body: z.strictObject({
				fromBranchKey: z.enum(['a', 'b']),
				toBranchKey: z.enum(['a', 'b']),
			}),
		},
		z.looseObject({
			stepId: z.string().nullish(),
			copiedStepCount: z.number().nullish(),
		}),
		{ body: true },
	),
	'campaigns.getCampaignSplitResults': define(
		'GET',
		'/business/campaigns/{campaignId}/split-results',
		{
			campaignId: z.string(),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema123,
		{ query: ['since', 'to', 'timezone'], read: true },
	),
	'campaignSteps.generateCampaignStepPreview': define(
		'POST',
		'/business/campaigns/{campaignId}/steps/{stepId}/generate',
		{ campaignId: z.string(), stepId: z.string() },
		outputSchema124,
		{},
	),
	'campaignSteps.sendCampaignStepTestEmail': define(
		'POST',
		'/business/campaigns/{campaignId}/steps/{stepId}/send-test',
		{
			campaignId: z.string(),
			stepId: z.string(),
			body: z.strictObject({
				toEmail: z.email(),
				fromEmail: z.email().optional(),
				contactId: z.string().optional(),
			}),
		},
		z.looseObject({
			sent: z.boolean().nullish(),
			toEmail: z.string().nullish(),
			fromEmail: z.string().nullish(),
			subject: z.string().nullish(),
		}),
		{ body: true },
	),
	'campaignSteps.regenerateCampaignStepTopics': define(
		'POST',
		'/business/campaigns/{campaignId}/steps/regenerate-topics',
		{ campaignId: z.string() },
		z.looseObject({
			totalStepCount: z.number().nullish(),
			regeneratedStepCount: z.number().nullish(),
		}),
		{},
	),
	'campaigns.listScheduledSends': define(
		'GET',
		'/business/campaigns/{campaignId}/scheduled-sends',
		{
			campaignId: z.string(),
			status: z.enum([
				'approval_required',
				'scheduled',
				'sent',
				'skipped',
				'stopped',
				'overwritten',
			]),
			channel: z
				.enum([
					'email',
					'linkedin_connection',
					'linkedin_message',
					'linkedin_visit',
					'linkedin_like',
					'inmail',
					'dialer',
					'todo',
				])
				.optional(),
			stepId: z.string().optional(),
			scheduledBefore: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			pageNum: z.int().min(1).optional(),
		},
		outputSchema125,
		{
			query: [
				'status',
				'channel',
				'stepId',
				'scheduledBefore',
				'limit',
				'pageNum',
			],
			read: true,
		},
	),
	'campaigns.regenerateScheduledSends': define(
		'POST',
		'/business/campaigns/{campaignId}/scheduled-sends/regenerate',
		{ campaignId: z.string() },
		z.looseObject({
			campaignId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'scheduledSends.update': define(
		'PATCH',
		'/business/scheduled-sends/{sendId}',
		{
			sendId: z.string(),
			body: z.strictObject({
				subject: z.string().max(500).optional(),
				body: z.string().max(20000).optional(),
				scheduledAt: z.string().optional(),
			}),
		},
		outputSchema126,
		{ body: true },
	),
	'scheduledSends.skipScheduledSend': define(
		'POST',
		'/business/scheduled-sends/{sendId}/skip',
		{ sendId: z.string() },
		z.looseObject({
			send: z
				.looseObject({ id: z.string().nullish(), status: z.string().nullish() })
				.nullish(),
		}),
		{},
	),
	'scheduledSends.approveScheduledSends': define(
		'POST',
		'/business/scheduled-sends/approve',
		{ body: z.strictObject({ sendIds: z.array(z.string()).min(1).max(100) }) },
		z.looseObject({
			approved: z.array(z.string()).nullish(),
			ignored: z.array(z.string()).nullish(),
			notFound: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'scheduledSends.declineScheduledSends': define(
		'POST',
		'/business/scheduled-sends/decline',
		{ body: z.strictObject({ sendIds: z.array(z.string()).min(1).max(100) }) },
		z.looseObject({
			declined: z.array(z.string()).nullish(),
			ignored: z.array(z.string()).nullish(),
			notFound: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'campaignTemplates.list': define(
		'GET',
		'/business/campaign-templates',
		{},
		outputSchema127,
		{ read: true },
	),
	'campaignTemplates.create': define(
		'POST',
		'/business/campaign-templates',
		{
			body: z.strictObject({
				name: z.string().min(1).max(200),
				campaignId: z.string(),
			}),
		},
		z.looseObject({
			template: z
				.looseObject({ id: z.union([z.string(), z.null()]).nullish() })
				.nullish(),
		}),
		{ body: true },
	),
	'campaignTemplates.delete': define(
		'DELETE',
		'/business/campaign-templates/{campaignTemplateId}',
		{ campaignTemplateId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'trackingDomains.list': define(
		'GET',
		'/business/tracking-domains',
		{ activeOnly: z.boolean().optional() },
		outputSchema128,
		{ query: ['activeOnly'], read: true },
	),
	'trackingDomains.create': define(
		'POST',
		'/business/tracking-domains',
		{ body: z.strictObject({ hostname: z.string().min(4).max(253) }) },
		outputSchema129,
		{ body: true },
	),
	'trackingDomains.update': define(
		'PATCH',
		'/business/tracking-domains/{trackingDomainId}',
		{
			trackingDomainId: z.string(),
			body: z.strictObject({ isDefault: z.literal(true) }),
		},
		outputSchema129,
		{ body: true },
	),
	'trackingDomains.delete': define(
		'DELETE',
		'/business/tracking-domains/{trackingDomainId}',
		{ trackingDomainId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'trackingDomains.verifyTrackingDomain': define(
		'POST',
		'/business/tracking-domains/{trackingDomainId}/verify',
		{ trackingDomainId: z.string() },
		outputSchema129,
		{},
	),
	'agents.listAgentTypes': define(
		'GET',
		'/business/agents/signal-types',
		{},
		outputSchema130,
		{ read: true },
	),
	'agents.list': define(
		'GET',
		'/business/agents',
		{
			limit: z.int().min(1).max(100).optional(),
			pageNum: z.int().min(1).optional(),
		},
		outputSchema131,
		{ query: ['limit', 'pageNum'], read: true },
	),
	'agents.createWebMonitorAgent': define(
		'POST',
		'/business/agents/web-monitor',
		{ body: inputSchema132 },
		outputSchema133,
		{ body: true },
	),
	'agents.createPersonStartingNewJobAgent': define(
		'POST',
		'/business/agents/person-starting-new-job',
		{ body: inputSchema134 },
		outputSchema133,
		{ body: true },
	),
	'agents.createLinkedinPostsAgent': define(
		'POST',
		'/business/agents/linkedin-posts',
		{ body: inputSchema135 },
		outputSchema133,
		{ body: true },
	),
	'agents.createPersonDiscoveryViaFiltersAgent': define(
		'POST',
		'/business/agents/person-discovery-via-filters',
		{ body: inputSchema136 },
		outputSchema133,
		{ body: true },
	),
	'agents.createJobPostingsAgent': define(
		'POST',
		'/business/agents/job-postings',
		{ body: inputSchema137 },
		outputSchema133,
		{ body: true },
	),
	'agents.createJobPostingInLocationAgent': define(
		'POST',
		'/business/agents/job-posting-in-location',
		{ body: inputSchema138 },
		outputSchema133,
		{ body: true },
	),
	'agents.createFirstPersonHiredInCompanyDepartmentAgent': define(
		'POST',
		'/business/agents/first-person-hired-in-company-department',
		{ body: inputSchema139 },
		outputSchema133,
		{ body: true },
	),
	'agents.createFirstPersonHiredInternationallyAgent': define(
		'POST',
		'/business/agents/first-person-hired-internationally',
		{ body: inputSchema140 },
		outputSchema133,
		{ body: true },
	),
	'agents.createCompanyHeadcountGrowthAgent': define(
		'POST',
		'/business/agents/company-headcount-growth',
		{ body: inputSchema141 },
		outputSchema133,
		{ body: true },
	),
	'agents.createCompanyHeadcountGrowthOverBaselineAgent': define(
		'POST',
		'/business/agents/company-headcount-growth-over-baseline',
		{ body: inputSchema142 },
		outputSchema133,
		{ body: true },
	),
	'agents.createCompanyDepartmentHeadcountAgent': define(
		'POST',
		'/business/agents/company-department-headcount',
		{ body: inputSchema143 },
		outputSchema133,
		{ body: true },
	),
	'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent': define(
		'POST',
		'/business/agents/company-employee-job-location-in-two-countries',
		{ body: inputSchema140 },
		outputSchema133,
		{ body: true },
	),
	'agents.createFundingAnnouncementsAgent': define(
		'POST',
		'/business/agents/funding-announcements',
		{ body: inputSchema144 },
		outputSchema133,
		{ body: true },
	),
	'agents.createPeopleWatcherAgent': define(
		'POST',
		'/business/agents/people-watcher',
		{ body: inputSchema145 },
		outputSchema133,
		{ body: true },
	),
	'agents.createCompaniesWatcherAgent': define(
		'POST',
		'/business/agents/companies-watcher',
		{ body: inputSchema146 },
		outputSchema133,
		{ body: true },
	),
	'agents.createJobChangesWatcherAgent': define(
		'POST',
		'/business/agents/job-changes-watcher',
		{ body: inputSchema147 },
		outputSchema133,
		{ body: true },
	),
	'agents.createLinkedinProfileAgent': define(
		'POST',
		'/business/agents/linkedin-profile',
		{ body: inputSchema148 },
		outputSchema133,
		{ body: true },
	),
	'agents.createLinkedinPostAgent': define(
		'POST',
		'/business/agents/linkedin-post',
		{ body: inputSchema149 },
		outputSchema133,
		{ body: true },
	),
	'agents.autocompleteAgentField': define(
		'GET',
		'/business/agents/autocomplete',
		{
			field: z.enum(['region', 'industry', 'title', 'school']),
			q: z.string().min(1).max(200),
		},
		z.looseObject({
			field: z.string().nullish(),
			suggestions: z.array(z.string()).nullish(),
		}),
		{ query: ['field', 'q'], read: true },
	),
	'agents.get': define(
		'GET',
		'/business/agents/{agentId}',
		{ agentId: z.string() },
		outputSchema150,
		{ read: true },
	),
	'agents.update': define(
		'PATCH',
		'/business/agents/{agentId}',
		{
			agentId: z.string(),
			body: z
				.union([
					inputSchema132.omit({ start: true }).partial(),
					inputSchema134.omit({ start: true }).partial(),
					inputSchema135.omit({ start: true }).partial(),
					inputSchema136.omit({ start: true }).partial(),
					inputSchema137.omit({ start: true }).partial(),
					inputSchema138.omit({ start: true }).partial(),
					inputSchema139.omit({ start: true }).partial(),
					inputSchema140.omit({ start: true }).partial(),
					inputSchema141.omit({ start: true }).partial(),
					inputSchema142.omit({ start: true }).partial(),
					inputSchema143.omit({ start: true }).partial(),
					inputSchema144.omit({ start: true }).partial(),
					inputSchema145.omit({ start: true }).partial(),
					inputSchema146.omit({ start: true }).partial(),
					inputSchema147.omit({ start: true }).partial(),
					inputSchema148.omit({ start: true }).partial(),
					inputSchema149.omit({ start: true }).partial(),
				])
				.refine((config) => Object.keys(config).length > 0),
		},
		outputSchema150,
		{ body: true },
	),
	'agents.delete': define(
		'DELETE',
		'/business/agents/{agentId}',
		{ agentId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'agents.activateAgent': define(
		'POST',
		'/business/agents/{agentId}/activate',
		{ agentId: z.string() },
		outputSchema150,
		{},
	),
	'agents.pauseAgent': define(
		'POST',
		'/business/agents/{agentId}/stop',
		{ agentId: z.string() },
		outputSchema150,
		{},
	),
	'agents.duplicateAgent': define(
		'POST',
		'/business/agents/{agentId}/duplicate',
		{ agentId: z.string() },
		outputSchema150,
		{},
	),
	'research.listResearchProviders': define(
		'GET',
		'/business/research/providers',
		{},
		outputSchema151,
		{ read: true },
	),
	'research.startResearchRun': define(
		'POST',
		'/business/research/runs',
		{
			body: z.strictObject({
				prompt: z.string().min(4).max(2000),
				effort: z.enum(['low', 'medium', 'high']).optional(),
			}),
		},
		z.looseObject({
			run: z
				.looseObject({
					runId: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'research.listResearchRuns': define(
		'GET',
		'/business/research/runs',
		{},
		outputSchema152,
		{ read: true },
	),
	'research.getResearchRun': define(
		'GET',
		'/business/research/runs/{runId}',
		{ runId: z.string() },
		outputSchema153,
		{ read: true },
	),
	'research.listResearchRunEvents': define(
		'GET',
		'/business/research/runs/{runId}/events',
		{
			runId: z.string(),
			sinceSeq: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
		},
		outputSchema154,
		{ query: ['sinceSeq', 'limit'], read: true },
	),
	'research.cancelResearchRun': define(
		'POST',
		'/business/research/runs/{runId}/cancel',
		{ runId: z.string() },
		z.looseObject({
			run: z
				.looseObject({
					runId: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'companies.getCompanyFilterOptions': define(
		'GET',
		'/business/companies/filter-options',
		{ field: inputSchema155.optional() },
		outputSchema156,
		{ query: ['field'], read: true },
	),
	'companies.autocompleteCompanySearchField': define(
		'GET',
		'/business/companies/autocomplete',
		{
			field: z.enum(['company', 'location', 'state']),
			q: z.string().min(2).max(200),
			orgType: z.enum(['investor']).optional(),
			countries: z.string().max(1000).optional(),
			excludedCountries: z.string().max(1000).optional(),
		},
		outputSchema157,
		{
			query: ['field', 'q', 'orgType', 'countries', 'excludedCountries'],
			read: true,
		},
	),
	'companies.searchCompanies': define(
		'POST',
		'/business/companies/search',
		{ body: inputSchema158 },
		outputSchema159,
		{ body: true },
	),
	'companies.saveCompanySearchToList': define(
		'POST',
		'/business/companies/search/save-to-list',
		{ body: inputSchema160 },
		z.looseObject({ listIds: z.array(z.string()).nullish() }),
		{ body: true },
	),
	'companies.saveSelectedCompaniesToList': define(
		'POST',
		'/business/companies/save-selected-to-list',
		{ body: inputSchema161 },
		outputSchema162,
		{ body: true },
	),
	'savedSearches.list': define(
		'GET',
		'/business/saved-searches',
		{ type: z.enum(['people', 'company']).optional() },
		outputSchema163,
		{ query: ['type'], read: true },
	),
	'savedSearches.createSavedSearch': define(
		'POST',
		'/business/saved-searches',
		{ body: inputSchema164 },
		outputSchema165,
		{ body: true },
	),
	'savedSearches.getSavedSearch': define(
		'GET',
		'/business/saved-searches/{savedSearchId}',
		{ savedSearchId: z.string() },
		outputSchema165,
		{ read: true },
	),
	'savedSearches.updateSavedSearch': define(
		'PATCH',
		'/business/saved-searches/{savedSearchId}',
		{
			savedSearchId: z.string(),
			body: inputSchema164.pick({ title: true, filters: true }).partial(),
		},
		outputSchema165,
		{ body: true },
	),
	'savedSearches.deleteSavedSearch': define(
		'DELETE',
		'/business/saved-searches/{savedSearchId}',
		{ savedSearchId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'savedSearches.runSavedSearch': define(
		'POST',
		'/business/saved-searches/{savedSearchId}/run',
		{
			savedSearchId: z.string(),
			body: z.strictObject({
				size: z.int().min(1).max(100).optional(),
				scrollToken: z.string().optional(),
				linkedinUrl: z.string().optional(),
			}),
		},
		outputSchema166,
		{ body: true },
	),
	'folders.list': define(
		'GET',
		'/business/folders',
		{ type: z.enum(['contactList', 'companyList', 'campaign', 'agent']) },
		outputSchema167,
		{ query: ['type'], read: true },
	),
	'folders.create': define(
		'POST',
		'/business/folders',
		{
			body: z.strictObject({
				name: z.string().min(1).max(120),
				type: z
					.enum(['contactList', 'companyList', 'campaign', 'agent'])
					.optional(),
			}),
		},
		outputSchema168,
		{ body: true },
	),
	'folders.renameFolder': define(
		'PATCH',
		'/business/folders/{folderId}',
		{
			folderId: z.string(),
			type: z
				.enum(['contactList', 'companyList', 'campaign', 'agent'])
				.optional(),
			body: z.strictObject({ name: z.string().min(1).max(120) }),
		},
		z.looseObject({
			folder: z
				.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
		}),
		{ query: ['type'], body: true },
	),
	'folders.delete': define(
		'DELETE',
		'/business/folders/{folderId}',
		{
			folderId: z.string(),
			type: z
				.enum(['contactList', 'companyList', 'campaign', 'agent'])
				.optional(),
		},
		ack,
		{ query: ['type'], emptyStatus: 204 },
	),
	'exclusions.list': define(
		'GET',
		'/business/exclusions',
		{},
		outputSchema169,
		{ read: true },
	),
	'exclusions.create': define(
		'POST',
		'/business/exclusions',
		{ body: z.strictObject({ listId: z.string() }) },
		outputSchema170,
		{ body: true },
	),
	'exclusions.delete': define(
		'DELETE',
		'/business/exclusions/{exclusionId}',
		{ exclusionId: z.string() },
		ack,
		{ emptyStatus: 204 },
	),
	'contacts.resolveContactByLinkedinUrl': define(
		'POST',
		'/business/contacts/resolve',
		{ body: z.strictObject({ linkedinUrl: z.string().max(500) }) },
		z.looseObject({ contactId: z.string().nullish() }),
		{ body: true, read: true },
	),
	'contacts.enrichContact': define(
		'POST',
		'/business/contacts/enrich',
		{ body: inputSchema171 },
		outputSchema172,
		{ body: true, long: true },
	),
	'contacts.startContactEnrichmentJob': define(
		'POST',
		'/business/contacts/enrich-jobs',
		{ body: inputSchema173 },
		outputSchema174,
		{ body: true },
	),
	'contacts.get': define(
		'GET',
		'/business/contacts/{contactId}',
		{ contactId: z.string() },
		outputSchema175,
		{ read: true },
	),
	'contacts.update': define(
		'PATCH',
		'/business/contacts/{contactId}',
		{
			contactId: z.string(),
			body: z.strictObject({
				primaryEmail: z.email().max(320).optional(),
				primaryPhone: z.string().min(3).max(32).optional(),
			}),
		},
		outputSchema176,
		{ body: true },
	),
	'contacts.listContactActivities': define(
		'GET',
		'/business/contacts/{contactId}/activities',
		{
			contactId: z.string(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(500).optional(),
		},
		outputSchema177,
		{ query: ['limit', 'cursor'], read: true },
	),
	'contacts.addContactEmail': define(
		'POST',
		'/business/contacts/{contactId}/emails',
		{
			contactId: z.string(),
			body: z.strictObject({
				email: z.email().max(320),
				isPersonal: z.boolean().optional(),
			}),
		},
		outputSchema178,
		{ body: true },
	),
	'contacts.removeContactEmail': define(
		'DELETE',
		'/business/contacts/{contactId}/emails',
		{
			contactId: z.string(),
			body: z.strictObject({ email: z.email().max(320) }),
		},
		outputSchema178,
		{ body: true },
	),
	'contacts.addContactPhone': define(
		'POST',
		'/business/contacts/{contactId}/phones',
		{
			contactId: z.string(),
			body: z.strictObject({ phoneNumber: z.string() }),
		},
		outputSchema179,
		{ body: true },
	),
	'contacts.removeContactPhone': define(
		'DELETE',
		'/business/contacts/{contactId}/phones',
		{
			contactId: z.string(),
			body: z.strictObject({ phoneNumber: z.string() }),
		},
		outputSchema179,
		{ body: true },
	),
	'contacts.rateContactEmail': define(
		'POST',
		'/business/contacts/{contactId}/email-feedback',
		{
			contactId: z.string(),
			body: z.strictObject({
				email: z.email().max(320),
				rating: z.enum(['good', 'bad']),
			}),
		},
		z.looseObject({
			feedback: z
				.looseObject({
					email: z.string().nullish(),
					rating: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'contacts.rateContactPhone': define(
		'POST',
		'/business/contacts/{contactId}/phone-feedback',
		{
			contactId: z.string(),
			body: z.strictObject({
				phoneNumber: z.string().min(1).max(100),
				rating: z.enum(['good', 'bad']),
			}),
		},
		z.looseObject({
			feedback: z
				.looseObject({
					phoneNumber: z.string().nullish(),
					rating: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'contacts.startDedupeScan': define(
		'POST',
		'/business/contacts/dedupe-scan',
		{ body: inputSchema180 },
		z.looseObject({ jobId: z.string().nullish() }),
		{ body: true },
	),
	'contacts.startDedupeMerge': define(
		'POST',
		'/business/contacts/dedupe-merge',
		{
			body: z.strictObject({
				scanJobId: z.string(),
				groupIds: z.array(z.string()).min(1).max(200).optional(),
			}),
		},
		z.looseObject({ jobId: z.string().nullish() }),
		{ body: true },
	),
	'contacts.getDedupeJob': define(
		'GET',
		'/business/contacts/dedupe-jobs/{jobId}',
		{
			jobId: z.string(),
			pageNum: z.int().min(1).optional(),
			limit: z.int().min(1).max(200).optional(),
		},
		outputSchema181,
		{ query: ['pageNum', 'limit'], read: true },
	),
} as const;
export const endpoints = {
	lists: {
		list: operations['lists.list'].endpoint,
		create: operations['lists.create'].endpoint,
		get: operations['lists.get'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		copyListRows: operations['lists.copyListRows'].endpoint,
		deriveCompanyList: operations['lists.deriveCompanyList'].endpoint,
		getListFilterValues: operations['lists.getListFilterValues'].endpoint,
		listListRows: operations['lists.listListRows'].endpoint,
		addListMembers: operations['lists.addListMembers'].endpoint,
		removeListMembers: operations['lists.removeListMembers'].endpoint,
		uploadListContacts: operations['lists.uploadListContacts'].endpoint,
		listListColumns: operations['lists.listListColumns'].endpoint,
		createListColumn: operations['lists.createListColumn'].endpoint,
		deleteListColumn: operations['lists.deleteListColumn'].endpoint,
		getSmartColumnCellProvenance:
			operations['lists.getSmartColumnCellProvenance'].endpoint,
		updateColumnValues: operations['lists.updateColumnValues'].endpoint,
		enrichList: operations['lists.enrichList'].endpoint,
		enrichListRow: operations['lists.enrichListRow'].endpoint,
		pushListToCrm: operations['lists.pushListToCrm'].endpoint,
		exportList: operations['lists.exportList'].endpoint,
	},
	smartColumns: {
		createSmartColumn: operations['smartColumns.createSmartColumn'].endpoint,
		getSmartColumnJobStatus:
			operations['smartColumns.getSmartColumnJobStatus'].endpoint,
		getSmartColumn: operations['smartColumns.getSmartColumn'].endpoint,
		updateSmartColumn: operations['smartColumns.updateSmartColumn'].endpoint,
		rerunSmartColumn: operations['smartColumns.rerunSmartColumn'].endpoint,
	},
	exports: {
		download: operations['exports.download'].endpoint,
		get: operations['exports.get'].endpoint,
	},
	campaigns: {
		create: operations['campaigns.create'].endpoint,
		list: operations['campaigns.list'].endpoint,
		get: operations['campaigns.get'].endpoint,
		update: operations['campaigns.update'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		approveCampaign: operations['campaigns.approveCampaign'].endpoint,
		getCampaignReadiness: operations['campaigns.getCampaignReadiness'].endpoint,
		stopCampaign: operations['campaigns.stopCampaign'].endpoint,
		duplicateCampaign: operations['campaigns.duplicateCampaign'].endpoint,
		listCampaignVariables:
			operations['campaigns.listCampaignVariables'].endpoint,
		getCampaignStats: operations['campaigns.getCampaignStats'].endpoint,
		listCampaignLeads: operations['campaigns.listCampaignLeads'].endpoint,
		exportCampaignLeads: operations['campaigns.exportCampaignLeads'].endpoint,
		removeCampaignLead: operations['campaigns.removeCampaignLead'].endpoint,
		stopCampaignLead: operations['campaigns.stopCampaignLead'].endpoint,
		resumeCampaignLead: operations['campaigns.resumeCampaignLead'].endpoint,
		addCampaignList: operations['campaigns.addCampaignList'].endpoint,
		addCampaignContacts: operations['campaigns.addCampaignContacts'].endpoint,
		stopContactInCampaigns:
			operations['campaigns.stopContactInCampaigns'].endpoint,
		getCampaignSplitResults:
			operations['campaigns.getCampaignSplitResults'].endpoint,
		listScheduledSends: operations['campaigns.listScheduledSends'].endpoint,
		regenerateScheduledSends:
			operations['campaigns.regenerateScheduledSends'].endpoint,
	},
	campaignSteps: {
		listCampaignSteps: operations['campaignSteps.listCampaignSteps'].endpoint,
		createCampaignStep: operations['campaignSteps.createCampaignStep'].endpoint,
		updateCampaignStep: operations['campaignSteps.updateCampaignStep'].endpoint,
		deleteCampaignStep: operations['campaignSteps.deleteCampaignStep'].endpoint,
		copyCampaignSplitArm:
			operations['campaignSteps.copyCampaignSplitArm'].endpoint,
		generateCampaignStepPreview:
			operations['campaignSteps.generateCampaignStepPreview'].endpoint,
		sendCampaignStepTestEmail:
			operations['campaignSteps.sendCampaignStepTestEmail'].endpoint,
		regenerateCampaignStepTopics:
			operations['campaignSteps.regenerateCampaignStepTopics'].endpoint,
	},
	knowledgeHubs: {
		list: operations['knowledgeHubs.list'].endpoint,
		create: operations['knowledgeHubs.create'].endpoint,
		setDefaultKnowledgeHub:
			operations['knowledgeHubs.setDefaultKnowledgeHub'].endpoint,
		listLearnedFacts: operations['knowledgeHubs.listLearnedFacts'].endpoint,
		updateLearnedFact: operations['knowledgeHubs.updateLearnedFact'].endpoint,
		deleteLearnedFact: operations['knowledgeHubs.deleteLearnedFact'].endpoint,
		get: operations['knowledgeHubs.get'].endpoint,
		update: operations['knowledgeHubs.update'].endpoint,
		delete: operations['knowledgeHubs.delete'].endpoint,
		refreshKnowledgeHubWebsite:
			operations['knowledgeHubs.refreshKnowledgeHubWebsite'].endpoint,
		listKnowledgeHubPages:
			operations['knowledgeHubs.listKnowledgeHubPages'].endpoint,
		createKnowledgeHubPage:
			operations['knowledgeHubs.createKnowledgeHubPage'].endpoint,
		updateKnowledgeHubPage:
			operations['knowledgeHubs.updateKnowledgeHubPage'].endpoint,
		deleteKnowledgeHubPage:
			operations['knowledgeHubs.deleteKnowledgeHubPage'].endpoint,
		regenerateKnowledgeHubPage:
			operations['knowledgeHubs.regenerateKnowledgeHubPage'].endpoint,
		uploadKnowledgeHubAttachment:
			operations['knowledgeHubs.uploadKnowledgeHubAttachment'].endpoint,
		downloadAttachment: operations['knowledgeHubs.downloadAttachment'].endpoint,
		getKnowledgeHubAttachment:
			operations['knowledgeHubs.getKnowledgeHubAttachment'].endpoint,
		deleteKnowledgeHubAttachment:
			operations['knowledgeHubs.deleteKnowledgeHubAttachment'].endpoint,
	},
	imports: {
		uploadLarge: operations['imports.uploadLarge'].endpoint,
		create: operations['imports.create'].endpoint,
		parseFile: operations['imports.parseFile'].endpoint,
		commitImport: operations['imports.commitImport'].endpoint,
	},
	analytics: {
		getCampaignAnalytics: operations['analytics.getCampaignAnalytics'].endpoint,
		getDialerAnalytics: operations['analytics.getDialerAnalytics'].endpoint,
		getEnrichmentAnalytics:
			operations['analytics.getEnrichmentAnalytics'].endpoint,
		getWebsiteIntentAnalytics:
			operations['analytics.getWebsiteIntentAnalytics'].endpoint,
		getAgentAnalytics: operations['analytics.getAgentAnalytics'].endpoint,
	},
	websiteVisitors: {
		list: operations['websiteVisitors.list'].endpoint,
	},
	websiteTracking: {
		get: operations['websiteTracking.get'].endpoint,
		update: operations['websiteTracking.update'].endpoint,
	},
	linkedin: {
		getLinkedinConnectionStatus:
			operations['linkedin.getLinkedinConnectionStatus'].endpoint,
		listLinkedinInvitations:
			operations['linkedin.listLinkedinInvitations'].endpoint,
		sendLinkedinInvitation:
			operations['linkedin.sendLinkedinInvitation'].endpoint,
		listLinkedinConnections:
			operations['linkedin.listLinkedinConnections'].endpoint,
		listLinkedinChats: operations['linkedin.listLinkedinChats'].endpoint,
		getLinkedinChat: operations['linkedin.getLinkedinChat'].endpoint,
	},
	conversations: {
		list: operations['conversations.list'].endpoint,
		bulkUpdateConversations:
			operations['conversations.bulkUpdateConversations'].endpoint,
		countConversations: operations['conversations.countConversations'].endpoint,
		get: operations['conversations.get'].endpoint,
		update: operations['conversations.update'].endpoint,
		replyToConversation:
			operations['conversations.replyToConversation'].endpoint,
	},
	messages: {
		sendMessage: operations['messages.sendMessage'].endpoint,
		cancelScheduledEmails:
			operations['messages.cancelScheduledEmails'].endpoint,
	},
	accounts: {
		list: operations['accounts.list'].endpoint,
		getSendingAccount: operations['accounts.getSendingAccount'].endpoint,
		updateSendingAccount: operations['accounts.updateSendingAccount'].endpoint,
		disconnectSendingAccount:
			operations['accounts.disconnectSendingAccount'].endpoint,
		connectSmtpMailbox: operations['accounts.connectSmtpMailbox'].endpoint,
		importSmtpMailboxes: operations['accounts.importSmtpMailboxes'].endpoint,
		getSmtpMailboxImportStatus:
			operations['accounts.getSmtpMailboxImportStatus'].endpoint,
		pauseMailbox: operations['accounts.pauseMailbox'].endpoint,
		resumeMailbox: operations['accounts.resumeMailbox'].endpoint,
		startMailboxWarmup: operations['accounts.startMailboxWarmup'].endpoint,
		pauseMailboxWarmup: operations['accounts.pauseMailboxWarmup'].endpoint,
	},
	team: {
		listTeamMembers: operations['team.listTeamMembers'].endpoint,
	},
	writingStyles: {
		list: operations['writingStyles.list'].endpoint,
	},
	integrations: {
		list: operations['integrations.list'].endpoint,
	},
	jobs: {
		get: operations['jobs.get'].endpoint,
		cancelJob: operations['jobs.cancelJob'].endpoint,
		resumeJob: operations['jobs.resumeJob'].endpoint,
	},
	account: {
		getCreditsUsage: operations['account.getCreditsUsage'].endpoint,
		getMe: operations['account.getMe'].endpoint,
		getCredits: operations['account.getCredits'].endpoint,
	},
	pricing: {
		getDataPricing: operations['pricing.getDataPricing'].endpoint,
	},
	people: {
		countPeople: operations['people.countPeople'].endpoint,
		findPersonEmail: operations['people.findPersonEmail'].endpoint,
		findPersonPhone: operations['people.findPersonPhone'].endpoint,
		findPersonByEmail: operations['people.findPersonByEmail'].endpoint,
		findPersonByPhone: operations['people.findPersonByPhone'].endpoint,
		startPeopleEnrichJob: operations['people.startPeopleEnrichJob'].endpoint,
		getPeopleEnrichJob: operations['people.getPeopleEnrichJob'].endpoint,
	},
	companies: {
		countCompanies: operations['companies.countCompanies'].endpoint,
		resolveCompany: operations['companies.resolveCompany'].endpoint,
		listCompanyPeople: operations['companies.listCompanyPeople'].endpoint,
		getCompanyFilterOptions:
			operations['companies.getCompanyFilterOptions'].endpoint,
		autocompleteCompanySearchField:
			operations['companies.autocompleteCompanySearchField'].endpoint,
		searchCompanies: operations['companies.searchCompanies'].endpoint,
		saveCompanySearchToList:
			operations['companies.saveCompanySearchToList'].endpoint,
		saveSelectedCompaniesToList:
			operations['companies.saveSelectedCompaniesToList'].endpoint,
	},
	emails: {
		verifyEmail: operations['emails.verifyEmail'].endpoint,
		startEmailVerifyJob: operations['emails.startEmailVerifyJob'].endpoint,
		getEmailVerifyJob: operations['emails.getEmailVerifyJob'].endpoint,
	},
	prospects: {
		getProspectFilterOptions:
			operations['prospects.getProspectFilterOptions'].endpoint,
		autocompleteProspectSearchField:
			operations['prospects.autocompleteProspectSearchField'].endpoint,
		searchProspects: operations['prospects.searchProspects'].endpoint,
		saveProspectSearchToList:
			operations['prospects.saveProspectSearchToList'].endpoint,
		savePeopleToList: operations['prospects.savePeopleToList'].endpoint,
	},
	scheduledSends: {
		update: operations['scheduledSends.update'].endpoint,
		skipScheduledSend: operations['scheduledSends.skipScheduledSend'].endpoint,
		approveScheduledSends:
			operations['scheduledSends.approveScheduledSends'].endpoint,
		declineScheduledSends:
			operations['scheduledSends.declineScheduledSends'].endpoint,
	},
	campaignTemplates: {
		list: operations['campaignTemplates.list'].endpoint,
		create: operations['campaignTemplates.create'].endpoint,
		delete: operations['campaignTemplates.delete'].endpoint,
	},
	trackingDomains: {
		list: operations['trackingDomains.list'].endpoint,
		create: operations['trackingDomains.create'].endpoint,
		update: operations['trackingDomains.update'].endpoint,
		delete: operations['trackingDomains.delete'].endpoint,
		verifyTrackingDomain:
			operations['trackingDomains.verifyTrackingDomain'].endpoint,
	},
	agents: {
		listAgentTypes: operations['agents.listAgentTypes'].endpoint,
		list: operations['agents.list'].endpoint,
		createWebMonitorAgent: operations['agents.createWebMonitorAgent'].endpoint,
		createPersonStartingNewJobAgent:
			operations['agents.createPersonStartingNewJobAgent'].endpoint,
		createLinkedinPostsAgent:
			operations['agents.createLinkedinPostsAgent'].endpoint,
		createPersonDiscoveryViaFiltersAgent:
			operations['agents.createPersonDiscoveryViaFiltersAgent'].endpoint,
		createJobPostingsAgent:
			operations['agents.createJobPostingsAgent'].endpoint,
		createJobPostingInLocationAgent:
			operations['agents.createJobPostingInLocationAgent'].endpoint,
		createFirstPersonHiredInCompanyDepartmentAgent:
			operations['agents.createFirstPersonHiredInCompanyDepartmentAgent']
				.endpoint,
		createFirstPersonHiredInternationallyAgent:
			operations['agents.createFirstPersonHiredInternationallyAgent'].endpoint,
		createCompanyHeadcountGrowthAgent:
			operations['agents.createCompanyHeadcountGrowthAgent'].endpoint,
		createCompanyHeadcountGrowthOverBaselineAgent:
			operations['agents.createCompanyHeadcountGrowthOverBaselineAgent']
				.endpoint,
		createCompanyDepartmentHeadcountAgent:
			operations['agents.createCompanyDepartmentHeadcountAgent'].endpoint,
		createCompanyEmployeeJobLocationInTwoCountriesAgent:
			operations['agents.createCompanyEmployeeJobLocationInTwoCountriesAgent']
				.endpoint,
		createFundingAnnouncementsAgent:
			operations['agents.createFundingAnnouncementsAgent'].endpoint,
		createPeopleWatcherAgent:
			operations['agents.createPeopleWatcherAgent'].endpoint,
		createCompaniesWatcherAgent:
			operations['agents.createCompaniesWatcherAgent'].endpoint,
		createJobChangesWatcherAgent:
			operations['agents.createJobChangesWatcherAgent'].endpoint,
		createLinkedinProfileAgent:
			operations['agents.createLinkedinProfileAgent'].endpoint,
		createLinkedinPostAgent:
			operations['agents.createLinkedinPostAgent'].endpoint,
		autocompleteAgentField:
			operations['agents.autocompleteAgentField'].endpoint,
		get: operations['agents.get'].endpoint,
		update: operations['agents.update'].endpoint,
		delete: operations['agents.delete'].endpoint,
		activateAgent: operations['agents.activateAgent'].endpoint,
		pauseAgent: operations['agents.pauseAgent'].endpoint,
		duplicateAgent: operations['agents.duplicateAgent'].endpoint,
	},
	research: {
		listResearchProviders:
			operations['research.listResearchProviders'].endpoint,
		startResearchRun: operations['research.startResearchRun'].endpoint,
		listResearchRuns: operations['research.listResearchRuns'].endpoint,
		getResearchRun: operations['research.getResearchRun'].endpoint,
		listResearchRunEvents:
			operations['research.listResearchRunEvents'].endpoint,
		cancelResearchRun: operations['research.cancelResearchRun'].endpoint,
	},
	savedSearches: {
		list: operations['savedSearches.list'].endpoint,
		createSavedSearch: operations['savedSearches.createSavedSearch'].endpoint,
		getSavedSearch: operations['savedSearches.getSavedSearch'].endpoint,
		updateSavedSearch: operations['savedSearches.updateSavedSearch'].endpoint,
		deleteSavedSearch: operations['savedSearches.deleteSavedSearch'].endpoint,
		runSavedSearch: operations['savedSearches.runSavedSearch'].endpoint,
	},
	folders: {
		list: operations['folders.list'].endpoint,
		create: operations['folders.create'].endpoint,
		renameFolder: operations['folders.renameFolder'].endpoint,
		delete: operations['folders.delete'].endpoint,
	},
	exclusions: {
		list: operations['exclusions.list'].endpoint,
		create: operations['exclusions.create'].endpoint,
		delete: operations['exclusions.delete'].endpoint,
	},
	contacts: {
		resolveContactByLinkedinUrl:
			operations['contacts.resolveContactByLinkedinUrl'].endpoint,
		enrichContact: operations['contacts.enrichContact'].endpoint,
		startContactEnrichmentJob:
			operations['contacts.startContactEnrichmentJob'].endpoint,
		get: operations['contacts.get'].endpoint,
		update: operations['contacts.update'].endpoint,
		listContactActivities:
			operations['contacts.listContactActivities'].endpoint,
		addContactEmail: operations['contacts.addContactEmail'].endpoint,
		removeContactEmail: operations['contacts.removeContactEmail'].endpoint,
		addContactPhone: operations['contacts.addContactPhone'].endpoint,
		removeContactPhone: operations['contacts.removeContactPhone'].endpoint,
		rateContactEmail: operations['contacts.rateContactEmail'].endpoint,
		rateContactPhone: operations['contacts.rateContactPhone'].endpoint,
		startDedupeScan: operations['contacts.startDedupeScan'].endpoint,
		startDedupeMerge: operations['contacts.startDedupeMerge'].endpoint,
		getDedupeJob: operations['contacts.getDedupeJob'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'lists.list': {
		input: operations['lists.list'].input,
		output: operations['lists.list'].output,
	},
	'lists.create': {
		input: operations['lists.create'].input,
		output: operations['lists.create'].output,
	},
	'lists.get': {
		input: operations['lists.get'].input,
		output: operations['lists.get'].output,
	},
	'lists.update': {
		input: operations['lists.update'].input,
		output: operations['lists.update'].output,
	},
	'lists.delete': {
		input: operations['lists.delete'].input,
		output: operations['lists.delete'].output,
	},
	'lists.copyListRows': {
		input: operations['lists.copyListRows'].input,
		output: operations['lists.copyListRows'].output,
	},
	'lists.deriveCompanyList': {
		input: operations['lists.deriveCompanyList'].input,
		output: operations['lists.deriveCompanyList'].output,
	},
	'lists.getListFilterValues': {
		input: operations['lists.getListFilterValues'].input,
		output: operations['lists.getListFilterValues'].output,
	},
	'lists.listListRows': {
		input: operations['lists.listListRows'].input,
		output: operations['lists.listListRows'].output,
	},
	'lists.addListMembers': {
		input: operations['lists.addListMembers'].input,
		output: operations['lists.addListMembers'].output,
	},
	'lists.removeListMembers': {
		input: operations['lists.removeListMembers'].input,
		output: operations['lists.removeListMembers'].output,
	},
	'lists.uploadListContacts': {
		input: operations['lists.uploadListContacts'].input,
		output: operations['lists.uploadListContacts'].output,
	},
	'lists.listListColumns': {
		input: operations['lists.listListColumns'].input,
		output: operations['lists.listListColumns'].output,
	},
	'lists.createListColumn': {
		input: operations['lists.createListColumn'].input,
		output: operations['lists.createListColumn'].output,
	},
	'lists.deleteListColumn': {
		input: operations['lists.deleteListColumn'].input,
		output: operations['lists.deleteListColumn'].output,
	},
	'smartColumns.createSmartColumn': {
		input: operations['smartColumns.createSmartColumn'].input,
		output: operations['smartColumns.createSmartColumn'].output,
	},
	'smartColumns.getSmartColumnJobStatus': {
		input: operations['smartColumns.getSmartColumnJobStatus'].input,
		output: operations['smartColumns.getSmartColumnJobStatus'].output,
	},
	'smartColumns.getSmartColumn': {
		input: operations['smartColumns.getSmartColumn'].input,
		output: operations['smartColumns.getSmartColumn'].output,
	},
	'smartColumns.updateSmartColumn': {
		input: operations['smartColumns.updateSmartColumn'].input,
		output: operations['smartColumns.updateSmartColumn'].output,
	},
	'smartColumns.rerunSmartColumn': {
		input: operations['smartColumns.rerunSmartColumn'].input,
		output: operations['smartColumns.rerunSmartColumn'].output,
	},
	'lists.getSmartColumnCellProvenance': {
		input: operations['lists.getSmartColumnCellProvenance'].input,
		output: operations['lists.getSmartColumnCellProvenance'].output,
	},
	'lists.updateColumnValues': {
		input: operations['lists.updateColumnValues'].input,
		output: operations['lists.updateColumnValues'].output,
	},
	'lists.enrichList': {
		input: operations['lists.enrichList'].input,
		output: operations['lists.enrichList'].output,
	},
	'lists.enrichListRow': {
		input: operations['lists.enrichListRow'].input,
		output: operations['lists.enrichListRow'].output,
	},
	'lists.pushListToCrm': {
		input: operations['lists.pushListToCrm'].input,
		output: operations['lists.pushListToCrm'].output,
	},
	'lists.exportList': {
		input: operations['lists.exportList'].input,
		output: operations['lists.exportList'].output,
	},
	'exports.download': {
		input: operations['exports.download'].input,
		output: operations['exports.download'].output,
	},
	'exports.get': {
		input: operations['exports.get'].input,
		output: operations['exports.get'].output,
	},
	'campaigns.create': {
		input: operations['campaigns.create'].input,
		output: operations['campaigns.create'].output,
	},
	'campaigns.list': {
		input: operations['campaigns.list'].input,
		output: operations['campaigns.list'].output,
	},
	'campaigns.get': {
		input: operations['campaigns.get'].input,
		output: operations['campaigns.get'].output,
	},
	'campaigns.update': {
		input: operations['campaigns.update'].input,
		output: operations['campaigns.update'].output,
	},
	'campaigns.delete': {
		input: operations['campaigns.delete'].input,
		output: operations['campaigns.delete'].output,
	},
	'campaignSteps.listCampaignSteps': {
		input: operations['campaignSteps.listCampaignSteps'].input,
		output: operations['campaignSteps.listCampaignSteps'].output,
	},
	'campaignSteps.createCampaignStep': {
		input: operations['campaignSteps.createCampaignStep'].input,
		output: operations['campaignSteps.createCampaignStep'].output,
	},
	'campaignSteps.updateCampaignStep': {
		input: operations['campaignSteps.updateCampaignStep'].input,
		output: operations['campaignSteps.updateCampaignStep'].output,
	},
	'campaignSteps.deleteCampaignStep': {
		input: operations['campaignSteps.deleteCampaignStep'].input,
		output: operations['campaignSteps.deleteCampaignStep'].output,
	},
	'campaigns.approveCampaign': {
		input: operations['campaigns.approveCampaign'].input,
		output: operations['campaigns.approveCampaign'].output,
	},
	'campaigns.getCampaignReadiness': {
		input: operations['campaigns.getCampaignReadiness'].input,
		output: operations['campaigns.getCampaignReadiness'].output,
	},
	'knowledgeHubs.list': {
		input: operations['knowledgeHubs.list'].input,
		output: operations['knowledgeHubs.list'].output,
	},
	'knowledgeHubs.create': {
		input: operations['knowledgeHubs.create'].input,
		output: operations['knowledgeHubs.create'].output,
	},
	'knowledgeHubs.setDefaultKnowledgeHub': {
		input: operations['knowledgeHubs.setDefaultKnowledgeHub'].input,
		output: operations['knowledgeHubs.setDefaultKnowledgeHub'].output,
	},
	'knowledgeHubs.listLearnedFacts': {
		input: operations['knowledgeHubs.listLearnedFacts'].input,
		output: operations['knowledgeHubs.listLearnedFacts'].output,
	},
	'knowledgeHubs.updateLearnedFact': {
		input: operations['knowledgeHubs.updateLearnedFact'].input,
		output: operations['knowledgeHubs.updateLearnedFact'].output,
	},
	'knowledgeHubs.deleteLearnedFact': {
		input: operations['knowledgeHubs.deleteLearnedFact'].input,
		output: operations['knowledgeHubs.deleteLearnedFact'].output,
	},
	'knowledgeHubs.get': {
		input: operations['knowledgeHubs.get'].input,
		output: operations['knowledgeHubs.get'].output,
	},
	'knowledgeHubs.update': {
		input: operations['knowledgeHubs.update'].input,
		output: operations['knowledgeHubs.update'].output,
	},
	'knowledgeHubs.delete': {
		input: operations['knowledgeHubs.delete'].input,
		output: operations['knowledgeHubs.delete'].output,
	},
	'knowledgeHubs.refreshKnowledgeHubWebsite': {
		input: operations['knowledgeHubs.refreshKnowledgeHubWebsite'].input,
		output: operations['knowledgeHubs.refreshKnowledgeHubWebsite'].output,
	},
	'knowledgeHubs.listKnowledgeHubPages': {
		input: operations['knowledgeHubs.listKnowledgeHubPages'].input,
		output: operations['knowledgeHubs.listKnowledgeHubPages'].output,
	},
	'knowledgeHubs.createKnowledgeHubPage': {
		input: operations['knowledgeHubs.createKnowledgeHubPage'].input,
		output: operations['knowledgeHubs.createKnowledgeHubPage'].output,
	},
	'knowledgeHubs.updateKnowledgeHubPage': {
		input: operations['knowledgeHubs.updateKnowledgeHubPage'].input,
		output: operations['knowledgeHubs.updateKnowledgeHubPage'].output,
	},
	'knowledgeHubs.deleteKnowledgeHubPage': {
		input: operations['knowledgeHubs.deleteKnowledgeHubPage'].input,
		output: operations['knowledgeHubs.deleteKnowledgeHubPage'].output,
	},
	'knowledgeHubs.regenerateKnowledgeHubPage': {
		input: operations['knowledgeHubs.regenerateKnowledgeHubPage'].input,
		output: operations['knowledgeHubs.regenerateKnowledgeHubPage'].output,
	},
	'knowledgeHubs.uploadKnowledgeHubAttachment': {
		input: operations['knowledgeHubs.uploadKnowledgeHubAttachment'].input,
		output: operations['knowledgeHubs.uploadKnowledgeHubAttachment'].output,
	},
	'knowledgeHubs.downloadAttachment': {
		input: operations['knowledgeHubs.downloadAttachment'].input,
		output: operations['knowledgeHubs.downloadAttachment'].output,
	},
	'knowledgeHubs.getKnowledgeHubAttachment': {
		input: operations['knowledgeHubs.getKnowledgeHubAttachment'].input,
		output: operations['knowledgeHubs.getKnowledgeHubAttachment'].output,
	},
	'knowledgeHubs.deleteKnowledgeHubAttachment': {
		input: operations['knowledgeHubs.deleteKnowledgeHubAttachment'].input,
		output: operations['knowledgeHubs.deleteKnowledgeHubAttachment'].output,
	},
	'imports.uploadLarge': {
		input: operations['imports.uploadLarge'].input,
		output: operations['imports.uploadLarge'].output,
	},
	'imports.create': {
		input: operations['imports.create'].input,
		output: operations['imports.create'].output,
	},
	'imports.parseFile': {
		input: operations['imports.parseFile'].input,
		output: operations['imports.parseFile'].output,
	},
	'imports.commitImport': {
		input: operations['imports.commitImport'].input,
		output: operations['imports.commitImport'].output,
	},
	'analytics.getCampaignAnalytics': {
		input: operations['analytics.getCampaignAnalytics'].input,
		output: operations['analytics.getCampaignAnalytics'].output,
	},
	'analytics.getDialerAnalytics': {
		input: operations['analytics.getDialerAnalytics'].input,
		output: operations['analytics.getDialerAnalytics'].output,
	},
	'analytics.getEnrichmentAnalytics': {
		input: operations['analytics.getEnrichmentAnalytics'].input,
		output: operations['analytics.getEnrichmentAnalytics'].output,
	},
	'analytics.getWebsiteIntentAnalytics': {
		input: operations['analytics.getWebsiteIntentAnalytics'].input,
		output: operations['analytics.getWebsiteIntentAnalytics'].output,
	},
	'analytics.getAgentAnalytics': {
		input: operations['analytics.getAgentAnalytics'].input,
		output: operations['analytics.getAgentAnalytics'].output,
	},
	'websiteVisitors.list': {
		input: operations['websiteVisitors.list'].input,
		output: operations['websiteVisitors.list'].output,
	},
	'websiteTracking.get': {
		input: operations['websiteTracking.get'].input,
		output: operations['websiteTracking.get'].output,
	},
	'websiteTracking.update': {
		input: operations['websiteTracking.update'].input,
		output: operations['websiteTracking.update'].output,
	},
	'linkedin.getLinkedinConnectionStatus': {
		input: operations['linkedin.getLinkedinConnectionStatus'].input,
		output: operations['linkedin.getLinkedinConnectionStatus'].output,
	},
	'linkedin.listLinkedinInvitations': {
		input: operations['linkedin.listLinkedinInvitations'].input,
		output: operations['linkedin.listLinkedinInvitations'].output,
	},
	'linkedin.sendLinkedinInvitation': {
		input: operations['linkedin.sendLinkedinInvitation'].input,
		output: operations['linkedin.sendLinkedinInvitation'].output,
	},
	'linkedin.listLinkedinConnections': {
		input: operations['linkedin.listLinkedinConnections'].input,
		output: operations['linkedin.listLinkedinConnections'].output,
	},
	'linkedin.listLinkedinChats': {
		input: operations['linkedin.listLinkedinChats'].input,
		output: operations['linkedin.listLinkedinChats'].output,
	},
	'linkedin.getLinkedinChat': {
		input: operations['linkedin.getLinkedinChat'].input,
		output: operations['linkedin.getLinkedinChat'].output,
	},
	'conversations.list': {
		input: operations['conversations.list'].input,
		output: operations['conversations.list'].output,
	},
	'conversations.bulkUpdateConversations': {
		input: operations['conversations.bulkUpdateConversations'].input,
		output: operations['conversations.bulkUpdateConversations'].output,
	},
	'conversations.countConversations': {
		input: operations['conversations.countConversations'].input,
		output: operations['conversations.countConversations'].output,
	},
	'conversations.get': {
		input: operations['conversations.get'].input,
		output: operations['conversations.get'].output,
	},
	'conversations.update': {
		input: operations['conversations.update'].input,
		output: operations['conversations.update'].output,
	},
	'conversations.replyToConversation': {
		input: operations['conversations.replyToConversation'].input,
		output: operations['conversations.replyToConversation'].output,
	},
	'messages.sendMessage': {
		input: operations['messages.sendMessage'].input,
		output: operations['messages.sendMessage'].output,
	},
	'messages.cancelScheduledEmails': {
		input: operations['messages.cancelScheduledEmails'].input,
		output: operations['messages.cancelScheduledEmails'].output,
	},
	'accounts.list': {
		input: operations['accounts.list'].input,
		output: operations['accounts.list'].output,
	},
	'accounts.getSendingAccount': {
		input: operations['accounts.getSendingAccount'].input,
		output: operations['accounts.getSendingAccount'].output,
	},
	'accounts.updateSendingAccount': {
		input: operations['accounts.updateSendingAccount'].input,
		output: operations['accounts.updateSendingAccount'].output,
	},
	'accounts.disconnectSendingAccount': {
		input: operations['accounts.disconnectSendingAccount'].input,
		output: operations['accounts.disconnectSendingAccount'].output,
	},
	'accounts.connectSmtpMailbox': {
		input: operations['accounts.connectSmtpMailbox'].input,
		output: operations['accounts.connectSmtpMailbox'].output,
	},
	'accounts.importSmtpMailboxes': {
		input: operations['accounts.importSmtpMailboxes'].input,
		output: operations['accounts.importSmtpMailboxes'].output,
	},
	'accounts.getSmtpMailboxImportStatus': {
		input: operations['accounts.getSmtpMailboxImportStatus'].input,
		output: operations['accounts.getSmtpMailboxImportStatus'].output,
	},
	'accounts.pauseMailbox': {
		input: operations['accounts.pauseMailbox'].input,
		output: operations['accounts.pauseMailbox'].output,
	},
	'accounts.resumeMailbox': {
		input: operations['accounts.resumeMailbox'].input,
		output: operations['accounts.resumeMailbox'].output,
	},
	'accounts.startMailboxWarmup': {
		input: operations['accounts.startMailboxWarmup'].input,
		output: operations['accounts.startMailboxWarmup'].output,
	},
	'accounts.pauseMailboxWarmup': {
		input: operations['accounts.pauseMailboxWarmup'].input,
		output: operations['accounts.pauseMailboxWarmup'].output,
	},
	'team.listTeamMembers': {
		input: operations['team.listTeamMembers'].input,
		output: operations['team.listTeamMembers'].output,
	},
	'writingStyles.list': {
		input: operations['writingStyles.list'].input,
		output: operations['writingStyles.list'].output,
	},
	'integrations.list': {
		input: operations['integrations.list'].input,
		output: operations['integrations.list'].output,
	},
	'jobs.get': {
		input: operations['jobs.get'].input,
		output: operations['jobs.get'].output,
	},
	'jobs.cancelJob': {
		input: operations['jobs.cancelJob'].input,
		output: operations['jobs.cancelJob'].output,
	},
	'jobs.resumeJob': {
		input: operations['jobs.resumeJob'].input,
		output: operations['jobs.resumeJob'].output,
	},
	'account.getCreditsUsage': {
		input: operations['account.getCreditsUsage'].input,
		output: operations['account.getCreditsUsage'].output,
	},
	'account.getMe': {
		input: operations['account.getMe'].input,
		output: operations['account.getMe'].output,
	},
	'account.getCredits': {
		input: operations['account.getCredits'].input,
		output: operations['account.getCredits'].output,
	},
	'pricing.getDataPricing': {
		input: operations['pricing.getDataPricing'].input,
		output: operations['pricing.getDataPricing'].output,
	},
	'people.countPeople': {
		input: operations['people.countPeople'].input,
		output: operations['people.countPeople'].output,
	},
	'companies.countCompanies': {
		input: operations['companies.countCompanies'].input,
		output: operations['companies.countCompanies'].output,
	},
	'companies.resolveCompany': {
		input: operations['companies.resolveCompany'].input,
		output: operations['companies.resolveCompany'].output,
	},
	'companies.listCompanyPeople': {
		input: operations['companies.listCompanyPeople'].input,
		output: operations['companies.listCompanyPeople'].output,
	},
	'people.findPersonEmail': {
		input: operations['people.findPersonEmail'].input,
		output: operations['people.findPersonEmail'].output,
	},
	'people.findPersonPhone': {
		input: operations['people.findPersonPhone'].input,
		output: operations['people.findPersonPhone'].output,
	},
	'people.findPersonByEmail': {
		input: operations['people.findPersonByEmail'].input,
		output: operations['people.findPersonByEmail'].output,
	},
	'people.findPersonByPhone': {
		input: operations['people.findPersonByPhone'].input,
		output: operations['people.findPersonByPhone'].output,
	},
	'emails.verifyEmail': {
		input: operations['emails.verifyEmail'].input,
		output: operations['emails.verifyEmail'].output,
	},
	'people.startPeopleEnrichJob': {
		input: operations['people.startPeopleEnrichJob'].input,
		output: operations['people.startPeopleEnrichJob'].output,
	},
	'people.getPeopleEnrichJob': {
		input: operations['people.getPeopleEnrichJob'].input,
		output: operations['people.getPeopleEnrichJob'].output,
	},
	'emails.startEmailVerifyJob': {
		input: operations['emails.startEmailVerifyJob'].input,
		output: operations['emails.startEmailVerifyJob'].output,
	},
	'emails.getEmailVerifyJob': {
		input: operations['emails.getEmailVerifyJob'].input,
		output: operations['emails.getEmailVerifyJob'].output,
	},
	'prospects.getProspectFilterOptions': {
		input: operations['prospects.getProspectFilterOptions'].input,
		output: operations['prospects.getProspectFilterOptions'].output,
	},
	'prospects.autocompleteProspectSearchField': {
		input: operations['prospects.autocompleteProspectSearchField'].input,
		output: operations['prospects.autocompleteProspectSearchField'].output,
	},
	'prospects.searchProspects': {
		input: operations['prospects.searchProspects'].input,
		output: operations['prospects.searchProspects'].output,
	},
	'prospects.saveProspectSearchToList': {
		input: operations['prospects.saveProspectSearchToList'].input,
		output: operations['prospects.saveProspectSearchToList'].output,
	},
	'prospects.savePeopleToList': {
		input: operations['prospects.savePeopleToList'].input,
		output: operations['prospects.savePeopleToList'].output,
	},
	'campaigns.stopCampaign': {
		input: operations['campaigns.stopCampaign'].input,
		output: operations['campaigns.stopCampaign'].output,
	},
	'campaigns.duplicateCampaign': {
		input: operations['campaigns.duplicateCampaign'].input,
		output: operations['campaigns.duplicateCampaign'].output,
	},
	'campaigns.listCampaignVariables': {
		input: operations['campaigns.listCampaignVariables'].input,
		output: operations['campaigns.listCampaignVariables'].output,
	},
	'campaigns.getCampaignStats': {
		input: operations['campaigns.getCampaignStats'].input,
		output: operations['campaigns.getCampaignStats'].output,
	},
	'campaigns.listCampaignLeads': {
		input: operations['campaigns.listCampaignLeads'].input,
		output: operations['campaigns.listCampaignLeads'].output,
	},
	'campaigns.exportCampaignLeads': {
		input: operations['campaigns.exportCampaignLeads'].input,
		output: operations['campaigns.exportCampaignLeads'].output,
	},
	'campaigns.removeCampaignLead': {
		input: operations['campaigns.removeCampaignLead'].input,
		output: operations['campaigns.removeCampaignLead'].output,
	},
	'campaigns.stopCampaignLead': {
		input: operations['campaigns.stopCampaignLead'].input,
		output: operations['campaigns.stopCampaignLead'].output,
	},
	'campaigns.resumeCampaignLead': {
		input: operations['campaigns.resumeCampaignLead'].input,
		output: operations['campaigns.resumeCampaignLead'].output,
	},
	'campaigns.addCampaignList': {
		input: operations['campaigns.addCampaignList'].input,
		output: operations['campaigns.addCampaignList'].output,
	},
	'campaigns.addCampaignContacts': {
		input: operations['campaigns.addCampaignContacts'].input,
		output: operations['campaigns.addCampaignContacts'].output,
	},
	'campaigns.stopContactInCampaigns': {
		input: operations['campaigns.stopContactInCampaigns'].input,
		output: operations['campaigns.stopContactInCampaigns'].output,
	},
	'campaignSteps.copyCampaignSplitArm': {
		input: operations['campaignSteps.copyCampaignSplitArm'].input,
		output: operations['campaignSteps.copyCampaignSplitArm'].output,
	},
	'campaigns.getCampaignSplitResults': {
		input: operations['campaigns.getCampaignSplitResults'].input,
		output: operations['campaigns.getCampaignSplitResults'].output,
	},
	'campaignSteps.generateCampaignStepPreview': {
		input: operations['campaignSteps.generateCampaignStepPreview'].input,
		output: operations['campaignSteps.generateCampaignStepPreview'].output,
	},
	'campaignSteps.sendCampaignStepTestEmail': {
		input: operations['campaignSteps.sendCampaignStepTestEmail'].input,
		output: operations['campaignSteps.sendCampaignStepTestEmail'].output,
	},
	'campaignSteps.regenerateCampaignStepTopics': {
		input: operations['campaignSteps.regenerateCampaignStepTopics'].input,
		output: operations['campaignSteps.regenerateCampaignStepTopics'].output,
	},
	'campaigns.listScheduledSends': {
		input: operations['campaigns.listScheduledSends'].input,
		output: operations['campaigns.listScheduledSends'].output,
	},
	'campaigns.regenerateScheduledSends': {
		input: operations['campaigns.regenerateScheduledSends'].input,
		output: operations['campaigns.regenerateScheduledSends'].output,
	},
	'scheduledSends.update': {
		input: operations['scheduledSends.update'].input,
		output: operations['scheduledSends.update'].output,
	},
	'scheduledSends.skipScheduledSend': {
		input: operations['scheduledSends.skipScheduledSend'].input,
		output: operations['scheduledSends.skipScheduledSend'].output,
	},
	'scheduledSends.approveScheduledSends': {
		input: operations['scheduledSends.approveScheduledSends'].input,
		output: operations['scheduledSends.approveScheduledSends'].output,
	},
	'scheduledSends.declineScheduledSends': {
		input: operations['scheduledSends.declineScheduledSends'].input,
		output: operations['scheduledSends.declineScheduledSends'].output,
	},
	'campaignTemplates.list': {
		input: operations['campaignTemplates.list'].input,
		output: operations['campaignTemplates.list'].output,
	},
	'campaignTemplates.create': {
		input: operations['campaignTemplates.create'].input,
		output: operations['campaignTemplates.create'].output,
	},
	'campaignTemplates.delete': {
		input: operations['campaignTemplates.delete'].input,
		output: operations['campaignTemplates.delete'].output,
	},
	'trackingDomains.list': {
		input: operations['trackingDomains.list'].input,
		output: operations['trackingDomains.list'].output,
	},
	'trackingDomains.create': {
		input: operations['trackingDomains.create'].input,
		output: operations['trackingDomains.create'].output,
	},
	'trackingDomains.update': {
		input: operations['trackingDomains.update'].input,
		output: operations['trackingDomains.update'].output,
	},
	'trackingDomains.delete': {
		input: operations['trackingDomains.delete'].input,
		output: operations['trackingDomains.delete'].output,
	},
	'trackingDomains.verifyTrackingDomain': {
		input: operations['trackingDomains.verifyTrackingDomain'].input,
		output: operations['trackingDomains.verifyTrackingDomain'].output,
	},
	'agents.listAgentTypes': {
		input: operations['agents.listAgentTypes'].input,
		output: operations['agents.listAgentTypes'].output,
	},
	'agents.list': {
		input: operations['agents.list'].input,
		output: operations['agents.list'].output,
	},
	'agents.createWebMonitorAgent': {
		input: operations['agents.createWebMonitorAgent'].input,
		output: operations['agents.createWebMonitorAgent'].output,
	},
	'agents.createPersonStartingNewJobAgent': {
		input: operations['agents.createPersonStartingNewJobAgent'].input,
		output: operations['agents.createPersonStartingNewJobAgent'].output,
	},
	'agents.createLinkedinPostsAgent': {
		input: operations['agents.createLinkedinPostsAgent'].input,
		output: operations['agents.createLinkedinPostsAgent'].output,
	},
	'agents.createPersonDiscoveryViaFiltersAgent': {
		input: operations['agents.createPersonDiscoveryViaFiltersAgent'].input,
		output: operations['agents.createPersonDiscoveryViaFiltersAgent'].output,
	},
	'agents.createJobPostingsAgent': {
		input: operations['agents.createJobPostingsAgent'].input,
		output: operations['agents.createJobPostingsAgent'].output,
	},
	'agents.createJobPostingInLocationAgent': {
		input: operations['agents.createJobPostingInLocationAgent'].input,
		output: operations['agents.createJobPostingInLocationAgent'].output,
	},
	'agents.createFirstPersonHiredInCompanyDepartmentAgent': {
		input:
			operations['agents.createFirstPersonHiredInCompanyDepartmentAgent'].input,
		output:
			operations['agents.createFirstPersonHiredInCompanyDepartmentAgent']
				.output,
	},
	'agents.createFirstPersonHiredInternationallyAgent': {
		input:
			operations['agents.createFirstPersonHiredInternationallyAgent'].input,
		output:
			operations['agents.createFirstPersonHiredInternationallyAgent'].output,
	},
	'agents.createCompanyHeadcountGrowthAgent': {
		input: operations['agents.createCompanyHeadcountGrowthAgent'].input,
		output: operations['agents.createCompanyHeadcountGrowthAgent'].output,
	},
	'agents.createCompanyHeadcountGrowthOverBaselineAgent': {
		input:
			operations['agents.createCompanyHeadcountGrowthOverBaselineAgent'].input,
		output:
			operations['agents.createCompanyHeadcountGrowthOverBaselineAgent'].output,
	},
	'agents.createCompanyDepartmentHeadcountAgent': {
		input: operations['agents.createCompanyDepartmentHeadcountAgent'].input,
		output: operations['agents.createCompanyDepartmentHeadcountAgent'].output,
	},
	'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent': {
		input:
			operations['agents.createCompanyEmployeeJobLocationInTwoCountriesAgent']
				.input,
		output:
			operations['agents.createCompanyEmployeeJobLocationInTwoCountriesAgent']
				.output,
	},
	'agents.createFundingAnnouncementsAgent': {
		input: operations['agents.createFundingAnnouncementsAgent'].input,
		output: operations['agents.createFundingAnnouncementsAgent'].output,
	},
	'agents.createPeopleWatcherAgent': {
		input: operations['agents.createPeopleWatcherAgent'].input,
		output: operations['agents.createPeopleWatcherAgent'].output,
	},
	'agents.createCompaniesWatcherAgent': {
		input: operations['agents.createCompaniesWatcherAgent'].input,
		output: operations['agents.createCompaniesWatcherAgent'].output,
	},
	'agents.createJobChangesWatcherAgent': {
		input: operations['agents.createJobChangesWatcherAgent'].input,
		output: operations['agents.createJobChangesWatcherAgent'].output,
	},
	'agents.createLinkedinProfileAgent': {
		input: operations['agents.createLinkedinProfileAgent'].input,
		output: operations['agents.createLinkedinProfileAgent'].output,
	},
	'agents.createLinkedinPostAgent': {
		input: operations['agents.createLinkedinPostAgent'].input,
		output: operations['agents.createLinkedinPostAgent'].output,
	},
	'agents.autocompleteAgentField': {
		input: operations['agents.autocompleteAgentField'].input,
		output: operations['agents.autocompleteAgentField'].output,
	},
	'agents.get': {
		input: operations['agents.get'].input,
		output: operations['agents.get'].output,
	},
	'agents.update': {
		input: operations['agents.update'].input,
		output: operations['agents.update'].output,
	},
	'agents.delete': {
		input: operations['agents.delete'].input,
		output: operations['agents.delete'].output,
	},
	'agents.activateAgent': {
		input: operations['agents.activateAgent'].input,
		output: operations['agents.activateAgent'].output,
	},
	'agents.pauseAgent': {
		input: operations['agents.pauseAgent'].input,
		output: operations['agents.pauseAgent'].output,
	},
	'agents.duplicateAgent': {
		input: operations['agents.duplicateAgent'].input,
		output: operations['agents.duplicateAgent'].output,
	},
	'research.listResearchProviders': {
		input: operations['research.listResearchProviders'].input,
		output: operations['research.listResearchProviders'].output,
	},
	'research.startResearchRun': {
		input: operations['research.startResearchRun'].input,
		output: operations['research.startResearchRun'].output,
	},
	'research.listResearchRuns': {
		input: operations['research.listResearchRuns'].input,
		output: operations['research.listResearchRuns'].output,
	},
	'research.getResearchRun': {
		input: operations['research.getResearchRun'].input,
		output: operations['research.getResearchRun'].output,
	},
	'research.listResearchRunEvents': {
		input: operations['research.listResearchRunEvents'].input,
		output: operations['research.listResearchRunEvents'].output,
	},
	'research.cancelResearchRun': {
		input: operations['research.cancelResearchRun'].input,
		output: operations['research.cancelResearchRun'].output,
	},
	'companies.getCompanyFilterOptions': {
		input: operations['companies.getCompanyFilterOptions'].input,
		output: operations['companies.getCompanyFilterOptions'].output,
	},
	'companies.autocompleteCompanySearchField': {
		input: operations['companies.autocompleteCompanySearchField'].input,
		output: operations['companies.autocompleteCompanySearchField'].output,
	},
	'companies.searchCompanies': {
		input: operations['companies.searchCompanies'].input,
		output: operations['companies.searchCompanies'].output,
	},
	'companies.saveCompanySearchToList': {
		input: operations['companies.saveCompanySearchToList'].input,
		output: operations['companies.saveCompanySearchToList'].output,
	},
	'companies.saveSelectedCompaniesToList': {
		input: operations['companies.saveSelectedCompaniesToList'].input,
		output: operations['companies.saveSelectedCompaniesToList'].output,
	},
	'savedSearches.list': {
		input: operations['savedSearches.list'].input,
		output: operations['savedSearches.list'].output,
	},
	'savedSearches.createSavedSearch': {
		input: operations['savedSearches.createSavedSearch'].input,
		output: operations['savedSearches.createSavedSearch'].output,
	},
	'savedSearches.getSavedSearch': {
		input: operations['savedSearches.getSavedSearch'].input,
		output: operations['savedSearches.getSavedSearch'].output,
	},
	'savedSearches.updateSavedSearch': {
		input: operations['savedSearches.updateSavedSearch'].input,
		output: operations['savedSearches.updateSavedSearch'].output,
	},
	'savedSearches.deleteSavedSearch': {
		input: operations['savedSearches.deleteSavedSearch'].input,
		output: operations['savedSearches.deleteSavedSearch'].output,
	},
	'savedSearches.runSavedSearch': {
		input: operations['savedSearches.runSavedSearch'].input,
		output: operations['savedSearches.runSavedSearch'].output,
	},
	'folders.list': {
		input: operations['folders.list'].input,
		output: operations['folders.list'].output,
	},
	'folders.create': {
		input: operations['folders.create'].input,
		output: operations['folders.create'].output,
	},
	'folders.renameFolder': {
		input: operations['folders.renameFolder'].input,
		output: operations['folders.renameFolder'].output,
	},
	'folders.delete': {
		input: operations['folders.delete'].input,
		output: operations['folders.delete'].output,
	},
	'exclusions.list': {
		input: operations['exclusions.list'].input,
		output: operations['exclusions.list'].output,
	},
	'exclusions.create': {
		input: operations['exclusions.create'].input,
		output: operations['exclusions.create'].output,
	},
	'exclusions.delete': {
		input: operations['exclusions.delete'].input,
		output: operations['exclusions.delete'].output,
	},
	'contacts.resolveContactByLinkedinUrl': {
		input: operations['contacts.resolveContactByLinkedinUrl'].input,
		output: operations['contacts.resolveContactByLinkedinUrl'].output,
	},
	'contacts.enrichContact': {
		input: operations['contacts.enrichContact'].input,
		output: operations['contacts.enrichContact'].output,
	},
	'contacts.startContactEnrichmentJob': {
		input: operations['contacts.startContactEnrichmentJob'].input,
		output: operations['contacts.startContactEnrichmentJob'].output,
	},
	'contacts.get': {
		input: operations['contacts.get'].input,
		output: operations['contacts.get'].output,
	},
	'contacts.update': {
		input: operations['contacts.update'].input,
		output: operations['contacts.update'].output,
	},
	'contacts.listContactActivities': {
		input: operations['contacts.listContactActivities'].input,
		output: operations['contacts.listContactActivities'].output,
	},
	'contacts.addContactEmail': {
		input: operations['contacts.addContactEmail'].input,
		output: operations['contacts.addContactEmail'].output,
	},
	'contacts.removeContactEmail': {
		input: operations['contacts.removeContactEmail'].input,
		output: operations['contacts.removeContactEmail'].output,
	},
	'contacts.addContactPhone': {
		input: operations['contacts.addContactPhone'].input,
		output: operations['contacts.addContactPhone'].output,
	},
	'contacts.removeContactPhone': {
		input: operations['contacts.removeContactPhone'].input,
		output: operations['contacts.removeContactPhone'].output,
	},
	'contacts.rateContactEmail': {
		input: operations['contacts.rateContactEmail'].input,
		output: operations['contacts.rateContactEmail'].output,
	},
	'contacts.rateContactPhone': {
		input: operations['contacts.rateContactPhone'].input,
		output: operations['contacts.rateContactPhone'].output,
	},
	'contacts.startDedupeScan': {
		input: operations['contacts.startDedupeScan'].input,
		output: operations['contacts.startDedupeScan'].output,
	},
	'contacts.startDedupeMerge': {
		input: operations['contacts.startDedupeMerge'].input,
		output: operations['contacts.startDedupeMerge'].output,
	},
	'contacts.getDedupeJob': {
		input: operations['contacts.getDedupeJob'].input,
		output: operations['contacts.getDedupeJob'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'lists.list': {
		riskLevel: 'read',
		description:
			"List the token owner's prospect lists. Pages through the workspace's prospect lists, newest-created first; system-generated lists (All Enriched Contacts and the like) are never included. `entityType` restricts to contact or company lists, `folderId` to one folder, and `search` matches list names case-insensitively. Each row carries its kind, its contact/company counts, and the folder it sits in (`folderId: null` = root). Use `pageNum`/`limit` to page (`pagination.totalRecords` is the overall count).",
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create a prospect list. Creates an empty list owned by the token holder. `name` must be unique in the workspace (409 LIST_NAME_TAKEN otherwise); `entityType` picks a contact list (default) or a company list. The new list starts at the folder root — move it with `PATCH /business/lists/{listId}`. Fill it with `POST .../members` (existing contacts), `POST .../contacts` (new raw rows), `POST /business/lists/save-to-list`, a search save-to-list, or an import.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			"Get one list's metadata. One list's metadata: name, kind (`entityType`), the folder it sits in (`folderId: null` = root), `completionStatus` (`processing` while an import, copy, save-to-list or enrichment is still populating it, `complete` otherwise — poll this after any 202 that targets the list), the row count, and the enrichment `metrics` (rows enriched and rows carrying a LinkedIn URL, professional email, personal email or valid phone). `metrics` is null for a company list, where those counters do not apply. `?include=columns` adds the custom and smart column definitions.",
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Rename a list or move it between folders.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a list. Deletes the list. The contacts themselves stay in the workspace and in every other list they belong to; custom columns and their cell values go with the list. A second delete of the same id answers 404 LIST_NOT_FOUND.',
	},
	'lists.copyListRows': {
		riskLevel: 'write',
		description: 'Copy rows from one list into another.',
	},
	'lists.deriveCompanyList': {
		riskLevel: 'destructive',
		description:
			"Build a company list from a contact list's companies. Builds a new company list from the companies the contact list's rows belong to. Async: 202 returns the created list (in `processing` state) and `sourceContacts`, the number of contacts examined; poll `GET /business/lists/{listId}` on the new id until `completionStatus` is `complete`. A source list still being built answers 409 LIST_PROCESSING — retry once its own `completionStatus` leaves `processing`.",
	},
	'lists.getListFilterValues': {
		riskLevel: 'read',
		description:
			"Distinct values a company list carries for a field. The distinct values a company list carries for one company field — `name` (company names) or `domain` (web domains) — over one window of its rows, for building row filters or exclusion sets. `start` (1-based) and `amount` (max 1000, the default) select rows in the list's display order; `values` is the flat, de-duplicated array those rows carry and `total` the list's row count, so a longer list is read by paging `start`. A contact list answers an empty array.",
	},
	'lists.listListRows': {
		riskLevel: 'read',
		description: "List a list's contacts (with ids and column values).",
	},
	'lists.addListMembers': {
		riskLevel: 'write',
		description:
			'Add existing contacts to a list (by id). Adds existing contacts to the list by id (row ids from `GET /business/lists/{listId}/rows` on another list, or `POST /business/contacts/resolve`). Adding by id does not save a contact for your team: `PATCH /business/contacts/{contactId}` answers only for a contact your team holds (saved by you or a teammate), and `GET /business/contacts/{contactId}/activities` also for one your team has activity with. Idempotent: contacts already in the list are skipped, so `addedCount` (net new members) can be lower than `submittedCount`. Up to 5,000 ids per call; no credits are spent.',
	},
	'lists.removeListMembers': {
		riskLevel: 'destructive',
		description:
			'Remove contacts from a list. Removes contacts from the list by id. The contacts themselves stay in the workspace and in every other list. Idempotent (ids not in the list are ignored) and the response reports only how many ids were submitted, not how many memberships were removed. Up to 5,000 ids per call.',
	},
	'lists.uploadListContacts': {
		riskLevel: 'destructive',
		description: 'Upload new contact data into a list (RAW upload).',
	},
	'lists.listListColumns': {
		riskLevel: 'read',
		description:
			"List a list's custom column definitions. The list's column definitions — both plain custom columns created here and smart (AI) columns — as `{ id, name, type }`. Column ids key the `columnValues` map on `GET .../rows` and are what `PATCH .../columns/{columnId}/values` and `DELETE .../columns/{columnId}` take.",
	},
	'lists.createListColumn': {
		riskLevel: 'write',
		description:
			'Create a custom column on a list. Adds a plain custom column to the list. `type` fixes what cells may hold — `string` (default), `number`, `date`, `boolean`, or `url` (a `{label, value}` link). Names are unique per list, case-insensitively (409 COLUMN_NAME_TAKEN). Write cells with `PATCH .../columns/{columnId}/values`; for an AI-computed column use `POST .../smart-columns` instead.',
	},
	'lists.deleteListColumn': {
		riskLevel: 'destructive',
		description:
			'Delete a custom column (its values go with it). Removes a custom or smart column from the list together with every cell value it held. The column must exist on that list (404 COLUMN_NOT_FOUND otherwise); the deletion cannot be undone.',
	},
	'smartColumns.createSmartColumn': {
		riskLevel: 'destructive',
		description: 'Add an AI column that researches every row.',
	},
	'smartColumns.getSmartColumnJobStatus': {
		riskLevel: 'read',
		description: 'Poll a smart-column run.',
	},
	'smartColumns.getSmartColumn': {
		riskLevel: 'read',
		description:
			"A smart column's definition and run state. The column's stored definition and run state: its prompt, engine and any Deep Research provider restriction (`providerIds`, null when the column may use every provider), plus what a re-run would cost — `refreshableRowCount` rows (computed cells plus cells a cancelled run left pending or running) at `creditsPerRow` credits each — and `hasActiveJob`, true while a run is pending or processing (starting another run or editing the prompt cancels it). Only smart columns answer here; a plain custom column id is a 404. Free to call.",
	},
	'smartColumns.updateSmartColumn': {
		riskLevel: 'destructive',
		description: 'Rename a smart column, change its prompt or providers.',
	},
	'smartColumns.rerunSmartColumn': {
		riskLevel: 'destructive',
		description:
			"Run a smart column again. Runs the column again. `mode: all` recomputes every row the column covers (its stored `filters` still apply); `mode: new_only` computes only rows that have never been computed, which is how you fill the rows the first run's `runOn` left out or rows added to the list since. Either mode cancels a run still in progress and bills every row it will compute at the column's per-row rate up front: 402 when your balance cannot cover it, 422 NO_ROWS_TO_RESEARCH when there is nothing to compute. Asynchronous: answers 202 with the new `jobId`; poll `GET /business/lists/{listId}/smart-columns/{jobId}/status`.",
	},
	'lists.getSmartColumnCellProvenance': {
		riskLevel: 'read',
		description:
			"Where a smart-column cell's value came from. How one smart-column cell got its value: the engine's `reasoning`, the `researchSteps` it took, the `sourceUrls` it read, an `errorMessage` when the row failed, and `fetchedAt`, when the cell was last computed. Provenance is written per cell by each run, so a cell no run has computed yet answers 404 PROVENANCE_NOT_FOUND and a column id that is not a smart column on this list answers 404 COLUMN_NOT_FOUND. The row is addressed by its list row id — a contact id on contact lists, a company id on company lists. Free to call.",
	},
	'lists.updateColumnValues': {
		riskLevel: 'write',
		description:
			"Write custom column values (keyed by contact id). Writes cell values into one custom column, keyed by contact (row) id — the write path for externally generated data. A cell takes a string (also accepted for `number`, `boolean` and `date` columns and parsed against the column's type), a number, a boolean, or — for a `url` column only — `{ label, value }`. Up to 500 cells per call; a value the list service refuses for the column's type answers 422 INVALID_REQUEST. `updatedCount` echoes how many entries were submitted, not how many cells changed.",
	},
	'lists.enrichList': {
		riskLevel: 'destructive',
		description: "Enrich a list's contacts in place.",
	},
	'lists.enrichListRow': {
		riskLevel: 'destructive',
		description:
			"Enrich one row and get the result in the response. Finds the email, the phone or both for one row of a contact list and answers within the request, as the row's enrich action in the app does. `mode` selects what to find: `email`, `phone` or `phone_and_email`. The row is the `contactId` in the path: a row `id` from GET /business/lists/{listId}/rows.",
	},
	'lists.pushListToCrm': {
		riskLevel: 'destructive',
		description: "Push a list's contacts into a connected CRM.",
	},
	'lists.exportList': {
		riskLevel: 'write',
		description:
			'Start an async CSV export of a list (returns a jobId). Starts a CSV export of the whole list. Async: 202 returns a `jobId`; poll `GET /business/exports/{jobId}` (or `GET /business/jobs/{jobId}`) until `status` is `completed`, then download the file from the short-lived presigned `downloadUrl`. For a filtered export, copy the filtered rows into a list first (`POST /business/lists/save-to-list`). No credits are spent.',
	},
	'exports.download': {
		riskLevel: 'read',
		description: 'Download the file from Fuse AI as a file attachment.',
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			'Poll an export job for completion. Use exports.download to fetch the finished file.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description: 'Create a draft campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: "List the token owner's campaigns with headline analytics.",
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: "Get a campaign's status.",
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description: "Update a campaign's settings.",
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description: 'Stop and delete a campaign.',
	},
	'campaignSteps.listCampaignSteps': {
		riskLevel: 'read',
		description: "List a campaign's sequence steps.",
	},
	'campaignSteps.createCampaignStep': {
		riskLevel: 'write',
		description: 'Add a sequence step.',
	},
	'campaignSteps.updateCampaignStep': {
		riskLevel: 'write',
		description: 'Edit a sequence step.',
	},
	'campaignSteps.deleteCampaignStep': {
		riskLevel: 'destructive',
		description:
			'Remove a sequence step. Removes one sequence step; removing a `condition` step removes both of its lanes with it. The remaining steps are renumbered so `sequenceNumber` stays contiguous from 0. Queued sends already created for the removed step are not retro-actively deleted. Only the token owner may delete steps. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint.',
	},
	'campaigns.approveCampaign': {
		riskLevel: 'destructive',
		description: 'Approve (activate) a draft campaign.',
	},
	'campaigns.getCampaignReadiness': {
		riskLevel: 'read',
		description: 'Check whether a campaign can be approved.',
	},
	'knowledgeHubs.list': {
		riskLevel: 'read',
		description: "List the token owner's knowledge hubs.",
	},
	'knowledgeHubs.create': {
		riskLevel: 'write',
		description: 'Create a knowledge hub from websites.',
	},
	'knowledgeHubs.setDefaultKnowledgeHub': {
		riskLevel: 'write',
		description:
			"Make a hub the default one. Marks one of your own hubs as the default one and clears the flag on every other hub you own. A team uses one hub, the one a campaign created without a `knowledgeHubId` grounds on: the team owner's default when it is built or building, else the oldest built one among the members' defaults. A teammate's hub is readable through `GET /business/knowledge-hubs/{hubId}` but cannot be made your default and answers 403 `KNOWLEDGE_HUB_OWNER_ONLY`. The response echoes the request; read the hub back with `GET /business/knowledge-hubs/{hubId}` to confirm.",
	},
	'knowledgeHubs.listLearnedFacts': {
		riskLevel: 'read',
		description: "Facts learned from the team's communications.",
	},
	'knowledgeHubs.updateLearnedFact': {
		riskLevel: 'write',
		description:
			"Correct a learned fact. Corrects a learned fact's claim text and/or category. Any member of the owning teammate's team may edit. A new claim must stay anonymized — no person or customer names, no contract-level details — or the call answers 422 `LEARNED_FACT_NOT_ANONYMIZED`. The correction reaches the hubs' pages on the next daily learning run. The response carries only the fields this call changes; read the fact back from `GET /business/knowledge-hubs/learned-facts` for its confidence, channels and dates. Retired facts cannot be edited (404).",
	},
	'knowledgeHubs.deleteLearnedFact': {
		riskLevel: 'destructive',
		description:
			"Discard a learned fact. Retires a learned fact so it stops feeding the team's hubs. Any member of the owning teammate's team may retire a fact. The removal is soft (the fact is marked superseded, keeping its audit trail) and cascades out of the hubs' pages on the next daily learning run. Retiring an already retired fact answers 404.",
	},
	'knowledgeHubs.get': {
		riskLevel: 'read',
		description:
			"A hub's full detail. The hub's full detail: its websites, its notes (with the ids the attachment endpoints address), its build status and whether it is the default hub. Readable by you and your teammates. `websites` lists the URLs you added together with the subpages the crawler discovered from them — a subpage carries the website it came from in `parentUrl`, and `lastCrawledAt` is null for a URL that has never been crawled successfully. `notes[].hasAttachment` tells you which notes have a document to download. Poll this endpoint while `status` is `processing`.",
	},
	'knowledgeHubs.update': {
		riskLevel: 'write',
		description: "Update a hub's name, websites, or notes.",
	},
	'knowledgeHubs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a hub. Deletes a knowledge hub. The removal is soft: the hub stops appearing in any endpoint and stops grounding campaigns, and its knowledge store is retained. The default hub refuses deletion (409 `KNOWLEDGE_HUB_DEFAULT_UNDELETABLE`) — make another hub the default first. A hub whose first build has not produced a knowledge store yet — one still `processing`, or a `draft` whose build failed — cannot be deleted and answers 409 `KNOWLEDGE_HUB_NOT_READY`. Deleting a hub that is already deleted answers 404.',
	},
	'knowledgeHubs.refreshKnowledgeHubWebsite': {
		riskLevel: 'write',
		description: "Re-crawl one of the hub's websites.",
	},
	'knowledgeHubs.listKnowledgeHubPages': {
		riskLevel: 'read',
		description: "The hub's knowledge pages.",
	},
	'knowledgeHubs.createKnowledgeHubPage': {
		riskLevel: 'write',
		description: 'Add a custom knowledge page.',
	},
	'knowledgeHubs.updateKnowledgeHubPage': {
		riskLevel: 'write',
		description:
			"Edit a page's title or content. Edits a page's title and/or Markdown content and re-indexes it into the hub's knowledge store before answering. Editing a generated page flips its `origin` to `edited`; it keeps your text until its sources are re-crawled, at which point an update or refresh of the hub regenerates it. Pages you authored (`origin` `user`) keep your edits permanently. The response carries only the fields this call changes; list the hub's pages for a page's category and createdAt. The hub's owner can edit pages, and so can anyone on the team when it is the team's shared hub.",
	},
	'knowledgeHubs.deleteKnowledgeHubPage': {
		riskLevel: 'destructive',
		description:
			"Remove a knowledge page. Removes a page from the hub and from its knowledge store immediately, so campaign generation stops using it. A generated page may reappear when the hub is next updated or refreshed if its sources still exist; a page you authored is gone for good. The hub's owner can delete pages, and so can anyone on the team when it is the team's shared hub.",
	},
	'knowledgeHubs.regenerateKnowledgeHubPage': {
		riskLevel: 'write',
		description: "Rebuild a page from the hub's sources.",
	},
	'knowledgeHubs.uploadKnowledgeHubAttachment': {
		riskLevel: 'write',
		description: "Attach a document to one of the hub's notes.",
	},
	'knowledgeHubs.downloadAttachment': {
		riskLevel: 'read',
		description: 'Download the file from Fuse AI as a file attachment.',
	},
	'knowledgeHubs.getKnowledgeHubAttachment': {
		riskLevel: 'read',
		description:
			'Get the stored file name, MIME type, and size of a note attachment. Use knowledgeHubs.downloadAttachment to fetch the document. Readable by you and your teammates. A note that has no document answers 404 `ATTACHMENT_NOT_FOUND`, and a note id the hub does not have answers 404 `NOTE_NOT_FOUND`.',
	},
	'knowledgeHubs.deleteKnowledgeHubAttachment': {
		riskLevel: 'destructive',
		description:
			"Remove a note's attachment. Deletes the document attached to a note. Be aware that this removes the WHOLE note from the hub — the note's `text` as well as the file — so if you only meant to drop the document, re-add the note afterwards with `PATCH /business/knowledge-hubs/{hubId}` (same `filename`, same `text`). A note that has no document is left untouched and answers 404 `ATTACHMENT_NOT_FOUND`. The hub's owner can delete, and so can anyone on the team when it is the team's shared hub, but not while the hub is `processing`.",
	},
	'imports.uploadLarge': {
		riskLevel: 'write',
		description:
			'Upload a spreadsheet to the vendor’s temporary import storage and return its import ID.',
	},
	'imports.create': {
		riskLevel: 'write',
		description: 'Start an import (parse + suggested mapping).',
	},
	'imports.parseFile': {
		riskLevel: 'write',
		description: 'Upload and parse a spreadsheet up to 10 MB.',
	},
	'imports.commitImport': {
		riskLevel: 'destructive',
		description: 'Commit an import into a list.',
	},
	'analytics.getCampaignAnalytics': {
		riskLevel: 'read',
		description: 'Campaigns analytics roll-up.',
	},
	'analytics.getDialerAnalytics': {
		riskLevel: 'read',
		description: 'Dialer analytics roll-up.',
	},
	'analytics.getEnrichmentAnalytics': {
		riskLevel: 'read',
		description: 'Enrichment analytics roll-up.',
	},
	'analytics.getWebsiteIntentAnalytics': {
		riskLevel: 'read',
		description: 'Website intent analytics roll-up.',
	},
	'analytics.getAgentAnalytics': {
		riskLevel: 'read',
		description: 'Agents analytics roll-up.',
	},
	'websiteVisitors.list': {
		riskLevel: 'read',
		description: 'The deanonymized visitor feed.',
	},
	'websiteTracking.get': {
		riskLevel: 'read',
		description:
			"Tracking config: domains, pages, script, credit limit. The Settings > Website state in one response: the tracked domains and page paths, the HTML script tag to install in the site's head (null when the plan includes no website intent) and the monthly deanonymization credit budget — `credits.limit` is the monthly cap (null when uncapped) and `credits.used` the credits spent so far. An account that has never set tracking up reads back empty rather than 404. Website tracking is the team's: every key on a team reads the team owner's. Rate limit: 30 requests per minute, 2000 per day.",
	},
	'websiteTracking.update': {
		riskLevel: 'write',
		description: 'Update tracked domains/pages or the monthly credit limit.',
	},
	'linkedin.getLinkedinConnectionStatus': {
		riskLevel: 'read',
		description: 'Connection status with one person.',
	},
	'linkedin.listLinkedinInvitations': {
		riskLevel: 'read',
		description: 'List pending connection invitations.',
	},
	'linkedin.sendLinkedinInvitation': {
		riskLevel: 'destructive',
		description: 'Send a connection invitation.',
	},
	'linkedin.listLinkedinConnections': {
		riskLevel: 'read',
		description:
			"List connections. The 1st-degree LinkedIn connections of your seats, from Fuse's stored copy: a new connection is stored when LinkedIn reports it and at the latest by the next full resync (every 6 hours). Without `accountId` the list covers every seat you own and every seat shared with you with inbox access; a person connected to two of your seats is listed once per seat. `search` matches the full name. The order is the same on every page, so paging through visits each connection once; it is not by connection date, which the stored copy does not hold. Rate limit: 120 requests per minute, 10000 per day.",
	},
	'linkedin.listLinkedinChats': {
		riskLevel: 'read',
		description: 'List conversations.',
	},
	'linkedin.getLinkedinChat': {
		riskLevel: 'read',
		description:
			"Get one conversation. One LinkedIn conversation's messages, oldest first: the text, when it was sent, `direction` (`sent` by your seat or `received` from the other side) and the sender's name and profile URL. A message with only an attachment has `text: null`. Rate limit: 120 requests per minute, 10000 per day.",
	},
	'conversations.list': {
		riskLevel: 'read',
		description: 'List conversations.',
	},
	'conversations.bulkUpdateConversations': {
		riskLevel: 'write',
		description: 'Mark or move many conversations.',
	},
	'conversations.countConversations': {
		riskLevel: 'read',
		description: 'Count conversations by folder.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get one conversation.',
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Mark, move or label a conversation.',
	},
	'conversations.replyToConversation': {
		riskLevel: 'destructive',
		description: 'Reply in a conversation.',
	},
	'messages.sendMessage': {
		riskLevel: 'destructive',
		description: 'Send a new message.',
	},
	'messages.cancelScheduledEmails': {
		riskLevel: 'write',
		description: 'Cancel scheduled emails.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'Connected sending accounts by channel.',
	},
	'accounts.getSendingAccount': {
		riskLevel: 'read',
		description: 'Get one sending account.',
	},
	'accounts.updateSendingAccount': {
		riskLevel: 'write',
		description: "Change a sending account's settings.",
	},
	'accounts.disconnectSendingAccount': {
		riskLevel: 'destructive',
		description: 'Disconnect a sending account.',
	},
	'accounts.connectSmtpMailbox': {
		riskLevel: 'destructive',
		description: 'Connect an SMTP/IMAP mailbox.',
	},
	'accounts.importSmtpMailboxes': {
		riskLevel: 'destructive',
		description: 'Import SMTP/IMAP mailboxes.',
	},
	'accounts.getSmtpMailboxImportStatus': {
		riskLevel: 'read',
		description:
			"SMTP import status. Whether an SMTP import is still connecting mailboxes, as the app's accounts page shows while one runs. The flag is kept per user, not per import: every import you start, over the API or in the app, sets it when it is accepted with mailboxes to connect, and any import's job clears it when it finishes (it also lapses after 2 hours). Rate limit: 120 requests per minute, 10000 per day, shared with GET /business/accounts.",
	},
	'accounts.pauseMailbox': {
		riskLevel: 'write',
		description: "Pause a mailbox's sending.",
	},
	'accounts.resumeMailbox': {
		riskLevel: 'destructive',
		description:
			"Resume a mailbox's sending. Lets campaigns send from the mailbox again, as turning its Status switch on in the app's account settings does, and answers the mailbox as GET /business/accounts/email/{accountId} returns it, `isActive` true. It clears the reason Fuse recorded if it switched the mailbox off itself. You may resume a mailbox you own or one a teammate shared with you for campaign use; for a shared one the change applies for everyone who uses it. Rate limit: 20 requests per minute, 600 per day, shared by every route under /business/accounts/ except the SMTP import and its status.",
	},
	'accounts.startMailboxWarmup': {
		riskLevel: 'destructive',
		description: "Start a mailbox's warmup.",
	},
	'accounts.pauseMailboxWarmup': {
		riskLevel: 'write',
		description:
			"Pause a mailbox's warmup. Pauses the mailbox's running warmup, as turning off its Deliverability switch in the app does, and answers the mailbox as GET /business/accounts/email/{accountId} returns it, with its `warmup`. The days it already ran count when it starts again. A paused warmup is left as it is. Rate limit: 20 requests per minute, 600 per day, shared by every route under /business/accounts/ except the SMTP import and its status.",
	},
	'team.listTeamMembers': {
		riskLevel: 'read',
		description:
			"Teammates (id, name, email). The active members of the token owner's team (the owner included), up to 100, with the user id, email and display name. Use `id` in `delegates` on campaigns and agents (they also accept plain emails). Available to any valid key (no scope needed). Rate limit: 120 requests per minute, 10000 per day.",
	},
	'writingStyles.list': {
		riskLevel: 'read',
		description:
			"The writing styles AI campaigns accept. The token owner's writing styles, default first then most recently updated; a default style is created on first access. Use `id` as `writingStyleId` when creating an AI campaign. Available to any valid key (no scope needed). Rate limit: 120 requests per minute, 10000 per day.",
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			"Which CRMs the team has connected. Which CRM the token owner's team has connected: `crm` is hubspot, salesforce, attio, zoho, pipedrive, gohighlevel or notion (the first one found in that order across the team's active members) or null when none is connected, and `connected` lists the connected CRM identifiers. Check it before POST /business/lists/{listId}/crm-push, which answers 422 CRM_NOT_CONNECTED for an unconnected CRM. Available to any valid key (no scope needed). Rate limit: 120 requests per minute, 10000 per day.",
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Poll an async job. For completed exports, use exports.download with the job ID.',
	},
	'jobs.cancelJob': {
		riskLevel: 'write',
		description: 'Cancel a list or search enrichment job.',
	},
	'jobs.resumeJob': {
		riskLevel: 'destructive',
		description: 'Resume an enrichment job that ran out of credits.',
	},
	'account.getCreditsUsage': {
		riskLevel: 'read',
		description: 'The credit spend ledger.',
	},
	'account.getMe': {
		riskLevel: 'read',
		description:
			"Get the token owner's identity. The identity of the user who owns the API token: user id, email and display name. Handy as a connectivity check because it needs no scope and is exempt from scope enforcement. Rate limit: 120 requests per minute, 10000 per day.",
	},
	'account.getCredits': {
		riskLevel: 'read',
		description:
			"Get the token owner's credit balance. The credits currently available to the token owner. Team members draw on the owner's pool, so a member sees the smaller of their remaining personal cap and the owner's balance. Billable calls answer 402 INSUFFICIENT_CREDITS when this reaches zero. Available to any valid key (no scope needed). Rate limit: 120 requests per minute, 10000 per day.",
	},
	'pricing.getDataPricing': {
		riskLevel: 'read',
		description:
			"Get your key's usage plan. The usage plan of the calling API key: for each data API the key may call, the credits one call costs and its per-minute and per-day limits. A key without a usage plan gets the public plan. A data API missing from the plan answers 403 API_NOT_ON_PLAN. Rate limit: the `pricing` entry of the plan itself (public plan: 60 per minute, 10000 per day).",
	},
	'people.countPeople': {
		riskLevel: 'read',
		description:
			'Count people matching a search (free). Count how many people match a plain-English sentence, a saved search or people-search filters (job title, seniority, department, employer, industry, location, headcount). Free: no credits are charged, and no names or contact details come back.',
	},
	'companies.countCompanies': {
		riskLevel: 'read',
		description:
			'Count companies matching a search (free). Count how many companies match a plain-English sentence, a saved search or company-search filters (industry, headquarters location, headcount, revenue, funding stage, technologies, keywords). Free: no credits are charged, and no companies are listed.',
	},
	'companies.resolveCompany': {
		riskLevel: 'read',
		description:
			"Find a company's domain, LinkedIn page and logo (free). Find a company's website domain, LinkedIn company page and logo from its name, website domain or LinkedIn URL. Free: no credits are charged.",
	},
	'companies.listCompanyPeople': {
		riskLevel: 'destructive',
		description:
			"List the people at a company. List the people who work at one company, narrowed by people search filters such as seniority (`job_title_levels`) or department (`job_title_role`): an account's decision makers in one call. Charged per person returned, at the key's usage plan price; nothing is saved to your Fuse workspace.",
	},
	'people.findPersonEmail': {
		riskLevel: 'write',
		description:
			"Find a person's email. Find a person's work email from their LinkedIn URL, or their name and company. Charged only when one is found, at the key's usage plan price; nothing is saved to your Fuse workspace.",
	},
	'people.findPersonPhone': {
		riskLevel: 'write',
		description:
			"Find a person's phone. Find a person's mobile or direct phone from their LinkedIn URL, or their name and company. Charged only when one is found, at the key's usage plan price; nothing is saved to your Fuse workspace.",
	},
	'people.findPersonByEmail': {
		riskLevel: 'write',
		description:
			"Find who an email address belongs to. Find the person an email address belongs to: their LinkedIn profile, name, current job and company. Charged only when someone is found, at the key's usage plan price; nothing is saved to your Fuse workspace.",
	},
	'people.findPersonByPhone': {
		riskLevel: 'write',
		description:
			"Find who a phone number belongs to. Find the person a phone number belongs to: their LinkedIn profile, name, current job and company. Charged only when someone is found, at the key's usage plan price; nothing is saved to your Fuse workspace.",
	},
	'emails.verifyEmail': {
		riskLevel: 'write',
		description:
			"Verify an email address. Verify whether an email address can be sent to, checked by ZeroBounce. Charged for every verdict but `unknown`, at the key's usage plan price.",
	},
	'people.startPeopleEnrichJob': {
		riskLevel: 'destructive',
		description:
			"Find emails and phones for up to 100 people. Find emails and/or phones for up to 100 people in one background job. Each row is charged like the single lookups, only for the values found, at the plan's `people_email` and `people_phone` prices; nothing is saved to your Fuse workspace.",
	},
	'people.getPeopleEnrichJob': {
		riskLevel: 'read',
		description:
			"Get a people enrichment job's progress and rows. The progress of a job POST /data/people/enrich-jobs started, and the rows done so far, in the order the people were sent. `status` is `pending`, `processing`, `completed`, `stopped` (see `stoppedReason`) or `failed`. Each row carries its `index`, `status` (`found`, `not_found`, or `not_identifiable` when the person could not be looked up), `email`, `phone`, `linkedinUrl` and `creditsCharged`. Free to poll; rate limit: the account read limit.",
	},
	'emails.startEmailVerifyJob': {
		riskLevel: 'destructive',
		description:
			"Verify up to 100 email addresses. Verify up to 100 email addresses in one background job. Each address is checked by ZeroBounce and charged like POST /data/emails/verify: for every verdict but `unknown`, at the plan's `email_verify` price; nothing is saved to your Fuse workspace.",
	},
	'emails.getEmailVerifyJob': {
		riskLevel: 'read',
		description: "Get an email verification job's progress and rows.",
	},
	'prospects.getProspectFilterOptions': {
		riskLevel: 'read',
		description: 'Get the accepted prospect-search filter values.',
	},
	'prospects.autocompleteProspectSearchField': {
		riskLevel: 'read',
		description: 'Suggest values for a free-text search field.',
	},
	'prospects.searchProspects': {
		riskLevel: 'destructive',
		description: 'Run a people search.',
	},
	'prospects.saveProspectSearchToList': {
		riskLevel: 'destructive',
		description:
			'Save people-search results into a list. Run the search server-side and save up to `limit` matches into a contact list. The filter source is exactly one of `filters`, a saved search (`savedSearchId` / `savedSearchName`), or a natural-language `query` — the same contract as POST /prospects/search. The destination is exactly one of `listId` or `listName`; `listName` is create-or-reuse by exact name (case-insensitive), a name shared by two lists is a 409, and system list names are refused.',
	},
	'prospects.savePeopleToList': {
		riskLevel: 'destructive',
		description: 'Save hand-picked people to a contact list.',
	},
	'campaigns.stopCampaign': {
		riskLevel: 'write',
		description: 'Stop an active campaign (approve re-activates it).',
	},
	'campaigns.duplicateCampaign': {
		riskLevel: 'write',
		description:
			'Copy a campaign as a fresh draft. Copies the campaign into a new draft named "Copy of <name>". The copy carries the same sequence steps, schedule settings and source lists, and starts in `initializing` with no enrolled contacts, no analytics and no queued sends. Nothing is sent until you approve the copy. Only the token owner\'s own campaigns can be duplicated: a campaign delegated to you, one shared by your team\'s visibility settings, and a deleted one all answer 404. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint.',
	},
	'campaigns.listCampaignVariables': {
		riskLevel: 'read',
		description: "The personalization variables this campaign's steps can use.",
	},
	'campaigns.getCampaignStats': {
		riskLevel: 'read',
		description:
			"A campaign's headline metrics since `since`. Returns the campaign's headline email metrics. The `total*` counters accumulate from `since` (default: 12 months ago). `totalOpened` and `totalClicked` count distinct contacts, not events; `totalOpened` covers only emails sent while the campaign's open tracking was on, so it is 0 when tracking is off. Only the token owner's own campaigns resolve: a campaign delegated to you, one shared by your team's visibility settings, and a deleted one all answer 404. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint.",
	},
	'campaigns.listCampaignLeads': {
		riskLevel: 'read',
		description: "The campaign's leads with their per-step state.",
	},
	'campaigns.exportCampaignLeads': {
		riskLevel: 'write',
		description: "Export the campaign's leads to CSV.",
	},
	'campaigns.removeCampaignLead': {
		riskLevel: 'destructive',
		description: 'Remove one lead from a campaign (others carry on).',
	},
	'campaigns.stopCampaignLead': {
		riskLevel: 'write',
		description: 'Stop one lead in a campaign (others carry on).',
	},
	'campaigns.resumeCampaignLead': {
		riskLevel: 'destructive',
		description: 'Resume a stopped lead.',
	},
	'campaigns.addCampaignList': {
		riskLevel: 'destructive',
		description: 'Add a list to a campaign.',
	},
	'campaigns.addCampaignContacts': {
		riskLevel: 'destructive',
		description: 'Add contacts to an active campaign.',
	},
	'campaigns.stopContactInCampaigns': {
		riskLevel: 'write',
		description: 'Stop a contact across campaigns.',
	},
	'campaignSteps.copyCampaignSplitArm': {
		riskLevel: 'destructive',
		description:
			"Copy one arm of an A/B split into the other. Replaces every step of one arm of an A/B split with copies of the other arm's steps, nested conditions and their lanes included, so the two arms can then differ in a single step. Each copied step gets its own copies of its attachments. Only before the campaign starts. Only the token owner may edit steps. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint.",
	},
	'campaigns.getCampaignSplitResults': {
		riskLevel: 'read',
		description: "Per-arm results of a campaign's A/B splits.",
	},
	'campaignSteps.generateCampaignStepPreview': {
		riskLevel: 'destructive',
		description: 'Render the step for a sample lead without saving or sending.',
	},
	'campaignSteps.sendCampaignStepTestEmail': {
		riskLevel: 'destructive',
		description: 'Send the step as a test email.',
	},
	'campaignSteps.regenerateCampaignStepTopics': {
		riskLevel: 'destructive',
		description: "Rebuild the AI topic plan across the campaign's steps.",
	},
	'campaigns.listScheduledSends': {
		riskLevel: 'read',
		description: "The campaign's send queue by status.",
	},
	'campaigns.regenerateScheduledSends': {
		riskLevel: 'destructive',
		description: 'Rewrite queued sends from the current steps.',
	},
	'scheduledSends.update': {
		riskLevel: 'write',
		description: "Edit a queued send's copy or time before it goes out.",
	},
	'scheduledSends.skipScheduledSend': {
		riskLevel: 'write',
		description: 'Skip one queued send.',
	},
	'scheduledSends.approveScheduledSends': {
		riskLevel: 'destructive',
		description: 'Approve queued sends awaiting review.',
	},
	'scheduledSends.declineScheduledSends': {
		riskLevel: 'write',
		description: 'Decline queued sends awaiting review.',
	},
	'campaignTemplates.list': {
		riskLevel: 'read',
		description:
			"The workspace's saved campaign templates. Lists the saved campaign templates you can see - your own plus those shared by your team's visibility settings - newest first, with the schedule settings and the full step sequence each one snapshots. Pass a template's `id` as `templateId` when creating a campaign to copy its steps and channels. This endpoint returns at most the 100 most recent templates; `pagination.total` tells you whether there are more. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint.",
	},
	'campaignTemplates.create': {
		riskLevel: 'write',
		description: "Save a campaign's sequence as a reusable template.",
	},
	'campaignTemplates.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a template. Deletes a saved campaign template. Campaigns already created from it are unaffected - a campaign copies the template's steps at creation and keeps no link to it. Rate limit: this endpoint has a tighter cap of 20 requests/minute and 500/day, applied inside the shared campaigns bucket of 30 requests/minute and 1,000/day per token owner (shared by every campaign, scheduled-send, campaign-template and knowledge-hub endpoint).",
	},
	'trackingDomains.list': {
		riskLevel: 'read',
		description: "List the team's tracking domains.",
	},
	'trackingDomains.create': {
		riskLevel: 'write',
		description: 'Claim a tracking domain.',
	},
	'trackingDomains.update': {
		riskLevel: 'write',
		description:
			"Make a tracking domain the team's default. Makes one of your team's ACTIVE tracking domains the team's default and clears the flag on its other domains. At send time a campaign without a pinned trackingDomainId uses the team's ACTIVE domain, the default first. Only the team owner's and admins' keys can change it. Rate limit: 30 requests/minute and 1,000/day per token owner, shared by every /business/tracking-domains endpoint.",
	},
	'trackingDomains.delete': {
		riskLevel: 'destructive',
		description: 'Remove a tracking domain.',
	},
	'trackingDomains.verifyTrackingDomain': {
		riskLevel: 'write',
		description: 'Check a tracking domain now.',
	},
	'agents.listAgentTypes': {
		riskLevel: 'read',
		description:
			"The agent kinds the wizard offers. The 18 agent kinds this API can create, grouped by `category`: `signal` (13 market monitors watching job changes, LinkedIn posts, job postings, headcount, funding or the open web), `watcher` (3 kinds that watch the people or companies of one of your EXISTING lists) and `scrape` (2 one-shot LinkedIn engagement scrapes). `type` is the slug to POST to `/business/agents/{type}`; that operation's request body is the kind's own config. Static catalogue — it reads no account data and never changes between calls. Counts against the agents rate-limit bucket (30/min, 2,000/day).",
	},
	'agents.list': {
		riskLevel: 'read',
		description: "The token owner's agents across every kind.",
	},
	'agents.createWebMonitorAgent': {
		riskLevel: 'destructive',
		description: 'Create a web monitor agent.',
	},
	'agents.createPersonStartingNewJobAgent': {
		riskLevel: 'destructive',
		description: 'Create a person starting new job agent.',
	},
	'agents.createLinkedinPostsAgent': {
		riskLevel: 'destructive',
		description: 'Create a linkedin posts agent.',
	},
	'agents.createPersonDiscoveryViaFiltersAgent': {
		riskLevel: 'destructive',
		description: 'Create a person discovery via filters agent.',
	},
	'agents.createJobPostingsAgent': {
		riskLevel: 'destructive',
		description: 'Create a job postings agent.',
	},
	'agents.createJobPostingInLocationAgent': {
		riskLevel: 'destructive',
		description: 'Create a job posting in location agent.',
	},
	'agents.createFirstPersonHiredInCompanyDepartmentAgent': {
		riskLevel: 'destructive',
		description: 'Create a first person hired in company department agent.',
	},
	'agents.createFirstPersonHiredInternationallyAgent': {
		riskLevel: 'destructive',
		description: 'Create a first person hired internationally agent.',
	},
	'agents.createCompanyHeadcountGrowthAgent': {
		riskLevel: 'destructive',
		description: 'Create a company headcount growth agent.',
	},
	'agents.createCompanyHeadcountGrowthOverBaselineAgent': {
		riskLevel: 'destructive',
		description: 'Create a company headcount growth over baseline agent.',
	},
	'agents.createCompanyDepartmentHeadcountAgent': {
		riskLevel: 'destructive',
		description: 'Create a company department headcount agent.',
	},
	'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent': {
		riskLevel: 'destructive',
		description:
			'Create a company employee job location in two countries agent.',
	},
	'agents.createFundingAnnouncementsAgent': {
		riskLevel: 'destructive',
		description: 'Create a funding announcements agent.',
	},
	'agents.createPeopleWatcherAgent': {
		riskLevel: 'destructive',
		description: 'Create a people watcher agent.',
	},
	'agents.createCompaniesWatcherAgent': {
		riskLevel: 'destructive',
		description: 'Create a companies watcher agent.',
	},
	'agents.createJobChangesWatcherAgent': {
		riskLevel: 'destructive',
		description: 'Create a job changes watcher agent.',
	},
	'agents.createLinkedinProfileAgent': {
		riskLevel: 'destructive',
		description: 'Create a linkedin profile agent.',
	},
	'agents.createLinkedinPostAgent': {
		riskLevel: 'destructive',
		description: 'Create a linkedin post agent.',
	},
	'agents.autocompleteAgentField': {
		riskLevel: 'read',
		description: 'Canonical values for agent config filters.',
	},
	'agents.get': {
		riskLevel: 'read',
		description: "An agent's config as the drawer shows it.",
	},
	'agents.update': {
		riskLevel: 'destructive',
		description: "Update a draft agent's config (partial).",
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an agent (409 while a run is processing). Deletes the agent and tears down the provider subscriptions behind it. The results list it built and the rows already delivered are KEPT — delete the list separately if you want them gone. Drafts delete immediately. An agent whose run is in progress (`status: processing`) answers 409 AGENT_PROCESSING; wait until it reads `active` or `paused` and retry. Nothing is refunded, and a deleted agent is not recoverable — duplicate it first if you may want it back. Answers 204 with no body.',
	},
	'agents.activateAgent': {
		riskLevel: 'destructive',
		description: 'Start a draft agent (spends credits).',
	},
	'agents.pauseAgent': {
		riskLevel: 'destructive',
		description:
			'Pause an agent (one-way, there is no resume). Pauses a running agent: its provider subscriptions (for a scrape, its recurring schedule) stop, `status` becomes `paused`, and no further results are delivered or billed. Already-delivered rows stay in the results list. This is one-way through the API: `activate` only accepts drafts, so a paused agent cannot be resumed here; duplicate it and activate the copy instead. A draft has nothing to pause and is refused with 409 AGENT_NOT_RUNNING (pausing one would strand it: activate takes drafts only). An agent that has already expired can still be paused and answers 200. Answers 200 with the agent as GET returns it.',
	},
	'agents.duplicateAgent': {
		riskLevel: 'destructive',
		description: 'Copy an agent as a fresh draft.',
	},
	'research.listResearchProviders': {
		riskLevel: 'read',
		description: 'The research providers a run can use.',
	},
	'research.startResearchRun': {
		riskLevel: 'destructive',
		description: 'Start a Deep Research run.',
	},
	'research.listResearchRuns': {
		riskLevel: 'read',
		description:
			"Research runs currently in flight. The token owner's research runs still in flight (status queued, planning, plan_review, running, generating_csv or uploading), newest first, capped at 50. Finished runs are not listed — read them individually with GET /business/research/runs/{runId}. `prompt` is the text the run was started with and `turnCount` how many research turns it has taken so far. Rate limit: 30 requests per minute, 1000 per day.",
	},
	'research.getResearchRun': {
		riskLevel: 'read',
		description: "A research run's state, report, and result list.",
	},
	'research.listResearchRunEvents': {
		riskLevel: 'read',
		description: "A research run's progress events.",
	},
	'research.cancelResearchRun': {
		riskLevel: 'write',
		description:
			'Cancel an in-flight research run. Requests cancellation of an in-flight run and returns its new status (cancelled). Credits already settled for provider actions are not refunded; reserved credits are released. A run that has already finished (completed, failed or cancelled) cannot be cancelled and answers 409. Rate limit: 30 requests per minute, 1000 per day.',
	},
	'companies.getCompanyFilterOptions': {
		riskLevel: 'read',
		description: 'Get the accepted company-search filter values.',
	},
	'companies.autocompleteCompanySearchField': {
		riskLevel: 'read',
		description: 'Suggest values for company, location and state filters.',
	},
	'companies.searchCompanies': {
		riskLevel: 'destructive',
		description:
			'Run a company search. Find companies by a plain-English sentence or by filters (industry, headquarters location, headcount, revenue, funding stage, technologies): name, domains, LinkedIn page, firmographics and logo for each match, 1 credit per company returned. The company twin of the people search. The filter source is exactly one of: literal `filters`, a stored COMPANY saved search (`savedSearchId` / `savedSearchName`), or a natural-language `query` (converted into filters server-side; criteria it could not map come back as `unresolvedCriteria`). A people saved search answers 422 SAVED_SEARCH_TYPE_MISMATCH.',
	},
	'companies.saveCompanySearchToList': {
		riskLevel: 'destructive',
		description:
			'Save company-search results into a list. Run the search server-side and save up to `limit` matches into a company list. Same filter-source contract as POST /companies/search — exactly one of `filters`, `savedSearchId`, `savedSearchName` or `query`. The destination is exactly one of `listId` or `listName`; `listName` is create-or-reuse by exact name (case-insensitive), a name shared by two lists is a 409, and system list names are refused.',
	},
	'companies.saveSelectedCompaniesToList': {
		riskLevel: 'destructive',
		description: 'Save hand-picked companies to a company list.',
	},
	'savedSearches.list': {
		riskLevel: 'read',
		description:
			"List the token owner's saved searches. Every saved search the token owner has, people and company alike, newest-updated first; `?type=people|company` narrows to one kind. The listing is complete — there is no paging.",
	},
	'savedSearches.createSavedSearch': {
		riskLevel: 'write',
		description:
			'Create a saved search. Store a search under a name. `type` picks the kind — `people` (the default) or `company` — and decides which language `filters` must speak: people filters are the keys POST /prospects/search takes, company filters the keys POST /companies/search takes. Either way the search opens identically in the product UI, and the created row comes back with its filters in that same search vocabulary, ready to re-send.',
	},
	'savedSearches.getSavedSearch': {
		riskLevel: 'read',
		description:
			'Get one saved search. One saved search of either kind, with its filters in the language the matching search endpoint accepts — POST /prospects/search for `searchType: people`, POST /companies/search for `searchType: company`. `ignoredFilterKeys` names stored keys with no equivalent search field, which were dropped from `filters`. A search that is not yours is 404, identically to one that does not exist.',
	},
	'savedSearches.updateSavedSearch': {
		riskLevel: 'write',
		description:
			"Rename a saved search or replace its filters. Rename a saved search, replace its filters, or both — at least one of `title` and `filters` is required. A search's type is immutable, so `filters` must speak the stored search's own language: the keys POST /prospects/search takes for a `people` search, the keys POST /companies/search takes for a `company` one. The replacement is wholesale, not a merge.",
	},
	'savedSearches.deleteSavedSearch': {
		riskLevel: 'destructive',
		description:
			'Delete a saved search. Permanently delete one saved search of either kind. Nothing else is touched: lists, campaigns and contacts saved from the search are unaffected. Deleting is not idempotent — repeating the call answers 404 SAVED_SEARCH_NOT_FOUND, as does a search that is not yours.',
	},
	'savedSearches.runSavedSearch': {
		riskLevel: 'destructive',
		description:
			'Replay a saved search. Replay a stored PEOPLE saved search. Equivalent to POST /prospects/search with `savedSearchId`; both echo the resolved filters, and this one always includes `ignoredFilterKeys` because the source is always a stored search.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			"List the token owner's list folders of one kind. The token owner's folders of one kind: `contactList` and `companyList` folders organise lists (the `folderId` on `GET /business/lists` rows and `PATCH /business/lists/{listId}`), `campaign` folders organise campaigns, and `agent` folders organise agents. Not paginated — every folder of the kind is returned.",
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a list folder. Creates a folder of the given kind (`contactList` by default). List-folder names are unique per kind (409 FOLDER_NAME_TAKEN); campaign and agent folders are created in their own services and answer their codes. Put lists into the folder with `PATCH /business/lists/{listId}` (`folderId`).',
	},
	'folders.renameFolder': {
		riskLevel: 'write',
		description:
			"Rename a folder. Renames a folder. List folders (`contactList`/`companyList`) resolve by id alone; pass `?type=campaign` or `?type=agent` to rename a campaign or agent folder, which live in their own services. The new name must be unused among folders of the same kind (409 FOLDER_NAME_TAKEN). The response is the rename echo — the folder's id and its new name.",
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a folder (its lists move to the root). Deletes a folder; the lists (or campaigns/agents) it held are not deleted and move back to the root. List folders resolve by id alone; pass `?type=campaign` or `?type=agent` for those folder kinds.',
	},
	'exclusions.list': {
		riskLevel: 'read',
		description: "List your team's exclusions.",
	},
	'exclusions.create': {
		riskLevel: 'write',
		description:
			"Exclude a list's people or companies from campaign enrolment.",
	},
	'exclusions.delete': {
		riskLevel: 'destructive',
		description:
			"Remove an exclusion. Removes one of your team's exclusions, whoever registered it, as Delete does in the app's Settings > Exclusions. The list and its rows are untouched. Campaigns stop skipping the list's people or companies from their next enrolment on: removing the exclusion does not itself enrol the leads it kept out, though a later enrolment, such as a dynamic campaign's next refresh, can now take them. Rate limit: 30 requests per minute and 2,000 per day per token owner, shared by every /business/exclusions endpoint.",
	},
	'contacts.resolveContactByLinkedinUrl': {
		riskLevel: 'read',
		description: "Resolve the caller's contact by LinkedIn URL.",
	},
	'contacts.enrichContact': {
		riskLevel: 'destructive',
		description:
			'Enrich one person and save them as a contact. Finds the email, the phone or both for one person while the caller waits, as single-contact enrichment in the app does, and saves them on your contact: a person saved with an email or a phone is in your All Enriched Contacts. Name the person one way: `contactId` (a contact your team holds), `linkedinUrl` (when the person is already your contact, that contact is enriched), or a name (`firstName`, `lastName` or `fullName`) with `companyName` or `companyDomain`.',
	},
	'contacts.startContactEnrichmentJob': {
		riskLevel: 'destructive',
		description:
			'Enrich up to 100 people in the background and save them as contacts. Enriches up to 100 people in one background job, each as POST /business/contacts/enrich does: the same run, the same prices and the same save onto your contact, so a person saved with an email or a phone is in your All Enriched Contacts. Name each person one way: `contactId` (a contact your team holds), `linkedinUrl`, or a name (`firstName`, `lastName` or `fullName`) with `companyName` or `companyDomain`. `mode` and `providers` apply to every person.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			"Get one contact. One contact your team holds (one saved to a list by you or a teammate), in the shape the rows of GET /business/lists/{listId}/rows carry it, without what only a list gives a row (`icpMatch`, `lists` and `columnValues`). The emails, phones and primaries are your own, as on a list row: a contact only a teammate saved comes back with none of them until you save or enrich it. `engagement` is the contact's campaign engagement across your campaigns. A contact your team does not hold answers 404 CONTACT_NOT_FOUND, as a missing one does. Free to call.",
	},
	'contacts.update': {
		riskLevel: 'write',
		description: "Set a contact's primary email and/or phone.",
	},
	'contacts.listContactActivities': {
		riskLevel: 'read',
		description: "A contact's activity timeline.",
	},
	'contacts.addContactEmail': {
		riskLevel: 'write',
		description:
			"Add an email to a contact. Adds an address to your view of a contact your team holds, as the app's Add email does, and makes it your primary email for the contact. It is marked `unverified` until a check rates it. A teammate who holds the contact gets the address too (as their primary only when they have none). Answers 201 when the address was added and 200 when the contact already had it, with your `emails` and `primaryEmail` as they now stand. Free to call.",
	},
	'contacts.removeContactEmail': {
		riskLevel: 'destructive',
		description: 'Remove an email added by hand.',
	},
	'contacts.addContactPhone': {
		riskLevel: 'write',
		description:
			"Add a phone to a contact. Adds a number, in international (E.164) form, to your view of a contact your team holds, as the app's Add phone does, and makes it your primary phone for the contact. A number already on another of your team's contacts is refused. A teammate who holds the contact gets the number too (as their primary only when they have none). Answers 201 when the number was added, with your `phones` and `primaryPhone` as they now stand. A number your record of the contact already holds answers 200 and changes nothing, your primary phone included (set that with PATCH /business/contacts/{contactId}). Free to call.",
	},
	'contacts.removeContactPhone': {
		riskLevel: 'destructive',
		description: 'Remove a phone added by hand.',
	},
	'contacts.rateContactEmail': {
		riskLevel: 'write',
		description:
			"Report a contact's email as wrong, or confirm it. Rates one of a contact's addresses for your whole team, as the app's thumbs up and down do: `bad` reports it as wrong, `good` confirms it or takes back an earlier `bad`. Your team's latest rating stands, so sending the same rating again changes nothing. A `bad` address keeps the providers that found it from being asked again for this contact when it is enriched. The address must be one your team holds for the contact. Free to call.",
	},
	'contacts.rateContactPhone': {
		riskLevel: 'write',
		description:
			"Report a contact's phone as wrong, or confirm it. Rates one of a contact's numbers for your whole team, as the app's thumbs up and down do: `bad` reports it as wrong, `good` confirms it or takes back an earlier `bad`. Your team's latest rating stands, so sending the same rating again changes nothing. The number must be one your team holds for the contact, written as the contact's `phones` lists it. Free to call.",
	},
	'contacts.startDedupeScan': {
		riskLevel: 'write',
		description: 'Start an async duplicate-contact scan (returns a jobId).',
	},
	'contacts.startDedupeMerge': {
		riskLevel: 'destructive',
		description: 'Merge the duplicate groups a completed scan found.',
	},
	'contacts.getDedupeJob': {
		riskLevel: 'read',
		description:
			'Poll a dedupe scan or merge job (groups / totals when completed).',
	},
} as const;
