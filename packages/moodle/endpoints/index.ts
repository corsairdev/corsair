import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MoodleContext } from '../index';
import { routes } from './routes';
import {
	moodleEndpointInputSchemas as inputs,
	moodleEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MoodleContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Moodle ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Moodle ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	site: {
		info: operation('site.info'),
		getComponentStrings: operation('site.getComponentStrings'),
		getFragment: operation('site.getFragment'),
		getString: operation('site.getString'),
		getStrings: operation('site.getStrings'),
		getUserDates: operation('site.getUserDates'),
		updateInplaceEditable: operation('site.updateInplaceEditable'),
	},
	courses: {
		list: operation('courses.list'),
		find: operation('courses.find'),
		search: operation('courses.search'),
		categories: operation('courses.categories'),
		contents: operation('courses.contents'),
		module: operation('courses.module'),
	},
	enrollments: {
		courses: operation('enrollments.courses'),
		users: operation('enrollments.users'),
		methods: operation('enrollments.methods'),
	},
	users: { find: operation('users.find'), search: operation('users.search') },
	completion: {
		course: operation('completion.course'),
		activities: operation('completion.activities'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		members: operation('groups.members'),
		create: operation('groups.create'),
		addMembers: operation('groups.addMembers'),
		deleteMembers: operation('groups.deleteMembers'),
		remove: operation('groups.remove'),
	},
	calendar: {
		getCalendarMonthlyView: operation('calendar.getCalendarMonthlyView'),
		getCalendarDayView: operation('calendar.getCalendarDayView'),
		getCalendarUpcomingView: operation('calendar.getCalendarUpcomingView'),
		updateEventStartDay: operation('calendar.updateEventStartDay'),
		createCalendarEvents: operation('calendar.createCalendarEvents'),
		deleteCalendarEvents: operation('calendar.deleteCalendarEvents'),
		getCalendarEvents: operation('calendar.getCalendarEvents'),
		getCalendarActionEventsByTimesort: operation(
			'calendar.getCalendarActionEventsByTimesort',
		),
		getCalendarActionEventsByCourse: operation(
			'calendar.getCalendarActionEventsByCourse',
		),
		getCalendarActionEventsByCourses: operation(
			'calendar.getCalendarActionEventsByCourses',
		),
		getCalendarEventById: operation('calendar.getCalendarEventById'),
		submitCreateUpdateForm: operation('calendar.submitCreateUpdateForm'),
		getCalendarAccessInformation: operation(
			'calendar.getCalendarAccessInformation',
		),
		getAllowedEventTypes: operation('calendar.getAllowedEventTypes'),
		updateEventStartDayWithVisibility: operation(
			'calendar.updateEventStartDayWithVisibility',
		),
	},
	cohort: {
		addCohortMembers: operation('cohort.addCohortMembers'),
		createCohorts: operation('cohort.createCohorts'),
		deleteCohortMembers: operation('cohort.deleteCohortMembers'),
		deleteCohorts: operation('cohort.deleteCohorts'),
		getCohortMembers: operation('cohort.getCohortMembers'),
		searchCohorts: operation('cohort.searchCohorts'),
		getCohorts: operation('cohort.getCohorts'),
		updateCohorts: operation('cohort.updateCohorts'),
	},
	course: {
		createCategories: operation('course.createCategories'),
		createCourses: operation('course.createCourses'),
		deleteCategories: operation('course.deleteCategories'),
		deleteCourses: operation('course.deleteCourses'),
		deleteModules: operation('course.deleteModules'),
		duplicateCourse: operation('course.duplicateCourse'),
		getModule: operation('course.getModule'),
		editModule: operation('course.editModule'),
		editSection: operation('course.editSection'),
		importCourse: operation('course.importCourse'),
		updateCategories: operation('course.updateCategories'),
		updateCourses: operation('course.updateCourses'),
		viewCourse: operation('course.viewCourse'),
		getUserNavigationOptions: operation('course.getUserNavigationOptions'),
		checkUpdates: operation('course.checkUpdates'),
		getEnrolledCoursesByTimelineClassification: operation(
			'course.getEnrolledCoursesByTimelineClassification',
		),
		getRecentCourses: operation('course.getRecentCourses'),
		setFavouriteCourses: operation('course.setFavouriteCourses'),
		getEnrolledUsersByCmid: operation('course.getEnrolledUsersByCmid'),
		addContentItemToUserFavourites: operation(
			'course.addContentItemToUserFavourites',
		),
		removeContentItemFromUserFavourites: operation(
			'course.removeContentItemFromUserFavourites',
		),
		getCourseContentItems: operation('course.getCourseContentItems'),
		toggleActivityRecommendation: operation(
			'course.toggleActivityRecommendation',
		),
		createCategoriesWithVisibility: operation(
			'course.createCategoriesWithVisibility',
		),
		createCoursesWithVisibility: operation(
			'course.createCoursesWithVisibility',
		),
		updateCategoriesWithVisibility: operation(
			'course.updateCategoriesWithVisibility',
		),
		updateCoursesWithVisibility: operation(
			'course.updateCoursesWithVisibility',
		),
	},
	enrol: {
		getEnrolledUsersWithCapability: operation(
			'enrol.getEnrolledUsersWithCapability',
		),
		getPotentialUsers: operation('enrol.getPotentialUsers'),
		searchUsers: operation('enrol.searchUsers'),
		submitUserEnrolmentForm: operation('enrol.submitUserEnrolmentForm'),
		unenrolUserEnrolment: operation('enrol.unenrolUserEnrolment'),
	},
	notifications: { list: operation('notifications.list') },
	files: {
		getFiles: operation('files.getFiles'),
		upload: operation('files.upload'),
		download: operation('files.download'),
	},
	group: {
		assignGrouping: operation('group.assignGrouping'),
		createGroupings: operation('group.createGroupings'),
		deleteGroupings: operation('group.deleteGroupings'),
		getActivityAllowedGroups: operation('group.getActivityAllowedGroups'),
		getActivityGroupmode: operation('group.getActivityGroupmode'),
		getCourseGroupings: operation('group.getCourseGroupings'),
		getCourseUserGroups: operation('group.getCourseUserGroups'),
		getGroupings: operation('group.getGroupings'),
		unassignGrouping: operation('group.unassignGrouping'),
		updateGroupings: operation('group.updateGroupings'),
	},
	message: {
		getContactRequests: operation('message.getContactRequests'),
		createContactRequest: operation('message.createContactRequest'),
		getReceivedContactRequestsCount: operation(
			'message.getReceivedContactRequestsCount',
		),
		deleteContacts: operation('message.deleteContacts'),
		deleteMessage: operation('message.deleteMessage'),
		getBlockedUsers: operation('message.getBlockedUsers'),
		dataForMessageareaSearchMessages: operation(
			'message.dataForMessageareaSearchMessages',
		),
		searchUsers: operation('message.searchUsers'),
		getUserContacts: operation('message.getUserContacts'),
		getConversations: operation('message.getConversations'),
		getConversation: operation('message.getConversation'),
		getConversationBetweenUsers: operation(
			'message.getConversationBetweenUsers',
		),
		getSelfConversation: operation('message.getSelfConversation'),
		getMessages: operation('message.getMessages'),
		getConversationCounts: operation('message.getConversationCounts'),
		getUnreadConversationCounts: operation(
			'message.getUnreadConversationCounts',
		),
		getConversationMembers: operation('message.getConversationMembers'),
		getMemberInfo: operation('message.getMemberInfo'),
		getUnreadConversationsCount: operation(
			'message.getUnreadConversationsCount',
		),
		markAllNotificationsAsRead: operation('message.markAllNotificationsAsRead'),
		markAllConversationMessagesAsRead: operation(
			'message.markAllConversationMessagesAsRead',
		),
		markMessageRead: operation('message.markMessageRead'),
		markNotificationRead: operation('message.markNotificationRead'),
		configureProcessor: operation('message.configureProcessor'),
		searchContacts: operation('message.searchContacts'),
		sendInstantMessages: operation('message.sendInstantMessages'),
		sendMessagesToConversation: operation('message.sendMessagesToConversation'),
		getConversationMessages: operation('message.getConversationMessages'),
		getUserNotificationPreferences: operation(
			'message.getUserNotificationPreferences',
		),
		getUserMessagePreferences: operation('message.getUserMessagePreferences'),
	},
	notes: {
		createNotes: operation('notes.createNotes'),
		getCourseNotes: operation('notes.getCourseNotes'),
		getNotes: operation('notes.getNotes'),
		viewNotes: operation('notes.viewNotes'),
	},
	role: {
		assignRoles: operation('role.assignRoles'),
		unassignRoles: operation('role.unassignRoles'),
	},
	tag: {
		getTagindex: operation('tag.getTagindex'),
		getTags: operation('tag.getTags'),
		updateTags: operation('tag.updateTags'),
		getTagindexPerArea: operation('tag.getTagindexPerArea'),
		getTagAreas: operation('tag.getTagAreas'),
		getTagCollections: operation('tag.getTagCollections'),
		getTagCloud: operation('tag.getTagCloud'),
	},
	user: {
		addUserPrivateFiles: operation('user.addUserPrivateFiles'),
		getCourseUserProfiles: operation('user.getCourseUserProfiles'),
		removeUserDevice: operation('user.removeUserDevice'),
		updateUserPreferences: operation('user.updateUserPreferences'),
		viewUserList: operation('user.viewUserList'),
		viewUserProfile: operation('user.viewUserProfile'),
		getUserPreferences: operation('user.getUserPreferences'),
		updatePicture: operation('user.updatePicture'),
		setUserPreferences: operation('user.setUserPreferences'),
		agreeSitePolicy: operation('user.agreeSitePolicy'),
		getPrivateFilesInfo: operation('user.getPrivateFilesInfo'),
	},
	competency: {
		createFramework: operation('competency.createFramework'),
		readFramework: operation('competency.readFramework'),
		duplicateFramework: operation('competency.duplicateFramework'),
		deleteFramework: operation('competency.deleteFramework'),
		updateFramework: operation('competency.updateFramework'),
		listFrameworks: operation('competency.listFrameworks'),
		countFrameworks: operation('competency.countFrameworks'),
		viewFramework: operation('competency.viewFramework'),
		create: operation('competency.create'),
		read: operation('competency.read'),
		view: operation('competency.view'),
		delete: operation('competency.delete'),
		update: operation('competency.update'),
		list: operation('competency.list'),
		count: operation('competency.count'),
		search: operation('competency.search'),
		setParentCompetency: operation('competency.setParentCompetency'),
		listCourseModuleCompetencies: operation(
			'competency.listCourseModuleCompetencies',
		),
		countCourseModuleCompetencies: operation(
			'competency.countCourseModuleCompetencies',
		),
		addCompetencyToCourse: operation('competency.addCompetencyToCourse'),
		addCompetencyToTemplate: operation('competency.addCompetencyToTemplate'),
		removeCompetencyFromCourse: operation(
			'competency.removeCompetencyFromCourse',
		),
		setCourseCompetencyRuleoutcome: operation(
			'competency.setCourseCompetencyRuleoutcome',
		),
		removeCompetencyFromTemplate: operation(
			'competency.removeCompetencyFromTemplate',
		),
		reorderCourseCompetency: operation('competency.reorderCourseCompetency'),
		reorderTemplateCompetency: operation(
			'competency.reorderTemplateCompetency',
		),
		createTemplate: operation('competency.createTemplate'),
		duplicateTemplate: operation('competency.duplicateTemplate'),
		readTemplate: operation('competency.readTemplate'),
		deleteTemplate: operation('competency.deleteTemplate'),
		updateTemplate: operation('competency.updateTemplate'),
		listTemplates: operation('competency.listTemplates'),
		countTemplates: operation('competency.countTemplates'),
		createPlan: operation('competency.createPlan'),
		updatePlan: operation('competency.updatePlan'),
		completePlan: operation('competency.completePlan'),
		reopenPlan: operation('competency.reopenPlan'),
		readPlan: operation('competency.readPlan'),
		deletePlan: operation('competency.deletePlan'),
		listUserPlans: operation('competency.listUserPlans'),
		listPlanCompetencies: operation('competency.listPlanCompetencies'),
		addCompetencyToPlan: operation('competency.addCompetencyToPlan'),
		removeCompetencyFromPlan: operation('competency.removeCompetencyFromPlan'),
		reorderPlanCompetency: operation('competency.reorderPlanCompetency'),
		requestReviewForPlan: operation('competency.requestReviewForPlan'),
		startReviewForPlan: operation('competency.startReviewForPlan'),
		stopReviewForPlan: operation('competency.stopReviewForPlan'),
		cancelReviewRequestForPlan: operation(
			'competency.cancelReviewRequestForPlan',
		),
		approvePlan: operation('competency.approvePlan'),
		getScaleValues: operation('competency.getScaleValues'),
		addRelatedCompetency: operation('competency.addRelatedCompetency'),
		removeRelatedCompetency: operation('competency.removeRelatedCompetency'),
		readUserEvidence: operation('competency.readUserEvidence'),
		deleteUserEvidence: operation('competency.deleteUserEvidence'),
		createUserEvidenceCompetency: operation(
			'competency.createUserEvidenceCompetency',
		),
		deleteUserEvidenceCompetency: operation(
			'competency.deleteUserEvidenceCompetency',
		),
		cancelReviewRequestForUser: operation(
			'competency.cancelReviewRequestForUser',
		),
		requestReviewForUser: operation('competency.requestReviewForUser'),
		startReviewForUser: operation('competency.startReviewForUser'),
		stopReviewForUser: operation('competency.stopReviewForUser'),
		viewUserCompetency: operation('competency.viewUserCompetency'),
		viewUserCompetencyInPlan: operation('competency.viewUserCompetencyInPlan'),
		viewUserCompetencyInCourse: operation(
			'competency.viewUserCompetencyInCourse',
		),
		viewUserPlan: operation('competency.viewUserPlan'),
		grade: operation('competency.grade'),
		gradeCompetencyInPlan: operation('competency.gradeCompetencyInPlan'),
		gradeCompetencyInCourse: operation('competency.gradeCompetencyInCourse'),
		unlinkPlanFromTemplate: operation('competency.unlinkPlanFromTemplate'),
		viewTemplate: operation('competency.viewTemplate'),
		requestReviewOfUserEvidenceLinkedCompetencies: operation(
			'competency.requestReviewOfUserEvidenceLinkedCompetencies',
		),
		updateCourseCompetencySettings: operation(
			'competency.updateCourseCompetencySettings',
		),
		deleteEvidence: operation('competency.deleteEvidence'),
		setParentCompetencyWithVisibility: operation(
			'competency.setParentCompetencyWithVisibility',
		),
		addCompetencyToCourseWithVisibility: operation(
			'competency.addCompetencyToCourseWithVisibility',
		),
		addCompetencyToTemplateWithVisibility: operation(
			'competency.addCompetencyToTemplateWithVisibility',
		),
		removeCompetencyFromCourseWithVisibility: operation(
			'competency.removeCompetencyFromCourseWithVisibility',
		),
		setCourseCompetencyRuleoutcomeWithVisibility: operation(
			'competency.setCourseCompetencyRuleoutcomeWithVisibility',
		),
		removeCompetencyFromTemplateWithVisibility: operation(
			'competency.removeCompetencyFromTemplateWithVisibility',
		),
		reorderCourseCompetencyWithVisibility: operation(
			'competency.reorderCourseCompetencyWithVisibility',
		),
		reorderTemplateCompetencyWithVisibility: operation(
			'competency.reorderTemplateCompetencyWithVisibility',
		),
		createTemplateWithVisibility: operation(
			'competency.createTemplateWithVisibility',
		),
		duplicateTemplateWithVisibility: operation(
			'competency.duplicateTemplateWithVisibility',
		),
		updateTemplateWithVisibility: operation(
			'competency.updateTemplateWithVisibility',
		),
		createPlanWithVisibility: operation('competency.createPlanWithVisibility'),
		updatePlanWithVisibility: operation('competency.updatePlanWithVisibility'),
		completePlanWithVisibility: operation(
			'competency.completePlanWithVisibility',
		),
		reopenPlanWithVisibility: operation('competency.reopenPlanWithVisibility'),
		addCompetencyToPlanWithVisibility: operation(
			'competency.addCompetencyToPlanWithVisibility',
		),
		removeCompetencyFromPlanWithVisibility: operation(
			'competency.removeCompetencyFromPlanWithVisibility',
		),
		reorderPlanCompetencyWithVisibility: operation(
			'competency.reorderPlanCompetencyWithVisibility',
		),
		addRelatedCompetencyWithVisibility: operation(
			'competency.addRelatedCompetencyWithVisibility',
		),
		removeRelatedCompetencyWithVisibility: operation(
			'competency.removeRelatedCompetencyWithVisibility',
		),
		createUserEvidenceCompetencyWithVisibility: operation(
			'competency.createUserEvidenceCompetencyWithVisibility',
		),
		updateCourseCompetencySettingsWithVisibility: operation(
			'competency.updateCourseCompetencySettingsWithVisibility',
		),
		createFrameworkWithVisibility: operation(
			'competency.createFrameworkWithVisibility',
		),
		duplicateFrameworkWithVisibility: operation(
			'competency.duplicateFrameworkWithVisibility',
		),
		updateFrameworkWithVisibility: operation(
			'competency.updateFrameworkWithVisibility',
		),
		createWithVisibility: operation('competency.createWithVisibility'),
		updateWithVisibility: operation('competency.updateWithVisibility'),
	},
};
