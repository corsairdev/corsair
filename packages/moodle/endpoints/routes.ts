export const routes = {
	'site.info': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Read the site name and enabled service functions. Calls core_webservice_get_site_info.',
		empty: false,
		fn: 'core_webservice_get_site_info',
	},
	'courses.list': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List visible courses or filter by numeric IDs. Calls core_course_get_courses.',
		empty: false,
		fn: 'core_course_get_courses',
	},
	'courses.find': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Find courses by ID, short name or category. Calls core_course_get_courses_by_field.',
		empty: false,
		fn: 'core_course_get_courses_by_field',
	},
	'courses.search': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Search courses by keyword or tag. Calls core_course_search_courses.',
		empty: false,
		fn: 'core_course_search_courses',
	},
	'courses.categories': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'List course categories. Calls core_course_get_categories.',
		empty: false,
		fn: 'core_course_get_categories',
	},
	'courses.contents': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Read sections and activities. Calls core_course_get_contents.',
		empty: false,
		fn: 'core_course_get_contents',
	},
	'courses.module': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Inspect one course module. Calls core_course_get_course_module.',
		empty: false,
		fn: 'core_course_get_course_module',
	},
	'enrollments.courses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List courses a user is enrolled in. Calls core_enrol_get_users_courses.',
		empty: false,
		fn: 'core_enrol_get_users_courses',
	},
	'enrollments.users': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List enrolled users with limitfrom and limitnumber options. Calls core_enrol_get_enrolled_users.',
		empty: false,
		fn: 'core_enrol_get_enrolled_users',
	},
	'enrollments.methods': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List enrollment methods. Calls core_enrol_get_course_enrolment_methods.',
		empty: false,
		fn: 'core_enrol_get_course_enrolment_methods',
	},
	'users.find': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Find user profiles by an exact field value. Calls core_user_get_users_by_field.',
		empty: false,
		fn: 'core_user_get_users_by_field',
	},
	'users.search': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Find users by profile criteria. Calls core_user_get_users.',
		empty: false,
		fn: 'core_user_get_users',
	},
	'completion.course': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Check course completion for a learner. Calls core_completion_get_course_completion_status.',
		empty: false,
		fn: 'core_completion_get_course_completion_status',
	},
	'completion.activities': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Read activity completion for a learner. Calls core_completion_get_activities_completion_status.',
		empty: false,
		fn: 'core_completion_get_activities_completion_status',
	},
	'groups.list': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'List groups in a course. Calls core_group_get_course_groups.',
		empty: false,
		fn: 'core_group_get_course_groups',
	},
	'groups.get': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Read groups by ID. Calls core_group_get_groups.',
		empty: false,
		fn: 'core_group_get_groups',
	},
	'groups.members': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List members of each group. Calls core_group_get_group_members.',
		empty: false,
		fn: 'core_group_get_group_members',
	},
	'groups.create': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Create groups in a course. Calls core_group_create_groups.',
		empty: false,
		fn: 'core_group_create_groups',
	},
	'groups.addMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Add group memberships. Calls core_group_add_group_members.',
		empty: true,
		fn: 'core_group_add_group_members',
	},
	'groups.deleteMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete group memberships. Calls core_group_delete_group_members.',
		empty: true,
		fn: 'core_group_delete_group_members',
	},
	'groups.remove': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Delete the selected groups. Calls core_group_delete_groups.',
		empty: true,
		fn: 'core_group_delete_groups',
	},
	'calendar.getCalendarMonthlyView': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Fetch the monthly view data for a calendar. Calls core_calendar_get_calendar_monthly_view.',
		empty: false,
		fn: 'core_calendar_get_calendar_monthly_view',
	},
	'calendar.getCalendarDayView': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Fetch the day view data for a calendar. Calls core_calendar_get_calendar_day_view.',
		empty: false,
		fn: 'core_calendar_get_calendar_day_view',
	},
	'calendar.getCalendarUpcomingView': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Fetch the upcoming view data for a calendar. Calls core_calendar_get_calendar_upcoming_view.',
		empty: false,
		fn: 'core_calendar_get_calendar_upcoming_view',
	},
	'calendar.updateEventStartDay': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update the start day (but not time) for an event. Calls core_calendar_update_event_start_day. Use calendar.updateEventStartDayWithVisibility to change live settings.',
		empty: false,
		fn: 'core_calendar_update_event_start_day',
	},
	'calendar.createCalendarEvents': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Create calendar events. Calls core_calendar_create_calendar_events.',
		empty: false,
		fn: 'core_calendar_create_calendar_events',
	},
	'calendar.deleteCalendarEvents': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete calendar events. Calls core_calendar_delete_calendar_events.',
		empty: true,
		fn: 'core_calendar_delete_calendar_events',
	},
	'calendar.getCalendarEvents': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get calendar events. Calls core_calendar_get_calendar_events.',
		empty: false,
		fn: 'core_calendar_get_calendar_events',
	},
	'calendar.getCalendarActionEventsByTimesort': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get calendar action events by tiemsort. Calls core_calendar_get_action_events_by_timesort.',
		empty: false,
		fn: 'core_calendar_get_action_events_by_timesort',
	},
	'calendar.getCalendarActionEventsByCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get calendar action events by course. Calls core_calendar_get_action_events_by_course.',
		empty: false,
		fn: 'core_calendar_get_action_events_by_course',
	},
	'calendar.getCalendarActionEventsByCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get calendar action events by courses. Calls core_calendar_get_action_events_by_courses.',
		empty: false,
		fn: 'core_calendar_get_action_events_by_courses',
	},
	'calendar.getCalendarEventById': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get calendar event by id. Calls core_calendar_get_calendar_event_by_id.',
		empty: false,
		fn: 'core_calendar_get_calendar_event_by_id',
	},
	'calendar.submitCreateUpdateForm': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Submit form data for event form. Calls core_calendar_submit_create_update_form.',
		empty: false,
		fn: 'core_calendar_submit_create_update_form',
	},
	'calendar.getCalendarAccessInformation': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Convenience function to retrieve some permissions/access information for the given course calendar. Calls core_calendar_get_calendar_access_information.',
		empty: false,
		fn: 'core_calendar_get_calendar_access_information',
	},
	'calendar.getAllowedEventTypes': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get the type of events a user can create in the given course. Calls core_calendar_get_allowed_event_types.',
		empty: false,
		fn: 'core_calendar_get_allowed_event_types',
	},
	'cohort.addCohortMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Adds cohort members. Calls core_cohort_add_cohort_members.',
		empty: false,
		fn: 'core_cohort_add_cohort_members',
	},
	'cohort.createCohorts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Creates new cohorts. Calls core_cohort_create_cohorts.',
		empty: false,
		fn: 'core_cohort_create_cohorts',
	},
	'cohort.deleteCohortMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Deletes cohort members. Calls core_cohort_delete_cohort_members.',
		empty: true,
		fn: 'core_cohort_delete_cohort_members',
	},
	'cohort.deleteCohorts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Deletes all specified cohorts. Calls core_cohort_delete_cohorts.',
		empty: true,
		fn: 'core_cohort_delete_cohorts',
	},
	'cohort.getCohortMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns cohort members. Calls core_cohort_get_cohort_members.',
		empty: false,
		fn: 'core_cohort_get_cohort_members',
	},
	'cohort.searchCohorts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Search for cohorts. Calls core_cohort_search_cohorts.',
		empty: false,
		fn: 'core_cohort_search_cohorts',
	},
	'cohort.getCohorts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Returns cohort details. Calls core_cohort_get_cohorts.',
		empty: false,
		fn: 'core_cohort_get_cohorts',
	},
	'cohort.updateCohorts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Updates existing cohorts. Calls core_cohort_update_cohorts.',
		empty: true,
		fn: 'core_cohort_update_cohorts',
	},
	'course.createCategories': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Create course categories. Calls core_course_create_categories. Use course.createCategoriesWithVisibility to change live settings.',
		empty: false,
		fn: 'core_course_create_categories',
	},
	'course.createCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Create new courses. Calls core_course_create_courses. Use course.createCoursesWithVisibility to change live settings.',
		empty: false,
		fn: 'core_course_create_courses',
	},
	'course.deleteCategories': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete course categories. Calls core_course_delete_categories.',
		empty: true,
		fn: 'core_course_delete_categories',
	},
	'course.deleteCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Deletes all specified courses. Calls core_course_delete_courses.',
		empty: false,
		fn: 'core_course_delete_courses',
	},
	'course.deleteModules': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Deletes all specified module instances. Calls core_course_delete_modules.',
		empty: true,
		fn: 'core_course_delete_modules',
	},
	'course.duplicateCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Duplicate an existing course (creating a new one). Calls core_course_duplicate_course.',
		empty: false,
		fn: 'core_course_duplicate_course',
	},
	'course.getModule': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns html with one activity module on course page. Calls core_course_get_module.',
		empty: false,
		fn: 'core_course_get_module',
	},
	'course.editModule': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Performs an action on course module (change visibility, duplicate, delete, etc.). Calls core_course_edit_module.',
		empty: false,
		fn: 'core_course_edit_module',
	},
	'course.editSection': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Performs an action on course section (change visibility, set marker, delete). Calls core_course_edit_section.',
		empty: false,
		fn: 'core_course_edit_section',
	},
	'course.importCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Import course data from a course into another course. Does not include any user data. Calls core_course_import_course.',
		empty: true,
		fn: 'core_course_import_course',
	},
	'course.updateCategories': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update categories. Calls core_course_update_categories. Use course.updateCategoriesWithVisibility to change live settings.',
		empty: true,
		fn: 'core_course_update_categories',
	},
	'course.updateCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update courses. Calls core_course_update_courses. Use course.updateCoursesWithVisibility to change live settings.',
		empty: false,
		fn: 'core_course_update_courses',
	},
	'course.viewCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log that the course was viewed. Calls core_course_view_course.',
		empty: false,
		fn: 'core_course_view_course',
	},
	'course.getUserNavigationOptions': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return a list of navigation options in a set of courses that are avaialable or not for the current user. Calls core_course_get_user_navigation_options.',
		empty: false,
		fn: 'core_course_get_user_navigation_options',
	},
	'course.checkUpdates': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Check if there is updates affecting the user for the given course and contexts. Calls core_course_check_updates.',
		empty: false,
		fn: 'core_course_check_updates',
	},
	'course.getEnrolledCoursesByTimelineClassification': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List of enrolled courses for the given timeline classification (past, inprogress, or future). Calls core_course_get_enrolled_courses_by_timeline_classification.',
		empty: false,
		fn: 'core_course_get_enrolled_courses_by_timeline_classification',
	},
	'course.getRecentCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List of courses a user has accessed most recently. Calls core_course_get_recent_courses.',
		empty: false,
		fn: 'core_course_get_recent_courses',
	},
	'course.setFavouriteCourses': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Add a list of courses to the list of favourite courses. Calls core_course_set_favourite_courses.',
		empty: false,
		fn: 'core_course_set_favourite_courses',
	},
	'course.getEnrolledUsersByCmid': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List users by course module id, filter by group and active enrolment status. Calls core_course_get_enrolled_users_by_cmid.',
		empty: false,
		fn: 'core_course_get_enrolled_users_by_cmid',
	},
	'course.addContentItemToUserFavourites': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Adds a content item (activity, resource or their subtypes) to the favourites for the user. Calls core_course_add_content_item_to_user_favourites.',
		empty: false,
		fn: 'core_course_add_content_item_to_user_favourites',
	},
	'course.removeContentItemFromUserFavourites': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Removes a content item (activity, resource or their subtypes) from the favourites for the user. Calls core_course_remove_content_item_from_user_favourites.',
		empty: false,
		fn: 'core_course_remove_content_item_from_user_favourites',
	},
	'course.getCourseContentItems': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Fetch all the content items (activities, resources and their subtypes) for the activity picker. Calls core_course_get_course_content_items.',
		empty: false,
		fn: 'core_course_get_course_content_items',
	},
	'course.toggleActivityRecommendation': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Adds or removes an activity as a recommendation in the activity chooser. Calls core_course_toggle_activity_recommendation.',
		empty: false,
		fn: 'core_course_toggle_activity_recommendation',
	},
	'enrol.getEnrolledUsersWithCapability': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'For each course and capability specified, return a list of the users that are enrolled in the course\n                                  and have that capability. Calls core_enrol_get_enrolled_users_with_capability.',
		empty: false,
		fn: 'core_enrol_get_enrolled_users_with_capability',
	},
	'enrol.getPotentialUsers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get the list of potential users to enrol. Calls core_enrol_get_potential_users.',
		empty: false,
		fn: 'core_enrol_get_potential_users',
	},
	'enrol.searchUsers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Search within the list of course participants. Calls core_enrol_search_users.',
		empty: false,
		fn: 'core_enrol_search_users',
	},
	'enrol.submitUserEnrolmentForm': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Submit form data for enrolment form. Calls core_enrol_submit_user_enrolment_form.',
		empty: false,
		fn: 'core_enrol_submit_user_enrolment_form',
	},
	'enrol.unenrolUserEnrolment': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'External function that unenrols a given user enrolment. Calls core_enrol_unenrol_user_enrolment.',
		empty: false,
		fn: 'core_enrol_unenrol_user_enrolment',
	},
	'files.getFiles': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'browse moodle files. Calls core_files_get_files.',
		empty: false,
		fn: 'core_files_get_files',
	},
	'files.upload': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'upload a file to moodle. Calls core_files_upload.',
		empty: false,
		fn: 'core_files_upload',
	},
	'group.assignGrouping': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Assing groups from groupings. Calls core_group_assign_grouping.',
		empty: true,
		fn: 'core_group_assign_grouping',
	},
	'group.createGroupings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Creates new groupings. Calls core_group_create_groupings.',
		empty: false,
		fn: 'core_group_create_groupings',
	},
	'group.deleteGroupings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Deletes all specified groupings. Calls core_group_delete_groupings.',
		empty: true,
		fn: 'core_group_delete_groupings',
	},
	'group.getActivityAllowedGroups': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Gets a list of groups that the user is allowed to access within the specified activity. Calls core_group_get_activity_allowed_groups.',
		empty: false,
		fn: 'core_group_get_activity_allowed_groups',
	},
	'group.getActivityGroupmode': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns effective groupmode used in a given activity. Calls core_group_get_activity_groupmode.',
		empty: false,
		fn: 'core_group_get_activity_groupmode',
	},
	'group.getCourseGroupings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns all groupings in specified course. Calls core_group_get_course_groupings.',
		empty: false,
		fn: 'core_group_get_course_groupings',
	},
	'group.getCourseUserGroups': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns all groups in specified course for the specified user. Calls core_group_get_course_user_groups.',
		empty: false,
		fn: 'core_group_get_course_user_groups',
	},
	'group.getGroupings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Returns groupings details. Calls core_group_get_groupings.',
		empty: false,
		fn: 'core_group_get_groupings',
	},
	'group.unassignGrouping': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Unassing groups from groupings. Calls core_group_unassign_grouping.',
		empty: true,
		fn: 'core_group_unassign_grouping',
	},
	'group.updateGroupings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Updates existing groupings. Calls core_group_update_groupings.',
		empty: true,
		fn: 'core_group_update_groupings',
	},
	'message.getContactRequests': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns contact requests for a user. Calls core_message_get_contact_requests.',
		empty: false,
		fn: 'core_message_get_contact_requests',
	},
	'message.createContactRequest': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Creates a contact request. Calls core_message_create_contact_request.',
		empty: false,
		fn: 'core_message_create_contact_request',
	},
	'message.getReceivedContactRequestsCount': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Gets the number of received contact requests. Calls core_message_get_received_contact_requests_count.',
		empty: false,
		fn: 'core_message_get_received_contact_requests_count',
	},
	'message.deleteContacts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove contacts from the contact list. Calls core_message_delete_contacts.',
		empty: true,
		fn: 'core_message_delete_contacts',
	},
	'message.deleteMessage': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Deletes a message. Calls core_message_delete_message.',
		empty: false,
		fn: 'core_message_delete_message',
	},
	'message.getBlockedUsers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of users blocked. Calls core_message_get_blocked_users.',
		empty: false,
		fn: 'core_message_get_blocked_users',
	},
	'message.dataForMessageareaSearchMessages': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve the template data for searching for messages. Calls core_message_data_for_messagearea_search_messages.',
		empty: false,
		fn: 'core_message_data_for_messagearea_search_messages',
	},
	'message.getUserContacts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve the contact list. Calls core_message_get_user_contacts.',
		empty: false,
		fn: 'core_message_get_user_contacts',
	},
	'message.getConversations': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of conversations for a user. Calls core_message_get_conversations.',
		empty: false,
		fn: 'core_message_get_conversations',
	},
	'message.getConversation': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a conversation for a user. Calls core_message_get_conversation.',
		empty: false,
		fn: 'core_message_get_conversation',
	},
	'message.getConversationBetweenUsers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a conversation for a user between another user. Calls core_message_get_conversation_between_users.',
		empty: false,
		fn: 'core_message_get_conversation_between_users',
	},
	'message.getSelfConversation': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a self-conversation for a user. Calls core_message_get_self_conversation.',
		empty: false,
		fn: 'core_message_get_self_conversation',
	},
	'message.getMessages': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of messages sent and received by a user (conversations, notifications or both). Calls core_message_get_messages.',
		empty: false,
		fn: 'core_message_get_messages',
	},
	'message.getConversationCounts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of conversation counts, indexed by type. Calls core_message_get_conversation_counts.',
		empty: false,
		fn: 'core_message_get_conversation_counts',
	},
	'message.getUnreadConversationCounts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of unread conversation counts, indexed by type. Calls core_message_get_unread_conversation_counts.',
		empty: false,
		fn: 'core_message_get_unread_conversation_counts',
	},
	'message.getConversationMembers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a list of members in a conversation. Calls core_message_get_conversation_members.',
		empty: false,
		fn: 'core_message_get_conversation_members',
	},
	'message.getMemberInfo': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve a user message profiles. Calls core_message_get_member_info.',
		empty: false,
		fn: 'core_message_get_member_info',
	},
	'message.getUnreadConversationsCount': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve the count of unread conversations for a given user. Calls core_message_get_unread_conversations_count.',
		empty: false,
		fn: 'core_message_get_unread_conversations_count',
	},
	'message.markAllNotificationsAsRead': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Mark all notifications as read for a given user. Calls core_message_mark_all_notifications_as_read.',
		empty: false,
		fn: 'core_message_mark_all_notifications_as_read',
	},
	'message.markAllConversationMessagesAsRead': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Mark all conversation messages as read for a given user. Calls core_message_mark_all_conversation_messages_as_read.',
		empty: true,
		fn: 'core_message_mark_all_conversation_messages_as_read',
	},
	'message.markMessageRead': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Mark a single message as read, trigger message_viewed event. Calls core_message_mark_message_read.',
		empty: false,
		fn: 'core_message_mark_message_read',
	},
	'message.markNotificationRead': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Mark a single notification as read, trigger notification_viewed event. Calls core_message_mark_notification_read.',
		empty: false,
		fn: 'core_message_mark_notification_read',
	},
	'message.searchContacts': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Search for contacts. Calls core_message_search_contacts.',
		empty: false,
		fn: 'core_message_search_contacts',
	},
	'message.sendInstantMessages': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Send instant messages. Calls core_message_send_instant_messages.',
		empty: false,
		fn: 'core_message_send_instant_messages',
	},
	'message.sendMessagesToConversation': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Send messages to an existing conversation between users. Calls core_message_send_messages_to_conversation.',
		empty: false,
		fn: 'core_message_send_messages_to_conversation',
	},
	'message.getConversationMessages': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve the conversation messages and relevant member information. Calls core_message_get_conversation_messages.',
		empty: false,
		fn: 'core_message_get_conversation_messages',
	},
	'message.getUserNotificationPreferences': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get the notification preferences for a given user. Calls core_message_get_user_notification_preferences.',
		empty: false,
		fn: 'core_message_get_user_notification_preferences',
	},
	'message.getUserMessagePreferences': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get the message preferences for a given user. Calls core_message_get_user_message_preferences.',
		empty: false,
		fn: 'core_message_get_user_message_preferences',
	},
	'notes.createNotes': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Create notes. Calls core_notes_create_notes.',
		empty: false,
		fn: 'core_notes_create_notes',
	},
	'notes.getCourseNotes': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns all notes in specified course (or site), for the specified user. Calls core_notes_get_course_notes.',
		empty: false,
		fn: 'core_notes_get_course_notes',
	},
	'notes.getNotes': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Get notes. Calls core_notes_get_notes.',
		empty: false,
		fn: 'core_notes_get_notes',
	},
	'notes.viewNotes': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Simulates the web interface view of notes/index.php: trigger events. Calls core_notes_view_notes.',
		empty: false,
		fn: 'core_notes_view_notes',
	},
	'role.assignRoles': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Manual role assignments. Calls core_role_assign_roles.',
		empty: true,
		fn: 'core_role_assign_roles',
	},
	'role.unassignRoles': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Manual role unassignments. Calls core_role_unassign_roles.',
		empty: true,
		fn: 'core_role_unassign_roles',
	},
	'tag.getTagindex': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Gets tag index page for one tag and one tag area. Calls core_tag_get_tagindex.',
		empty: false,
		fn: 'core_tag_get_tagindex',
	},
	'tag.getTags': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Gets tags by their ids. Calls core_tag_get_tags.',
		empty: false,
		fn: 'core_tag_get_tags',
	},
	'tag.updateTags': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Updates tags. Calls core_tag_update_tags.',
		empty: false,
		fn: 'core_tag_update_tags',
	},
	'tag.getTagindexPerArea': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Gets tag index page per different areas. Calls core_tag_get_tagindex_per_area.',
		empty: false,
		fn: 'core_tag_get_tagindex_per_area',
	},
	'tag.getTagAreas': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Retrieves existing tag areas. Calls core_tag_get_tag_areas.',
		empty: false,
		fn: 'core_tag_get_tag_areas',
	},
	'tag.getTagCollections': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieves existing tag collections. Calls core_tag_get_tag_collections.',
		empty: false,
		fn: 'core_tag_get_tag_collections',
	},
	'tag.getTagCloud': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieves a tag cloud for the given collection and/or query search. Calls core_tag_get_tag_cloud.',
		empty: false,
		fn: 'core_tag_get_tag_cloud',
	},
	'user.addUserPrivateFiles': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Copy files from a draft area to users private files area. Calls core_user_add_user_private_files.',
		empty: true,
		fn: 'core_user_add_user_private_files',
	},
	'user.getCourseUserProfiles': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Get course user profiles (each of the profils matching a course id and a user id),. Calls core_user_get_course_user_profiles.',
		empty: false,
		fn: 'core_user_get_course_user_profiles',
	},
	'user.removeUserDevice': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove a user device from the Moodle database. Calls core_user_remove_user_device.',
		empty: false,
		fn: 'core_user_remove_user_device',
	},
	'user.updateUserPreferences': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Update a user\\. Calls core_user_update_user_preferences.',
		empty: true,
		fn: 'core_user_update_user_preferences',
	},
	'user.viewUserList': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Simulates the web-interface view of user/index.php (triggering events),. Calls core_user_view_user_list.',
		empty: false,
		fn: 'core_user_view_user_list',
	},
	'user.viewUserProfile': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Simulates the web-interface view of user/view.php and user/profile.php (triggering events),. Calls core_user_view_user_profile.',
		empty: false,
		fn: 'core_user_view_user_profile',
	},
	'user.getUserPreferences': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return user preferences. Calls core_user_get_user_preferences.',
		empty: false,
		fn: 'core_user_get_user_preferences',
	},
	'user.updatePicture': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update or delete the user picture in the site. Calls core_user_update_picture.',
		empty: false,
		fn: 'core_user_update_picture',
	},
	'user.setUserPreferences': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description: 'Set user preferences. Calls core_user_set_user_preferences.',
		empty: false,
		fn: 'core_user_set_user_preferences',
	},
	'user.agreeSitePolicy': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Agree the site policy for the current user. Calls core_user_agree_site_policy.',
		empty: false,
		fn: 'core_user_agree_site_policy',
	},
	'user.getPrivateFilesInfo': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Returns general information about files in the user private files area. Calls core_user_get_private_files_info.',
		empty: false,
		fn: 'core_user_get_private_files_info',
	},
	'competency.setParentCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Set a new parent for a competency. Calls core_competency_set_parent_competency. Use competency.setParentCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_set_parent_competency',
	},
	'competency.listCourseModuleCompetencies': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List the competencies in a course module. Calls core_competency_list_course_module_competencies.',
		empty: false,
		fn: 'core_competency_list_course_module_competencies',
	},
	'competency.countCourseModuleCompetencies': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Count the competencies in a course module. Calls core_competency_count_course_module_competencies.',
		empty: false,
		fn: 'core_competency_count_course_module_competencies',
	},
	'competency.addCompetencyToCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Add the competency to a course. Calls core_competency_add_competency_to_course. Use competency.addCompetencyToCourseWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_add_competency_to_course',
	},
	'competency.addCompetencyToTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Add the competency to a template. Calls core_competency_add_competency_to_template. Use competency.addCompetencyToTemplateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_add_competency_to_template',
	},
	'competency.removeCompetencyFromCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Remove a competency from a course. Calls core_competency_remove_competency_from_course. Use competency.removeCompetencyFromCourseWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_remove_competency_from_course',
	},
	'competency.setCourseCompetencyRuleoutcome': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Modify the ruleoutcome value for course competency. Calls core_competency_set_course_competency_ruleoutcome. Use competency.setCourseCompetencyRuleoutcomeWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_set_course_competency_ruleoutcome',
	},
	'competency.removeCompetencyFromTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Remove a competency from a template. Calls core_competency_remove_competency_from_template. Use competency.removeCompetencyFromTemplateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_remove_competency_from_template',
	},
	'competency.reorderCourseCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Move a course competency to a new relative sort order. Calls core_competency_reorder_course_competency. Use competency.reorderCourseCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_reorder_course_competency',
	},
	'competency.reorderTemplateCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Move a template competency to a new relative sort order. Calls core_competency_reorder_template_competency. Use competency.reorderTemplateCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_reorder_template_competency',
	},
	'competency.createTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Creates new learning plan templates. Calls core_competency_create_template. Use competency.createTemplateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_create_template',
	},
	'competency.duplicateTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Duplicate learning plan template. Calls core_competency_duplicate_template. Use competency.duplicateTemplateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_duplicate_template',
	},
	'competency.readTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a summary of a learning plan template. Calls core_competency_read_template.',
		empty: false,
		fn: 'core_competency_read_template',
	},
	'competency.deleteTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete a learning plan template. Calls core_competency_delete_template.',
		empty: false,
		fn: 'core_competency_delete_template',
	},
	'competency.updateTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update a learning plan template. Calls core_competency_update_template. Use competency.updateTemplateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_update_template',
	},
	'competency.listTemplates': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a list of a learning plan templates. Calls core_competency_list_templates.',
		empty: false,
		fn: 'core_competency_list_templates',
	},
	'competency.countTemplates': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Count a list of a learning plan templates. Calls core_competency_count_templates.',
		empty: false,
		fn: 'core_competency_count_templates',
	},
	'competency.createPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Creates a learning plan. Calls core_competency_create_plan. Use competency.createPlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_create_plan',
	},
	'competency.updatePlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Updates a learning plan. Calls core_competency_update_plan. Use competency.updatePlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_update_plan',
	},
	'competency.completePlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Complete learning plan. Calls core_competency_complete_plan. Use competency.completePlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_complete_plan',
	},
	'competency.reopenPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Reopen learning plan. Calls core_competency_reopen_plan. Use competency.reopenPlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_reopen_plan',
	},
	'competency.readPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Load a learning plan. Calls core_competency_read_plan.',
		empty: false,
		fn: 'core_competency_read_plan',
	},
	'competency.deletePlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Delete a learning plan. Calls core_competency_delete_plan.',
		empty: false,
		fn: 'core_competency_delete_plan',
	},
	'competency.listUserPlans': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'List a user\\. Calls core_competency_list_user_plans.',
		empty: false,
		fn: 'core_competency_list_user_plans',
	},
	'competency.listPlanCompetencies': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'List the competencies in a plan. Calls core_competency_list_plan_competencies.',
		empty: false,
		fn: 'core_competency_list_plan_competencies',
	},
	'competency.addCompetencyToPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Add the competency to a learning plan. Calls core_competency_add_competency_to_plan. Use competency.addCompetencyToPlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_add_competency_to_plan',
	},
	'competency.removeCompetencyFromPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Remove the competency from a learning plan. Calls core_competency_remove_competency_from_plan. Use competency.removeCompetencyFromPlanWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_remove_competency_from_plan',
	},
	'competency.reorderPlanCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Move a plan competency to a new relative sort order. Calls core_competency_reorder_plan_competency. Use competency.reorderPlanCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_reorder_plan_competency',
	},
	'competency.approvePlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Approve a plan. Calls core_competency_approve_plan.',
		empty: false,
		fn: 'core_competency_approve_plan',
	},
	'competency.getScaleValues': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Fetch the values for a specific scale. Calls core_competency_get_scale_values.',
		empty: false,
		fn: 'core_competency_get_scale_values',
	},
	'competency.addRelatedCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Adds a related competency. Calls core_competency_add_related_competency. Use competency.addRelatedCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_add_related_competency',
	},
	'competency.removeRelatedCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Remove a related competency. Calls core_competency_remove_related_competency. Use competency.removeRelatedCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_remove_related_competency',
	},
	'competency.readUserEvidence': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Read an evidence of prior learning. Calls core_competency_read_user_evidence.',
		empty: false,
		fn: 'core_competency_read_user_evidence',
	},
	'competency.deleteUserEvidence': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete an evidence of prior learning. Calls core_competency_delete_user_evidence.',
		empty: false,
		fn: 'core_competency_delete_user_evidence',
	},
	'competency.createUserEvidenceCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Create an evidence of prior learning relationship with a competency. Calls core_competency_create_user_evidence_competency. Use competency.createUserEvidenceCompetencyWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_create_user_evidence_competency',
	},
	'competency.deleteUserEvidenceCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete an evidence of prior learning relationship with a competency. Calls core_competency_delete_user_evidence_competency.',
		empty: false,
		fn: 'core_competency_delete_user_evidence_competency',
	},
	'competency.gradeCompetencyInPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Grade a competency from the user plan page. Calls core_competency_grade_competency_in_plan.',
		empty: false,
		fn: 'core_competency_grade_competency_in_plan',
	},
	'competency.gradeCompetencyInCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Grade a competency from the course page. Calls core_competency_grade_competency_in_course.',
		empty: false,
		fn: 'core_competency_grade_competency_in_course',
	},
	'competency.unlinkPlanFromTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Unlink a plan form it template. Calls core_competency_unlink_plan_from_template.',
		empty: false,
		fn: 'core_competency_unlink_plan_from_template',
	},
	'competency.requestReviewOfUserEvidenceLinkedCompetencies': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Send user evidence competencies in review. Calls core_competency_request_review_of_user_evidence_linked_competencies.',
		empty: false,
		fn: 'core_competency_request_review_of_user_evidence_linked_competencies',
	},
	'competency.updateCourseCompetencySettings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update the course competency settings. Calls core_competency_update_course_competency_settings. Use competency.updateCourseCompetencySettingsWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_update_course_competency_settings',
	},
	'competency.deleteEvidence': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Delete an evidence. Calls core_competency_delete_evidence.',
		empty: false,
		fn: 'core_competency_delete_evidence',
	},
	'notifications.list': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return a list of notifications for the current session. Calls core_fetch_notifications.',
		empty: false,
		fn: 'core_fetch_notifications',
	},
	'site.getComponentStrings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return all raw strings (with {$a->xxx}), for a specific component. Calls core_get_component_strings.',
		empty: false,
		fn: 'core_get_component_strings',
	},
	'site.getFragment': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return a fragment for inclusion, such as a JavaScript page. Calls core_get_fragment.',
		empty: false,
		fn: 'core_get_fragment',
	},
	'site.getString': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return a translated string - similar to core get_string(), call. Calls core_get_string.',
		empty: false,
		fn: 'core_get_string',
	},
	'site.getStrings': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Return some translated strings - like several core get_string(), calls. Calls core_get_strings.',
		empty: false,
		fn: 'core_get_strings',
	},
	'site.getUserDates': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description: 'Return formatted timestamps. Calls core_get_user_dates.',
		empty: false,
		fn: 'core_get_user_dates',
	},
	'message.searchUsers': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Retrieve the data for searching for people. Calls core_message_message_search_users.',
		empty: false,
		fn: 'core_message_message_search_users',
	},
	'message.configureProcessor': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Process the message processor config form. Calls core_message_message_processor_config_form.',
		empty: true,
		fn: 'core_message_message_processor_config_form',
	},
	'site.updateInplaceEditable': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Generic service to update title. Calls core_update_inplace_editable.',
		empty: false,
		fn: 'core_update_inplace_editable',
	},
	'competency.createFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Creates new competency frameworks. Calls core_competency_create_competency_framework. Use competency.createFrameworkWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_create_competency_framework',
	},
	'competency.readFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a summary of a competency framework. Calls core_competency_read_competency_framework.',
		empty: false,
		fn: 'core_competency_read_competency_framework',
	},
	'competency.duplicateFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Duplicate a competency framework. Calls core_competency_duplicate_competency_framework. Use competency.duplicateFrameworkWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_duplicate_competency_framework',
	},
	'competency.deleteFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete a competency framework. Calls core_competency_delete_competency_framework.',
		empty: false,
		fn: 'core_competency_delete_competency_framework',
	},
	'competency.updateFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update a competency framework. Calls core_competency_update_competency_framework. Use competency.updateFrameworkWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_update_competency_framework',
	},
	'competency.listFrameworks': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a list of a competency frameworks. Calls core_competency_list_competency_frameworks.',
		empty: false,
		fn: 'core_competency_list_competency_frameworks',
	},
	'competency.countFrameworks': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Count a list of a competency frameworks. Calls core_competency_count_competency_frameworks.',
		empty: false,
		fn: 'core_competency_count_competency_frameworks',
	},
	'competency.viewFramework': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log event competency framework viewed. Calls core_competency_competency_framework_viewed.',
		empty: false,
		fn: 'core_competency_competency_framework_viewed',
	},
	'competency.create': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Creates new competencies. Calls core_competency_create_competency. Use competency.createWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_create_competency',
	},
	'competency.read': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a summary of a competency. Calls core_competency_read_competency.',
		empty: false,
		fn: 'core_competency_read_competency',
	},
	'competency.view': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log event competency viewed. Calls core_competency_competency_viewed.',
		empty: false,
		fn: 'core_competency_competency_viewed',
	},
	'competency.delete': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Delete a competency. Calls core_competency_delete_competency.',
		empty: false,
		fn: 'core_competency_delete_competency',
	},
	'competency.update': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'write',
		description:
			'Update a competency. Calls core_competency_update_competency. Use competency.updateWithVisibility to change live settings.',
		empty: false,
		fn: 'core_competency_update_competency',
	},
	'competency.list': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Load a list of a competencies. Calls core_competency_list_competencies.',
		empty: false,
		fn: 'core_competency_list_competencies',
	},
	'competency.count': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Count a list of a competencies. Calls core_competency_count_competencies.',
		empty: false,
		fn: 'core_competency_count_competencies',
	},
	'competency.search': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Search a list of a competencies. Calls core_competency_search_competencies.',
		empty: false,
		fn: 'core_competency_search_competencies',
	},
	'competency.requestReviewForPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Request for a plan to be reviewed. Calls core_competency_plan_request_review.',
		empty: false,
		fn: 'core_competency_plan_request_review',
	},
	'competency.startReviewForPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Start the review of a plan. Calls core_competency_plan_start_review.',
		empty: false,
		fn: 'core_competency_plan_start_review',
	},
	'competency.stopReviewForPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Stop the review of a plan. Calls core_competency_plan_stop_review.',
		empty: false,
		fn: 'core_competency_plan_stop_review',
	},
	'competency.cancelReviewRequestForPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Cancel the review of a plan. Calls core_competency_plan_cancel_review_request.',
		empty: false,
		fn: 'core_competency_plan_cancel_review_request',
	},
	'competency.cancelReviewRequestForUser': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Cancel a review request. Calls core_competency_user_competency_cancel_review_request.',
		empty: false,
		fn: 'core_competency_user_competency_cancel_review_request',
	},
	'competency.requestReviewForUser': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Request a review. Calls core_competency_user_competency_request_review.',
		empty: false,
		fn: 'core_competency_user_competency_request_review',
	},
	'competency.startReviewForUser': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Start a review. Calls core_competency_user_competency_start_review.',
		empty: false,
		fn: 'core_competency_user_competency_start_review',
	},
	'competency.stopReviewForUser': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Stop a review. Calls core_competency_user_competency_stop_review.',
		empty: false,
		fn: 'core_competency_user_competency_stop_review',
	},
	'competency.viewUserCompetency': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log the user competency viewed event. Calls core_competency_user_competency_viewed.',
		empty: false,
		fn: 'core_competency_user_competency_viewed',
	},
	'competency.viewUserCompetencyInPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log the user competency viewed in plan event. Calls core_competency_user_competency_viewed_in_plan.',
		empty: false,
		fn: 'core_competency_user_competency_viewed_in_plan',
	},
	'competency.viewUserCompetencyInCourse': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log the user competency viewed in course event. Calls core_competency_user_competency_viewed_in_course.',
		empty: false,
		fn: 'core_competency_user_competency_viewed_in_course',
	},
	'competency.viewUserPlan': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log the user competency plan viewed event. Calls core_competency_user_competency_plan_viewed.',
		empty: false,
		fn: 'core_competency_user_competency_plan_viewed',
	},
	'competency.grade': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description: 'Grade a competency. Calls core_competency_grade_competency.',
		empty: false,
		fn: 'core_competency_grade_competency',
	},
	'competency.viewTemplate': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'read',
		description:
			'Log event template viewed. Calls core_competency_template_viewed.',
		empty: false,
		fn: 'core_competency_template_viewed',
	},
	'calendar.updateEventStartDayWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update the start day (but not time) for an event. Calls core_calendar_update_event_start_day. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_calendar_update_event_start_day',
	},
	'course.createCategoriesWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Create course categories. Calls core_course_create_categories. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_course_create_categories',
	},
	'course.createCoursesWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Create new courses. Calls core_course_create_courses. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_course_create_courses',
	},
	'course.updateCategoriesWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update categories. Calls core_course_update_categories. Allows changes to visibility, status or notifications.',
		empty: true,
		fn: 'core_course_update_categories',
	},
	'course.updateCoursesWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update courses. Calls core_course_update_courses. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_course_update_courses',
	},
	'competency.setParentCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Set a new parent for a competency. Calls core_competency_set_parent_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_set_parent_competency',
	},
	'competency.addCompetencyToCourseWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Add the competency to a course. Calls core_competency_add_competency_to_course. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_add_competency_to_course',
	},
	'competency.addCompetencyToTemplateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Add the competency to a template. Calls core_competency_add_competency_to_template. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_add_competency_to_template',
	},
	'competency.removeCompetencyFromCourseWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove a competency from a course. Calls core_competency_remove_competency_from_course. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_remove_competency_from_course',
	},
	'competency.setCourseCompetencyRuleoutcomeWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Modify the ruleoutcome value for course competency. Calls core_competency_set_course_competency_ruleoutcome. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_set_course_competency_ruleoutcome',
	},
	'competency.removeCompetencyFromTemplateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove a competency from a template. Calls core_competency_remove_competency_from_template. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_remove_competency_from_template',
	},
	'competency.reorderCourseCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Move a course competency to a new relative sort order. Calls core_competency_reorder_course_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_reorder_course_competency',
	},
	'competency.reorderTemplateCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Move a template competency to a new relative sort order. Calls core_competency_reorder_template_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_reorder_template_competency',
	},
	'competency.createTemplateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Creates new learning plan templates. Calls core_competency_create_template. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_create_template',
	},
	'competency.duplicateTemplateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Duplicate learning plan template. Calls core_competency_duplicate_template. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_duplicate_template',
	},
	'competency.updateTemplateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update a learning plan template. Calls core_competency_update_template. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_update_template',
	},
	'competency.createPlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Creates a learning plan. Calls core_competency_create_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_create_plan',
	},
	'competency.updatePlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Updates a learning plan. Calls core_competency_update_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_update_plan',
	},
	'competency.completePlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Complete learning plan. Calls core_competency_complete_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_complete_plan',
	},
	'competency.reopenPlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Reopen learning plan. Calls core_competency_reopen_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_reopen_plan',
	},
	'competency.addCompetencyToPlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Add the competency to a learning plan. Calls core_competency_add_competency_to_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_add_competency_to_plan',
	},
	'competency.removeCompetencyFromPlanWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove the competency from a learning plan. Calls core_competency_remove_competency_from_plan. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_remove_competency_from_plan',
	},
	'competency.reorderPlanCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Move a plan competency to a new relative sort order. Calls core_competency_reorder_plan_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_reorder_plan_competency',
	},
	'competency.addRelatedCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Adds a related competency. Calls core_competency_add_related_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_add_related_competency',
	},
	'competency.removeRelatedCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Remove a related competency. Calls core_competency_remove_related_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_remove_related_competency',
	},
	'competency.createUserEvidenceCompetencyWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Create an evidence of prior learning relationship with a competency. Calls core_competency_create_user_evidence_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_create_user_evidence_competency',
	},
	'competency.updateCourseCompetencySettingsWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update the course competency settings. Calls core_competency_update_course_competency_settings. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_update_course_competency_settings',
	},
	'competency.createFrameworkWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Creates new competency frameworks. Calls core_competency_create_competency_framework. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_create_competency_framework',
	},
	'competency.duplicateFrameworkWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Duplicate a competency framework. Calls core_competency_duplicate_competency_framework. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_duplicate_competency_framework',
	},
	'competency.updateFrameworkWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update a competency framework. Calls core_competency_update_competency_framework. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_update_competency_framework',
	},
	'competency.createWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Creates new competencies. Calls core_competency_create_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_create_competency',
	},
	'competency.updateWithVisibility': {
		method: 'POST',
		path: '/webservice/rest/server.php',
		riskLevel: 'destructive',
		description:
			'Update a competency. Calls core_competency_update_competency. Allows changes to visibility, status or notifications.',
		empty: false,
		fn: 'core_competency_update_competency',
	},
	'files.download': {
		method: 'GET',
		path: '/webservice/pluginfile.php/{contextId}/{component}/{fileArea}/{itemId}/{filename}',
		riskLevel: 'read',
		description:
			'Fetch a course resource with the current web service token. Requires file download permission.',
		empty: false,
		fn: 'pluginfile',
	},
} as const;
