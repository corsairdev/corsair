// The provider leaves plugin-specific properties and customer-defined data open. Keep their values intact.

import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
			].includes(k) &&
			(names.test(k) || hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const moodleEndpointInputSchemas = {
	'site.info': z.strictObject({}),
	'courses.list': z.strictObject({
		options: z
			.strictObject({
				ids: z.array(z.number().int().positive()).min(1).optional(),
			})
			.optional(),
	}),
	'courses.find': z.strictObject({
		field: z.string().min(1).optional(),
		value: z.string().min(1).optional(),
	}),
	'courses.search': z.strictObject({
		criterianame: z.enum(['search', 'modulelist', 'blocklist', 'tagid']),
		criteriavalue: z.string().min(1),
		page: z.number().int().nonnegative().optional(),
		perpage: z.number().int().positive().optional(),
		requiredcapabilities: z.array(z.string().min(1)).min(1).optional(),
		limittoenrolled: z.boolean().optional(),
	}),
	'courses.categories': z.strictObject({
		criteria: z
			.array(
				z.strictObject({ key: z.string().min(1), value: z.string().min(1) }),
			)
			.min(1)
			.optional(),
		addsubcategories: z.boolean().optional(),
	}),
	'courses.contents': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		options: z
			.array(
				z.strictObject({ name: z.string().min(1), value: z.string().min(1) }),
			)
			.min(1)
			.optional(),
	}),
	'courses.module': z.strictObject({
		cmid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'enrollments.courses': z.strictObject({
		userid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		returnusercount: z.boolean().optional(),
	}),
	'enrollments.users': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		options: z
			.array(
				z.strictObject({ name: z.string().min(1), value: z.string().min(1) }),
			)
			.min(1)
			.optional(),
	}),
	'enrollments.methods': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'users.find': z.strictObject({
		field: z.enum(['id', 'idnumber', 'username', 'email']),
		values: z.array(z.string().min(1)).min(1),
	}),
	'users.search': z.strictObject({
		criteria: z
			.array(
				z.strictObject({ key: z.string().min(1), value: z.string().min(1) }),
			)
			.min(1),
	}),
	'completion.course': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		userid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'completion.activities': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		userid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'groups.list': z.strictObject({
		courseid: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'groups.get': z.strictObject({
		groupids: z.array(z.number().int().positive()).min(1),
	}),
	'groups.members': z.strictObject({
		groupids: z.array(z.number().int().positive()).min(1),
	}),
	'groups.create': z.strictObject({
		groups: z
			.array(
				z.strictObject({
					courseid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					name: z.string().min(1),
					description: z.string().optional(),
				}),
			)
			.min(1),
	}),
	'groups.addMembers': z.strictObject({
		members: z
			.array(
				z.strictObject({
					groupid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					userid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
				}),
			)
			.min(1),
	}),
	'groups.deleteMembers': z.strictObject({
		members: z
			.array(
				z.strictObject({
					groupid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					userid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
				}),
			)
			.min(1),
	}),
	'groups.remove': z.strictObject({
		groupids: z.array(z.number().int().positive()).min(1),
	}),
	'calendar.getCalendarMonthlyView': z.strictObject({
		year: z.number().int(),
		month: z.number().int(),
		courseid: z.number().int(),
		categoryid: z.number().int(),
		includenavigation: z.boolean(),
		mini: z.boolean(),
		day: z.number().int(),
		view: z.string().optional(),
	}),
	'calendar.getCalendarDayView': z.strictObject({
		year: z.number().int(),
		month: z.number().int(),
		day: z.number().int(),
		courseid: z.number().int(),
		categoryid: z.number().int(),
	}),
	'calendar.getCalendarUpcomingView': z.strictObject({
		courseid: z.number().int(),
		categoryid: z.number().int(),
	}),
	'calendar.updateEventStartDay': z.strictObject({
		eventid: z.number().int(),
		daytimestamp: z.number().int(),
	}),
	'calendar.createCalendarEvents': z.strictObject({
		events: z
			.array(
				z.looseObject({
					name: z.string().min(1),
					timestart: z.number().int().optional(),
					eventtype: z.string().optional(),
				}),
			)
			.min(1),
	}),
	'calendar.deleteCalendarEvents': z.strictObject({
		events: z
			.array(
				z.strictObject({
					eventid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					repeat: z.boolean(),
				}),
			)
			.min(1),
	}),
	'calendar.getCalendarEvents': z.strictObject({
		events: z.record(z.string(), z.unknown()).optional(),
		options: z.record(z.string(), z.unknown()).optional(),
	}),
	'calendar.getCalendarActionEventsByTimesort': z.strictObject({
		timesortfrom: z.number().int().optional(),
		timesortto: z.number().int().optional(),
		aftereventid: z.number().int().optional(),
		limitnum: z.number().int().optional(),
		limittononsuspendedevents: z.boolean().optional(),
		userid: z.number().int().optional(),
		searchvalue: z.string().optional(),
	}),
	'calendar.getCalendarActionEventsByCourse': z.strictObject({
		courseid: z.number().int(),
		timesortfrom: z.number().int().optional(),
		timesortto: z.number().int().optional(),
		aftereventid: z.number().int().optional(),
		limitnum: z.number().int().optional(),
		searchvalue: z.string().optional(),
	}),
	'calendar.getCalendarActionEventsByCourses': z.strictObject({
		courseids: z.array(z.number().int().positive()).min(1),
		timesortfrom: z.number().int().optional(),
		timesortto: z.number().int().optional(),
		limitnum: z.number().int().optional(),
		searchvalue: z.string().optional(),
	}),
	'calendar.getCalendarEventById': z.strictObject({
		eventid: z.number().int(),
	}),
	'calendar.submitCreateUpdateForm': z.strictObject({ formdata: z.string() }),
	'calendar.getCalendarAccessInformation': z.strictObject({
		courseid: z.number().int().optional(),
	}),
	'calendar.getAllowedEventTypes': z.strictObject({
		courseid: z.number().int().optional(),
	}),
	'cohort.addCohortMembers': z.strictObject({
		members: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'cohort.createCohorts': z.strictObject({
		cohorts: z
			.array(
				z.looseObject({
					name: z.string().min(1),
					idnumber: z.string().optional(),
					categorytype: z
						.strictObject({ type: z.string().min(1), value: z.string().min(1) })
						.optional(),
				}),
			)
			.min(1),
	}),
	'cohort.deleteCohortMembers': z.strictObject({
		members: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'cohort.deleteCohorts': z.strictObject({
		cohortids: z.array(z.number().int().positive()).min(1),
	}),
	'cohort.getCohortMembers': z.strictObject({
		cohortids: z.array(z.number().int().positive()).min(1),
	}),
	'cohort.searchCohorts': z.strictObject({
		query: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		context: z.record(z.string(), z.unknown()),
		includes: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
		limitfrom: z.number().int().optional(),
		limitnum: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'cohort.getCohorts': z.strictObject({
		cohortids: z.array(z.number().int().positive()).min(1).optional(),
	}),
	'cohort.updateCohorts': z.strictObject({
		cohorts: z
			.array(
				z.looseObject({
					id: z.number().int().positive(),
					name: z.string().min(1).optional(),
					idnumber: z.string().optional(),
					categorytype: z
						.strictObject({ type: z.string().min(1), value: z.string().min(1) })
						.optional(),
				}),
			)
			.min(1),
	}),
	'course.createCategories': z
		.strictObject({
			categories: z
				.array(
					z.looseObject({
						name: z.string().min(1),
						parent: z.number().int().nonnegative().optional(),
						description: z.string().optional(),
					}),
				)
				.min(1),
		})
		.refine((v) => v.categories.every((x) => !('visible' in x))),
	'course.createCourses': z
		.strictObject({
			courses: z
				.array(
					z.looseObject({
						fullname: z.string().min(1),
						shortname: z.string().min(1),
						categoryid: z.number().int().positive(),
						summary: z.string().nullable().optional(),
						visible: z
							.union([z.boolean(), z.literal(0), z.literal(1)])
							.optional(),
					}),
				)
				.min(1),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use course.createCoursesWithVisibility for live settings.',
		)
		.transform((v) => ({
			courses: v.courses.map((c) => ({ ...c, visible: 0 })),
		})),
	'course.deleteCategories': z.strictObject({
		categories: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'course.deleteCourses': z.strictObject({
		courseids: z.array(z.number().int().positive()).min(1),
	}),
	'course.deleteModules': z.strictObject({
		cmids: z.array(z.number().int().positive()).min(1),
	}),
	'course.duplicateCourse': z
		.strictObject({
			courseid: z.number().int().positive(),
			fullname: z.string().min(1),
			shortname: z.string().min(1),
			categoryid: z.number().int().positive(),
		})
		.transform((v) => ({
			...v,
			visible: 0,
			options: [{ name: 'users', value: 0 }],
		})),
	'course.getModule': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		sectionreturn: z.number().int().nonnegative().optional(),
	}),
	'course.editModule': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		sectionreturn: z.number().int().nonnegative().optional(),
		action: z.string().min(1),
	}),
	'course.editSection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		sectionreturn: z.number().int().nonnegative().optional(),
		action: z.string().min(1),
	}),
	'course.importCourse': z.strictObject({
		importfrom: z.number().int(),
		importto: z.number().int(),
		deletecontent: z.number().int().optional(),
		options: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'course.updateCategories': z
		.strictObject({
			categories: z
				.array(
					z.looseObject({
						id: z.number().int().positive(),
						name: z.string().min(1).optional(),
						parent: z.number().int().nonnegative().optional(),
						description: z.string().optional(),
					}),
				)
				.min(1),
		})
		.refine((v) => v.categories.every((x) => !('visible' in x))),
	'course.updateCourses': z
		.strictObject({
			courses: z
				.array(
					z.looseObject({
						id: z.number().int().positive(),
						fullname: z.string().min(1).optional(),
						shortname: z.string().min(1).optional(),
						categoryid: z.number().int().positive().optional(),
						summary: z.string().nullable().optional(),
						visible: z
							.union([z.boolean(), z.literal(0), z.literal(1)])
							.optional(),
					}),
				)
				.min(1),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use course.updateCoursesWithVisibility for live settings.',
		),
	'course.viewCourse': z.strictObject({
		courseid: z.number().int(),
		sectionnumber: z.number().int().optional(),
	}),
	'course.getUserNavigationOptions': z.strictObject({
		courseids: z.array(z.number().int().positive()).min(1),
	}),
	'course.checkUpdates': z.strictObject({
		courseid: z.number().int(),
		tocheck: z.array(z.record(z.string(), z.unknown())).min(1),
		filter: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'course.getEnrolledCoursesByTimelineClassification': z.strictObject({
		classification: z.string(),
		limit: z.number().int().optional(),
		offset: z.number().int().optional(),
		sort: z.string().optional(),
		customfieldname: z.string().optional(),
		customfieldvalue: z.string().optional(),
		searchvalue: z.string().optional(),
		requiredfields: z.array(z.string()).min(1).optional(),
	}),
	'course.getRecentCourses': z.strictObject({
		userid: z.number().int().optional(),
		limit: z.number().int().optional(),
		offset: z.number().int().optional(),
		sort: z.string().optional(),
	}),
	'course.setFavouriteCourses': z.strictObject({
		courses: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'course.getEnrolledUsersByCmid': z.strictObject({
		cmid: z.number().int(),
		groupid: z.number().int().optional(),
		onlyactive: z.boolean().optional(),
	}),
	'course.addContentItemToUserFavourites': z.strictObject({
		componentname: z.string(),
		contentitemid: z.number().int(),
	}),
	'course.removeContentItemFromUserFavourites': z.strictObject({
		componentname: z.string(),
		contentitemid: z.number().int(),
	}),
	'course.getCourseContentItems': z.strictObject({
		courseid: z.number().int(),
		sectionnum: z.number().int().optional(),
	}),
	'course.toggleActivityRecommendation': z.strictObject({
		area: z.string(),
		id: z.number().int(),
	}),
	'enrol.getEnrolledUsersWithCapability': z.strictObject({
		coursecapabilities: z.array(z.record(z.string(), z.unknown())).min(1),
		options: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'enrol.getPotentialUsers': z.strictObject({
		courseid: z.number().int(),
		enrolid: z.number().int(),
		search: z.string(),
		searchanywhere: z.boolean(),
		page: z.number().int(),
		perpage: z.number().int(),
	}),
	'enrol.searchUsers': z.strictObject({
		courseid: z.number().int(),
		search: z.string(),
		searchanywhere: z.boolean(),
		page: z.number().int(),
		perpage: z.number().int(),
		contextid: z.number().int().optional(),
	}),
	'enrol.submitUserEnrolmentForm': z.strictObject({ formdata: z.string() }),
	'enrol.unenrolUserEnrolment': z.strictObject({ ueid: z.number().int() }),
	'files.getFiles': z.strictObject({
		contextid: z.number().int(),
		component: z.string(),
		filearea: z.string(),
		itemid: z.number().int(),
		filepath: z.string(),
		filename: z.string(),
		modified: z.number().int().optional(),
		contextlevel: z.string().optional(),
		instanceid: z.number().int().optional(),
	}),
	'files.upload': z.strictObject({
		contextid: z.number().int().positive(),
		component: z.literal('user'),
		filearea: z.literal('draft'),
		itemid: z.number().int().nonnegative(),
		filepath: z.string().min(1),
		filename: z.string().min(1),
		filecontent: FileInputSchema,
		contextlevel: z.string().min(1).optional(),
		instanceid: z.number().int().positive().optional(),
	}),
	'group.assignGrouping': z.strictObject({
		assignments: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'group.createGroupings': z.strictObject({
		groupings: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'group.deleteGroupings': z.strictObject({
		groupingids: z.array(z.number().int().positive()).min(1),
	}),
	'group.getActivityAllowedGroups': z.strictObject({
		cmid: z.number().int(),
		userid: z.number().int().optional(),
	}),
	'group.getActivityGroupmode': z.strictObject({ cmid: z.number().int() }),
	'group.getCourseGroupings': z.strictObject({ courseid: z.number().int() }),
	'group.getCourseUserGroups': z.strictObject({
		courseid: z.number().int().optional(),
		userid: z.number().int().optional(),
		groupingid: z.number().int().optional(),
	}),
	'group.getGroupings': z.strictObject({
		groupingids: z.array(z.number().int().positive()).min(1),
		returngroups: z.boolean().optional(),
	}),
	'group.unassignGrouping': z.strictObject({
		unassignments: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'group.updateGroupings': z.strictObject({
		groupings: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'message.getContactRequests': z.strictObject({
		userid: z.number().int(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.createContactRequest': z.strictObject({
		userid: z.number().int(),
		requesteduserid: z.number().int(),
	}),
	'message.getReceivedContactRequestsCount': z.strictObject({
		userid: z.number().int(),
	}),
	'message.deleteContacts': z.strictObject({
		userids: z.array(z.number().int().positive()).min(1),
		userid: z.number().int().optional(),
	}),
	'message.deleteMessage': z.strictObject({
		messageid: z.number().int(),
		userid: z.number().int(),
		read: z.boolean().optional(),
	}),
	'message.getBlockedUsers': z.strictObject({ userid: z.number().int() }),
	'message.dataForMessageareaSearchMessages': z.strictObject({
		userid: z.number().int(),
		search: z.string(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.getUserContacts': z.strictObject({
		userid: z.number().int(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.getConversations': z.strictObject({
		userid: z.number().int(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
		type: z.number().int().optional(),
		favourites: z.boolean().optional(),
		mergeself: z.boolean().optional(),
	}),
	'message.getConversation': z.strictObject({
		userid: z.number().int(),
		conversationid: z.number().int(),
		includecontactrequests: z.boolean().optional(),
		includeprivacyinfo: z.boolean().optional(),
		memberlimit: z.number().int().optional(),
		memberoffset: z.number().int().optional(),
		messagelimit: z.number().int().optional(),
		messageoffset: z.number().int().optional(),
		newestmessagesfirst: z.boolean().optional(),
	}),
	'message.getConversationBetweenUsers': z.strictObject({
		userid: z.number().int(),
		otheruserid: z.number().int(),
		includecontactrequests: z.boolean().optional(),
		includeprivacyinfo: z.boolean().optional(),
		memberlimit: z.number().int().optional(),
		memberoffset: z.number().int().optional(),
		messagelimit: z.number().int().optional(),
		messageoffset: z.number().int().optional(),
		newestmessagesfirst: z.boolean().optional(),
	}),
	'message.getSelfConversation': z.strictObject({
		userid: z.number().int(),
		messagelimit: z.number().int().optional(),
		messageoffset: z.number().int().optional(),
		newestmessagesfirst: z.boolean().optional(),
	}),
	'message.getMessages': z.strictObject({
		useridto: z.number().int(),
		useridfrom: z.number().int().optional(),
		type: z.string().optional(),
		read: z.number().int().optional(),
		newestfirst: z.boolean().optional(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.getConversationCounts': z.strictObject({ userid: z.number().int() }),
	'message.getUnreadConversationCounts': z.strictObject({
		userid: z.number().int(),
	}),
	'message.getConversationMembers': z.strictObject({
		userid: z.number().int(),
		conversationid: z.number().int(),
		includecontactrequests: z.boolean().optional(),
		includeprivacyinfo: z.boolean().optional(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.getMemberInfo': z.strictObject({
		referenceuserid: z.number().int(),
		userids: z.array(z.number().int().positive()).min(1),
		includecontactrequests: z.boolean().optional(),
		includeprivacyinfo: z.boolean().optional(),
	}),
	'message.getUnreadConversationsCount': z.strictObject({
		useridto: z.number().int(),
	}),
	'message.markAllNotificationsAsRead': z.strictObject({
		useridto: z.number().int(),
		useridfrom: z.number().int(),
		timecreatedto: z.number().int().optional(),
	}),
	'message.markAllConversationMessagesAsRead': z.strictObject({
		userid: z.number().int(),
		conversationid: z.number().int(),
	}),
	'message.markMessageRead': z.strictObject({
		messageid: z.number().int(),
		timeread: z.number().int(),
	}),
	'message.markNotificationRead': z.strictObject({
		notificationid: z.number().int(),
		timeread: z.number().int(),
	}),
	'message.searchContacts': z.strictObject({
		searchtext: z.string(),
		onlymycourses: z.boolean().optional(),
	}),
	'message.sendInstantMessages': z.strictObject({
		messages: z
			.array(
				z.strictObject({
					touserid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					text: z.string().min(1),
					textformat: z.number().int().nonnegative().optional(),
					clientmsgid: z.string().min(1).optional(),
				}),
			)
			.min(1),
	}),
	'message.sendMessagesToConversation': z.strictObject({
		conversationid: z.number().int(),
		messages: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'message.getConversationMessages': z.strictObject({
		currentuserid: z.number().int(),
		convid: z.number().int(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
		newest: z.boolean().optional(),
		timefrom: z.number().int().optional(),
	}),
	'message.getUserNotificationPreferences': z.strictObject({
		userid: z.number().int().optional(),
	}),
	'message.getUserMessagePreferences': z.strictObject({
		userid: z.number().int().optional(),
	}),
	'notes.createNotes': z.strictObject({
		notes: z
			.array(
				z.strictObject({
					userid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					publishstate: z.enum(['personal', 'course', 'site']),
					courseid: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					text: z.string().min(1),
					format: z
						.union([z.number().int(), z.enum(['text', 'html', 'markdown'])])
						.transform((v) =>
							typeof v === 'number' ? v : { text: 2, html: 1, markdown: 4 }[v],
						)
						.optional(),
					clientnoteid: z.string().min(1).optional(),
				}),
			)
			.min(1),
	}),
	'notes.getCourseNotes': z.strictObject({
		courseid: z.number().int(),
		userid: z.number().int().optional(),
	}),
	'notes.getNotes': z.strictObject({
		notes: z.array(z.number().int().positive()).min(1),
	}),
	'notes.viewNotes': z.strictObject({
		courseid: z.number().int(),
		userid: z.number().int().optional(),
	}),
	'role.assignRoles': z.strictObject({
		assignments: z
			.array(
				z.looseObject({
					roleid: z.number().int().positive(),
					userid: z.number().int().positive(),
					contextid: z.number().int().positive().optional(),
					contextlevel: z.string().min(1).optional(),
					instanceid: z.number().int().positive().optional(),
				}),
			)
			.min(1),
	}),
	'role.unassignRoles': z.strictObject({
		unassignments: z
			.array(
				z.looseObject({
					roleid: z.number().int().positive(),
					userid: z.number().int().positive(),
					contextid: z.number().int().positive().optional(),
					contextlevel: z.string().min(1).optional(),
					instanceid: z.number().int().positive().optional(),
				}),
			)
			.min(1),
	}),
	'tag.getTagindex': z.strictObject({
		tagindex: z.strictObject({
			tag: z.string().min(1),
			tc: z.number().int().nonnegative(),
			ta: z.number().int().nonnegative(),
			excl: z.boolean().optional(),
			from: z.number().int().nonnegative().optional(),
			ctx: z.number().int().nonnegative().optional(),
			rec: z.number().int().nonnegative().optional(),
			page: z.number().int().nonnegative().optional(),
		}),
	}),
	'tag.getTags': z.strictObject({
		tags: z
			.array(
				z.strictObject({
					id: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
				}),
			)
			.min(1),
	}),
	'tag.updateTags': z.strictObject({
		tags: z
			.array(
				z.strictObject({
					id: z.union([
						z.number().int().positive(),
						z
							.string()
							.regex(/^[1-9][0-9]*$/)
							.transform(Number),
					]),
					rawname: z.string().min(1).optional(),
					description: z.string().optional(),
					descriptionformat: z.number().int().nonnegative().optional(),
					flag: z.number().int().nonnegative().optional(),
					isstandard: z.number().int().nonnegative().optional(),
				}),
			)
			.min(1),
	}),
	'tag.getTagindexPerArea': z.strictObject({
		tagindex: z.strictObject({
			tag: z.string().min(1),
			tc: z.number().int().nonnegative(),
			ta: z.number().int().nonnegative(),
			excl: z.boolean().optional(),
			from: z.number().int().nonnegative().optional(),
			ctx: z.number().int().nonnegative().optional(),
			rec: z.number().int().nonnegative().optional(),
			page: z.number().int().nonnegative().optional(),
		}),
	}),
	'tag.getTagAreas': z.strictObject({}),
	'tag.getTagCollections': z.strictObject({}),
	'tag.getTagCloud': z.strictObject({
		tagcollid: z.number().int().optional(),
		isstandard: z.boolean().optional(),
		limit: z.number().int().optional(),
		sort: z.string().optional(),
		search: z.string().optional(),
		fromctx: z.number().int().optional(),
		ctx: z.number().int().optional(),
		rec: z.number().int().optional(),
	}),
	'user.addUserPrivateFiles': z.strictObject({ draftid: z.number().int() }),
	'user.getCourseUserProfiles': z.strictObject({
		userlist: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'user.removeUserDevice': z.strictObject({
		uuid: z.string(),
		appid: z.string().optional(),
	}),
	'user.updateUserPreferences': z.strictObject({
		userid: z.number().int().optional(),
		emailstop: z.string().optional(),
		preferences: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'user.viewUserList': z.strictObject({ courseid: z.number().int() }),
	'user.viewUserProfile': z.strictObject({
		userid: z.number().int(),
		courseid: z.number().int().optional(),
	}),
	'user.getUserPreferences': z.strictObject({
		name: z.string().optional(),
		userid: z.number().int().optional(),
	}),
	'user.updatePicture': z.strictObject({
		draftitemid: z.number().int(),
		delete: z.boolean().optional(),
		userid: z.number().int().optional(),
	}),
	'user.setUserPreferences': z.strictObject({
		preferences: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'user.agreeSitePolicy': z.strictObject({}),
	'user.getPrivateFilesInfo': z.strictObject({
		userid: z.number().int().optional(),
	}),
	'competency.setParentCompetency': z.strictObject({
		competencyid: z.number().int(),
		parentid: z.number().int(),
	}),
	'competency.listCourseModuleCompetencies': z.strictObject({
		cmid: z.number().int(),
	}),
	'competency.countCourseModuleCompetencies': z.strictObject({
		cmid: z.number().int(),
	}),
	'competency.addCompetencyToCourse': z.strictObject({
		courseid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.addCompetencyToTemplate': z.strictObject({
		templateid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.removeCompetencyFromCourse': z.strictObject({
		courseid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.setCourseCompetencyRuleoutcome': z.strictObject({
		coursecompetencyid: z.number().int(),
		ruleoutcome: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.removeCompetencyFromTemplate': z.strictObject({
		templateid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.reorderCourseCompetency': z.strictObject({
		courseid: z.number().int(),
		competencyidfrom: z.number().int(),
		competencyidto: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.reorderTemplateCompetency': z.strictObject({
		templateid: z.number().int(),
		competencyidfrom: z.number().int(),
		competencyidto: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.createTemplate': z
		.strictObject({ template: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.createTemplateWithVisibility for live settings.',
		)
		.transform((v) => ({ ...v, template: { ...v.template, visible: 0 } })),
	'competency.duplicateTemplate': z.strictObject({ id: z.number().int() }),
	'competency.readTemplate': z.strictObject({ id: z.number().int() }),
	'competency.deleteTemplate': z.strictObject({
		id: z.number().int(),
		deleteplans: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'competency.updateTemplate': z
		.strictObject({ template: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.updateTemplateWithVisibility for live settings.',
		),
	'competency.listTemplates': z.strictObject({
		sort: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		order: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		skip: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		limit: z.number().int(),
		context: z.record(z.string(), z.unknown()),
		includes: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		onlyvisible: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.countTemplates': z.strictObject({
		context: z.record(z.string(), z.unknown()),
		includes: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.createPlan': z
		.strictObject({ plan: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.createPlanWithVisibility for live settings.',
		),
	'competency.updatePlan': z
		.strictObject({ plan: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.updatePlanWithVisibility for live settings.',
		),
	'competency.completePlan': z.strictObject({ planid: z.number().int() }),
	'competency.reopenPlan': z.strictObject({ planid: z.number().int() }),
	'competency.readPlan': z.strictObject({ id: z.number().int() }),
	'competency.deletePlan': z.strictObject({ id: z.number().int() }),
	'competency.listUserPlans': z.strictObject({ userid: z.number().int() }),
	'competency.listPlanCompetencies': z.strictObject({ id: z.number().int() }),
	'competency.addCompetencyToPlan': z.strictObject({
		planid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.removeCompetencyFromPlan': z.strictObject({
		planid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.reorderPlanCompetency': z.strictObject({
		planid: z.number().int(),
		competencyidfrom: z.number().int(),
		competencyidto: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.approvePlan': z.strictObject({ id: z.number().int() }),
	'competency.getScaleValues': z.strictObject({ scaleid: z.number().int() }),
	'competency.addRelatedCompetency': z.strictObject({
		competencyid: z.number().int(),
		relatedcompetencyid: z.number().int(),
	}),
	'competency.removeRelatedCompetency': z.strictObject({
		competencyid: z.number().int(),
		relatedcompetencyid: z.number().int(),
	}),
	'competency.readUserEvidence': z.strictObject({ id: z.number().int() }),
	'competency.deleteUserEvidence': z.strictObject({ id: z.number().int() }),
	'competency.createUserEvidenceCompetency': z.strictObject({
		userevidenceid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.deleteUserEvidenceCompetency': z.strictObject({
		userevidenceid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.gradeCompetencyInPlan': z.strictObject({
		planid: z.number().int(),
		competencyid: z.number().int(),
		grade: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		note: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'competency.gradeCompetencyInCourse': z.strictObject({
		courseid: z.number().int(),
		userid: z.number().int(),
		competencyid: z.number().int(),
		grade: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		note: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'competency.unlinkPlanFromTemplate': z.strictObject({
		planid: z.number().int(),
	}),
	'competency.requestReviewOfUserEvidenceLinkedCompetencies': z.strictObject({
		id: z.number().int(),
	}),
	'competency.updateCourseCompetencySettings': z.strictObject({
		courseid: z.number().int(),
		settings: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.deleteEvidence': z.strictObject({ id: z.number().int() }),
	'notifications.list': z.strictObject({ contextid: z.number().int() }),
	'site.getComponentStrings': z.strictObject({
		component: z.string(),
		lang: z.string().optional(),
	}),
	'site.getFragment': z.strictObject({
		component: z.string(),
		callback: z.string(),
		contextid: z.number().int(),
		args: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'site.getString': z.strictObject({
		stringid: z.string(),
		component: z.string().optional(),
		lang: z.string().optional(),
		stringparams: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'site.getStrings': z.strictObject({
		strings: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'site.getUserDates': z.strictObject({
		contextid: z.number().int(),
		contextlevel: z.string(),
		instanceid: z.number().int(),
		timestamps: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'message.searchUsers': z.strictObject({
		userid: z.number().int(),
		search: z.string(),
		limitfrom: z.number().int().optional(),
		limitnum: z.number().int().optional(),
	}),
	'message.configureProcessor': z.strictObject({
		userid: z.number().int(),
		name: z.string(),
		formvalues: z.array(z.record(z.string(), z.unknown())).min(1),
	}),
	'site.updateInplaceEditable': z.strictObject({
		component: z.string().min(1),
		itemtype: z.string().min(1),
		itemid: z.string().min(1),
		value: z.string(),
	}),
	'competency.createFramework': z
		.strictObject({ competencyframework: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.createFrameworkWithVisibility for live settings.',
		)
		.transform((v) => ({
			...v,
			competencyframework: { ...v.competencyframework, visible: 0 },
		})),
	'competency.readFramework': z.strictObject({ id: z.number().int() }),
	'competency.duplicateFramework': z.strictObject({ id: z.number().int() }),
	'competency.deleteFramework': z.strictObject({ id: z.number().int() }),
	'competency.updateFramework': z
		.strictObject({ competencyframework: z.record(z.string(), z.unknown()) })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(visible|visibility|notify|sendmessage|sendnotification|published|status|enablecompletion|visibleold|startdate|eventtype|groupid)$/i,
				),
			'Use competency.updateFrameworkWithVisibility for live settings.',
		),
	'competency.listFrameworks': z.strictObject({
		sort: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		order: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		skip: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		limit: z.number().int(),
		context: z.record(z.string(), z.unknown()),
		includes: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		onlyvisible: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		query: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'competency.countFrameworks': z.strictObject({
		context: z.record(z.string(), z.unknown()),
		includes: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
	}),
	'competency.viewFramework': z.strictObject({ id: z.number().int() }),
	'competency.create': z.strictObject({
		competency: z.record(z.string(), z.unknown()),
	}),
	'competency.read': z.strictObject({ id: z.number().int() }),
	'competency.view': z.strictObject({ id: z.number().int() }),
	'competency.delete': z.strictObject({ id: z.number().int() }),
	'competency.update': z.strictObject({
		competency: z.record(z.string(), z.unknown()),
	}),
	'competency.list': z.strictObject({
		filters: z
			.array(z.object({ column: z.string(), value: z.string() }))
			.optional(),
		sort: z.string().optional(),
		order: z.string().optional(),
		skip: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'competency.count': z.strictObject({
		filters: z
			.array(z.object({ column: z.string(), value: z.string() }))
			.optional(),
	}),
	'competency.search': z.strictObject({
		searchtext: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		competencyframeworkid: z.number().int(),
	}),
	'competency.requestReviewForPlan': z.strictObject({ id: z.number().int() }),
	'competency.startReviewForPlan': z.strictObject({ id: z.number().int() }),
	'competency.stopReviewForPlan': z.strictObject({ id: z.number().int() }),
	'competency.cancelReviewRequestForPlan': z.strictObject({
		id: z.number().int(),
	}),
	'competency.cancelReviewRequestForUser': z.strictObject({
		userid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.requestReviewForUser': z.strictObject({
		userid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.startReviewForUser': z.strictObject({
		userid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.stopReviewForUser': z.strictObject({
		userid: z.number().int(),
		competencyid: z.number().int(),
	}),
	'competency.viewUserCompetency': z.strictObject({
		usercompetencyid: z.number().int(),
	}),
	'competency.viewUserCompetencyInPlan': z.strictObject({
		competencyid: z.number().int(),
		userid: z.number().int(),
		planid: z.number().int(),
	}),
	'competency.viewUserCompetencyInCourse': z.strictObject({
		competencyid: z.number().int(),
		userid: z.number().int(),
		courseid: z.number().int(),
	}),
	'competency.viewUserPlan': z.strictObject({
		competencyid: z.number().int(),
		userid: z.number().int(),
		planid: z.number().int(),
	}),
	'competency.grade': z.strictObject({
		userid: z.number().int(),
		competencyid: z.number().int(),
		grade: z.union([
			z.string(),
			z.number(),
			z.boolean(),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		]),
		note: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.record(z.string(), z.json()),
				z.array(z.json()),
			])
			.optional(),
	}),
	'competency.viewTemplate': z.strictObject({ id: z.number().int() }),
	'course.createCoursesWithVisibility': z.strictObject({
		courses: z
			.array(
				z.looseObject({
					fullname: z.string().min(1),
					shortname: z.string().min(1),
					categoryid: z.number().int().positive(),
					summary: z.string().nullable().optional(),
					visible: z
						.union([z.boolean(), z.literal(0), z.literal(1)])
						.optional(),
				}),
			)
			.min(1),
	}),
	'course.updateCoursesWithVisibility': z.strictObject({
		courses: z
			.array(
				z.looseObject({
					id: z.number().int().positive(),
					fullname: z.string().min(1).optional(),
					shortname: z.string().min(1).optional(),
					categoryid: z.number().int().positive().optional(),
					summary: z.string().nullable().optional(),
					visible: z
						.union([z.boolean(), z.literal(0), z.literal(1)])
						.optional(),
				}),
			)
			.min(1),
	}),
	'competency.createTemplateWithVisibility': z.strictObject({
		template: z.record(z.string(), z.unknown()),
	}),
	'competency.updateTemplateWithVisibility': z.strictObject({
		template: z.record(z.string(), z.unknown()),
	}),
	'competency.createPlanWithVisibility': z.strictObject({
		plan: z.record(z.string(), z.unknown()),
	}),
	'competency.updatePlanWithVisibility': z.strictObject({
		plan: z.record(z.string(), z.unknown()),
	}),
	'competency.createFrameworkWithVisibility': z.strictObject({
		competencyframework: z.record(z.string(), z.unknown()),
	}),
	'competency.updateFrameworkWithVisibility': z.strictObject({
		competencyframework: z.record(z.string(), z.unknown()),
	}),
	'files.download': z.union([
		z.strictObject({
			contextId: z.number().int().positive(),
			component: z.string().min(1),
			fileArea: z.string().min(1),
			itemId: z.number().int().nonnegative(),
			filename: z.string().min(1),
		}),
		z.strictObject({ fileurl: z.url() }),
	]),
	'course.duplicateWithUsers': z.strictObject({
		courseid: z.number().int(),
		fullname: z.string(),
		shortname: z.string(),
		categoryid: z.number().int(),
		visible: z.number().int().optional(),
		options: z.array(z.record(z.string(), z.unknown())).min(1).optional(),
	}),
	'enrollments.enrol': z.strictObject({
		enrolments: z
			.array(
				z.strictObject({
					courseid: z.number().int().positive(),
					userid: z.number().int().positive(),
					roleid: z.number().int().positive(),
					timestart: z.number().int().nonnegative().optional(),
					timeend: z.number().int().nonnegative().optional(),
					suspend: z.boolean().optional(),
				}),
			)
			.min(1),
	}),
	'enrollments.unenrol': z.strictObject({
		enrolments: z
			.array(
				z.strictObject({
					courseid: z.number().int().positive(),
					userid: z.number().int().positive(),
					roleid: z.number().int().positive().optional(),
				}),
			)
			.min(1),
	}),
	'users.create': z.strictObject({
		users: z
			.array(
				z.strictObject({
					username: z.string().min(1),
					firstname: z.string().min(1),
					lastname: z.string().min(1),
					email: z.email(),
					password: z.string().min(1).optional(),
					auth: z.string().min(1).optional(),
					createpassword: z.boolean().optional(),
					lang: z.string().min(1).optional(),
				}),
			)
			.min(1),
	}),
	'users.update': z.strictObject({
		users: z
			.array(
				z.strictObject({
					id: z.number().int().positive(),
					username: z.string().min(1).optional(),
					firstname: z.string().min(1).optional(),
					lastname: z.string().min(1).optional(),
					email: z.email().optional(),
					suspended: z.boolean().optional(),
					lang: z.string().min(1).optional(),
					timezone: z.string().min(1).optional(),
				}),
			)
			.min(1),
	}),
	'groups.update': z.strictObject({
		groups: z
			.array(
				z.strictObject({
					id: z.number().int().positive(),
					name: z.string().min(1).optional(),
					description: z.string().optional(),
					descriptionformat: z.number().int().nonnegative().optional(),
					idnumber: z.string().min(1).optional(),
				}),
			)
			.min(1),
	}),
	'notes.update': z.strictObject({
		notes: z
			.array(
				z.strictObject({
					id: z.number().int().positive(),
					publishstate: z.enum(['personal', 'course', 'site']),
					text: z.string().min(1),
					format: z
						.union([z.number().int(), z.enum(['text', 'html', 'markdown'])])
						.transform((v) =>
							typeof v === 'number' ? v : { text: 2, html: 1, markdown: 4 }[v],
						)
						.optional(),
				}),
			)
			.min(1),
	}),
	'grades.listItems': z.strictObject({ courseid: z.number().int().positive() }),
	'grades.update': z.strictObject({
		source: z.string().min(1),
		courseid: z.number().int().positive(),
		component: z.string().min(1),
		activityid: z.number().int().positive(),
		itemnumber: z.number().int().nonnegative().optional(),
		grades: z
			.array(
				z.strictObject({
					studentid: z.number().int().positive(),
					grade: z.number(),
					str_feedback: z.string().optional(),
				}),
			)
			.min(1),
	}),
	'assignments.list': z.strictObject({
		courseids: z.array(z.number().int().positive()).min(1),
		includenotenrolledcourses: z.boolean().optional(),
	}),
	'assignments.submissions': z.strictObject({
		assignmentids: z.array(z.number().int().positive()).min(1),
		since: z.number().int().nonnegative().optional(),
	}),
	'assignments.grades': z.strictObject({
		assignmentids: z.array(z.number().int().positive()).min(1),
		since: z.number().int().nonnegative().optional(),
	}),
};
export const moodleEndpointOutputSchemas = {
	'site.info': z
		.looseObject({
			sitename: z.string(),
			userid: z.union([z.number(), z.string()]),
			siteurl: z.string(),
			functions: z.array(z.looseObject({ name: z.string() })),
		})
		.refine(hasPayload),
	'courses.list': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				fullname: z.string(),
				shortname: z.string().nullish(),
				categoryid: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'courses.find': z
		.looseObject({
			courses: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					fullname: z.string(),
					shortname: z.string().nullish(),
					categoryid: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			warnings: z.array(z.record(z.string(), z.unknown())).nullish(),
		})
		.refine(hasPayload),
	'courses.search': z
		.looseObject({
			courses: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					fullname: z.string(),
					shortname: z.string().nullish(),
					categoryid: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]),
		})
		.refine(hasPayload),
	'courses.categories': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string(),
				parent: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'courses.contents': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string(),
				modules: z
					.array(
						z.looseObject({
							id: z.union([z.number(), z.string()]),
							name: z.string(),
							modname: z.string(),
						}),
					)
					.nullish(),
			}),
		)
		.refine(hasPayload),
	'courses.module': z
		.looseObject({
			cm: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string().nullish(),
			}),
		})
		.refine(hasPayload),
	'enrollments.courses': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				fullname: z.string(),
				shortname: z.string().nullish(),
				categoryid: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'enrollments.users': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				fullname: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'enrollments.methods': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				type: z.string(),
				name: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'users.find': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				fullname: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'users.search': z
		.looseObject({
			users: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					fullname: z.string().nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'completion.course': z
		.looseObject({
			completionstatus: z.looseObject({ completed: z.boolean() }),
		})
		.refine(hasPayload),
	'completion.activities': z
		.looseObject({
			statuses: z.array(
				z.looseObject({
					cmid: z.union([z.number(), z.string()]),
					state: z.union([z.number(), z.string()]),
				}),
			),
		})
		.refine(hasPayload),
	'groups.list': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string(),
				courseid: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'groups.get': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string(),
				courseid: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'groups.members': z
		.array(
			z.looseObject({
				groupid: z.union([z.number(), z.string()]),
				userids: z.array(z.union([z.number(), z.string()])),
			}),
		)
		.refine(hasPayload),
	'groups.create': z
		.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string(),
				courseid: z.union([z.number(), z.string()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'groups.addMembers': z.null(),
	'groups.deleteMembers': z.null(),
	'groups.remove': z.null(),
	'calendar.getCalendarMonthlyView': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.getCalendarDayView': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.getCalendarUpcomingView': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.updateEventStartDay': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.createCalendarEvents': z
		.looseObject({
			events: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			format: z.json().nullish(),
			courseid: z.union([z.number(), z.string()]).nullish(),
			groupid: z.union([z.number(), z.string()]).nullish(),
			userid: z.union([z.number(), z.string()]).nullish(),
			repeatid: z.union([z.number(), z.string()]).nullish(),
			modulename: z.json().nullish(),
			instance: z.json().nullish(),
			eventtype: z.json().nullish(),
		})
		.refine(hasPayload),
	'calendar.deleteCalendarEvents': z.null(),
	'calendar.getCalendarEvents': z
		.looseObject({
			events: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			format: z.json().nullish(),
			courseid: z.union([z.number(), z.string()]).nullish(),
			categoryid: z.union([z.number(), z.string()]).nullish(),
			groupid: z.union([z.number(), z.string()]).nullish(),
			userid: z.union([z.number(), z.string()]).nullish(),
			repeatid: z.union([z.number(), z.string()]).nullish(),
			modulename: z.json().nullish(),
			instance: z.json().nullish(),
		})
		.refine(hasPayload),
	'calendar.getCalendarActionEventsByTimesort': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.getCalendarActionEventsByCourse': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.getCalendarActionEventsByCourses': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'calendar.getCalendarEventById': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'calendar.submitCreateUpdateForm': z
		.looseObject({ validationerror: z.boolean().nullish() })
		.refine(hasPayload),
	'calendar.getCalendarAccessInformation': z
		.looseObject({
			canmanageentries: z.boolean().nullish(),
			canmanageownentries: z.boolean().nullish(),
			canmanagegroupentries: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'calendar.getAllowedEventTypes': z
		.looseObject({
			allowedeventtypes: z.array(z.json()).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'cohort.addCohortMembers': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'cohort.createCohorts': z.array(z.json()),
	'cohort.deleteCohortMembers': z.null(),
	'cohort.deleteCohorts': z.null(),
	'cohort.getCohortMembers': z.array(z.json()),
	'cohort.searchCohorts': z
		.looseObject({
			cohorts: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullish(),
			idnumber: z.json().nullish(),
			description: z.string().nullish(),
			descriptionformat: z.json().nullish(),
			visible: z.json().nullish(),
			theme: z.json().nullish(),
		})
		.refine(hasPayload),
	'cohort.getCohorts': z.array(z.json()),
	'cohort.updateCohorts': z.null(),
	'course.createCategories': z.array(z.json()),
	'course.createCourses': z.array(z.json()),
	'course.deleteCategories': z.null(),
	'course.deleteCourses': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'course.deleteModules': z.null(),
	'course.duplicateCourse': z
		.looseObject({ id: z.number().int(), shortname: z.string() })
		.refine(hasPayload),
	'course.getModule': z.string(),
	'course.editModule': z.string(),
	'course.editSection': z.string(),
	'course.importCourse': z.null(),
	'course.updateCategories': z.null(),
	'course.updateCourses': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'course.viewCourse': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'course.getUserNavigationOptions': z
		.looseObject({
			courses: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			options: z.json().nullish(),
			name: z.string().nullish(),
			available: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'course.checkUpdates': z
		.looseObject({
			instances: z.array(z.json()).nullish(),
			contextlevel: z.json().nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			updates: z.json().nullish(),
			name: z.string().nullish(),
			timeupdated: z.json().nullish(),
			itemids: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'course.getEnrolledCoursesByTimelineClassification': z
		.looseObject({
			courses: z.array(z.json()).nullish(),
			nextoffset: z.json().nullish(),
		})
		.refine(hasPayload),
	'course.getRecentCourses': z.array(z.json()),
	'course.setFavouriteCourses': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'course.getEnrolledUsersByCmid': z
		.looseObject({
			users: z.array(z.json()).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'course.addContentItemToUserFavourites': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'course.removeContentItemFromUserFavourites': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'course.getCourseContentItems': z
		.looseObject({ content_items: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'course.toggleActivityRecommendation': z
		.looseObject({
			id: z.union([z.number(), z.string()]).nullish(),
			area: z.json().nullish(),
			status: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'enrol.getEnrolledUsersWithCapability': z.array(z.json()),
	'enrol.getPotentialUsers': z.array(z.json()),
	'enrol.searchUsers': z.array(z.json()),
	'enrol.submitUserEnrolmentForm': z
		.looseObject({
			result: z.boolean().nullish(),
			validationerror: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'enrol.unenrolUserEnrolment': z
		.looseObject({
			result: z.boolean().nullish(),
			errors: z.json().nullish(),
			key: z.json().nullish(),
			message: z.json().nullish(),
		})
		.refine(hasPayload),
	'files.getFiles': z
		.looseObject({
			parents: z.array(z.json()).nullish(),
			contextid: z.union([z.number(), z.string()]).nullish(),
			component: z.json().nullish(),
			filearea: z.json().nullish(),
			itemid: z.union([z.number(), z.string()]).nullish(),
			filepath: z.json().nullish(),
			filename: z.json().nullish(),
			files: z.json().nullish(),
		})
		.refine(hasPayload),
	'files.upload': z
		.looseObject({
			contextid: z.union([z.number(), z.string()]).nullish(),
			component: z.json().nullish(),
			filearea: z.json().nullish(),
			itemid: z.union([z.number(), z.string()]).nullish(),
			filepath: z.json().nullish(),
			filename: z.json().nullish(),
			url: z.json().nullish(),
		})
		.refine(hasPayload),
	'group.assignGrouping': z.null(),
	'group.createGroupings': z.array(z.json()),
	'group.deleteGroupings': z.null(),
	'group.getActivityAllowedGroups': z
		.looseObject({
			groups: z.array(z.json()).nullish(),
			canaccessallgroups: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'group.getActivityGroupmode': z
		.looseObject({
			groupmode: z.union([z.number(), z.string()]).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'group.getCourseGroupings': z.array(z.json()),
	'group.getCourseUserGroups': z
		.looseObject({
			groups: z.array(z.json()).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'group.getGroupings': z.array(z.json()),
	'group.unassignGrouping': z.null(),
	'group.updateGroupings': z.null(),
	'message.getContactRequests': z.array(z.json()),
	'message.createContactRequest': z
		.looseObject({
			request: z.json().nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			userid: z.union([z.number(), z.string()]).nullish(),
			requesteduserid: z.union([z.number(), z.string()]).nullish(),
			timecreated: z.union([z.number(), z.string()]).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.getReceivedContactRequestsCount': z
		.union([z.number(), z.string()])
		.refine(hasPayload),
	'message.deleteContacts': z.null(),
	'message.deleteMessage': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.getBlockedUsers': z
		.looseObject({
			users: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			fullname: z.json().nullish(),
			profileimageurl: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.dataForMessageareaSearchMessages': z
		.looseObject({ contacts: z.json().nullish() })
		.refine(hasPayload),
	'message.getUserContacts': z.array(z.json()),
	'message.getConversations': z
		.looseObject({ conversations: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'message.getConversation': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'message.getConversationBetweenUsers': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'message.getSelfConversation': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'message.getMessages': z
		.looseObject({
			messages: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			useridfrom: z.json().nullish(),
			useridto: z.json().nullish(),
			subject: z.json().nullish(),
			text: z.string().nullish(),
			fullmessage: z.json().nullish(),
			fullmessageformat: z.json().nullish(),
			fullmessagehtml: z.json().nullish(),
			smallmessage: z.json().nullish(),
			notification: z.json().nullish(),
			contexturl: z.json().nullish(),
		})
		.refine(hasPayload),
	'message.getConversationCounts': z
		.looseObject({
			favourites: z.union([z.number(), z.string()]).nullish(),
			types: z.json().nullish(),
		})
		.refine(hasPayload),
	'message.getUnreadConversationCounts': z
		.looseObject({
			favourites: z.union([z.number(), z.string()]).nullish(),
			types: z.json().nullish(),
		})
		.refine(hasPayload),
	'message.getConversationMembers': z.array(z.json()),
	'message.getMemberInfo': z.array(z.json()),
	'message.getUnreadConversationsCount': z
		.union([z.number(), z.string()])
		.refine(hasPayload),
	'message.markAllNotificationsAsRead': z.boolean(),
	'message.markAllConversationMessagesAsRead': z.null(),
	'message.markMessageRead': z
		.looseObject({
			messageid: z.union([z.number(), z.string()]).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.markNotificationRead': z
		.looseObject({
			notificationid: z.union([z.number(), z.string()]).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.searchContacts': z.array(z.json()),
	'message.sendInstantMessages': z.array(z.json()),
	'message.sendMessagesToConversation': z.array(z.json()),
	'message.getConversationMessages': z
		.looseObject({
			id: z.union([z.number(), z.string()]).nullish(),
			members: z.json().nullish(),
			messages: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'message.getUserNotificationPreferences': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'message.getUserMessagePreferences': z
		.looseObject({
			blocknoncontacts: z.boolean().nullish(),
			entertosend: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'notes.createNotes': z.array(z.json()),
	'notes.getCourseNotes': z
		.looseObject({
			sitenotes: z.array(z.json()).nullish(),
			coursenotes: z.json().nullish(),
			personalnotes: z.json().nullish(),
			canmanagesystemnotes: z.boolean().nullish(),
			canmanagecoursenotes: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'notes.getNotes': z
		.looseObject({
			notes: z.array(z.json()).nullish(),
			noteid: z.union([z.number(), z.string()]).nullish(),
			userid: z.union([z.number(), z.string()]).nullish(),
			publishstate: z.json().nullish(),
			courseid: z.union([z.number(), z.string()]).nullish(),
			text: z.string().nullish(),
			format: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'notes.viewNotes': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'role.assignRoles': z.null(),
	'role.unassignRoles': z.null(),
	'tag.getTagindex': z
		.looseObject({
			tagid: z.union([z.number(), z.string()]).nullish(),
			ta: z.json().nullish(),
			component: z.json().nullish(),
			itemtype: z.json().nullish(),
			nextpageurl: z.json().nullish(),
			prevpageurl: z.json().nullish(),
			exclusiveurl: z.json().nullish(),
			exclusivetext: z.json().nullish(),
			title: z.json().nullish(),
			content: z.string().nullish(),
			hascontent: z.boolean().nullish(),
			anchor: z.json().nullish(),
		})
		.refine(hasPayload),
	'tag.getTags': z
		.looseObject({
			tags: z.array(z.json()).nullish(),
			id: z.union([z.number(), z.string()]).nullish(),
			tagcollid: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullish(),
			rawname: z.json().nullish(),
			description: z.string().nullish(),
			descriptionformat: z.json().nullish(),
			flag: z.json().nullish(),
			official: z.json().nullish(),
			isstandard: z.boolean().nullish(),
			viewurl: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'tag.updateTags': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'tag.getTagindexPerArea': z.array(z.json()),
	'tag.getTagAreas': z
		.looseObject({
			areas: z.array(z.json()).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'tag.getTagCollections': z
		.looseObject({
			collections: z.array(z.json()).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'tag.getTagCloud': z
		.looseObject({
			tags: z.array(z.json()).nullish(),
			name: z.string().nullish(),
			viewurl: z.json().nullish(),
			flag: z.json().nullish(),
			isstandard: z.boolean().nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			size: z.json().nullish(),
			tagscount: z.json().nullish(),
			totalcount: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.addUserPrivateFiles': z.null(),
	'user.getCourseUserProfiles': z.array(z.json()),
	'user.removeUserDevice': z
		.looseObject({
			removed: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.updateUserPreferences': z.null(),
	'user.viewUserList': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.viewUserProfile': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.getUserPreferences': z
		.looseObject({
			preferences: z.json().nullish(),
			name: z.string().nullish(),
			value: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.updatePicture': z
		.looseObject({
			success: z.json().nullish(),
			profileimageurl: z.json().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.setUserPreferences': z
		.looseObject({
			saved: z.json().nullish(),
			name: z.string().nullish(),
			userid: z.union([z.number(), z.string()]).nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.agreeSitePolicy': z
		.looseObject({
			status: z.boolean().nullish(),
			warnings: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'user.getPrivateFilesInfo': z
		.looseObject({
			filecount: z.union([z.number(), z.string()]),
			foldercount: z.union([z.number(), z.string()]).nullish(),
			filesize: z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'competency.setParentCompetency': z.boolean(),
	'competency.listCourseModuleCompetencies': z.array(z.json()),
	'competency.countCourseModuleCompetencies': z
		.union([z.number(), z.string()])
		.refine(hasPayload),
	'competency.addCompetencyToCourse': z.boolean(),
	'competency.addCompetencyToTemplate': z.boolean(),
	'competency.removeCompetencyFromCourse': z.boolean(),
	'competency.setCourseCompetencyRuleoutcome': z.boolean(),
	'competency.removeCompetencyFromTemplate': z.boolean(),
	'competency.reorderCourseCompetency': z.boolean(),
	'competency.reorderTemplateCompetency': z.boolean(),
	'competency.createTemplate': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.duplicateTemplate': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.readTemplate': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.deleteTemplate': z.boolean(),
	'competency.updateTemplate': z.boolean(),
	'competency.listTemplates': z.array(z.json()),
	'competency.countTemplates': z
		.union([z.number(), z.string()])
		.refine(hasPayload),
	'competency.createPlan': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.updatePlan': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.completePlan': z.boolean(),
	'competency.reopenPlan': z.boolean(),
	'competency.readPlan': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.deletePlan': z.boolean(),
	'competency.listUserPlans': z.array(z.json()),
	'competency.listPlanCompetencies': z.array(z.json()),
	'competency.addCompetencyToPlan': z.boolean(),
	'competency.removeCompetencyFromPlan': z.boolean(),
	'competency.reorderPlanCompetency': z.boolean(),
	'competency.approvePlan': z.boolean(),
	'competency.getScaleValues': z.array(z.json()),
	'competency.addRelatedCompetency': z.boolean(),
	'competency.removeRelatedCompetency': z.boolean(),
	'competency.readUserEvidence': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.deleteUserEvidence': z.boolean(),
	'competency.createUserEvidenceCompetency': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.deleteUserEvidenceCompetency': z.boolean(),
	'competency.gradeCompetencyInPlan': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.gradeCompetencyInCourse': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.unlinkPlanFromTemplate': z.boolean(),
	'competency.requestReviewOfUserEvidenceLinkedCompetencies': z.boolean(),
	'competency.updateCourseCompetencySettings': z.boolean(),
	'competency.deleteEvidence': z.boolean(),
	'notifications.list': z.array(z.json()),
	'site.getComponentStrings': z.array(z.json()),
	'site.getFragment': z
		.looseObject({ html: z.string().nullish(), javascript: z.json().nullish() })
		.refine(hasPayload),
	'site.getString': z.string(),
	'site.getStrings': z.array(z.json()),
	'site.getUserDates': z
		.looseObject({ dates: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'message.searchUsers': z
		.looseObject({
			contacts: z.json().nullish(),
			noncontacts: z.json().nullish(),
		})
		.refine(hasPayload),
	'message.configureProcessor': z.null(),
	'site.updateInplaceEditable': z
		.looseObject({ displayvalue: z.string(), value: z.string().nullish() })
		.refine(hasPayload),
	'competency.createFramework': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.readFramework': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.duplicateFramework': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.deleteFramework': z.boolean(),
	'competency.updateFramework': z.boolean(),
	'competency.listFrameworks': z.array(z.json()),
	'competency.countFrameworks': z
		.union([z.number(), z.string()])
		.refine(hasPayload),
	'competency.viewFramework': z.boolean(),
	'competency.create': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.read': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.view': z.boolean(),
	'competency.delete': z.boolean(),
	'competency.update': z.boolean(),
	'competency.list': z.array(z.json()),
	'competency.count': z.union([z.number(), z.string()]).refine(hasPayload),
	'competency.search': z.array(z.json()),
	'competency.requestReviewForPlan': z.boolean(),
	'competency.startReviewForPlan': z.boolean(),
	'competency.stopReviewForPlan': z.boolean(),
	'competency.cancelReviewRequestForPlan': z.boolean(),
	'competency.cancelReviewRequestForUser': z.boolean(),
	'competency.requestReviewForUser': z.boolean(),
	'competency.startReviewForUser': z.boolean(),
	'competency.stopReviewForUser': z.boolean(),
	'competency.viewUserCompetency': z.boolean(),
	'competency.viewUserCompetencyInPlan': z.boolean(),
	'competency.viewUserCompetencyInCourse': z.boolean(),
	'competency.viewUserPlan': z.boolean(),
	'competency.grade': z.record(z.string(), z.unknown()).refine(hasPayload),
	'competency.viewTemplate': z.boolean(),
	'course.createCoursesWithVisibility': z.array(z.json()),
	'course.updateCoursesWithVisibility': z
		.looseObject({ warnings: z.array(z.json()).nullish() })
		.refine(hasPayload),
	'competency.createTemplateWithVisibility': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.updateTemplateWithVisibility': z.boolean(),
	'competency.createPlanWithVisibility': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.updatePlanWithVisibility': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.createFrameworkWithVisibility': z
		.record(z.string(), z.unknown())
		.refine(hasPayload),
	'competency.updateFrameworkWithVisibility': z.boolean(),
	'files.download': FileOutputSchema,
	'course.duplicateWithUsers': z
		.looseObject({ id: z.number().int(), shortname: z.string() })
		.refine(hasPayload),
	'enrollments.enrol': z.null(),
	'enrollments.unenrol': z.null(),
	'users.create': z
		.array(
			z.looseObject({ id: z.number().int().positive(), username: z.string() }),
		)
		.refine(hasPayload),
	'users.update': z.null(),
	'groups.update': z.null(),
	'notes.update': z.array(z.record(z.string(), z.unknown())),
	'grades.listItems': z
		.looseObject({
			gradeItems: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					itemname: z.string(),
				}),
			),
			warnings: z.array(z.record(z.string(), z.unknown())).nullish(),
		})
		.refine(hasPayload),
	'grades.update': z.number().int(),
	'assignments.list': z
		.looseObject({
			courses: z.array(z.record(z.string(), z.unknown())),
			warnings: z.array(z.record(z.string(), z.unknown())).nullish(),
		})
		.refine(hasPayload),
	'assignments.submissions': z
		.looseObject({
			assignments: z.array(z.record(z.string(), z.unknown())),
			warnings: z.array(z.record(z.string(), z.unknown())).nullish(),
		})
		.refine(hasPayload),
	'assignments.grades': z
		.looseObject({
			assignments: z.array(z.record(z.string(), z.unknown())),
			warnings: z.array(z.record(z.string(), z.unknown())).nullish(),
		})
		.refine(hasPayload),
};
