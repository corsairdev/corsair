import { z } from 'zod';

// Open JSON fields represent vendor-defined extensions and customer data.
const identifier = z.union([z.number().int(), z.string().min(1)]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[\\/\x00-\x1f\x7f]/.test(String(v)),
);
export const systemeioEndpointInputSchemas = {
	'rules.list': z.strictObject({
		triggerType: z
			.enum([
				'tag_added',
				'tag_removed',
				'form_subscribed',
				'booking_created',
				'campaign_completed',
				'enrolled_in_course',
				'course_completed',
				'module_completed',
				'lecture_completed',
				'new_sale',
				'sale_canceled',
				'subscription_payment_failed',
				'page_visited',
			])
			.optional(),
		triggerTagId: identifier.optional(),
		triggerFunnelStepId: identifier.optional(),
		actionType: z
			.enum([
				'add_tag',
				'remove_tag',
				'unsubscribe_from_campaign',
				'send_sms',
				'send_webhook',
				'enroll_in_course',
				'revoke_access_to_course',
			])
			.optional(),
		actionTagId: identifier.optional(),
		active: z.boolean().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'rules.create': z.strictObject({
		body: z.strictObject({
			triggers: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['tag_added']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['tag_removed']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['form_subscribed']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['booking_created']),
							details: z.strictObject({
								bookingEventId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['campaign_completed']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['enrolled_in_course']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['course_completed']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['module_completed']),
							details: z.strictObject({
								courseId: identifier.nullable(),
								moduleId: identifier.nullable().optional(),
							}),
						}),
						z.strictObject({
							type: z.enum(['lecture_completed']),
							details: z.strictObject({
								courseId: identifier.nullable(),
								moduleId: identifier.nullable().optional(),
								lectureId: identifier.nullable().optional(),
							}),
						}),
						z.strictObject({
							type: z.enum(['new_sale']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['sale_canceled']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['subscription_payment_failed']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['page_visited']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
					]),
				)
				.min(1),
			actions: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['add_tag']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['remove_tag']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_email']),
							details: z.strictObject({
								automationEmailId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['send_email_to_specific_address']),
							details: z.strictObject({
								automationEmailToSpecificAddressId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['subscribe_to_campaign']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['unsubscribe_from_campaign']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_sms']),
							details: z.strictObject({ smsTemplateId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_webhook']),
							details: z.strictObject({
								webhookUrl: z.url().refine((v) => !new URL(v).password),
							}),
						}),
						z.strictObject({
							type: z.enum(['enroll_in_course']),
							details: z.union([
								z.strictObject({
									courseId: identifier.nullable(),
									courseAccessType: z.enum([
										'partial_access',
										'partial_dripping_access',
									]),
									courseModuleIds: z.array(z.json()).min(1),
									startingLectureId: identifier.nullable().optional(),
								}),
								z.strictObject({
									courseId: identifier.nullable(),
									courseAccessType: z.enum(['full_access', 'dripping_content']),
									courseModuleIds: z
										.array(z.json())
										.max(0)
										.nullable()
										.optional(),
									startingLectureId: identifier.nullable().optional(),
								}),
							]),
						}),
						z.strictObject({
							type: z.enum(['revoke_access_to_course']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
					]),
				)
				.min(1),
		}),
	}),
	'rules.get': z.strictObject({ id: segment }),
	'rules.delete': z.strictObject({ id: segment }),
	'rules.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			triggers: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['tag_added']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['tag_removed']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['form_subscribed']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['booking_created']),
							details: z.strictObject({
								bookingEventId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['campaign_completed']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['enrolled_in_course']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['course_completed']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['module_completed']),
							details: z.strictObject({
								courseId: identifier.nullable(),
								moduleId: identifier.nullable().optional(),
							}),
						}),
						z.strictObject({
							type: z.enum(['lecture_completed']),
							details: z.strictObject({
								courseId: identifier.nullable(),
								moduleId: identifier.nullable().optional(),
								lectureId: identifier.nullable().optional(),
							}),
						}),
						z.strictObject({
							type: z.enum(['new_sale']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['sale_canceled']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['subscription_payment_failed']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['page_visited']),
							details: z.strictObject({ funnelStepId: identifier.nullable() }),
						}),
					]),
				)
				.min(1)
				.optional(),
			actions: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['add_tag']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['remove_tag']),
							details: z.strictObject({ tagId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_email']),
							details: z.strictObject({
								automationEmailId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['send_email_to_specific_address']),
							details: z.strictObject({
								automationEmailToSpecificAddressId: identifier.nullable(),
							}),
						}),
						z.strictObject({
							type: z.enum(['subscribe_to_campaign']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['unsubscribe_from_campaign']),
							details: z.strictObject({ campaignId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_sms']),
							details: z.strictObject({ smsTemplateId: identifier.nullable() }),
						}),
						z.strictObject({
							type: z.enum(['send_webhook']),
							details: z.strictObject({
								webhookUrl: z.url().refine((v) => !new URL(v).password),
							}),
						}),
						z.strictObject({
							type: z.enum(['enroll_in_course']),
							details: z.union([
								z.strictObject({
									courseId: identifier.nullable(),
									courseAccessType: z.enum([
										'partial_access',
										'partial_dripping_access',
									]),
									courseModuleIds: z.array(z.json()).min(1),
									startingLectureId: identifier.nullable().optional(),
								}),
								z.strictObject({
									courseId: identifier.nullable(),
									courseAccessType: z.enum(['full_access', 'dripping_content']),
									courseModuleIds: z
										.array(z.json())
										.max(0)
										.nullable()
										.optional(),
									startingLectureId: identifier.nullable().optional(),
								}),
							]),
						}),
						z.strictObject({
							type: z.enum(['revoke_access_to_course']),
							details: z.strictObject({ courseId: identifier.nullable() }),
						}),
					]),
				)
				.min(1)
				.optional(),
		}),
	}),
	'bookings.list': z.strictObject({
		eventId: identifier.optional(),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		status: z
			.enum(['SCHEDULED', 'UPCOMING', 'PAST', 'RESCHEDULED', 'CANCELLED'])
			.optional(),
		hostEmail: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'events.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'events.create': z.strictObject({
		body: z.union([
			z.strictObject({
				hosts: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							email: z.string().nullable().optional(),
							hostName: z.string().max(255),
							hostAvatarUrl: z.string().max(2000).nullable().optional(),
							priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).nullable().optional(),
							locations: z
								.array(
									z.strictObject({
										locationType: z.enum([
											'PERSONAL',
											'ZOOM',
											'ONLINE_MEETING',
											'PHONE',
											'GOOGLE_MEET',
										]),
										description: z.string().max(500).nullable().optional(),
										meetingLink: z.string().max(500).nullable().optional(),
										phone: z.string().nullable().optional(),
										address: z.string().max(255).nullable().optional(),
									}),
								)
								.min(1),
							useEventAvailability: z.boolean().nullable().optional(),
							customAvailability: z
								.union([
									z.strictObject({
										timezone: z.string().max(255).nullable().optional(),
										weeklyDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
										dateSpecificDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
									}),
									z.null(),
								])
								.optional(),
							syncToGoogleCalendar: z.boolean().nullable().optional(),
							googleIntegrationId: identifier.nullable().optional(),
							googleCalendarId: identifier.nullable().optional(),
						}),
					)
					.min(1)
					.max(20)
					.optional(),
				name: z.string().max(255),
				eventDuration: z.number().int(),
				description: z.string().max(5000).nullable().optional(),
				googleCalendarId: identifier.nullable().optional(),
				googleIntegrationId: identifier.nullable().optional(),
				farOutBookRange: z.number().int().min(0).max(365).nullable().optional(),
				nearestBookRange: z.number().int().nullable().optional(),
				cancellationDeadline: z
					.number()
					.int()
					.max(31536000)
					.nullable()
					.optional(),
				maxParticipants: z.number().int().nullable().optional(),
				startTimeIncrement: z.number().int(),
				bookingBufferTime: z.number().int().nullable().optional(),
				displayTimezoneType: z.enum(['FIXED', 'LOCAL']),
				dateRangeMode: z.enum(['INDEFINITE']),
				eventType: z.enum(['GROUP', 'INDIVIDUAL']).optional(),
				displayTimezone: z.string().max(255).nullable().optional(),
				hostName: z.string().max(255).optional(),
				hostAvatarUrl: z.string().max(2000).nullable().optional(),
				customLogo: z.string().max(2000).nullable().optional(),
				startDate: z.string().nullable().optional(),
				endDate: z.string().nullable().optional(),
				locations: z
					.array(
						z.strictObject({
							locationType: z.enum([
								'PERSONAL',
								'ZOOM',
								'ONLINE_MEETING',
								'PHONE',
								'GOOGLE_MEET',
							]),
							description: z.string().max(500).nullable().optional(),
							meetingLink: z.string().max(500).nullable().optional(),
							phone: z.string().nullable().optional(),
							address: z.string().max(255).nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				maxBookingsPerDay: z.number().int().nullable().optional(),
				useGlobalAvailability: z.boolean(),
				localUserAvailability: z
					.union([
						z.strictObject({
							weeklyDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
							dateSpecificDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
						}),
						z.null(),
					])
					.optional(),
				reminderSettings: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							seconds: z.number().int().min(600),
						}),
					)
					.max(3)
					.nullable()
					.optional(),
				hostMode: z.enum(['SINGLE', 'ROUND_ROBIN']).optional(),
				roundRobinSettings: z
					.union([
						z.strictObject({
							distribution: z
								.enum(['AVAILABILITY', 'EQUAL_DISTRIBUTION'])
								.optional(),
							reschedulePolicy: z.enum(['REASSIGN', 'KEEP_HOST']).optional(),
						}),
						z.null(),
					])
					.optional(),
			}),
			z.strictObject({
				hosts: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							email: z.string().nullable().optional(),
							hostName: z.string().max(255),
							hostAvatarUrl: z.string().max(2000).nullable().optional(),
							priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).nullable().optional(),
							locations: z
								.array(
									z.strictObject({
										locationType: z.enum([
											'PERSONAL',
											'ZOOM',
											'ONLINE_MEETING',
											'PHONE',
											'GOOGLE_MEET',
										]),
										description: z.string().max(500).nullable().optional(),
										meetingLink: z.string().max(500).nullable().optional(),
										phone: z.string().nullable().optional(),
										address: z.string().max(255).nullable().optional(),
									}),
								)
								.min(1),
							useEventAvailability: z.boolean().nullable().optional(),
							customAvailability: z
								.union([
									z.strictObject({
										timezone: z.string().max(255).nullable().optional(),
										weeklyDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
										dateSpecificDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
									}),
									z.null(),
								])
								.optional(),
							syncToGoogleCalendar: z.boolean().nullable().optional(),
							googleIntegrationId: identifier.nullable().optional(),
							googleCalendarId: identifier.nullable().optional(),
						}),
					)
					.min(1)
					.max(20)
					.optional(),
				name: z.string().max(255),
				eventDuration: z.number().int(),
				description: z.string().max(5000).nullable().optional(),
				googleCalendarId: identifier.nullable().optional(),
				googleIntegrationId: identifier.nullable().optional(),
				farOutBookRange: z.number().int(),
				nearestBookRange: z.number().int().nullable().optional(),
				cancellationDeadline: z
					.number()
					.int()
					.max(31536000)
					.nullable()
					.optional(),
				maxParticipants: z.number().int().nullable().optional(),
				startTimeIncrement: z.number().int(),
				bookingBufferTime: z.number().int().nullable().optional(),
				displayTimezoneType: z.enum(['FIXED', 'LOCAL']),
				dateRangeMode: z.enum(['FAR_OUT_BOOK_RANGE']),
				eventType: z.enum(['GROUP', 'INDIVIDUAL']).optional(),
				displayTimezone: z.string().max(255).nullable().optional(),
				hostName: z.string().max(255).optional(),
				hostAvatarUrl: z.string().max(2000).nullable().optional(),
				customLogo: z.string().max(2000).nullable().optional(),
				startDate: z.string().nullable().optional(),
				endDate: z.string().nullable().optional(),
				locations: z
					.array(
						z.strictObject({
							locationType: z.enum([
								'PERSONAL',
								'ZOOM',
								'ONLINE_MEETING',
								'PHONE',
								'GOOGLE_MEET',
							]),
							description: z.string().max(500).nullable().optional(),
							meetingLink: z.string().max(500).nullable().optional(),
							phone: z.string().nullable().optional(),
							address: z.string().max(255).nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				maxBookingsPerDay: z.number().int().nullable().optional(),
				useGlobalAvailability: z.boolean(),
				localUserAvailability: z
					.union([
						z.strictObject({
							weeklyDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
							dateSpecificDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
						}),
						z.null(),
					])
					.optional(),
				reminderSettings: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							seconds: z.number().int().min(600),
						}),
					)
					.max(3)
					.nullable()
					.optional(),
				hostMode: z.enum(['SINGLE', 'ROUND_ROBIN']).optional(),
				roundRobinSettings: z
					.union([
						z.strictObject({
							distribution: z
								.enum(['AVAILABILITY', 'EQUAL_DISTRIBUTION'])
								.optional(),
							reschedulePolicy: z.enum(['REASSIGN', 'KEEP_HOST']).optional(),
						}),
						z.null(),
					])
					.optional(),
			}),
			z.strictObject({
				hosts: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							email: z.string().nullable().optional(),
							hostName: z.string().max(255),
							hostAvatarUrl: z.string().max(2000).nullable().optional(),
							priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).nullable().optional(),
							locations: z
								.array(
									z.strictObject({
										locationType: z.enum([
											'PERSONAL',
											'ZOOM',
											'ONLINE_MEETING',
											'PHONE',
											'GOOGLE_MEET',
										]),
										description: z.string().max(500).nullable().optional(),
										meetingLink: z.string().max(500).nullable().optional(),
										phone: z.string().nullable().optional(),
										address: z.string().max(255).nullable().optional(),
									}),
								)
								.min(1),
							useEventAvailability: z.boolean().nullable().optional(),
							customAvailability: z
								.union([
									z.strictObject({
										timezone: z.string().max(255).nullable().optional(),
										weeklyDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
										dateSpecificDailySettings: z
											.array(
												z.strictObject({
													dayOfWeek: z
														.enum([
															'MONDAY',
															'TUESDAY',
															'WEDNESDAY',
															'THURSDAY',
															'FRIDAY',
															'SATURDAY',
															'SUNDAY',
														])
														.nullable()
														.optional(),
													date: z.string().nullable().optional(),
													startTime: z.number().int(),
													endTime: z.number().int(),
												}),
											)
											.nullable()
											.optional(),
									}),
									z.null(),
								])
								.optional(),
							syncToGoogleCalendar: z.boolean().nullable().optional(),
							googleIntegrationId: identifier.nullable().optional(),
							googleCalendarId: identifier.nullable().optional(),
						}),
					)
					.min(1)
					.max(20)
					.optional(),
				name: z.string().max(255),
				eventDuration: z.number().int(),
				description: z.string().max(5000).nullable().optional(),
				googleCalendarId: identifier.nullable().optional(),
				googleIntegrationId: identifier.nullable().optional(),
				farOutBookRange: z.number().int().min(0).max(365).nullable().optional(),
				nearestBookRange: z.number().int().nullable().optional(),
				cancellationDeadline: z
					.number()
					.int()
					.max(31536000)
					.nullable()
					.optional(),
				maxParticipants: z.number().int().nullable().optional(),
				startTimeIncrement: z.number().int(),
				bookingBufferTime: z.number().int().nullable().optional(),
				displayTimezoneType: z.enum(['FIXED', 'LOCAL']),
				dateRangeMode: z.enum(['RANGE']),
				eventType: z.enum(['GROUP', 'INDIVIDUAL']).optional(),
				displayTimezone: z.string().max(255).nullable().optional(),
				hostName: z.string().max(255).optional(),
				hostAvatarUrl: z.string().max(2000).nullable().optional(),
				customLogo: z.string().max(2000).nullable().optional(),
				startDate: z.string(),
				endDate: z.string(),
				locations: z
					.array(
						z.strictObject({
							locationType: z.enum([
								'PERSONAL',
								'ZOOM',
								'ONLINE_MEETING',
								'PHONE',
								'GOOGLE_MEET',
							]),
							description: z.string().max(500).nullable().optional(),
							meetingLink: z.string().max(500).nullable().optional(),
							phone: z.string().nullable().optional(),
							address: z.string().max(255).nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				maxBookingsPerDay: z.number().int().nullable().optional(),
				useGlobalAvailability: z.boolean(),
				localUserAvailability: z
					.union([
						z.strictObject({
							weeklyDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
							dateSpecificDailySettings: z
								.array(
									z.strictObject({
										dayOfWeek: z
											.enum([
												'MONDAY',
												'TUESDAY',
												'WEDNESDAY',
												'THURSDAY',
												'FRIDAY',
												'SATURDAY',
												'SUNDAY',
											])
											.nullable()
											.optional(),
										date: z.string().nullable().optional(),
										startTime: z.number().int(),
										endTime: z.number().int(),
									}),
								)
								.nullable()
								.optional(),
						}),
						z.null(),
					])
					.optional(),
				reminderSettings: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							seconds: z.number().int().min(600),
						}),
					)
					.max(3)
					.nullable()
					.optional(),
				hostMode: z.enum(['SINGLE', 'ROUND_ROBIN']).optional(),
				roundRobinSettings: z
					.union([
						z.strictObject({
							distribution: z
								.enum(['AVAILABILITY', 'EQUAL_DISTRIBUTION'])
								.optional(),
							reschedulePolicy: z.enum(['REASSIGN', 'KEEP_HOST']).optional(),
						}),
						z.null(),
					])
					.optional(),
			}),
		]),
	}),
	'events.get': z.strictObject({ eventId: segment }),
	'events.delete': z.strictObject({ eventId: segment }),
	'events.update': z.strictObject({
		eventId: segment,
		body: z.strictObject({
			hosts: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						email: z.string().nullable().optional(),
						hostName: z.string().max(255),
						hostAvatarUrl: z.string().max(2000).nullable().optional(),
						priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).nullable().optional(),
						locations: z
							.array(
								z.strictObject({
									locationType: z.enum([
										'PERSONAL',
										'ZOOM',
										'ONLINE_MEETING',
										'PHONE',
										'GOOGLE_MEET',
									]),
									description: z.string().max(500).nullable().optional(),
									meetingLink: z.string().max(500).nullable().optional(),
									phone: z.string().nullable().optional(),
									address: z.string().max(255).nullable().optional(),
								}),
							)
							.min(1),
						useEventAvailability: z.boolean().nullable().optional(),
						customAvailability: z
							.union([
								z.strictObject({
									timezone: z.string().max(255).nullable().optional(),
									weeklyDailySettings: z
										.array(
											z.strictObject({
												dayOfWeek: z
													.enum([
														'MONDAY',
														'TUESDAY',
														'WEDNESDAY',
														'THURSDAY',
														'FRIDAY',
														'SATURDAY',
														'SUNDAY',
													])
													.nullable()
													.optional(),
												date: z.string().nullable().optional(),
												startTime: z.number().int(),
												endTime: z.number().int(),
											}),
										)
										.nullable()
										.optional(),
									dateSpecificDailySettings: z
										.array(
											z.strictObject({
												dayOfWeek: z
													.enum([
														'MONDAY',
														'TUESDAY',
														'WEDNESDAY',
														'THURSDAY',
														'FRIDAY',
														'SATURDAY',
														'SUNDAY',
													])
													.nullable()
													.optional(),
												date: z.string().nullable().optional(),
												startTime: z.number().int(),
												endTime: z.number().int(),
											}),
										)
										.nullable()
										.optional(),
								}),
								z.null(),
							])
							.optional(),
						syncToGoogleCalendar: z.boolean().nullable().optional(),
						googleIntegrationId: identifier.nullable().optional(),
						googleCalendarId: identifier.nullable().optional(),
					}),
				)
				.min(1)
				.max(20)
				.optional(),
			name: z.string().max(255).optional(),
			eventDuration: z.number().int().optional(),
			description: z.string().max(5000).nullable().optional(),
			googleCalendarId: identifier.nullable().optional(),
			googleIntegrationId: identifier.nullable().optional(),
			farOutBookRange: z.number().int().min(0).max(365).nullable().optional(),
			nearestBookRange: z.number().int().nullable().optional(),
			cancellationDeadline: z
				.number()
				.int()
				.max(31536000)
				.nullable()
				.optional(),
			maxParticipants: z.number().int().nullable().optional(),
			startTimeIncrement: z.number().int().optional(),
			bookingBufferTime: z.number().int().nullable().optional(),
			displayTimezoneType: z.enum(['FIXED', 'LOCAL']).optional(),
			dateRangeMode: z
				.enum(['FAR_OUT_BOOK_RANGE', 'RANGE', 'INDEFINITE'])
				.optional(),
			displayTimezone: z.string().max(255).nullable().optional(),
			hostName: z.string().max(255).optional(),
			hostAvatarUrl: z.string().max(2000).nullable().optional(),
			customLogo: z.string().max(2000).nullable().optional(),
			startDate: z.string().nullable().optional(),
			endDate: z.string().nullable().optional(),
			locations: z
				.array(
					z.strictObject({
						locationType: z.enum([
							'PERSONAL',
							'ZOOM',
							'ONLINE_MEETING',
							'PHONE',
							'GOOGLE_MEET',
						]),
						description: z.string().max(500).nullable().optional(),
						meetingLink: z.string().max(500).nullable().optional(),
						phone: z.string().nullable().optional(),
						address: z.string().max(255).nullable().optional(),
					}),
				)
				.min(1)
				.optional(),
			maxBookingsPerDay: z.number().int().nullable().optional(),
			useGlobalAvailability: z.boolean().optional(),
			localUserAvailability: z
				.union([
					z.strictObject({
						weeklyDailySettings: z
							.array(
								z.strictObject({
									dayOfWeek: z
										.enum([
											'MONDAY',
											'TUESDAY',
											'WEDNESDAY',
											'THURSDAY',
											'FRIDAY',
											'SATURDAY',
											'SUNDAY',
										])
										.nullable()
										.optional(),
									date: z.string().nullable().optional(),
									startTime: z.number().int(),
									endTime: z.number().int(),
								}),
							)
							.nullable()
							.optional(),
						dateSpecificDailySettings: z
							.array(
								z.strictObject({
									dayOfWeek: z
										.enum([
											'MONDAY',
											'TUESDAY',
											'WEDNESDAY',
											'THURSDAY',
											'FRIDAY',
											'SATURDAY',
											'SUNDAY',
										])
										.nullable()
										.optional(),
									date: z.string().nullable().optional(),
									startTime: z.number().int(),
									endTime: z.number().int(),
								}),
							)
							.nullable()
							.optional(),
					}),
					z.null(),
				])
				.optional(),
			reminderSettings: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						seconds: z.number().int().min(600),
					}),
				)
				.max(3)
				.nullable()
				.optional(),
			hostMode: z.enum(['SINGLE', 'ROUND_ROBIN']).optional(),
			roundRobinSettings: z
				.strictObject({
					distribution: z
						.enum(['AVAILABILITY', 'EQUAL_DISTRIBUTION'])
						.optional(),
					reschedulePolicy: z.enum(['REASSIGN', 'KEEP_HOST']).optional(),
				})
				.optional(),
		}),
	}),
	'events.editDetails': z.strictObject({
		eventId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'availability.get': z.strictObject({}),
	'availability.create': z.strictObject({
		body: z.strictObject({
			weeklyDailySettings: z
				.array(
					z.strictObject({
						dayOfWeek: z
							.enum([
								'MONDAY',
								'TUESDAY',
								'WEDNESDAY',
								'THURSDAY',
								'FRIDAY',
								'SATURDAY',
								'SUNDAY',
							])
							.nullable()
							.optional(),
						date: z.string().nullable().optional(),
						startTime: z.number().int(),
						endTime: z.number().int(),
					}),
				)
				.nullable()
				.optional(),
			dateSpecificDailySettings: z
				.array(
					z.strictObject({
						dayOfWeek: z
							.enum([
								'MONDAY',
								'TUESDAY',
								'WEDNESDAY',
								'THURSDAY',
								'FRIDAY',
								'SATURDAY',
								'SUNDAY',
							])
							.nullable()
							.optional(),
						date: z.string().nullable().optional(),
						startTime: z.number().int(),
						endTime: z.number().int(),
					}),
				)
				.nullable()
				.optional(),
			unavailabilityRanges: z
				.array(z.strictObject({ startDate: z.string(), endDate: z.string() }))
				.nullable()
				.optional(),
		}),
	}),
	'availability.update': z.strictObject({
		body: z.strictObject({
			weeklyDailySettings: z
				.array(
					z.strictObject({
						dayOfWeek: z
							.enum([
								'MONDAY',
								'TUESDAY',
								'WEDNESDAY',
								'THURSDAY',
								'FRIDAY',
								'SATURDAY',
								'SUNDAY',
							])
							.nullable()
							.optional(),
						date: z.string().nullable().optional(),
						startTime: z.number().int(),
						endTime: z.number().int(),
					}),
				)
				.nullable()
				.optional(),
			dateSpecificDailySettings: z
				.array(
					z.strictObject({
						dayOfWeek: z
							.enum([
								'MONDAY',
								'TUESDAY',
								'WEDNESDAY',
								'THURSDAY',
								'FRIDAY',
								'SATURDAY',
								'SUNDAY',
							])
							.nullable()
							.optional(),
						date: z.string().nullable().optional(),
						startTime: z.number().int(),
						endTime: z.number().int(),
					}),
				)
				.nullable()
				.optional(),
			unavailabilityRanges: z
				.array(z.strictObject({ startDate: z.string(), endDate: z.string() }))
				.nullable()
				.optional(),
		}),
	}),
	'communities.list': z.strictObject({
		query: z.string().optional(),
		domainId: identifier.optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'communities.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255),
			path: z.string().max(32),
			domainId: identifier,
			imagePath: z.string().max(255).nullable().optional(),
			private: z.boolean(),
			autoPostsApproval: z.boolean(),
		}),
	}),
	'memberships.create': z.strictObject({
		communityId: segment,
		body: z.strictObject({ contactId: identifier }),
	}),
	'memberships.list': z.strictObject({
		community: z.number().int().optional(),
		contact: z.number().int().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'memberships.delete': z.strictObject({ id: segment }),
	'communities.get': z.strictObject({ id: segment }),
	'communities.delete': z.strictObject({ id: segment }),
	'communities.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().max(255).optional(),
			path: z.string().max(32).optional(),
			domainId: identifier.optional(),
			private: z.boolean().optional(),
			imagePath: z.string().max(255).nullable().optional(),
			autoPostsApproval: z.boolean().optional(),
		}),
	}),
	'communities.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({ name: z.string().optional() })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'topics.list': z.strictObject({
		communityId: segment,
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
	}),
	'topics.create': z.strictObject({
		communityId: segment,
		body: z.strictObject({
			name: z.string().max(255),
			path: z.string().max(32),
		}),
	}),
	'topics.get': z.strictObject({ topicId: segment }),
	'topics.delete': z.strictObject({ topicId: segment }),
	'topics.update': z.strictObject({
		topicId: segment,
		body: z.union([
			z.strictObject({
				name: z.string().max(255),
				path: z.string().max(32).optional(),
			}),
			z.strictObject({
				name: z.string().max(255).optional(),
				path: z.string().max(32),
			}),
		]),
	}),
	'posts.list': z.strictObject({
		communityId: segment,
		query: z.string().optional(),
		status: z
			.enum(['published', 'pending', 'scheduled', 'declined'])
			.optional(),
		topicId: identifier.optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'posts.create': z.strictObject({
		communityId: segment,
		body: z.strictObject({
			requests: z
				.array(
					z.strictObject({
						topicId: identifier,
						title: z.string(),
						path: z.string().max(32),
						content: z.string(),
						scheduledTo: z.string().nullable().optional(),
					}),
				)
				.min(1)
				.max(20),
		}),
	}),
	'posts.get': z.strictObject({ postId: segment }),
	'posts.delete': z.strictObject({ postId: segment }),
	'posts.update': z.strictObject({
		postId: segment,
		body: z.union([
			z.strictObject({
				topicId: identifier,
				title: z.string().optional(),
				path: z.string().optional(),
				content: z.string().optional(),
			}),
			z.strictObject({
				topicId: identifier.optional(),
				title: z.string(),
				path: z.string().optional(),
				content: z.string().optional(),
			}),
			z.strictObject({
				topicId: identifier.optional(),
				title: z.string().optional(),
				path: z.string(),
				content: z.string().optional(),
			}),
			z.strictObject({
				topicId: identifier.optional(),
				title: z.string().optional(),
				path: z.string().optional(),
				content: z.string(),
			}),
		]),
	}),
	'posts.pin': z.strictObject({ postId: segment, source: segment }),
	'posts.unpin': z.strictObject({ postId: segment, source: segment }),
	'posts.publish': z.strictObject({ postId: segment }),
	'attachments.create': z.strictObject({
		body: z.strictObject({
			requests: z
				.array(
					z.union([
						z.strictObject({
							postId: identifier,
							type: z.enum([
								'image_upload',
								'video_upload',
								'audio_upload',
								'document_upload',
							]),
							dataFileId: identifier,
							url: z.null().optional(),
							previewUrl: z.null().optional(),
							position: z.number().int().min(1).optional(),
						}),
						z.strictObject({
							postId: identifier,
							type: z.enum(['image_link', 'video_link', 'gif_link']),
							dataFileId: z.null().optional(),
							url: z.string(),
							previewUrl: z.string().max(1000).nullable().optional(),
							position: z.number().int().min(1).optional(),
						}),
					]),
				)
				.min(1)
				.max(20),
		}),
	}),
	'attachments.delete': z.strictObject({ attachmentId: segment }),
	'attachments.update': z.strictObject({
		attachmentId: segment,
		body: z.union([
			z.strictObject({
				type: z
					.enum([
						'image_upload',
						'image_link',
						'video_upload',
						'video_link',
						'gif_link',
						'audio_upload',
						'document_upload',
					])
					.optional(),
				dataFileId: identifier.nullable().optional(),
				url: z.string().max(1000).nullable().optional(),
				previewUrl: z.string().max(1000).nullable().optional(),
				position: z.number().int().min(1),
			}),
			z.strictObject({
				type: z.enum([
					'image_upload',
					'video_upload',
					'audio_upload',
					'document_upload',
				]),
				dataFileId: identifier,
				url: z.null().optional(),
				previewUrl: z.null().optional(),
				position: z.number().int().min(1).optional(),
			}),
			z.strictObject({
				type: z.enum(['image_link', 'video_link', 'gif_link']),
				dataFileId: z.null().optional(),
				url: z.string(),
				previewUrl: z.string().max(1000).nullable().optional(),
				position: z.number().int().min(1).optional(),
			}),
		]),
	}),
	'attachments.list': z.strictObject({ postId: segment }),
	'contacts.list': z.strictObject({
		email: z.string().optional(),
		tags: z.string().optional(),
		bounced: z.boolean().optional(),
		unsubscribed: z.boolean().optional(),
		needsConfirmation: z.boolean().optional(),
		registeredBefore: z.string().optional(),
		registeredAfter: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			email: z.string(),
			locale: z
				.enum([
					'en',
					'fr',
					'es',
					'it',
					'pt',
					'de',
					'nl',
					'ru',
					'jp',
					'tr',
					'ar',
					'zh',
					'sv',
					'ro',
					'cs',
					'hu',
					'sk',
					'dk',
					'id',
					'pl',
					'el',
					'sr',
					'hi',
					'no',
					'th',
					'sq',
					'sl',
					'ua',
				])
				.nullable()
				.optional(),
			fields: z
				.array(
					z.strictObject({
						slug: z.string().optional(),
						value: z.string().nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.get': z.strictObject({ id: segment }),
	'contacts.delete': z.strictObject({ id: segment }),
	'contacts.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			locale: z
				.enum([
					'en',
					'fr',
					'es',
					'it',
					'pt',
					'de',
					'nl',
					'ru',
					'jp',
					'tr',
					'ar',
					'zh',
					'sv',
					'ro',
					'cs',
					'hu',
					'sk',
					'dk',
					'id',
					'pl',
					'el',
					'sr',
					'hi',
					'no',
					'th',
					'sq',
					'sl',
					'ua',
				])
				.nullable()
				.optional(),
			fields: z
				.array(
					z.strictObject({
						slug: z.string().optional(),
						value: z.string().nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.addTag': z.strictObject({
		id: segment,
		body: z.strictObject({ tagId: identifier }),
	}),
	'contacts.removeTag': z.strictObject({ id: segment, tagId: segment }),
	'contactFields.list': z.strictObject({}),
	'contactFields.create': z.strictObject({
		body: z.strictObject({ fieldName: z.string().max(255), slug: z.string() }),
	}),
	'contactFields.delete': z.strictObject({ slug: segment }),
	'contactFields.update': z.strictObject({
		slug: segment,
		body: z.strictObject({ fieldName: z.string().max(255) }),
	}),
	'domains.list': z.strictObject({
		query: z.string().optional(),
		workableOnly: z.boolean().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'files.list': z.strictObject({
		query: z.string().optional(),
		types: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'funnelSteps.get': z.strictObject({ id: segment }),
	'funnels.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'funnels.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			funnelType: z.enum(['optin', 'sales', 'webinar']).optional(),
			locale: z
				.enum([
					'fr',
					'en',
					'es',
					'it',
					'pt',
					'de',
					'nl',
					'ru',
					'jp',
					'tr',
					'ar',
					'zh',
					'sv',
					'ro',
					'cs',
					'hu',
					'sk',
					'dk',
					'id',
					'pl',
					'el',
					'sr',
					'hi',
					'no',
					'th',
					'sq',
					'sl',
					'ua',
				])
				.nullable()
				.optional(),
		}),
	}),
	'funnelSteps.list': z.strictObject({
		funnelId: segment,
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'funnelSteps.create': z.strictObject({
		funnelId: segment,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'squeeze',
				'opt_in_thank_you_page',
				'link_in_bio',
				'info_page',
				'inline',
				'popup',
				'upsell',
				'downsell',
				'offer-form',
				'contact_us_page',
				'order_thank_you_page',
				'sales_page',
				'webinar_registration',
				'webinar_thank_you',
				'webinar_session',
			]),
			locale: z
				.enum([
					'fr',
					'en',
					'es',
					'it',
					'pt',
					'de',
					'nl',
					'ru',
					'jp',
					'tr',
					'ar',
					'zh',
					'sv',
					'ro',
					'cs',
					'hu',
					'sk',
					'dk',
					'id',
					'pl',
					'el',
					'sr',
					'hi',
					'no',
					'th',
					'sq',
					'sl',
					'ua',
				])
				.nullable()
				.optional(),
		}),
	}),
	'funnels.get': z.strictObject({ id: segment }),
	'funnelSteps.listAll': z.strictObject({
		query: z.string().optional(),
		funnelId: identifier.optional(),
		types: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'funnelSteps.move': z.strictObject({
		id: segment,
		body: z.strictObject({ position: z.number().int().min(1) }),
	}),
	'guides.funnels': z.strictObject({}),
	'newsletters.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'newsletters.create': z.strictObject({
		body: z.strictObject({
			content: z.strictObject({
				subject: z.string().max(255),
				previewText: z.string().max(140).nullable().optional(),
				editorType: z.enum(['classic', 'visual']).optional(),
				bodyHtml: z.string().nullable().optional(),
				bodyJson: z.array(z.string()).nullable().optional(),
				senderEmail: z.string().nullable().optional(),
				senderName: z.string().nullable().optional(),
			}),
		}),
	}),
	'newsletters.get': z.strictObject({ id: segment }),
	'newsletters.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			content: z.strictObject({
				subject: z.string().max(255).optional(),
				previewText: z.string().max(140).nullable().optional(),
				editorType: z.enum(['classic', 'visual']).optional(),
				bodyHtml: z.string().nullable().optional(),
				bodyJson: z.array(z.string()).nullable().optional(),
				senderEmail: z.string().optional(),
				senderName: z.string().optional(),
			}),
		}),
	}),
	'newsletters.delete': z.strictObject({ id: segment }),
	'campaignSteps.get': z.strictObject({ id: segment }),
	'campaignSteps.delete': z.strictObject({ id: segment }),
	'campaignSteps.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			comment: z.string().nullable().optional(),
			content: z
				.strictObject({
					subject: z.string().max(255).optional(),
					previewText: z.string().max(140).nullable().optional(),
					editorType: z.enum(['classic', 'visual']).optional(),
					bodyHtml: z.string().nullable().optional(),
					bodyJson: z.record(z.string(), z.json()).nullable().optional(),
					senderEmail: z.string().optional(),
					senderName: z.string().optional(),
				})
				.optional(),
			activation: z
				.union([
					z.strictObject({
						afterStepId: identifier.nullable().optional(),
						delay: z
							.union([
								z.strictObject({
									value: z.number().int(),
									unit: z.enum(['minute', 'hour', 'day']),
								}),
								z.null(),
							])
							.optional(),
						sendAtLocalTime: z.string().nullable().optional(),
						skipWeekdays: z
							.array(
								z.enum([
									'monday',
									'tuesday',
									'wednesday',
									'thursday',
									'friday',
									'saturday',
									'sunday',
								]),
							)
							.optional(),
					}),
					z.null(),
				])
				.optional(),
		}),
	}),
	'campaignSteps.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({ comment: z.string().optional() })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'campaigns.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'campaigns.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255),
			senderEmail: z.string().max(255).nullable().optional(),
			description: z.string().max(2000).nullable().optional(),
		}),
	}),
	'campaignSteps.list': z.strictObject({ campaignId: segment }),
	'campaignSteps.create': z.strictObject({
		campaignId: segment,
		body: z.strictObject({
			comment: z.string().max(1000).nullable().optional(),
			content: z.strictObject({
				subject: z.string().max(255),
				previewText: z.string().max(140).nullable().optional(),
				editorType: z.enum(['classic', 'visual']).optional(),
				bodyHtml: z.string().nullable().optional(),
				bodyJson: z.record(z.string(), z.json()).nullable().optional(),
				senderEmail: z.string().nullable().optional(),
				senderName: z.string().nullable().optional(),
			}),
			activation: z
				.union([
					z.strictObject({
						afterStepId: identifier.nullable(),
						delay: z
							.union([
								z.strictObject({
									value: z.number().int(),
									unit: z.enum(['minute', 'hour', 'day']),
								}),
								z.null(),
							])
							.optional(),
						sendAtLocalTime: z.string().nullable().optional(),
						skipWeekdays: z
							.array(
								z.enum([
									'monday',
									'tuesday',
									'wednesday',
									'thursday',
									'friday',
									'saturday',
									'sunday',
								]),
							)
							.optional(),
					}),
					z.null(),
				])
				.optional(),
		}),
	}),
	'campaigns.get': z.strictObject({ id: segment }),
	'campaigns.delete': z.strictObject({ id: segment }),
	'campaigns.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			senderEmail: z.string().optional(),
			description: z.string().max(2000).nullable().optional(),
		}),
	}),
	'newsletters.getExcludedTags': z.strictObject({
		id: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'newsletters.replaceExcludedTags': z.strictObject({
		id: segment,
		body: z.strictObject({ tagIds: z.array(z.number().int().min(1)) }),
	}),
	'newsletters.getIncludedTags': z.strictObject({
		id: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'newsletters.replaceIncludedTags': z.strictObject({
		id: segment,
		body: z.strictObject({ tagIds: z.array(z.number().int().min(1)) }),
	}),
	'newsletters.getSchedule': z.strictObject({ id: segment }),
	'newsletters.schedule': z.strictObject({
		id: segment,
		body: z.strictObject({ scheduledAt: z.string().nullable() }),
	}),
	'newsletters.send': z.strictObject({ id: segment }),
	'newsletters.sendTest': z.strictObject({
		id: segment,
		body: z.strictObject({ testRecipientEmail: z.string().nullable() }),
	}),
	'campaignSteps.sendTest': z.strictObject({
		id: segment,
		body: z.strictObject({ testRecipientEmail: z.string().nullable() }),
	}),
	'automationEmails.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'automationEmails.create': z.strictObject({
		body: z.strictObject({
			content: z.strictObject({
				subject: z.string().max(255),
				previewText: z.string().max(140).nullable().optional(),
				editorType: z.enum(['classic', 'visual']).optional(),
				bodyHtml: z.string().nullable().optional(),
				bodyJson: z.record(z.string(), z.json()).nullable().optional(),
				senderEmail: z.string().nullable().optional(),
				senderName: z.string().nullable().optional(),
			}),
		}),
	}),
	'addressedEmails.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'addressedEmails.create': z.strictObject({
		body: z.strictObject({
			recipientAddress: z.string(),
			content: z.strictObject({
				subject: z.string().max(255),
				previewText: z.string().max(140).nullable().optional(),
				editorType: z.enum(['classic', 'visual']).optional(),
				bodyHtml: z.string().nullable().optional(),
				bodyJson: z.record(z.string(), z.json()).nullable().optional(),
				senderEmail: z.string().nullable().optional(),
				senderName: z.string().nullable().optional(),
			}),
		}),
	}),
	'addressedEmails.get': z.strictObject({ id: segment }),
	'addressedEmails.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			recipientAddress: z.string().optional(),
			content: z
				.strictObject({
					subject: z.string().max(255).optional(),
					previewText: z.string().max(140).nullable().optional(),
					editorType: z.enum(['classic', 'visual']).optional(),
					bodyHtml: z.string().nullable().optional(),
					bodyJson: z.record(z.string(), z.json()).nullable().optional(),
					senderEmail: z.string().optional(),
					senderName: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'automationEmails.get': z.strictObject({ id: segment }),
	'automationEmails.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			content: z
				.strictObject({
					subject: z.string().max(255).optional(),
					previewText: z.string().max(140).nullable().optional(),
					editorType: z.enum(['classic', 'visual']).optional(),
					bodyHtml: z.string().nullable().optional(),
					bodyJson: z.record(z.string(), z.json()).nullable().optional(),
					senderEmail: z.string().optional(),
					senderName: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'automationEmails.statistics': z.strictObject({ id: segment }),
	'campaignSteps.statistics': z.strictObject({ id: segment }),
	'newsletters.statistics': z.strictObject({ id: segment }),
	'automationEmails.listStatistics': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'automationEmails.summary': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
	}),
	'campaignSteps.listStatistics': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'campaignSteps.summary': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
	}),
	'newsletters.listStatistics': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'newsletters.summary': z.strictObject({
		dateFrom: z.string(),
		dateTo: z.string(),
	}),
	'automationEmails.recipients': z.strictObject({
		id: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
		isOpened: z.boolean().optional(),
		isClicked: z.boolean().optional(),
		isBounced: z.boolean().optional(),
		isSpamReported: z.boolean().optional(),
		'contactIds[]': z.array(z.number().int()).max(100).optional(),
	}),
	'campaignSteps.recipients': z.strictObject({
		id: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
		isOpened: z.boolean().optional(),
		isClicked: z.boolean().optional(),
		isBounced: z.boolean().optional(),
		isSpamReported: z.boolean().optional(),
		'contactIds[]': z.array(z.number().int()).max(100).optional(),
	}),
	'newsletters.recipients': z.strictObject({
		id: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
		isOpened: z.boolean().optional(),
		isClicked: z.boolean().optional(),
		isBounced: z.boolean().optional(),
		isSpamReported: z.boolean().optional(),
		'contactIds[]': z.array(z.number().int()).max(100).optional(),
	}),
	'guides.emailTemplate': z.strictObject({}),
	'guides.emailHtml': z.strictObject({}),
	'guides.emailSchema': z.strictObject({}),
	'pages.replaceContent': z.strictObject({
		id: segment,
		body: z.strictObject({
			aiContentSchema: z.record(z.string(), z.string()).nullable(),
		}),
	}),
	'pages.previewTemplate': z.strictObject({
		body: z.strictObject({
			type: z.enum([
				'squeeze',
				'opt_in_thank_you_page',
				'link_in_bio',
				'info_page',
				'inline',
				'popup',
				'sales_page',
				'upsell',
				'downsell',
				'offer-form',
				'contact_us_page',
				'order_thank_you_page',
				'webinar_registration',
				'webinar_thank_you',
				'webinar_session',
				'lecture',
			]),
			templateSet: z.string().min(1).nullable().optional(),
		}),
	}),
	'pages.applyTemplate': z.strictObject({
		pageId: segment,
		body: z.strictObject({
			templateId: identifier,
			placeholders: z.record(z.string(), z.string()),
		}),
	}),
	'guides.themeSchema': z.strictObject({
		type: z.enum([
			'squeeze',
			'opt_in_thank_you_page',
			'link_in_bio',
			'info_page',
			'inline',
			'sales_page',
			'upsell',
			'downsell',
			'offer-form',
			'contact_us_page',
			'order_thank_you_page',
			'webinar_registration',
			'webinar_thank_you',
			'webinar_session',
		]),
		colorSeed: z.string().optional(),
		fontSeed: z.string().optional(),
		cornersSeed: z.string().optional(),
	}),
	'guides.pageContent': z.strictObject({
		type: z.enum([
			'squeeze',
			'opt_in_thank_you_page',
			'link_in_bio',
			'info_page',
			'inline',
			'popup',
			'sales_page',
			'upsell',
			'downsell',
			'offer-form',
			'contact_us_page',
			'order_thank_you_page',
			'webinar_registration',
			'webinar_thank_you',
			'webinar_session',
			'lecture',
		]),
		version: z.enum(['1', '2']).optional(),
	}),
	'guides.pageEditing': z.strictObject({}),
	'guides.pageSchema': z.strictObject({
		type: z.enum([
			'squeeze',
			'opt_in_thank_you_page',
			'link_in_bio',
			'info_page',
			'inline',
			'popup',
			'sales_page',
			'upsell',
			'downsell',
			'offer-form',
			'contact_us_page',
			'order_thank_you_page',
			'webinar_registration',
			'webinar_thank_you',
			'webinar_session',
			'lecture',
		]),
		version: z.enum(['1', '2']).optional(),
	}),
	'guides.pageTemplate': z.strictObject({
		funnelStepType: z.enum([
			'squeeze',
			'opt_in_thank_you_page',
			'link_in_bio',
			'info_page',
			'inline',
			'popup',
			'upsell',
			'downsell',
			'offer-form',
			'contact_us_page',
			'order_thank_you_page',
			'sales_page',
			'webinar_registration',
			'webinar_thank_you',
			'webinar_session',
		]),
		templateSet: z.string().min(1).optional(),
	}),
	'coupons.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'coupons.create': z.strictObject({
		body: z.strictObject({
			innerName: z.string(),
			code: z.string(),
			discountAmount: z.number(),
			discountType: z.enum(['fixed', 'percent']),
			expirationDate: z.string().nullable().optional(),
			limitOfUse: z.number().int().nullable().optional(),
			currency: z.enum([
				'aud',
				'cad',
				'dkk',
				'eur',
				'hkd',
				'ils',
				'jpy',
				'mxn',
				'nzd',
				'nok',
				'php',
				'pln',
				'gbp',
				'rub',
				'sgd',
				'sek',
				'chf',
				'thb',
				'usd',
				'brl',
				'inr',
				'myr',
				'czk',
				'ron',
				'aed',
				'huf',
				'cop',
				'xaf',
				'clp',
				'egp',
				'ghs',
				'gnf',
				'kes',
				'mwk',
				'mad',
				'ngn',
				'rwf',
				'sll',
				'std',
				'zar',
				'tzs',
				'ugx',
				'xof',
				'zmw',
				'bgn',
				'isk',
				'try',
				'ars',
				'sar',
				'idr',
				'lkr',
				'cny',
				'rsd',
				'uah',
				'all',
				'vnd',
				'pen',
				'twd',
			]),
		}),
	}),
	'coupons.get': z.strictObject({ id: segment }),
	'coupons.delete': z.strictObject({ id: segment }),
	'coupons.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			innerName: z.string().optional(),
			expirationDate: z.string().nullable().optional(),
			limitOfUse: z.number().int().nullable().optional(),
		}),
	}),
	'coupons.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({ innerName: z.string().optional() })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'pricePlans.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'pricePlans.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			innerName: z.string(),
			statementDescriptor: z.string(),
			statementDescriptorKatakana: z.string().nullable().optional(),
			type: z.enum(['one_shot', 'subscription', 'limited_subscription']),
			amount: z.number().int().max(2147483647),
			currency: z.enum([
				'aud',
				'cad',
				'dkk',
				'eur',
				'hkd',
				'ils',
				'jpy',
				'mxn',
				'nzd',
				'nok',
				'php',
				'pln',
				'gbp',
				'rub',
				'sgd',
				'sek',
				'chf',
				'thb',
				'usd',
				'brl',
				'inr',
				'myr',
				'czk',
				'ron',
				'aed',
				'huf',
				'cop',
				'xaf',
				'clp',
				'egp',
				'ghs',
				'gnf',
				'kes',
				'mwk',
				'mad',
				'ngn',
				'rwf',
				'sll',
				'std',
				'zar',
				'tzs',
				'ugx',
				'xof',
				'zmw',
				'bgn',
				'isk',
				'try',
				'ars',
				'sar',
				'idr',
				'lkr',
				'cny',
				'rsd',
				'uah',
				'all',
				'vnd',
				'pen',
				'twd',
			]),
			recurringOptions: z
				.union([
					z.strictObject({
						trialPeriod: z.number().int().optional(),
						trialInterval: z.enum(['day', 'week', 'month', 'year']).optional(),
						interval: z.enum(['day', 'week', 'month', 'year']),
						intervalCount: z.number().int().optional(),
						limitOfPayments: z.number().int().nullable().optional(),
					}),
					z.null(),
				])
				.optional(),
			category: z.enum(['digital', 'physical', 'whitelabel']).optional(),
			taxBehavior: z.enum(['exclusive', 'inclusive']).optional(),
		}),
	}),
	'pricePlans.get': z.strictObject({ id: segment }),
	'pricePlans.delete': z.strictObject({ id: segment }),
	'pricePlans.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			innerName: z.string().optional(),
			statementDescriptor: z.string().optional(),
			statementDescriptorKatakana: z.string().nullable().optional(),
		}),
	}),
	'digitalProducts.list': z.strictObject({
		currency: z
			.enum([
				'aud',
				'cad',
				'dkk',
				'eur',
				'hkd',
				'ils',
				'jpy',
				'mxn',
				'nzd',
				'nok',
				'php',
				'pln',
				'gbp',
				'rub',
				'sgd',
				'sek',
				'chf',
				'thb',
				'usd',
				'brl',
				'inr',
				'myr',
				'czk',
				'ron',
				'aed',
				'huf',
				'cop',
				'xaf',
				'clp',
				'egp',
				'ghs',
				'gnf',
				'kes',
				'mwk',
				'mad',
				'ngn',
				'rwf',
				'sll',
				'std',
				'zar',
				'tzs',
				'ugx',
				'xof',
				'zmw',
				'bgn',
				'isk',
				'try',
				'ars',
				'sar',
				'idr',
				'lkr',
				'cny',
				'rsd',
				'uah',
				'all',
				'vnd',
				'pen',
				'twd',
			])
			.optional(),
		source: z.enum(['digital-store', 'funnel', 'Whitelabel']).optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'digitalProducts.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			source: z.enum(['digital-store', 'funnel', 'Whitelabel']),
			resources: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['membership_course']),
							modules: z.array(z.json()).min(1),
							value: z.string().nullable().optional(),
							courseId: identifier,
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z.enum([
								'partial_access',
								'partial_dripping_access',
							]),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['membership_course']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier,
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z.enum(['full_access', 'dripping_content']),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['membership_course_bundle']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier,
							enrollmentAccessType: z.enum([
								'full_access',
								'partial_access',
								'dripping_content',
								'partial_dripping_access',
							]),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['systemeio_tag']),
							modules: z.array(z.number().int()).optional(),
							value: z.string(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['booking_event']),
							modules: z.array(z.number().int()).optional(),
							value: z.string(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['downloadable_file']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['community_access']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
					]),
				)
				.optional(),
			pricePlans: z.array(z.number().int()).optional(),
			confirmationEmailId: identifier.nullable().optional(),
		}),
	}),
	'digitalProducts.get': z.strictObject({ id: segment }),
	'digitalProducts.delete': z.strictObject({ id: segment }),
	'digitalProducts.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			resources: z
				.array(
					z.union([
						z.strictObject({
							type: z.enum(['membership_course']),
							modules: z.array(z.json()).min(1),
							value: z.string().nullable().optional(),
							courseId: identifier,
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z.enum([
								'partial_access',
								'partial_dripping_access',
							]),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['membership_course']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier,
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z.enum(['full_access', 'dripping_content']),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['membership_course_bundle']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier,
							enrollmentAccessType: z.enum([
								'full_access',
								'partial_access',
								'dripping_content',
								'partial_dripping_access',
							]),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['systemeio_tag']),
							modules: z.array(z.number().int()).optional(),
							value: z.string(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['booking_event']),
							modules: z.array(z.number().int()).optional(),
							value: z.string(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['downloadable_file']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
						z.strictObject({
							type: z.enum(['community_access']),
							modules: z.array(z.number().int()).optional(),
							value: z.string().nullable().optional(),
							courseId: identifier.nullable().optional(),
							courseBundleId: identifier.nullable().optional(),
							enrollmentAccessType: z
								.enum([
									'full_access',
									'partial_access',
									'dripping_content',
									'partial_dripping_access',
								])
								.nullable()
								.optional(),
							enrollmentDrippingAccessCourseId: identifier
								.nullable()
								.optional(),
							expirationPeriod: z.number().int().nullable().optional(),
							accessFrom: z.string().nullable().optional(),
							dataFileId: identifier.nullable().optional(),
						}),
					]),
				)
				.optional(),
			pricePlans: z.array(z.number().int()).optional(),
			confirmationEmailId: identifier.nullable().optional(),
		}),
	}),
	'digitalProducts.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({ name: z.string().optional() })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'offers.create': z.strictObject({
		body: z.strictObject({
			affiliateCommission: z.number().int(),
			payoutDelay: z.number().int(),
			bumps: z.array(
				z.strictObject({
					digitalProductId: identifier.nullable(),
					physicalProductId: identifier.nullable(),
				}),
			),
			digitalProductId: identifier.nullable(),
			physicalProductId: identifier.nullable(),
			coupons: z.array(z.number().int()),
			saleLimit: z.number().int().nullable(),
			saleLimitFunnelStepRedirectId: identifier.nullable(),
		}),
	}),
	'offers.get': z.strictObject({ id: segment }),
	'offers.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			affiliateCommission: z.number().int().optional(),
			payoutDelay: z.number().int().optional(),
			bumps: z
				.array(
					z.strictObject({
						digitalProductId: identifier.nullable(),
						physicalProductId: identifier.nullable(),
					}),
				)
				.optional(),
			digitalProductId: identifier.nullable().optional(),
			physicalProductId: identifier.nullable().optional(),
			coupons: z.array(z.number().int()).optional(),
			saleLimit: z.number().int().nullable().optional(),
			saleLimitFunnelStepRedirectId: identifier.nullable().optional(),
		}),
	}),
	'physicalProducts.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'physicalProducts.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			tax: z.number(),
			sku: z.string(),
			currency: z.enum([
				'aud',
				'cad',
				'dkk',
				'eur',
				'hkd',
				'ils',
				'jpy',
				'mxn',
				'nzd',
				'nok',
				'php',
				'pln',
				'gbp',
				'rub',
				'sgd',
				'sek',
				'chf',
				'thb',
				'usd',
				'brl',
				'inr',
				'myr',
				'czk',
				'ron',
				'aed',
				'huf',
				'cop',
				'xaf',
				'clp',
				'egp',
				'ghs',
				'gnf',
				'kes',
				'mwk',
				'mad',
				'ngn',
				'rwf',
				'sll',
				'std',
				'zar',
				'tzs',
				'ugx',
				'xof',
				'zmw',
				'bgn',
				'isk',
				'try',
				'ars',
				'sar',
				'idr',
				'lkr',
				'cny',
				'rsd',
				'uah',
				'all',
				'vnd',
				'pen',
				'twd',
			]),
			price: z.number().int(),
			weight: z.number().int(),
			taxBehavior: z.enum(['exclusive', 'inclusive']).optional(),
			description: z.string().nullable().optional(),
			limitStock: z.boolean().optional(),
			stock: z.number().int().nullable().optional(),
			shippingFeesDisabled: z.boolean().optional(),
			images: z.array(z.number().int()).optional(),
			options: z
				.array(
					z.strictObject({
						name: z.string(),
						optionValues: z
							.array(z.strictObject({ value: z.string() }))
							.optional(),
					}),
				)
				.optional(),
			productVariants: z
				.array(
					z.strictObject({
						sku: z.string(),
						price: z.number().int().nullable().optional(),
						imageId: identifier.nullable().optional(),
						stock: z.number().int().nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'physicalProducts.get': z.strictObject({ id: segment }),
	'physicalProducts.delete': z.strictObject({ id: segment }),
	'physicalProducts.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			tax: z.number().optional(),
			taxBehavior: z.enum(['exclusive', 'inclusive']).optional(),
			sku: z.string().optional(),
			currency: z
				.enum([
					'aud',
					'cad',
					'dkk',
					'eur',
					'hkd',
					'ils',
					'jpy',
					'mxn',
					'nzd',
					'nok',
					'php',
					'pln',
					'gbp',
					'rub',
					'sgd',
					'sek',
					'chf',
					'thb',
					'usd',
					'brl',
					'inr',
					'myr',
					'czk',
					'ron',
					'aed',
					'huf',
					'cop',
					'xaf',
					'clp',
					'egp',
					'ghs',
					'gnf',
					'kes',
					'mwk',
					'mad',
					'ngn',
					'rwf',
					'sll',
					'std',
					'zar',
					'tzs',
					'ugx',
					'xof',
					'zmw',
					'bgn',
					'isk',
					'try',
					'ars',
					'sar',
					'idr',
					'lkr',
					'cny',
					'rsd',
					'uah',
					'all',
					'vnd',
					'pen',
					'twd',
				])
				.optional(),
			price: z.number().int().optional(),
			weight: z.number().int().optional(),
			description: z.string().nullable().optional(),
			limitStock: z.boolean().optional(),
			stock: z.number().int().nullable().optional(),
			shippingFeesDisabled: z.boolean().optional(),
			images: z.array(z.number().int()).optional(),
			options: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						name: z.string(),
						optionValues: z.array(
							z.strictObject({ id: identifier.optional(), value: z.string() }),
						),
					}),
				)
				.optional(),
			productVariants: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						sku: z.string(),
						price: z.number().int().nullable(),
						imageId: identifier.nullable(),
						stock: z.number().int().nullable(),
						optionValueIds: z.array(z.string()),
					}),
				)
				.optional(),
		}),
	}),
	'physicalProducts.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'saleSettings.listMethods': z.strictObject({ currency: segment }),
	'saleSettings.get': z.strictObject({ externalId: segment }),
	'saleSettings.update': z.strictObject({
		externalId: segment,
		body: z.strictObject({
			currency: z
				.enum([
					'aud',
					'cad',
					'dkk',
					'eur',
					'hkd',
					'ils',
					'jpy',
					'mxn',
					'nzd',
					'nok',
					'php',
					'pln',
					'gbp',
					'rub',
					'sgd',
					'sek',
					'chf',
					'thb',
					'usd',
					'brl',
					'inr',
					'myr',
					'czk',
					'ron',
					'aed',
					'huf',
					'cop',
					'xaf',
					'clp',
					'egp',
					'ghs',
					'gnf',
					'kes',
					'mwk',
					'mad',
					'ngn',
					'rwf',
					'sll',
					'std',
					'zar',
					'tzs',
					'ugx',
					'xof',
					'zmw',
					'bgn',
					'isk',
					'try',
					'ars',
					'sar',
					'idr',
					'lkr',
					'cny',
					'rsd',
					'uah',
					'all',
					'vnd',
					'pen',
					'twd',
				])
				.optional(),
			paymentMethods: z
				.array(
					z.enum([
						'stripe:card',
						'stripe:applepay',
						'stripe:googlepay',
						'stripe:ideal',
						'stripe:bancontact',
						'stripe:klarna',
						'stripe:multibanco',
						'stripe:mbway',
						'dlocal:card',
						'dlocal:boleto',
						'dlocal:pix',
						'paypal-soap',
						'mercadopago-br:card',
						'mercadopago-br:pix',
						'mercadopago-br:boleto',
						'mercadopago-co:card',
						'mercadopago-mx:card',
						'mercadopago-ar:card',
						'mercadopago-cl:card',
						'mercadopago-pe:card',
						'razorpay',
						'flutterwave',
						'mollie',
						'gocardless',
						'xendit-id:card',
						'xendit-id:dd',
						'xendit-id:ewallet',
						'xendit-ph:card',
						'xendit-ph:dd',
						'xendit-ph:ewallet',
						'paystack-gh:card',
						'paystack-ke:card',
						'paystack-ng:card',
						'paystack-za:card',
						'paystack-eg:card',
						'paystack-ci:card',
						'cash-on-delivery',
						'paypal-rest',
						'secure-and-pay',
						'square:card',
						'sandbox-payment',
					]),
				)
				.optional(),
			disableTax: z.boolean().optional(),
		}),
	}),
	'guides.payment': z.strictObject({}),
	'smsTemplates.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'smsTemplates.create': z.strictObject({
		body: z.union([
			z.strictObject({
				name: z.string().max(450),
				content: z.string().max(1600),
				senderType: z.enum(['PHONE_NUMBER']).optional(),
				phoneNumber: z.string().min(1),
				alphanumericSender: z.string().max(11).nullable().optional(),
				messageServiceSid: z.string().nullable().optional(),
			}),
			z.strictObject({
				name: z.string().max(450),
				content: z.string().max(1600),
				senderType: z.enum(['ALPHANUMERIC']),
				phoneNumber: z.string().nullable().optional(),
				alphanumericSender: z.string().min(1),
				messageServiceSid: z.string().nullable().optional(),
			}),
			z.strictObject({
				name: z.string().max(450),
				content: z.string().max(1600),
				senderType: z.enum(['MESSAGE_SERVICE']),
				phoneNumber: z.string().nullable().optional(),
				alphanumericSender: z.string().max(11).nullable().optional(),
				messageServiceSid: z.string().min(1),
			}),
		]),
	}),
	'sms.listServices': z.strictObject({}),
	'sms.listNumbers': z.strictObject({}),
	'smsTemplates.get': z.strictObject({ templateId: segment }),
	'smsTemplates.delete': z.strictObject({ templateId: segment }),
	'smsTemplates.update': z.strictObject({
		templateId: segment,
		body: z.strictObject({
			name: z.string().max(450).optional(),
			content: z.string().max(1600).optional(),
			senderType: z
				.enum(['PHONE_NUMBER', 'ALPHANUMERIC', 'MESSAGE_SERVICE'])
				.optional(),
			phoneNumber: z.string().nullable().optional(),
			alphanumericSender: z.string().max(11).nullable().optional(),
			messageServiceSid: z.string().nullable().optional(),
		}),
	}),
	'sms.getAccount': z.strictObject({}),
	'courses.list': z.strictObject({
		active: z.boolean().optional(),
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'enrollments.create': z.strictObject({
		courseId: segment,
		body: z.strictObject({
			contactId: identifier.nullable(),
			accessType: z
				.enum([
					'partial_access',
					'full_access',
					'dripping_content',
					'partial_dripping_access',
				])
				.nullable(),
			modules: z.array(z.number().int()).nullable().optional(),
		}),
	}),
	'enrollments.list': z.strictObject({
		course: z.string().optional(),
		contact: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'enrollments.delete': z.strictObject({ id: segment }),
	'courses.listThemes': z.strictObject({
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'courses.get': z.strictObject({ id: segment }),
	'courses.delete': z.strictObject({ id: segment }),
	'courses.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			domainId: identifier.optional(),
			name: z.string().min(1).max(255).optional(),
			description: z.string().nullable().optional(),
			path: z.string().min(1).max(255).optional(),
			instructorName: z.string().max(255).nullable().optional(),
			embeddedCode: z.string().nullable().optional(),
			fontFamily: z.string().min(1).max(255).optional(),
			headlineFontFamily: z.string().min(1).max(255).optional(),
			salesFunnelStepId: identifier.nullable().optional(),
			showModulesTitles: z.boolean().optional(),
			issueCertificateUponCompletion: z.boolean().optional(),
			locale: z.string().optional(),
			themeId: identifier.optional(),
			imageDataFileId: identifier.nullable().optional(),
			logoDataFileId: identifier.nullable().optional(),
			teacherPhotoDataFileId: identifier.nullable().optional(),
			signatureDataFileId: identifier.nullable().optional(),
			certificateLogoDataFileId: identifier.nullable().optional(),
		}),
	}),
	'courses.editDetails': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				instructorName: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'modules.list': z.strictObject({
		query: z.string().optional(),
		courseId: identifier.optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'modules.get': z.strictObject({ moduleId: segment }),
	'modules.delete': z.strictObject({ moduleId: segment }),
	'modules.update': z.strictObject({
		moduleId: segment,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'courses.createClassic': z.strictObject({
		body: z.strictObject({
			domainId: identifier,
			name: z.string().max(255),
			path: z.string().max(32),
			themeId: identifier,
		}),
	}),
	'modules.create': z.strictObject({
		courseId: segment,
		body: z.strictObject({ name: z.string().max(255) }),
	}),
	'courses.listModulesWithLectures': z.strictObject({
		courseId: segment,
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'courses.activate': z.strictObject({ id: segment }),
	'courses.deactivate': z.strictObject({ id: segment }),
	'lectures.get': z.strictObject({ lectureId: segment }),
	'lectures.delete': z.strictObject({ lectureId: segment }),
	'lectures.update': z.strictObject({
		lectureId: segment,
		body: z.strictObject({
			name: z.string().optional(),
			delayBeforePreviousLecture: z.number().int().optional(),
			showComments: z.boolean().optional(),
		}),
	}),
	'lectures.editDetails': z.strictObject({
		lectureId: segment,
		body: z
			.strictObject({ name: z.string().optional() })
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'lectures.activate': z.strictObject({ lectureId: segment }),
	'lectures.deactivate': z.strictObject({ lectureId: segment }),
	'lectures.createClassic': z.strictObject({
		moduleId: segment,
		body: z.strictObject({
			name: z.string().max(255),
			delayBeforePreviousLecture: z.number().int().min(0).max(365),
			showComments: z.boolean().optional(),
			active: z.boolean().optional(),
		}),
	}),
	'guides.courses': z.strictObject({}),
	'subscriptions.list': z.strictObject({
		contact: z.number().int().min(1),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'subscriptions.cancel': z.strictObject({
		id: segment,
		body: z.strictObject({ cancel: z.enum(['Now', 'WhenBillingPeriodEnds']) }),
	}),
	'tags.list': z.strictObject({
		query: z.string().optional(),
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'tags.create': z.strictObject({
		body: z.strictObject({ name: z.string().max(64) }),
	}),
	'tags.get': z.strictObject({ id: segment }),
	'tags.rename': z.strictObject({
		id: segment,
		body: z.strictObject({ name: z.string().max(64) }),
	}),
	'tags.delete': z.strictObject({ id: segment }),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255),
			secret: z.string().min(1),
			url: z.url().refine((v) => !new URL(v).password),
			subscriptions: z.array(
				z.union([
					z.enum([
						'CONTACT_CREATED',
						'CONTACT_TAG_ADDED',
						'CONTACT_TAG_REMOVED',
						'CONTACT_OPT_IN',
						'SALE_NEW',
						'SALE_CANCELED',
						'SUBSCRIPTION_PAYMENT_SUCCESSFUL',
						'SUBSCRIPTION_PAYMENT_FAILED',
					]),
					z.strictObject({
						event: z.enum([
							'CONTACT_CREATED',
							'CONTACT_TAG_ADDED',
							'CONTACT_TAG_REMOVED',
							'CONTACT_OPT_IN',
							'SALE_NEW',
							'SALE_CANCELED',
							'SUBSCRIPTION_PAYMENT_SUCCESSFUL',
							'SUBSCRIPTION_PAYMENT_FAILED',
						]),
						schemaVersion: z.number().int(),
					}),
				]),
			),
			active: z.boolean().nullable().optional(),
		}),
	}),
	'webhooks.get': z.strictObject({ id: segment }),
	'webhooks.delete': z.strictObject({ id: segment }),
	'webhooks.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().max(255).nullable().optional(),
			secret: z.string().min(1).nullable().optional(),
			subscriptions: z
				.array(
					z.union([
						z.enum([
							'CONTACT_CREATED',
							'CONTACT_TAG_ADDED',
							'CONTACT_TAG_REMOVED',
							'CONTACT_OPT_IN',
							'SALE_NEW',
							'SALE_CANCELED',
							'SUBSCRIPTION_PAYMENT_SUCCESSFUL',
							'SUBSCRIPTION_PAYMENT_FAILED',
						]),
						z.strictObject({
							event: z.enum([
								'CONTACT_CREATED',
								'CONTACT_TAG_ADDED',
								'CONTACT_TAG_REMOVED',
								'CONTACT_OPT_IN',
								'SALE_NEW',
								'SALE_CANCELED',
								'SUBSCRIPTION_PAYMENT_SUCCESSFUL',
								'SUBSCRIPTION_PAYMENT_FAILED',
							]),
							schemaVersion: z.number().int(),
						}),
					]),
				)
				.optional(),
			active: z.boolean().nullable().optional(),
		}),
	}),
	'workflowSteps.replace': z.strictObject({
		id: segment,
		body: z.union([
			z.strictObject({ tagId: identifier, type: z.enum(['add_tag']) }),
			z.union([
				z.strictObject({
					courseId: identifier,
					courseAccessType: z.enum([
						'partial_access',
						'partial_dripping_access',
					]),
					courseModuleIds: z.array(z.json()).min(1),
					startingLectureId: identifier.nullable().optional(),
					type: z.enum(['enroll_in_course']),
				}),
				z.strictObject({
					courseId: identifier,
					courseAccessType: z.enum(['full_access', 'dripping_content']),
					courseModuleIds: z.array(z.json()).max(0).nullable().optional(),
					startingLectureId: identifier.nullable().optional(),
					type: z.enum(['enroll_in_course']),
				}),
			]),
			z.strictObject({ tagId: identifier, type: z.enum(['remove_tag']) }),
			z.strictObject({
				courseId: identifier,
				type: z.enum(['revoke_access_to_course']),
			}),
			z.strictObject({
				automationEmailId: identifier,
				type: z.enum(['send_email']),
			}),
			z.strictObject({
				automationEmailToSpecificAddressId: identifier,
				type: z.enum(['send_email_to_specific_address']),
			}),
			z.strictObject({ smsTemplateId: identifier, type: z.enum(['send_sms']) }),
			z.strictObject({
				webhookUrl: z
					.url()
					.refine((v) => !new URL(v).password)
					.max(255),
				type: z.enum(['send_webhook']),
			}),
			z.strictObject({
				campaignId: identifier,
				type: z.enum(['subscribe_to_campaign']),
			}),
			z.strictObject({
				campaignId: identifier,
				type: z.enum(['unsubscribe_from_campaign']),
			}),
			z.strictObject({
				groups: z
					.array(
						z
							.array(
								z.union([
									z.strictObject({
										operator: z.enum(['IN_LIST', 'NOT_IN_LIST']),
										value: z.number().int(),
										field: z.enum(['tag']),
									}),
									z.strictObject({
										operator: z.enum([
											'GREATER_THAN',
											'LESS_THAN',
											'EQUALS_DATE',
										]),
										value: z.string(),
										field: z.enum(['registered_at']),
									}),
									z.strictObject({
										operator: z.enum(['LESS_THAN']),
										value: z.string(),
										field: z.enum(['last_activity_date']),
									}),
									z.strictObject({
										operator: z.enum(['EQUALS']),
										value: z.enum([
											'state_active',
											'state_unsubscribed',
											'state_bounced',
											'state_made_payments',
											'state_not_made_payments',
										]),
										field: z.enum(['state']),
									}),
								]),
							)
							.min(1),
					)
					.min(1),
			}),
			z.strictObject({
				date: z.string(),
				timezone: z.string(),
				type: z.enum(['date']),
			}),
			z.strictObject({
				duration: z.number().int().min(1),
				unit: z.enum(['minute', 'hour', 'day']),
				type: z.enum(['fixed']),
			}),
			z.strictObject({
				bookingEventId: identifier,
				type: z.enum(['booking_created']),
			}),
			z.strictObject({
				campaignId: identifier,
				type: z.enum(['campaign_completed']),
			}),
			z.strictObject({
				courseId: identifier,
				type: z.enum(['course_completed']),
			}),
			z.strictObject({
				courseId: identifier,
				type: z.enum(['enrolled_in_course']),
			}),
			z.strictObject({
				funnelStepId: identifier,
				type: z.enum(['form_subscribed']),
			}),
			z.union([
				z.strictObject({
					courseId: identifier,
					moduleId: identifier.nullable().optional(),
					lectureId: z.null().optional(),
					type: z.enum(['lecture_completed']),
				}),
				z.strictObject({
					courseId: identifier,
					moduleId: identifier,
					lectureId: identifier,
					type: z.enum(['lecture_completed']),
				}),
			]),
			z.strictObject({
				courseId: identifier,
				moduleId: identifier.nullable().optional(),
				type: z.enum(['module_completed']),
			}),
			z.strictObject({ funnelStepId: identifier, type: z.enum(['new_sale']) }),
			z.strictObject({
				funnelStepId: identifier,
				type: z.enum(['page_visited']),
			}),
			z.strictObject({
				funnelStepId: identifier,
				type: z.enum(['sale_canceled']),
			}),
			z.strictObject({
				funnelStepId: identifier,
				type: z.enum(['subscription_payment_failed']),
			}),
			z.strictObject({ tagId: identifier, type: z.enum(['tag_added']) }),
			z.strictObject({ tagId: identifier, type: z.enum(['tag_removed']) }),
		]),
	}),
	'workflowSteps.delete': z.strictObject({ id: segment }),
	'workflowSteps.list': z.strictObject({
		workflowId: segment,
		limit: z.number().int().min(10).max(100).optional(),
		startingAfter: identifier.optional(),
		order: z.enum(['asc', 'desc']).optional(),
	}),
	'workflowSteps.create': z.strictObject({
		workflowId: segment,
		body: z.union([
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					tagId: identifier,
					type: z.enum(['add_tag']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.union([
					z.strictObject({
						courseId: identifier,
						courseAccessType: z.enum([
							'partial_access',
							'partial_dripping_access',
						]),
						courseModuleIds: z.array(z.json()).min(1),
						startingLectureId: identifier.nullable().optional(),
						type: z.enum(['enroll_in_course']),
					}),
					z.strictObject({
						courseId: identifier,
						courseAccessType: z.enum(['full_access', 'dripping_content']),
						courseModuleIds: z.array(z.json()).max(0).nullable().optional(),
						startingLectureId: identifier.nullable().optional(),
						type: z.enum(['enroll_in_course']),
					}),
				]),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					tagId: identifier,
					type: z.enum(['remove_tag']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					courseId: identifier,
					type: z.enum(['revoke_access_to_course']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					automationEmailId: identifier,
					type: z.enum(['send_email']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					automationEmailToSpecificAddressId: identifier,
					type: z.enum(['send_email_to_specific_address']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					smsTemplateId: identifier,
					type: z.enum(['send_sms']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					webhookUrl: z
						.url()
						.refine((v) => !new URL(v).password)
						.max(255),
					type: z.enum(['send_webhook']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					campaignId: identifier,
					type: z.enum(['subscribe_to_campaign']),
				}),
			}),
			z.strictObject({
				type: z.enum(['action']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					campaignId: identifier,
					type: z.enum(['unsubscribe_from_campaign']),
				}),
			}),
			z.strictObject({
				type: z.enum(['condition']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					groups: z
						.array(
							z
								.array(
									z.union([
										z.strictObject({
											operator: z.enum(['IN_LIST', 'NOT_IN_LIST']),
											value: z.number().int(),
											field: z.enum(['tag']),
										}),
										z.strictObject({
											operator: z.enum([
												'GREATER_THAN',
												'LESS_THAN',
												'EQUALS_DATE',
											]),
											value: z.string(),
											field: z.enum(['registered_at']),
										}),
										z.strictObject({
											operator: z.enum(['LESS_THAN']),
											value: z.string(),
											field: z.enum(['last_activity_date']),
										}),
										z.strictObject({
											operator: z.enum(['EQUALS']),
											value: z.enum([
												'state_active',
												'state_unsubscribed',
												'state_bounced',
												'state_made_payments',
												'state_not_made_payments',
											]),
											field: z.enum(['state']),
										}),
									]),
								)
								.min(1),
						)
						.min(1),
				}),
			}),
			z.strictObject({
				type: z.enum(['delay']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					date: z.string(),
					timezone: z.string(),
					type: z.enum(['date']),
				}),
			}),
			z.strictObject({
				type: z.enum(['delay']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					duration: z.number().int().min(1),
					unit: z.enum(['minute', 'hour', 'day']),
					type: z.enum(['fixed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					bookingEventId: identifier,
					type: z.enum(['booking_created']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					campaignId: identifier,
					type: z.enum(['campaign_completed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					courseId: identifier,
					type: z.enum(['course_completed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					courseId: identifier,
					type: z.enum(['enrolled_in_course']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					funnelStepId: identifier,
					type: z.enum(['form_subscribed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.union([
					z.strictObject({
						courseId: identifier,
						moduleId: identifier.nullable().optional(),
						lectureId: z.null().optional(),
						type: z.enum(['lecture_completed']),
					}),
					z.strictObject({
						courseId: identifier,
						moduleId: identifier,
						lectureId: identifier,
						type: z.enum(['lecture_completed']),
					}),
				]),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					courseId: identifier,
					moduleId: identifier.nullable().optional(),
					type: z.enum(['module_completed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					funnelStepId: identifier,
					type: z.enum(['new_sale']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					funnelStepId: identifier,
					type: z.enum(['page_visited']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					funnelStepId: identifier,
					type: z.enum(['sale_canceled']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					funnelStepId: identifier,
					type: z.enum(['subscription_payment_failed']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					tagId: identifier,
					type: z.enum(['tag_added']),
				}),
			}),
			z.strictObject({
				type: z.enum(['trigger']),
				afterStepId: identifier.nullable().optional(),
				branch: z.enum(['yes', 'no']).nullable().optional(),
				payload: z.strictObject({
					tagId: identifier,
					type: z.enum(['tag_removed']),
				}),
			}),
		]),
	}),
	'workspace.listMembers': z.strictObject({}),
} as const;
export const systemeioEndpointOutputSchemas = {
	'rules.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				triggers: z
					.array(z.looseObject({ type: z.string().nullish() }))
					.nullish(),
				actions: z
					.array(z.looseObject({ type: z.string().nullish() }))
					.nullish(),
				state: z.looseObject({ isActive: z.boolean().nullish() }).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'rules.create': z.looseObject({
		id: identifier.nullish(),
		triggers: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ funnelStepId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ bookingEventId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
								lectureId: identifier.nullish(),
							})
							.nullish(),
					}),
				]),
			)
			.nullish(),
		actions: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ automationEmailId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								automationEmailToSpecificAddressId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ smsTemplateId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ webhookUrl: z.string().nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								courseAccessType: z.json().nullish(),
								courseModuleIds: z.array(z.json()).nullish(),
								startingLectureId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
		state: z.looseObject({ isActive: z.boolean().nullish() }).nullish(),
	}),
	'rules.get': z.looseObject({
		id: identifier,
		triggers: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								funnelStepId: identifier.nullish(),
								formIds: z.array(z.string()).nullish(),
								buttonId: identifier.nullish(),
								checkboxId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ bookingEventId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
								lectureId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ funnelStepId: identifier.nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
		actions: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ automationEmailId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								automationEmailToSpecificAddressId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ smsTemplateId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ webhookUrl: z.string().nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								courseAccessType: z.json().nullish(),
								courseModuleIds: z.array(z.json()).nullish(),
								startingLectureId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
		state: z.looseObject({ isActive: z.boolean().nullish() }).nullish(),
	}),
	'rules.delete': z.null(),
	'rules.update': z.looseObject({
		id: identifier.nullish(),
		triggers: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ funnelStepId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ bookingEventId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
								lectureId: identifier.nullish(),
							})
							.nullish(),
					}),
				]),
			)
			.nullish(),
		actions: z
			.array(
				z.union([
					z.looseObject({
						type: z.string().nullish(),
						details: z.looseObject({ tagId: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ automationEmailId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								automationEmailToSpecificAddressId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ campaignId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ smsTemplateId: identifier.nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ webhookUrl: z.string().nullish() })
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({
								courseId: identifier.nullish(),
								courseAccessType: z.json().nullish(),
								courseModuleIds: z.array(z.json()).nullish(),
								startingLectureId: identifier.nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						details: z
							.looseObject({ courseId: identifier.nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
		state: z.looseObject({ isActive: z.boolean().nullish() }).nullish(),
	}),
	'bookings.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				date: z.string().nullish(),
				createdAt: z.string().nullish(),
				eventName: z.string().nullish(),
				eventDuration: z.number().or(z.string()).nullish(),
				maxParticipants: z.number().or(z.string()).nullish(),
				bookedSlots: z.number().or(z.string()).nullish(),
				status: z.string().nullish(),
				paymentStatus: z.string().nullish(),
				eventType: z.string().nullish(),
				contactName: z.string().nullish(),
				hostEmail: z.string().nullish(),
				hostName: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'events.list': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
		hasMore: z.boolean().nullish(),
	}),
	'events.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		eventDuration: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		googleCalendarId: identifier.nullish(),
		googleIntegrationId: identifier.nullish(),
		farOutBookRange: z.number().or(z.string()).nullish(),
		nearestBookRange: z.number().or(z.string()).nullish(),
		cancellationDeadline: z.number().or(z.string()).nullish(),
		maxParticipants: z.number().or(z.string()).nullish(),
		startTimeIncrement: z.number().or(z.string()).nullish(),
		bookingBufferTime: z.number().or(z.string()).nullish(),
		displayTimezoneType: z.string().nullish(),
		dateRangeMode: z.string().nullish(),
		eventType: z.string().nullish(),
		displayTimezone: z.string().nullish(),
		hostName: z.string().nullish(),
		hostAvatarUrl: z.string().nullish(),
		customLogo: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		locations: z
			.array(
				z.looseObject({
					locationType: z.string().nullish(),
					description: z.string().nullish(),
					meetingLink: z.string().nullish(),
					phone: z.string().nullish(),
					address: z.string().nullish(),
				}),
			)
			.nullish(),
		maxBookingsPerDay: z.number().or(z.string()).nullish(),
		useGlobalAvailability: z.boolean().nullish(),
		globalUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		localUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		reminderSettings: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					seconds: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		hostMode: z.string().nullish(),
		roundRobinSettings: z
			.union([
				z.looseObject({
					distribution: z.string().nullish(),
					reschedulePolicy: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		hosts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					isOwner: z.boolean().nullish(),
					hostName: z.string().nullish(),
					hostAvatarUrl: z.string().nullish(),
					priority: z.string().nullish(),
					locations: z
						.array(
							z.looseObject({
								locationType: z.string().nullish(),
								description: z.string().nullish(),
								meetingLink: z.string().nullish(),
								phone: z.string().nullish(),
								address: z.string().nullish(),
							}),
						)
						.nullish(),
					useEventAvailability: z.boolean().nullish(),
					customAvailability: z
						.union([
							z.looseObject({
								timezone: z.string().nullish(),
								weeklyDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
								dateSpecificDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
							}),
							z.null(),
						])
						.nullish(),
					syncToGoogleCalendar: z.boolean().nullish(),
					googleIntegrationId: identifier.nullish(),
					googleCalendarId: identifier.nullish(),
					integrations: z
						.union([
							z.looseObject({
								zoom: z.string().nullish(),
								google: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		eventDuration: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		googleCalendarId: identifier.nullish(),
		googleIntegrationId: identifier.nullish(),
		farOutBookRange: z.number().or(z.string()).nullish(),
		nearestBookRange: z.number().or(z.string()).nullish(),
		cancellationDeadline: z.number().or(z.string()).nullish(),
		maxParticipants: z.number().or(z.string()).nullish(),
		startTimeIncrement: z.number().or(z.string()).nullish(),
		bookingBufferTime: z.number().or(z.string()).nullish(),
		displayTimezoneType: z.string().nullish(),
		dateRangeMode: z.string().nullish(),
		eventType: z.string().nullish(),
		displayTimezone: z.string().nullish(),
		hostName: z.string().nullish(),
		hostAvatarUrl: z.string().nullish(),
		customLogo: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		locations: z
			.array(
				z.looseObject({
					locationType: z.string().nullish(),
					description: z.string().nullish(),
					meetingLink: z.string().nullish(),
					phone: z.string().nullish(),
					address: z.string().nullish(),
				}),
			)
			.nullish(),
		maxBookingsPerDay: z.number().or(z.string()).nullish(),
		useGlobalAvailability: z.boolean().nullish(),
		globalUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		localUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		reminderSettings: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					seconds: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		hostMode: z.string().nullish(),
		roundRobinSettings: z
			.union([
				z.looseObject({
					distribution: z.string().nullish(),
					reschedulePolicy: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		hosts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					isOwner: z.boolean().nullish(),
					hostName: z.string().nullish(),
					hostAvatarUrl: z.string().nullish(),
					priority: z.string().nullish(),
					locations: z
						.array(
							z.looseObject({
								locationType: z.string().nullish(),
								description: z.string().nullish(),
								meetingLink: z.string().nullish(),
								phone: z.string().nullish(),
								address: z.string().nullish(),
							}),
						)
						.nullish(),
					useEventAvailability: z.boolean().nullish(),
					customAvailability: z
						.union([
							z.looseObject({
								timezone: z.string().nullish(),
								weeklyDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
								dateSpecificDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
							}),
							z.null(),
						])
						.nullish(),
					syncToGoogleCalendar: z.boolean().nullish(),
					googleIntegrationId: identifier.nullish(),
					googleCalendarId: identifier.nullish(),
					integrations: z
						.union([
							z.looseObject({
								zoom: z.string().nullish(),
								google: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.delete': z.null(),
	'events.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		eventDuration: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		googleCalendarId: identifier.nullish(),
		googleIntegrationId: identifier.nullish(),
		farOutBookRange: z.number().or(z.string()).nullish(),
		nearestBookRange: z.number().or(z.string()).nullish(),
		cancellationDeadline: z.number().or(z.string()).nullish(),
		maxParticipants: z.number().or(z.string()).nullish(),
		startTimeIncrement: z.number().or(z.string()).nullish(),
		bookingBufferTime: z.number().or(z.string()).nullish(),
		displayTimezoneType: z.string().nullish(),
		dateRangeMode: z.string().nullish(),
		eventType: z.string().nullish(),
		displayTimezone: z.string().nullish(),
		hostName: z.string().nullish(),
		hostAvatarUrl: z.string().nullish(),
		customLogo: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		locations: z
			.array(
				z.looseObject({
					locationType: z.string().nullish(),
					description: z.string().nullish(),
					meetingLink: z.string().nullish(),
					phone: z.string().nullish(),
					address: z.string().nullish(),
				}),
			)
			.nullish(),
		maxBookingsPerDay: z.number().or(z.string()).nullish(),
		useGlobalAvailability: z.boolean().nullish(),
		globalUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		localUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		reminderSettings: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					seconds: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		hostMode: z.string().nullish(),
		roundRobinSettings: z
			.union([
				z.looseObject({
					distribution: z.string().nullish(),
					reschedulePolicy: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		hosts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					isOwner: z.boolean().nullish(),
					hostName: z.string().nullish(),
					hostAvatarUrl: z.string().nullish(),
					priority: z.string().nullish(),
					locations: z
						.array(
							z.looseObject({
								locationType: z.string().nullish(),
								description: z.string().nullish(),
								meetingLink: z.string().nullish(),
								phone: z.string().nullish(),
								address: z.string().nullish(),
							}),
						)
						.nullish(),
					useEventAvailability: z.boolean().nullish(),
					customAvailability: z
						.union([
							z.looseObject({
								timezone: z.string().nullish(),
								weeklyDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
								dateSpecificDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
							}),
							z.null(),
						])
						.nullish(),
					syncToGoogleCalendar: z.boolean().nullish(),
					googleIntegrationId: identifier.nullish(),
					googleCalendarId: identifier.nullish(),
					integrations: z
						.union([
							z.looseObject({
								zoom: z.string().nullish(),
								google: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.editDetails': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		eventDuration: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		googleCalendarId: identifier.nullish(),
		googleIntegrationId: identifier.nullish(),
		farOutBookRange: z.number().or(z.string()).nullish(),
		nearestBookRange: z.number().or(z.string()).nullish(),
		cancellationDeadline: z.number().or(z.string()).nullish(),
		maxParticipants: z.number().or(z.string()).nullish(),
		startTimeIncrement: z.number().or(z.string()).nullish(),
		bookingBufferTime: z.number().or(z.string()).nullish(),
		displayTimezoneType: z.string().nullish(),
		dateRangeMode: z.string().nullish(),
		eventType: z.string().nullish(),
		displayTimezone: z.string().nullish(),
		hostName: z.string().nullish(),
		hostAvatarUrl: z.string().nullish(),
		customLogo: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		locations: z
			.array(
				z.looseObject({
					locationType: z.string().nullish(),
					description: z.string().nullish(),
					meetingLink: z.string().nullish(),
					phone: z.string().nullish(),
					address: z.string().nullish(),
				}),
			)
			.nullish(),
		maxBookingsPerDay: z.number().or(z.string()).nullish(),
		useGlobalAvailability: z.boolean().nullish(),
		globalUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		localUserAvailability: z
			.union([
				z.looseObject({
					weeklyDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
					dateSpecificDailySettings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								dayOfWeek: z.string().nullish(),
								startTime: z.number().or(z.string()).nullish(),
								endTime: z.number().or(z.string()).nullish(),
							}),
						)
						.nullish(),
				}),
				z.null(),
			])
			.nullish(),
		reminderSettings: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					seconds: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		hostMode: z.string().nullish(),
		roundRobinSettings: z
			.union([
				z.looseObject({
					distribution: z.string().nullish(),
					reschedulePolicy: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		hosts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					isOwner: z.boolean().nullish(),
					hostName: z.string().nullish(),
					hostAvatarUrl: z.string().nullish(),
					priority: z.string().nullish(),
					locations: z
						.array(
							z.looseObject({
								locationType: z.string().nullish(),
								description: z.string().nullish(),
								meetingLink: z.string().nullish(),
								phone: z.string().nullish(),
								address: z.string().nullish(),
							}),
						)
						.nullish(),
					useEventAvailability: z.boolean().nullish(),
					customAvailability: z
						.union([
							z.looseObject({
								timezone: z.string().nullish(),
								weeklyDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
								dateSpecificDailySettings: z
									.array(
										z.looseObject({
											date: z.string().nullish(),
											dayOfWeek: z.string().nullish(),
											startTime: z.number().or(z.string()).nullish(),
											endTime: z.number().or(z.string()).nullish(),
										}),
									)
									.nullish(),
							}),
							z.null(),
						])
						.nullish(),
					syncToGoogleCalendar: z.boolean().nullish(),
					googleIntegrationId: identifier.nullish(),
					googleCalendarId: identifier.nullish(),
					integrations: z
						.union([
							z.looseObject({
								zoom: z.string().nullish(),
								google: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'availability.get': z.looseObject({
		id: identifier,
		weeklyDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		dateSpecificDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		unavailabilityRanges: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'availability.create': z.looseObject({
		id: identifier.nullish(),
		weeklyDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		dateSpecificDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		unavailabilityRanges: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'availability.update': z.looseObject({
		id: identifier.nullish(),
		weeklyDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		dateSpecificDailySettings: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					dayOfWeek: z.string().nullish(),
					startTime: z.number().or(z.string()).nullish(),
					endTime: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		unavailabilityRanges: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'communities.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				domainName: z.string().nullish(),
				path: z.string().nullish(),
				domainId: identifier.nullish(),
				communityOwnerUrl: z.string().nullish(),
				communityPublicUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				imagePath: z.string().nullish(),
				private: z.boolean().nullish(),
				autoPostsApproval: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'communities.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		domainName: z.string().nullish(),
		path: z.string().nullish(),
		domainId: identifier.nullish(),
		communityOwnerUrl: z.string().nullish(),
		communityPublicUrl: z.string().nullish(),
		createdAt: z.string().nullish(),
		imagePath: z.string().nullish(),
		private: z.boolean().nullish(),
		autoPostsApproval: z.boolean().nullish(),
	}),
	'memberships.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'memberships.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				community: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						domainName: z.string().nullish(),
						path: z.string().nullish(),
					})
					.nullish(),
				contact: z.looseObject({ id: identifier.nullish() }).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'memberships.delete': z.null(),
	'communities.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		domainName: z.string().nullish(),
		path: z.string().nullish(),
		domainId: identifier.nullish(),
		communityOwnerUrl: z.string().nullish(),
		communityPublicUrl: z.string().nullish(),
		createdAt: z.string().nullish(),
		imagePath: z.string().nullish(),
		private: z.boolean().nullish(),
		autoPostsApproval: z.boolean().nullish(),
	}),
	'communities.delete': z.null(),
	'communities.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		domainName: z.string().nullish(),
		path: z.string().nullish(),
		domainId: identifier.nullish(),
		communityOwnerUrl: z.string().nullish(),
		communityPublicUrl: z.string().nullish(),
		createdAt: z.string().nullish(),
		imagePath: z.string().nullish(),
		private: z.boolean().nullish(),
		autoPostsApproval: z.boolean().nullish(),
	}),
	'communities.editDetails': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		domainName: z.string().nullish(),
		path: z.string().nullish(),
		domainId: identifier.nullish(),
		communityOwnerUrl: z.string().nullish(),
		communityPublicUrl: z.string().nullish(),
		createdAt: z.string().nullish(),
		imagePath: z.string().nullish(),
		private: z.boolean().nullish(),
		autoPostsApproval: z.boolean().nullish(),
	}),
	'topics.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				communityId: identifier.nullish(),
				name: z.string().nullish(),
				path: z.string().nullish(),
				position: z.number().or(z.string()).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'topics.create': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		name: z.string().nullish(),
		path: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'topics.get': z.looseObject({
		id: identifier,
		communityId: identifier.nullish(),
		name: z.string().nullish(),
		path: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'topics.delete': z.null(),
	'topics.update': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		name: z.string().nullish(),
		path: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'posts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				communityId: identifier.nullish(),
				topicId: identifier.nullish(),
				author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
				title: z.string().nullish(),
				path: z.string().nullish(),
				status: z.string().nullish(),
				pinnedTo: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				publishedAt: z.string().nullish(),
				scheduledTo: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'posts.create': z.looseObject({
		posts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					communityId: identifier.nullish(),
					topicId: identifier.nullish(),
					author: z
						.looseObject({ displayName: z.string().nullish() })
						.nullish(),
					title: z.string().nullish(),
					path: z.string().nullish(),
					status: z.string().nullish(),
					pinnedTo: z.array(z.string()).nullish(),
					createdAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					scheduledTo: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'posts.get': z.looseObject({
		id: identifier,
		communityId: identifier.nullish(),
		topicId: identifier.nullish(),
		author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
		title: z.string().nullish(),
		path: z.string().nullish(),
		content: z.string().nullish(),
		status: z.string().nullish(),
		pinnedTo: z.array(z.string()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		createdAt: z.string().nullish(),
		publishedAt: z.string().nullish(),
		scheduledTo: z.string().nullish(),
	}),
	'posts.delete': z.null(),
	'posts.update': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		topicId: identifier.nullish(),
		author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
		title: z.string().nullish(),
		path: z.string().nullish(),
		content: z.string().nullish(),
		status: z.string().nullish(),
		pinnedTo: z.array(z.string()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		createdAt: z.string().nullish(),
		publishedAt: z.string().nullish(),
		scheduledTo: z.string().nullish(),
	}),
	'posts.pin': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		topicId: identifier.nullish(),
		author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
		title: z.string().nullish(),
		path: z.string().nullish(),
		content: z.string().nullish(),
		status: z.string().nullish(),
		pinnedTo: z.array(z.string()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		createdAt: z.string().nullish(),
		publishedAt: z.string().nullish(),
		scheduledTo: z.string().nullish(),
	}),
	'posts.unpin': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		topicId: identifier.nullish(),
		author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
		title: z.string().nullish(),
		path: z.string().nullish(),
		content: z.string().nullish(),
		status: z.string().nullish(),
		pinnedTo: z.array(z.string()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		createdAt: z.string().nullish(),
		publishedAt: z.string().nullish(),
		scheduledTo: z.string().nullish(),
	}),
	'posts.publish': z.looseObject({
		id: identifier.nullish(),
		communityId: identifier.nullish(),
		topicId: identifier.nullish(),
		author: z.looseObject({ displayName: z.string().nullish() }).nullish(),
		title: z.string().nullish(),
		path: z.string().nullish(),
		content: z.string().nullish(),
		status: z.string().nullish(),
		pinnedTo: z.array(z.string()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
		createdAt: z.string().nullish(),
		publishedAt: z.string().nullish(),
		scheduledTo: z.string().nullish(),
	}),
	'attachments.create': z.looseObject({
		attachments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					postId: identifier.nullish(),
					type: z.string().nullish(),
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
					previewUrl: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
	'attachments.delete': z.null(),
	'attachments.update': z.looseObject({
		id: identifier.nullish(),
		postId: identifier.nullish(),
		type: z.string().nullish(),
		dataFileId: identifier.nullish(),
		url: z.string().nullish(),
		previewUrl: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'attachments.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				postId: identifier.nullish(),
				type: z.string().nullish(),
				dataFileId: identifier.nullish(),
				url: z.string().nullish(),
				previewUrl: z.string().nullish(),
				position: z.number().or(z.string()).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'contacts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				email: z.string().nullish(),
				registeredAt: z.string().nullish(),
				locale: z.string().nullish(),
				sourceURL: z.string().nullish(),
				unsubscribed: z.boolean().nullish(),
				bounced: z.boolean().nullish(),
				needsConfirmation: z.boolean().nullish(),
				fields: z
					.array(
						z.looseObject({
							fieldName: z.string().nullish(),
							slug: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'contacts.create': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		registeredAt: z.string().nullish(),
		locale: z.string().nullish(),
		sourceURL: z.string().nullish(),
		unsubscribed: z.boolean().nullish(),
		bounced: z.boolean().nullish(),
		needsConfirmation: z.boolean().nullish(),
		fields: z
			.array(
				z.looseObject({
					fieldName: z.string().nullish(),
					slug: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: identifier,
		email: z.string().nullish(),
		registeredAt: z.string().nullish(),
		locale: z.string().nullish(),
		sourceURL: z.string().nullish(),
		unsubscribed: z.boolean().nullish(),
		bounced: z.boolean().nullish(),
		needsConfirmation: z.boolean().nullish(),
		fields: z
			.array(
				z.looseObject({
					fieldName: z.string().nullish(),
					slug: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'contacts.delete': z.null(),
	'contacts.update': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		registeredAt: z.string().nullish(),
		locale: z.string().nullish(),
		sourceURL: z.string().nullish(),
		unsubscribed: z.boolean().nullish(),
		bounced: z.boolean().nullish(),
		needsConfirmation: z.boolean().nullish(),
		fields: z
			.array(
				z.looseObject({
					fieldName: z.string().nullish(),
					slug: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'contacts.addTag': z.null(),
	'contacts.removeTag': z.null(),
	'contactFields.list': z.looseObject({
		items: z.array(
			z.looseObject({
				slug: z.string().nullish(),
				fieldName: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'contactFields.create': z.looseObject({
		slug: z.string().nullish(),
		fieldName: z.string().nullish(),
	}),
	'contactFields.delete': z.null(),
	'contactFields.update': z.looseObject({
		slug: z.string().nullish(),
		fieldName: z.string().nullish(),
	}),
	'domains.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				default: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'files.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				source: z.string().nullish(),
				url: z.string().nullish(),
				thumbnail: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'funnelSteps.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		type: z.string().nullish(),
		pageId: identifier.nullish(),
		url: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
		offerId: identifier.nullish(),
	}),
	'funnels.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				isActive: z.boolean().nullish(),
				saleSettingsId: identifier.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'funnels.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		isActive: z.boolean().nullish(),
		saleSettingsId: identifier.nullish(),
		steps: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					pageId: identifier.nullish(),
					url: z.string().nullish(),
					position: z.number().or(z.string()).nullish(),
					offerId: identifier.nullish(),
				}),
			)
			.nullish(),
	}),
	'funnelSteps.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				pageId: identifier.nullish(),
				url: z.string().nullish(),
				position: z.number().or(z.string()).nullish(),
				offerId: identifier.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'funnelSteps.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		pageId: identifier.nullish(),
		url: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
		offerId: identifier.nullish(),
	}),
	'funnels.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		isActive: z.boolean().nullish(),
		saleSettingsId: identifier.nullish(),
	}),
	'funnelSteps.listAll': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				funnelId: identifier.nullish(),
				funnelName: z.string().nullish(),
				pageId: identifier.nullish(),
				offerId: identifier.nullish(),
				url: z.string().nullish(),
				position: z.number().or(z.string()).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'funnelSteps.move': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		pageId: identifier.nullish(),
		url: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
		offerId: identifier.nullish(),
	}),
	'guides.funnels': z.looseObject({ result: z.string().nullish() }),
	'newsletters.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				content: z
					.looseObject({
						subject: z.string().nullish(),
						previewText: z.string().nullish(),
						editorType: z.string().nullish(),
						senderEmail: z.string().nullish(),
						senderName: z.string().nullish(),
					})
					.nullish(),
				state: z.looseObject({ isSent: z.boolean().nullish() }).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'newsletters.create': z.looseObject({
		id: identifier.nullish(),
		type: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z.looseObject({ isSent: z.boolean().nullish() }).nullish(),
		shareUrl: z.string().nullish(),
	}),
	'newsletters.get': z.looseObject({
		id: identifier,
		type: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z.looseObject({ isSent: z.boolean().nullish() }).nullish(),
		shareUrl: z.string().nullish(),
	}),
	'newsletters.update': z.looseObject({
		id: identifier.nullish(),
		type: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z.looseObject({ isSent: z.boolean().nullish() }).nullish(),
		shareUrl: z.string().nullish(),
	}),
	'newsletters.delete': z.null(),
	'campaignSteps.get': z.looseObject({
		id: identifier,
		campaignId: identifier.nullish(),
		comment: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z
			.looseObject({
				isActive: z.boolean().nullish(),
				position: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		activation: z
			.union([
				z.looseObject({
					afterStepId: identifier.nullish(),
					delay: z
						.union([
							z.looseObject({
								value: z.number().or(z.string()).nullish(),
								unit: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					sendAtLocalTime: z.string().nullish(),
					skipWeekdays: z.array(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'campaignSteps.delete': z.null(),
	'campaignSteps.update': z.looseObject({
		id: identifier.nullish(),
		campaignId: identifier.nullish(),
		comment: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z
			.looseObject({
				isActive: z.boolean().nullish(),
				position: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		activation: z
			.union([
				z.looseObject({
					afterStepId: identifier.nullish(),
					delay: z
						.union([
							z.looseObject({
								value: z.number().or(z.string()).nullish(),
								unit: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					sendAtLocalTime: z.string().nullish(),
					skipWeekdays: z.array(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'campaignSteps.editDetails': z.looseObject({
		id: identifier.nullish(),
		campaignId: identifier.nullish(),
		comment: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z
			.looseObject({
				isActive: z.boolean().nullish(),
				position: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		activation: z
			.union([
				z.looseObject({
					afterStepId: identifier.nullish(),
					delay: z
						.union([
							z.looseObject({
								value: z.number().or(z.string()).nullish(),
								unit: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					sendAtLocalTime: z.string().nullish(),
					skipWeekdays: z.array(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'campaigns.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				senderEmail: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'campaigns.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		senderEmail: z.string().nullish(),
		description: z.string().nullish(),
		shareUrl: z.string().nullish(),
	}),
	'campaignSteps.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				campaignId: identifier.nullish(),
				content: z
					.looseObject({
						subject: z.string().nullish(),
						previewText: z.string().nullish(),
						editorType: z.string().nullish(),
						senderEmail: z.string().nullish(),
						senderName: z.string().nullish(),
					})
					.nullish(),
				state: z
					.looseObject({
						isActive: z.boolean().nullish(),
						position: z.number().or(z.string()).nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'campaignSteps.create': z.looseObject({
		id: identifier.nullish(),
		campaignId: identifier.nullish(),
		comment: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.array(z.string()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
		state: z
			.looseObject({
				isActive: z.boolean().nullish(),
				position: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		activation: z
			.union([
				z.looseObject({
					afterStepId: identifier.nullish(),
					delay: z
						.union([
							z.looseObject({
								value: z.number().or(z.string()).nullish(),
								unit: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					sendAtLocalTime: z.string().nullish(),
					skipWeekdays: z.array(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'campaigns.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		senderEmail: z.string().nullish(),
		description: z.string().nullish(),
		shareUrl: z.string().nullish(),
	}),
	'campaigns.delete': z.null(),
	'campaigns.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		senderEmail: z.string().nullish(),
		description: z.string().nullish(),
		shareUrl: z.string().nullish(),
	}),
	'newsletters.getExcludedTags': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
		hasMore: z.boolean().nullish(),
	}),
	'newsletters.replaceExcludedTags': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
	}),
	'newsletters.getIncludedTags': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
		hasMore: z.boolean().nullish(),
	}),
	'newsletters.replaceIncludedTags': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
	}),
	'newsletters.getSchedule': z.looseObject({
		scheduledAt: z.string().nullish(),
	}),
	'newsletters.schedule': z.looseObject({ scheduledAt: z.string().nullish() }),
	'newsletters.send': z.null(),
	'newsletters.sendTest': z.null(),
	'campaignSteps.sendTest': z.null(),
	'automationEmails.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				content: z
					.looseObject({
						subject: z.string().nullish(),
						previewText: z.string().nullish(),
						editorType: z.string().nullish(),
						senderEmail: z.string().nullish(),
						senderName: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'automationEmails.create': z.looseObject({
		id: identifier.nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'addressedEmails.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				recipientAddress: z.string().nullish(),
				content: z
					.looseObject({
						subject: z.string().nullish(),
						previewText: z.string().nullish(),
						editorType: z.string().nullish(),
						senderEmail: z.string().nullish(),
						senderName: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'addressedEmails.create': z.looseObject({
		id: identifier.nullish(),
		recipientAddress: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'addressedEmails.get': z.looseObject({
		id: identifier,
		recipientAddress: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'addressedEmails.update': z.looseObject({
		id: identifier.nullish(),
		recipientAddress: z.string().nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'automationEmails.get': z.looseObject({
		id: identifier,
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'automationEmails.update': z.looseObject({
		id: identifier.nullish(),
		content: z
			.looseObject({
				subject: z.string().nullish(),
				previewText: z.string().nullish(),
				editorType: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyJson: z.record(z.string(), z.json()).nullish(),
				senderEmail: z.string().nullish(),
				senderName: z.string().nullish(),
			})
			.nullish(),
	}),
	'automationEmails.statistics': z.looseObject({
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
	}),
	'campaignSteps.statistics': z.looseObject({
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
	}),
	'newsletters.statistics': z.looseObject({
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
	}),
	'automationEmails.listStatistics': z.looseObject({
		items: z.array(
			z.looseObject({
				automationEmail: z
					.looseObject({
						id: identifier.nullish(),
						content: z
							.looseObject({
								subject: z.string().nullish(),
								previewText: z.string().nullish(),
								editorType: z.string().nullish(),
								senderEmail: z.string().nullish(),
								senderName: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				statistics: z
					.looseObject({
						sentAmount: z.number().or(z.string()).nullish(),
						sentAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedAmount: z.number().or(z.string()).nullish(),
						openedAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedPercent: z.number().or(z.string()).nullish(),
						spamReportAmount: z.number().or(z.string()).nullish(),
						spamReportPercent: z.number().or(z.string()).nullish(),
						bouncedAmount: z.number().or(z.string()).nullish(),
						bouncedPercent: z.number().or(z.string()).nullish(),
						clickedAmount: z.number().or(z.string()).nullish(),
						clickedPercent: z.number().or(z.string()).nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'automationEmails.summary': z.looseObject({
		timezone: z.string().nullish(),
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		byDay: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					statistics: z
						.looseObject({
							sentAmount: z.number().or(z.string()).nullish(),
							sentAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedAmount: z.number().or(z.string()).nullish(),
							openedAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedPercent: z.number().or(z.string()).nullish(),
							spamReportAmount: z.number().or(z.string()).nullish(),
							spamReportPercent: z.number().or(z.string()).nullish(),
							bouncedAmount: z.number().or(z.string()).nullish(),
							bouncedPercent: z.number().or(z.string()).nullish(),
							clickedAmount: z.number().or(z.string()).nullish(),
							clickedPercent: z.number().or(z.string()).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'campaignSteps.listStatistics': z.looseObject({
		items: z.array(
			z.looseObject({
				campaignStep: z
					.looseObject({
						id: identifier.nullish(),
						campaignId: identifier.nullish(),
						content: z
							.looseObject({
								subject: z.string().nullish(),
								previewText: z.string().nullish(),
								editorType: z.string().nullish(),
								senderEmail: z.string().nullish(),
								senderName: z.string().nullish(),
							})
							.nullish(),
						state: z
							.looseObject({
								isActive: z.boolean().nullish(),
								position: z.number().or(z.string()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				statistics: z
					.looseObject({
						sentAmount: z.number().or(z.string()).nullish(),
						sentAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedAmount: z.number().or(z.string()).nullish(),
						openedAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedPercent: z.number().or(z.string()).nullish(),
						spamReportAmount: z.number().or(z.string()).nullish(),
						spamReportPercent: z.number().or(z.string()).nullish(),
						bouncedAmount: z.number().or(z.string()).nullish(),
						bouncedPercent: z.number().or(z.string()).nullish(),
						clickedAmount: z.number().or(z.string()).nullish(),
						clickedPercent: z.number().or(z.string()).nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'campaignSteps.summary': z.looseObject({
		timezone: z.string().nullish(),
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		byDay: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					statistics: z
						.looseObject({
							sentAmount: z.number().or(z.string()).nullish(),
							sentAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedAmount: z.number().or(z.string()).nullish(),
							openedAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedPercent: z.number().or(z.string()).nullish(),
							spamReportAmount: z.number().or(z.string()).nullish(),
							spamReportPercent: z.number().or(z.string()).nullish(),
							bouncedAmount: z.number().or(z.string()).nullish(),
							bouncedPercent: z.number().or(z.string()).nullish(),
							clickedAmount: z.number().or(z.string()).nullish(),
							clickedPercent: z.number().or(z.string()).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'newsletters.listStatistics': z.looseObject({
		items: z.array(
			z.looseObject({
				newsletter: z
					.looseObject({
						id: identifier.nullish(),
						type: z.string().nullish(),
						content: z
							.looseObject({
								subject: z.string().nullish(),
								previewText: z.string().nullish(),
								editorType: z.string().nullish(),
								senderEmail: z.string().nullish(),
								senderName: z.string().nullish(),
							})
							.nullish(),
						state: z.looseObject({ isSent: z.boolean().nullish() }).nullish(),
					})
					.nullish(),
				statistics: z
					.looseObject({
						sentAmount: z.number().or(z.string()).nullish(),
						sentAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedAmount: z.number().or(z.string()).nullish(),
						openedAmountWithEnabledSpamReportFeedback: z
							.number()
							.or(z.string())
							.nullish(),
						openedPercent: z.number().or(z.string()).nullish(),
						spamReportAmount: z.number().or(z.string()).nullish(),
						spamReportPercent: z.number().or(z.string()).nullish(),
						bouncedAmount: z.number().or(z.string()).nullish(),
						bouncedPercent: z.number().or(z.string()).nullish(),
						clickedAmount: z.number().or(z.string()).nullish(),
						clickedPercent: z.number().or(z.string()).nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'newsletters.summary': z.looseObject({
		timezone: z.string().nullish(),
		summary: z
			.looseObject({
				sentAmount: z.number().or(z.string()).nullish(),
				sentAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedAmount: z.number().or(z.string()).nullish(),
				openedAmountWithEnabledSpamReportFeedback: z
					.number()
					.or(z.string())
					.nullish(),
				openedPercent: z.number().or(z.string()).nullish(),
				spamReportAmount: z.number().or(z.string()).nullish(),
				spamReportPercent: z.number().or(z.string()).nullish(),
				bouncedAmount: z.number().or(z.string()).nullish(),
				bouncedPercent: z.number().or(z.string()).nullish(),
				clickedAmount: z.number().or(z.string()).nullish(),
				clickedPercent: z.number().or(z.string()).nullish(),
			})
			.nullish(),
		byDay: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					statistics: z
						.looseObject({
							sentAmount: z.number().or(z.string()).nullish(),
							sentAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedAmount: z.number().or(z.string()).nullish(),
							openedAmountWithEnabledSpamReportFeedback: z
								.number()
								.or(z.string())
								.nullish(),
							openedPercent: z.number().or(z.string()).nullish(),
							spamReportAmount: z.number().or(z.string()).nullish(),
							spamReportPercent: z.number().or(z.string()).nullish(),
							bouncedAmount: z.number().or(z.string()).nullish(),
							bouncedPercent: z.number().or(z.string()).nullish(),
							clickedAmount: z.number().or(z.string()).nullish(),
							clickedPercent: z.number().or(z.string()).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'automationEmails.recipients': z.looseObject({
		items: z.array(
			z.looseObject({
				cursor: z.string().nullish(),
				contactId: identifier.nullish(),
				sentAt: z.string().nullish(),
				openedAt: z.string().nullish(),
				isClicked: z.boolean().nullish(),
				isBounced: z.boolean().nullish(),
				isSpamReported: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'campaignSteps.recipients': z.looseObject({
		items: z.array(
			z.looseObject({
				cursor: z.string().nullish(),
				contactId: identifier.nullish(),
				sentAt: z.string().nullish(),
				openedAt: z.string().nullish(),
				isClicked: z.boolean().nullish(),
				isBounced: z.boolean().nullish(),
				isSpamReported: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'newsletters.recipients': z.looseObject({
		items: z.array(
			z.looseObject({
				cursor: z.string().nullish(),
				contactId: identifier.nullish(),
				sentAt: z.string().nullish(),
				openedAt: z.string().nullish(),
				isClicked: z.boolean().nullish(),
				isBounced: z.boolean().nullish(),
				isSpamReported: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'guides.emailTemplate': z.looseObject({
		templateId: identifier.nullish(),
		title: z.string().nullish(),
		placeholders: z
			.array(
				z.looseObject({
					token: z.string().nullish(),
					kind: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'guides.emailHtml': z.looseObject({ result: z.string().nullish() }),
	'guides.emailSchema': z.record(z.string(), z.json()),
	'pages.replaceContent': z.looseObject({ result: z.string().nullish() }),
	'pages.previewTemplate': z.looseObject({
		templateId: identifier.nullish(),
		pageType: z.string().nullish(),
		title: z.string().nullish(),
		placeholders: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		templateSet: z.string().nullish(),
	}),
	'pages.applyTemplate': z.looseObject({
		pageId: identifier.nullish(),
		templateId: identifier.nullish(),
	}),
	'guides.themeSchema': z.looseObject({
		themeSchema: z.record(z.string(), z.json()).nullish(),
		colorPool: z
			.looseObject({
				format: z.string().nullish(),
				entries: z.array(z.string()).nullish(),
			})
			.nullish(),
		fontPool: z
			.looseObject({
				format: z.string().nullish(),
				entries: z.array(z.string()).nullish(),
			})
			.nullish(),
		themeSeed: z.record(z.string(), z.string()).nullish(),
	}),
	'guides.pageContent': z.looseObject({ result: z.string().nullish() }),
	'guides.pageEditing': z.looseObject({ result: z.string().nullish() }),
	'guides.pageSchema': z.record(z.string(), z.json()),
	'guides.pageTemplate': z.looseObject({
		templateId: identifier.nullish(),
		pageType: z.string().nullish(),
		title: z.string().nullish(),
		placeholders: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		templateSet: z.string().nullish(),
	}),
	'coupons.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				innerName: z.string().nullish(),
				code: z.string().nullish(),
				discountAmount: z.number().or(z.string()).nullish(),
				discountType: z.string().nullish(),
				expirationDate: z.string().nullish(),
				limitOfUse: z.number().or(z.string()).nullish(),
				active: z.boolean().nullish(),
				currency: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'coupons.create': z.looseObject({
		id: identifier.nullish(),
		innerName: z.string().nullish(),
		code: z.string().nullish(),
		discountAmount: z.number().or(z.string()).nullish(),
		discountType: z.string().nullish(),
		expirationDate: z.string().nullish(),
		limitOfUse: z.number().or(z.string()).nullish(),
		active: z.boolean().nullish(),
		currency: z.string().nullish(),
	}),
	'coupons.get': z.looseObject({
		id: identifier,
		innerName: z.string().nullish(),
		code: z.string().nullish(),
		discountAmount: z.number().or(z.string()).nullish(),
		discountType: z.string().nullish(),
		expirationDate: z.string().nullish(),
		limitOfUse: z.number().or(z.string()).nullish(),
		active: z.boolean().nullish(),
		currency: z.string().nullish(),
	}),
	'coupons.delete': z.null(),
	'coupons.update': z.looseObject({
		id: identifier.nullish(),
		innerName: z.string().nullish(),
		code: z.string().nullish(),
		discountAmount: z.number().or(z.string()).nullish(),
		discountType: z.string().nullish(),
		expirationDate: z.string().nullish(),
		limitOfUse: z.number().or(z.string()).nullish(),
		active: z.boolean().nullish(),
		currency: z.string().nullish(),
	}),
	'coupons.editDetails': z.looseObject({
		id: identifier.nullish(),
		innerName: z.string().nullish(),
		code: z.string().nullish(),
		discountAmount: z.number().or(z.string()).nullish(),
		discountType: z.string().nullish(),
		expirationDate: z.string().nullish(),
		limitOfUse: z.number().or(z.string()).nullish(),
		active: z.boolean().nullish(),
		currency: z.string().nullish(),
	}),
	'pricePlans.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				innerName: z.string().nullish(),
				statementDescriptor: z.string().nullish(),
				statementDescriptorKatakana: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.number().or(z.string()).nullish(),
				currency: z.string().nullish(),
				recurringOptions: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							trialPeriod: z.number().or(z.string()).nullish(),
							trialInterval: z.string().nullish(),
							interval: z.string().nullish(),
							intervalCount: z.number().or(z.string()).nullish(),
							limitOfPayments: z.number().or(z.string()).nullish(),
						}),
						z.null(),
					])
					.nullish(),
				category: z.string().nullish(),
				taxBehavior: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'pricePlans.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		innerName: z.string().nullish(),
		statementDescriptor: z.string().nullish(),
		statementDescriptorKatakana: z.string().nullish(),
		type: z.string().nullish(),
		amount: z.number().or(z.string()).nullish(),
		currency: z.string().nullish(),
		recurringOptions: z
			.union([
				z.looseObject({
					id: identifier.nullish(),
					trialPeriod: z.number().or(z.string()).nullish(),
					trialInterval: z.string().nullish(),
					interval: z.string().nullish(),
					intervalCount: z.number().or(z.string()).nullish(),
					limitOfPayments: z.number().or(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
		category: z.string().nullish(),
		taxBehavior: z.string().nullish(),
	}),
	'pricePlans.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		innerName: z.string().nullish(),
		statementDescriptor: z.string().nullish(),
		statementDescriptorKatakana: z.string().nullish(),
		type: z.string().nullish(),
		amount: z.number().or(z.string()).nullish(),
		currency: z.string().nullish(),
		recurringOptions: z
			.union([
				z.looseObject({
					id: identifier.nullish(),
					trialPeriod: z.number().or(z.string()).nullish(),
					trialInterval: z.string().nullish(),
					interval: z.string().nullish(),
					intervalCount: z.number().or(z.string()).nullish(),
					limitOfPayments: z.number().or(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
		category: z.string().nullish(),
		taxBehavior: z.string().nullish(),
	}),
	'pricePlans.delete': z.null(),
	'pricePlans.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		innerName: z.string().nullish(),
		statementDescriptor: z.string().nullish(),
		statementDescriptorKatakana: z.string().nullish(),
		type: z.string().nullish(),
		amount: z.number().or(z.string()).nullish(),
		currency: z.string().nullish(),
		recurringOptions: z
			.union([
				z.looseObject({
					id: identifier.nullish(),
					trialPeriod: z.number().or(z.string()).nullish(),
					trialInterval: z.string().nullish(),
					interval: z.string().nullish(),
					intervalCount: z.number().or(z.string()).nullish(),
					limitOfPayments: z.number().or(z.string()).nullish(),
				}),
				z.null(),
			])
			.nullish(),
		category: z.string().nullish(),
		taxBehavior: z.string().nullish(),
	}),
	'digitalProducts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				source: z.string().nullish(),
				createdAt: z.string().nullish(),
				pricePlansCount: z.number().or(z.string()).nullish(),
				resourcesCount: z.number().or(z.string()).nullish(),
				confirmationEmailId: identifier.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'digitalProducts.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		source: z.string().nullish(),
		createdAt: z.string().nullish(),
		resources: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					createdAt: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
					courseId: identifier.nullish(),
					courseBundleId: identifier.nullish(),
					enrollmentAccessType: z.string().nullish(),
					enrollmentDrippingAccessCourseId: identifier.nullish(),
					expirationPeriod: z.number().or(z.string()).nullish(),
					accessFrom: z.string().nullish(),
					modules: z.array(z.number().or(z.string())).nullish(),
					dataFileId: identifier.nullish(),
				}),
			)
			.nullish(),
		pricePlans: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					innerName: z.string().nullish(),
					statementDescriptor: z.string().nullish(),
					statementDescriptorKatakana: z.string().nullish(),
					type: z.string().nullish(),
					amount: z.number().or(z.string()).nullish(),
					currency: z.string().nullish(),
					recurringOptions: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								trialPeriod: z.number().or(z.string()).nullish(),
								trialInterval: z.string().nullish(),
								interval: z.string().nullish(),
								intervalCount: z.number().or(z.string()).nullish(),
								limitOfPayments: z.number().or(z.string()).nullish(),
							}),
							z.null(),
						])
						.nullish(),
					category: z.string().nullish(),
					taxBehavior: z.string().nullish(),
				}),
			)
			.nullish(),
		confirmationEmailId: identifier.nullish(),
	}),
	'digitalProducts.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		source: z.string().nullish(),
		createdAt: z.string().nullish(),
		resources: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					createdAt: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
					courseId: identifier.nullish(),
					courseBundleId: identifier.nullish(),
					enrollmentAccessType: z.string().nullish(),
					enrollmentDrippingAccessCourseId: identifier.nullish(),
					expirationPeriod: z.number().or(z.string()).nullish(),
					accessFrom: z.string().nullish(),
					modules: z.array(z.number().or(z.string())).nullish(),
					dataFileId: identifier.nullish(),
				}),
			)
			.nullish(),
		pricePlans: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					innerName: z.string().nullish(),
					statementDescriptor: z.string().nullish(),
					statementDescriptorKatakana: z.string().nullish(),
					type: z.string().nullish(),
					amount: z.number().or(z.string()).nullish(),
					currency: z.string().nullish(),
					recurringOptions: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								trialPeriod: z.number().or(z.string()).nullish(),
								trialInterval: z.string().nullish(),
								interval: z.string().nullish(),
								intervalCount: z.number().or(z.string()).nullish(),
								limitOfPayments: z.number().or(z.string()).nullish(),
							}),
							z.null(),
						])
						.nullish(),
					category: z.string().nullish(),
					taxBehavior: z.string().nullish(),
				}),
			)
			.nullish(),
		confirmationEmailId: identifier.nullish(),
	}),
	'digitalProducts.delete': z.null(),
	'digitalProducts.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		source: z.string().nullish(),
		createdAt: z.string().nullish(),
		resources: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					createdAt: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
					courseId: identifier.nullish(),
					courseBundleId: identifier.nullish(),
					enrollmentAccessType: z.string().nullish(),
					enrollmentDrippingAccessCourseId: identifier.nullish(),
					expirationPeriod: z.number().or(z.string()).nullish(),
					accessFrom: z.string().nullish(),
					modules: z.array(z.number().or(z.string())).nullish(),
					dataFileId: identifier.nullish(),
				}),
			)
			.nullish(),
		pricePlans: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					innerName: z.string().nullish(),
					statementDescriptor: z.string().nullish(),
					statementDescriptorKatakana: z.string().nullish(),
					type: z.string().nullish(),
					amount: z.number().or(z.string()).nullish(),
					currency: z.string().nullish(),
					recurringOptions: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								trialPeriod: z.number().or(z.string()).nullish(),
								trialInterval: z.string().nullish(),
								interval: z.string().nullish(),
								intervalCount: z.number().or(z.string()).nullish(),
								limitOfPayments: z.number().or(z.string()).nullish(),
							}),
							z.null(),
						])
						.nullish(),
					category: z.string().nullish(),
					taxBehavior: z.string().nullish(),
				}),
			)
			.nullish(),
		confirmationEmailId: identifier.nullish(),
	}),
	'digitalProducts.editDetails': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		source: z.string().nullish(),
		createdAt: z.string().nullish(),
		resources: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					createdAt: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
					courseId: identifier.nullish(),
					courseBundleId: identifier.nullish(),
					enrollmentAccessType: z.string().nullish(),
					enrollmentDrippingAccessCourseId: identifier.nullish(),
					expirationPeriod: z.number().or(z.string()).nullish(),
					accessFrom: z.string().nullish(),
					modules: z.array(z.number().or(z.string())).nullish(),
					dataFileId: identifier.nullish(),
				}),
			)
			.nullish(),
		pricePlans: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					innerName: z.string().nullish(),
					statementDescriptor: z.string().nullish(),
					statementDescriptorKatakana: z.string().nullish(),
					type: z.string().nullish(),
					amount: z.number().or(z.string()).nullish(),
					currency: z.string().nullish(),
					recurringOptions: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								trialPeriod: z.number().or(z.string()).nullish(),
								trialInterval: z.string().nullish(),
								interval: z.string().nullish(),
								intervalCount: z.number().or(z.string()).nullish(),
								limitOfPayments: z.number().or(z.string()).nullish(),
							}),
							z.null(),
						])
						.nullish(),
					category: z.string().nullish(),
					taxBehavior: z.string().nullish(),
				}),
			)
			.nullish(),
		confirmationEmailId: identifier.nullish(),
	}),
	'offers.create': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		affiliateCommission: z.number().or(z.string()).nullish(),
		payoutDelay: z.number().or(z.string()).nullish(),
		bumps: z.array(z.number().or(z.string())).nullish(),
		bumpParentId: identifier.nullish(),
		type: z.string().nullish(),
		digitalProductId: identifier.nullish(),
		physicalProductId: identifier.nullish(),
		coupons: z.array(z.number().or(z.string())).nullish(),
		saleLimit: z.number().or(z.string()).nullish(),
		saleLimitFunnelStepRedirectId: identifier.nullish(),
		saleLimitUpdatedAt: z.string().nullish(),
		saleSettings: z
			.union([
				z.looseObject({
					externalId: identifier.nullish(),
					createdAt: z.string().nullish(),
					currency: z.string().nullish(),
					paymentMethods: z.array(z.string()).nullish(),
					disableTax: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'offers.get': z.looseObject({
		id: identifier,
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		affiliateCommission: z.number().or(z.string()).nullish(),
		payoutDelay: z.number().or(z.string()).nullish(),
		bumps: z.array(z.number().or(z.string())).nullish(),
		bumpParentId: identifier.nullish(),
		type: z.string().nullish(),
		digitalProductId: identifier.nullish(),
		physicalProductId: identifier.nullish(),
		coupons: z.array(z.number().or(z.string())).nullish(),
		saleLimit: z.number().or(z.string()).nullish(),
		saleLimitFunnelStepRedirectId: identifier.nullish(),
		saleLimitUpdatedAt: z.string().nullish(),
		saleSettings: z
			.union([
				z.looseObject({
					externalId: identifier.nullish(),
					createdAt: z.string().nullish(),
					currency: z.string().nullish(),
					paymentMethods: z.array(z.string()).nullish(),
					disableTax: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'offers.update': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		affiliateCommission: z.number().or(z.string()).nullish(),
		payoutDelay: z.number().or(z.string()).nullish(),
		bumps: z.array(z.number().or(z.string())).nullish(),
		bumpParentId: identifier.nullish(),
		type: z.string().nullish(),
		digitalProductId: identifier.nullish(),
		physicalProductId: identifier.nullish(),
		coupons: z.array(z.number().or(z.string())).nullish(),
		saleLimit: z.number().or(z.string()).nullish(),
		saleLimitFunnelStepRedirectId: identifier.nullish(),
		saleLimitUpdatedAt: z.string().nullish(),
		saleSettings: z
			.union([
				z.looseObject({
					externalId: identifier.nullish(),
					createdAt: z.string().nullish(),
					currency: z.string().nullish(),
					paymentMethods: z.array(z.string()).nullish(),
					disableTax: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
	}),
	'physicalProducts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				sku: z.string().nullish(),
				currency: z.string().nullish(),
				price: z.number().or(z.string()).nullish(),
				limitStock: z.boolean().nullish(),
				stock: z.number().or(z.string()).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'physicalProducts.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		tax: z.number().or(z.string()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		sku: z.string().nullish(),
		currency: z.string().nullish(),
		price: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		limitStock: z.boolean().nullish(),
		stock: z.number().or(z.string()).nullish(),
		weight: z.number().or(z.string()).nullish(),
		shippingFeesDisabled: z.boolean().nullish(),
		pricePlan: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				innerName: z.string().nullish(),
				statementDescriptor: z.string().nullish(),
				statementDescriptorKatakana: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.number().or(z.string()).nullish(),
				currency: z.string().nullish(),
				recurringOptions: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							trialPeriod: z.number().or(z.string()).nullish(),
							trialInterval: z.string().nullish(),
							interval: z.string().nullish(),
							intervalCount: z.number().or(z.string()).nullish(),
							limitOfPayments: z.number().or(z.string()).nullish(),
						}),
						z.null(),
					])
					.nullish(),
				category: z.string().nullish(),
				taxBehavior: z.string().nullish(),
			})
			.nullish(),
		images: z.array(z.number().or(z.string())).nullish(),
		options: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					optionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		productVariants: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					sku: z.string().nullish(),
					price: z.number().or(z.string()).nullish(),
					imageId: identifier.nullish(),
					stock: z.number().or(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					pricePlan: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								innerName: z.string().nullish(),
								statementDescriptor: z.string().nullish(),
								statementDescriptorKatakana: z.string().nullish(),
								type: z.string().nullish(),
								amount: z.number().or(z.string()).nullish(),
								currency: z.string().nullish(),
								recurringOptions: z
									.union([
										z.looseObject({
											id: identifier.nullish(),
											trialPeriod: z.number().or(z.string()).nullish(),
											trialInterval: z.string().nullish(),
											interval: z.string().nullish(),
											intervalCount: z.number().or(z.string()).nullish(),
											limitOfPayments: z.number().or(z.string()).nullish(),
										}),
										z.null(),
									])
									.nullish(),
								category: z.string().nullish(),
								taxBehavior: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					optionValueIds: z.array(z.string()).nullish(),
					productOptionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'physicalProducts.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		tax: z.number().or(z.string()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		sku: z.string().nullish(),
		currency: z.string().nullish(),
		price: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		limitStock: z.boolean().nullish(),
		stock: z.number().or(z.string()).nullish(),
		weight: z.number().or(z.string()).nullish(),
		shippingFeesDisabled: z.boolean().nullish(),
		pricePlan: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				innerName: z.string().nullish(),
				statementDescriptor: z.string().nullish(),
				statementDescriptorKatakana: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.number().or(z.string()).nullish(),
				currency: z.string().nullish(),
				recurringOptions: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							trialPeriod: z.number().or(z.string()).nullish(),
							trialInterval: z.string().nullish(),
							interval: z.string().nullish(),
							intervalCount: z.number().or(z.string()).nullish(),
							limitOfPayments: z.number().or(z.string()).nullish(),
						}),
						z.null(),
					])
					.nullish(),
				category: z.string().nullish(),
				taxBehavior: z.string().nullish(),
			})
			.nullish(),
		images: z.array(z.number().or(z.string())).nullish(),
		options: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					optionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		productVariants: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					sku: z.string().nullish(),
					price: z.number().or(z.string()).nullish(),
					imageId: identifier.nullish(),
					stock: z.number().or(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					pricePlan: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								innerName: z.string().nullish(),
								statementDescriptor: z.string().nullish(),
								statementDescriptorKatakana: z.string().nullish(),
								type: z.string().nullish(),
								amount: z.number().or(z.string()).nullish(),
								currency: z.string().nullish(),
								recurringOptions: z
									.union([
										z.looseObject({
											id: identifier.nullish(),
											trialPeriod: z.number().or(z.string()).nullish(),
											trialInterval: z.string().nullish(),
											interval: z.string().nullish(),
											intervalCount: z.number().or(z.string()).nullish(),
											limitOfPayments: z.number().or(z.string()).nullish(),
										}),
										z.null(),
									])
									.nullish(),
								category: z.string().nullish(),
								taxBehavior: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					optionValueIds: z.array(z.string()).nullish(),
					productOptionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'physicalProducts.delete': z.null(),
	'physicalProducts.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		tax: z.number().or(z.string()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		sku: z.string().nullish(),
		currency: z.string().nullish(),
		price: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		limitStock: z.boolean().nullish(),
		stock: z.number().or(z.string()).nullish(),
		weight: z.number().or(z.string()).nullish(),
		shippingFeesDisabled: z.boolean().nullish(),
		pricePlan: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				innerName: z.string().nullish(),
				statementDescriptor: z.string().nullish(),
				statementDescriptorKatakana: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.number().or(z.string()).nullish(),
				currency: z.string().nullish(),
				recurringOptions: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							trialPeriod: z.number().or(z.string()).nullish(),
							trialInterval: z.string().nullish(),
							interval: z.string().nullish(),
							intervalCount: z.number().or(z.string()).nullish(),
							limitOfPayments: z.number().or(z.string()).nullish(),
						}),
						z.null(),
					])
					.nullish(),
				category: z.string().nullish(),
				taxBehavior: z.string().nullish(),
			})
			.nullish(),
		images: z.array(z.number().or(z.string())).nullish(),
		options: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					optionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		productVariants: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					sku: z.string().nullish(),
					price: z.number().or(z.string()).nullish(),
					imageId: identifier.nullish(),
					stock: z.number().or(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					pricePlan: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								innerName: z.string().nullish(),
								statementDescriptor: z.string().nullish(),
								statementDescriptorKatakana: z.string().nullish(),
								type: z.string().nullish(),
								amount: z.number().or(z.string()).nullish(),
								currency: z.string().nullish(),
								recurringOptions: z
									.union([
										z.looseObject({
											id: identifier.nullish(),
											trialPeriod: z.number().or(z.string()).nullish(),
											trialInterval: z.string().nullish(),
											interval: z.string().nullish(),
											intervalCount: z.number().or(z.string()).nullish(),
											limitOfPayments: z.number().or(z.string()).nullish(),
										}),
										z.null(),
									])
									.nullish(),
								category: z.string().nullish(),
								taxBehavior: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					optionValueIds: z.array(z.string()).nullish(),
					productOptionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'physicalProducts.editDetails': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		tax: z.number().or(z.string()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		sku: z.string().nullish(),
		currency: z.string().nullish(),
		price: z.number().or(z.string()).nullish(),
		description: z.string().nullish(),
		limitStock: z.boolean().nullish(),
		stock: z.number().or(z.string()).nullish(),
		weight: z.number().or(z.string()).nullish(),
		shippingFeesDisabled: z.boolean().nullish(),
		pricePlan: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				innerName: z.string().nullish(),
				statementDescriptor: z.string().nullish(),
				statementDescriptorKatakana: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.number().or(z.string()).nullish(),
				currency: z.string().nullish(),
				recurringOptions: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							trialPeriod: z.number().or(z.string()).nullish(),
							trialInterval: z.string().nullish(),
							interval: z.string().nullish(),
							intervalCount: z.number().or(z.string()).nullish(),
							limitOfPayments: z.number().or(z.string()).nullish(),
						}),
						z.null(),
					])
					.nullish(),
				category: z.string().nullish(),
				taxBehavior: z.string().nullish(),
			})
			.nullish(),
		images: z.array(z.number().or(z.string())).nullish(),
		options: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					optionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		productVariants: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					sku: z.string().nullish(),
					price: z.number().or(z.string()).nullish(),
					imageId: identifier.nullish(),
					stock: z.number().or(z.string()).nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					pricePlan: z
						.union([
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								innerName: z.string().nullish(),
								statementDescriptor: z.string().nullish(),
								statementDescriptorKatakana: z.string().nullish(),
								type: z.string().nullish(),
								amount: z.number().or(z.string()).nullish(),
								currency: z.string().nullish(),
								recurringOptions: z
									.union([
										z.looseObject({
											id: identifier.nullish(),
											trialPeriod: z.number().or(z.string()).nullish(),
											trialInterval: z.string().nullish(),
											interval: z.string().nullish(),
											intervalCount: z.number().or(z.string()).nullish(),
											limitOfPayments: z.number().or(z.string()).nullish(),
										}),
										z.null(),
									])
									.nullish(),
								category: z.string().nullish(),
								taxBehavior: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					optionValueIds: z.array(z.string()).nullish(),
					productOptionValues: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'saleSettings.listMethods': z.looseObject({
		paymentMethods: z.array(z.string()).nullish(),
	}),
	'saleSettings.get': z.looseObject({
		externalId: identifier.nullish(),
		createdAt: z.string().nullish(),
		currency: z.string().nullish(),
		paymentMethods: z.array(z.string()).nullish(),
		disableTax: z.boolean().nullish(),
	}),
	'saleSettings.update': z.looseObject({
		externalId: identifier.nullish(),
		createdAt: z.string().nullish(),
		currency: z.string().nullish(),
		paymentMethods: z.array(z.string()).nullish(),
		disableTax: z.boolean().nullish(),
	}),
	'guides.payment': z.looseObject({ result: z.string().nullish() }),
	'smsTemplates.list': z.looseObject({
		items: z.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		),
		hasMore: z.boolean().nullish(),
	}),
	'smsTemplates.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		content: z.string().nullish(),
		senderType: z.string().nullish(),
		phoneNumber: z.string().nullish(),
		alphanumericSender: z.string().nullish(),
		messageServiceSid: z.string().nullish(),
	}),
	'sms.listServices': z.looseObject({
		items: z.array(
			z.looseObject({ sid: z.string().nullish(), name: z.string().nullish() }),
		),
		hasMore: z.boolean().nullish(),
	}),
	'sms.listNumbers': z.looseObject({
		phoneNumbers: z.array(z.string()).nullish(),
	}),
	'smsTemplates.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		content: z.string().nullish(),
		senderType: z.string().nullish(),
		phoneNumber: z.string().nullish(),
		alphanumericSender: z.string().nullish(),
		messageServiceSid: z.string().nullish(),
	}),
	'smsTemplates.delete': z.null(),
	'smsTemplates.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		content: z.string().nullish(),
		senderType: z.string().nullish(),
		phoneNumber: z.string().nullish(),
		alphanumericSender: z.string().nullish(),
		messageServiceSid: z.string().nullish(),
	}),
	'sms.getAccount': z.looseObject({
		accountSid: z.string().nullish(),
		deactivated: z.boolean().nullish(),
		accountName: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'courses.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				locale: z.string().nullish(),
				domainName: z.string().nullish(),
				path: z.string().nullish(),
				active: z.boolean().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				modules: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'enrollments.create': z.looseObject({
		id: identifier.nullish(),
		contact: z
			.looseObject({
				id: identifier.nullish(),
				email: z.string().nullish(),
				registeredAt: z.string().nullish(),
				locale: z.string().nullish(),
				sourceURL: z.string().nullish(),
				unsubscribed: z.boolean().nullish(),
				bounced: z.boolean().nullish(),
				needsConfirmation: z.boolean().nullish(),
			})
			.nullish(),
		course: z
			.looseObject({
				id: identifier.nullish(),
				locale: z.string().nullish(),
				path: z.string().nullish(),
				active: z.boolean().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		accessType: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'enrollments.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contact: z
					.looseObject({
						id: identifier.nullish(),
						email: z.string().nullish(),
						registeredAt: z.string().nullish(),
						locale: z.string().nullish(),
						sourceURL: z.string().nullish(),
						unsubscribed: z.boolean().nullish(),
						bounced: z.boolean().nullish(),
						needsConfirmation: z.boolean().nullish(),
					})
					.nullish(),
				course: z
					.looseObject({
						id: identifier.nullish(),
						locale: z.string().nullish(),
						path: z.string().nullish(),
						active: z.boolean().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				accessType: z.string().nullish(),
				active: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'enrollments.delete': z.null(),
	'courses.listThemes': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				default: z.boolean().nullish(),
				colorSet: z
					.looseObject({
						background: z.string().nullish(),
						blockBackground: z.string().nullish(),
						disabled: z.string().nullish(),
						headerBackground: z.string().nullish(),
						headerText: z.string().nullish(),
						primary: z.string().nullish(),
						secondary: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'courses.get': z.looseObject({
		id: identifier,
		locale: z.string().nullish(),
		domain: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		path: z.string().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		deactivatedAt: z.string().nullish(),
		courseType: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		fontFamily: z.string().nullish(),
		headlineFontFamily: z.string().nullish(),
		instructorName: z.string().nullish(),
		embeddedCode: z.string().nullish(),
		showModulesTitles: z.boolean().nullish(),
		issueCertificateUponCompletion: z.boolean().nullish(),
		theme: z
			.union([
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
				z.null(),
			])
			.nullish(),
		salesFunnelStepId: identifier.nullish(),
		image: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		logo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		teacherPhoto: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		signature: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		certificateLogo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		emailRemindersEnabled: z.boolean().nullish(),
		duplicationStatus: z.string().nullish(),
		shareUrl: z.string().nullish(),
		courseOwnerUrl: z.string().nullish(),
		courseEditUrl: z.string().nullish(),
		coursePublicUrl: z.string().nullish(),
	}),
	'courses.delete': z.null(),
	'courses.update': z.looseObject({
		id: identifier.nullish(),
		locale: z.string().nullish(),
		domain: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		path: z.string().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		deactivatedAt: z.string().nullish(),
		courseType: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		fontFamily: z.string().nullish(),
		headlineFontFamily: z.string().nullish(),
		instructorName: z.string().nullish(),
		embeddedCode: z.string().nullish(),
		showModulesTitles: z.boolean().nullish(),
		issueCertificateUponCompletion: z.boolean().nullish(),
		theme: z
			.union([
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
				z.null(),
			])
			.nullish(),
		salesFunnelStepId: identifier.nullish(),
		image: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		logo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		teacherPhoto: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		signature: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		certificateLogo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		emailRemindersEnabled: z.boolean().nullish(),
		duplicationStatus: z.string().nullish(),
		shareUrl: z.string().nullish(),
		courseOwnerUrl: z.string().nullish(),
		courseEditUrl: z.string().nullish(),
		coursePublicUrl: z.string().nullish(),
	}),
	'courses.editDetails': z.looseObject({
		id: identifier.nullish(),
		locale: z.string().nullish(),
		domain: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		path: z.string().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		deactivatedAt: z.string().nullish(),
		courseType: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		fontFamily: z.string().nullish(),
		headlineFontFamily: z.string().nullish(),
		instructorName: z.string().nullish(),
		embeddedCode: z.string().nullish(),
		showModulesTitles: z.boolean().nullish(),
		issueCertificateUponCompletion: z.boolean().nullish(),
		theme: z
			.union([
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
				z.null(),
			])
			.nullish(),
		salesFunnelStepId: identifier.nullish(),
		image: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		logo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		teacherPhoto: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		signature: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		certificateLogo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		emailRemindersEnabled: z.boolean().nullish(),
		duplicationStatus: z.string().nullish(),
		shareUrl: z.string().nullish(),
		courseOwnerUrl: z.string().nullish(),
		courseEditUrl: z.string().nullish(),
		coursePublicUrl: z.string().nullish(),
	}),
	'modules.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				courseId: identifier.nullish(),
				courseType: z.string().nullish(),
				name: z.string().nullish(),
				position: z.number().or(z.string()).nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'modules.get': z.looseObject({
		id: identifier,
		courseId: identifier.nullish(),
		courseType: z.string().nullish(),
		name: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'modules.delete': z.null(),
	'modules.update': z.looseObject({
		id: identifier.nullish(),
		courseId: identifier.nullish(),
		courseType: z.string().nullish(),
		name: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'courses.createClassic': z.looseObject({
		id: identifier.nullish(),
		locale: z.string().nullish(),
		domain: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		path: z.string().nullish(),
		active: z.boolean().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		deactivatedAt: z.string().nullish(),
		courseType: z.string().nullish(),
		createdAt: z.string().nullish(),
		color: z.string().nullish(),
		fontFamily: z.string().nullish(),
		headlineFontFamily: z.string().nullish(),
		instructorName: z.string().nullish(),
		embeddedCode: z.string().nullish(),
		showModulesTitles: z.boolean().nullish(),
		issueCertificateUponCompletion: z.boolean().nullish(),
		theme: z
			.union([
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
				z.null(),
			])
			.nullish(),
		salesFunnelStepId: identifier.nullish(),
		image: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		logo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		teacherPhoto: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		signature: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		certificateLogo: z
			.union([
				z.looseObject({
					dataFileId: identifier.nullish(),
					url: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		emailRemindersEnabled: z.boolean().nullish(),
		duplicationStatus: z.string().nullish(),
		shareUrl: z.string().nullish(),
		courseOwnerUrl: z.string().nullish(),
		courseEditUrl: z.string().nullish(),
		coursePublicUrl: z.string().nullish(),
	}),
	'modules.create': z.looseObject({
		id: identifier.nullish(),
		courseId: identifier.nullish(),
		courseType: z.string().nullish(),
		name: z.string().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'courses.listModulesWithLectures': z.looseObject({
		items: z.array(
			z.looseObject({
				courseId: identifier.nullish(),
				courseType: z.string().nullish(),
				modules: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							position: z.number().or(z.string()).nullish(),
							lectures: z
								.array(
									z.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										active: z.boolean().nullish(),
										position: z.number().or(z.string()).nullish(),
										delayBeforePreviousLecture: z
											.number()
											.or(z.string())
											.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'courses.activate': z.null(),
	'courses.deactivate': z.null(),
	'lectures.get': z.looseObject({
		id: identifier,
		courseId: identifier.nullish(),
		moduleId: identifier.nullish(),
		name: z.string().nullish(),
		active: z.boolean().nullish(),
		position: z.number().or(z.string()).nullish(),
		editorType: z.string().nullish(),
		showComments: z.boolean().nullish(),
		delayBeforePreviousLecture: z.number().or(z.string()).nullish(),
	}),
	'lectures.delete': z.null(),
	'lectures.update': z.looseObject({
		id: identifier.nullish(),
		courseId: identifier.nullish(),
		moduleId: identifier.nullish(),
		name: z.string().nullish(),
		active: z.boolean().nullish(),
		position: z.number().or(z.string()).nullish(),
		editorType: z.string().nullish(),
		showComments: z.boolean().nullish(),
		delayBeforePreviousLecture: z.number().or(z.string()).nullish(),
	}),
	'lectures.editDetails': z.looseObject({
		id: identifier.nullish(),
		courseId: identifier.nullish(),
		moduleId: identifier.nullish(),
		name: z.string().nullish(),
		active: z.boolean().nullish(),
		position: z.number().or(z.string()).nullish(),
		editorType: z.string().nullish(),
		showComments: z.boolean().nullish(),
		delayBeforePreviousLecture: z.number().or(z.string()).nullish(),
	}),
	'lectures.activate': z.null(),
	'lectures.deactivate': z.null(),
	'lectures.createClassic': z.looseObject({
		id: identifier.nullish(),
		courseId: identifier.nullish(),
		moduleId: identifier.nullish(),
		pageId: identifier.nullish(),
		name: z.string().nullish(),
		active: z.boolean().nullish(),
		position: z.number().or(z.string()).nullish(),
	}),
	'guides.courses': z.looseObject({ result: z.string().nullish() }),
	'subscriptions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				createdAt: z.string().nullish(),
				status: z.string().nullish(),
				completedAt: z.string().nullish(),
				cancelledAt: z.string().nullish(),
				pricePlan: z
					.union([
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							innerName: z.string().nullish(),
							statementDescriptor: z.string().nullish(),
							amount: z.number().or(z.string()).nullish(),
							currency: z.string().nullish(),
							type: z.string().nullish(),
							recurringOptions: z
								.union([
									z.looseObject({
										id: identifier.nullish(),
										trialPeriod: z.number().or(z.string()).nullish(),
										trialInterval: z.string().nullish(),
										interval: z.string().nullish(),
										intervalCount: z.number().or(z.string()).nullish(),
										limitOfPayments: z.number().or(z.string()).nullish(),
									}),
									z.null(),
								])
								.nullish(),
						}),
						z.null(),
					])
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'subscriptions.cancel': z.null(),
	'tags.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'tags.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'tags.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'tags.rename': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'tags.delete': z.null(),
	'webhooks.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				active: z.boolean().nullish(),
				subscriptions: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							event: z.string().nullish(),
							schemaVersion: z.number().or(z.string()).nullish(),
							disabledAt: z.string().nullish(),
							disabledReason: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'webhooks.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		active: z.boolean().nullish(),
		subscriptions: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					event: z.string().nullish(),
					schemaVersion: z.number().or(z.string()).nullish(),
					disabledAt: z.string().nullish(),
					disabledReason: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		url: z.string().nullish(),
		active: z.boolean().nullish(),
		subscriptions: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					event: z.string().nullish(),
					schemaVersion: z.number().or(z.string()).nullish(),
					disabledAt: z.string().nullish(),
					disabledReason: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'webhooks.delete': z.null(),
	'webhooks.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		active: z.boolean().nullish(),
		subscriptions: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					event: z.string().nullish(),
					schemaVersion: z.number().or(z.string()).nullish(),
					disabledAt: z.string().nullish(),
					disabledReason: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'workflowSteps.replace': z.union([
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					tagId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					courseAccessType: z.json().nullish(),
					courseModuleIds: z.array(z.json()).nullish(),
					startingLectureId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					automationEmailId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					automationEmailToSpecificAddressId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					smsTemplateId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					webhookUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					campaignId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					groups: z
						.array(
							z.array(
								z.union([
									z.looseObject({
										operator: z.string().nullish(),
										value: z.number().or(z.string()).nullish(),
										field: z.string().nullish(),
									}),
									z.looseObject({
										operator: z.string().nullish(),
										value: z.string().nullish(),
										field: z.string().nullish(),
									}),
								]),
							),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					date: z.string().nullish(),
					timezone: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					duration: z.number().or(z.string()).nullish(),
					unit: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					bookingEventId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					funnelStepId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.union([
					z.looseObject({
						courseId: identifier.nullish(),
						moduleId: identifier.nullish(),
						lectureId: z.null().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						courseId: identifier.nullish(),
						moduleId: identifier.nullish(),
						lectureId: identifier.nullish(),
						type: z.string().nullish(),
					}),
				])
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					moduleId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
	]),
	'workflowSteps.delete': z.null(),
	'workflowSteps.list': z.looseObject({
		items: z.array(
			z.union([
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							tagId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							courseId: identifier.nullish(),
							courseAccessType: z.json().nullish(),
							courseModuleIds: z.array(z.json()).nullish(),
							startingLectureId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							courseId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							automationEmailId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							automationEmailToSpecificAddressId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							smsTemplateId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							webhookUrl: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							campaignId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							groups: z
								.array(
									z.array(
										z.union([
											z.looseObject({
												operator: z.string().nullish(),
												value: z.number().or(z.string()).nullish(),
												field: z.string().nullish(),
											}),
											z.looseObject({
												operator: z.string().nullish(),
												value: z.string().nullish(),
												field: z.string().nullish(),
											}),
										]),
									),
								)
								.nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							date: z.string().nullish(),
							timezone: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							duration: z.number().or(z.string()).nullish(),
							unit: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							bookingEventId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							funnelStepId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.union([
							z.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
								lectureId: z.null().nullish(),
								type: z.string().nullish(),
							}),
							z.looseObject({
								courseId: identifier.nullish(),
								moduleId: identifier.nullish(),
								lectureId: identifier.nullish(),
								type: z.string().nullish(),
							}),
						])
						.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					afterStepId: identifier.nullish(),
					branch: z.string().nullish(),
					type: z.string().nullish(),
					payload: z
						.looseObject({
							courseId: identifier.nullish(),
							moduleId: identifier.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
		hasMore: z.boolean().nullish(),
	}),
	'workflowSteps.create': z.union([
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					tagId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					courseAccessType: z.json().nullish(),
					courseModuleIds: z.array(z.json()).nullish(),
					startingLectureId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					automationEmailId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					automationEmailToSpecificAddressId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					smsTemplateId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					webhookUrl: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					campaignId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					groups: z
						.array(
							z.array(
								z.union([
									z.looseObject({
										operator: z.string().nullish(),
										value: z.number().or(z.string()).nullish(),
										field: z.string().nullish(),
									}),
									z.looseObject({
										operator: z.string().nullish(),
										value: z.string().nullish(),
										field: z.string().nullish(),
									}),
								]),
							),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					date: z.string().nullish(),
					timezone: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					duration: z.number().or(z.string()).nullish(),
					unit: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					bookingEventId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					funnelStepId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.union([
					z.looseObject({
						courseId: identifier.nullish(),
						moduleId: identifier.nullish(),
						lectureId: z.null().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						courseId: identifier.nullish(),
						moduleId: identifier.nullish(),
						lectureId: identifier.nullish(),
						type: z.string().nullish(),
					}),
				])
				.nullish(),
		}),
		z.looseObject({
			id: identifier.nullish(),
			afterStepId: identifier.nullish(),
			branch: z.string().nullish(),
			type: z.string().nullish(),
			payload: z
				.looseObject({
					courseId: identifier.nullish(),
					moduleId: identifier.nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		}),
	]),
	'workspace.listMembers': z.looseObject({
		items: z.array(
			z.looseObject({
				email: z.string().nullish(),
				displayName: z.string().nullish(),
				isWorkspaceOwner: z.boolean().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
} as const;
