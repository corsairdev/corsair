import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: lists that are empty in its examples, and parts that come as an empty list when there is nothing.
const open = z.json();
// Custom fields, by their label.
const map = z.record(z.string(), z.json());

const day = z.iso.date();
/** The number of a step. campaigns.get returns it as text. */
const step = z.union([z.string().regex(/^\d+$/), z.number().int()]);
/** A day and a time as Snov.io writes them: 2027-03-25 09:00:00. */
const stamp = z
	.string()
	.refine(
		(value) =>
			/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(value) &&
			z.iso.datetime({ local: true }).safeParse(value.replace(' ', 'T'))
				.success,
		'write it as 2027-03-25 09:00:00',
	);

export const snovioEndpointInputSchemas = {
	'domains.startCompany': z.strictObject({
		domain: z
			.string()
			.min(1)
			.describe('Domain of the company, such as snov.io.'),
	}),
	'domains.getCompany': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'domains.startProspects': z.strictObject({
		domain: z
			.string()
			.min(1)
			.describe('Domain of the company, such as snov.io.'),
		positions: z
			.array(z.string().min(1))
			.min(1)
			.max(10)
			.optional()
			.describe('Only people with these job titles, up to 10.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. A page has up to 20 people.'),
	}),
	'domains.getProspects': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'domains.startProspectEmail': z.strictObject({
		prospect_hash: segment.describe(
			'The last part of search_emails_start of a person from domains.getProspects.',
		),
	}),
	'domains.getProspectEmail': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'domains.startEmails': z.strictObject({
		domain: z
			.string()
			.min(1)
			.describe('Domain of the company, such as snov.io.'),
		next: z
			.string()
			.min(1)
			.optional()
			.describe('meta.next of the page before, for more results.'),
	}),
	'domains.getEmails': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'domains.startGenericContacts': z.strictObject({
		domain: z
			.string()
			.min(1)
			.describe('Domain of the company, such as snov.io.'),
		next: z
			.string()
			.min(1)
			.optional()
			.describe('meta.next of the page before, for more results.'),
	}),
	'domains.getGenericContacts': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'domains.countEmails': z.strictObject({
		domain: z.string().min(1).describe('Domain, such as snov.io.'),
	}),
	'database.startProspects': z.strictObject({
		filters: z
			.strictObject({
				prospect: z
					.strictObject({
						job_titles: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						management_levels: z
							.strictObject({
								include: z
									.array(
										z.enum([
											'c_level',
											'vp_level',
											'director_level',
											'manager_level',
											'staff',
										]),
									)
									.min(1)
									.optional(),
								exclude: z
									.array(
										z.enum([
											'c_level',
											'vp_level',
											'director_level',
											'manager_level',
											'staff',
										]),
									)
									.min(1)
									.optional(),
							})
							.optional(),
						departments: z
							.strictObject({
								include: z
									.array(
										z.enum([
											'engineering',
											'human_resources',
											'it_is',
											'finance_administration',
											'marketing',
											'operations',
											'sales',
											'support',
											'other',
										]),
									)
									.min(1)
									.optional(),
								exclude: z
									.array(
										z.enum([
											'engineering',
											'human_resources',
											'it_is',
											'finance_administration',
											'marketing',
											'operations',
											'sales',
											'support',
											'other',
										]),
									)
									.min(1)
									.optional(),
							})
							.optional(),
						locations: z
							.strictObject({
								include: z
									.union([
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
										z
											.array(
												z.strictObject({
													locality: open.optional(),
													location_type: open.optional(),
												}),
											)
											.min(1),
									])
									.optional(),
								exclude: z
									.union([
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
										z
											.array(
												z.strictObject({
													locality: open.optional(),
													location_type: open.optional(),
												}),
											)
											.min(1),
									])
									.optional(),
							})
							.optional(),
						skills: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						first_name: z.string().min(1).optional().describe('First name.'),
						last_name: z.string().min(1).optional().describe('Last name.'),
					})
					.optional()
					.describe('Filters on the person.'),
				company: z
					.strictObject({
						name: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						locations: z
							.strictObject({
								include: z
									.union([
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
										z
											.array(
												z.strictObject({
													locality: open.optional(),
													location_type: open.optional(),
												}),
											)
											.min(1),
									])
									.optional(),
								exclude: z
									.union([
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
										z
											.array(
												z.strictObject({
													locality: open.optional(),
													location_type: open.optional(),
												}),
											)
											.min(1),
									])
									.optional(),
							})
							.optional(),
						industries: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						size: z
							.union([
								z.enum([
									'Self',
									'1-10',
									'11-50',
									'51-200',
									'201-500',
									'501-1000',
									'1001-5000',
									'5001-10000',
									'10001+',
								]),
								z
									.array(
										z.enum([
											'Self',
											'1-10',
											'11-50',
											'51-200',
											'201-500',
											'501-1000',
											'1001-5000',
											'5001-10000',
											'10001+',
										]),
									)
									.min(1),
							])
							.optional()
							.describe('Number of employees.'),
						revenue: z
							.strictObject({
								min: z
									.literal([
										0, 1, 500000, 1000000, 2500000, 5000000, 10000000, 20000000,
										50000000, 100000000, 500000000, 1000000000,
									])
									.optional(),
								max: z
									.literal([
										0, 1, 500000, 1000000, 2500000, 5000000, 10000000, 20000000,
										50000000, 100000000, 500000000, 1000000000, 1000000000000,
									])
									.optional(),
							})
							.optional(),
						specialities: z
							.array(z.string().min(1))
							.min(1)
							.optional()
							.describe('What the company does.'),
						founded: z
							.strictObject({
								from: z.number().int().optional(),
								till: z.number().int().optional(),
							})
							.optional(),
					})
					.optional()
					.describe('Filters on the company.'),
			})
			.describe('What to look for.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'database.getProspects': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'database.startCompanies': z.strictObject({
		filters: z
			.strictObject({
				company: z
					.strictObject({
						name: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						industries: z
							.strictObject({
								include: z.array(z.string().min(1)).min(1).optional(),
								exclude: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						size: z
							.union([
								z.enum([
									'Self',
									'1-10',
									'11-50',
									'51-200',
									'201-500',
									'501-1000',
									'1001-5000',
									'5001-10000',
									'10001+',
								]),
								z
									.array(
										z.enum([
											'Self',
											'1-10',
											'11-50',
											'51-200',
											'201-500',
											'501-1000',
											'1001-5000',
											'5001-10000',
											'10001+',
										]),
									)
									.min(1),
							])
							.optional()
							.describe('Number of employees.'),
						revenue: z
							.strictObject({
								min: z
									.literal([
										0, 1, 500000, 1000000, 2500000, 5000000, 10000000, 20000000,
										50000000, 100000000, 500000000, 1000000000,
									])
									.optional(),
								max: z
									.literal([
										0, 1, 500000, 1000000, 2500000, 5000000, 10000000, 20000000,
										50000000, 100000000, 500000000, 1000000000, 1000000000000,
									])
									.optional(),
							})
							.optional(),
						specialities: z
							.array(z.string().min(1))
							.min(1)
							.optional()
							.describe('What the company does.'),
						founded: z
							.strictObject({
								from: z.number().int().optional(),
								till: z.number().int().optional(),
							})
							.optional(),
					})
					.optional()
					.describe('Filters on the company.'),
				locations: z
					.strictObject({
						include: z
							.union([
								z.strictObject({
									locality: z.string().min(1).optional(),
									location_type: z
										.enum(['city', 'state', 'country', 'region', 'subregion'])
										.optional(),
								}),
								z
									.array(
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
									)
									.min(1),
							])
							.optional()
							.describe('Places to include.'),
						exclude: z
							.union([
								z.strictObject({
									locality: z.string().min(1).optional(),
									location_type: z
										.enum(['city', 'state', 'country', 'region', 'subregion'])
										.optional(),
								}),
								z
									.array(
										z.strictObject({
											locality: z.string().min(1).optional(),
											location_type: z
												.enum([
													'city',
													'state',
													'country',
													'region',
													'subregion',
												])
												.optional(),
										}),
									)
									.min(1),
							])
							.optional()
							.describe('Places to leave out.'),
					})
					.optional(),
			})
			.describe('What to look for.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'database.getCompanies': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'database.startProspectEmail': z.strictObject({
		task_hash: segment.describe(
			'The last part of email_and_hidden_info_reveal of a person from database.getProspects.',
		),
	}),
	'database.getProspectEmail': z.strictObject({
		task_hash: segment.describe(
			'The task_hash from the call that started the task.',
		),
	}),
	'emails.startFind': z.strictObject({
		rows: z
			.array(
				z.strictObject({
					first_name: z.string().min(1).describe('First name.'),
					last_name: z.string().min(1).describe('Last name.'),
					domain: z
						.string()
						.min(1)
						.describe('Domain of the company the person works for.'),
				}),
			)
			.min(1)
			.max(10)
			.describe('Up to 10 people.'),
	}),
	'emails.getFound': z.strictObject({
		task_hash: z
			.string()
			.min(1)
			.describe('The task_hash from the call that started the task.'),
	}),
	'companies.startDomains': z.strictObject({
		names: z
			.array(z.string().min(1))
			.min(1)
			.max(10)
			.describe('Up to 10 company names.'),
	}),
	'companies.getDomains': z.strictObject({
		task_hash: z
			.string()
			.min(1)
			.describe('The task_hash from the call that started the task.'),
	}),
	'people.startLinkedIn': z.strictObject({
		urls: z
			.array(z.string().min(1))
			.min(1)
			.max(10)
			.describe('Up to 10 addresses of LinkedIn profiles.'),
	}),
	'people.getLinkedIn': z.strictObject({
		task_hash: z
			.string()
			.min(1)
			.describe('The task_hash from the call that started the task.'),
	}),
	'emails.startVerify': z.strictObject({
		emails: z
			.array(z.string().min(1))
			.min(1)
			.max(10)
			.describe('Up to 10 email addresses.'),
	}),
	'emails.getVerified': z.strictObject({
		task_hash: z
			.string()
			.min(1)
			.describe('The task_hash from the call that started the task.'),
	}),
	'people.findByEmail': z.strictObject({
		email: z.string().min(1).describe('Email address of the person.'),
	}),
	'senders.list': z.strictObject({}),
	'senders.create': z
		.strictObject({
			sender_name: z.string().min(1).max(100).describe('Name recipients see.'),
			email_from: z.string().min(1).describe('Email address that sends.'),
			password: z
				.string()
				.min(1)
				.describe(
					'Password or app password of the mailbox. Snov.io keeps it encrypted, and no reply shows it.',
				),
			smtp: z
				.strictObject({
					host: z
						.string()
						.min(1)
						.max(100)
						.describe('Host, such as smtp.gmail.com.'),
					port: z.literal([25, 465, 587]).describe('Port.'),
					encryption: z
						.enum(['ssl', 'tls', 'none'])
						.describe(
							'It has to fit the port: 465 is ssl, 587 is tls, 25 is none.',
						),
				})
				.describe('SMTP settings.'),
			imap: z
				.strictObject({
					host: z
						.string()
						.min(1)
						.max(100)
						.describe('Host, such as imap.gmail.com.'),
					port: z.literal([143, 993]).describe('Port.'),
					encryption: z
						.enum(['ssl', 'tls', 'none'])
						.describe(
							'It has to fit the port: 993 is ssl or tls, 143 is none.',
						),
				})
				.optional()
				.describe('IMAP settings.'),
			reply_to: z.string().min(1).optional().describe('Address for replies.'),
			limitation: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Most emails a day. 50 for a new account when left out.'),
			delay_type: z
				.enum(['fixed', 'random'])
				.optional()
				.describe('How the time between two emails is chosen.'),
			delay_fixed: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Seconds, for delay_type fixed.'),
			delay_from: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Fewest seconds, for delay_type random.'),
			delay_to: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Most seconds, for delay_type random. More than delay_from.'),
			signature: z.string().min(1).optional().describe('HTML signature.'),
			bcc_email: z
				.string()
				.min(1)
				.optional()
				.describe('Address that gets a hidden copy.'),
			tags: z
				.array(z.string().min(1))
				.optional()
				.describe('Tags. New names are created.'),
			timezoneId: id
				.optional()
				.describe('ID of a time zone from the list in the API reference.'),
		})
		.refine(
			(v) =>
				v.smtp === undefined ||
				({ 465: 'ssl', 587: 'tls', 25: 'none' } as const)[v.smtp.port] ===
					v.smtp.encryption,
			{ message: '465 is ssl, 587 is tls, 25 is none', path: ['smtp'] },
		)
		.refine(
			(v) =>
				v.imap === undefined ||
				(v.imap.port === 143) === (v.imap.encryption === 'none'),
			{ message: '993 is ssl or tls, 143 is none', path: ['imap'] },
		),
	'senders.update': z
		.strictObject({
			id: segment.describe('ID of the email account.'),
			sender_name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe('Name recipients see.'),
			email_from: z
				.string()
				.min(1)
				.optional()
				.describe('Email address that sends.'),
			password: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Password or app password of the mailbox. Snov.io keeps it encrypted, and no reply shows it.',
				),
			smtp: z
				.strictObject({
					host: z
						.string()
						.min(1)
						.max(100)
						.describe('Host, such as smtp.gmail.com.'),
					port: z.literal([25, 465, 587]).describe('Port.'),
					encryption: z
						.enum(['ssl', 'tls', 'none'])
						.describe(
							'It has to fit the port: 465 is ssl, 587 is tls, 25 is none.',
						),
				})
				.optional()
				.describe('SMTP settings.'),
			imap: z
				.strictObject({
					host: z
						.string()
						.min(1)
						.max(100)
						.describe('Host, such as imap.gmail.com.'),
					port: z.literal([143, 993]).describe('Port.'),
					encryption: z
						.enum(['ssl', 'tls', 'none'])
						.describe(
							'It has to fit the port: 993 is ssl or tls, 143 is none.',
						),
				})
				.optional()
				.describe('IMAP settings.'),
			reply_to: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Address for replies. null clears it.'),
			limitation: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Most emails a day.'),
			delay_type: z
				.enum(['fixed', 'random'])
				.optional()
				.describe('How the time between two emails is chosen.'),
			delay_fixed: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Seconds, for delay_type fixed.'),
			delay_from: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Fewest seconds, for delay_type random.'),
			delay_to: z
				.number()
				.int()
				.min(5)
				.max(3600)
				.optional()
				.describe('Most seconds, for delay_type random. More than delay_from.'),
			signature: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('HTML signature. null clears it.'),
			bcc_email: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Address that gets a hidden copy. null clears it.'),
			tags: z
				.array(z.string().min(1))
				.nullable()
				.optional()
				.describe(
					'Tags. New names are created. The list you send takes the place of the one there. null clears it.',
				),
			timezoneId: id
				.optional()
				.describe('ID of a time zone from the list in the API reference.'),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change')
		.refine(
			(v) =>
				v.smtp === undefined ||
				({ 465: 'ssl', 587: 'tls', 25: 'none' } as const)[v.smtp.port] ===
					v.smtp.encryption,
			{ message: '465 is ssl, 587 is tls, 25 is none', path: ['smtp'] },
		)
		.refine(
			(v) =>
				v.imap === undefined ||
				(v.imap.port === 143) === (v.imap.encryption === 'none'),
			{ message: '993 is ssl or tls, 143 is none', path: ['imap'] },
		),
	'senders.delete': z.strictObject({
		id: segment.describe('ID of the email account.'),
	}),
	'senders.checkConnection': z.strictObject({
		sender_account_id: id.describe('ID of the email account.'),
	}),
	'warmups.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z.literal([20, 50, 100]).optional().describe('Rows per page.'),
		status: z
			.enum(['active', 'paused', 'completed', 'error'])
			.optional()
			.describe('Only campaigns with this status.'),
	}),
	'warmups.create': z
		.strictObject({
			email_account_id: id.describe('ID of the email account to warm up.'),
			strategy: z
				.enum(['progressive', 'steady'])
				.optional()
				.describe(
					'progressive grows from a small number, steady sends the same number each day. progressive when left out.',
				),
			per_day: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.describe('Emails a day. The most depends on the plan.'),
			increase: z
				.number()
				.int()
				.min(1)
				.max(5)
				.optional()
				.describe('Emails to add each day, for progressive.'),
			email_content: z
				.enum(['autogenerated', 'specific'])
				.optional()
				.describe(
					'specific uses subject and body. autogenerated when left out.',
				),
			subject: z
				.string()
				.min(1)
				.max(200)
				.optional()
				.describe('Subject, for specific.'),
			body: z
				.string()
				.min(1)
				.max(10000)
				.optional()
				.describe('Text, for specific.'),
			reply_rate: z
				.number()
				.int()
				.min(10)
				.max(45)
				.optional()
				.describe('Percent of emails that get a reply. 30 when left out.'),
			campaign_deadline: day.optional().describe('Last day.'),
			providers: z
				.array(z.enum(['gmail', 'microsoft', 'other']))
				.min(1)
				.optional()
				.describe('Mail providers of the recipients.'),
			send_to_paid_domain: z
				.boolean()
				.optional()
				.describe('Send to paid domains too.'),
			enable_ctd: z
				.boolean()
				.optional()
				.describe('Use the custom tracking domain.'),
			enable_proxy: z.boolean().optional().describe('Use the dynamic proxy.'),
			schedule_id: id
				.optional()
				.describe('ID of a sending schedule from campaigns.listSchedules.'),
			template_name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of a saved email template.'),
			inbox_filter_tag: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Two words of 3 to 15 small letters with a hyphen, such as purple-tractor.',
				),
			inbox_filter_tag_placement: z
				.enum(['body', 'subject'])
				.optional()
				.describe('Where the tag goes.'),
			from: z
				.number()
				.int()
				.min(1)
				.max(5)
				.optional()
				.describe('Emails on the first day, for progressive. At most per_day.'),
		})
		.refine(
			(v) =>
				v.strategy === 'steady' ||
				(v.from !== undefined && v.increase !== undefined),
			{
				message: 'the progressive strategy needs from and increase',
				path: ['from'],
			},
		)
		.refine(
			(v) =>
				v.email_content !== 'specific' ||
				(v.subject !== undefined && v.body !== undefined),
			{ message: 'specific needs subject and body', path: ['email_content'] },
		)
		.refine((v) => v.from === undefined || v.from <= v.per_day, {
			message: 'from is at most per_day',
			path: ['from'],
		}),
	'warmups.get': z.strictObject({
		id: segment.describe('ID of the warm-up campaign.'),
	}),
	'warmups.update': z
		.strictObject({
			id: segment.describe('ID of the warm-up campaign.'),
			strategy: z
				.enum(['progressive', 'steady'])
				.optional()
				.describe(
					'progressive grows from a small number, steady sends the same number each day.',
				),
			per_day: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Emails a day. The most depends on the plan.'),
			increase: z
				.number()
				.int()
				.min(1)
				.max(5)
				.optional()
				.describe('Emails to add each day, for progressive.'),
			email_content: z
				.enum(['autogenerated', 'specific'])
				.optional()
				.describe('specific uses subject and body.'),
			subject: z
				.string()
				.min(1)
				.max(200)
				.optional()
				.describe('Subject, for specific.'),
			body: z
				.string()
				.min(1)
				.max(10000)
				.optional()
				.describe('Text, for specific.'),
			reply_rate: z
				.number()
				.int()
				.min(10)
				.max(45)
				.optional()
				.describe('Percent of emails that get a reply.'),
			campaign_deadline: day.optional().describe('Last day.'),
			providers: z
				.array(z.enum(['gmail', 'microsoft', 'other']))
				.min(1)
				.optional()
				.describe('Mail providers of the recipients.'),
			send_to_paid_domain: z
				.boolean()
				.optional()
				.describe('Send to paid domains too.'),
			enable_ctd: z
				.boolean()
				.optional()
				.describe('Use the custom tracking domain.'),
			enable_proxy: z.boolean().optional().describe('Use the dynamic proxy.'),
			schedule_id: id
				.optional()
				.describe('ID of a sending schedule from campaigns.listSchedules.'),
			template_name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of a saved email template.'),
			inbox_filter_tag: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Two words of 3 to 15 small letters with a hyphen, such as purple-tractor. null takes it away.',
				),
			inbox_filter_tag_placement: z
				.enum(['body', 'subject'])
				.optional()
				.describe('Where the tag goes.'),
			from: z
				.number()
				.int()
				.min(1)
				.max(10)
				.optional()
				.describe('Emails on the first day. Needed with strategy progressive.'),
			status: z
				.enum(['active', 'paused', 'completed'])
				.optional()
				.describe('New status. Delete with warmups.delete.'),
			make_endless: z
				.boolean()
				.optional()
				.describe('true takes the last day away.'),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change')
		.refine(
			(v) =>
				v.strategy !== 'progressive' ||
				(v.from !== undefined && v.increase !== undefined),
			{
				message: 'the progressive strategy needs from and increase',
				path: ['from'],
			},
		)
		.refine(
			(v) =>
				v.email_content !== 'specific' ||
				(v.subject !== undefined && v.body !== undefined),
			{ message: 'specific needs subject and body', path: ['email_content'] },
		),
	'warmups.delete': z.strictObject({
		id: segment.describe('ID of the warm-up campaign.'),
	}),
	'warmups.getStatistics': z
		.strictObject({
			id: segment.describe('ID of the warm-up campaign.'),
			period: z
				.enum(['two_weeks', 'month'])
				.optional()
				.describe('A fixed period. Give this, or date_from and date_to.'),
			date_from: day.optional().describe('First day.'),
			date_to: day.optional().describe('Last day.'),
		})
		.refine(
			(v) =>
				v.period === undefined
					? v.date_from !== undefined && v.date_to !== undefined
					: v.date_from === undefined && v.date_to === undefined,
			{ message: 'give period, or date_from and date_to', path: ['period'] },
		),
	'warmups.getFilterTag': z.strictObject({}),
	'warmups.setFilterTag': z
		.strictObject({
			enabled: z.boolean().describe('true turns the tag on, false off.'),
			tag: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Needed to turn the tag on. Two words of 3 to 15 small letters with a hyphen, such as purple-tractor.',
				),
			placement: z
				.enum(['body', 'subject'])
				.optional()
				.describe('Where the tag goes.'),
		})
		.refine((v) => !v.enabled || v.tag !== undefined, {
			message: 'turning the tag on needs tag',
			path: ['tag'],
		}),
	'campaigns.list': z.strictObject({}),
	'campaigns.create': z
		.strictObject({
			title: z.string().min(1).max(255).describe('Name.'),
			priority: z.enum(['low', 'medium', 'high']).describe('Sending priority.'),
			email_accounts: z
				.array(z.number().int())
				.optional()
				.describe(
					'IDs from senders.list. Only for campaigns with an email step.',
				),
			linkedin_accounts: z
				.array(z.number().int())
				.max(5)
				.optional()
				.describe(
					'IDs of LinkedIn accounts, up to 5. The ID is in the address when you open the account in Snov.io.',
				),
			tracking: z
				.strictObject({
					open: z.boolean().optional().describe('Track opens.'),
					link_click: z.boolean().optional().describe('Track clicks.'),
				})
				.optional()
				.describe(
					'Needed for campaigns with an email step, and not allowed without one.',
				),
			sending_settings: z
				.strictObject({
					sending_priority: z
						.enum(['first_email', 'follow_up'])
						.optional()
						.describe(
							'Which emails go first. Needed when a campaign with emails is created.',
						),
					daily_sending_all: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most emails a day. null for no limit.'),
					daily_sending_new_recipients: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most new people a day. null for no limit.'),
					skip_unverifiable: z
						.boolean()
						.optional()
						.describe('Skip people whose email cannot be verified.'),
					skip_unverified: z
						.boolean()
						.optional()
						.describe('Skip people whose email is not verified.'),
					skip_who_replied: z
						.boolean()
						.optional()
						.describe('Stop follow-ups to people who reply.'),
					skip_company_domain_who_replied: z
						.boolean()
						.optional()
						.describe('Skip people of a company where someone replied.'),
					skip_recipients_without_variables_data: z
						.boolean()
						.optional()
						.describe('Skip people without a value for a variable.'),
					skip_other_recipients_email_addresses: z
						.boolean()
						.optional()
						.describe('Write only to the first address of a person.'),
					skip_recipients_added_to_my_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in another campaign of yours.'),
					skip_recipients_added_to_team_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in a campaign of the team.'),
					one_click_unsubscribe: z
						.boolean()
						.optional()
						.describe('Add the header for unsubscribing with one click.'),
					delay_type: z
						.enum(['fixed', 'random'])
						.optional()
						.describe('How the time between two emails is chosen.'),
					delay_fixed: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'For delay_type fixed. In seconds, as in senders.create.',
						),
					delay_from: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Shortest time, for delay_type random. In seconds, as in senders.create.',
						),
					delay_to: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Longest time, for delay_type random. In seconds, as in senders.create.',
						),
				})
				.optional()
				.describe('How emails go out, and who is skipped.'),
			recipients: z
				.strictObject({
					list_id: id.describe('ID from lists.list.'),
					black_list_id: id
						.optional()
						.describe(
							'Do-not-email list whose people are skipped, from blocklists.list. Without it the campaign uses no such list.',
						),
				})
				.describe('Who gets the campaign.'),
			schedule_id: id.optional().describe('ID from campaigns.listSchedules.'),
			complete_campaign_at: stamp
				.optional()
				.describe('When the campaign stops by itself.'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Time zone of the dates here, such as America/New_York. Snov.io uses it only for a campaign with a start time.',
				),
			complete_campaign_after_last_step: z
				.boolean()
				.describe('Stop once everyone passed the last step.'),
			archive_in_months: z
				.literal([1, 2, 3, 6])
				.describe('Archive after this many months.'),
			provider_matching: z
				.boolean()
				.optional()
				.describe(
					'Send from the same mail provider as the recipient where possible. Needed for campaigns with an email step; true needs two email accounts.',
				),
			deals: z
				.strictObject({
					event: z
						.array(z.enum(['open', 'click', 'reply']))
						.min(1)
						.describe('What creates a deal.'),
					pipeline_id: id.describe('ID from pipelines.list.'),
					stage_id: id.describe('ID from pipelines.listStages.'),
					potential_value: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Expected value.'),
					currency: z
						.string()
						.min(1)
						.optional()
						.describe('Currency code, such as USD.'),
				})
				.nullable()
				.optional()
				.describe('Create a CRM deal when something happens.'),
			sequence: z
				.strictObject({
					entry: z.string().min(1).describe('_ref of the first step.'),
					steps: z
						.array(
							z.strictObject({
								_ref: id,
								type: z.enum(['email', 'delay', 'trigger', 'goal', 'linkedin']),
								next: z.string().min(1).nullable().optional(),
								yes: z.string().min(1).optional(),
								no: z.string().min(1).optional(),
								waiting_type: z.enum(['minutes', 'hours', 'days']).optional(),
								waiting_val: z.number().int().min(1).optional(),
								action: z
									.enum([
										'visit',
										'like',
										'follow',
										'invite',
										'message',
										'in_mail',
										'connected_on_linkedin',
										'check_connection_level',
										'endorse_skills',
										'open',
										'click',
										'calendly',
										'linkedin_in_mail_sent',
									])
									.nullable()
									.optional(),
								goal_name: z.string().min(1).optional(),
								content_slots: z.number().int().min(1).max(15).optional(),
								content: z
									.array(
										z.strictObject({
											id: id,
											plain_text: z.boolean().optional(),
											usage: z.string().min(1).optional(),
										}),
									)
									.min(1)
									.optional(),
								subject: z.string().min(1).nullable().optional(),
								body: z.string().min(1).optional(),
								value: z
									.union([
										z.number().int().min(1).max(5),
										z.array(z.number().int().min(1).max(3)).min(1),
									])
									.optional(),
							}),
						)
						.min(1)
						.describe('All steps, in order.'),
				})
				.describe('The steps of the campaign.'),
		})
		.refine(
			(v) =>
				v.sequence === undefined ||
				new Set(v.sequence.steps.map((step) => String(step._ref))).has(
					String(v.sequence.entry),
				),
			{ message: 'entry names one of the steps', path: ['sequence'] },
		)
		.refine(
			(v) =>
				!v.sequence.steps.some((step) => step.type === 'email') ||
				(v.tracking !== undefined &&
					v.sending_settings?.sending_priority !== undefined &&
					v.provider_matching !== undefined),
			{
				message:
					'a campaign with emails needs tracking, sending_settings.sending_priority and provider_matching',
				path: ['sequence'],
			},
		),
	'campaigns.createScheduled': z
		.strictObject({
			title: z.string().min(1).max(255).describe('Name.'),
			priority: z.enum(['low', 'medium', 'high']).describe('Sending priority.'),
			email_accounts: z
				.array(z.number().int())
				.optional()
				.describe(
					'IDs from senders.list. Only for campaigns with an email step.',
				),
			linkedin_accounts: z
				.array(z.number().int())
				.max(5)
				.optional()
				.describe(
					'IDs of LinkedIn accounts, up to 5. The ID is in the address when you open the account in Snov.io.',
				),
			tracking: z
				.strictObject({
					open: z.boolean().optional().describe('Track opens.'),
					link_click: z.boolean().optional().describe('Track clicks.'),
				})
				.optional()
				.describe(
					'Needed for campaigns with an email step, and not allowed without one.',
				),
			sending_settings: z
				.strictObject({
					sending_priority: z
						.enum(['first_email', 'follow_up'])
						.optional()
						.describe(
							'Which emails go first. Needed when a campaign with emails is created.',
						),
					daily_sending_all: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most emails a day. null for no limit.'),
					daily_sending_new_recipients: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most new people a day. null for no limit.'),
					skip_unverifiable: z
						.boolean()
						.optional()
						.describe('Skip people whose email cannot be verified.'),
					skip_unverified: z
						.boolean()
						.optional()
						.describe('Skip people whose email is not verified.'),
					skip_who_replied: z
						.boolean()
						.optional()
						.describe('Stop follow-ups to people who reply.'),
					skip_company_domain_who_replied: z
						.boolean()
						.optional()
						.describe('Skip people of a company where someone replied.'),
					skip_recipients_without_variables_data: z
						.boolean()
						.optional()
						.describe('Skip people without a value for a variable.'),
					skip_other_recipients_email_addresses: z
						.boolean()
						.optional()
						.describe('Write only to the first address of a person.'),
					skip_recipients_added_to_my_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in another campaign of yours.'),
					skip_recipients_added_to_team_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in a campaign of the team.'),
					one_click_unsubscribe: z
						.boolean()
						.optional()
						.describe('Add the header for unsubscribing with one click.'),
					delay_type: z
						.enum(['fixed', 'random'])
						.optional()
						.describe('How the time between two emails is chosen.'),
					delay_fixed: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'For delay_type fixed. In seconds, as in senders.create.',
						),
					delay_from: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Shortest time, for delay_type random. In seconds, as in senders.create.',
						),
					delay_to: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Longest time, for delay_type random. In seconds, as in senders.create.',
						),
				})
				.optional()
				.describe('How emails go out, and who is skipped.'),
			recipients: z
				.strictObject({
					list_id: id.describe('ID from lists.list.'),
					black_list_id: id
						.optional()
						.describe(
							'Do-not-email list whose people are skipped, from blocklists.list. Without it the campaign uses no such list.',
						),
				})
				.describe('Who gets the campaign.'),
			schedule_id: id.optional().describe('ID from campaigns.listSchedules.'),
			start_campaign_at: stamp.describe('When the campaign starts by itself.'),
			complete_campaign_at: stamp
				.optional()
				.describe('When the campaign stops by itself.'),
			timezone: z
				.string()
				.min(1)
				.describe(
					'Time zone of the dates here, such as America/New_York. Snov.io uses it only for a campaign with a start time.',
				),
			complete_campaign_after_last_step: z
				.boolean()
				.describe('Stop once everyone passed the last step.'),
			archive_in_months: z
				.literal([1, 2, 3, 6])
				.describe('Archive after this many months.'),
			provider_matching: z
				.boolean()
				.optional()
				.describe(
					'Send from the same mail provider as the recipient where possible. Needed for campaigns with an email step; true needs two email accounts.',
				),
			deals: z
				.strictObject({
					event: z
						.array(z.enum(['open', 'click', 'reply']))
						.min(1)
						.describe('What creates a deal.'),
					pipeline_id: id.describe('ID from pipelines.list.'),
					stage_id: id.describe('ID from pipelines.listStages.'),
					potential_value: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Expected value.'),
					currency: z
						.string()
						.min(1)
						.optional()
						.describe('Currency code, such as USD.'),
				})
				.nullable()
				.optional()
				.describe('Create a CRM deal when something happens.'),
			sequence: z
				.strictObject({
					entry: z.string().min(1).describe('_ref of the first step.'),
					steps: z
						.array(
							z.strictObject({
								_ref: id,
								type: z.enum(['email', 'delay', 'trigger', 'goal', 'linkedin']),
								next: z.string().min(1).nullable().optional(),
								yes: z.string().min(1).optional(),
								no: z.string().min(1).optional(),
								waiting_type: z.enum(['minutes', 'hours', 'days']).optional(),
								waiting_val: z.number().int().min(1).optional(),
								action: z
									.enum([
										'visit',
										'like',
										'follow',
										'invite',
										'message',
										'in_mail',
										'connected_on_linkedin',
										'check_connection_level',
										'endorse_skills',
										'open',
										'click',
										'calendly',
										'linkedin_in_mail_sent',
									])
									.nullable()
									.optional(),
								goal_name: z.string().min(1).optional(),
								content_slots: z.number().int().min(1).max(15).optional(),
								content: z
									.array(
										z.strictObject({
											id: id,
											plain_text: z.boolean().optional(),
											usage: z.string().min(1).optional(),
										}),
									)
									.min(1)
									.optional(),
								subject: z.string().min(1).nullable().optional(),
								body: z.string().min(1).optional(),
								value: z
									.union([
										z.number().int().min(1).max(5),
										z.array(z.number().int().min(1).max(3)).min(1),
									])
									.optional(),
							}),
						)
						.min(1)
						.describe('All steps, in order.'),
				})
				.describe('The steps of the campaign.'),
		})
		.refine(
			(v) =>
				v.sequence === undefined ||
				new Set(v.sequence.steps.map((step) => String(step._ref))).has(
					String(v.sequence.entry),
				),
			{ message: 'entry names one of the steps', path: ['sequence'] },
		)
		.refine(
			(v) =>
				!v.sequence.steps.some((step) => step.type === 'email') ||
				(v.tracking !== undefined &&
					v.sending_settings?.sending_priority !== undefined &&
					v.provider_matching !== undefined),
			{
				message:
					'a campaign with emails needs tracking, sending_settings.sending_priority and provider_matching',
				path: ['sequence'],
			},
		),
	'campaigns.get': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
	}),
	'campaigns.update': z
		.strictObject({
			campaign_id: segment.describe('ID of the campaign.'),
			title: z.string().min(1).max(255).optional().describe('Name.'),
			priority: z
				.enum(['low', 'medium', 'high'])
				.optional()
				.describe('Sending priority.'),
			email_accounts: z
				.array(z.number().int())
				.optional()
				.describe('IDs from senders.list. They take the place of those there.'),
			linkedin_accounts: z
				.array(z.number().int())
				.max(5)
				.optional()
				.describe(
					'IDs of LinkedIn accounts. They take the place of those there.',
				),
			tracking: z
				.strictObject({
					open: z.boolean().optional().describe('Track opens.'),
					link_click: z.boolean().optional().describe('Track clicks.'),
				})
				.optional()
				.describe(
					'Needed for campaigns with an email step, and not allowed without one.',
				),
			sending_settings: z
				.strictObject({
					sending_priority: z
						.enum(['first_email', 'follow_up'])
						.optional()
						.describe(
							'Which emails go first. Needed when a campaign with emails is created.',
						),
					daily_sending_all: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most emails a day. null for no limit.'),
					daily_sending_new_recipients: z
						.number()
						.int()
						.min(0)
						.nullable()
						.optional()
						.describe('Most new people a day. null for no limit.'),
					skip_unverifiable: z
						.boolean()
						.optional()
						.describe('Skip people whose email cannot be verified.'),
					skip_unverified: z
						.boolean()
						.optional()
						.describe('Skip people whose email is not verified.'),
					skip_who_replied: z
						.boolean()
						.optional()
						.describe('Stop follow-ups to people who reply.'),
					skip_company_domain_who_replied: z
						.boolean()
						.optional()
						.describe('Skip people of a company where someone replied.'),
					skip_recipients_without_variables_data: z
						.boolean()
						.optional()
						.describe('Skip people without a value for a variable.'),
					skip_other_recipients_email_addresses: z
						.boolean()
						.optional()
						.describe('Write only to the first address of a person.'),
					skip_recipients_added_to_my_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in another campaign of yours.'),
					skip_recipients_added_to_team_another_campaign: z
						.boolean()
						.optional()
						.describe('Skip people who are in a campaign of the team.'),
					one_click_unsubscribe: z
						.boolean()
						.optional()
						.describe('Add the header for unsubscribing with one click.'),
					delay_type: z
						.enum(['fixed', 'random'])
						.optional()
						.describe('How the time between two emails is chosen.'),
					delay_fixed: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'For delay_type fixed. In seconds, as in senders.create.',
						),
					delay_from: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Shortest time, for delay_type random. In seconds, as in senders.create.',
						),
					delay_to: z
						.number()
						.int()
						.min(5)
						.max(3600)
						.optional()
						.describe(
							'Longest time, for delay_type random. In seconds, as in senders.create.',
						),
				})
				.optional()
				.describe('How emails go out, and who is skipped.'),
			recipients: z
				.strictObject({
					list_id: id.optional().describe('ID from lists.list.'),
					black_list_id: id
						.nullable()
						.optional()
						.describe(
							'Do-not-email list whose people are skipped, from blocklists.list. null takes the list away: the people on it can get the emails then.',
						),
				})
				.optional()
				.describe('Who gets the campaign. Only for a draft.'),
			schedule_id: id
				.nullable()
				.optional()
				.describe('ID from campaigns.listSchedules.'),
			start_campaign_at: stamp
				.nullable()
				.optional()
				.describe(
					'When the campaign starts by itself. It cannot be added when the campaign was created without one. null changes nothing.',
				),
			complete_campaign_at: stamp
				.nullable()
				.optional()
				.describe('When the campaign stops by itself. null changes nothing.'),
			timezone: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Time zone of the dates here, such as America/New_York. Snov.io uses it only for a campaign with a start time.',
				),
			complete_campaign_after_last_step: z
				.boolean()
				.optional()
				.describe('Stop once everyone passed the last step.'),
			archive_in_months: z
				.literal([1, 2, 3, 6])
				.optional()
				.describe('Archive after this many months.'),
			provider_matching: z
				.boolean()
				.optional()
				.describe(
					'Send from the same mail provider as the recipient where possible. Needed for campaigns with an email step; true needs two email accounts.',
				),
			deals: z
				.strictObject({
					event: z
						.array(z.enum(['open', 'click', 'reply']))
						.min(1)
						.describe('What creates a deal.'),
					pipeline_id: id.describe('ID from pipelines.list.'),
					stage_id: id.describe('ID from pipelines.listStages.'),
					potential_value: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Expected value.'),
					currency: z
						.string()
						.min(1)
						.optional()
						.describe('Currency code, such as USD.'),
				})
				.nullable()
				.optional()
				.describe(
					'Create a CRM deal when something happens. null takes the rule away.',
				),
			sequence: z
				.strictObject({
					entry: z.string().min(1).describe('_ref of the first step.'),
					steps: z
						.array(
							z.strictObject({
								_ref: id,
								type: z.enum(['email', 'delay', 'trigger', 'goal', 'linkedin']),
								next: z.string().min(1).nullable().optional(),
								yes: z.string().min(1).optional(),
								no: z.string().min(1).optional(),
								waiting_type: z.enum(['minutes', 'hours', 'days']).optional(),
								waiting_val: z.number().int().min(1).optional(),
								action: z
									.enum([
										'visit',
										'like',
										'follow',
										'invite',
										'message',
										'in_mail',
										'connected_on_linkedin',
										'check_connection_level',
										'endorse_skills',
										'open',
										'click',
										'calendly',
										'linkedin_in_mail_sent',
									])
									.nullable()
									.optional(),
								goal_name: z.string().min(1).optional(),
								content_slots: z.number().int().min(1).max(15).optional(),
								content: z
									.array(
										z.strictObject({
											id: id,
											plain_text: z.boolean().optional(),
											usage: z.string().min(1).optional(),
										}),
									)
									.min(1)
									.optional(),
								subject: z.string().min(1).nullable().optional(),
								body: z.string().min(1).optional(),
								value: z
									.union([
										z.number().int().min(1).max(5),
										z.array(z.number().int().min(1).max(3)).min(1),
									])
									.optional(),
							}),
						)
						.min(1)
						.describe('All steps, in order.'),
				})
				.optional()
				.describe(
					'All steps. They take the place of those there: a step you leave out is deleted. Keep the number in _ref of a step that stays.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change')
		.refine(
			(v) =>
				v.sequence === undefined ||
				new Set(v.sequence.steps.map((step) => String(step._ref))).has(
					String(v.sequence.entry),
				),
			{ message: 'entry names one of the steps', path: ['sequence'] },
		),
	'campaigns.delete': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
	}),
	'campaigns.changeState': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		action: z
			.enum(['start', 'pause', 'resume', 'complete', 'archived'])
			.describe('What to do.'),
	}),
	'campaigns.listSchedules': z.strictObject({}),
	'steps.writeContent': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		step_id: segment.describe(
			'ID of the email step: its _ref in campaigns.get.',
		),
		content_id: id.describe(
			'ID of the version, from content in campaigns.get.',
		),
		subject: z.string().min(1).describe('Subject. It can hold {{variables}}.'),
		body: z.string().min(1).describe('HTML text.'),
		plain_text: z.boolean().describe('true sends plain text.'),
		usage: z
			.enum(['active', 'pause'])
			.describe('Whether this version is used.'),
		list_id: id
			.nullable()
			.optional()
			.describe(
				'ID of the list whose variables are checked, for a draft. Leave it out for the list of the campaign.',
			),
	}),
	'steps.getContent': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		step_id: segment.describe(
			'ID of the email step: its _ref in campaigns.get.',
		),
		content_id: segment.describe(
			'ID of the version, from content in campaigns.get.',
		),
	}),
	'steps.updateContent': z
		.strictObject({
			campaign_id: segment.describe('ID of the campaign.'),
			step_id: segment.describe(
				'ID of the email step: its _ref in campaigns.get.',
			),
			content_id: segment.describe(
				'ID of the version, from content in campaigns.get.',
			),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe('Subject. It can hold {{variables}}.'),
			body: z.string().min(1).optional().describe('HTML text.'),
			plain_text: z.boolean().optional().describe('true sends plain text.'),
			usage: z
				.enum(['active', 'pause'])
				.optional()
				.describe('Whether this version is used.'),
			list_id: id
				.nullable()
				.optional()
				.describe(
					'ID of the list whose variables are checked, for a draft. Leave it out for the list of the campaign.',
				),
		})
		.refine(
			(v) =>
				['subject', 'body', 'plain_text', 'usage'].some((name) => name in v),
			'give something to change',
		),
	'steps.deleteContent': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		step_id: segment.describe(
			'ID of the email step: its _ref in campaigns.get.',
		),
		content_id: segment.describe(
			'ID of the version, from content in campaigns.get.',
		),
	}),
	'recipients.check': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		emails: z
			.array(z.string().min(1))
			.min(1)
			.max(100)
			.describe('1 to 100 email addresses.'),
	}),
	'recipients.setStatus': z.strictObject({
		email: z.string().min(1).describe('Email address of the person.'),
		campaign_id: id.describe('ID of the campaign.'),
		status: z
			.enum(['Active', 'Paused', 'Unsubscribed'])
			.describe('New status.'),
	}),
	'recipients.moveToStep': z
		.strictObject({
			campaign_id: segment.describe('ID of the campaign.'),
			step_ref: step.describe(
				'The step: its _ref in campaigns.get, as it comes. sequence.entry starts from the beginning.',
			),
			emails: z
				.array(z.string().min(1))
				.min(1)
				.max(100)
				.optional()
				.describe('Email addresses.'),
			linkedin_urls: z
				.array(z.string().min(1))
				.min(1)
				.max(100)
				.optional()
				.describe('Addresses of LinkedIn profiles.'),
		})
		.refine((v) => Boolean(v.emails?.length || v.linkedin_urls?.length), {
			message: 'give emails or linkedin_urls',
			path: ['emails'],
		})
		.refine(
			(v) => (v.emails?.length ?? 0) + (v.linkedin_urls?.length ?? 0) <= 100,
			{ message: 'at most 100 people at a time', path: ['emails'] },
		),
	'recipients.listFinished': z.strictObject({
		campaignId: id.describe('ID of the campaign.'),
	}),
	'blocklists.list': z.strictObject({}),
	'blocklists.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name.'),
	}),
	'blocklists.delete': z.strictObject({
		list_id: segment.describe('ID of the do-not-email list.'),
	}),
	'blocklists.listItems': z.strictObject({
		list_id: segment.describe('ID of the do-not-email list.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Rows per page. 5000 when left out.'),
	}),
	'blocklists.addItems': z.strictObject({
		list_id: segment.describe('ID of the do-not-email list.'),
		items: z
			.array(z.string().min(1))
			.min(1)
			.max(100)
			.describe('1 to 100 emails, domains or addresses of LinkedIn profiles.'),
	}),
	'blocklists.deleteItems': z.strictObject({
		list_id: segment.describe('ID of the do-not-email list.'),
		items: z
			.array(z.string().min(1))
			.min(1)
			.max(100)
			.describe('1 to 100 emails, domains or addresses of LinkedIn profiles.'),
	}),
	'campaigns.getAnalytics': z.strictObject({
		campaign_id: z
			.array(id)
			.min(1)
			.optional()
			.describe('IDs of campaigns. All active ones when left out.'),
		sender_email: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('IDs of email accounts.'),
		sender_linkedin: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('IDs of LinkedIn accounts.'),
		campaign_owner: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Email addresses of team members. It needs a Pro plan and the right to see team records.',
			),
		date_from: day.describe('First day.'),
		date_to: day.describe('Last day.'),
	}),
	'campaigns.getProgress': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
	}),
	'recipients.listActivity': z
		.strictObject({
			campaignId: segment.describe('ID of the campaign.'),
			date_from: day
				.optional()
				.describe(
					'First day, UTC. Needed without email and linkedin_url, for at most 31 days.',
				),
			date_to: day.optional().describe('Last day, UTC.'),
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Only this person. Not together with linkedin_url.'),
			linkedin_url: z
				.string()
				.min(1)
				.optional()
				.describe('Only this person, by the address of the LinkedIn profile.'),
			offset: z.number().int().min(0).optional().describe('Rows to skip.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page. 100 when left out.'),
		})
		.refine((v) => (v.date_from === undefined) === (v.date_to === undefined), {
			message: 'give date_from and date_to together',
			path: ['date_from'],
		})
		.refine((v) => v.email === undefined || v.linkedin_url === undefined, {
			message: 'give email or linkedin_url, not both',
			path: ['email'],
		})
		.refine(
			(v) =>
				v.date_from !== undefined ||
				v.email !== undefined ||
				v.linkedin_url !== undefined,
			{ message: 'give a period, or one person', path: ['date_from'] },
		),
	'campaigns.listSent': z.strictObject({
		campaignId: id.describe('ID of the campaign.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many of the newest to skip. A page has up to 10000.'),
	}),
	'campaigns.listOpens': z.strictObject({
		campaignId: id.describe('ID of the campaign.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many of the newest to skip. A page has up to 10000.'),
	}),
	'campaigns.listClicks': z.strictObject({
		campaignId: id.describe('ID of the campaign.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many of the newest to skip. A page has up to 10000.'),
	}),
	'campaigns.listEmailReplies': z.strictObject({
		campaignId: id.describe('ID of the campaign.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many of the newest to skip. A page has up to 100.'),
	}),
	'campaigns.listReplies': z.strictObject({
		campaign_id: segment.describe('ID of the campaign.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many of the newest to skip. A page has up to 100.'),
	}),
	'prospects.add': z
		.strictObject({
			listId: id.describe('ID of the list, from lists.list.'),
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address. Needed without a LinkedIn address.'),
			fullName: z.string().min(1).optional().describe('Full name.'),
			firstName: z.string().min(1).optional().describe('First name.'),
			lastName: z.string().min(1).optional().describe('Last name.'),
			phones: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Phone numbers.'),
			country: z
				.string()
				.min(1)
				.optional()
				.describe('Country, by a name Snov.io knows.'),
			locality: z.string().min(1).optional().describe('Place.'),
			position: z.string().min(1).optional().describe('Job title.'),
			companyName: z.string().min(1).optional().describe('Company.'),
			companySite: z
				.string()
				.min(1)
				.optional()
				.describe('Website of the company, such as http://example.com.'),
			updateContact: z
				.boolean()
				.default(false)
				.describe(
					'true overwrites a person who is there with this email. false leaves them as they are, and is sent when you leave it out. Not together with createDuplicates.',
				),
			createDuplicates: z
				.boolean()
				.default(false)
				.describe(
					'true adds a person who is there with this email a second time. false is sent when you leave it out.',
				),
			customFields: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Values of custom fields, by the label from prospects.listCustomFields.',
				),
			socialLinks: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Addresses of social profiles by network: linkedIn, Facebook or X.',
				),
		})
		.refine(
			(v) => v.email !== undefined || v.socialLinks?.linkedIn !== undefined,
			{ message: 'give email, or linkedIn in socialLinks', path: ['email'] },
		)
		.refine((v) => !(v.updateContact && v.createDuplicates), {
			message: 'only one of updateContact and createDuplicates can be true',
			path: ['updateContact'],
		}),
	'prospects.get': z.strictObject({ id: id.describe('ID of the person.') }),
	'prospects.findByEmail': z.strictObject({
		email: z.string().min(1).describe('Email address.'),
	}),
	'prospects.addTags': z.strictObject({
		prospect_id: segment.describe(
			'ID of the person, from prospects.get or prospects.findByEmail.',
		),
		tags: z
			.array(z.string().min(1).max(50))
			.min(1)
			.max(100)
			.describe('1 to 100 names, up to 50 characters each.'),
	}),
	'prospects.removeTags': z.strictObject({
		prospect_id: segment.describe(
			'ID of the person, from prospects.get or prospects.findByEmail.',
		),
		tags: z
			.array(z.string().min(1).max(50))
			.min(1)
			.max(100)
			.describe('1 to 100 names, up to 50 characters each.'),
	}),
	'prospects.listCustomFields': z.strictObject({}),
	'lists.list': z.strictObject({}),
	'lists.listProspects': z.strictObject({
		listId: id.describe('ID of the list.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('People per page.'),
	}),
	'lists.create': z.strictObject({ name: z.string().min(1).describe('Name.') }),
	'pipelines.list': z.strictObject({}),
	'pipelines.listStages': z.strictObject({
		pipeline_id: segment.describe('ID of the pipeline.'),
	}),
	'account.getBalance': z.strictObject({}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		event_object: z
			.string()
			.min(1)
			.describe(
				'What it is about: campaign_email, campaign_reply, campaign_li_reply, campaign_li, company, prospect, email_verification, email or database_search.',
			),
		event_action: z
			.string()
			.min(1)
			.describe(
				'What happened. campaign_email: sent, first_sent, opened, bounced, clicked. campaign_reply: received, first_received, autoreply_received. campaign_li_reply: received, first_received. campaign_li: connection_request_accepted. prospect: campaign_finished, unsubscribed, found_by_li_url, found_emails_by_name_by_domain, found_company_by_domain. company: found_domains_by_names, found_company_by_domain. email_verification: verified. email: found_emails_by_domain, found_generic_contacts_by_domain, found_prospect_emails. database_search: task_result.',
			),
		endpoint_url: z
			.string()
			.min(1)
			.describe('HTTPS address that gets the events.'),
	}),
	'webhooks.setStatus': z.strictObject({
		id: segment.describe('ID of the webhook.'),
		status: z.enum(['active', 'deactivated']).describe('New status.'),
	}),
	'webhooks.delete': z.strictObject({
		id: segment.describe('ID of the webhook.'),
	}),
};

export const snovioEndpointOutputSchemas = {
	'domains.startCompany': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({ domain: text.nullish(), task_hash: text.nullish() }),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'domains.getCompany': z.looseObject({
		data: z
			.union([
				z.looseObject({
					company_name: text.nullish(),
					city: text.nullish(),
					founded: text.nullish(),
					website: text.nullish(),
					hq_phone: text.nullish(),
					industry: text.nullish(),
					size: text.nullish(),
					related_domains: z.array(text).nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					task_hash: text.nullish(),
					prospects_count: count.nullish(),
					emails_count: count.nullish(),
					generic_contacts_count: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'domains.startProspects': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					page: count.nullish(),
					positions: z.array(text).nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'domains.getProspects': z.looseObject({
		data: z
			.array(
				z.looseObject({
					first_name: text.nullish(),
					last_name: text.nullish(),
					position: text.nullish(),
					source_page: text.nullish(),
					search_emails_start: text.nullish(),
				}),
			)
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					page: count.nullish(),
					positions: z.array(text).nullish(),
					total_count: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'domains.startProspectEmail': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		links: open.nullish(),
	}),
	'domains.getProspectEmail': z.looseObject({
		data: z
			.union([
				z.looseObject({
					searching_date: text.nullish(),
					emails: z
						.array(
							z.looseObject({
								email: text.nullish(),
								smtp_status: text.nullish(),
							}),
						)
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		meta: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'domains.startEmails': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					next: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'domains.getEmails': z.looseObject({
		data: z.array(z.looseObject({ email: text.nullish() })).nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					next: text.nullish(),
					total_count: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'domains.startGenericContacts': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					next: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'domains.getGenericContacts': z.looseObject({
		data: z.array(z.looseObject({ email: text.nullish() })).nullish(),
		meta: z
			.union([
				z.looseObject({
					domain: text.nullish(),
					tab: text.nullish(),
					task_hash: text.nullish(),
					next: text.nullish(),
					total_count: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'domains.countEmails': z.looseObject({
		success: flag.nullish(),
		domain: text.nullish(),
		webmail: flag.nullish(),
		result: count.nullish(),
	}),
	'database.startProspects': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({ task_hash: text.nullish(), page: count.nullish() }),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'database.getProspects': z.looseObject({
		data: z
			.union([
				z.looseObject({
					total: count.nullish(),
					page: count.nullish(),
					total_pages: count.nullish(),
					prospects: z
						.array(
							z.looseObject({
								first_name: text.nullish(),
								last_name: text.nullish(),
								job_title: text.nullish(),
								location: text.nullish(),
								linkedin_url: text.nullish(),
								industry: text.nullish(),
								list_id: text.nullish(),
								email_and_hidden_info_reveal: text.nullish(),
								company: z
									.union([
										z.looseObject({
											name: text.nullish(),
											domain: text.nullish(),
											location: text.nullish(),
											industry: text.nullish(),
											size: text.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
							}),
						)
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		meta: z
			.union([
				z.looseObject({ task_hash: text.nullish(), page: count.nullish() }),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'database.startCompanies': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([
				z.looseObject({ task_hash: text.nullish(), page: count.nullish() }),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
	}),
	'database.getCompanies': z.looseObject({
		data: z
			.union([
				z.looseObject({
					total: count.nullish(),
					page: count.nullish(),
					total_pages: count.nullish(),
					companies: z
						.array(
							z.looseObject({
								name: text.nullish(),
								domain: text.nullish(),
								location: text.nullish(),
								industry: text.nullish(),
								size: text.nullish(),
								revenue: z
									.union([
										z.looseObject({
											min: count.nullish(),
											max: count.nullish(),
											reported: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								logo_url: text.nullish(),
							}),
						)
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		meta: z
			.union([
				z.looseObject({ task_hash: text.nullish(), page: count.nullish() }),
				z.array(open),
			])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'database.startProspectEmail': z.looseObject({
		data: open.nullish(),
		meta: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		links: open.nullish(),
	}),
	'database.getProspectEmail': z.looseObject({
		data: z
			.union([
				z.looseObject({
					searching_date: text.nullish(),
					first_name: text.nullish(),
					last_name: text.nullish(),
					linkedin_url: text.nullish(),
					emails: z
						.array(
							z.looseObject({
								email: text.nullish(),
								smtp_status: text.nullish(),
							}),
						)
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		meta: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		links: open.nullish(),
		status: text,
	}),
	'emails.startFind': z.looseObject({
		data: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					rows: z
						.array(
							z.looseObject({
								first_name: text.nullish(),
								last_name: text.nullish(),
								domain: text.nullish(),
							}),
						)
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'emails.getFound': z.looseObject({
		status: text,
		data: z
			.array(
				z.looseObject({
					people: text.nullish(),
					result: z
						.array(
							z.looseObject({
								email: text.nullish(),
								smtp_status: text.nullish(),
								is_valid_format: flag.nullish(),
								is_disposable: flag.nullish(),
								is_webmail: flag.nullish(),
								is_gibberish: flag.nullish(),
								unknown_status_reason: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					rows: z
						.array(
							z.looseObject({
								domain: text.nullish(),
								last_name: text.nullish(),
								first_name: text.nullish(),
							}),
						)
						.nullish(),
					task_hash: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'companies.startDomains': z.looseObject({
		data: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		meta: z
			.union([z.looseObject({ names: z.array(text).nullish() }), z.array(open)])
			.nullish(),
	}),
	'companies.getDomains': z.looseObject({
		status: text,
		data: z
			.array(
				z.looseObject({
					name: text.nullish(),
					result: z
						.union([z.looseObject({ domain: text.nullish() }), z.array(open)])
						.nullish(),
				}),
			)
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					names: z.array(text).nullish(),
					task_hash: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'people.startLinkedIn': z.looseObject({
		data: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		meta: z
			.union([z.looseObject({ urls: z.array(text).nullish() }), z.array(open)])
			.nullish(),
	}),
	'people.getLinkedIn': z.looseObject({
		status: text,
		data: z
			.array(
				z.looseObject({
					url: text.nullish(),
					result: z
						.union([
							z.looseObject({
								name: text.nullish(),
								first_name: text.nullish(),
								last_name: text.nullish(),
								location: text.nullish(),
								country: text.nullish(),
								skills: open.nullish(),
								positions: z
									.array(
										z.looseObject({
											name: text.nullish(),
											title: text.nullish(),
											linkedin_url: text.nullish(),
											url: text.nullish(),
											industry: text.nullish(),
											country: text.nullish(),
											location: text.nullish(),
											specializations: z.array(open).nullish(),
										}),
									)
									.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
			)
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					urls: z.array(text).nullish(),
					task_hash: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'emails.startVerify': z.looseObject({
		data: z
			.union([z.looseObject({ task_hash: text.nullish() }), z.array(open)])
			.nullish(),
		meta: z
			.union([
				z.looseObject({ emails: z.array(text).nullish() }),
				z.array(open),
			])
			.nullish(),
	}),
	'emails.getVerified': z.looseObject({
		status: text,
		data: z
			.array(
				z.looseObject({
					email: text.nullish(),
					result: z
						.union([
							z.looseObject({
								is_webmail: flag.nullish(),
								smtp_status: text.nullish(),
								is_gibberish: flag.nullish(),
								is_disposable: flag.nullish(),
								is_valid_format: flag.nullish(),
								unknown_status_reason: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
			)
			.nullish(),
		meta: z
			.union([
				z.looseObject({
					emails: z.array(text).nullish(),
					task_hash: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'people.findByEmail': z.looseObject({
		success: flag.nullish(),
		id: text,
		source: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		logo: text.nullish(),
		industry: text.nullish(),
		country: text.nullish(),
		locality: text.nullish(),
		social: z
			.array(z.looseObject({ link: text.nullish(), type: text.nullish() }))
			.nullish(),
		currentJobs: z
			.array(
				z.looseObject({
					companyName: text.nullish(),
					position: text.nullish(),
					socialLink: text.nullish(),
					site: text.nullish(),
					locality: text.nullish(),
					state: text.nullish(),
					city: text.nullish(),
					street: text.nullish(),
					street2: text.nullish(),
					postal: text.nullish(),
					founded: text.nullish(),
					startDate: text.nullish(),
					endDate: text.nullish(),
					size: text.nullish(),
					industry: text.nullish(),
					companyType: text.nullish(),
					country: text.nullish(),
				}),
			)
			.nullish(),
		previousJobs: z
			.array(
				z.looseObject({
					companyName: text.nullish(),
					position: text.nullish(),
					socialLink: open.nullish(),
					site: open.nullish(),
					locality: text.nullish(),
					state: text.nullish(),
					city: text.nullish(),
					street: text.nullish(),
					street2: text.nullish(),
					postal: text.nullish(),
					founded: text.nullish(),
					startDate: text.nullish(),
					endDate: text.nullish(),
					size: text.nullish(),
					industry: text.nullish(),
					companyType: text.nullish(),
					country: text.nullish(),
				}),
			)
			.nullish(),
		lastUpdateDate: text.nullish(),
	}),
	'senders.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				sender_name: text.nullish(),
				email_from: text.nullish(),
				valid: flag.nullish(),
				suspended: flag.nullish(),
				limitation: count.nullish(),
				provider: text.nullish(),
				tags: z.array(text).nullish(),
				imap: z.union([map, z.array(open)]).nullish(),
			}),
		),
	}),
	'senders.create': z.looseObject({
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				sender_name: text.nullish(),
				email_from: text.nullish(),
				smtp: z
					.union([
						z.looseObject({
							host: text.nullish(),
							port: count.nullish(),
							encryption: text.nullish(),
							status: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				imap: z.union([map, z.array(open)]).nullish(),
				limitation: count.nullish(),
				delay_type: text.nullish(),
				delay_from: count.nullish(),
				delay_to: count.nullish(),
				reply_to: text.nullish(),
				bcc_email: text.nullish(),
				tags: z.array(text).nullish(),
				created_at: text.nullish(),
			}),
			z.array(open),
		]),
	}),
	'senders.update': z.looseObject({
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				sender_name: text.nullish(),
				email_from: text.nullish(),
				smtp: z
					.union([
						z.looseObject({
							host: text.nullish(),
							port: count.nullish(),
							encryption: text.nullish(),
							status: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				imap: z.union([map, z.array(open)]).nullish(),
				limitation: count.nullish(),
				delay_type: text.nullish(),
				delay_fixed: count.nullish(),
				reply_to: text.nullish(),
				bcc_email: text.nullish(),
				tags: z.array(text).nullish(),
				updated_at: text.nullish(),
			}),
			z.array(open),
		]),
	}),
	'senders.delete': z.looseObject({
		data: z.union([z.looseObject({ success: flag.nullish() }), z.array(open)]),
	}),
	'senders.checkConnection': z.looseObject({
		data: z.union([
			z.looseObject({
				smtp: z
					.union([z.looseObject({ status: text.nullish() }), z.array(open)])
					.nullish(),
				imap: z.union([map, z.array(open)]).nullish(),
			}),
			z.array(open),
		]),
	}),
	'warmups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				reply_rate: count.nullish(),
				send_to_paid_domain: flag.nullish(),
				start_date: text.nullish(),
				campaign_deadline: text.nullish(),
				strategy: text.nullish(),
				per_day: count.nullish(),
				from: count.nullish(),
				increase: count.nullish(),
				subject: text.nullish(),
				body: text.nullish(),
				template_name: text.nullish(),
				enable_ctd: flag.nullish(),
				schedule: open.nullish(),
				email_account: z
					.union([
						z.looseObject({
							id: text.nullish(),
							email_from: text.nullish(),
							type: text.nullish(),
							delay: count.nullish(),
							limit: count.nullish(),
							per_day: count.nullish(),
							schedule_required: flag.nullish(),
							provider: text.nullish(),
							custom_tracking_domain: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				enable_proxy: flag.nullish(),
				inbox_filter_tag: text.nullish(),
				inbox_filter_tag_placement: text.nullish(),
				global_inbox_filter_tag: text.nullish(),
				sent_today: count.nullish(),
				daily_limit: count.nullish(),
				total_saved_from_spam: count.nullish(),
				deliverability: count.nullish(),
				warm_up_error: text.nullish(),
			}),
		),
		success: flag.nullish(),
		meta: z
			.union([
				z.looseObject({
					total_items: count.nullish(),
					page: count.nullish(),
					per_page: count.nullish(),
					total_pages: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'warmups.create': z.looseObject({
		data: z.union([z.looseObject({ id: text.nullish() }), z.array(open)]),
		success: flag.nullish(),
	}),
	'warmups.get': z.looseObject({
		data: z
			.union([
				z.looseObject({
					id: text.nullish(),
					status: text.nullish(),
					reply_rate: count.nullish(),
					send_to_paid_domain: flag.nullish(),
					start_date: text.nullish(),
					campaign_deadline: text.nullish(),
					strategy: text.nullish(),
					per_day: count.nullish(),
					from: count.nullish(),
					increase: count.nullish(),
					subject: text.nullish(),
					body: text.nullish(),
					template_name: text.nullish(),
					enable_ctd: flag.nullish(),
					schedule: open.nullish(),
					email_account: z
						.union([
							z.looseObject({
								id: text.nullish(),
								email_from: text.nullish(),
								type: text.nullish(),
								delay: count.nullish(),
								limit: count.nullish(),
								per_day: count.nullish(),
								schedule_required: flag.nullish(),
								provider: text.nullish(),
								custom_tracking_domain: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					enable_proxy: flag.nullish(),
					inbox_filter_tag: text.nullish(),
					inbox_filter_tag_placement: text.nullish(),
					global_inbox_filter_tag: text.nullish(),
					sent_today: count.nullish(),
					daily_limit: count.nullish(),
					total_saved_from_spam: count.nullish(),
					deliverability: count.nullish(),
					warm_up_error: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		success: flag.nullish(),
	}),
	'warmups.update': z.looseObject({
		data: z
			.union([z.looseObject({ id: text.nullish() }), z.array(open)])
			.nullish(),
		success: flag.nullish(),
	}),
	'warmups.delete': z.looseObject({
		data: z
			.union([z.looseObject({ id: text.nullish() }), z.array(open)])
			.nullish(),
		success: flag.nullish(),
	}),
	'warmups.getStatistics': z.looseObject({
		data: z
			.union([
				z.looseObject({
					daily_statistics: z
						.union([
							z.record(
								z.string(),
								z.looseObject({
									emails_sent: count.nullish(),
									replies: count.nullish(),
									bounces: count.nullish(),
									spam_emails: count.nullish(),
									inbox_emails: count.nullish(),
									categories_emails: count.nullish(),
									scheduled: count.nullish(),
								}),
							),
							z.array(open),
						])
						.nullish(),
					provider_statistics: z
						.union([
							z.looseObject({
								google: z
									.union([
										z.looseObject({
											id: text.nullish(),
											count: count.nullish(),
											spam: count.nullish(),
											percent: count.nullish(),
											categories: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								outlook: z
									.union([
										z.looseObject({
											id: text.nullish(),
											count: count.nullish(),
											spam: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								hostinger: z
									.union([
										z.looseObject({
											id: text.nullish(),
											count: count.nullish(),
											spam: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								other: z
									.union([
										z.looseObject({
											id: text.nullish(),
											count: count.nullish(),
											spam: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					deliverability: z
						.union([
							z.looseObject({
								inbox: z
									.union([
										z.looseObject({
											count: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								spam: z
									.union([
										z.looseObject({
											count: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
								categories: z
									.union([
										z.looseObject({
											count: count.nullish(),
											percent: count.nullish(),
										}),
										z.array(open),
									])
									.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					is_calculated: flag.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		success: flag.nullish(),
	}),
	'warmups.getFilterTag': z.looseObject({
		data: z
			.union([
				z.looseObject({
					enabled: flag.nullish(),
					tag: text.nullish(),
					placement: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		success: flag.nullish(),
	}),
	'warmups.setFilterTag': z.looseObject({
		data: z
			.union([
				z.looseObject({
					enabled: flag.nullish(),
					tag: text.nullish(),
					placement: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		success: flag.nullish(),
	}),
	'campaigns.list': z.array(
		z.looseObject({
			id: text.nullish(),
			campaign: text.nullish(),
			list_id: text.nullish(),
			status: text.nullish(),
			created_at: count.nullish(),
			updated_at: count.nullish(),
			started_at: count.nullish(),
			hash: text.nullish(),
		}),
	),
	'campaigns.create': z.looseObject({
		success: flag.nullish(),
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				title: text.nullish(),
				email_accounts: z.array(count).nullish(),
				linkedin_accounts: open.nullish(),
				priority: text.nullish(),
				tracking: z
					.union([
						z.looseObject({ open: flag.nullish(), link_click: flag.nullish() }),
						z.array(open),
					])
					.nullish(),
				sending_settings: z
					.union([
						z.looseObject({
							sending_priority: text.nullish(),
							daily_sending_all: count.nullish(),
							daily_sending_new_recipients: count.nullish(),
							skip_unverifiable: flag.nullish(),
							skip_unverified: flag.nullish(),
							skip_who_replied: flag.nullish(),
							skip_company_domain_who_replied: flag.nullish(),
							skip_recipients_without_variables_data: flag.nullish(),
							skip_other_recipients_email_addresses: flag.nullish(),
							skip_recipients_added_to_my_another_campaign: flag.nullish(),
							skip_recipients_added_to_team_another_campaign: flag.nullish(),
							one_click_unsubscribe: flag.nullish(),
							delay_type: text.nullish(),
							delay_from: count.nullish(),
							delay_to: count.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				recipients: z
					.union([
						z.looseObject({
							list_id: text.nullish(),
							black_list_id: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				schedule_id: text.nullish(),
				start_campaign_at: text.nullish(),
				complete_campaign_at: text.nullish(),
				timezone: text.nullish(),
				complete_campaign_after_last_step: flag.nullish(),
				archive_in_months: count.nullish(),
				provider_matching: flag.nullish(),
				sequence: z
					.union([
						z.looseObject({
							entry: text.nullish(),
							steps: z
								.array(
									z.looseObject({
										_ref: text.nullish(),
										type: text.nullish(),
										content_slots: count.nullish(),
										content: z
											.array(
												z.looseObject({
													id: open.nullish(),
													plain_text: open.nullish(),
													usage: open.nullish(),
												}),
											)
											.nullish(),
										next: text.nullish(),
									}),
								)
								.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
			z.array(open),
		]),
	}),
	'campaigns.createScheduled': z.looseObject({
		success: flag.nullish(),
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				title: text.nullish(),
				email_accounts: z.array(count).nullish(),
				linkedin_accounts: open.nullish(),
				priority: text.nullish(),
				tracking: z
					.union([
						z.looseObject({ open: flag.nullish(), link_click: flag.nullish() }),
						z.array(open),
					])
					.nullish(),
				sending_settings: z
					.union([
						z.looseObject({
							sending_priority: text.nullish(),
							daily_sending_all: count.nullish(),
							daily_sending_new_recipients: count.nullish(),
							skip_unverifiable: flag.nullish(),
							skip_unverified: flag.nullish(),
							skip_who_replied: flag.nullish(),
							skip_company_domain_who_replied: flag.nullish(),
							skip_recipients_without_variables_data: flag.nullish(),
							skip_other_recipients_email_addresses: flag.nullish(),
							skip_recipients_added_to_my_another_campaign: flag.nullish(),
							skip_recipients_added_to_team_another_campaign: flag.nullish(),
							one_click_unsubscribe: flag.nullish(),
							delay_type: text.nullish(),
							delay_from: count.nullish(),
							delay_to: count.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				recipients: z
					.union([
						z.looseObject({
							list_id: text.nullish(),
							black_list_id: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				schedule_id: text.nullish(),
				start_campaign_at: text.nullish(),
				complete_campaign_at: text.nullish(),
				timezone: text.nullish(),
				complete_campaign_after_last_step: flag.nullish(),
				archive_in_months: count.nullish(),
				provider_matching: flag.nullish(),
				sequence: z
					.union([
						z.looseObject({
							entry: text.nullish(),
							steps: z
								.array(
									z.looseObject({
										_ref: text.nullish(),
										type: text.nullish(),
										content_slots: count.nullish(),
										content: z
											.array(
												z.looseObject({
													id: open.nullish(),
													plain_text: open.nullish(),
													usage: open.nullish(),
												}),
											)
											.nullish(),
										next: text.nullish(),
									}),
								)
								.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
			z.array(open),
		]),
	}),
	'campaigns.get': z.looseObject({
		success: flag.nullish(),
		data: z
			.union([
				z.looseObject({
					id: text.nullish(),
					status: text.nullish(),
					title: text.nullish(),
					email_accounts: z.array(count).nullish(),
					linkedin_accounts: open.nullish(),
					priority: text.nullish(),
					tracking: z
						.union([
							z.looseObject({
								open: flag.nullish(),
								link_click: flag.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					sending_settings: z
						.union([
							z.looseObject({
								sending_priority: text.nullish(),
								daily_sending_all: count.nullish(),
								daily_sending_new_recipients: count.nullish(),
								skip_unverifiable: flag.nullish(),
								skip_unverified: flag.nullish(),
								skip_who_replied: flag.nullish(),
								skip_company_domain_who_replied: flag.nullish(),
								skip_recipients_without_variables_data: flag.nullish(),
								skip_other_recipients_email_addresses: flag.nullish(),
								skip_recipients_added_to_my_another_campaign: flag.nullish(),
								skip_recipients_added_to_team_another_campaign: flag.nullish(),
								one_click_unsubscribe: flag.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					recipients: z
						.union([
							z.looseObject({
								list_id: text.nullish(),
								black_list_id: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					schedule_id: text.nullish(),
					start_campaign_at: text.nullish(),
					complete_campaign_at: text.nullish(),
					timezone: text.nullish(),
					complete_campaign_after_last_step: flag.nullish(),
					archive_in_months: count.nullish(),
					provider_matching: flag.nullish(),
					sequence: z
						.union([
							z.looseObject({
								entry: text.nullish(),
								steps: z
									.array(
										z.looseObject({
											_ref: text.nullish(),
											type: text.nullish(),
											content_slots: count.nullish(),
											content: z
												.array(
													z.looseObject({
														id: open.nullish(),
														plain_text: open.nullish(),
														usage: open.nullish(),
													}),
												)
												.nullish(),
											next: text.nullish(),
										}),
									)
									.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'campaigns.update': z.looseObject({
		success: flag.nullish(),
		data: z
			.union([
				z.looseObject({
					id: text.nullish(),
					status: text.nullish(),
					title: text.nullish(),
					email_accounts: z.array(count).nullish(),
					linkedin_accounts: open.nullish(),
					priority: text.nullish(),
					tracking: z
						.union([
							z.looseObject({
								open: flag.nullish(),
								link_click: flag.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					sending_settings: z
						.union([
							z.looseObject({
								sending_priority: text.nullish(),
								daily_sending_all: open.nullish(),
								daily_sending_new_recipients: count.nullish(),
								skip_unverifiable: flag.nullish(),
								skip_unverified: flag.nullish(),
								skip_who_replied: flag.nullish(),
								skip_company_domain_who_replied: flag.nullish(),
								skip_recipients_without_variables_data: flag.nullish(),
								skip_other_recipients_email_addresses: flag.nullish(),
								skip_recipients_added_to_my_another_campaign: flag.nullish(),
								skip_recipients_added_to_team_another_campaign: flag.nullish(),
								one_click_unsubscribe: flag.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					recipients: z
						.union([
							z.looseObject({
								list_id: text.nullish(),
								black_list_id: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					schedule_id: text.nullish(),
					start_campaign_at: text.nullish(),
					complete_campaign_at: text.nullish(),
					timezone: text.nullish(),
					complete_campaign_after_last_step: flag.nullish(),
					archive_in_months: count.nullish(),
					provider_matching: flag.nullish(),
					sequence: z
						.union([
							z.looseObject({
								entry: text.nullish(),
								steps: z
									.array(
										z.looseObject({
											_ref: text.nullish(),
											type: text.nullish(),
											content_slots: count.nullish(),
											content: z
												.array(
													z.looseObject({
														id: open.nullish(),
														plain_text: open.nullish(),
														usage: open.nullish(),
													}),
												)
												.nullish(),
											next: text.nullish(),
										}),
									)
									.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'campaigns.delete': z.looseObject({ success: flag }),
	'campaigns.changeState': z.looseObject({ success: flag }),
	'campaigns.listSchedules': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				timezone: text.nullish(),
				days: z
					.array(
						z.looseObject({
							day: text.nullish(),
							enabled: flag.nullish(),
							start_time: text.nullish(),
							end_time: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'steps.writeContent': z.looseObject({
		success: flag.nullish(),
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				subject: text.nullish(),
				body: text.nullish(),
				plain_text: flag.nullish(),
				usage: text.nullish(),
			}),
			z.array(open),
		]),
	}),
	'steps.getContent': z.looseObject({
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				subject: text.nullish(),
				body: text.nullish(),
				plain_text: flag.nullish(),
				usage: text.nullish(),
			}),
			z.array(open),
		]),
	}),
	'steps.updateContent': z.looseObject({
		success: flag.nullish(),
		data: z
			.union([
				z.looseObject({
					id: text.nullish(),
					subject: text.nullish(),
					body: text.nullish(),
					plain_text: flag.nullish(),
					usage: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'steps.deleteContent': z.looseObject({
		data: z.union([z.looseObject({ success: flag.nullish() }), z.array(open)]),
	}),
	'recipients.check': z.looseObject({
		data: z.array(
			z.looseObject({
				email: text.nullish(),
				exist: flag.nullish(),
				status: text.nullish(),
			}),
		),
	}),
	'recipients.setStatus': z.looseObject({ success: flag }),
	'recipients.moveToStep': z.looseObject({
		data: z.union([
			z.looseObject({
				moved: count.nullish(),
				skipped: z.array(text).nullish(),
				not_found: z.array(text).nullish(),
			}),
			z.array(open),
		]),
	}),
	'recipients.listFinished': z.array(
		z.looseObject({
			id: text.nullish(),
			prospectId: text.nullish(),
			userName: text.nullish(),
			userEmail: text.nullish(),
			campaign: text.nullish(),
			hash: text.nullish(),
		}),
	),
	'blocklists.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				owner: text.nullish(),
				total: count.nullish(),
			}),
		),
	}),
	'blocklists.create': z.looseObject({
		data: z.union([
			z.looseObject({ list_id: text.nullish(), name: text.nullish() }),
			z.array(open),
		]),
	}),
	'blocklists.delete': z.null(),
	'blocklists.listItems': z.looseObject({
		meta: z
			.union([
				z.looseObject({
					list_id: text.nullish(),
					page: count.nullish(),
					per_page: count.nullish(),
					total: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		data: z.array(
			z.looseObject({ type: text.nullish(), value: open.nullish() }),
		),
	}),
	'blocklists.addItems': z.looseObject({
		data: z.union([
			z.looseObject({
				added: z.array(text).nullish(),
				duplicates: z.array(text).nullish(),
				rejected: z
					.array(
						z.looseObject({ item: text.nullish(), reason: text.nullish() }),
					)
					.nullish(),
			}),
			z.array(open),
		]),
	}),
	'blocklists.deleteItems': z.looseObject({
		data: z.union([
			z.looseObject({
				deleted: z.array(text).nullish(),
				not_found: z.array(text).nullish(),
				rejected: z
					.array(
						z.looseObject({ item: text.nullish(), reason: text.nullish() }),
					)
					.nullish(),
			}),
			z.array(open),
		]),
	}),
	'campaigns.getAnalytics': z.looseObject({
		total_contacted: count.nullish(),
		emails_sent: count.nullish(),
		first_emails: count.nullish(),
		first_emails_rate: text.nullish(),
		follow_ups: count.nullish(),
		follow_ups_rate: text.nullish(),
		delivered: count.nullish(),
		delivered_rate: text.nullish(),
		bounced: count.nullish(),
		bounced_rate: text.nullish(),
		contacted_by_email: count.nullish(),
		email_opens: count.nullish(),
		email_opens_rate: text.nullish(),
		link_clicks: count.nullish(),
		link_clicks_rate: text.nullish(),
		email_replies: count.nullish(),
		email_replies_rate: text.nullish(),
		unsubscribed: count.nullish(),
		unsubscribed_rate: text.nullish(),
		auto_replied: count.nullish(),
		auto_replied_rate: text.nullish(),
		contacted_by_linkedin: count.nullish(),
		linkedin_total_replies: count.nullish(),
		linkedin_total_replies_rate: text.nullish(),
		connection_request_replies: count.nullish(),
		connection_request_replies_rate: text.nullish(),
		message_replies: count.nullish(),
		message_replies_rate: text.nullish(),
		in_mail_replies: count.nullish(),
		in_mail_replies_rate: text.nullish(),
		connection_requests: count.nullish(),
		accepted_requests: count.nullish(),
		accepted_requests_rate: text.nullish(),
		failed_connection_requests: count.nullish(),
		messages_sent: count.nullish(),
		linkedin_views: count.nullish(),
		linkedin_likes: count.nullish(),
		linkedin_follows: count.nullish(),
		in_mail_sent: count.nullish(),
		interested: count.nullish(),
		interested_rate: text.nullish(),
		maybe: count.nullish(),
		maybe_rate: text.nullish(),
		not_interested: count.nullish(),
		not_interested_rate: text.nullish(),
	}),
	'campaigns.getProgress': z.looseObject({
		status: text.nullish(),
		unfinished: count.nullish(),
		progress: text.nullish(),
	}),
	'recipients.listActivity': z.looseObject({
		data: z.array(
			z.looseObject({
				event_time: text.nullish(),
				event_type: text.nullish(),
				sender_email: text.nullish(),
				email_subject: text.nullish(),
				recipient_email: text.nullish(),
				recipient_name: text.nullish(),
				phone: text.nullish(),
				industry: text.nullish(),
				country: text.nullish(),
				location: text.nullish(),
				company: text.nullish(),
				job_position: text.nullish(),
				hq_phone: text.nullish(),
				website: text.nullish(),
			}),
		),
		pagination: z
			.union([
				z.looseObject({
					total: count.nullish(),
					offset: count.nullish(),
					limit: count.nullish(),
					has_more: flag.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'campaigns.listSent': z.array(
		z.looseObject({
			sentDate: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
			userName: text.nullish(),
			userEmail: text.nullish(),
			campaign: text.nullish(),
			hash: text.nullish(),
			id: text.nullish(),
		}),
	),
	'campaigns.listOpens': z.array(
		z.looseObject({
			visitedAt: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
			campaignId: text.nullish(),
			campaign: text.nullish(),
			prospectId: text.nullish(),
			prospectFirstName: text.nullish(),
			prospectLastName: text.nullish(),
			prospectName: text.nullish(),
			sourcePage: text.nullish(),
			source: text.nullish(),
			locality: text.nullish(),
			industry: text.nullish(),
			country: text.nullish(),
			prospectEmail: text.nullish(),
			hash: text.nullish(),
			emailSubject: text.nullish(),
			emailBody: text.nullish(),
			skills: open.nullish(),
			links: open.nullish(),
			customFields: z.union([map, z.array(open)]).nullish(),
			id: text.nullish(),
		}),
	),
	'campaigns.listClicks': z.array(
		z.looseObject({
			visitedAt: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
			campaignId: text.nullish(),
			campaign: text.nullish(),
			prospectId: text.nullish(),
			prospectFirstName: text.nullish(),
			prospectLastName: text.nullish(),
			prospectName: text.nullish(),
			sourcePage: text.nullish(),
			source: text.nullish(),
			locality: text.nullish(),
			industry: text.nullish(),
			country: text.nullish(),
			prospectEmail: text.nullish(),
			hash: text.nullish(),
			emailSubject: text.nullish(),
			emailBody: text.nullish(),
			skills: open.nullish(),
			links: open.nullish(),
			customFields: z.union([map, z.array(open)]).nullish(),
			id: text.nullish(),
		}),
	),
	'campaigns.listEmailReplies': z.array(
		z.looseObject({
			visitedAt: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
			campaignId: text.nullish(),
			campaign: text.nullish(),
			prospectId: text.nullish(),
			prospectFirstName: text.nullish(),
			prospectLastName: text.nullish(),
			prospectName: text.nullish(),
			sourcePage: text.nullish(),
			source: text.nullish(),
			locality: text.nullish(),
			industry: text.nullish(),
			country: text.nullish(),
			prospectEmail: text.nullish(),
			hash: text.nullish(),
			emailSubject: text.nullish(),
			emailBody: text.nullish(),
			skills: open.nullish(),
			links: open.nullish(),
			customFields: z.union([map, z.array(open)]).nullish(),
			id: text.nullish(),
		}),
	),
	'campaigns.listReplies': z.looseObject({
		data: z.array(
			z.looseObject({
				campaignId: text.nullish(),
				campaign: text.nullish(),
				prospectId: text.nullish(),
				prospectName: text.nullish(),
				prospectEmail: text.nullish(),
				linkedInProfile: text.nullish(),
				replyType: text.nullish(),
				receivedAt: text.nullish(),
				replies: z
					.array(
						z.looseObject({
							subject: text.nullish(),
							message: text.nullish(),
							receivedAt: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'prospects.add': z.looseObject({
		success: flag,
		id: text.nullish(),
		added: flag.nullish(),
		updated: flag.nullish(),
	}),
	'prospects.get': z.looseObject({
		success: flag.nullish(),
		data: z
			.union([
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					industry: text.nullish(),
					country: text.nullish(),
					locality: text.nullish(),
					social: z
						.array(
							z.looseObject({ link: text.nullish(), type: text.nullish() }),
						)
						.nullish(),
					emails: z
						.array(
							z.looseObject({
								email: text.nullish(),
								probability: count.nullish(),
								smtpStatus: count.nullish(),
								isVerified: count.nullish(),
								jobStatus: text.nullish(),
								domainType: text.nullish(),
								isValidFormat: count.nullish(),
								isDisposable: count.nullish(),
								isWebmail: count.nullish(),
								isGibberish: count.nullish(),
							}),
						)
						.nullish(),
					lastUpdateDate: z
						.union([
							z.looseObject({
								date: text.nullish(),
								timezone_type: count.nullish(),
								timezone: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					currentJob: z
						.array(
							z.looseObject({
								companyName: text.nullish(),
								position: text.nullish(),
								socialLink: text.nullish(),
								site: text.nullish(),
								locality: text.nullish(),
								state: text.nullish(),
								city: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								postal: text.nullish(),
								founded: text.nullish(),
								startDate: text.nullish(),
								endDate: text.nullish(),
								size: text.nullish(),
								industry: text.nullish(),
								companyType: text.nullish(),
								country: text.nullish(),
							}),
						)
						.nullish(),
					previousJob: z
						.array(
							z.looseObject({
								companyName: text.nullish(),
								position: text.nullish(),
								socialLink: text.nullish(),
								site: text.nullish(),
								locality: text.nullish(),
								state: text.nullish(),
								city: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								postal: text.nullish(),
								founded: text.nullish(),
								startDate: text.nullish(),
								endDate: text.nullish(),
								size: text.nullish(),
								industry: text.nullish(),
								companyType: text.nullish(),
								country: text.nullish(),
							}),
						)
						.nullish(),
					lists: open.nullish(),
					campaigns: open.nullish(),
					customFields: z.union([map, z.array(open)]).nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'prospects.findByEmail': z.looseObject({
		success: flag.nullish(),
		data: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					industry: text.nullish(),
					country: text.nullish(),
					locality: text.nullish(),
					social: z
						.array(
							z.looseObject({ link: text.nullish(), type: text.nullish() }),
						)
						.nullish(),
					emails: z
						.array(
							z.looseObject({
								email: text.nullish(),
								probability: count.nullish(),
								smtpStatus: count.nullish(),
								isVerified: count.nullish(),
								jobStatus: text.nullish(),
								domainType: text.nullish(),
								isValidFormat: count.nullish(),
								isDisposable: count.nullish(),
								isWebmail: count.nullish(),
								isGibberish: count.nullish(),
							}),
						)
						.nullish(),
					lastUpdateDate: z
						.union([
							z.looseObject({
								date: text.nullish(),
								timezone_type: count.nullish(),
								timezone: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					currentJob: z
						.array(
							z.looseObject({
								companyName: text.nullish(),
								position: text.nullish(),
								socialLink: text.nullish(),
								site: text.nullish(),
								locality: text.nullish(),
								state: text.nullish(),
								city: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								postal: text.nullish(),
								founded: text.nullish(),
								startDate: text.nullish(),
								endDate: text.nullish(),
								size: text.nullish(),
								industry: text.nullish(),
								companyType: text.nullish(),
								country: text.nullish(),
							}),
						)
						.nullish(),
					previousJob: z
						.array(
							z.looseObject({
								companyName: text.nullish(),
								position: text.nullish(),
								socialLink: text.nullish(),
								site: text.nullish(),
								locality: text.nullish(),
								state: text.nullish(),
								city: text.nullish(),
								street: text.nullish(),
								street2: text.nullish(),
								postal: text.nullish(),
								founded: text.nullish(),
								startDate: text.nullish(),
								endDate: text.nullish(),
								size: text.nullish(),
								industry: text.nullish(),
								companyType: text.nullish(),
								country: text.nullish(),
							}),
						)
						.nullish(),
					lists: open.nullish(),
					campaigns: open.nullish(),
					customFields: z.union([map, z.array(open)]).nullish(),
				}),
			)
			.nullish(),
	}),
	'prospects.addTags': z.looseObject({
		data: z.union([
			z.looseObject({ id: text.nullish(), tags: z.array(text).nullish() }),
			z.array(open),
		]),
		success: flag.nullish(),
	}),
	'prospects.removeTags': z.looseObject({
		data: z.union([
			z.looseObject({ id: text.nullish(), tags: z.array(text).nullish() }),
			z.array(open),
		]),
		success: flag.nullish(),
	}),
	'prospects.listCustomFields': z.array(
		z.looseObject({
			key: text.nullish(),
			label: text.nullish(),
			required: flag.nullish(),
			type: text.nullish(),
		}),
	),
	'lists.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			contacts: count.nullish(),
			isDeleted: flag.nullish(),
			creationDate: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
			deletionDate: z
				.union([
					z.looseObject({
						date: text.nullish(),
						timezone_type: count.nullish(),
						timezone: text.nullish(),
					}),
					z.array(open),
				])
				.nullish(),
		}),
	),
	'lists.listProspects': z.looseObject({
		success: flag.nullish(),
		list: z
			.union([
				z.looseObject({
					name: text.nullish(),
					contacts: count.nullish(),
					creationDate: z
						.union([
							z.looseObject({
								date: text.nullish(),
								timezone_type: count.nullish(),
								timezone: text.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
					emailsCount: open.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		prospects: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				emails: z
					.array(
						z.looseObject({
							email: text.nullish(),
							probability: count.nullish(),
							isVerified: count.nullish(),
							jobStatus: text.nullish(),
							domainType: text.nullish(),
							isValidFormat: count.nullish(),
							isDisposable: count.nullish(),
							isWebmail: count.nullish(),
							isGibberish: count.nullish(),
							smtpStatus: count.nullish(),
						}),
					)
					.nullish(),
				customFields: z.union([map, z.array(open)]).nullish(),
			}),
		),
	}),
	'lists.create': z.array(
		z.looseObject({
			success: flag.nullish(),
			data: z
				.union([z.looseObject({ id: text.nullish() }), z.array(open)])
				.nullish(),
		}),
	),
	'pipelines.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				deals_count: count.nullish(),
				deals_value: count.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'pipelines.listStages': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				pipeline_id: text.nullish(),
				name: text.nullish(),
				order: count.nullish(),
				deals_count: count.nullish(),
				deals_value: count.nullish(),
			}),
		),
	}),
	'account.getBalance': z.looseObject({
		success: flag.nullish(),
		data: z
			.union([
				z.looseObject({
					balance: text.nullish(),
					teamwork: flag.nullish(),
					unique_recipients_used: count.nullish(),
					limit_resets_in: count.nullish(),
					expires_in: count.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				data: z
					.union([
						z.looseObject({
							id: text.nullish(),
							end_point: text.nullish(),
							event_object: text.nullish(),
							event_action: text.nullish(),
							status: text.nullish(),
							created_at: count.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					webhooks_count: count.nullish(),
					user_id: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'webhooks.create': z.looseObject({
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				end_point: text.nullish(),
				event_object: text.nullish(),
				event_action: text.nullish(),
				created_at: count.nullish(),
				status: text.nullish(),
			}),
			z.array(open),
		]),
		meta: z
			.union([z.looseObject({ user_id: text.nullish() }), z.array(open)])
			.nullish(),
	}),
	'webhooks.setStatus': z.looseObject({
		data: z.union([
			z.looseObject({
				id: text.nullish(),
				end_point: text.nullish(),
				event_object: text.nullish(),
				event_action: text.nullish(),
				created_at: count.nullish(),
				status: text.nullish(),
			}),
			z.array(open),
		]),
		meta: z
			.union([z.looseObject({ user_id: text.nullish() }), z.array(open)])
			.nullish(),
	}),
	'webhooks.delete': z.looseObject({
		data: z.union([z.looseObject({ success: flag.nullish() }), z.array(open)]),
	}),
};
