import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);

export const learnworldsEndpointInputSchemas = {
	'courses.list': z.strictObject({
		categories: z.string().optional(),
		page: z.number().int().optional(),
		access: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'courses.create': z.strictObject({
		body: z.strictObject({
			titleId: identifier,
			title: z.string(),
			description: z.string().nullable().optional(),
			price: z.number().optional(),
			dripFeed: z.enum(['days', 'date', 'none']).optional(),
			access: z.enum(['paid', 'free', 'coming_soon', 'private', 'draft']),
			categories: z.array(z.string()).optional(),
			label: z.string().optional(),
			taxSettings: z
				.strictObject({
					taxExemptionMode: z.enum(['school_default', 'exempt']).nullable(),
					taxExemptionRegulationReference: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'courses.get': z.strictObject({ id: segment }),
	'courses.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string().optional(),
			description: z.string().nullable().optional(),
			price: z.number().optional(),
			dripFeed: z.enum(['days', 'date', 'none']).optional(),
			access: z
				.enum([
					'paid',
					'free',
					'coming_soon',
					'enrollment_closed',
					'private',
					'draft',
				])
				.optional(),
			categories: z.array(z.string()).optional(),
			label: z.string().optional(),
			language: z.string().nullable().optional(),
			languageIcon: z.string().nullable().optional(),
			taxSettings: z
				.strictObject({
					taxExemptionMode: z.enum(['school_default', 'exempt']).nullable(),
					taxExemptionRegulationReference: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'courses.updateDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
				language: z.string().nullish(),
				languageIcon: z.string().nullish(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'courses.getAnalytics': z.strictObject({ id: segment }),
	'courses.getUnitAnalytics': z.strictObject({ id: segment, uid: segment }),
	'bundles.list': z.strictObject({ page: z.number().int().optional() }),
	'bundles.get': z.strictObject({ id: segment }),
	'subscriptionPlans.list': z.strictObject({
		page: z.number().int().optional(),
	}),
	'subscriptionPlans.get': z.strictObject({ id: segment }),
	'subscriptions.list': z.strictObject({
		user_id: identifier.optional(),
		status: z.enum(['active', 'inactive', 'trial']).optional(),
		page: z.number().int().optional(),
	}),
	'installments.listActive': z.strictObject({
		product_id: identifier.optional(),
		user_id: identifier.optional(),
		product_type: z.enum(['course', 'bundle']).optional(),
		page: z.number().int().optional(),
	}),
	'school.listEvents': z.strictObject({
		event_type: z
			.enum(['dripFeed', 'fileAssignment', 'liveSession'])
			.optional(),
	}),
	'users.list': z.strictObject({
		registration_after: z.union([z.string(), z.number()]).optional(),
		status: z
			.enum(['paying', 'non_paying', 'suspended', 'never_logged_in'])
			.optional(),
		role: z
			.enum(['user', 'admin', 'instructor', 'reporter', 'license_reporter'])
			.optional(),
		tags: z.string().optional(),
		page: z.number().int().optional(),
		customFields: z.record(z.string().regex(/^cf_.+$/), z.string()).optional(),
		registration_before: z.union([z.string(), z.number()]).optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'users.create': z.strictObject({
		body: z.strictObject({
			email: z.string(),
			username: z.string(),
			password: z.string().optional(),
			subscribed_for_marketing_emails: z.boolean().nullable().optional(),
			send_registration_email: z.boolean().nullable().optional(),
			is_admin: z.boolean().optional(),
			signup_validation_rules: z.boolean().optional(),
			fields: z
				.looseObject({
					bio: z.string().nullable().optional(),
					location: z.string().nullable().optional(),
					url: z.string().nullable().optional(),
					fb: z.string().nullable().optional(),
					twitter: z.string().nullable().optional(),
					instagram: z.string().nullable().optional(),
					linkedin: z.string().nullable().optional(),
					skype: z.string().nullable().optional(),
					behance: z.string().nullable().optional(),
					dribbble: z.string().nullable().optional(),
					github: z.string().nullable().optional(),
					phone: z.string().nullable().optional(),
					address: z.string().nullable().optional(),
					country: z.string().nullable().optional(),
					birthday: z.string().nullable().optional(),
					company: z.string().nullable().optional(),
					company_size: z.string().nullable().optional(),
					university: z.string().nullable().optional(),
					graduation_year: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
			tags: z.array(z.string()).optional(),
			utms: z
				.strictObject({
					fc_utm_source: z.string().nullable().optional(),
					fc_utm_medium: z.string().nullable().optional(),
					fc_utm_campaign: z.string().nullable().optional(),
					fc_utm_term: z.string().nullable().optional(),
					fc_utm_content: z.string().nullable().optional(),
					fc_landing: z.string().nullable().optional(),
					fc_referrer: z.string().nullable().optional(),
					fc_country: z.string().nullable().optional(),
					lc_utm_source: z.string().nullable().optional(),
					lc_utm_medium: z.string().nullable().optional(),
					lc_utm_campaign: z.string().nullable().optional(),
					lc_utm_term: z.string().nullable().optional(),
					lc_utm_content: z.string().nullable().optional(),
					lc_landing: z.string().nullable().optional(),
					lc_referrer: z.string().nullable().optional(),
					lc_country: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'users.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			email: z.string().optional(),
			username: z.string().optional(),
			subscribed_for_marketing_emails: z.boolean().nullable().optional(),
			is_admin: z.boolean().optional(),
			signup_validation_rules: z.boolean().optional(),
			fields: z
				.looseObject({
					bio: z.string().nullable().optional(),
					location: z.string().nullable().optional(),
					url: z.string().nullable().optional(),
					fb: z.string().nullable().optional(),
					twitter: z.string().nullable().optional(),
					instagram: z.string().nullable().optional(),
					linkedin: z.string().nullable().optional(),
					skype: z.string().nullable().optional(),
					behance: z.string().nullable().optional(),
					dribbble: z.string().nullable().optional(),
					github: z.string().nullable().optional(),
					phone: z.string().nullable().optional(),
					address: z.string().nullable().optional(),
					country: z.string().nullable().optional(),
					birthday: z.string().nullable().optional(),
					company: z.string().nullable().optional(),
					company_size: z.string().nullable().optional(),
					university: z.string().nullable().optional(),
					graduation_year: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
			tags: z.array(z.string()).optional(),
			utms: z
				.strictObject({
					fc_utm_source: z.string().nullable().optional(),
					fc_utm_medium: z.string().nullable().optional(),
					fc_utm_campaign: z.string().nullable().optional(),
					fc_utm_term: z.string().nullable().optional(),
					fc_utm_content: z.string().nullable().optional(),
					fc_landing: z.string().nullable().optional(),
					fc_referrer: z.string().nullable().optional(),
					fc_country: z.string().nullable().optional(),
					lc_utm_source: z.string().nullable().optional(),
					lc_utm_medium: z.string().nullable().optional(),
					lc_utm_campaign: z.string().nullable().optional(),
					lc_utm_term: z.string().nullable().optional(),
					lc_utm_content: z.string().nullable().optional(),
					lc_landing: z.string().nullable().optional(),
					lc_referrer: z.string().nullable().optional(),
					lc_country: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'users.updateDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				username: z.string().nullish(),
				fields: z
					.looseObject({
						bio: z.string().optional(),
						location: z.string().optional(),
						url: z.string().optional(),
						fb: z.string().optional(),
						twitter: z.string().optional(),
						instagram: z.string().optional(),
						linkedin: z.string().optional(),
						skype: z.string().optional(),
						behance: z.string().optional(),
						dribbble: z.string().optional(),
						github: z.string().optional(),
						phone: z.string().optional(),
						address: z.string().optional(),
						country: z.string().optional(),
						birthday: z.string().optional(),
						company: z.string().optional(),
						company_size: z.string().optional(),
						university: z.string().optional(),
						graduation_year: z.string().optional(),
					})
					.nullish(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'users.get': z.strictObject({
		id: segment,
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'users.listCourses': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'courses.listUsers': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'courses.createSection': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string(),
			description: z.string().nullable().optional(),
			access: z.enum(['draft', 'soon', 'free', 'paid']),
			drip: z
				.strictObject({
					days: z.number().int().nullable().optional(),
					date: z.number().int().nullable().optional(),
					notify: z.boolean().nullable().optional(),
					subject: z.string().nullable().optional(),
					body: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'payments.list': z.strictObject({
		product_type: z.enum(['course', 'bundle', 'subscription']).optional(),
		user_id: identifier.optional(),
		affiliate_id: identifier.optional(),
		product_id: identifier.optional(),
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		created_before: z.number().optional(),
		created_after: z.number().optional(),
	}),
	'payments.get': z.strictObject({ id: segment }),
	'courses.getContents': z.strictObject({ id: segment }),
	'leads.list': z.strictObject({ page: z.number().int().optional() }),
	'users.listProducts': z.strictObject({ id: segment }),
	'users.updateTags': z.strictObject({
		id: segment,
		body: z.strictObject({
			tags: z.array(z.string()),
			action: z.enum(['attach', 'detach']),
		}),
	}),
	'promotions.listCoupons': z.strictObject({ pid: segment }),
	'promotions.createCoupon': z.strictObject({
		pid: segment,
		body: z.strictObject({
			code: z.string(),
			quantity: z.number().int().optional(),
			expires: z.string().optional(),
		}),
	}),
	'promotions.getCouponUsage': z.strictObject({
		pid: segment,
		cid: segment,
		page: z.number().int().optional(),
	}),
	'users.enroll': z.strictObject({
		id: segment,
		body: z.strictObject({
			productId: identifier,
			productType: z.enum(['course', 'bundle', 'subscription']),
			justification: z.string().nullable().optional(),
			price: z.number(),
			duration_type: z.enum(['months', 'weeks', 'days']).optional(),
			duration: z.number().int().min(1).optional(),
			send_enrollment_email: z.boolean().nullable().optional(),
			expiration_type: z
				.enum(['product_default', 'never', 'on_date'])
				.optional(),
			expires_at: z.number().int().optional(),
		}),
	}),
	'users.unenroll': z.strictObject({
		id: segment,
		body: z.strictObject({
			productId: identifier,
			productType: z.enum(['course', 'bundle', 'subscription']),
		}),
	}),
	'users.changeExpiry': z.strictObject({
		id: segment,
		body: z.strictObject({
			productId: identifier,
			productType: z.enum(['course', 'bundle', 'subscription']),
			expiration_type: z.enum(['never', 'on_date']),
			expires_at: z.number().int().optional(),
		}),
	}),
	'affiliates.list': z.strictObject({ page: z.number().int().optional() }),
	'affiliates.listLeads': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'certificates.reissue': z.strictObject({
		id: segment,
		body: z.strictObject({
			issued: z.number().optional(),
			expires_on: z.number().int().optional(),
			form: z
				.looseObject({
					firstname: z.string().nullable(),
					lastname: z.string().nullable(),
					ptin: z.string().nullable(),
				})
				.optional(),
		}),
	}),
	'certificates.remove': z.strictObject({ id: segment }),
	'certificates.revoke': z.strictObject({ id: segment }),
	'promotions.list': z.strictObject({ page: z.number().int().optional() }),
	'promotions.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			type: z.enum(['percentage', 'fixed', 'flat']).optional(),
			value: z.number().optional(),
			applies_to_all: z
				.array(z.enum(['bundles', 'courses', 'courses_bundles', 'none']))
				.optional(),
			products: z
				.array(
					z.strictObject({
						type: z.enum(['course', 'bundle']).nullable().optional(),
						id: identifier.nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'affiliates.listCustomers': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'affiliates.listPayments': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'payments.getInvoiceLink': z.strictObject({ id: segment }),
	'payments.markPaid': z.strictObject({
		transactionId: segment,
		body: z
			.strictObject({ externalReference: z.string().nullable().optional() })
			.optional(),
	}),
	'users.getCourseProgress': z.strictObject({ id: segment, cid: segment }),
	'users.listSegments': z.strictObject({}),
	'users.suspend': z.strictObject({ id: segment }),
	'users.unsuspend': z.strictObject({ id: segment }),
	'memory.get': z.strictObject({ id: segment }),
	'memory.remove': z.strictObject({ id: segment }),
	'memory.updateSection': z.strictObject({
		id: segment,
		section: segment,
		body: z.strictObject({ text: z.string() }),
	}),
	'memory.setStatus': z.strictObject({
		id: segment,
		body: z.strictObject({
			enabled: z.boolean(),
			deleteMemory: z.boolean().optional(),
		}),
	}),
	'certificates.list': z.strictObject({
		course_id: identifier.optional(),
		user_id: identifier.optional(),
		status: z.enum(['active', 'expired', 'revoked']).optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
		page: z.number().int().optional(),
	}),
	'promotions.get': z.strictObject({ id: segment }),
	'users.listBySegment': z.strictObject({
		segment_id: identifier,
		page: z.number().int().optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'users.listByProduct': z.strictObject({
		product_id: identifier,
		product_type: z.enum(['course', 'bundle', 'subscription']),
		page: z.number().int().optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'affiliates.listUpcomingPayouts': z.strictObject({ id: segment }),
	'affiliates.listDuePayouts': z.strictObject({ id: segment }),
	'affiliates.listCompletedPayouts': z.strictObject({ id: segment }),
	'promotions.createCoupons': z.strictObject({
		id: segment,
		body: z.strictObject({
			prefix: z.string(),
			quantity: z.number(),
			expires: z.string().nullable().optional(),
		}),
	}),
	'events.list': z.strictObject({
		user_id: identifier.optional(),
		activity: z
			.enum([
				'register',
				'login',
				'logout',
				'purchase',
				'manual_enrollment',
				'drip_feed_section_unlocked',
				'subscription_signup',
				'subscription_trial',
				'subscription_trial_expired',
				'subscription_changed',
				'subscription_renewal',
				'subscription_cancelled',
				'subscription_scheduled_cancellation',
				'subscription_reactivated',
				'failed_purchase',
				'new_affiliate',
				'new_affiliate_manual',
				'affiliate_deactivated',
				'affiliate_payout',
				'follow',
				'post',
				'post_comment',
				'post_like',
				'award_certificate',
				'visit_course',
				'complete_course',
				'installment_paid',
				'payment_plan_completed',
				'payment_plan_canceled',
				'payment_failed',
				'sca_related_events',
				'session_scheduled',
				'session_attended',
				'session_manually_attended',
				'group_session_scheduled',
				'group_session_attended',
				'group_session_manually_attended',
			])
			.optional(),
		created_after: z.number().optional(),
		created_before: z.number().optional(),
		page: z.number().int().optional(),
		sort: z.enum(['asc', 'desc']).optional(),
	}),
	'affiliates.create': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				commission_percentage: z.number().min(0).max(100).optional(),
				paymentMethod: z
					.enum(['paypal', 'other', 'bank_transfer', 'none'])
					.optional(),
				paymentNotes: z.string().nullable().optional(),
			})
			.optional(),
	}),
	'users.getProgress': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
	}),
	'courses.listGrades': z.strictObject({
		id: segment,
		users: z.string().optional(),
		learningUnits: z.string().optional(),
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		sort: z.enum(['created', 'submittedTimestamp']).optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'assessments.listResponses': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		users: z.string().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'forms.listResponses': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		users: z.string().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
		include_suspended: z.enum(['true', 'false']).optional(),
	}),
	'users.completeCourse': z.strictObject({
		id: segment,
		cid: segment,
		body: z.strictObject({
			send_course_complete_email: z.boolean(),
			units: z.array(z.string()),
		}),
	}),
	'users.resetProgress': z.strictObject({
		id: segment,
		cid: segment,
		body: z.strictObject({
			units: z.array(z.string()),
			delete_certificates: z.boolean().optional(),
		}),
	}),
	'jobs.get': z.strictObject({ id: segment }),
	'bulk.addUsers': z.strictObject({
		body: z.strictObject({
			users: z
				.array(
					z.strictObject({
						email: z.string().nullable(),
						username: z.string().nullable().optional(),
						first_name: z.string().nullable().optional(),
						last_name: z.string().nullable().optional(),
						tags: z.array(z.string()).nullable().optional(),
						fields: z.record(z.string(), z.json()).nullable().optional(),
					}),
				)
				.min(1)
				.max(1000),
			send_registration_email: z.boolean().optional(),
			subscribed_for_marketing_emails: z.boolean().optional(),
		}),
	}),
	'bulk.enroll': z.strictObject({
		body: z.strictObject({
			users: z
				.array(
					z.union([
						z.string(),
						z.strictObject({
							user: z.string().nullable(),
							expires_at: z.number().int().nullable(),
						}),
					]),
				)
				.min(1)
				.max(1000),
			products: z
				.array(
					z.strictObject({
						productId: identifier.nullable(),
						productType: z
							.enum(['course', 'bundle', 'subscription'])
							.nullable(),
						price: z.number().min(0).nullable(),
						expiration_type: z
							.enum(['product_default', 'never', 'on_date'])
							.nullable()
							.optional(),
						expires_at: z.number().int().nullable().optional(),
					}),
				)
				.min(1)
				.max(10),
			justification: z.string().optional(),
			send_enrollment_email: z.boolean().nullable().optional(),
		}),
	}),
	'bulk.unenroll': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			products: z
				.array(
					z.strictObject({
						productId: identifier.nullable(),
						productType: z
							.enum(['course', 'bundle', 'subscription'])
							.nullable(),
					}),
				)
				.min(1)
				.max(10),
		}),
	}),
	'bulk.completeProgress': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			courses: z
				.array(
					z.strictObject({
						course_id: identifier.nullable(),
						units: z.array(z.string()).max(100).nullable().optional(),
					}),
				)
				.min(1)
				.max(10),
			send_course_complete_email: z.boolean(),
		}),
	}),
	'bulk.resetProgress': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			courses: z
				.array(
					z.strictObject({
						course_id: identifier.nullable(),
						units: z.array(z.string()).max(100).nullable().optional(),
					}),
				)
				.min(1)
				.max(10),
			delete_certificates: z.boolean().optional(),
		}),
	}),
	'bulk.addTags': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			tags: z.array(z.string()).min(1).max(100),
		}),
	}),
	'bulk.removeTags': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			tags: z.array(z.string()).min(1).max(100),
		}),
	}),
	'bulk.editExpiration': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			products: z
				.array(
					z.strictObject({
						productId: identifier.nullable(),
						productType: z
							.enum(['course', 'bundle', 'subscription'])
							.nullable(),
						expiration_type: z.enum(['never', 'on_date', 'shift']).nullable(),
						expires_at: z.number().int().nullable().optional(),
						shift: z
							.strictObject({
								duration: z.number().int().min(1).nullable(),
								duration_type: z
									.enum(['days', 'weeks', 'months', 'years'])
									.nullable(),
								direction: z.enum(['add', 'subtract']).nullable(),
							})
							.nullable()
							.optional(),
					}),
				)
				.min(1)
				.max(10),
		}),
	}),
	'bulk.addToGroup': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			user_group_id: identifier,
		}),
	}),
	'bulk.removeFromGroup': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			user_group_id: identifier,
		}),
	}),
	'bulk.addToSeatOffering': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			seat_offering_id: identifier,
			add_to_active_seat: z.boolean().optional(),
		}),
	}),
	'bulk.removeFromSeatOffering': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			seat_offering_id: identifier,
			remove_from_seat_offering: z.boolean(),
		}),
	}),
	'bulk.occupySeat': z.strictObject({
		body: z.strictObject({
			users: z.array(z.string()).min(1).max(1000),
			seat_offering_id: identifier,
		}),
	}),
	'seats.list': z.strictObject({ page: z.number().int().optional() }),
	'seats.create': z.strictObject({
		body: z.strictObject({
			products: z.strictObject({
				courses: z.array(z.string()).nullable().optional(),
				learning_programs: z.array(z.string()).nullable().optional(),
			}),
			title: z.string(),
			description: z.string().nullable().optional(),
			number_of_seats: z.number().int(),
			max_number_of_users: z.number().int().nullable().optional(),
			seat_managers: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
			access: z.enum(['active', 'inactive']).optional(),
		}),
	}),
	'seats.get': z.strictObject({ id: segment }),
	'seats.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string(),
			description: z.string().nullable().optional(),
			products: z
				.strictObject({
					courses: z.array(z.string()).nullable().optional(),
					learning_programs: z.array(z.string()).nullable().optional(),
				})
				.optional(),
			number_of_seats: z.number().int(),
			max_number_of_users: z.number().int().nullable().optional(),
			seat_managers: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
			access: z.enum(['active', 'inactive']).optional(),
		}),
	}),
	'seats.remove': z.strictObject({ id: segment }),
	'seats.listUsers': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'seats.addUser': z.strictObject({
		id: segment,
		uid: segment,
		body: z
			.strictObject({ add_to_active_seat: z.boolean().optional() })
			.optional(),
	}),
	'seats.removeUser': z.strictObject({
		id: segment,
		uid: segment,
		body: z
			.strictObject({ remove_from_seat_offering: z.boolean().optional() })
			.optional(),
	}),
	'users.listSeats': z.strictObject({ id: segment }),
	'groups.list': z.strictObject({ page: z.number().int().optional() }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			description: z.string().nullable().optional(),
			products: z.strictObject({
				courses: z.array(z.string()).nullable().optional(),
				learning_programs: z.array(z.string()).nullable().optional(),
			}),
			enroll_users_on_courses: z.boolean().optional(),
			max_number_of_users: z.number().int().nullable().optional(),
			group_managers: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'groups.get': z.strictObject({ id: segment }),
	'groups.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string(),
			description: z.string().nullable().optional(),
			products: z.strictObject({
				courses: z.array(z.string()).nullable().optional(),
				learning_programs: z.array(z.string()).nullable().optional(),
			}),
			enroll_users_on_courses: z.boolean().optional(),
			max_number_of_users: z.number().int().nullable().optional(),
			group_managers: z.array(z.string()).optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'groups.remove': z.strictObject({ id: segment }),
	'groups.listUsers': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'groups.addUser': z.strictObject({ id: segment, uid: segment }),
	'groups.removeUser': z.strictObject({ id: segment, uid: segment }),
	'users.listGroups': z.strictObject({ id: segment }),
	'roles.list': z.strictObject({
		role_id: identifier.optional(),
		access_level: z
			.enum([
				'admin',
				'instructor',
				'reporter',
				'seat_manager',
				'user',
				'license_reporter',
			])
			.optional(),
	}),
	'users.getRole': z.strictObject({ id: segment }),
	'users.updateRole': z.strictObject({
		id: segment,
		body: z.strictObject({
			role_id: identifier,
			assigned_courses: z
				.array(
					z.strictObject({
						course_id: identifier.nullable().optional(),
						revenue_share_percentage: z.number().nullable().optional(),
					}),
				)
				.optional(),
			assigned_seat_offering_ids: z.array(identifier).optional(),
			assigned_user_group_ids: z.array(identifier).optional(),
			assigned_segment_id: identifier.optional(),
		}),
	}),
	'community.listCollections': z.strictObject({}),
	'spaces.list': z.strictObject({
		access: z.enum(['public', 'private', 'standalone']).optional(),
		collectionId: identifier.optional(),
		usages: z.union([z.string(), z.array(z.string())]).optional(),
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
	}),
	'spaces.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			description: z.string().nullable().optional(),
			access: z.enum(['public', 'private', 'standalone']),
			collectionId: identifier.optional(),
			hidden_from_community: z.boolean().optional(),
			is_invitation_required: z.boolean().optional(),
			is_members_allowed_to_view_members: z.boolean().optional(),
			is_members_allowed_to_post: z.boolean().optional(),
			is_members_allowed_to_poll: z.boolean().optional(),
			is_members_allowed_to_comment: z.boolean().optional(),
			is_members_allowed_to_upvote: z.boolean().optional(),
			is_members_allowed_to_like: z.boolean().optional(),
			is_members_allowed_to_share: z.boolean().optional(),
			is_members_allowed_to_sort_posts: z.boolean().optional(),
			is_members_allowed_to_upload_files: z.boolean().optional(),
			is_members_allowed_to_upload_images: z.boolean().optional(),
			is_members_allowed_to_upload_videos: z.boolean().optional(),
			is_members_allowed_to_mention_members: z.boolean().optional(),
			default_post_sorting: z
				.enum(['newest', 'oldest', 'newest_activity'])
				.optional(),
		}),
	}),
	'spaces.get': z.strictObject({ id: segment }),
	'spaces.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string().optional(),
			description: z.string().nullable().optional(),
			access: z.enum(['public', 'private']).optional(),
			collectionId: identifier.optional(),
			hidden_from_community: z.boolean().optional(),
			is_invitation_required: z.boolean().optional(),
			is_members_allowed_to_view_members: z.boolean().optional(),
			is_members_allowed_to_post: z.boolean().optional(),
			is_members_allowed_to_poll: z.boolean().optional(),
			is_members_allowed_to_comment: z.boolean().optional(),
			is_members_allowed_to_upvote: z.boolean().optional(),
			is_members_allowed_to_like: z.boolean().optional(),
			is_members_allowed_to_share: z.boolean().optional(),
			is_members_allowed_to_sort_posts: z.boolean().optional(),
			is_members_allowed_to_upload_files: z.boolean().optional(),
			is_members_allowed_to_upload_images: z.boolean().optional(),
			is_members_allowed_to_upload_videos: z.boolean().optional(),
			is_members_allowed_to_mention_members: z.boolean().optional(),
			default_post_sorting: z
				.enum(['newest', 'oldest', 'newest_activity'])
				.optional(),
		}),
	}),
	'spaces.updateDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'spaces.remove': z.strictObject({ id: segment }),
	'spaces.listUsers': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
	}),
	'spaces.inviteUsers': z.strictObject({
		id: segment,
		body: z.strictObject({ uids: z.array(z.string()).optional() }),
	}),
	'spaces.removeUser': z.strictObject({ id: segment, uid: segment }),
	'posts.list': z.strictObject({
		user_id: identifier.optional(),
		space_id: identifier.optional(),
		course_id: identifier.optional(),
		mentions: z.string().optional(),
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
	}),
	'posts.get': z.strictObject({ id: segment }),
	'assessments.review': z.strictObject({
		id: segment,
		body: z.strictObject({
			answers: z
				.array(
					z.strictObject({
						blockId: identifier.nullable().optional(),
						grade: z.number().int().min(0).max(100).nullable().optional(),
						feedback: z.string().nullable().optional(),
					}),
				)
				.optional(),
			generalFeedback: z.string().optional(),
		}),
	}),
	'users.sendPasswordReset': z.strictObject({ id: segment }),
	'users.resendActivation': z.strictObject({ id: segment }),
	'users.resendVerification': z.strictObject({ id: segment }),
	'notes.list': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
		items_per_page: z.number().int().min(1).max(200).optional(),
	}),
	'notes.create': z.strictObject({
		id: segment,
		body: z.strictObject({ comment: z.string() }),
	}),
	'notes.update': z.strictObject({
		id: segment,
		note_id: segment,
		body: z.strictObject({ comment: z.string() }),
	}),
	'notes.remove': z.strictObject({ id: segment, note_id: segment }),
};
export const learnworldsEndpointOutputSchemas = {
	'courses.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				expires: z.json().nullish(),
				expiresType: z.json().nullish(),
				afterPurchase: z.json().nullish(),
				categories: z.json().nullish(),
				description: z.json().nullish(),
				label: z.json().nullish(),
				author: z.json().nullish(),
				courseImage: z.json().nullish(),
				language: z.json().nullish(),
				languageIcon: z.json().nullish(),
				original_price: z.json().nullish(),
				discount_price: z.json().nullish(),
				final_price: z.json().nullish(),
				dripFeed: z.json().nullish(),
				identifiers: z.json().nullish(),
				taxSettings: z.json().nullish(),
				access: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'courses.create': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		expires: z.union([z.number(), z.string()]).nullish(),
		expiresType: z.string().nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		categories: z.array(z.string()).nullish(),
		description: z.string().nullish(),
		label: z.string().nullish(),
		author: z
			.looseObject({ name: z.string().nullish(), image: z.string().nullish() })
			.nullish(),
		courseImage: z.string().nullish(),
		language: z.string().nullish(),
		languageIcon: z.string().nullish(),
		original_price: z.union([z.number(), z.string()]).nullish(),
		discount_price: z.union([z.number(), z.string()]).nullish(),
		final_price: z.union([z.number(), z.string()]).nullish(),
		dripFeed: z.string().nullish(),
		identifiers: z
			.looseObject({
				google_store_id: identifier.nullish(),
				apple_store_id: identifier.nullish(),
				slug: z.string().nullish(),
			})
			.nullish(),
		taxSettings: z
			.looseObject({
				taxExemptionMode: z.string().nullish(),
				taxExemptionRegulationReference: z.string().nullish(),
			})
			.nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		expires: z.union([z.number(), z.string()]).nullish(),
		expiresType: z.string().nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		categories: z.array(z.string()).nullish(),
		description: z.string().nullish(),
		label: z.string().nullish(),
		author: z
			.looseObject({ name: z.string().nullish(), image: z.string().nullish() })
			.nullish(),
		courseImage: z.string().nullish(),
		language: z.string().nullish(),
		languageIcon: z.string().nullish(),
		original_price: z.union([z.number(), z.string()]).nullish(),
		discount_price: z.union([z.number(), z.string()]).nullish(),
		final_price: z.union([z.number(), z.string()]).nullish(),
		dripFeed: z.string().nullish(),
		identifiers: z
			.looseObject({
				google_store_id: identifier.nullish(),
				apple_store_id: identifier.nullish(),
				slug: z.string().nullish(),
			})
			.nullish(),
		taxSettings: z
			.looseObject({
				taxExemptionMode: z.string().nullish(),
				taxExemptionRegulationReference: z.string().nullish(),
			})
			.nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.update': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		expires: z.union([z.number(), z.string()]).nullish(),
		expiresType: z.string().nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		categories: z.array(z.string()).nullish(),
		description: z.string().nullish(),
		label: z.string().nullish(),
		author: z
			.looseObject({ name: z.string().nullish(), image: z.string().nullish() })
			.nullish(),
		courseImage: z.string().nullish(),
		language: z.string().nullish(),
		languageIcon: z.string().nullish(),
		original_price: z.union([z.number(), z.string()]).nullish(),
		discount_price: z.union([z.number(), z.string()]).nullish(),
		final_price: z.union([z.number(), z.string()]).nullish(),
		dripFeed: z.string().nullish(),
		identifiers: z
			.looseObject({
				google_store_id: identifier.nullish(),
				apple_store_id: identifier.nullish(),
				slug: z.string().nullish(),
			})
			.nullish(),
		taxSettings: z
			.looseObject({
				taxExemptionMode: z.string().nullish(),
				taxExemptionRegulationReference: z.string().nullish(),
			})
			.nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.updateDetails': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		expires: z.union([z.number(), z.string()]).nullish(),
		expiresType: z.string().nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		categories: z.array(z.string()).nullish(),
		description: z.string().nullish(),
		label: z.string().nullish(),
		author: z
			.looseObject({ name: z.string().nullish(), image: z.string().nullish() })
			.nullish(),
		courseImage: z.string().nullish(),
		language: z.string().nullish(),
		languageIcon: z.string().nullish(),
		original_price: z.union([z.number(), z.string()]).nullish(),
		discount_price: z.union([z.number(), z.string()]).nullish(),
		final_price: z.union([z.number(), z.string()]).nullish(),
		dripFeed: z.string().nullish(),
		identifiers: z
			.looseObject({
				google_store_id: identifier.nullish(),
				apple_store_id: identifier.nullish(),
				slug: z.string().nullish(),
			})
			.nullish(),
		taxSettings: z
			.looseObject({
				taxExemptionMode: z.string().nullish(),
				taxExemptionRegulationReference: z.string().nullish(),
			})
			.nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.getAnalytics': z.looseObject({
		students: z.union([z.number(), z.string()]).nullish(),
		videos: z.union([z.number(), z.string()]).nullish(),
		learning_units: z.union([z.number(), z.string()]).nullish(),
		video_time: z.union([z.number(), z.string()]).nullish(),
		video_viewing_time: z.union([z.number(), z.string()]).nullish(),
		avg_score_rate: z.union([z.number(), z.string()]).nullish(),
		success_rate: z.union([z.number(), z.string()]).nullish(),
		total_study_time: z.union([z.number(), z.string()]).nullish(),
		avg_time_to_finish: z.union([z.number(), z.string()]).nullish(),
		social_interactions: z.union([z.number(), z.string()]).nullish(),
		certificates_issued: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.getUnitAnalytics': z.looseObject({
		type: z.string().nullish(),
		name: z.string().nullish(),
		users_completed: z.union([z.number(), z.string()]).nullish(),
		viewers: z.union([z.number(), z.string()]).nullish(),
		avg_study_time: z.union([z.number(), z.string()]).nullish(),
		total_study_time: z.union([z.number(), z.string()]).nullish(),
		avg_score_rate: z.union([z.number(), z.string()]).nullish(),
	}),
	'bundles.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				products: z.json().nullish(),
				image: z.json().nullish(),
				description: z.json().nullish(),
				access: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				afterPurchase: z.json().nullish(),
				price: z.json().nullish(),
				paymentPlans: z.json().nullish(),
				taxSettings: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bundles.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		products: z.looseObject({ courses: z.array(z.json()).nullish() }).nullish(),
		image: z.string().nullish(),
		description: z.string().nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		paymentPlans: z
			.array(
				z.looseObject({
					name: z.json().nullish(),
					description: z.json().nullish(),
					type: z.json().nullish(),
					order: z.json().nullish(),
					firstAmount: z.json().nullish(),
					amount: z.json().nullish(),
					paymentsCount: z.json().nullish(),
					subscriptionTrialType: z.json().nullish(),
					subscriptionIntervalType: z.json().nullish(),
					status: z.json().nullish(),
					isCancelable: z.json().nullish(),
					validFrom: z.json().nullish(),
					validTo: z.json().nullish(),
					subscriptionTrialDays: z.json().nullish(),
					subscriptionTrialDate: z.json().nullish(),
					nameOverride: z.json().nullish(),
					paymentPlanNameOverride: z.json().nullish(),
					id: z.json().nullish(),
				}),
			)
			.nullish(),
		taxSettings: z
			.looseObject({
				taxExemptionMode: z.string().nullish(),
				taxExemptionRegulationReference: z.string().nullish(),
			})
			.nullish(),
	}),
	'subscriptionPlans.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				stripePlanId: z.json().nullish(),
				description: z.json().nullish(),
				products: z.json().nullish(),
				image: z.json().nullish(),
				interval: z.json().nullish(),
				interval_type: z.json().nullish(),
				trial_period_days: z.json().nullish(),
				afterPurchase: z.json().nullish(),
				access: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				price: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'subscriptionPlans.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		stripePlanId: identifier.nullish(),
		description: z.string().nullish(),
		products: z.looseObject({ courses: z.array(z.json()).nullish() }).nullish(),
		image: z.string().nullish(),
		interval: z.union([z.number(), z.string()]).nullish(),
		interval_type: z.string().nullish(),
		trial_period_days: z.union([z.number(), z.string()]).nullish(),
		afterPurchase: z
			.looseObject({
				navigationType: z.json().nullish(),
				type: z.json().nullish(),
				settings: z
					.looseObject({ url: z.json().nullish(), page: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
	}),
	'subscriptions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				user_id: z.json().nullish(),
				email: z.json().nullish(),
				plan_id: z.json().nullish(),
				created: z.json().nullish(),
				expires_at: z.json().nullish(),
				status: z.json().nullish(),
				provider: z.json().nullish(),
				provider_meta: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'installments.listActive': z.looseObject({
		data: z.array(
			z.looseObject({
				user_id: z.json().nullish(),
				email: z.json().nullish(),
				id: z.json().nullish(),
				plan_id: z.json().nullish(),
				productId: z.json().nullish(),
				productType: z.json().nullish(),
				ends_at: z.json().nullish(),
				current_period_start: z.json().nullish(),
				current_period_end: z.json().nullish(),
				name: z.json().nullish(),
				type: z.json().nullish(),
				status: z.json().nullish(),
				firstAmount: z.json().nullish(),
				amount: z.json().nullish(),
				paymentsCount: z.json().nullish(),
				paymentsPayed: z.json().nullish(),
				isCancelable: z.json().nullish(),
				installmentIntervalType: z.json().nullish(),
				firstInstallmentType: z.json().nullish(),
				firstInstallmentlDays: z.json().nullish(),
				firstInstallmentDate: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'school.listEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				title: z.json().nullish(),
				startDate: z.json().nullish(),
				productId: z.json().nullish(),
				type: z.json().nullish(),
				bookingDetails: z.json().nullish(),
			}),
		),
	}),
	'users.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.create': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'users.update': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'users.updateDetails': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'users.get': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'users.listCourses': z.looseObject({
		data: z.array(
			z.looseObject({
				created: z.json().nullish(),
				expires: z.json().nullish(),
				due_date: z.json().nullish(),
				original_price: z.json().nullish(),
				discount_price: z.json().nullish(),
				final_price: z.json().nullish(),
				type: z.json().nullish(),
				interval: z.json().nullish(),
				intervalType: z.json().nullish(),
				course: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'courses.listUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'courses.createSection': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		sections: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					title: z.json().nullish(),
					description: z.json().nullish(),
					access: z.json().nullish(),
					drip: z.json().nullish(),
					learningUnits: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'payments.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				transaction_id: z.json().nullish(),
				type: z.json().nullish(),
				product: z.json().nullish(),
				price: z.json().nullish(),
				discount: z.json().nullish(),
				refund_at: z.json().nullish(),
				user_id: z.json().nullish(),
				paid_at: z.json().nullish(),
				invoice: z.json().nullish(),
				billing_info: z.json().nullish(),
				coupon: z.json().nullish(),
				instructors: z.json().nullish(),
				instructors_total_percentage: z.json().nullish(),
				tax_amount: z.json().nullish(),
				tax_percentage: z.json().nullish(),
				affiliate: z.json().nullish(),
				period: z.json().nullish(),
				payment_plan_current_payment: z.json().nullish(),
				payment_plan_total_payments: z.json().nullish(),
				gateway: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'payments.get': z.looseObject({
		id: identifier.nullish(),
		transaction_id: identifier.nullish(),
		type: z.string().nullish(),
		product: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				image: z.string().nullish(),
				trial_days: z.union([z.number(), z.string()]).nullish(),
				original_price: z.union([z.number(), z.string()]).nullish(),
				discount_price: z.union([z.number(), z.string()]).nullish(),
				final_price: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		discount: z.union([z.number(), z.string()]).nullish(),
		refund_at: z.union([z.number(), z.string()]).nullish(),
		user_id: identifier.nullish(),
		paid_at: z.union([z.number(), z.string()]).nullish(),
		invoice: z.string().nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		coupon: z.string().nullish(),
		instructors: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					percentage: z.json().nullish(),
				}),
			)
			.nullish(),
		instructors_total_percentage: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_percentage: z.union([z.number(), z.string()]).nullish(),
		affiliate: z
			.looseObject({
				id: identifier.nullish(),
				username: z.string().nullish(),
				code: z.string().nullish(),
				commission_percentage: z.union([z.number(), z.string()]).nullish(),
				commission_amount: z.union([z.number(), z.string()]).nullish(),
				payment_status: z.string().nullish(),
			})
			.nullish(),
		period: z.string().nullish(),
		payment_plan_current_payment: z.union([z.number(), z.string()]).nullish(),
		payment_plan_total_payments: z.union([z.number(), z.string()]).nullish(),
		gateway: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
	}),
	'courses.getContents': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		sections: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					title: z.json().nullish(),
					description: z.json().nullish(),
					access: z.json().nullish(),
					drip: z.json().nullish(),
					learningUnits: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'leads.list': z.looseObject({
		data: z.array(
			z.looseObject({
				email: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				tags: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				created: z.json().nullish(),
				utms: z.json().nullish(),
				page_submitted: z.json().nullish(),
				user_registered_at: z.json().nullish(),
				user_id: z.json().nullish(),
				submissions: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.listProducts': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				type: z.json().nullish(),
				created: z.json().nullish(),
				expires_at: z.json().nullish(),
			}),
		),
	}),
	'users.updateTags': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'promotions.listCoupons': z.looseObject({
		data: z.array(
			z.looseObject({
				code: z.json().nullish(),
				quantity: z.json().nullish(),
				expires: z.json().nullish(),
				bulk: z.json().nullish(),
				prefix: z.json().nullish(),
				times_used: z.json().nullish(),
			}),
		),
	}),
	'promotions.createCoupon': z.looseObject({
		code: z.string().nullish(),
		quantity: z.union([z.number(), z.string()]).nullish(),
		expires: z.string().nullish(),
		bulk: z.boolean().nullish(),
		prefix: z.string().nullish(),
		times_used: z.union([z.number(), z.string()]).nullish(),
	}),
	'promotions.getCouponUsage': z.looseObject({
		usage: z
			.looseObject({
				code: z.string().nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				expires: z.string().nullish(),
				bulk: z.boolean().nullish(),
				prefix: z.string().nullish(),
				times_used: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		payments: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					transaction_id: z.json().nullish(),
					type: z.json().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					discount: z.json().nullish(),
					refund_at: z.json().nullish(),
					user_id: z.json().nullish(),
					paid_at: z.json().nullish(),
					invoice: z.json().nullish(),
					billing_info: z.json().nullish(),
					coupon: z.json().nullish(),
					instructors: z.json().nullish(),
					instructors_total_percentage: z.json().nullish(),
					tax_amount: z.json().nullish(),
					tax_percentage: z.json().nullish(),
					affiliate: z.json().nullish(),
					period: z.json().nullish(),
					payment_plan_current_payment: z.json().nullish(),
					payment_plan_total_payments: z.json().nullish(),
					gateway: z.json().nullish(),
					created: z.json().nullish(),
				}),
			)
			.nullish(),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.enroll': z.looseObject({ success: z.boolean().nullish() }),
	'users.unenroll': z.null(),
	'users.changeExpiry': z.looseObject({
		success: z.boolean().nullish(),
		expiration_type: z.string().nullish(),
		expires_at: z.union([z.number(), z.string()]).nullish(),
	}),
	'affiliates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				code: z.json().nullish(),
				paymentMethod: z.json().nullish(),
				paymentNotes: z.json().nullish(),
				date: z.json().nullish(),
				clicks: z.json().nullish(),
				sales: z.json().nullish(),
				commissions: z.json().nullish(),
				leads: z.json().nullish(),
				customers: z.json().nullish(),
				payouts: z.json().nullish(),
				pending: z.json().nullish(),
				due: z.json().nullish(),
				commission_percentage: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'affiliates.listLeads': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'certificates.reissue': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		issued: z.union([z.number(), z.string()]).nullish(),
		attempts: z.union([z.number(), z.string()]).nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		score: z.string().nullish(),
		short_url: z.string().nullish(),
		provider: z.string().nullish(),
		external_url: z.string().nullish(),
		expires_on: z.union([z.number(), z.string()]).nullish(),
		form: z
			.looseObject({
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				ptin: z.string().nullish(),
			})
			.nullish(),
		user: z
			.looseObject({ id: identifier.nullish(), email: z.string().nullish() })
			.nullish(),
		course_id: identifier.nullish(),
	}),
	'certificates.remove': z.null(),
	'certificates.revoke': z.null(),
	'promotions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				coupons: z.json().nullish(),
				applies_to_all: z.json().nullish(),
				products: z.json().nullish(),
				type: z.json().nullish(),
				value: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'promotions.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		coupons: z.array(z.record(z.string(), z.json())).nullish(),
		applies_to_all: z.array(z.string()).nullish(),
		products: z
			.array(
				z.looseObject({ type: z.json().nullish(), id: z.json().nullish() }),
			)
			.nullish(),
		type: z.string().nullish(),
		value: z.union([z.number(), z.string()]).nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'affiliates.listCustomers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'affiliates.listPayments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				transaction_id: z.json().nullish(),
				type: z.json().nullish(),
				product: z.json().nullish(),
				price: z.json().nullish(),
				discount: z.json().nullish(),
				refund_at: z.json().nullish(),
				user_id: z.json().nullish(),
				paid_at: z.json().nullish(),
				invoice: z.json().nullish(),
				billing_info: z.json().nullish(),
				coupon: z.json().nullish(),
				instructors: z.json().nullish(),
				instructors_total_percentage: z.json().nullish(),
				tax_amount: z.json().nullish(),
				tax_percentage: z.json().nullish(),
				affiliate: z.json().nullish(),
				period: z.json().nullish(),
				payment_plan_current_payment: z.json().nullish(),
				payment_plan_total_payments: z.json().nullish(),
				gateway: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'payments.getInvoiceLink': z.looseObject({
		invoice: z.string().nullish(),
		url: z.string().nullish(),
		expires_at: z.union([z.number(), z.string()]).nullish(),
	}),
	'payments.markPaid': z.looseObject({
		id: identifier.nullish(),
		transaction_id: identifier.nullish(),
		type: z.string().nullish(),
		product: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				image: z.string().nullish(),
				trial_days: z.union([z.number(), z.string()]).nullish(),
				original_price: z.union([z.number(), z.string()]).nullish(),
				discount_price: z.union([z.number(), z.string()]).nullish(),
				final_price: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		discount: z.union([z.number(), z.string()]).nullish(),
		refund_at: z.union([z.number(), z.string()]).nullish(),
		user_id: identifier.nullish(),
		paid_at: z.union([z.number(), z.string()]).nullish(),
		invoice: z.string().nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		coupon: z.string().nullish(),
		instructors: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					percentage: z.json().nullish(),
				}),
			)
			.nullish(),
		instructors_total_percentage: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_percentage: z.union([z.number(), z.string()]).nullish(),
		affiliate: z
			.looseObject({
				id: identifier.nullish(),
				username: z.string().nullish(),
				code: z.string().nullish(),
				commission_percentage: z.union([z.number(), z.string()]).nullish(),
				commission_amount: z.union([z.number(), z.string()]).nullish(),
				payment_status: z.string().nullish(),
			})
			.nullish(),
		period: z.string().nullish(),
		payment_plan_current_payment: z.union([z.number(), z.string()]).nullish(),
		payment_plan_total_payments: z.union([z.number(), z.string()]).nullish(),
		gateway: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
	}),
	'users.getCourseProgress': z.looseObject({
		status: z.string().nullish(),
		progress_rate: z.union([z.number(), z.string()]).nullish(),
		average_score_rate: z.union([z.number(), z.string()]).nullish(),
		time_on_course: z.union([z.number(), z.string()]).nullish(),
		total_units: z.union([z.number(), z.string()]).nullish(),
		completed_units: z.union([z.number(), z.string()]).nullish(),
		completed_at: z.union([z.number(), z.string()]).nullish(),
		progress_per_section_unit: z
			.array(
				z.looseObject({
					section_id: z.json().nullish(),
					units: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'users.listSegments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				description: z.json().nullish(),
			}),
		),
	}),
	'users.suspend': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'users.unsuspend': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		subscribed_for_marketing_emails: z.boolean().nullish(),
		eu_customer: z.boolean().nullish(),
		is_admin: z.boolean().nullish(),
		is_instructor: z.boolean().nullish(),
		is_suspended: z.boolean().nullish(),
		is_reporter: z.boolean().nullish(),
		role: z
			.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
			.nullish(),
		is_affiliate: z.boolean().nullish(),
		referrer_id: identifier.nullish(),
		last_login: z.union([z.number(), z.string()]).nullish(),
		signup_approval_status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		fields: z
			.looseObject({
				bio: z.string().nullish(),
				location: z.string().nullish(),
				url: z.string().nullish(),
				fb: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				linkedin: z.string().nullish(),
				skype: z.string().nullish(),
				behance: z.string().nullish(),
				dribbble: z.string().nullish(),
				github: z.string().nullish(),
				phone: z.string().nullish(),
				address: z.string().nullish(),
				country: z.string().nullish(),
				birthday: z.string().nullish(),
				company: z.string().nullish(),
				company_size: z.string().nullish(),
				university: z.string().nullish(),
				graduation_year: z.string().nullish(),
			})
			.nullish(),
		tags: z.array(z.string()).nullish(),
		utms: z
			.looseObject({
				fc_utm_source: z.string().nullish(),
				fc_utm_medium: z.string().nullish(),
				fc_utm_campaign: z.string().nullish(),
				fc_utm_term: z.string().nullish(),
				fc_utm_content: z.string().nullish(),
				fc_landing: z.string().nullish(),
				fc_referrer: z.string().nullish(),
				fc_country: z.string().nullish(),
				lc_utm_source: z.string().nullish(),
				lc_utm_medium: z.string().nullish(),
				lc_utm_campaign: z.string().nullish(),
				lc_utm_term: z.string().nullish(),
				lc_utm_content: z.string().nullish(),
				lc_landing: z.string().nullish(),
				lc_referrer: z.string().nullish(),
				lc_country: z.string().nullish(),
			})
			.nullish(),
		billing_info: z.record(z.string(), z.json()).nullish(),
		nps_score: z.union([z.number(), z.string()]).nullish(),
		nps_comment: z.string().nullish(),
	}),
	'memory.get': z.looseObject({
		learnerOff: z.boolean().nullish(),
		adminOff: z.boolean().nullish(),
		sections: z
			.array(
				z.looseObject({
					key: z.json().nullish(),
					text: z.json().nullish(),
					origin: z.json().nullish(),
					updatedAt: z.json().nullish(),
					legacy: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'memory.remove': z.looseObject({
		learnerOff: z.boolean().nullish(),
		adminOff: z.boolean().nullish(),
		sections: z
			.array(
				z.looseObject({
					key: z.json().nullish(),
					text: z.json().nullish(),
					origin: z.json().nullish(),
					updatedAt: z.json().nullish(),
					legacy: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'memory.updateSection': z.looseObject({
		learnerOff: z.boolean().nullish(),
		adminOff: z.boolean().nullish(),
		sections: z
			.array(
				z.looseObject({
					key: z.json().nullish(),
					text: z.json().nullish(),
					origin: z.json().nullish(),
					updatedAt: z.json().nullish(),
					legacy: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'memory.setStatus': z.looseObject({
		learnerOff: z.boolean().nullish(),
		adminOff: z.boolean().nullish(),
		sections: z
			.array(
				z.looseObject({
					key: z.json().nullish(),
					text: z.json().nullish(),
					origin: z.json().nullish(),
					updatedAt: z.json().nullish(),
					legacy: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'certificates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				issued: z.json().nullish(),
				attempts: z.json().nullish(),
				type: z.json().nullish(),
				status: z.json().nullish(),
				score: z.json().nullish(),
				short_url: z.json().nullish(),
				provider: z.json().nullish(),
				external_url: z.json().nullish(),
				expires_on: z.json().nullish(),
				form: z.json().nullish(),
				user: z.json().nullish(),
				course_id: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'promotions.get': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		coupons: z
			.array(
				z.looseObject({
					code: z.json().nullish(),
					quantity: z.json().nullish(),
					expires: z.json().nullish(),
					bulk: z.json().nullish(),
					prefix: z.json().nullish(),
					times_used: z.json().nullish(),
				}),
			)
			.nullish(),
		applies_to_all: z.array(z.string()).nullish(),
		products: z
			.array(
				z.looseObject({ type: z.json().nullish(), id: z.json().nullish() }),
			)
			.nullish(),
		type: z.string().nullish(),
		value: z.union([z.number(), z.string()]).nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'users.listBySegment': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.listByProduct': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'affiliates.listUpcomingPayouts': z.looseObject({
		data: z.array(
			z.looseObject({
				affiliateId: z.json().nullish(),
				amount: z.json().nullish(),
				paymentMethod: z.json().nullish(),
				paymentNotes: z.json().nullish(),
			}),
		),
	}),
	'affiliates.listDuePayouts': z.looseObject({
		data: z.array(
			z.looseObject({
				affiliateId: z.json().nullish(),
				amount: z.json().nullish(),
				paymentMethod: z.json().nullish(),
				paymentNotes: z.json().nullish(),
			}),
		),
	}),
	'affiliates.listCompletedPayouts': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				amount: z.json().nullish(),
				paymentMethod: z.json().nullish(),
				paymentNotes: z.json().nullish(),
				created: z.json().nullish(),
				payments: z.json().nullish(),
				completedBy: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'promotions.createCoupons': z.array(
		z.looseObject({
			code: z.string().nullish(),
			quantity: z.union([z.number(), z.string()]).nullish(),
			expires: z.string().nullish(),
			bulk: z.boolean().nullish(),
			prefix: z.string().nullish(),
			times_used: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'events.list': z.looseObject({
		data: z.array(
			z.looseObject({
				user: z.json().nullish(),
				created: z.json().nullish(),
				activity: z.json().nullish(),
				description: z.json().nullish(),
				type: z.json().nullish(),
				additional_info: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'affiliates.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				email: z.string().nullish(),
				username: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				code: z.string().nullish(),
				paymentMethod: z.string().nullish(),
				paymentNotes: z.string().nullish(),
				date: z.union([z.number(), z.string()]).nullish(),
				clicks: z.union([z.number(), z.string()]).nullish(),
				sales: z.union([z.number(), z.string()]).nullish(),
				commissions: z.union([z.number(), z.string()]).nullish(),
				leads: z.union([z.number(), z.string()]).nullish(),
				customers: z.union([z.number(), z.string()]).nullish(),
				payouts: z.union([z.number(), z.string()]).nullish(),
				pending: z.union([z.number(), z.string()]).nullish(),
				due: z.union([z.number(), z.string()]).nullish(),
				commission_percentage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.getProgress': z.looseObject({
		data: z.array(
			z.looseObject({
				course_id: z.json().nullish(),
				status: z.json().nullish(),
				progress_rate: z.json().nullish(),
				average_score_rate: z.json().nullish(),
				time_on_course: z.json().nullish(),
				total_units: z.json().nullish(),
				completed_units: z.json().nullish(),
				completed_at: z.json().nullish(),
				progress_per_section_unit: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'courses.listGrades': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				user_id: z.json().nullish(),
				email: z.json().nullish(),
				grade: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				submittedTimestamp: z.json().nullish(),
				learningUnit: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'assessments.listResponses': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				user_id: z.json().nullish(),
				email: z.json().nullish(),
				grade: z.json().nullish(),
				passed: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				submittedTimestamp: z.json().nullish(),
				answers: z.json().nullish(),
				generalFeedback: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'forms.listResponses': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				user_id: z.json().nullish(),
				email: z.json().nullish(),
				grade: z.json().nullish(),
				passed: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				submittedTimestamp: z.json().nullish(),
				answers: z.json().nullish(),
				generalFeedback: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'users.completeCourse': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'users.resetProgress': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'jobs.get': z.looseObject({
		action: z.string().nullish(),
		state: z.json().nullish(),
		errors: z.array(z.record(z.string(), z.json())).nullish(),
		results: z.record(z.string(), z.json()).nullish(),
		summary: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				pending: z.union([z.number(), z.string()]).nullish(),
				succeeded: z.union([z.number(), z.string()]).nullish(),
				failed: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		user_results: z
			.array(
				z.looseObject({
					user: z.json().nullish(),
					target: z.json().nullish(),
					target_type: z.json().nullish(),
					status: z.json().nullish(),
					error: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'bulk.addUsers': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.enroll': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.unenroll': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.completeProgress': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.resetProgress': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.addTags': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.removeTags': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.editExpiration': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.addToGroup': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.removeFromGroup': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.addToSeatOffering': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.removeFromSeatOffering': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'bulk.occupySeat': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'seats.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				description: z.json().nullish(),
				products: z.json().nullish(),
				number_of_seats: z.json().nullish(),
				available_seats: z.json().nullish(),
				max_number_of_users: z.json().nullish(),
				seat_managers: z.json().nullish(),
				tags: z.json().nullish(),
				total_enrollments: z.json().nullish(),
				access: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'seats.create': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		number_of_seats: z.union([z.number(), z.string()]).nullish(),
		available_seats: z.union([z.number(), z.string()]).nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		seat_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		total_enrollments: z.union([z.number(), z.string()]).nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'seats.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		number_of_seats: z.union([z.number(), z.string()]).nullish(),
		available_seats: z.union([z.number(), z.string()]).nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		seat_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		total_enrollments: z.union([z.number(), z.string()]).nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'seats.update': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		number_of_seats: z.union([z.number(), z.string()]).nullish(),
		available_seats: z.union([z.number(), z.string()]).nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		seat_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		total_enrollments: z.union([z.number(), z.string()]).nullish(),
		access: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'seats.remove': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'seats.listUsers': z.array(
		z.looseObject({
			id: identifier.nullish(),
			email: z.string().nullish(),
			username: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			subscribed_for_marketing_emails: z.boolean().nullish(),
			eu_customer: z.boolean().nullish(),
			is_admin: z.boolean().nullish(),
			is_instructor: z.boolean().nullish(),
			is_suspended: z.boolean().nullish(),
			is_reporter: z.boolean().nullish(),
			role: z
				.looseObject({ level: z.json().nullish(), name: z.string().nullish() })
				.nullish(),
			is_affiliate: z.boolean().nullish(),
			referrer_id: identifier.nullish(),
			last_login: z.union([z.number(), z.string()]).nullish(),
			signup_approval_status: z.string().nullish(),
			created: z.union([z.number(), z.string()]).nullish(),
			fields: z
				.looseObject({
					bio: z.string().nullish(),
					location: z.string().nullish(),
					url: z.string().nullish(),
					fb: z.string().nullish(),
					twitter: z.string().nullish(),
					instagram: z.string().nullish(),
					linkedin: z.string().nullish(),
					skype: z.string().nullish(),
					behance: z.string().nullish(),
					dribbble: z.string().nullish(),
					github: z.string().nullish(),
					phone: z.string().nullish(),
					address: z.string().nullish(),
					country: z.string().nullish(),
					birthday: z.string().nullish(),
					company: z.string().nullish(),
					company_size: z.string().nullish(),
					university: z.string().nullish(),
					graduation_year: z.string().nullish(),
				})
				.nullish(),
			tags: z.array(z.string()).nullish(),
			utms: z
				.looseObject({
					fc_utm_source: z.string().nullish(),
					fc_utm_medium: z.string().nullish(),
					fc_utm_campaign: z.string().nullish(),
					fc_utm_term: z.string().nullish(),
					fc_utm_content: z.string().nullish(),
					fc_landing: z.string().nullish(),
					fc_referrer: z.string().nullish(),
					fc_country: z.string().nullish(),
					lc_utm_source: z.string().nullish(),
					lc_utm_medium: z.string().nullish(),
					lc_utm_campaign: z.string().nullish(),
					lc_utm_term: z.string().nullish(),
					lc_utm_content: z.string().nullish(),
					lc_landing: z.string().nullish(),
					lc_referrer: z.string().nullish(),
					lc_country: z.string().nullish(),
				})
				.nullish(),
			billing_info: z.record(z.string(), z.json()).nullish(),
			nps_score: z.union([z.number(), z.string()]).nullish(),
			nps_comment: z.string().nullish(),
		}),
	),
	'seats.addUser': z.looseObject({ success: z.boolean().nullish() }),
	'seats.removeUser': z.null(),
	'users.listSeats': z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				title: z.string().nullish(),
				active: z.boolean().nullish(),
				got_seat_on: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.nullable(),
	'groups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				description: z.json().nullish(),
				products: z.json().nullish(),
				max_number_of_users: z.json().nullish(),
				enroll_users_on_courses: z.json().nullish(),
				group_managers: z.json().nullish(),
				tags: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'groups.create': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		enroll_users_on_courses: z.boolean().nullish(),
		group_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		enroll_users_on_courses: z.boolean().nullish(),
		group_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.update': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		products: z
			.looseObject({
				courses: z.array(z.json()).nullish(),
				learning_programs: z.array(z.json()).nullish(),
			})
			.nullish(),
		max_number_of_users: z.union([z.number(), z.string()]).nullish(),
		enroll_users_on_courses: z.boolean().nullish(),
		group_managers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					username: z.json().nullish(),
					email: z.json().nullish(),
					role_id: z.json().nullish(),
				}),
			)
			.nullish(),
		tags: z.array(z.string()).nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.remove': z.looseObject({
		async: z.boolean().nullish(),
		job_id: identifier,
	}),
	'groups.listUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				email: z.json().nullish(),
				username: z.json().nullish(),
				first_name: z.json().nullish(),
				last_name: z.json().nullish(),
				subscribed_for_marketing_emails: z.json().nullish(),
				eu_customer: z.json().nullish(),
				is_admin: z.json().nullish(),
				is_instructor: z.json().nullish(),
				is_suspended: z.json().nullish(),
				is_reporter: z.json().nullish(),
				role: z.json().nullish(),
				is_affiliate: z.json().nullish(),
				referrer_id: z.json().nullish(),
				last_login: z.json().nullish(),
				signup_approval_status: z.json().nullish(),
				created: z.json().nullish(),
				fields: z.json().nullish(),
				tags: z.json().nullish(),
				utms: z.json().nullish(),
				billing_info: z.json().nullish(),
				nps_score: z.json().nullish(),
				nps_comment: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'groups.addUser': z.looseObject({ success: z.boolean().nullish() }),
	'groups.removeUser': z.null(),
	'users.listGroups': z.looseObject({
		data: z.looseObject({ user_groups: z.array(z.json()).nullish() }).nullish(),
	}),
	'roles.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				description: z.json().nullish(),
				access_level: z.json().nullish(),
				custom_role: z.json().nullish(),
			}),
		),
	}),
	'users.getRole': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		role_id: identifier.nullish(),
		user_role: z
			.looseObject({
				id: identifier.nullish(),
				access_level: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		assigned_courses: z
			.array(
				z.looseObject({
					course_id: z.json().nullish(),
					revenue_share_percentage: z.json().nullish(),
				}),
			)
			.nullish(),
		assigned_seat_offering_ids: z.array(identifier).nullish(),
		assigned_user_group_ids: z.array(identifier).nullish(),
		assigned_segment_id: identifier.nullish(),
		assigned_licenses_ids: z.array(identifier).nullish(),
	}),
	'users.updateRole': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		username: z.string().nullish(),
		role_id: identifier.nullish(),
		user_role: z
			.looseObject({
				id: identifier.nullish(),
				access_level: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		assigned_courses: z
			.array(
				z.looseObject({
					course_id: z.json().nullish(),
					revenue_share_percentage: z.json().nullish(),
				}),
			)
			.nullish(),
		assigned_seat_offering_ids: z.array(identifier).nullish(),
		assigned_user_group_ids: z.array(identifier).nullish(),
		assigned_segment_id: identifier.nullish(),
		assigned_licenses_ids: z.array(identifier).nullish(),
	}),
	'community.listCollections': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				description: z.json().nullish(),
				display_order: z.json().nullish(),
				space_ids: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
			}),
		),
	}),
	'spaces.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				title: z.json().nullish(),
				description: z.json().nullish(),
				access: z.json().nullish(),
				owner: z.json().nullish(),
				usages: z.json().nullish(),
				hidden_from_community: z.json().nullish(),
				is_invitation_required: z.json().nullish(),
				is_members_allowed_to_view_members: z.json().nullish(),
				is_members_allowed_to_post: z.json().nullish(),
				is_members_allowed_to_poll: z.json().nullish(),
				is_members_allowed_to_comment: z.json().nullish(),
				is_members_allowed_to_upvote: z.json().nullish(),
				is_members_allowed_to_like: z.json().nullish(),
				is_members_allowed_to_share: z.json().nullish(),
				is_members_allowed_to_sort_posts: z.json().nullish(),
				is_members_allowed_to_sort_posts_copy: z.json().nullish(),
				is_members_allowed_to_upload_files: z.json().nullish(),
				is_members_allowed_to_upload_images: z.json().nullish(),
				is_members_allowed_to_upload_videos: z.json().nullish(),
				is_members_allowed_to_mention_members: z.json().nullish(),
				collectionId: z.json().nullish(),
				default_post_sorting: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'spaces.create': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		access: z.json().nullish(),
		owner: z
			.looseObject({ id: identifier.nullish(), username: z.string().nullish() })
			.nullish(),
		usages: z
			.array(
				z.looseObject({
					type: z.json().nullish(),
					courseId: z.json().nullish(),
					unitId: z.json().nullish(),
				}),
			)
			.nullish(),
		hidden_from_community: z.boolean().nullish(),
		is_invitation_required: z.boolean().nullish(),
		is_members_allowed_to_view_members: z.boolean().nullish(),
		is_members_allowed_to_post: z.boolean().nullish(),
		is_members_allowed_to_poll: z.boolean().nullish(),
		is_members_allowed_to_comment: z.boolean().nullish(),
		is_members_allowed_to_upvote: z.boolean().nullish(),
		is_members_allowed_to_like: z.boolean().nullish(),
		is_members_allowed_to_share: z.boolean().nullish(),
		is_members_allowed_to_sort_posts: z.boolean().nullish(),
		is_members_allowed_to_sort_posts_copy: z.boolean().nullish(),
		is_members_allowed_to_upload_files: z.boolean().nullish(),
		is_members_allowed_to_upload_images: z.boolean().nullish(),
		is_members_allowed_to_upload_videos: z.boolean().nullish(),
		is_members_allowed_to_mention_members: z.boolean().nullish(),
		collectionId: identifier.nullish(),
		default_post_sorting: z.json().nullish(),
	}),
	'spaces.get': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		access: z.json().nullish(),
		owner: z
			.looseObject({ id: identifier.nullish(), username: z.string().nullish() })
			.nullish(),
		usages: z
			.array(
				z.looseObject({
					type: z.json().nullish(),
					courseId: z.json().nullish(),
					unitId: z.json().nullish(),
				}),
			)
			.nullish(),
		hidden_from_community: z.boolean().nullish(),
		is_invitation_required: z.boolean().nullish(),
		is_members_allowed_to_view_members: z.boolean().nullish(),
		is_members_allowed_to_post: z.boolean().nullish(),
		is_members_allowed_to_poll: z.boolean().nullish(),
		is_members_allowed_to_comment: z.boolean().nullish(),
		is_members_allowed_to_upvote: z.boolean().nullish(),
		is_members_allowed_to_like: z.boolean().nullish(),
		is_members_allowed_to_share: z.boolean().nullish(),
		is_members_allowed_to_sort_posts: z.boolean().nullish(),
		is_members_allowed_to_sort_posts_copy: z.boolean().nullish(),
		is_members_allowed_to_upload_files: z.boolean().nullish(),
		is_members_allowed_to_upload_images: z.boolean().nullish(),
		is_members_allowed_to_upload_videos: z.boolean().nullish(),
		is_members_allowed_to_mention_members: z.boolean().nullish(),
		collectionId: identifier.nullish(),
		default_post_sorting: z.json().nullish(),
	}),
	'spaces.update': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		access: z.json().nullish(),
		owner: z
			.looseObject({ id: identifier.nullish(), username: z.string().nullish() })
			.nullish(),
		usages: z
			.array(
				z.looseObject({
					type: z.json().nullish(),
					courseId: z.json().nullish(),
					unitId: z.json().nullish(),
				}),
			)
			.nullish(),
		hidden_from_community: z.boolean().nullish(),
		is_invitation_required: z.boolean().nullish(),
		is_members_allowed_to_view_members: z.boolean().nullish(),
		is_members_allowed_to_post: z.boolean().nullish(),
		is_members_allowed_to_poll: z.boolean().nullish(),
		is_members_allowed_to_comment: z.boolean().nullish(),
		is_members_allowed_to_upvote: z.boolean().nullish(),
		is_members_allowed_to_like: z.boolean().nullish(),
		is_members_allowed_to_share: z.boolean().nullish(),
		is_members_allowed_to_sort_posts: z.boolean().nullish(),
		is_members_allowed_to_sort_posts_copy: z.boolean().nullish(),
		is_members_allowed_to_upload_files: z.boolean().nullish(),
		is_members_allowed_to_upload_images: z.boolean().nullish(),
		is_members_allowed_to_upload_videos: z.boolean().nullish(),
		is_members_allowed_to_mention_members: z.boolean().nullish(),
		collectionId: identifier.nullish(),
		default_post_sorting: z.json().nullish(),
	}),
	'spaces.updateDetails': z.looseObject({
		id: identifier.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		access: z.json().nullish(),
		owner: z
			.looseObject({ id: identifier.nullish(), username: z.string().nullish() })
			.nullish(),
		usages: z
			.array(
				z.looseObject({
					type: z.json().nullish(),
					courseId: z.json().nullish(),
					unitId: z.json().nullish(),
				}),
			)
			.nullish(),
		hidden_from_community: z.boolean().nullish(),
		is_invitation_required: z.boolean().nullish(),
		is_members_allowed_to_view_members: z.boolean().nullish(),
		is_members_allowed_to_post: z.boolean().nullish(),
		is_members_allowed_to_poll: z.boolean().nullish(),
		is_members_allowed_to_comment: z.boolean().nullish(),
		is_members_allowed_to_upvote: z.boolean().nullish(),
		is_members_allowed_to_like: z.boolean().nullish(),
		is_members_allowed_to_share: z.boolean().nullish(),
		is_members_allowed_to_sort_posts: z.boolean().nullish(),
		is_members_allowed_to_sort_posts_copy: z.boolean().nullish(),
		is_members_allowed_to_upload_files: z.boolean().nullish(),
		is_members_allowed_to_upload_images: z.boolean().nullish(),
		is_members_allowed_to_upload_videos: z.boolean().nullish(),
		is_members_allowed_to_mention_members: z.boolean().nullish(),
		collectionId: identifier.nullish(),
		default_post_sorting: z.json().nullish(),
	}),
	'spaces.remove': z.null(),
	'spaces.listUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				username: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'spaces.inviteUsers': z.looseObject({
		data: z
			.looseObject({
				invitation: z.boolean().nullish(),
				users: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'spaces.removeUser': z
		.looseObject({ success: z.boolean().optional() })
		.nullable(),
	'posts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				posted_in: z.json().nullish(),
				user: z.json().nullish(),
				text: z.json().nullish(),
				mentions: z.json().nullish(),
				likes: z.json().nullish(),
				upvotes: z.json().nullish(),
				items: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'posts.get': z.looseObject({
		id: identifier.nullish(),
		posted_in: z
			.looseObject({ type: z.json().nullish(), id: identifier.nullish() })
			.nullish(),
		user: z
			.looseObject({ id: identifier.nullish(), username: z.string().nullish() })
			.nullish(),
		text: z.string().nullish(),
		mentions: z.array(z.record(z.string(), z.json())).nullish(),
		likes: z.array(z.record(z.string(), z.json())).nullish(),
		upvotes: z.array(z.record(z.string(), z.json())).nullish(),
		items: z.array(
			z.looseObject({ type: z.json().nullish(), data: z.json().nullish() }),
		),
		created: z.union([z.number(), z.string()]).nullish(),
	}),
	'assessments.review': z.looseObject({
		id: identifier.nullish(),
		user_id: identifier.nullish(),
		email: z.string().nullish(),
		grade: z.union([z.number(), z.string()]).nullish(),
		passed: z.boolean().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
		submittedTimestamp: z.union([z.number(), z.string()]).nullish(),
		answers: z
			.array(
				z.looseObject({
					blockId: z.json().nullish(),
					blockType: z.json().nullish(),
					description: z.json().nullish(),
					answer: z.json().nullish(),
					points: z.json().nullish(),
					blockMaxScore: z.json().nullish(),
					answerData: z.json().nullish(),
					feedback: z.json().nullish(),
				}),
			)
			.nullish(),
		generalFeedback: z.string().nullish(),
	}),
	'users.sendPasswordReset': z.looseObject({ success: z.boolean().nullish() }),
	'users.resendActivation': z.looseObject({ success: z.boolean().nullish() }),
	'users.resendVerification': z.looseObject({ success: z.boolean().nullish() }),
	'notes.list': z.looseObject({
		meta: z
			.looseObject({
				page: z.union([z.number(), z.string()]).nullish(),
				totalItems: z.union([z.number(), z.string()]).nullish(),
				totalPages: z.union([z.number(), z.string()]).nullish(),
				itemsPerPage: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		data: z.array(
			z.looseObject({
				id: z.json().nullish(),
				comment: z.json().nullish(),
				resource_id: z.json().nullish(),
				created: z.json().nullish(),
				modified: z.json().nullish(),
				created_by: z.json().nullish(),
			}),
		),
	}),
	'notes.create': z.looseObject({
		id: identifier.nullish(),
		comment: z.string().nullish(),
		resource_id: identifier.nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
		created_by: z.string().nullish(),
	}),
	'notes.update': z.looseObject({
		id: identifier.nullish(),
		comment: z.string().nullish(),
		resource_id: identifier.nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		modified: z.union([z.number(), z.string()]).nullish(),
		created_by: z.string().nullish(),
	}),
	'notes.remove': z.null(),
};
