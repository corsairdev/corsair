// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { ack, define } from './define';

const inputSchema1 = z.strictObject({
	query: z.string().min(1).max(2000).optional(),
	filters: z.record(z.string(), z.json()).optional(),
	savedSearchId: z.string().min(24).max(24).optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	linkedinUrl: z.string().min(1).max(2048).optional(),
	limit: z.int().min(1).max(100).optional(),
	cursor: z.string().min(1).max(65536).optional(),
});
const outputSchema2 = z.looseObject({
	data: z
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
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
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
	unappliedCompanyNames: z.array(z.record(z.string(), z.json())).nullish(),
});
const inputSchema3 = z.strictObject({
	query: z.string().min(1).max(2000).optional(),
	filters: z.record(z.string(), z.json()).optional(),
	savedSearchId: z.string().min(24).max(24).optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
});
const outputSchema4 = z.looseObject({
	status: z.string().nullish(),
	total: z.number().nullish(),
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
	unappliedCompanyNames: z.array(z.record(z.string(), z.json())).nullish(),
});
const outputSchema5 = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.looseObject({
				valueShape: z.string().nullish(),
				values: z
					.array(
						z.looseObject({
							label: z.unknown().nullish(),
							value: z.unknown().nullish(),
						}),
					)
					.nullish(),
				autocomplete: z.string().nullish(),
			}),
		)
		.nullish(),
	jobTitleRoleToSubRole: z.record(z.string(), z.array(z.string())).nullish(),
});
const inputSchema6 = z.strictObject({
	query: z.string().min(1).max(2000).optional(),
	filters: z.record(z.string(), z.json()).optional(),
	savedSearchId: z.string().min(24).max(24).optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	limit: z.int().min(1).max(100).optional(),
	cursor: z.string().min(1).max(65536).optional(),
});
const outputSchema7 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				preferred_name: z.string().nullish(),
				names: z.array(z.string()).nullish(),
				domains: z.array(z.string()).nullish(),
				linkedin_primary_slug: z.string().nullish(),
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
	pagination: z
		.looseObject({
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	unresolvedCriteria: z.array(z.string()).nullish(),
	unmatchedDomains: z.array(z.string()).nullish(),
});
const inputSchema8 = z.strictObject({
	query: z.string().min(1).max(2000).optional(),
	filters: z.record(z.string(), z.json()).optional(),
	savedSearchId: z.string().min(24).max(24).optional(),
	savedSearchName: z.string().min(1).max(255).optional(),
	limit: z.int().min(1).max(10000),
	listId: z.string().min(24).max(24),
});
const outputSchema9 = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	listId: z.string().nullish(),
	find: z.string().nullish(),
	providers: z.string().nullish(),
	progress: z
		.looseObject({ done: z.number().nullish(), total: z.number().nullish() })
		.nullish(),
	units: z
		.array(
			z.looseObject({
				item: z.string().nullish(),
				units: z.number().nullish(),
			}),
		)
		.nullish(),
	chargedUsd: z.string().nullish(),
	results: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				personId: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							email: z.unknown().nullish(),
							status: z.unknown().nullish(),
							atCurrentCompany: z.unknown().nullish(),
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
				primaryEmail: z.string().nullish(),
				primaryPhone: z.string().nullish(),
				found: z
					.looseObject({
						email: z
							.looseObject({
								email: z.unknown().nullish(),
								foundBy: z.unknown().nullish(),
							})
							.nullish(),
						phone: z
							.looseObject({
								phoneNumber: z.unknown().nullish(),
								foundBy: z.unknown().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				error: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	createdAt: z.string().nullish(),
	finishedAt: z.string().nullish(),
});
const outputSchema10 = z.looseObject({
	fields: z
		.record(
			z.string(),
			z.looseObject({
				valueShape: z.string().nullish(),
				values: z
					.array(
						z.looseObject({
							label: z.unknown().nullish(),
							value: z.unknown().nullish(),
						}),
					)
					.nullish(),
				autocomplete: z.string().nullish(),
			}),
		)
		.nullish(),
	industries: z.array(z.unknown()).nullish(),
	linkedinIndustries: z.array(z.unknown()).nullish(),
	countries: z.array(z.unknown()).nullish(),
	fundingStages: z.array(z.unknown()).nullish(),
	statuses: z.array(z.unknown()).nullish(),
	technologies: z.array(z.unknown()).nullish(),
});
const outputSchema11 = z.looseObject({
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
const inputSchema12 = z.strictObject({
	name: z.string().min(1).max(255).optional(),
	domain: z.string().min(1).max(253).optional(),
	linkedinUrl: z.string().min(1).max(2048).optional(),
});
const outputSchema13 = z.looseObject({
	status: z.string().nullish(),
	company: z
		.union([
			z.looseObject({
				name: z.unknown().nullish(),
				domain: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				logoUrl: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
});
const inputSchema14 = z.strictObject({
	company: z.strictObject({
		name: z.string().min(1).max(255).optional(),
		domain: z.string().min(1).max(253).optional(),
		linkedinUrl: z.string().min(1).max(2048).optional(),
	}),
	filters: z.record(z.string(), z.json()).optional(),
	limit: z.int().min(1).max(25).optional(),
	cursor: z.string().min(1).max(65536).optional(),
});
const outputSchema15 = z.looseObject({
	status: z.string().nullish(),
	company: z
		.union([
			z.looseObject({
				name: z.unknown().nullish(),
				domain: z.unknown().nullish(),
				linkedinUrl: z.unknown().nullish(),
				logoUrl: z.unknown().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	data: z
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
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema16 = z.looseObject({
	id: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	filters: z.record(z.string(), z.json()).nullish(),
	ignoredFilterKeys: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputSchema17 = z.looseObject({
	savedSearches: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				filters: z.record(z.string(), z.json()).nullish(),
				ignoredFilterKeys: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema18 = z.strictObject({
	limit: z.int().min(1).max(100).optional(),
	cursor: z.string().min(1).max(65536).optional(),
	linkedinUrl: z.string().min(1).max(2048).optional(),
});
const outputSchema19 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	rowCount: z.number().nullish(),
	createdAt: z.string().nullish(),
	folderId: z.string().nullish(),
});
const outputSchema20 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				rowCount: z.number().nullish(),
				createdAt: z.string().nullish(),
				folderId: z.string().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema21 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	folderId: z.string().nullish(),
	status: z.string().nullish(),
	rowCount: z.number().nullish(),
	metrics: z
		.looseObject({
			totalEnriched: z.number().nullish(),
			totalWithLinkedin: z.number().nullish(),
			totalWithProfessionalEmail: z.number().nullish(),
			totalWithPersonalEmail: z.number().nullish(),
			totalWithValidPhone: z.number().nullish(),
		})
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
});
const inputSchema22 = z.strictObject({
	name: z.string().min(1).max(255).optional(),
	folderId: z.string().min(24).max(24).nullish(),
	folderName: z.string().min(1).max(120).optional(),
});
const outputSchema23 = z.looseObject({
	type: z.string().nullish(),
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				linkedinUrl: z.string().nullish(),
				profilePictureUrl: z.string().nullish(),
				jobTitle: z.string().nullish(),
				companyName: z.string().nullish(),
				companyDomain: z.string().nullish(),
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
				primaryEmail: z.string().nullish(),
				primaryPhone: z.string().nullish(),
				icpMatch: z.boolean().nullish(),
				lists: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						}),
					)
					.nullish(),
				name: z.string().nullish(),
				domain: z.string().nullish(),
				industry: z.string().nullish(),
				employeeCount: z.number().nullish(),
				revenue: z.number().nullish(),
				headquartersCountry: z.string().nullish(),
				engagement: z.string().nullish(),
				source: z.string().nullish(),
				location: z
					.looseObject({
						city: z.string().nullish(),
						state: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
				columnValues: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const inputSchema24 = z.strictObject({
	rows: z
		.array(
			z.strictObject({
				firstName: z.string().max(200).optional(),
				lastName: z.string().max(200).optional(),
				email: z.string().max(320).optional(),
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
const inputSchema25 = z.strictObject({
	companies: z
		.array(
			z.object({
				preferred_name: z.string().nullish(),
				domains: z.array(z.string()).nullish(),
				linkedin_primary_slug: z.string().nullish(),
			}),
		)
		.min(1)
		.max(100),
});
const outputSchema26 = z.looseObject({
	companyIds: z.array(z.string()).nullish(),
	skipped: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema27 = z.strictObject({
	personId: z.string().min(24).max(24).optional(),
	linkedinUrl: z.string().max(500).optional(),
	firstName: z.string().min(1).max(200).optional(),
	lastName: z.string().min(1).max(200).optional(),
	fullName: z.string().min(1).max(400).optional(),
	companyName: z.string().min(1).max(300).optional(),
	companyDomain: z.string().min(1).max(300).optional(),
	find: z.enum(['email', 'phone', 'email_and_phone']).optional(),
	providers: z.enum(['package', 'waterfall']).optional(),
});
const outputSchema28 = z.looseObject({
	personId: z.string().nullish(),
	emails: z
		.array(
			z.looseObject({
				email: z.string().nullish(),
				status: z.string().nullish(),
				atCurrentCompany: z.boolean().nullish(),
			}),
		)
		.nullish(),
	phones: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryEmail: z.string().nullish(),
	primaryPhone: z.string().nullish(),
	found: z
		.looseObject({
			email: z
				.looseObject({
					email: z.string().nullish(),
					foundBy: z.string().nullish(),
				})
				.nullish(),
			phone: z
				.looseObject({
					phoneNumber: z.string().nullish(),
					foundBy: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const inputSchema29 = z.strictObject({
	people: z
		.array(
			z.strictObject({
				personId: z.string().min(24).max(24).optional(),
				linkedinUrl: z.string().max(500).optional(),
				firstName: z.string().min(1).max(200).optional(),
				lastName: z.string().min(1).max(200).optional(),
				fullName: z.string().min(1).max(400).optional(),
				companyName: z.string().min(1).max(300).optional(),
				companyDomain: z.string().min(1).max(300).optional(),
			}),
		)
		.min(1)
		.max(100),
	find: z.enum(['email', 'phone', 'email_and_phone']).optional(),
	providers: z.enum(['package', 'waterfall']).optional(),
	maxSpendUsd: z.number().min(0.01).max(1000000).optional(),
});
const inputSchema30 = z.strictObject({
	find: z.enum(['email', 'phone', 'email_and_phone']).optional(),
	providers: z.enum(['package', 'waterfall']).optional(),
	maxRows: z.int().min(1).max(10000).optional(),
	offset: z.int().min(0).optional(),
	maxSpendUsd: z.number().min(0.01).max(1000000).optional(),
});
const outputSchema31 = z.looseObject({
	accounts: z
		.array(
			z.looseObject({
				channel: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				isActive: z.boolean().nullish(),
				isConnected: z.boolean().nullish(),
				emailAddress: z.string().nullish(),
				provider: z.string().nullish(),
				dailyCapacity: z.number().nullish(),
				availableCapacity: z.number().nullish(),
				needsReauthAt: z.string().nullish(),
				needsReauthReason: z.string().nullish(),
				warmup: z
					.looseObject({
						status: z.string().nullish(),
						startedAt: z.string().nullish(),
						daysActive: z.number().nullish(),
						last7Days: z
							.looseObject({
								sent: z.unknown().nullish(),
								inbox: z.unknown().nullish(),
								spam: z.unknown().nullish(),
							})
							.nullish(),
						dnsGrade: z.string().nullish(),
					})
					.nullish(),
				email: z.string().nullish(),
				publicIdentifier: z.string().nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				dailyLimits: z
					.looseObject({
						invitations: z.number().nullish(),
						messages: z.number().nullish(),
					})
					.nullish(),
				dailyRemaining: z
					.looseObject({
						invitations: z.number().nullish(),
						messages: z.number().nullish(),
					})
					.nullish(),
				weeklyLimits: z
					.looseObject({
						invitations: z.number().nullish(),
						messages: z.number().nullish(),
					})
					.nullish(),
				weeklyRemaining: z
					.looseObject({
						invitations: z.number().nullish(),
						messages: z.number().nullish(),
					})
					.nullish(),
				signature: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema32 = z.strictObject({
	emailAddress: z.string().max(320),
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
const outputSchema33 = z.looseObject({
	channel: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isConnected: z.boolean().nullish(),
	emailAddress: z.string().nullish(),
	provider: z.string().nullish(),
	dailyCapacity: z.number().nullish(),
	availableCapacity: z.number().nullish(),
	needsReauthAt: z.string().nullish(),
	needsReauthReason: z.string().nullish(),
	warmup: z
		.looseObject({
			status: z.string().nullish(),
			startedAt: z.string().nullish(),
			daysActive: z.number().nullish(),
			last7Days: z
				.looseObject({
					sent: z.number().nullish(),
					inbox: z.number().nullish(),
					spam: z.number().nullish(),
				})
				.nullish(),
			dnsGrade: z.string().nullish(),
		})
		.nullish(),
	email: z.string().nullish(),
	publicIdentifier: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	dailyLimits: z
		.looseObject({
			invitations: z.number().nullish(),
			messages: z.number().nullish(),
		})
		.nullish(),
	dailyRemaining: z
		.looseObject({
			invitations: z.number().nullish(),
			messages: z.number().nullish(),
		})
		.nullish(),
	weeklyLimits: z
		.looseObject({
			invitations: z.number().nullish(),
			messages: z.number().nullish(),
		})
		.nullish(),
	weeklyRemaining: z
		.looseObject({
			invitations: z.number().nullish(),
			messages: z.number().nullish(),
		})
		.nullish(),
	signature: z.string().nullish(),
});
const inputSchema34 = z.strictObject({
	mailboxes: z
		.array(
			z.strictObject({
				emailAddress: z.string().max(320),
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
const outputSchema35 = z.looseObject({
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
const inputSchema36 = z.strictObject({
	name: z.string().max(200).optional(),
	dailyCapacity: z.int().min(1).max(15).optional(),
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
	signature: z.string().max(10000).optional(),
});
const inputSchema37 = z.strictObject({
	name: z.string().min(1).max(200),
	type: z.enum(['manual', 'ai-generated']).optional(),
	listIds: z.array(z.string().min(24).max(24)).min(1).max(10),
	channels: z
		.array(
			z.enum(['email', 'linkedin_connection', 'linkedin_message', 'inmail']),
		)
		.min(1)
		.max(10)
		.optional(),
	templateId: z.string().min(24).max(24).optional(),
	prompt: z.string().max(5000).optional(),
	writingStyleId: z.string().min(24).max(24).optional(),
	knowledgeHubId: z.string().min(24).max(24).optional(),
	startDate: z.string().optional(),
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
	excludeLists: z.array(z.string().min(24).max(24)).max(10).optional(),
	excludeCompanyLists: z.array(z.string().min(24).max(24)).max(20).optional(),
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
	addUnsubscribeLink: z.literal(true).optional(),
	openRateTrackingEnabledAt: z.string().optional(),
	clickTrackingEnabledAt: z.string().optional(),
	sendOnlyToValidatedEmailsEnabledAt: z.string().optional(),
	dailyEmailLimit: z.int().min(1).max(10000).optional(),
	dailyLinkedinConnectionLimit: z.int().min(1).max(10000).optional(),
	dailyLinkedinMessageLimit: z.int().min(1).max(10000).optional(),
	ctaLink: z.string().max(2000).optional(),
});
const outputSchema38 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				isCompleted: z.boolean().nullish(),
				type: z.string().nullish(),
				createdAt: z.string().nullish(),
				startDate: z.string().nullish(),
				leadsStatus: z.string().nullish(),
				channels: z.array(z.string()).nullish(),
				isDynamic: z.boolean().nullish(),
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
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema39 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	initializationStatus: z.string().nullish(),
	listIds: z.array(z.string()).nullish(),
	startDate: z.string().nullish(),
	timezone: z.string().nullish(),
	emailDays: z.array(z.string()).nullish(),
	excludeLists: z.array(z.string()).nullish(),
	excludeCompanyLists: z.array(z.string()).nullish(),
	excludeContacted: z.string().nullish(),
	excludeEngagedContacts: z.boolean().nullish(),
	isDynamic: z.boolean().nullish(),
	addUnsubscribeLink: z.boolean().nullish(),
	openRateTrackingEnabledAt: z.string().nullish(),
	clickTrackingEnabledAt: z.string().nullish(),
	dailyEmailLimit: z.number().nullish(),
	dailyLinkedinConnectionLimit: z.number().nullish(),
	dailyLinkedinMessageLimit: z.number().nullish(),
	ctaLink: z.string().nullish(),
});
const inputSchema40 = z.strictObject({
	name: z.string().min(1).max(200).optional(),
	listIds: z.array(z.string().min(24).max(24)).min(1).max(10).optional(),
	startDate: z.string().optional(),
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
	excludeLists: z.array(z.string().min(24).max(24)).max(10).optional(),
	excludeCompanyLists: z.array(z.string().min(24).max(24)).max(20).optional(),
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
	addUnsubscribeLink: z.literal(true).optional(),
	openRateTrackingEnabledAt: z.string().optional(),
	clickTrackingEnabledAt: z.string().optional(),
	sendOnlyToValidatedEmailsEnabledAt: z.string().optional(),
	dailyEmailLimit: z.int().min(1).max(10000).optional(),
	dailyLinkedinConnectionLimit: z.int().min(1).max(10000).optional(),
	dailyLinkedinMessageLimit: z.int().min(1).max(10000).optional(),
	ctaLink: z.string().max(2000).optional(),
});
const outputSchema41 = z.looseObject({
	ready: z.boolean().nullish(),
	reason: z.string().nullish(),
	people: z
		.looseObject({
			total: z.number().nullish(),
			withEmail: z.number().nullish(),
			withoutEmail: z.number().nullish(),
			withLinkedin: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema42 = z.looseObject({
	totalSent: z.number().nullish(),
	totalOpened: z.number().nullish(),
	totalClicked: z.number().nullish(),
	totalReplied: z.number().nullish(),
});
const outputSchema43 = z.looseObject({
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
				weightsChangedAt: z.string().nullish(),
				waiting: z.number().nullish(),
				allTime: z
					.looseObject({
						entered: z.number().nullish(),
						replied: z.number().nullish(),
						isSmallSample: z.boolean().nullish(),
						arms: z.array(z.unknown()).nullish(),
					})
					.nullish(),
				sinceChange: z
					.looseObject({
						entered: z.number().nullish(),
						replied: z.number().nullish(),
						isSmallSample: z.boolean().nullish(),
						arms: z.array(z.unknown()).nullish(),
					})
					.nullish(),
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
const outputSchema44 = z.looseObject({
	variables: z
		.array(
			z.looseObject({
				token: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				listId: z.string().nullish(),
				listName: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema45 = z.looseObject({
	id: z.string().nullish(),
	listIds: z.array(z.string()).nullish(),
	alreadyPresent: z.boolean().nullish(),
	enrollmentStarted: z.boolean().nullish(),
});
const outputSchema46 = z.looseObject({
	addedCount: z.number().nullish(),
	activationStarted: z.boolean().nullish(),
	people: z
		.array(
			z.looseObject({
				personId: z.string().nullish(),
				outcome: z.string().nullish(),
				leadId: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema47 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				personId: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				linkedinUrl: z.string().nullish(),
				companyName: z.string().nullish(),
				companyUrl: z.string().nullish(),
				status: z.string().nullish(),
				outcome: z.string().nullish(),
				sentSteps: z.number().nullish(),
				totalSteps: z.number().nullish(),
				openCount: z.number().nullish(),
				clickCount: z.number().nullish(),
				hasOpened: z.boolean().nullish(),
				hasClicked: z.boolean().nullish(),
				hasReplied: z.boolean().nullish(),
				hasConnected: z.boolean().nullish(),
				repliedInOtherCampaignAt: z.string().nullish(),
				repliedInOtherCampaignId: z.string().nullish(),
				firstMessageReceivedAt: z.string().nullish(),
				firstSentBy: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						channel: z.string().nullish(),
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
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema48 = z.looseObject({
	id: z.string().nullish(),
	nextSend: z
		.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
			channel: z.string().nullish(),
			scheduledAt: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema49 = z.looseObject({
	steps: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				channel: z.string().nullish(),
				type: z.string().nullish(),
				sequenceNumber: z.number().nullish(),
				daysBetween: z.number().nullish(),
				title: z.string().nullish(),
				topic: z.string().nullish(),
				subject: z.string().nullish(),
				body: z.string().nullish(),
				cc: z.array(z.string()).nullish(),
				parentStepId: z.string().nullish(),
				branchKey: z.string().nullish(),
				conditionType: z.string().nullish(),
				splitArms: z
					.array(
						z.looseObject({
							key: z.unknown().nullish(),
							label: z.unknown().nullish(),
							weight: z.unknown().nullish(),
						}),
					)
					.nullish(),
				splitWeightsChangedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema50 = z.strictObject({
	channel: z.enum([
		'email',
		'linkedin_connection',
		'linkedin_message',
		'linkedin_visit',
		'linkedin_like',
		'inmail',
		'condition',
	]),
	type: z.enum(['manual', 'ai_generated', 'ai_reply']).optional(),
	sequenceNumber: z.int().min(0).max(50),
	daysBetween: z.int().min(0).max(90),
	subject: z.string().max(500).optional(),
	body: z.string().optional(),
	topic: z.string().min(1).max(500).optional(),
	cc: z.array(z.string().max(320)).max(10).optional(),
	parentStepId: z.string().min(24).max(24).optional(),
	branchKey: z
		.union([
			z.literal('yes'),
			z.literal('no'),
			z.literal('a'),
			z.literal('b'),
			z.literal(null),
		])
		.optional(),
	conditionType: z
		.enum(['invite_accepted', 'clicked_link', 'ab_split'])
		.optional(),
	splitArms: z
		.array(
			z.strictObject({
				key: z.enum(['a', 'b']),
				label: z.string().max(40).optional(),
				weight: z.int().min(0).max(100),
			}),
		)
		.min(2)
		.max(2)
		.optional(),
});
const outputSchema51 = z.looseObject({
	id: z.string().nullish(),
	channel: z.string().nullish(),
	type: z.string().nullish(),
	sequenceNumber: z.number().nullish(),
	daysBetween: z.number().nullish(),
	title: z.string().nullish(),
	topic: z.string().nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	cc: z.array(z.string()).nullish(),
	parentStepId: z.string().nullish(),
	branchKey: z.string().nullish(),
	conditionType: z.string().nullish(),
	splitArms: z
		.array(
			z.looseObject({
				key: z.string().nullish(),
				label: z.string().nullish(),
				weight: z.number().nullish(),
			}),
		)
		.nullish(),
	splitWeightsChangedAt: z.string().nullish(),
});
const inputSchema52 = z.strictObject({
	subject: z.string().max(500).optional(),
	body: z.string().max(50000).optional(),
	topic: z.string().max(1000).optional(),
	daysBetween: z.int().min(0).max(365).optional(),
	splitArms: z
		.array(
			z.strictObject({
				key: z.enum(['a', 'b']),
				label: z.string().max(40).optional(),
				weight: z.int().min(0).max(100),
			}),
		)
		.min(2)
		.max(2)
		.optional(),
});
const outputSchema53 = z.looseObject({
	stepId: z.string().nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	channel: z.string().nullish(),
	type: z.string().nullish(),
	person: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			jobTitle: z.string().nullish(),
			companyName: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema54 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				campaignId: z.string().nullish(),
				status: z.string().nullish(),
				channel: z.string().nullish(),
				type: z.string().nullish(),
				subject: z.string().nullish(),
				body: z.string().nullish(),
				scheduledAt: z.string().nullish(),
				sentAt: z.string().nullish(),
				outcome: z.string().nullish(),
				fromEmail: z.string().nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
				person: z
					.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						linkedinUrl: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const outputSchema55 = z.looseObject({
	id: z.string().nullish(),
	replacedSendId: z.string().nullish(),
	status: z.string().nullish(),
	subject: z.string().nullish(),
	scheduledAt: z.string().nullish(),
});
const outputSchema56 = z.looseObject({
	templates: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				timezone: z.string().nullish(),
				emailDays: z.array(z.string()).nullish(),
				emailStartHour: z.string().nullish(),
				emailEndHour: z.string().nullish(),
				listIds: z.array(z.string()).nullish(),
				generalTopic: z.string().nullish(),
				createdAt: z.string().nullish(),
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
});
const outputSchema57 = z.looseObject({
	knowledgeHubs: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				companyName: z.string().nullish(),
				status: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema58 = z.strictObject({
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
});
const outputSchema59 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	companyName: z.string().nullish(),
	status: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	websites: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				includeSubPages: z.boolean().nullish(),
				isCompetitor: z.boolean().nullish(),
				parentUrl: z.string().nullish(),
				lastCrawledAt: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				text: z.string().nullish(),
				filename: z.string().nullish(),
				isCompetitor: z.boolean().nullish(),
				hasAttachment: z.boolean().nullish(),
			}),
		)
		.nullish(),
	updatedAt: z.string().nullish(),
});
const inputSchema60 = z.strictObject({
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
				filename: z.string().min(1).max(255),
				isCompetitor: z.boolean().optional(),
			}),
		)
		.min(1)
		.max(50)
		.optional(),
});
const outputSchema61 = z.looseObject({
	pages: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				content: z.string().nullish(),
				category: z.string().nullish(),
				origin: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema62 = z.strictObject({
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
const outputSchema63 = z.looseObject({
	id: z.string().nullish(),
	title: z.string().nullish(),
	content: z.string().nullish(),
	category: z.string().nullish(),
	origin: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outputSchema64 = z.looseObject({
	writingStyles: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				isDefault: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema65 = z.looseObject({
	trackingDomains: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				hostname: z.string().nullish(),
				status: z.string().nullish(),
				dnsTarget: z.string().nullish(),
				verifiedAt: z.string().nullish(),
				lastCheckedAt: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema66 = z.looseObject({
	id: z.string().nullish(),
	hostname: z.string().nullish(),
	status: z.string().nullish(),
	dnsTarget: z.string().nullish(),
	verifiedAt: z.string().nullish(),
	lastCheckedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const outputSchema67 = z.looseObject({
	exclusions: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				listId: z.string().nullish(),
				listName: z.string().nullish(),
				listType: z.string().nullish(),
				matchedPeopleCount: z.number().nullish(),
				matchedCompanyCount: z.number().nullish(),
				createdAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema68 = z.looseObject({
	id: z.string().nullish(),
	listId: z.string().nullish(),
	listName: z.string().nullish(),
	listType: z.string().nullish(),
	matchedPeopleCount: z.number().nullish(),
	matchedCompanyCount: z.number().nullish(),
	createdAt: z.string().nullish(),
});
const outputSchema69 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				channel: z.string().nullish(),
				mailbox: z.string().nullish(),
				subject: z.string().nullish(),
				participants: z.array(z.unknown()).nullish(),
				messageCount: z.number().nullish(),
				unreadCount: z.number().nullish(),
				labels: z.array(z.string()).nullish(),
				accountId: z.string().nullish(),
				campaignId: z.string().nullish(),
				lastMessage: z
					.looseObject({
						messageId: z.string().nullish(),
						direction: z.string().nullish(),
						from: z
							.looseObject({
								name: z.unknown().nullish(),
								address: z.unknown().nullish(),
							})
							.nullish(),
						text: z.string().nullish(),
						subject: z.string().nullish(),
						sentAt: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
			total: z.number().nullish(),
		})
		.nullish(),
});
const inputSchema70 = z.strictObject({
	conversationIds: z.array(z.string().min(1).max(2048)).min(1).max(50),
	isRead: z.boolean().optional(),
	isFavorite: z.boolean().optional(),
	isArchived: z.boolean().optional(),
	isSpam: z.boolean().optional(),
	isDeleted: z.boolean().optional(),
});
const outputSchema71 = z.looseObject({
	id: z.string().nullish(),
	channel: z.string().nullish(),
	mailbox: z.string().nullish(),
	subject: z.string().nullish(),
	participants: z.array(z.string()).nullish(),
	labels: z.array(z.string()).nullish(),
	messages: z
		.array(
			z.looseObject({
				messageId: z.string().nullish(),
				direction: z.string().nullish(),
				from: z
					.looseObject({
						name: z.string().nullish(),
						address: z.string().nullish(),
					})
					.nullish(),
				to: z
					.array(
						z.looseObject({
							name: z.unknown().nullish(),
							address: z.unknown().nullish(),
						}),
					)
					.nullish(),
				cc: z
					.array(
						z.looseObject({
							name: z.unknown().nullish(),
							address: z.unknown().nullish(),
						}),
					)
					.nullish(),
				bcc: z
					.array(
						z.looseObject({
							name: z.unknown().nullish(),
							address: z.unknown().nullish(),
						}),
					)
					.nullish(),
				subject: z.string().nullish(),
				body: z.string().nullish(),
				isRead: z.boolean().nullish(),
				labels: z.array(z.string()).nullish(),
				attachments: z
					.array(z.looseObject({ filename: z.unknown().nullish() }))
					.nullish(),
				text: z.string().nullish(),
				sender: z
					.looseObject({
						name: z.string().nullish(),
						linkedinUrl: z.string().nullish(),
					})
					.nullish(),
				sentAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inputSchema72 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	isRead: z.boolean().optional(),
	isFavorite: z.boolean().optional(),
	isArchived: z.boolean().optional(),
	isSpam: z.boolean().optional(),
	isDeleted: z.boolean().optional(),
	label: z
		.union([
			z.literal('interested'),
			z.literal('not_interested'),
			z.literal(null),
		])
		.optional(),
});
const outputSchema73 = z.looseObject({
	id: z.string().nullish(),
	channel: z.string().nullish(),
	isRead: z.boolean().nullish(),
	isFavorite: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	isSpam: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
	label: z.union([z.string(), z.null()]).nullish(),
});
const inputSchema74 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	content: z.string().max(100000),
	cc: z.array(z.string().max(320)).max(50).optional(),
	bcc: z.array(z.string().max(320)).max(50).optional(),
	inReplyToMessageId: z.string().min(1).max(1000).optional(),
});
const inputSchema75 = z.strictObject({
	channel: z.enum(['email', 'linkedin']),
	content: z.string().max(100000),
	from: z.string().max(320).optional(),
	to: z.array(z.string().max(320)).min(1).max(50).optional(),
	cc: z.array(z.string().max(320)).max(50).optional(),
	bcc: z.array(z.string().max(320)).max(50).optional(),
	subject: z.string().max(998).optional(),
	scheduledAt: z.iso.datetime({ offset: true }).optional(),
	accountId: z.string().min(1).max(100).optional(),
	linkedinUrl: z.string().max(500).optional(),
	inMail: z.boolean().optional(),
});
const outputSchema76 = z.looseObject({
	key: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			prefix: z.string().nullish(),
			lastFour: z.string().nullish(),
			scope: z
				.looseObject({
					kind: z.string().nullish(),
					products: z.array(z.string()).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			expiresAt: z.string().nullish(),
			dailySpend: z
				.looseObject({
					spentUsd: z.string().nullish(),
					capUsd: z.string().nullish(),
					remainingUsd: z.string().nullish(),
					resetsAt: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	org: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema77 = z.looseObject({
	rateLimits: z
		.array(
			z.looseObject({
				group: z.string().nullish(),
				limit: z.number().nullish(),
				windowSeconds: z.number().nullish(),
				remaining: z.number().nullish(),
				resetsAt: z.string().nullish(),
			}),
		)
		.nullish(),
	keyDailySpend: z
		.looseObject({
			spentUsd: z.string().nullish(),
			capUsd: z.string().nullish(),
			remainingUsd: z.string().nullish(),
			resetsAt: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema78 = z.looseObject({
	balanceUsd: z.string().nullish(),
	heldUsd: z.string().nullish(),
	availableUsd: z.string().nullish(),
	autoRecharge: z.looseObject({ isEnabled: z.boolean().nullish() }).nullish(),
	keyDailySpend: z
		.looseObject({
			spentUsd: z.string().nullish(),
			capUsd: z.string().nullish(),
			remainingUsd: z.string().nullish(),
			resetsAt: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema79 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				sequence: z.number().nullish(),
				createdAt: z.string().nullish(),
				type: z.string().nullish(),
				amountUsd: z.string().nullish(),
				balanceAfterUsd: z.string().nullish(),
				actor: z
					.looseObject({
						kind: z.string().nullish(),
						apiKeyId: z.string().nullish(),
						apiKeyName: z.string().nullish(),
					})
					.nullish(),
				product: z.string().nullish(),
				endpoint: z.string().nullish(),
				units: z.number().nullish(),
				requestId: z.string().nullish(),
				accountFee: z
					.looseObject({
						accountId: z.string().nullish(),
						accountName: z.string().nullish(),
						periodStartsAt: z.string().nullish(),
						periodEndsAt: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema80 = z.looseObject({
	version: z.string().nullish(),
	currency: z.string().nullish(),
	prices: z
		.array(
			z.looseObject({
				item: z.string().nullish(),
				unit: z.string().nullish(),
				chargedWhen: z.string().nullish(),
				unitPriceUsd: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema81 = z.looseObject({
	days: z
		.array(
			z.looseObject({
				day: z.string().nullish(),
				calls: z.number().nullish(),
				billedUnits: z.number().nullish(),
				misses: z.number().nullish(),
				errors4xx: z.number().nullish(),
				errors5xx: z.number().nullish(),
				costUsd: z.string().nullish(),
				rateLimited: z.number().nullish(),
				byProduct: z
					.array(
						z.looseObject({
							product: z.unknown().nullish(),
							calls: z.unknown().nullish(),
							costUsd: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	endpoints: z
		.array(
			z.looseObject({
				endpoint: z.string().nullish(),
				product: z.string().nullish(),
				calls: z.number().nullish(),
				billedUnits: z.number().nullish(),
				misses: z.number().nullish(),
				errors4xx: z.number().nullish(),
				errors5xx: z.number().nullish(),
				costUsd: z.string().nullish(),
				p95LatencyMs: z.number().nullish(),
			}),
		)
		.nullish(),
});
const outputSchema82 = z.looseObject({
	data: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				createdAt: z.string().nullish(),
				method: z.string().nullish(),
				endpoint: z.string().nullish(),
				product: z.string().nullish(),
				statusCode: z.number().nullish(),
				latencyMs: z.number().nullish(),
				units: z.number().nullish(),
				costUsd: z.string().nullish(),
				apiKey: z
					.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						prefix: z.string().nullish(),
						lastFour: z.string().nullish(),
					})
					.nullish(),
				isReplay: z.boolean().nullish(),
				isMiss: z.boolean().nullish(),
				isHeld: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.looseObject({
			pageSize: z.number().nullish(),
			nextCursor: z.string().nullish(),
		})
		.nullish(),
});
const outputSchema83 = z.looseObject({
	id: z.string().nullish(),
	createdAt: z.string().nullish(),
	method: z.string().nullish(),
	endpoint: z.string().nullish(),
	product: z.string().nullish(),
	statusCode: z.number().nullish(),
	latencyMs: z.number().nullish(),
	units: z.number().nullish(),
	costUsd: z.string().nullish(),
	apiKey: z
		.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			prefix: z.string().nullish(),
			lastFour: z.string().nullish(),
		})
		.nullish(),
	isReplay: z.boolean().nullish(),
	isMiss: z.boolean().nullish(),
	isHeld: z.boolean().nullish(),
	ip: z.string().nullish(),
	idempotencyKey: z.string().nullish(),
	balanceAfterUsd: z.string().nullish(),
});
const operations = {
	'people.search': define(
		'POST',
		'/v1/people/search',
		{ body: inputSchema1 },
		outputSchema2,
		{ body: true, search: true },
	),
	'people.count': define(
		'POST',
		'/v1/people/count',
		{ body: inputSchema3 },
		outputSchema4,
		{ body: true, search: true, read: true },
	),
	'people.getFilters': define(
		'GET',
		'/v1/people/filters',
		{ field: z.string().min(1).max(100).optional() },
		outputSchema5,
		{ query: ['field'], read: true },
	),
	'people.getAutocomplete': define(
		'GET',
		'/v1/people/autocomplete',
		{
			field: z.enum([
				'title',
				'company',
				'website',
				'location',
				'region',
				'school',
				'skill',
			]),
			q: z.string().min(1).max(100),
		},
		z.looseObject({
			field: z.string().nullish(),
			suggestions: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						domain: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['field', 'q'], read: true },
	),
	'companies.search': define(
		'POST',
		'/v1/companies/search',
		{ body: inputSchema6 },
		outputSchema7,
		{ body: true, search: true },
	),
	'companies.saveSearchToList': define(
		'POST',
		'/v1/companies/search/save',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema8,
		},
		outputSchema9,
		{ idempotency: true, body: true, search: true },
	),
	'companies.count': define(
		'POST',
		'/v1/companies/count',
		{ body: inputSchema3 },
		outputSchema4,
		{ body: true, search: true, read: true },
	),
	'companies.getFilters': define(
		'GET',
		'/v1/companies/filters',
		{
			field: z.string().min(1).max(100).optional(),
			q: z.string().max(100).optional(),
		},
		outputSchema10,
		{ query: ['field', 'q'], read: true },
	),
	'companies.getAutocomplete': define(
		'GET',
		'/v1/companies/autocomplete',
		{
			field: z.enum(['company', 'location', 'state']),
			q: z.string().min(2).max(200),
			orgType: z.enum(['investor']).optional(),
			countries: z
				.string()
				.max(1000)
				.regex(new RegExp('^[A-Za-z]{2,3}(\\s*,\\s*[A-Za-z]{2,3})*$'))
				.optional(),
			excludedCountries: z
				.string()
				.max(1000)
				.regex(new RegExp('^[A-Za-z]{2,3}(\\s*,\\s*[A-Za-z]{2,3})*$'))
				.optional(),
		},
		outputSchema11,
		{
			query: ['field', 'q', 'orgType', 'countries', 'excludedCountries'],
			read: true,
		},
	),
	'companies.resolve': define(
		'POST',
		'/v1/companies/resolve',
		{ body: inputSchema12 },
		outputSchema13,
		{ body: true, read: true },
	),
	'companies.listPeople': define(
		'POST',
		'/v1/companies/people',
		{ body: inputSchema14 },
		outputSchema15,
		{ body: true },
	),
	'savedSearches.create': define(
		'POST',
		'/v1/saved-searches',
		{
			body: z.strictObject({
				title: z.string().min(1).max(255),
				type: z.enum(['people', 'company']).optional(),
				filters: z.record(z.string(), z.json()),
			}),
		},
		outputSchema16,
		{ body: true },
	),
	'savedSearches.list': define(
		'GET',
		'/v1/saved-searches',
		{ type: z.enum(['people', 'company']).optional() },
		outputSchema17,
		{ query: ['type'], read: true },
	),
	'savedSearches.get': define(
		'GET',
		'/v1/saved-searches/{savedSearchId}',
		{
			savedSearchId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema16,
		{ read: true },
	),
	'savedSearches.update': define(
		'PATCH',
		'/v1/saved-searches/{savedSearchId}',
		{
			savedSearchId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				title: z.string().min(1).max(255).optional(),
				filters: z.record(z.string(), z.json()).optional(),
			}),
		},
		outputSchema16,
		{ body: true },
	),
	'savedSearches.delete': define(
		'DELETE',
		'/v1/saved-searches/{savedSearchId}',
		{
			savedSearchId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'savedSearches.run': define(
		'POST',
		'/v1/saved-searches/{savedSearchId}/run',
		{
			savedSearchId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema18,
		},
		outputSchema2,
		{ body: true },
	),
	'lists.create': define(
		'POST',
		'/v1/lists',
		{
			body: z.strictObject({
				name: z.string().min(1).max(255),
				type: z.enum(['people', 'company']).optional(),
			}),
		},
		outputSchema19,
		{ body: true },
	),
	'lists.list': define(
		'GET',
		'/v1/lists',
		{
			type: z.enum(['people', 'company']).optional(),
			folderId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$'))
				.optional(),
			search: z.string().min(1).max(200).optional(),
			pageSize: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(200).optional(),
		},
		outputSchema20,
		{ query: ['type', 'folderId', 'search', 'pageSize', 'cursor'], read: true },
	),
	'lists.get': define(
		'GET',
		'/v1/lists/{listId}',
		{ listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		outputSchema21,
		{ read: true },
	),
	'lists.update': define(
		'PATCH',
		'/v1/lists/{listId}',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema22,
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			folderId: z.union([z.string(), z.null()]).nullish(),
		}),
		{ body: true },
	),
	'lists.delete': define(
		'DELETE',
		'/v1/lists/{listId}',
		{ listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		ack,
		{ emptyStatus: 204 },
	),
	'lists.listRows': define(
		'GET',
		'/v1/lists/{listId}/rows',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			pageSize: z.int().min(1).max(1000).optional(),
			cursor: z.string().min(1).max(200).optional(),
			sortBy: z.string().min(1).max(100).optional(),
			sortOrder: z.enum(['asc', 'desc']).optional(),
			filters: z.string().max(8000).optional(),
		},
		outputSchema23,
		{
			query: ['pageSize', 'cursor', 'sortBy', 'sortOrder', 'filters'],
			read: true,
		},
	),
	'lists.addRows': define(
		'POST',
		'/v1/lists/{listId}/rows',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema24,
		},
		z.looseObject({
			addedCount: z.number().nullish(),
			personIds: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'lists.addPeople': define(
		'POST',
		'/v1/lists/{listId}/people',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				personIds: z.array(z.string().min(24).max(24)).min(1).max(5000),
			}),
		},
		z.looseObject({
			submittedCount: z.number().nullish(),
			addedCount: z.number().nullish(),
		}),
		{ body: true },
	),
	'lists.removePeople': define(
		'DELETE',
		'/v1/lists/{listId}/people',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				personIds: z.array(z.string().min(24).max(24)).min(1).max(5000),
			}),
		},
		z.looseObject({ submittedCount: z.number().nullish() }),
		{ body: true },
	),
	'lists.addCompanies': define(
		'POST',
		'/v1/lists/{listId}/companies',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema25,
		},
		outputSchema26,
		{
			// Search rows may be missing identifiers. The add route expects those fields to be omitted.
			prepareBody: ({ body }) => ({
				companies: body.companies.map((row) => ({
					preferred_name: row.preferred_name ?? undefined,
					domains: row.domains ?? undefined,
					linkedin_primary_slug: row.linkedin_primary_slug ?? undefined,
				})),
			}),
		},
	),
	'lists.createCompanyList': define(
		'POST',
		'/v1/lists/{listId}/company-list',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({ name: z.string().min(1).max(255) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			peopleCount: z.number().nullish(),
		}),
		{ body: true },
	),
	'folders.list': define(
		'GET',
		'/v1/folders',
		{ type: z.enum(['people', 'company']).optional() },
		z.looseObject({
			folders: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['type'], read: true },
	),
	'folders.create': define(
		'POST',
		'/v1/folders',
		{
			body: z.strictObject({
				name: z.string().min(1).max(120),
				type: z.enum(['people', 'company']).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		}),
		{ body: true },
	),
	'folders.update': define(
		'PATCH',
		'/v1/folders/{folderId}',
		{
			folderId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({ name: z.string().min(1).max(120) }),
		},
		z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		{ body: true },
	),
	'folders.delete': define(
		'DELETE',
		'/v1/folders/{folderId}',
		{
			folderId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'people.enrich': define(
		'POST',
		'/v1/people/enrich',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema27,
		},
		outputSchema28,
		{ idempotency: true, body: true, long: true },
	),
	'people.enrichBatch': define(
		'POST',
		'/v1/people/enrich/batch',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema29,
		},
		outputSchema9,
		{ idempotency: true, body: true },
	),
	'lists.enrich': define(
		'POST',
		'/v1/lists/{listId}/enrich',
		{
			listId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema30,
		},
		outputSchema9,
		{ idempotency: true, body: true },
	),
	'emails.verify': define(
		'POST',
		'/v1/emails/verify',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: z.strictObject({ email: z.string().max(320) }),
		},
		z.looseObject({
			email: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ read: true, idempotency: true, body: true, long: true },
	),
	'jobs.get': define(
		'GET',
		'/v1/jobs/{jobId}',
		{ jobId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		outputSchema9,
		{ read: true },
	),
	'jobs.cancel': define(
		'POST',
		'/v1/jobs/{jobId}/cancel',
		{ jobId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		outputSchema9,
		{},
	),
	'accounts.list': define(
		'GET',
		'/v1/accounts',
		{ channel: z.enum(['email', 'linkedin']).optional() },
		outputSchema31,
		{
			query: ['channel'],
			read: true,
			preserveOutputField: 'accounts.signature',
		},
	),
	'accounts.connectEmail': define(
		'POST',
		'/v1/accounts/email',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema32,
		},
		outputSchema33,
		{
			idempotency: true,
			body: true,
			long: true,
			preserveOutputField: 'signature',
		},
	),
	'accounts.connectEmailBulk': define(
		'POST',
		'/v1/accounts/email/bulk',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema34,
		},
		outputSchema35,
		{ idempotency: true, body: true },
	),
	'accounts.getEmailBulkStatus': define(
		'GET',
		'/v1/accounts/email/bulk/status',
		{},
		z.looseObject({
			isImporting: z.boolean().nullish(),
			startedAt: z.string().nullish(),
		}),
		{ read: true },
	),
	'accounts.pauseEmail': define(
		'POST',
		'/v1/accounts/email/{accountId}/pause',
		{ accountId: z.string().max(320) },
		outputSchema33,
		{ preserveOutputField: 'signature' },
	),
	'accounts.resumeEmail': define(
		'POST',
		'/v1/accounts/email/{accountId}/resume',
		{ accountId: z.string().max(320) },
		outputSchema33,
		{ preserveOutputField: 'signature' },
	),
	'accounts.startEmailWarmup': define(
		'POST',
		'/v1/accounts/email/{accountId}/warmup',
		{
			accountId: z.string().max(320),
			body: z.strictObject({
				appPassword: z.string().min(1).max(100).optional(),
			}),
		},
		outputSchema33,
		{ body: true, preserveOutputField: 'signature' },
	),
	'accounts.pauseEmailWarmup': define(
		'POST',
		'/v1/accounts/email/{accountId}/warmup/pause',
		{ accountId: z.string().max(320) },
		outputSchema33,
		{ preserveOutputField: 'signature' },
	),
	'accounts.get': define(
		'GET',
		'/v1/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.string().min(1).max(320),
		},
		outputSchema33,
		{ read: true, preserveOutputField: 'signature' },
	),
	'accounts.update': define(
		'PATCH',
		'/v1/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.string().min(1).max(320),
			body: inputSchema36,
		},
		outputSchema33,
		{ body: true, preserveOutputField: 'signature' },
	),
	'accounts.delete': define(
		'DELETE',
		'/v1/accounts/{channel}/{accountId}',
		{
			channel: z.enum(['email', 'linkedin']),
			accountId: z.string().min(1).max(320),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.create': define(
		'POST',
		'/v1/campaigns',
		{ body: inputSchema37 },
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{ body: true },
	),
	'campaigns.list': define(
		'GET',
		'/v1/campaigns',
		{
			pageSize: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(200).optional(),
			search: z.string().min(1).max(200).optional(),
			type: z.enum(['manual', 'ai-generated']).optional(),
			status: z
				.enum([
					'initializing',
					'active',
					'completed',
					'stopped',
					'paused_manual',
					'initialization_failed',
				])
				.optional(),
		},
		outputSchema38,
		{ query: ['pageSize', 'cursor', 'search', 'type', 'status'], read: true },
	),
	'campaigns.get': define(
		'GET',
		'/v1/campaigns/{campaignId}',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema39,
		{ read: true },
	),
	'campaigns.update': define(
		'PATCH',
		'/v1/campaigns/{campaignId}',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema40,
		},
		outputSchema39,
		{ body: true },
	),
	'campaigns.delete': define(
		'DELETE',
		'/v1/campaigns/{campaignId}',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.duplicate': define(
		'POST',
		'/v1/campaigns/{campaignId}/duplicate',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		{},
	),
	'campaigns.launch': define(
		'POST',
		'/v1/campaigns/{campaignId}/launch',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
		},
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{ long: true, idempotency: true },
	),
	'campaigns.pause': define(
		'POST',
		'/v1/campaigns/{campaignId}/pause',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{},
	),
	'campaigns.getReadiness': define(
		'GET',
		'/v1/campaigns/{campaignId}/readiness',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema41,
		{ read: true },
	),
	'campaigns.getStats': define(
		'GET',
		'/v1/campaigns/{campaignId}/stats',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			since: z.string().optional(),
		},
		outputSchema42,
		{ query: ['since'], read: true },
	),
	'campaigns.getAbResults': define(
		'GET',
		'/v1/campaigns/{campaignId}/ab-results',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			timezone: z.string().max(64).optional(),
		},
		outputSchema43,
		{ query: ['since', 'to', 'timezone'], read: true },
	),
	'campaigns.getVariables': define(
		'GET',
		'/v1/campaigns/{campaignId}/variables',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema44,
		{ read: true, preserveOutputField: 'variables.token' },
	),
	'campaigns.addLists': define(
		'POST',
		'/v1/campaigns/{campaignId}/lists',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({ listId: z.string().min(24).max(24) }),
		},
		outputSchema45,
		{ body: true },
	),
	'campaigns.addPeople': define(
		'POST',
		'/v1/campaigns/{campaignId}/people',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				personIds: z.array(z.string().min(24).max(24)).min(1).max(60),
			}),
		},
		outputSchema46,
		{ body: true },
	),
	'campaigns.listLeads': define(
		'GET',
		'/v1/campaigns/{campaignId}/leads',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			pageSize: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(200).optional(),
			search: z.string().min(1).max(200).optional(),
		},
		outputSchema47,
		{ query: ['pageSize', 'cursor', 'search'], read: true },
	),
	'campaigns.addLeadsStop': define(
		'POST',
		'/v1/campaigns/{campaignId}/leads/{leadId}/stop',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			leadId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.addLeadsResume': define(
		'POST',
		'/v1/campaigns/{campaignId}/leads/{leadId}/resume',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			leadId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema48,
		{},
	),
	'people.stopCampaigns': define(
		'POST',
		'/v1/people/{personId}/stop-campaigns',
		{
			personId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				campaignIds: z.array(z.string().min(24).max(24)).min(1).max(50),
			}),
		},
		ack,
		{ body: true, emptyStatus: 204 },
	),
	'campaigns.listSteps': define(
		'GET',
		'/v1/campaigns/{campaignId}/steps',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema49,
		{ read: true },
	),
	'campaigns.addSteps': define(
		'POST',
		'/v1/campaigns/{campaignId}/steps',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema50,
		},
		outputSchema51,
		{ long: true, body: true },
	),
	'campaigns.addStepsRegenerate': define(
		'POST',
		'/v1/campaigns/{campaignId}/steps/regenerate',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		z.looseObject({
			totalStepCount: z.number().nullish(),
			regeneratedStepCount: z.number().nullish(),
		}),
		{ long: true },
	),
	'campaigns.updateSteps': define(
		'PATCH',
		'/v1/campaigns/{campaignId}/steps/{stepId}',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			stepId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema52,
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'campaigns.removeSteps': define(
		'DELETE',
		'/v1/campaigns/{campaignId}/steps/{stepId}',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			stepId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'campaigns.addStepsPreview': define(
		'POST',
		'/v1/campaigns/{campaignId}/steps/{stepId}/preview',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			stepId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema53,
		{ long: true, read: true },
	),
	'campaigns.addStepsCopyVariant': define(
		'POST',
		'/v1/campaigns/{campaignId}/steps/{stepId}/copy-variant',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			stepId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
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
	'campaigns.addStepsTestEmail': define(
		'POST',
		'/v1/campaigns/{campaignId}/steps/{stepId}/test-email',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
			stepId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: z.strictObject({
				toEmail: z.string(),
				fromEmail: z.string().optional(),
				personId: z.string().min(24).max(24).optional(),
			}),
		},
		z.looseObject({
			toEmail: z.string().nullish(),
			fromEmail: z.string().nullish(),
			subject: z.string().nullish(),
		}),
		{ long: true, idempotency: true, body: true },
	),
	'campaigns.getQueue': define(
		'GET',
		'/v1/campaigns/{campaignId}/queue',
		{
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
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
				])
				.optional(),
			pageSize: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(200).optional(),
		},
		outputSchema54,
		{ query: ['status', 'channel', 'pageSize', 'cursor'], read: true },
	),
	'sends.approve': define(
		'POST',
		'/v1/sends/approve',
		{
			body: z.strictObject({
				sendIds: z.array(z.string().min(24).max(24)).min(1).max(100),
			}),
		},
		z.looseObject({
			approved: z.array(z.string()).nullish(),
			ignored: z.array(z.string()).nullish(),
			notFound: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'sends.decline': define(
		'POST',
		'/v1/sends/decline',
		{
			body: z.strictObject({
				sendIds: z.array(z.string().min(24).max(24)).min(1).max(100),
			}),
		},
		z.looseObject({
			declined: z.array(z.string()).nullish(),
			ignored: z.array(z.string()).nullish(),
			notFound: z.array(z.string()).nullish(),
		}),
		{ body: true },
	),
	'sends.update': define(
		'PATCH',
		'/v1/sends/{sendId}',
		{
			sendId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				subject: z.string().max(500).optional(),
				body: z.string().max(20000).optional(),
				scheduledAt: z.string().optional(),
			}),
		},
		outputSchema55,
		{ body: true },
	),
	'sends.skip': define(
		'POST',
		'/v1/sends/{sendId}/skip',
		{ sendId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{},
	),
	'campaignTemplates.list': define(
		'GET',
		'/v1/campaign-templates',
		{},
		outputSchema56,
		{ read: true },
	),
	'campaignTemplates.create': define(
		'POST',
		'/v1/campaign-templates',
		{
			body: z.strictObject({
				name: z.string().min(1).max(200),
				campaignId: z.string().min(24).max(24),
			}),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'campaignTemplates.delete': define(
		'DELETE',
		'/v1/campaign-templates/{templateId}',
		{
			templateId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.list': define(
		'GET',
		'/v1/knowledge-hubs',
		{},
		outputSchema57,
		{ read: true },
	),
	'knowledgeHubs.create': define(
		'POST',
		'/v1/knowledge-hubs',
		{ body: inputSchema58 },
		outputSchema59,
		{ body: true },
	),
	'knowledgeHubs.default': define(
		'POST',
		'/v1/knowledge-hubs/default',
		{ body: z.strictObject({ hubId: z.string().min(24).max(24) }) },
		z.looseObject({
			id: z.string().nullish(),
			isDefault: z.boolean().nullish(),
		}),
		{ body: true },
	),
	'knowledgeHubs.get': define(
		'GET',
		'/v1/knowledge-hubs/{hubId}',
		{ hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		outputSchema59,
		{ read: true },
	),
	'knowledgeHubs.update': define(
		'PATCH',
		'/v1/knowledge-hubs/{hubId}',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema60,
		},
		outputSchema59,
		{ body: true },
	),
	'knowledgeHubs.delete': define(
		'DELETE',
		'/v1/knowledge-hubs/{hubId}',
		{ hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.refresh': define(
		'POST',
		'/v1/knowledge-hubs/{hubId}/refresh',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({ url: z.string().min(4).max(2048) }),
		},
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{ body: true, long: true },
	),
	'knowledgeHubs.listPages': define(
		'GET',
		'/v1/knowledge-hubs/{hubId}/pages',
		{ hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')) },
		outputSchema61,
		{ read: true },
	),
	'knowledgeHubs.addPages': define(
		'POST',
		'/v1/knowledge-hubs/{hubId}/pages',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: inputSchema62,
		},
		outputSchema63,
		{ body: true },
	),
	'knowledgeHubs.updatePages': define(
		'PATCH',
		'/v1/knowledge-hubs/{hubId}/pages/{pageId}',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			pageId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			body: z.strictObject({
				title: z.string().min(1).max(200).optional(),
				content: z.string().min(1).max(60000).optional(),
			}),
		},
		outputSchema63,
		{ body: true },
	),
	'knowledgeHubs.removePages': define(
		'DELETE',
		'/v1/knowledge-hubs/{hubId}/pages/{pageId}',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			pageId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'knowledgeHubs.addPagesRegenerate': define(
		'POST',
		'/v1/knowledge-hubs/{hubId}/pages/{pageId}/regenerate',
		{
			hubId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
			pageId: z.string().min(24).max(24).regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema63,
		{ long: true },
	),
	'writingStyles.list': define(
		'GET',
		'/v1/writing-styles',
		{},
		outputSchema64,
		{ read: true },
	),
	'trackingDomains.list': define(
		'GET',
		'/v1/tracking-domains',
		{ activeOnly: z.boolean().optional() },
		outputSchema65,
		{ query: ['activeOnly'], read: true },
	),
	'trackingDomains.create': define(
		'POST',
		'/v1/tracking-domains',
		{ body: z.strictObject({ hostname: z.string().min(4).max(253) }) },
		outputSchema66,
		{ body: true },
	),
	'trackingDomains.delete': define(
		'DELETE',
		'/v1/tracking-domains/{trackingDomainId}',
		{
			trackingDomainId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'trackingDomains.verify': define(
		'POST',
		'/v1/tracking-domains/{trackingDomainId}/verify',
		{
			trackingDomainId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		outputSchema66,
		{},
	),
	'exclusions.list': define('GET', '/v1/exclusions', {}, outputSchema67, {
		read: true,
	}),
	'exclusions.create': define(
		'POST',
		'/v1/exclusions',
		{ body: z.strictObject({ listId: z.string().min(24).max(24) }) },
		outputSchema68,
		{ body: true },
	),
	'exclusions.delete': define(
		'DELETE',
		'/v1/exclusions/{exclusionId}',
		{
			exclusionId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$')),
		},
		ack,
		{ emptyStatus: 204 },
	),
	'conversations.list': define(
		'GET',
		'/v1/conversations',
		{
			channel: z.enum(['email', 'linkedin']),
			pageSize: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).max(200).optional(),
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
			campaignId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$'))
				.optional(),
			since: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			search: z.string().min(1).max(200).optional(),
			mailbox: z.string().min(1).max(6420).optional(),
			repliesOnly: z.boolean().optional(),
			accountId: z.string().min(1).max(100).optional(),
		},
		outputSchema69,
		{
			query: [
				'channel',
				'pageSize',
				'cursor',
				'folder',
				'campaignId',
				'since',
				'to',
				'search',
				'mailbox',
				'repliesOnly',
				'accountId',
			],
			read: true,
		},
	),
	'conversations.updateMany': define(
		'PATCH',
		'/v1/conversations',
		{ body: inputSchema70 },
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true },
	),
	'conversations.getCounts': define(
		'GET',
		'/v1/conversations/counts',
		{
			folders: z.string().min(1).max(100).optional(),
			mailbox: z.string().min(1).max(6420).optional(),
		},
		z.looseObject({ counts: z.record(z.string(), z.number()).nullish() }),
		{ query: ['folders', 'mailbox'], read: true },
	),
	'conversations.get': define(
		'GET',
		'/v1/conversations/{conversationId}',
		{
			conversationId: z.string().min(1).max(2048),
			channel: z.enum(['email', 'linkedin']),
		},
		outputSchema71,
		{ query: ['channel'], read: true },
	),
	'conversations.update': define(
		'PATCH',
		'/v1/conversations/{conversationId}',
		{ conversationId: z.string().min(1).max(2048), body: inputSchema72 },
		outputSchema73,
		{ body: true },
	),
	'conversations.reply': define(
		'POST',
		'/v1/conversations/{conversationId}/reply',
		{
			conversationId: z.string().min(1).max(2048),
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema74,
		},
		z.looseObject({
			channel: z.string().nullish(),
			conversationId: z.string().nullish(),
			messageId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ long: true, idempotency: true, body: true },
	),
	'messages.send': define(
		'POST',
		'/v1/messages',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: inputSchema75,
		},
		z.looseObject({
			channel: z.string().nullish(),
			conversationId: z.string().nullish(),
			messageId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ long: true, idempotency: true, body: true },
	),
	'linkedin.sendInvitation': define(
		'POST',
		'/v1/linkedin/invitations',
		{
			idempotencyKey: z
				.string()
				.min(1)
				.max(255)
				.regex(new RegExp('^[\\x21-\\x7E]+$'))
				.optional(),
			body: z.strictObject({
				accountId: z.string().min(1).max(100),
				linkedinUrl: z.string().max(500),
				note: z.string().max(200).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			accountId: z.string().nullish(),
			publicIdentifier: z.string().nullish(),
			linkedinUrl: z.string().nullish(),
		}),
		{ long: true, idempotency: true, body: true },
	),
	'me.get': define('GET', '/v1/me', {}, outputSchema76, { read: true }),
	'me.revoke': define('POST', '/v1/me/revoke', {}, ack, { emptyStatus: 204 }),
	'limits.list': define('GET', '/v1/limits', {}, outputSchema77, {
		read: true,
	}),
	'wallet.list': define('GET', '/v1/wallet', {}, outputSchema78, {
		read: true,
	}),
	'wallet.getTransactions': define(
		'GET',
		'/v1/wallet/transactions',
		{
			type: z
				.enum([
					'top_up',
					'charge',
					'refund',
					'refund_reversal',
					'adjustment',
					'dispute',
					'free_credit',
				])
				.optional(),
			cursor: z
				.union([z.int().min(1), z.string().regex(/^[1-9]\d*$/)])
				.optional(),
			pageSize: z.int().min(1).max(100).optional(),
		},
		outputSchema79,
		{ query: ['type', 'cursor', 'pageSize'], read: true },
	),
	'prices.list': define('GET', '/v1/prices', {}, outputSchema80, {
		read: true,
	}),
	'usage.list': define(
		'GET',
		'/v1/usage',
		{
			from: z.string().regex(new RegExp('^\\d{4}-\\d{2}-\\d{2}$')).optional(),
			to: z.string().regex(new RegExp('^\\d{4}-\\d{2}-\\d{2}$')).optional(),
			apiKeyId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$'))
				.optional(),
		},
		outputSchema81,
		{ query: ['from', 'to', 'apiKeyId'], read: true },
	),
	'requests.list': define(
		'GET',
		'/v1/requests',
		{
			statusClass: z.enum(['2xx', '4xx', '5xx']).optional(),
			endpoint: z.string().min(1).max(200).optional(),
			apiKeyId: z
				.string()
				.min(24)
				.max(24)
				.regex(new RegExp('^[0-9a-fA-F]+$'))
				.optional(),
			from: z.iso.datetime({ offset: true }).optional(),
			to: z.iso.datetime({ offset: true }).optional(),
			q: z.string().min(1).max(255).optional(),
			cursor: z
				.string()
				.max(200)
				.regex(new RegExp('^[A-Za-z0-9_-]+$'))
				.optional(),
			pageSize: z.int().min(1).max(100).optional(),
		},
		outputSchema82,
		{
			query: [
				'statusClass',
				'endpoint',
				'apiKeyId',
				'from',
				'to',
				'q',
				'cursor',
				'pageSize',
			],
			read: true,
		},
	),
	'requests.get': define(
		'GET',
		'/v1/requests/{requestId}',
		{ requestId: z.string().max(100).regex(new RegExp('^[A-Za-z0-9_-]+$')) },
		outputSchema83,
		{ read: true },
	),
} as const;
export const endpoints = {
	people: {
		search: operations['people.search'].endpoint,
		count: operations['people.count'].endpoint,
		getFilters: operations['people.getFilters'].endpoint,
		getAutocomplete: operations['people.getAutocomplete'].endpoint,
		enrich: operations['people.enrich'].endpoint,
		enrichBatch: operations['people.enrichBatch'].endpoint,
		stopCampaigns: operations['people.stopCampaigns'].endpoint,
	},
	companies: {
		search: operations['companies.search'].endpoint,
		saveSearchToList: operations['companies.saveSearchToList'].endpoint,
		count: operations['companies.count'].endpoint,
		getFilters: operations['companies.getFilters'].endpoint,
		getAutocomplete: operations['companies.getAutocomplete'].endpoint,
		resolve: operations['companies.resolve'].endpoint,
		listPeople: operations['companies.listPeople'].endpoint,
	},
	savedSearches: {
		create: operations['savedSearches.create'].endpoint,
		list: operations['savedSearches.list'].endpoint,
		get: operations['savedSearches.get'].endpoint,
		update: operations['savedSearches.update'].endpoint,
		delete: operations['savedSearches.delete'].endpoint,
		run: operations['savedSearches.run'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		list: operations['lists.list'].endpoint,
		get: operations['lists.get'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
		listRows: operations['lists.listRows'].endpoint,
		addRows: operations['lists.addRows'].endpoint,
		addPeople: operations['lists.addPeople'].endpoint,
		removePeople: operations['lists.removePeople'].endpoint,
		addCompanies: operations['lists.addCompanies'].endpoint,
		createCompanyList: operations['lists.createCompanyList'].endpoint,
		enrich: operations['lists.enrich'].endpoint,
	},
	folders: {
		list: operations['folders.list'].endpoint,
		create: operations['folders.create'].endpoint,
		update: operations['folders.update'].endpoint,
		delete: operations['folders.delete'].endpoint,
	},
	emails: {
		verify: operations['emails.verify'].endpoint,
	},
	jobs: {
		get: operations['jobs.get'].endpoint,
		cancel: operations['jobs.cancel'].endpoint,
	},
	accounts: {
		list: operations['accounts.list'].endpoint,
		connectEmail: operations['accounts.connectEmail'].endpoint,
		connectEmailBulk: operations['accounts.connectEmailBulk'].endpoint,
		getEmailBulkStatus: operations['accounts.getEmailBulkStatus'].endpoint,
		pauseEmail: operations['accounts.pauseEmail'].endpoint,
		resumeEmail: operations['accounts.resumeEmail'].endpoint,
		startEmailWarmup: operations['accounts.startEmailWarmup'].endpoint,
		pauseEmailWarmup: operations['accounts.pauseEmailWarmup'].endpoint,
		get: operations['accounts.get'].endpoint,
		update: operations['accounts.update'].endpoint,
		delete: operations['accounts.delete'].endpoint,
	},
	campaigns: {
		create: operations['campaigns.create'].endpoint,
		list: operations['campaigns.list'].endpoint,
		get: operations['campaigns.get'].endpoint,
		update: operations['campaigns.update'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		duplicate: operations['campaigns.duplicate'].endpoint,
		launch: operations['campaigns.launch'].endpoint,
		pause: operations['campaigns.pause'].endpoint,
		getReadiness: operations['campaigns.getReadiness'].endpoint,
		getStats: operations['campaigns.getStats'].endpoint,
		getAbResults: operations['campaigns.getAbResults'].endpoint,
		getVariables: operations['campaigns.getVariables'].endpoint,
		addLists: operations['campaigns.addLists'].endpoint,
		addPeople: operations['campaigns.addPeople'].endpoint,
		listLeads: operations['campaigns.listLeads'].endpoint,
		addLeadsStop: operations['campaigns.addLeadsStop'].endpoint,
		addLeadsResume: operations['campaigns.addLeadsResume'].endpoint,
		listSteps: operations['campaigns.listSteps'].endpoint,
		addSteps: operations['campaigns.addSteps'].endpoint,
		addStepsRegenerate: operations['campaigns.addStepsRegenerate'].endpoint,
		updateSteps: operations['campaigns.updateSteps'].endpoint,
		removeSteps: operations['campaigns.removeSteps'].endpoint,
		addStepsPreview: operations['campaigns.addStepsPreview'].endpoint,
		addStepsCopyVariant: operations['campaigns.addStepsCopyVariant'].endpoint,
		addStepsTestEmail: operations['campaigns.addStepsTestEmail'].endpoint,
		getQueue: operations['campaigns.getQueue'].endpoint,
	},
	sends: {
		approve: operations['sends.approve'].endpoint,
		decline: operations['sends.decline'].endpoint,
		update: operations['sends.update'].endpoint,
		skip: operations['sends.skip'].endpoint,
	},
	campaignTemplates: {
		list: operations['campaignTemplates.list'].endpoint,
		create: operations['campaignTemplates.create'].endpoint,
		delete: operations['campaignTemplates.delete'].endpoint,
	},
	knowledgeHubs: {
		list: operations['knowledgeHubs.list'].endpoint,
		create: operations['knowledgeHubs.create'].endpoint,
		default: operations['knowledgeHubs.default'].endpoint,
		get: operations['knowledgeHubs.get'].endpoint,
		update: operations['knowledgeHubs.update'].endpoint,
		delete: operations['knowledgeHubs.delete'].endpoint,
		refresh: operations['knowledgeHubs.refresh'].endpoint,
		listPages: operations['knowledgeHubs.listPages'].endpoint,
		addPages: operations['knowledgeHubs.addPages'].endpoint,
		updatePages: operations['knowledgeHubs.updatePages'].endpoint,
		removePages: operations['knowledgeHubs.removePages'].endpoint,
		addPagesRegenerate: operations['knowledgeHubs.addPagesRegenerate'].endpoint,
	},
	writingStyles: {
		list: operations['writingStyles.list'].endpoint,
	},
	trackingDomains: {
		list: operations['trackingDomains.list'].endpoint,
		create: operations['trackingDomains.create'].endpoint,
		delete: operations['trackingDomains.delete'].endpoint,
		verify: operations['trackingDomains.verify'].endpoint,
	},
	exclusions: {
		list: operations['exclusions.list'].endpoint,
		create: operations['exclusions.create'].endpoint,
		delete: operations['exclusions.delete'].endpoint,
	},
	conversations: {
		list: operations['conversations.list'].endpoint,
		updateMany: operations['conversations.updateMany'].endpoint,
		getCounts: operations['conversations.getCounts'].endpoint,
		get: operations['conversations.get'].endpoint,
		update: operations['conversations.update'].endpoint,
		reply: operations['conversations.reply'].endpoint,
	},
	messages: {
		send: operations['messages.send'].endpoint,
	},
	linkedin: {
		sendInvitation: operations['linkedin.sendInvitation'].endpoint,
	},
	me: {
		get: operations['me.get'].endpoint,
		revoke: operations['me.revoke'].endpoint,
	},
	limits: {
		list: operations['limits.list'].endpoint,
	},
	wallet: {
		list: operations['wallet.list'].endpoint,
		getTransactions: operations['wallet.getTransactions'].endpoint,
	},
	prices: {
		list: operations['prices.list'].endpoint,
	},
	usage: {
		list: operations['usage.list'].endpoint,
	},
	requests: {
		list: operations['requests.list'].endpoint,
		get: operations['requests.get'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'people.search': {
		input: operations['people.search'].input,
		output: operations['people.search'].output,
	},
	'people.count': {
		input: operations['people.count'].input,
		output: operations['people.count'].output,
	},
	'people.getFilters': {
		input: operations['people.getFilters'].input,
		output: operations['people.getFilters'].output,
	},
	'people.getAutocomplete': {
		input: operations['people.getAutocomplete'].input,
		output: operations['people.getAutocomplete'].output,
	},
	'companies.search': {
		input: operations['companies.search'].input,
		output: operations['companies.search'].output,
	},
	'companies.saveSearchToList': {
		input: operations['companies.saveSearchToList'].input,
		output: operations['companies.saveSearchToList'].output,
	},
	'companies.count': {
		input: operations['companies.count'].input,
		output: operations['companies.count'].output,
	},
	'companies.getFilters': {
		input: operations['companies.getFilters'].input,
		output: operations['companies.getFilters'].output,
	},
	'companies.getAutocomplete': {
		input: operations['companies.getAutocomplete'].input,
		output: operations['companies.getAutocomplete'].output,
	},
	'companies.resolve': {
		input: operations['companies.resolve'].input,
		output: operations['companies.resolve'].output,
	},
	'companies.listPeople': {
		input: operations['companies.listPeople'].input,
		output: operations['companies.listPeople'].output,
	},
	'savedSearches.create': {
		input: operations['savedSearches.create'].input,
		output: operations['savedSearches.create'].output,
	},
	'savedSearches.list': {
		input: operations['savedSearches.list'].input,
		output: operations['savedSearches.list'].output,
	},
	'savedSearches.get': {
		input: operations['savedSearches.get'].input,
		output: operations['savedSearches.get'].output,
	},
	'savedSearches.update': {
		input: operations['savedSearches.update'].input,
		output: operations['savedSearches.update'].output,
	},
	'savedSearches.delete': {
		input: operations['savedSearches.delete'].input,
		output: operations['savedSearches.delete'].output,
	},
	'savedSearches.run': {
		input: operations['savedSearches.run'].input,
		output: operations['savedSearches.run'].output,
	},
	'lists.create': {
		input: operations['lists.create'].input,
		output: operations['lists.create'].output,
	},
	'lists.list': {
		input: operations['lists.list'].input,
		output: operations['lists.list'].output,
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
	'lists.listRows': {
		input: operations['lists.listRows'].input,
		output: operations['lists.listRows'].output,
	},
	'lists.addRows': {
		input: operations['lists.addRows'].input,
		output: operations['lists.addRows'].output,
	},
	'lists.addPeople': {
		input: operations['lists.addPeople'].input,
		output: operations['lists.addPeople'].output,
	},
	'lists.removePeople': {
		input: operations['lists.removePeople'].input,
		output: operations['lists.removePeople'].output,
	},
	'lists.addCompanies': {
		input: operations['lists.addCompanies'].input,
		output: operations['lists.addCompanies'].output,
	},
	'lists.createCompanyList': {
		input: operations['lists.createCompanyList'].input,
		output: operations['lists.createCompanyList'].output,
	},
	'folders.list': {
		input: operations['folders.list'].input,
		output: operations['folders.list'].output,
	},
	'folders.create': {
		input: operations['folders.create'].input,
		output: operations['folders.create'].output,
	},
	'folders.update': {
		input: operations['folders.update'].input,
		output: operations['folders.update'].output,
	},
	'folders.delete': {
		input: operations['folders.delete'].input,
		output: operations['folders.delete'].output,
	},
	'people.enrich': {
		input: operations['people.enrich'].input,
		output: operations['people.enrich'].output,
	},
	'people.enrichBatch': {
		input: operations['people.enrichBatch'].input,
		output: operations['people.enrichBatch'].output,
	},
	'lists.enrich': {
		input: operations['lists.enrich'].input,
		output: operations['lists.enrich'].output,
	},
	'emails.verify': {
		input: operations['emails.verify'].input,
		output: operations['emails.verify'].output,
	},
	'jobs.get': {
		input: operations['jobs.get'].input,
		output: operations['jobs.get'].output,
	},
	'jobs.cancel': {
		input: operations['jobs.cancel'].input,
		output: operations['jobs.cancel'].output,
	},
	'accounts.list': {
		input: operations['accounts.list'].input,
		output: operations['accounts.list'].output,
	},
	'accounts.connectEmail': {
		input: operations['accounts.connectEmail'].input,
		output: operations['accounts.connectEmail'].output,
	},
	'accounts.connectEmailBulk': {
		input: operations['accounts.connectEmailBulk'].input,
		output: operations['accounts.connectEmailBulk'].output,
	},
	'accounts.getEmailBulkStatus': {
		input: operations['accounts.getEmailBulkStatus'].input,
		output: operations['accounts.getEmailBulkStatus'].output,
	},
	'accounts.pauseEmail': {
		input: operations['accounts.pauseEmail'].input,
		output: operations['accounts.pauseEmail'].output,
	},
	'accounts.resumeEmail': {
		input: operations['accounts.resumeEmail'].input,
		output: operations['accounts.resumeEmail'].output,
	},
	'accounts.startEmailWarmup': {
		input: operations['accounts.startEmailWarmup'].input,
		output: operations['accounts.startEmailWarmup'].output,
	},
	'accounts.pauseEmailWarmup': {
		input: operations['accounts.pauseEmailWarmup'].input,
		output: operations['accounts.pauseEmailWarmup'].output,
	},
	'accounts.get': {
		input: operations['accounts.get'].input,
		output: operations['accounts.get'].output,
	},
	'accounts.update': {
		input: operations['accounts.update'].input,
		output: operations['accounts.update'].output,
	},
	'accounts.delete': {
		input: operations['accounts.delete'].input,
		output: operations['accounts.delete'].output,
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
	'campaigns.duplicate': {
		input: operations['campaigns.duplicate'].input,
		output: operations['campaigns.duplicate'].output,
	},
	'campaigns.launch': {
		input: operations['campaigns.launch'].input,
		output: operations['campaigns.launch'].output,
	},
	'campaigns.pause': {
		input: operations['campaigns.pause'].input,
		output: operations['campaigns.pause'].output,
	},
	'campaigns.getReadiness': {
		input: operations['campaigns.getReadiness'].input,
		output: operations['campaigns.getReadiness'].output,
	},
	'campaigns.getStats': {
		input: operations['campaigns.getStats'].input,
		output: operations['campaigns.getStats'].output,
	},
	'campaigns.getAbResults': {
		input: operations['campaigns.getAbResults'].input,
		output: operations['campaigns.getAbResults'].output,
	},
	'campaigns.getVariables': {
		input: operations['campaigns.getVariables'].input,
		output: operations['campaigns.getVariables'].output,
	},
	'campaigns.addLists': {
		input: operations['campaigns.addLists'].input,
		output: operations['campaigns.addLists'].output,
	},
	'campaigns.addPeople': {
		input: operations['campaigns.addPeople'].input,
		output: operations['campaigns.addPeople'].output,
	},
	'campaigns.listLeads': {
		input: operations['campaigns.listLeads'].input,
		output: operations['campaigns.listLeads'].output,
	},
	'campaigns.addLeadsStop': {
		input: operations['campaigns.addLeadsStop'].input,
		output: operations['campaigns.addLeadsStop'].output,
	},
	'campaigns.addLeadsResume': {
		input: operations['campaigns.addLeadsResume'].input,
		output: operations['campaigns.addLeadsResume'].output,
	},
	'people.stopCampaigns': {
		input: operations['people.stopCampaigns'].input,
		output: operations['people.stopCampaigns'].output,
	},
	'campaigns.listSteps': {
		input: operations['campaigns.listSteps'].input,
		output: operations['campaigns.listSteps'].output,
	},
	'campaigns.addSteps': {
		input: operations['campaigns.addSteps'].input,
		output: operations['campaigns.addSteps'].output,
	},
	'campaigns.addStepsRegenerate': {
		input: operations['campaigns.addStepsRegenerate'].input,
		output: operations['campaigns.addStepsRegenerate'].output,
	},
	'campaigns.updateSteps': {
		input: operations['campaigns.updateSteps'].input,
		output: operations['campaigns.updateSteps'].output,
	},
	'campaigns.removeSteps': {
		input: operations['campaigns.removeSteps'].input,
		output: operations['campaigns.removeSteps'].output,
	},
	'campaigns.addStepsPreview': {
		input: operations['campaigns.addStepsPreview'].input,
		output: operations['campaigns.addStepsPreview'].output,
	},
	'campaigns.addStepsCopyVariant': {
		input: operations['campaigns.addStepsCopyVariant'].input,
		output: operations['campaigns.addStepsCopyVariant'].output,
	},
	'campaigns.addStepsTestEmail': {
		input: operations['campaigns.addStepsTestEmail'].input,
		output: operations['campaigns.addStepsTestEmail'].output,
	},
	'campaigns.getQueue': {
		input: operations['campaigns.getQueue'].input,
		output: operations['campaigns.getQueue'].output,
	},
	'sends.approve': {
		input: operations['sends.approve'].input,
		output: operations['sends.approve'].output,
	},
	'sends.decline': {
		input: operations['sends.decline'].input,
		output: operations['sends.decline'].output,
	},
	'sends.update': {
		input: operations['sends.update'].input,
		output: operations['sends.update'].output,
	},
	'sends.skip': {
		input: operations['sends.skip'].input,
		output: operations['sends.skip'].output,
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
	'knowledgeHubs.list': {
		input: operations['knowledgeHubs.list'].input,
		output: operations['knowledgeHubs.list'].output,
	},
	'knowledgeHubs.create': {
		input: operations['knowledgeHubs.create'].input,
		output: operations['knowledgeHubs.create'].output,
	},
	'knowledgeHubs.default': {
		input: operations['knowledgeHubs.default'].input,
		output: operations['knowledgeHubs.default'].output,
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
	'knowledgeHubs.refresh': {
		input: operations['knowledgeHubs.refresh'].input,
		output: operations['knowledgeHubs.refresh'].output,
	},
	'knowledgeHubs.listPages': {
		input: operations['knowledgeHubs.listPages'].input,
		output: operations['knowledgeHubs.listPages'].output,
	},
	'knowledgeHubs.addPages': {
		input: operations['knowledgeHubs.addPages'].input,
		output: operations['knowledgeHubs.addPages'].output,
	},
	'knowledgeHubs.updatePages': {
		input: operations['knowledgeHubs.updatePages'].input,
		output: operations['knowledgeHubs.updatePages'].output,
	},
	'knowledgeHubs.removePages': {
		input: operations['knowledgeHubs.removePages'].input,
		output: operations['knowledgeHubs.removePages'].output,
	},
	'knowledgeHubs.addPagesRegenerate': {
		input: operations['knowledgeHubs.addPagesRegenerate'].input,
		output: operations['knowledgeHubs.addPagesRegenerate'].output,
	},
	'writingStyles.list': {
		input: operations['writingStyles.list'].input,
		output: operations['writingStyles.list'].output,
	},
	'trackingDomains.list': {
		input: operations['trackingDomains.list'].input,
		output: operations['trackingDomains.list'].output,
	},
	'trackingDomains.create': {
		input: operations['trackingDomains.create'].input,
		output: operations['trackingDomains.create'].output,
	},
	'trackingDomains.delete': {
		input: operations['trackingDomains.delete'].input,
		output: operations['trackingDomains.delete'].output,
	},
	'trackingDomains.verify': {
		input: operations['trackingDomains.verify'].input,
		output: operations['trackingDomains.verify'].output,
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
	'conversations.list': {
		input: operations['conversations.list'].input,
		output: operations['conversations.list'].output,
	},
	'conversations.updateMany': {
		input: operations['conversations.updateMany'].input,
		output: operations['conversations.updateMany'].output,
	},
	'conversations.getCounts': {
		input: operations['conversations.getCounts'].input,
		output: operations['conversations.getCounts'].output,
	},
	'conversations.get': {
		input: operations['conversations.get'].input,
		output: operations['conversations.get'].output,
	},
	'conversations.update': {
		input: operations['conversations.update'].input,
		output: operations['conversations.update'].output,
	},
	'conversations.reply': {
		input: operations['conversations.reply'].input,
		output: operations['conversations.reply'].output,
	},
	'messages.send': {
		input: operations['messages.send'].input,
		output: operations['messages.send'].output,
	},
	'linkedin.sendInvitation': {
		input: operations['linkedin.sendInvitation'].input,
		output: operations['linkedin.sendInvitation'].output,
	},
	'me.get': {
		input: operations['me.get'].input,
		output: operations['me.get'].output,
	},
	'me.revoke': {
		input: operations['me.revoke'].input,
		output: operations['me.revoke'].output,
	},
	'limits.list': {
		input: operations['limits.list'].input,
		output: operations['limits.list'].output,
	},
	'wallet.list': {
		input: operations['wallet.list'].input,
		output: operations['wallet.list'].output,
	},
	'wallet.getTransactions': {
		input: operations['wallet.getTransactions'].input,
		output: operations['wallet.getTransactions'].output,
	},
	'prices.list': {
		input: operations['prices.list'].input,
		output: operations['prices.list'].output,
	},
	'usage.list': {
		input: operations['usage.list'].input,
		output: operations['usage.list'].output,
	},
	'requests.list': {
		input: operations['requests.list'].input,
		output: operations['requests.list'].output,
	},
	'requests.get': {
		input: operations['requests.get'].input,
		output: operations['requests.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Search people. Finds people by a plain-language `query`, by `filters`, or by a saved search (`savedSearchId` or `savedSearchName`): send exactly one. `linkedinUrl` looks up one person, on its own or within the search.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Count people. Counts the people a search would find, without listing them. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as the search takes them.',
	},
	'people.getFilters': {
		riskLevel: 'read',
		description:
			"List people filter values. The filters the people search takes and the values each accepts, or one filter's with `field`. A free-text filter has no fixed values: its `autocomplete` is the `GET /v1/people/autocomplete` query that suggests them. `jobTitleRoleToSubRole` lists each department's sub-departments.",
	},
	'people.getAutocomplete': {
		riskLevel: 'read',
		description:
			"Suggest people filter values. Suggests values for a free-text people filter as it is typed: job titles, companies, websites, locations, regions, schools and skills. Send a suggestion's `name` as the filter's value.",
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search companies. Finds companies by a plain-language `query`, by `filters`, or by a saved company search: send exactly one.',
	},
	'companies.saveSearchToList': {
		riskLevel: 'destructive',
		description:
			'Save a company search to a list. Saves up to `limit` companies (10,000 at most) that a company search finds to one of your company lists, in the background. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as `POST /v1/companies/search` takes them, and the company list as `listId`.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Count companies. Counts the companies a search would find, without listing them. Send exactly one of `query`, `filters`, `savedSearchId` or `savedSearchName`, as the search takes them.',
	},
	'companies.getFilters': {
		riskLevel: 'read',
		description: 'List company filter values.',
	},
	'companies.getAutocomplete': {
		riskLevel: 'read',
		description:
			'Suggest company filter values. Suggests company names (`company`), headquarters places (`location`, values of `headquartersCity`) or states (`state`, values of `headquartersStateName`) as they are typed. `orgType=investor` narrows company names to investors, for the `investors` filter.',
	},
	'companies.resolve': { riskLevel: 'read', description: 'Resolve a company.' },
	'companies.listPeople': {
		riskLevel: 'destructive',
		description:
			"List a company's people. Lists the people who work at one company, narrowed by people `filters` such as seniority or department when you send them. Send `company` as `POST /v1/companies/resolve` takes it.",
	},
	'savedSearches.create': {
		riskLevel: 'write',
		description:
			"Create a saved search. Keeps a search's `filters` under a `title`, for people (the default) or for companies. To keep a search you ran, send the `filters` its page answered with.",
	},
	'savedSearches.list': {
		riskLevel: 'read',
		description:
			"List saved searches. The organization's saved searches, people and company alike, or one kind with `type`.",
	},
	'savedSearches.get': {
		riskLevel: 'read',
		description:
			"Get a saved search. One saved search. Another organization's, or one that was deleted, answers `404`.",
	},
	'savedSearches.update': {
		riskLevel: 'write',
		description:
			'Update a saved search. Renames a saved search, replaces its filters, or both. Its kind cannot change.',
	},
	'savedSearches.delete': {
		riskLevel: 'destructive',
		description: 'Delete a saved search. Deletes a saved search.',
	},
	'savedSearches.run': {
		riskLevel: 'destructive',
		description: 'Run a saved search.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create a list. Creates an empty list of people (the default) or of companies. A name another list of the organization has answers `409` `list_name_taken`.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			"List lists. The organization's lists, newest first: all of them, those of one kind with `type`, those in one folder with `folderId`, or those whose name contains `search`.",
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			"Get a list. One list: its kind, its folder, how many rows it holds, whether rows are still being added (`status`), how many of its people have each kind of contact data (`metrics`), and its own `columns`. Another organization's list, or one that was deleted, answers `404`.",
	},
	'lists.update': {
		riskLevel: 'write',
		description:
			'Update a list. Renames a list, moves it into a folder, or both. Name the folder by id (`folderId`, or null to take the list out of every folder) or by name (`folderName`, which creates the folder when there is none). A folder holds one kind of list: a folder for the other kind answers `404` `folder_not_found`.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a list. Deletes a list and its own columns. Its people stay in the workspace and in every other list they are in. Deleting it again answers `404` `list_not_found`.',
	},
	'lists.listRows': {
		riskLevel: 'read',
		description:
			"List a list's rows. One page of a list's rows: people in a people list, companies in a company list, as `type` says. A row's `columnValues` holds the values of the list's own columns, by column id.",
	},
	'lists.addRows': {
		riskLevel: 'write',
		description:
			'Add rows to a list. Adds up to 500 people to a people list from what you know about them, each with at least one of `email`, `linkedinUrl`, `firstName` and `lastName`. Nothing is looked up: an email address is kept as sent, unchecked.',
	},
	'lists.addPeople': {
		riskLevel: 'write',
		description:
			'Add people to a list. Adds people already in the workspace to a list, by id: the `id` of their row in another list, or the `personIds` an upload answered with. Up to 5,000 a call. People already in the list are skipped, so sending a call again adds nobody twice.',
	},
	'lists.removePeople': {
		riskLevel: 'destructive',
		description:
			'Remove people from a list. Takes people out of a list, by id, up to 5,000 a call. They stay in the workspace and in their other lists. An id that is not in the list is skipped.',
	},
	'lists.addCompanies': {
		riskLevel: 'write',
		description: 'Add companies to a list.',
	},
	'lists.createCompanyList': {
		riskLevel: 'write',
		description:
			'Make a company list from a people list. Makes a new company list, named `name`, of the companies the people on a people list work at. It answers `202` at once and fills the list in the background: read it with `GET /v1/lists/{listId}` until its `status` is `complete`. The people list is not changed.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			"List folders. The organization's folders for people lists, or with `type=company`, for company lists. Every folder of the kind is listed at once.",
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a folder. Creates a folder for people lists (the default) or for company lists. No two folders for one kind of list share a name: a name in use answers `409` `folder_name_taken`. Move a list into it with `PATCH /v1/lists/{listId}`.',
	},
	'folders.update': {
		riskLevel: 'write',
		description:
			'Rename a folder. Renames a folder. A name another folder for the same kind of list has answers `409` `folder_name_taken`.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a folder. Deletes a folder. Its lists are kept, out of every folder.',
	},
	'people.enrich': {
		riskLevel: 'destructive',
		description: 'Enrich a person.',
	},
	'people.enrichBatch': {
		riskLevel: 'destructive',
		description: 'Enrich people in a batch.',
	},
	'lists.enrich': {
		riskLevel: 'destructive',
		description:
			"Enrich a list's people. Enriches the people on one of your people lists in a job: finds the work email, phone number or both that each row lacks, and saves what was found on the rows. `find` and `providers` work as on `POST /v1/people/enrich`.",
	},
	'emails.verify': {
		riskLevel: 'read',
		description: 'Verify an email address.',
	},
	'jobs.get': { riskLevel: 'read', description: 'Get a job.' },
	'jobs.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a job. Stops a running people enrichment or list enrichment. The job winds down, then reads `cancelled`; what it found before it stopped is kept and charged, and the rest of what was held is released. Asking again changes nothing.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			"List sending accounts. The organization's mailboxes and LinkedIn seats, each with its `channel`: whether campaigns may send from it (`isActive`) and whether its sign-in works (`isConnected`). A mailbox shows how many emails it sends a day, what is left of that today, and its warmup.",
	},
	'accounts.connectEmail': {
		riskLevel: 'destructive',
		description:
			'Connect a mailbox. Connects any mailbox with SMTP and IMAP: both sign-ins are checked before it is saved, and replies come back over IMAP. Connecting a mailbox the organization has signs it in again and keeps its settings.',
	},
	'accounts.connectEmailBulk': {
		riskLevel: 'destructive',
		description: 'Connect mailboxes in bulk.',
	},
	'accounts.getEmailBulkStatus': {
		riskLevel: 'read',
		description:
			'Get the mailbox import status. Whether a mailbox import is still connecting mailboxes, and when it started. It says so for the organization, not for one import.',
	},
	'accounts.pauseEmail': {
		riskLevel: 'write',
		description:
			'Pause a mailbox. Stops campaigns sending from a mailbox: `isActive` becomes false. A mailbox the organization does not have answers `404` `account_not_found`.',
	},
	'accounts.resumeEmail': {
		riskLevel: 'destructive',
		description:
			'Resume a mailbox. Lets campaigns send from a paused mailbox again. A mailbox the organization does not have answers `404` `account_not_found`.',
	},
	'accounts.startEmailWarmup': {
		riskLevel: 'destructive',
		description:
			"Start a mailbox's warmup. Starts warming a mailbox up, or starts a paused warmup again: it exchanges emails with other mailboxes so providers come to trust it. Follow it in the mailbox's `warmup`. Warmup sends under the mailbox's sender name: one without a name answers `409` `mailbox_name_required`. Included at no charge.",
	},
	'accounts.pauseEmailWarmup': {
		riskLevel: 'write',
		description:
			"Pause a mailbox's warmup. Pauses a mailbox's warmup. A mailbox whose warmup never started answers `404` `warmup_not_found`.",
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get a sending account. One mailbox (`email`) or LinkedIn seat (`linkedin`), with its signature. A seat also shows its status and its daily and weekly limits with what is left of them. An account the organization does not have answers `404` `account_not_found`.',
	},
	'accounts.update': {
		riskLevel: 'write',
		description: 'Update a sending account.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description:
			'Disconnect a sending account. Disconnects a mailbox, with its synced emails and warmup, or a LinkedIn seat: campaigns stop sending from it. Disconnecting it again answers `404` `account_not_found`.',
	},
	'campaigns.create': { riskLevel: 'write', description: 'Create a campaign.' },
	'campaigns.list': {
		riskLevel: 'read',
		description:
			"List campaigns. The organization's campaigns, with what each has done: people enrolled, messages sent by kind, and opens, clicks, replies and positive replies as a count and a percentage of messages sent. Narrow them with `status`, `type` or `search`.",
	},
	'campaigns.get': { riskLevel: 'read', description: 'Get a campaign.' },
	'campaigns.update': {
		riskLevel: 'write',
		description:
			"Update a campaign. Changes a campaign's settings: its name, start, sending days and time zone, lists and exclusions, tracking, daily limits and link. Send at least one; it answers the campaign as `GET /v1/campaigns/{campaignId}` does.",
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a campaign. Deletes a campaign: nothing more is sent from it. Its people and lists are kept. Deleting it again answers `404` `campaign_not_found`.',
	},
	'campaigns.duplicate': {
		riskLevel: 'write',
		description:
			"Duplicate a campaign. Copies a campaign, with its settings and steps, into a new draft named `Copy of` and the original's name. Nobody is enrolled in the copy until you launch it.",
	},
	'campaigns.launch': {
		riskLevel: 'destructive',
		description:
			'Launch a campaign. Starts sending a draft campaign, or a paused one again with the messages it had queued. This is the only route that makes a campaign send.',
	},
	'campaigns.pause': {
		riskLevel: 'write',
		description:
			'Pause a campaign. Stops a campaign from sending: its status becomes `stopped`, and its queued messages wait. Launch it again with `POST /v1/campaigns/{campaignId}/launch` to send them. While a launch or pause of the same campaign is running, it answers `409` `campaign_busy`.',
	},
	'campaigns.getReadiness': {
		riskLevel: 'read',
		description: 'Check a campaign is ready to launch.',
	},
	'campaigns.getStats': {
		riskLevel: 'read',
		description:
			"Get a campaign's stats. Messages sent, the people who opened and clicked, and replies, since `since` (12 months ago when left out). Opens and clicks are counted only while tracking is on.",
	},
	'campaigns.getAbResults': {
		riskLevel: 'read',
		description: "Get a campaign's A/B results.",
	},
	'campaigns.getVariables': {
		riskLevel: 'read',
		description: "List a campaign's variables.",
	},
	'campaigns.addLists': {
		riskLevel: 'destructive',
		description: 'Add a list to a campaign.',
	},
	'campaigns.addPeople': {
		riskLevel: 'destructive',
		description: 'Add people to a campaign.',
	},
	'campaigns.listLeads': {
		riskLevel: 'read',
		description:
			"List a campaign's leads. The people enrolled in a campaign, as leads: where each is in the sequence, what they did (opened, clicked, replied, accepted an invitation), the A/B variants they were given and the account that first wrote to them. `search` matches a name or a company.",
	},
	'campaigns.addLeadsStop': {
		riskLevel: 'write',
		description:
			"Stop a lead. Stops one lead's sequence in a campaign: nothing more is sent to them from it. Stopping a stopped lead changes nothing. A lead the campaign does not have answers `404` `lead_not_found`.",
	},
	'campaigns.addLeadsResume': {
		riskLevel: 'destructive',
		description:
			"Resume a lead. Starts a stopped lead's sequence again from where it stopped and queues its next message at once (`nextSend`). A lead who unsubscribed, by an email's unsubscribe link or by asking in a reply, answers `409` `lead_unsubscribed`: nothing is sent and the lead stays stopped.",
	},
	'people.stopCampaigns': {
		riskLevel: 'write',
		description:
			"Stop a person in campaigns. Stops one person's sequence in up to 50 campaigns, such as when they reply elsewhere. A campaign the organization does not have answers `404` `campaign_not_found`, and one the person is in none of answers `404` `person_not_in_campaign`; either way nothing is stopped.",
	},
	'campaigns.listSteps': {
		riskLevel: 'read',
		description:
			"List a campaign's steps. The campaign's steps in the order they run, with their lanes: a step under a condition names it as `parentStepId`, with its lane as `branchKey`.",
	},
	'campaigns.addSteps': {
		riskLevel: 'write',
		description: 'Add a step to a campaign.',
	},
	'campaigns.addStepsRegenerate': {
		riskLevel: 'write',
		description:
			"Rewrite a campaign's AI steps. Writes the topic of every `ai_generated` step of the campaign again, from its knowledge hub. Messages already queued keep what they say.",
	},
	'campaigns.updateSteps': {
		riskLevel: 'write',
		description:
			"Update a step. Changes a step: a `manual` step's `subject` and `body` (sent together: they replace its whole message), an AI step's `topic`, the days it waits, or an A/B split's weights, at any time. A condition takes only `daysBetween`, its window of 1 to 30 days.",
	},
	'campaigns.removeSteps': {
		riskLevel: 'destructive',
		description:
			'Delete a step. Deletes a step from a campaign. A step the campaign does not have answers `404` `step_not_found`.',
	},
	'campaigns.addStepsPreview': {
		riskLevel: 'read',
		description:
			"Preview a step. Writes a step for the first person on the campaign's lists, as they would get it, and answers it with that person. Nothing is saved or sent. A campaign with nobody to write for answers `422` `step_preview_unavailable`.",
	},
	'campaigns.addStepsCopyVariant': {
		riskLevel: 'destructive',
		description:
			"Copy an A/B variant. Replaces the steps of one variant of an A/B split with copies of the other's, so you can change one thing and compare. `stepId` is the split. A step that is not a split answers `422` `step_not_a_split`.",
	},
	'campaigns.addStepsTestEmail': {
		riskLevel: 'destructive',
		description: 'Send a step as a test email.',
	},
	'campaigns.getQueue': {
		riskLevel: 'read',
		description:
			"List a campaign's queue. A campaign's messages in one state: `approval_required` (written by AI and waiting for your approval), `scheduled` (going out at `scheduledAt`), `sent`, `skipped`, `stopped` (declined) or `overwritten` (replaced by an edit).",
	},
	'sends.approve': {
		riskLevel: 'destructive',
		description:
			'Approve queued messages. Approves up to 100 messages waiting for approval: they become `scheduled` and go out at their time. Ids the organization does not have come back in `notFound`, and messages not waiting for approval in `ignored`.',
	},
	'sends.decline': {
		riskLevel: 'write',
		description:
			"Decline queued messages. Declines up to 100 messages waiting for approval or scheduled: they become `stopped`, and their people's sequences in the campaign end. Ids the organization does not have come back in `notFound`, and messages that already went out in `ignored`.",
	},
	'sends.update': {
		riskLevel: 'write',
		description:
			"Edit a queued message. Changes a message still waiting to go out: its subject, its body or when it is sent. The edit makes a new message: the answer's `id` is the new one's, and the message you named becomes `overwritten`. A message that already went out, or was skipped or declined, answers `409` `send_not_editable`.",
	},
	'sends.skip': { riskLevel: 'write', description: 'Skip a queued message.' },
	'campaignTemplates.list': {
		riskLevel: 'read',
		description:
			"List campaign templates. The organization's campaign templates, up to 100, each with its steps and schedule.",
	},
	'campaignTemplates.create': {
		riskLevel: 'write',
		description:
			"Save a campaign as a template. Keeps a campaign's steps and schedule as a template. Start a campaign from it with `templateId` on `POST /v1/campaigns`.",
	},
	'campaignTemplates.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a campaign template. Deletes a template. Campaigns made from it keep their steps. Another organization's template answers `404` `template_not_found`.",
	},
	'knowledgeHubs.list': {
		riskLevel: 'read',
		description:
			"List knowledge hubs. The organization's knowledge hubs, the default first: what AI steps are written from, built from your websites and notes.",
	},
	'knowledgeHubs.create': {
		riskLevel: 'write',
		description: 'Create a knowledge hub.',
	},
	'knowledgeHubs.default': {
		riskLevel: 'write',
		description:
			'Set the default knowledge hub. Makes a hub the one campaigns use when they name none.',
	},
	'knowledgeHubs.get': {
		riskLevel: 'read',
		description:
			"Get a knowledge hub. One knowledge hub: its status, its websites, with when each was last read, and its notes. Another organization's hub answers `404` `knowledge_hub_not_found`.",
	},
	'knowledgeHubs.update': {
		riskLevel: 'write',
		description:
			'Update a knowledge hub. Renames a hub, or adds websites and notes to it and reads them in the background: it answers `202` with the hub as it was, and its pages follow. A website or note the hub has is replaced by what you send; nothing is removed. A hub still being built answers `409` `knowledge_hub_not_ready`.',
	},
	'knowledgeHubs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a knowledge hub. Deletes a hub and its pages. The default hub cannot be deleted (`409` `knowledge_hub_default_undeletable`): make another the default first.',
	},
	'knowledgeHubs.refresh': {
		riskLevel: 'write',
		description:
			"Read a hub's website again. Reads one of a hub's websites again, in the background, and writes the pages that draw on it again. A site the hub does not have answers `404` `knowledge_hub_website_not_found`.",
	},
	'knowledgeHubs.listPages': {
		riskLevel: 'read',
		description:
			"List a hub's pages. A hub's pages, with their content in Markdown: written from its sources (`generated`), changed since (`edited`), or added by hand (`user`).",
	},
	'knowledgeHubs.addPages': {
		riskLevel: 'write',
		description:
			'Add a page to a hub. Adds a page you wrote to a hub. Campaigns can draw on it once it is answered.',
	},
	'knowledgeHubs.updatePages': {
		riskLevel: 'write',
		description:
			"Update a hub's page. Changes a page's title or content. A written page becomes `edited`, and is still written again when its sources change.",
	},
	'knowledgeHubs.removePages': {
		riskLevel: 'destructive',
		description: "Delete a hub's page. Deletes a page from a hub.",
	},
	'knowledgeHubs.addPagesRegenerate': {
		riskLevel: 'write',
		description:
			"Rewrite a hub's page. Writes a page again from the hub's sources, and answers it. A page written by hand has no sources: `409` `knowledge_page_not_regenerable`.",
	},
	'writingStyles.list': {
		riskLevel: 'read',
		description:
			"List writing styles. The organization's writing styles, the default first: `writingStyleId` on `POST /v1/campaigns` picks the one an `ai-generated` campaign follows.",
	},
	'trackingDomains.list': {
		riskLevel: 'read',
		description: 'List tracking domains.',
	},
	'trackingDomains.create': {
		riskLevel: 'write',
		description: 'Add a tracking domain.',
	},
	'trackingDomains.delete': {
		riskLevel: 'destructive',
		description: 'Delete a tracking domain.',
	},
	'trackingDomains.verify': {
		riskLevel: 'write',
		description: 'Check a tracking domain now.',
	},
	'exclusions.list': { riskLevel: 'read', description: 'List exclusions.' },
	'exclusions.create': {
		riskLevel: 'write',
		description: 'Exclude a list from campaigns.',
	},
	'exclusions.delete': {
		riskLevel: 'destructive',
		description: 'Delete an exclusion.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description: 'List conversations.',
	},
	'conversations.updateMany': {
		riskLevel: 'write',
		description: 'Update conversations in bulk.',
	},
	'conversations.getCounts': {
		riskLevel: 'read',
		description:
			'Count email conversations. How many email conversations each folder holds: `unread` counts those with an email not yet read. On LinkedIn, the unread count is the `total` of `GET /v1/conversations?channel=linkedin&folder=unread&pageSize=1`.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get a conversation.',
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Update a conversation.',
	},
	'conversations.reply': {
		riskLevel: 'destructive',
		description: 'Reply in a conversation.',
	},
	'messages.send': { riskLevel: 'destructive', description: 'Send a message.' },
	'linkedin.sendInvitation': {
		riskLevel: 'destructive',
		description: 'Send a LinkedIn invitation.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			"Get the calling key. Which key is calling and for which organization: the key's scope, and what it spent today against its daily cap. Free, for any key.",
	},
	'me.revoke': {
		riskLevel: 'destructive',
		description:
			"Revoke the calling key. Revokes the key that makes this call. This call succeeds; the key's next call is refused with `api_key_revoked`. Use it when a key may have leaked. Free, with its own limit, so a leaked key flooding other calls cannot block its own revoke.",
	},
	'limits.list': {
		riskLevel: 'read',
		description:
			"List rate limits. Every rate limit the organization's calls share, with what is left of it in the current window, and the calling key's spend today against its daily cap. Free, with its own limit, so reading the limits never spends them.",
	},
	'wallet.list': {
		riskLevel: 'read',
		description:
			"Get the balance. The organization's balance, what is set aside for calls in progress, what new calls can use, and whether auto-recharge is on, with the calling key's spend today. Free, for any key.",
	},
	'wallet.getTransactions': {
		riskLevel: 'read',
		description: 'List ledger entries.',
	},
	'prices.list': {
		riskLevel: 'read',
		description:
			'List prices. The price of every billable item, in US dollars, and the version of the list. Free, for any key.',
	},
	'usage.list': {
		riskLevel: 'read',
		description:
			"Get usage. Calls, billed units, misses, errors and spend for each UTC day of the range, by product, and for each route. A key with full access reads the whole organization's usage, or one key's with `apiKeyId`; any other key reads only its own. Free.",
	},
	'requests.list': {
		riskLevel: 'read',
		description:
			'List requests. Every request of the last 30 days, newest first, with its status, time and cost. Filter by status class, route, key or time, or find one request by its id. A key without full access sees only its own requests. Free.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			"Get a request. One request of the last 30 days: its status, time and cost, the address it came from and, for a charged call, the balance after its charge. Request and response bodies are never kept. A key without full access reads only its own requests; another key's request answers 404. Free.",
	},
} as const;
