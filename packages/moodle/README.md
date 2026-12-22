# @corsair-dev/moodle

Manage Moodle courses, activities, users, cohorts, groups, messages and competencies through REST web services.

## Install

```bash
pnpm add @corsair-dev/moodle
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendar.createCalendarEvents` | `moodle.api.calendar.createCalendarEvents` | `destructive` | Create calendar events. Calls core_calendar_create_calendar_events. |
| `calendar.deleteCalendarEvents` | `moodle.api.calendar.deleteCalendarEvents` | `destructive` | Delete calendar events. Calls core_calendar_delete_calendar_events. |
| `calendar.getAllowedEventTypes` | `moodle.api.calendar.getAllowedEventTypes` | `read` | Get the type of events a user can create in the given course. Calls core_calendar_get_allowed_event_types. |
| `calendar.getCalendarAccessInformation` | `moodle.api.calendar.getCalendarAccessInformation` | `read` | Convenience function to retrieve some permissions/access information for the given course calendar. Calls core_calendar_get_calendar_access_information. |
| `calendar.getCalendarActionEventsByCourse` | `moodle.api.calendar.getCalendarActionEventsByCourse` | `read` | Get calendar action events by course. Calls core_calendar_get_action_events_by_course. |
| `calendar.getCalendarActionEventsByCourses` | `moodle.api.calendar.getCalendarActionEventsByCourses` | `read` | Get calendar action events by courses. Calls core_calendar_get_action_events_by_courses. |
| `calendar.getCalendarActionEventsByTimesort` | `moodle.api.calendar.getCalendarActionEventsByTimesort` | `read` | Get calendar action events by tiemsort. Calls core_calendar_get_action_events_by_timesort. |
| `calendar.getCalendarDayView` | `moodle.api.calendar.getCalendarDayView` | `read` | Fetch the day view data for a calendar. Calls core_calendar_get_calendar_day_view. |
| `calendar.getCalendarEventById` | `moodle.api.calendar.getCalendarEventById` | `read` | Get calendar event by id. Calls core_calendar_get_calendar_event_by_id. |
| `calendar.getCalendarEvents` | `moodle.api.calendar.getCalendarEvents` | `read` | Get calendar events. Calls core_calendar_get_calendar_events. |
| `calendar.getCalendarMonthlyView` | `moodle.api.calendar.getCalendarMonthlyView` | `read` | Fetch the monthly view data for a calendar. Calls core_calendar_get_calendar_monthly_view. |
| `calendar.getCalendarUpcomingView` | `moodle.api.calendar.getCalendarUpcomingView` | `read` | Fetch the upcoming view data for a calendar. Calls core_calendar_get_calendar_upcoming_view. |
| `calendar.submitCreateUpdateForm` | `moodle.api.calendar.submitCreateUpdateForm` | `destructive` | Submit form data for event form. Calls core_calendar_submit_create_update_form. |
| `calendar.updateEventStartDay` | `moodle.api.calendar.updateEventStartDay` | `write` | Update the start day (but not time) for an event. Calls core_calendar_update_event_start_day. Use calendar.updateEventStartDayWithVisibility to change live settings. |
| `calendar.updateEventStartDayWithVisibility` | `moodle.api.calendar.updateEventStartDayWithVisibility` | `destructive` | Update the start day (but not time) for an event. Calls core_calendar_update_event_start_day. Allows changes to visibility, status or notifications. |
| `cohort.addCohortMembers` | `moodle.api.cohort.addCohortMembers` | `destructive` | Adds cohort members. Calls core_cohort_add_cohort_members. |
| `cohort.createCohorts` | `moodle.api.cohort.createCohorts` | `write` | Creates new cohorts. Calls core_cohort_create_cohorts. |
| `cohort.deleteCohortMembers` | `moodle.api.cohort.deleteCohortMembers` | `destructive` | Deletes cohort members. Calls core_cohort_delete_cohort_members. |
| `cohort.deleteCohorts` | `moodle.api.cohort.deleteCohorts` | `destructive` | Deletes all specified cohorts. Calls core_cohort_delete_cohorts. |
| `cohort.getCohortMembers` | `moodle.api.cohort.getCohortMembers` | `read` | Returns cohort members. Calls core_cohort_get_cohort_members. |
| `cohort.getCohorts` | `moodle.api.cohort.getCohorts` | `read` | Returns cohort details. Calls core_cohort_get_cohorts. |
| `cohort.searchCohorts` | `moodle.api.cohort.searchCohorts` | `read` | Search for cohorts. Calls core_cohort_search_cohorts. |
| `cohort.updateCohorts` | `moodle.api.cohort.updateCohorts` | `destructive` | Updates existing cohorts. Calls core_cohort_update_cohorts. |
| `competency.addCompetencyToCourse` | `moodle.api.competency.addCompetencyToCourse` | `write` | Add the competency to a course. Calls core_competency_add_competency_to_course. Use competency.addCompetencyToCourseWithVisibility to change live settings. |
| `competency.addCompetencyToCourseWithVisibility` | `moodle.api.competency.addCompetencyToCourseWithVisibility` | `destructive` | Add the competency to a course. Calls core_competency_add_competency_to_course. Allows changes to visibility, status or notifications. |
| `competency.addCompetencyToPlan` | `moodle.api.competency.addCompetencyToPlan` | `write` | Add the competency to a learning plan. Calls core_competency_add_competency_to_plan. Use competency.addCompetencyToPlanWithVisibility to change live settings. |
| `competency.addCompetencyToPlanWithVisibility` | `moodle.api.competency.addCompetencyToPlanWithVisibility` | `destructive` | Add the competency to a learning plan. Calls core_competency_add_competency_to_plan. Allows changes to visibility, status or notifications. |
| `competency.addCompetencyToTemplate` | `moodle.api.competency.addCompetencyToTemplate` | `write` | Add the competency to a template. Calls core_competency_add_competency_to_template. Use competency.addCompetencyToTemplateWithVisibility to change live settings. |
| `competency.addCompetencyToTemplateWithVisibility` | `moodle.api.competency.addCompetencyToTemplateWithVisibility` | `destructive` | Add the competency to a template. Calls core_competency_add_competency_to_template. Allows changes to visibility, status or notifications. |
| `competency.addRelatedCompetency` | `moodle.api.competency.addRelatedCompetency` | `write` | Adds a related competency. Calls core_competency_add_related_competency. Use competency.addRelatedCompetencyWithVisibility to change live settings. |
| `competency.addRelatedCompetencyWithVisibility` | `moodle.api.competency.addRelatedCompetencyWithVisibility` | `destructive` | Adds a related competency. Calls core_competency_add_related_competency. Allows changes to visibility, status or notifications. |
| `competency.approvePlan` | `moodle.api.competency.approvePlan` | `destructive` | Approve a plan. Calls core_competency_approve_plan. |
| `competency.cancelReviewRequestForPlan` | `moodle.api.competency.cancelReviewRequestForPlan` | `destructive` | Cancel the review of a plan. Calls core_competency_plan_cancel_review_request. |
| `competency.cancelReviewRequestForUser` | `moodle.api.competency.cancelReviewRequestForUser` | `destructive` | Cancel a review request. Calls core_competency_user_competency_cancel_review_request. |
| `competency.completePlan` | `moodle.api.competency.completePlan` | `write` | Complete learning plan. Calls core_competency_complete_plan. Use competency.completePlanWithVisibility to change live settings. |
| `competency.completePlanWithVisibility` | `moodle.api.competency.completePlanWithVisibility` | `destructive` | Complete learning plan. Calls core_competency_complete_plan. Allows changes to visibility, status or notifications. |
| `competency.count` | `moodle.api.competency.count` | `read` | Count a list of a competencies. Calls core_competency_count_competencies. |
| `competency.countCourseModuleCompetencies` | `moodle.api.competency.countCourseModuleCompetencies` | `read` | Count the competencies in a course module. Calls core_competency_count_course_module_competencies. |
| `competency.countFrameworks` | `moodle.api.competency.countFrameworks` | `read` | Count a list of a competency frameworks. Calls core_competency_count_competency_frameworks. |
| `competency.countTemplates` | `moodle.api.competency.countTemplates` | `read` | Count a list of a learning plan templates. Calls core_competency_count_templates. |
| `competency.create` | `moodle.api.competency.create` | `write` | Creates new competencies. Calls core_competency_create_competency. Use competency.createWithVisibility to change live settings. |
| `competency.createFramework` | `moodle.api.competency.createFramework` | `write` | Creates new competency frameworks. Calls core_competency_create_competency_framework. Use competency.createFrameworkWithVisibility to change live settings. |
| `competency.createFrameworkWithVisibility` | `moodle.api.competency.createFrameworkWithVisibility` | `destructive` | Creates new competency frameworks. Calls core_competency_create_competency_framework. Allows changes to visibility, status or notifications. |
| `competency.createPlan` | `moodle.api.competency.createPlan` | `write` | Creates a learning plan. Calls core_competency_create_plan. Use competency.createPlanWithVisibility to change live settings. |
| `competency.createPlanWithVisibility` | `moodle.api.competency.createPlanWithVisibility` | `destructive` | Creates a learning plan. Calls core_competency_create_plan. Allows changes to visibility, status or notifications. |
| `competency.createTemplate` | `moodle.api.competency.createTemplate` | `write` | Creates new learning plan templates. Calls core_competency_create_template. Use competency.createTemplateWithVisibility to change live settings. |
| `competency.createTemplateWithVisibility` | `moodle.api.competency.createTemplateWithVisibility` | `destructive` | Creates new learning plan templates. Calls core_competency_create_template. Allows changes to visibility, status or notifications. |
| `competency.createUserEvidenceCompetency` | `moodle.api.competency.createUserEvidenceCompetency` | `write` | Create an evidence of prior learning relationship with a competency. Calls core_competency_create_user_evidence_competency. Use competency.createUserEvidenceCompetencyWithVisibility to change live settings. |
| `competency.createUserEvidenceCompetencyWithVisibility` | `moodle.api.competency.createUserEvidenceCompetencyWithVisibility` | `destructive` | Create an evidence of prior learning relationship with a competency. Calls core_competency_create_user_evidence_competency. Allows changes to visibility, status or notifications. |
| `competency.createWithVisibility` | `moodle.api.competency.createWithVisibility` | `destructive` | Creates new competencies. Calls core_competency_create_competency. Allows changes to visibility, status or notifications. |
| `competency.delete` | `moodle.api.competency.delete` | `destructive` | Delete a competency. Calls core_competency_delete_competency. |
| `competency.deleteEvidence` | `moodle.api.competency.deleteEvidence` | `destructive` | Delete an evidence. Calls core_competency_delete_evidence. |
| `competency.deleteFramework` | `moodle.api.competency.deleteFramework` | `destructive` | Delete a competency framework. Calls core_competency_delete_competency_framework. |
| `competency.deletePlan` | `moodle.api.competency.deletePlan` | `destructive` | Delete a learning plan. Calls core_competency_delete_plan. |
| `competency.deleteTemplate` | `moodle.api.competency.deleteTemplate` | `destructive` | Delete a learning plan template. Calls core_competency_delete_template. |
| `competency.deleteUserEvidence` | `moodle.api.competency.deleteUserEvidence` | `destructive` | Delete an evidence of prior learning. Calls core_competency_delete_user_evidence. |
| `competency.deleteUserEvidenceCompetency` | `moodle.api.competency.deleteUserEvidenceCompetency` | `destructive` | Delete an evidence of prior learning relationship with a competency. Calls core_competency_delete_user_evidence_competency. |
| `competency.duplicateFramework` | `moodle.api.competency.duplicateFramework` | `write` | Duplicate a competency framework. Calls core_competency_duplicate_competency_framework. Use competency.duplicateFrameworkWithVisibility to change live settings. |
| `competency.duplicateFrameworkWithVisibility` | `moodle.api.competency.duplicateFrameworkWithVisibility` | `destructive` | Duplicate a competency framework. Calls core_competency_duplicate_competency_framework. Allows changes to visibility, status or notifications. |
| `competency.duplicateTemplate` | `moodle.api.competency.duplicateTemplate` | `write` | Duplicate learning plan template. Calls core_competency_duplicate_template. Use competency.duplicateTemplateWithVisibility to change live settings. |
| `competency.duplicateTemplateWithVisibility` | `moodle.api.competency.duplicateTemplateWithVisibility` | `destructive` | Duplicate learning plan template. Calls core_competency_duplicate_template. Allows changes to visibility, status or notifications. |
| `competency.getScaleValues` | `moodle.api.competency.getScaleValues` | `read` | Fetch the values for a specific scale. Calls core_competency_get_scale_values. |
| `competency.grade` | `moodle.api.competency.grade` | `destructive` | Grade a competency. Calls core_competency_grade_competency. |
| `competency.gradeCompetencyInCourse` | `moodle.api.competency.gradeCompetencyInCourse` | `destructive` | Grade a competency from the course page. Calls core_competency_grade_competency_in_course. |
| `competency.gradeCompetencyInPlan` | `moodle.api.competency.gradeCompetencyInPlan` | `destructive` | Grade a competency from the user plan page. Calls core_competency_grade_competency_in_plan. |
| `competency.list` | `moodle.api.competency.list` | `read` | Load a list of a competencies. Calls core_competency_list_competencies. |
| `competency.listCourseModuleCompetencies` | `moodle.api.competency.listCourseModuleCompetencies` | `read` | List the competencies in a course module. Calls core_competency_list_course_module_competencies. |
| `competency.listFrameworks` | `moodle.api.competency.listFrameworks` | `read` | Load a list of a competency frameworks. Calls core_competency_list_competency_frameworks. |
| `competency.listPlanCompetencies` | `moodle.api.competency.listPlanCompetencies` | `read` | List the competencies in a plan. Calls core_competency_list_plan_competencies. |
| `competency.listTemplates` | `moodle.api.competency.listTemplates` | `read` | Load a list of a learning plan templates. Calls core_competency_list_templates. |
| `competency.listUserPlans` | `moodle.api.competency.listUserPlans` | `read` | List a user\\. Calls core_competency_list_user_plans. |
| `competency.read` | `moodle.api.competency.read` | `read` | Load a summary of a competency. Calls core_competency_read_competency. |
| `competency.readFramework` | `moodle.api.competency.readFramework` | `read` | Load a summary of a competency framework. Calls core_competency_read_competency_framework. |
| `competency.readPlan` | `moodle.api.competency.readPlan` | `read` | Load a learning plan. Calls core_competency_read_plan. |
| `competency.readTemplate` | `moodle.api.competency.readTemplate` | `read` | Load a summary of a learning plan template. Calls core_competency_read_template. |
| `competency.readUserEvidence` | `moodle.api.competency.readUserEvidence` | `read` | Read an evidence of prior learning. Calls core_competency_read_user_evidence. |
| `competency.removeCompetencyFromCourse` | `moodle.api.competency.removeCompetencyFromCourse` | `write` | Remove a competency from a course. Calls core_competency_remove_competency_from_course. Use competency.removeCompetencyFromCourseWithVisibility to change live settings. |
| `competency.removeCompetencyFromCourseWithVisibility` | `moodle.api.competency.removeCompetencyFromCourseWithVisibility` | `destructive` | Remove a competency from a course. Calls core_competency_remove_competency_from_course. Allows changes to visibility, status or notifications. |
| `competency.removeCompetencyFromPlan` | `moodle.api.competency.removeCompetencyFromPlan` | `write` | Remove the competency from a learning plan. Calls core_competency_remove_competency_from_plan. Use competency.removeCompetencyFromPlanWithVisibility to change live settings. |
| `competency.removeCompetencyFromPlanWithVisibility` | `moodle.api.competency.removeCompetencyFromPlanWithVisibility` | `destructive` | Remove the competency from a learning plan. Calls core_competency_remove_competency_from_plan. Allows changes to visibility, status or notifications. |
| `competency.removeCompetencyFromTemplate` | `moodle.api.competency.removeCompetencyFromTemplate` | `write` | Remove a competency from a template. Calls core_competency_remove_competency_from_template. Use competency.removeCompetencyFromTemplateWithVisibility to change live settings. |
| `competency.removeCompetencyFromTemplateWithVisibility` | `moodle.api.competency.removeCompetencyFromTemplateWithVisibility` | `destructive` | Remove a competency from a template. Calls core_competency_remove_competency_from_template. Allows changes to visibility, status or notifications. |
| `competency.removeRelatedCompetency` | `moodle.api.competency.removeRelatedCompetency` | `write` | Remove a related competency. Calls core_competency_remove_related_competency. Use competency.removeRelatedCompetencyWithVisibility to change live settings. |
| `competency.removeRelatedCompetencyWithVisibility` | `moodle.api.competency.removeRelatedCompetencyWithVisibility` | `destructive` | Remove a related competency. Calls core_competency_remove_related_competency. Allows changes to visibility, status or notifications. |
| `competency.reopenPlan` | `moodle.api.competency.reopenPlan` | `write` | Reopen learning plan. Calls core_competency_reopen_plan. Use competency.reopenPlanWithVisibility to change live settings. |
| `competency.reopenPlanWithVisibility` | `moodle.api.competency.reopenPlanWithVisibility` | `destructive` | Reopen learning plan. Calls core_competency_reopen_plan. Allows changes to visibility, status or notifications. |
| `competency.reorderCourseCompetency` | `moodle.api.competency.reorderCourseCompetency` | `write` | Move a course competency to a new relative sort order. Calls core_competency_reorder_course_competency. Use competency.reorderCourseCompetencyWithVisibility to change live settings. |
| `competency.reorderCourseCompetencyWithVisibility` | `moodle.api.competency.reorderCourseCompetencyWithVisibility` | `destructive` | Move a course competency to a new relative sort order. Calls core_competency_reorder_course_competency. Allows changes to visibility, status or notifications. |
| `competency.reorderPlanCompetency` | `moodle.api.competency.reorderPlanCompetency` | `write` | Move a plan competency to a new relative sort order. Calls core_competency_reorder_plan_competency. Use competency.reorderPlanCompetencyWithVisibility to change live settings. |
| `competency.reorderPlanCompetencyWithVisibility` | `moodle.api.competency.reorderPlanCompetencyWithVisibility` | `destructive` | Move a plan competency to a new relative sort order. Calls core_competency_reorder_plan_competency. Allows changes to visibility, status or notifications. |
| `competency.reorderTemplateCompetency` | `moodle.api.competency.reorderTemplateCompetency` | `write` | Move a template competency to a new relative sort order. Calls core_competency_reorder_template_competency. Use competency.reorderTemplateCompetencyWithVisibility to change live settings. |
| `competency.reorderTemplateCompetencyWithVisibility` | `moodle.api.competency.reorderTemplateCompetencyWithVisibility` | `destructive` | Move a template competency to a new relative sort order. Calls core_competency_reorder_template_competency. Allows changes to visibility, status or notifications. |
| `competency.requestReviewForPlan` | `moodle.api.competency.requestReviewForPlan` | `destructive` | Request for a plan to be reviewed. Calls core_competency_plan_request_review. |
| `competency.requestReviewForUser` | `moodle.api.competency.requestReviewForUser` | `destructive` | Request a review. Calls core_competency_user_competency_request_review. |
| `competency.requestReviewOfUserEvidenceLinkedCompetencies` | `moodle.api.competency.requestReviewOfUserEvidenceLinkedCompetencies` | `destructive` | Send user evidence competencies in review. Calls core_competency_request_review_of_user_evidence_linked_competencies. |
| `competency.search` | `moodle.api.competency.search` | `read` | Search a list of a competencies. Calls core_competency_search_competencies. |
| `competency.setCourseCompetencyRuleoutcome` | `moodle.api.competency.setCourseCompetencyRuleoutcome` | `write` | Modify the ruleoutcome value for course competency. Calls core_competency_set_course_competency_ruleoutcome. Use competency.setCourseCompetencyRuleoutcomeWithVisibility to change live settings. |
| `competency.setCourseCompetencyRuleoutcomeWithVisibility` | `moodle.api.competency.setCourseCompetencyRuleoutcomeWithVisibility` | `destructive` | Modify the ruleoutcome value for course competency. Calls core_competency_set_course_competency_ruleoutcome. Allows changes to visibility, status or notifications. |
| `competency.setParentCompetency` | `moodle.api.competency.setParentCompetency` | `write` | Set a new parent for a competency. Calls core_competency_set_parent_competency. Use competency.setParentCompetencyWithVisibility to change live settings. |
| `competency.setParentCompetencyWithVisibility` | `moodle.api.competency.setParentCompetencyWithVisibility` | `destructive` | Set a new parent for a competency. Calls core_competency_set_parent_competency. Allows changes to visibility, status or notifications. |
| `competency.startReviewForPlan` | `moodle.api.competency.startReviewForPlan` | `destructive` | Start the review of a plan. Calls core_competency_plan_start_review. |
| `competency.startReviewForUser` | `moodle.api.competency.startReviewForUser` | `destructive` | Start a review. Calls core_competency_user_competency_start_review. |
| `competency.stopReviewForPlan` | `moodle.api.competency.stopReviewForPlan` | `destructive` | Stop the review of a plan. Calls core_competency_plan_stop_review. |
| `competency.stopReviewForUser` | `moodle.api.competency.stopReviewForUser` | `destructive` | Stop a review. Calls core_competency_user_competency_stop_review. |
| `competency.unlinkPlanFromTemplate` | `moodle.api.competency.unlinkPlanFromTemplate` | `destructive` | Unlink a plan form it template. Calls core_competency_unlink_plan_from_template. |
| `competency.update` | `moodle.api.competency.update` | `write` | Update a competency. Calls core_competency_update_competency. Use competency.updateWithVisibility to change live settings. |
| `competency.updateCourseCompetencySettings` | `moodle.api.competency.updateCourseCompetencySettings` | `write` | Update the course competency settings. Calls core_competency_update_course_competency_settings. Use competency.updateCourseCompetencySettingsWithVisibility to change live settings. |
| `competency.updateCourseCompetencySettingsWithVisibility` | `moodle.api.competency.updateCourseCompetencySettingsWithVisibility` | `destructive` | Update the course competency settings. Calls core_competency_update_course_competency_settings. Allows changes to visibility, status or notifications. |
| `competency.updateFramework` | `moodle.api.competency.updateFramework` | `write` | Update a competency framework. Calls core_competency_update_competency_framework. Use competency.updateFrameworkWithVisibility to change live settings. |
| `competency.updateFrameworkWithVisibility` | `moodle.api.competency.updateFrameworkWithVisibility` | `destructive` | Update a competency framework. Calls core_competency_update_competency_framework. Allows changes to visibility, status or notifications. |
| `competency.updatePlan` | `moodle.api.competency.updatePlan` | `write` | Updates a learning plan. Calls core_competency_update_plan. Use competency.updatePlanWithVisibility to change live settings. |
| `competency.updatePlanWithVisibility` | `moodle.api.competency.updatePlanWithVisibility` | `destructive` | Updates a learning plan. Calls core_competency_update_plan. Allows changes to visibility, status or notifications. |
| `competency.updateTemplate` | `moodle.api.competency.updateTemplate` | `write` | Update a learning plan template. Calls core_competency_update_template. Use competency.updateTemplateWithVisibility to change live settings. |
| `competency.updateTemplateWithVisibility` | `moodle.api.competency.updateTemplateWithVisibility` | `destructive` | Update a learning plan template. Calls core_competency_update_template. Allows changes to visibility, status or notifications. |
| `competency.updateWithVisibility` | `moodle.api.competency.updateWithVisibility` | `destructive` | Update a competency. Calls core_competency_update_competency. Allows changes to visibility, status or notifications. |
| `competency.view` | `moodle.api.competency.view` | `read` | Log event competency viewed. Calls core_competency_competency_viewed. |
| `competency.viewFramework` | `moodle.api.competency.viewFramework` | `read` | Log event competency framework viewed. Calls core_competency_competency_framework_viewed. |
| `competency.viewTemplate` | `moodle.api.competency.viewTemplate` | `read` | Log event template viewed. Calls core_competency_template_viewed. |
| `competency.viewUserCompetency` | `moodle.api.competency.viewUserCompetency` | `read` | Log the user competency viewed event. Calls core_competency_user_competency_viewed. |
| `competency.viewUserCompetencyInCourse` | `moodle.api.competency.viewUserCompetencyInCourse` | `read` | Log the user competency viewed in course event. Calls core_competency_user_competency_viewed_in_course. |
| `competency.viewUserCompetencyInPlan` | `moodle.api.competency.viewUserCompetencyInPlan` | `read` | Log the user competency viewed in plan event. Calls core_competency_user_competency_viewed_in_plan. |
| `competency.viewUserPlan` | `moodle.api.competency.viewUserPlan` | `read` | Log the user competency plan viewed event. Calls core_competency_user_competency_plan_viewed. |
| `completion.activities` | `moodle.api.completion.activities` | `read` | Read activity completion for a learner. Calls core_completion_get_activities_completion_status. |
| `completion.course` | `moodle.api.completion.course` | `read` | Check course completion for a learner. Calls core_completion_get_course_completion_status. |
| `course.addContentItemToUserFavourites` | `moodle.api.course.addContentItemToUserFavourites` | `write` | Adds a content item (activity, resource or their subtypes) to the favourites for the user. Calls core_course_add_content_item_to_user_favourites. |
| `course.checkUpdates` | `moodle.api.course.checkUpdates` | `read` | Check if there is updates affecting the user for the given course and contexts. Calls core_course_check_updates. |
| `course.createCategories` | `moodle.api.course.createCategories` | `write` | Create course categories. Calls core_course_create_categories. Use course.createCategoriesWithVisibility to change live settings. |
| `course.createCategoriesWithVisibility` | `moodle.api.course.createCategoriesWithVisibility` | `destructive` | Create course categories. Calls core_course_create_categories. Allows changes to visibility, status or notifications. |
| `course.createCourses` | `moodle.api.course.createCourses` | `write` | Create new courses. Calls core_course_create_courses. Use course.createCoursesWithVisibility to change live settings. |
| `course.createCoursesWithVisibility` | `moodle.api.course.createCoursesWithVisibility` | `destructive` | Create new courses. Calls core_course_create_courses. Allows changes to visibility, status or notifications. |
| `course.deleteCategories` | `moodle.api.course.deleteCategories` | `destructive` | Delete course categories. Calls core_course_delete_categories. |
| `course.deleteCourses` | `moodle.api.course.deleteCourses` | `destructive` | Deletes all specified courses. Calls core_course_delete_courses. |
| `course.deleteModules` | `moodle.api.course.deleteModules` | `destructive` | Deletes all specified module instances. Calls core_course_delete_modules. |
| `course.duplicateCourse` | `moodle.api.course.duplicateCourse` | `write` | Duplicate an existing course (creating a new one). Calls core_course_duplicate_course. |
| `course.editModule` | `moodle.api.course.editModule` | `destructive` | Performs an action on course module (change visibility, duplicate, delete, etc.). Calls core_course_edit_module. |
| `course.editSection` | `moodle.api.course.editSection` | `destructive` | Performs an action on course section (change visibility, set marker, delete). Calls core_course_edit_section. |
| `course.getCourseContentItems` | `moodle.api.course.getCourseContentItems` | `read` | Fetch all the content items (activities, resources and their subtypes) for the activity picker. Calls core_course_get_course_content_items. |
| `course.getEnrolledCoursesByTimelineClassification` | `moodle.api.course.getEnrolledCoursesByTimelineClassification` | `read` | List of enrolled courses for the given timeline classification (past, inprogress, or future). Calls core_course_get_enrolled_courses_by_timeline_classification. |
| `course.getEnrolledUsersByCmid` | `moodle.api.course.getEnrolledUsersByCmid` | `read` | List users by course module id, filter by group and active enrolment status. Calls core_course_get_enrolled_users_by_cmid. |
| `course.getModule` | `moodle.api.course.getModule` | `read` | Returns html with one activity module on course page. Calls core_course_get_module. |
| `course.getRecentCourses` | `moodle.api.course.getRecentCourses` | `read` | List of courses a user has accessed most recently. Calls core_course_get_recent_courses. |
| `course.getUserNavigationOptions` | `moodle.api.course.getUserNavigationOptions` | `read` | Return a list of navigation options in a set of courses that are avaialable or not for the current user. Calls core_course_get_user_navigation_options. |
| `course.importCourse` | `moodle.api.course.importCourse` | `destructive` | Import course data from a course into another course. Does not include any user data. Calls core_course_import_course. |
| `course.removeContentItemFromUserFavourites` | `moodle.api.course.removeContentItemFromUserFavourites` | `write` | Removes a content item (activity, resource or their subtypes) from the favourites for the user. Calls core_course_remove_content_item_from_user_favourites. |
| `course.setFavouriteCourses` | `moodle.api.course.setFavouriteCourses` | `write` | Add a list of courses to the list of favourite courses. Calls core_course_set_favourite_courses. |
| `course.toggleActivityRecommendation` | `moodle.api.course.toggleActivityRecommendation` | `write` | Adds or removes an activity as a recommendation in the activity chooser. Calls core_course_toggle_activity_recommendation. |
| `course.updateCategories` | `moodle.api.course.updateCategories` | `write` | Update categories. Calls core_course_update_categories. Use course.updateCategoriesWithVisibility to change live settings. |
| `course.updateCategoriesWithVisibility` | `moodle.api.course.updateCategoriesWithVisibility` | `destructive` | Update categories. Calls core_course_update_categories. Allows changes to visibility, status or notifications. |
| `course.updateCourses` | `moodle.api.course.updateCourses` | `write` | Update courses. Calls core_course_update_courses. Use course.updateCoursesWithVisibility to change live settings. |
| `course.updateCoursesWithVisibility` | `moodle.api.course.updateCoursesWithVisibility` | `destructive` | Update courses. Calls core_course_update_courses. Allows changes to visibility, status or notifications. |
| `course.viewCourse` | `moodle.api.course.viewCourse` | `read` | Log that the course was viewed. Calls core_course_view_course. |
| `courses.categories` | `moodle.api.courses.categories` | `read` | List course categories. Calls core_course_get_categories. |
| `courses.contents` | `moodle.api.courses.contents` | `read` | Read sections and activities. Calls core_course_get_contents. |
| `courses.find` | `moodle.api.courses.find` | `read` | Find courses by ID, short name or category. Calls core_course_get_courses_by_field. |
| `courses.list` | `moodle.api.courses.list` | `read` | List visible courses or filter by numeric IDs. Calls core_course_get_courses. |
| `courses.module` | `moodle.api.courses.module` | `read` | Inspect one course module. Calls core_course_get_course_module. |
| `courses.search` | `moodle.api.courses.search` | `read` | Search courses by keyword or tag. Calls core_course_search_courses. |
| `enrol.getEnrolledUsersWithCapability` | `moodle.api.enrol.getEnrolledUsersWithCapability` | `read` | For each course and capability specified, return a list of the users that are enrolled in the course                                   and have that capability. Calls core_enrol_get_enrolled_users_with_capability. |
| `enrol.getPotentialUsers` | `moodle.api.enrol.getPotentialUsers` | `read` | Get the list of potential users to enrol. Calls core_enrol_get_potential_users. |
| `enrol.searchUsers` | `moodle.api.enrol.searchUsers` | `read` | Search within the list of course participants. Calls core_enrol_search_users. |
| `enrol.submitUserEnrolmentForm` | `moodle.api.enrol.submitUserEnrolmentForm` | `destructive` | Submit form data for enrolment form. Calls core_enrol_submit_user_enrolment_form. |
| `enrol.unenrolUserEnrolment` | `moodle.api.enrol.unenrolUserEnrolment` | `destructive` | External function that unenrols a given user enrolment. Calls core_enrol_unenrol_user_enrolment. |
| `enrollments.courses` | `moodle.api.enrollments.courses` | `read` | List courses a user is enrolled in. Calls core_enrol_get_users_courses. |
| `enrollments.methods` | `moodle.api.enrollments.methods` | `read` | List enrollment methods. Calls core_enrol_get_course_enrolment_methods. |
| `enrollments.users` | `moodle.api.enrollments.users` | `read` | List enrolled users with limitfrom and limitnumber options. Calls core_enrol_get_enrolled_users. |
| `files.download` | `moodle.api.files.download` | `read` | Fetch a course resource with the current web service token. Requires file download permission. |
| `files.getFiles` | `moodle.api.files.getFiles` | `read` | browse moodle files. Calls core_files_get_files. |
| `files.upload` | `moodle.api.files.upload` | `write` | upload a file to moodle. Calls core_files_upload. |
| `group.assignGrouping` | `moodle.api.group.assignGrouping` | `destructive` | Assing groups from groupings. Calls core_group_assign_grouping. |
| `group.createGroupings` | `moodle.api.group.createGroupings` | `write` | Creates new groupings. Calls core_group_create_groupings. |
| `group.deleteGroupings` | `moodle.api.group.deleteGroupings` | `destructive` | Deletes all specified groupings. Calls core_group_delete_groupings. |
| `group.getActivityAllowedGroups` | `moodle.api.group.getActivityAllowedGroups` | `read` | Gets a list of groups that the user is allowed to access within the specified activity. Calls core_group_get_activity_allowed_groups. |
| `group.getActivityGroupmode` | `moodle.api.group.getActivityGroupmode` | `read` | Returns effective groupmode used in a given activity. Calls core_group_get_activity_groupmode. |
| `group.getCourseGroupings` | `moodle.api.group.getCourseGroupings` | `read` | Returns all groupings in specified course. Calls core_group_get_course_groupings. |
| `group.getCourseUserGroups` | `moodle.api.group.getCourseUserGroups` | `read` | Returns all groups in specified course for the specified user. Calls core_group_get_course_user_groups. |
| `group.getGroupings` | `moodle.api.group.getGroupings` | `read` | Returns groupings details. Calls core_group_get_groupings. |
| `group.unassignGrouping` | `moodle.api.group.unassignGrouping` | `destructive` | Unassing groups from groupings. Calls core_group_unassign_grouping. |
| `group.updateGroupings` | `moodle.api.group.updateGroupings` | `write` | Updates existing groupings. Calls core_group_update_groupings. |
| `groups.addMembers` | `moodle.api.groups.addMembers` | `destructive` | Add group memberships. Calls core_group_add_group_members. |
| `groups.create` | `moodle.api.groups.create` | `write` | Create groups in a course. Calls core_group_create_groups. |
| `groups.deleteMembers` | `moodle.api.groups.deleteMembers` | `destructive` | Delete group memberships. Calls core_group_delete_group_members. |
| `groups.get` | `moodle.api.groups.get` | `read` | Read groups by ID. Calls core_group_get_groups. |
| `groups.list` | `moodle.api.groups.list` | `read` | List groups in a course. Calls core_group_get_course_groups. |
| `groups.members` | `moodle.api.groups.members` | `read` | List members of each group. Calls core_group_get_group_members. |
| `groups.remove` | `moodle.api.groups.remove` | `destructive` | Delete the selected groups. Calls core_group_delete_groups. |
| `message.configureProcessor` | `moodle.api.message.configureProcessor` | `destructive` | Process the message processor config form. Calls core_message_message_processor_config_form. |
| `message.createContactRequest` | `moodle.api.message.createContactRequest` | `destructive` | Creates a contact request. Calls core_message_create_contact_request. |
| `message.dataForMessageareaSearchMessages` | `moodle.api.message.dataForMessageareaSearchMessages` | `read` | Retrieve the template data for searching for messages. Calls core_message_data_for_messagearea_search_messages. |
| `message.deleteContacts` | `moodle.api.message.deleteContacts` | `destructive` | Remove contacts from the contact list. Calls core_message_delete_contacts. |
| `message.deleteMessage` | `moodle.api.message.deleteMessage` | `destructive` | Deletes a message. Calls core_message_delete_message. |
| `message.getBlockedUsers` | `moodle.api.message.getBlockedUsers` | `read` | Retrieve a list of users blocked. Calls core_message_get_blocked_users. |
| `message.getContactRequests` | `moodle.api.message.getContactRequests` | `read` | Returns contact requests for a user. Calls core_message_get_contact_requests. |
| `message.getConversation` | `moodle.api.message.getConversation` | `read` | Retrieve a conversation for a user. Calls core_message_get_conversation. |
| `message.getConversationBetweenUsers` | `moodle.api.message.getConversationBetweenUsers` | `read` | Retrieve a conversation for a user between another user. Calls core_message_get_conversation_between_users. |
| `message.getConversationCounts` | `moodle.api.message.getConversationCounts` | `read` | Retrieve a list of conversation counts, indexed by type. Calls core_message_get_conversation_counts. |
| `message.getConversationMembers` | `moodle.api.message.getConversationMembers` | `read` | Retrieve a list of members in a conversation. Calls core_message_get_conversation_members. |
| `message.getConversationMessages` | `moodle.api.message.getConversationMessages` | `read` | Retrieve the conversation messages and relevant member information. Calls core_message_get_conversation_messages. |
| `message.getConversations` | `moodle.api.message.getConversations` | `read` | Retrieve a list of conversations for a user. Calls core_message_get_conversations. |
| `message.getMemberInfo` | `moodle.api.message.getMemberInfo` | `read` | Retrieve a user message profiles. Calls core_message_get_member_info. |
| `message.getMessages` | `moodle.api.message.getMessages` | `read` | Retrieve a list of messages sent and received by a user (conversations, notifications or both). Calls core_message_get_messages. |
| `message.getReceivedContactRequestsCount` | `moodle.api.message.getReceivedContactRequestsCount` | `read` | Gets the number of received contact requests. Calls core_message_get_received_contact_requests_count. |
| `message.getSelfConversation` | `moodle.api.message.getSelfConversation` | `read` | Retrieve a self-conversation for a user. Calls core_message_get_self_conversation. |
| `message.getUnreadConversationCounts` | `moodle.api.message.getUnreadConversationCounts` | `read` | Retrieve a list of unread conversation counts, indexed by type. Calls core_message_get_unread_conversation_counts. |
| `message.getUnreadConversationsCount` | `moodle.api.message.getUnreadConversationsCount` | `read` | Retrieve the count of unread conversations for a given user. Calls core_message_get_unread_conversations_count. |
| `message.getUserContacts` | `moodle.api.message.getUserContacts` | `read` | Retrieve the contact list. Calls core_message_get_user_contacts. |
| `message.getUserMessagePreferences` | `moodle.api.message.getUserMessagePreferences` | `read` | Get the message preferences for a given user. Calls core_message_get_user_message_preferences. |
| `message.getUserNotificationPreferences` | `moodle.api.message.getUserNotificationPreferences` | `read` | Get the notification preferences for a given user. Calls core_message_get_user_notification_preferences. |
| `message.markAllConversationMessagesAsRead` | `moodle.api.message.markAllConversationMessagesAsRead` | `write` | Mark all conversation messages as read for a given user. Calls core_message_mark_all_conversation_messages_as_read. |
| `message.markAllNotificationsAsRead` | `moodle.api.message.markAllNotificationsAsRead` | `write` | Mark all notifications as read for a given user. Calls core_message_mark_all_notifications_as_read. |
| `message.markMessageRead` | `moodle.api.message.markMessageRead` | `write` | Mark a single message as read, trigger message_viewed event. Calls core_message_mark_message_read. |
| `message.markNotificationRead` | `moodle.api.message.markNotificationRead` | `write` | Mark a single notification as read, trigger notification_viewed event. Calls core_message_mark_notification_read. |
| `message.searchContacts` | `moodle.api.message.searchContacts` | `read` | Search for contacts. Calls core_message_search_contacts. |
| `message.searchUsers` | `moodle.api.message.searchUsers` | `read` | Retrieve the data for searching for people. Calls core_message_message_search_users. |
| `message.sendInstantMessages` | `moodle.api.message.sendInstantMessages` | `destructive` | Send instant messages. Calls core_message_send_instant_messages. |
| `message.sendMessagesToConversation` | `moodle.api.message.sendMessagesToConversation` | `destructive` | Send messages to an existing conversation between users. Calls core_message_send_messages_to_conversation. |
| `notes.createNotes` | `moodle.api.notes.createNotes` | `write` | Create notes. Calls core_notes_create_notes. |
| `notes.getCourseNotes` | `moodle.api.notes.getCourseNotes` | `read` | Returns all notes in specified course (or site), for the specified user. Calls core_notes_get_course_notes. |
| `notes.getNotes` | `moodle.api.notes.getNotes` | `read` | Get notes. Calls core_notes_get_notes. |
| `notes.viewNotes` | `moodle.api.notes.viewNotes` | `read` | Simulates the web interface view of notes/index.php: trigger events. Calls core_notes_view_notes. |
| `notifications.list` | `moodle.api.notifications.list` | `read` | Return a list of notifications for the current session. Calls core_fetch_notifications. |
| `role.assignRoles` | `moodle.api.role.assignRoles` | `destructive` | Manual role assignments. Calls core_role_assign_roles. |
| `role.unassignRoles` | `moodle.api.role.unassignRoles` | `destructive` | Manual role unassignments. Calls core_role_unassign_roles. |
| `site.getComponentStrings` | `moodle.api.site.getComponentStrings` | `read` | Return all raw strings (with {$a->xxx}), for a specific component. Calls core_get_component_strings. |
| `site.getFragment` | `moodle.api.site.getFragment` | `read` | Return a fragment for inclusion, such as a JavaScript page. Calls core_get_fragment. |
| `site.getString` | `moodle.api.site.getString` | `read` | Return a translated string - similar to core get_string(), call. Calls core_get_string. |
| `site.getStrings` | `moodle.api.site.getStrings` | `read` | Return some translated strings - like several core get_string(), calls. Calls core_get_strings. |
| `site.getUserDates` | `moodle.api.site.getUserDates` | `read` | Return formatted timestamps. Calls core_get_user_dates. |
| `site.info` | `moodle.api.site.info` | `read` | Read the site name and enabled service functions. Calls core_webservice_get_site_info. |
| `site.updateInplaceEditable` | `moodle.api.site.updateInplaceEditable` | `write` | Generic service to update title. Calls core_update_inplace_editable. |
| `tag.getTagAreas` | `moodle.api.tag.getTagAreas` | `read` | Retrieves existing tag areas. Calls core_tag_get_tag_areas. |
| `tag.getTagCloud` | `moodle.api.tag.getTagCloud` | `read` | Retrieves a tag cloud for the given collection and/or query search. Calls core_tag_get_tag_cloud. |
| `tag.getTagCollections` | `moodle.api.tag.getTagCollections` | `read` | Retrieves existing tag collections. Calls core_tag_get_tag_collections. |
| `tag.getTagindex` | `moodle.api.tag.getTagindex` | `read` | Gets tag index page for one tag and one tag area. Calls core_tag_get_tagindex. |
| `tag.getTagindexPerArea` | `moodle.api.tag.getTagindexPerArea` | `read` | Gets tag index page per different areas. Calls core_tag_get_tagindex_per_area. |
| `tag.getTags` | `moodle.api.tag.getTags` | `read` | Gets tags by their ids. Calls core_tag_get_tags. |
| `tag.updateTags` | `moodle.api.tag.updateTags` | `write` | Updates tags. Calls core_tag_update_tags. |
| `user.addUserPrivateFiles` | `moodle.api.user.addUserPrivateFiles` | `write` | Copy files from a draft area to users private files area. Calls core_user_add_user_private_files. |
| `user.agreeSitePolicy` | `moodle.api.user.agreeSitePolicy` | `destructive` | Agree the site policy for the current user. Calls core_user_agree_site_policy. |
| `user.getCourseUserProfiles` | `moodle.api.user.getCourseUserProfiles` | `read` | Get course user profiles (each of the profils matching a course id and a user id),. Calls core_user_get_course_user_profiles. |
| `user.getPrivateFilesInfo` | `moodle.api.user.getPrivateFilesInfo` | `read` | Returns general information about files in the user private files area. Calls core_user_get_private_files_info. |
| `user.getUserPreferences` | `moodle.api.user.getUserPreferences` | `read` | Return user preferences. Calls core_user_get_user_preferences. |
| `user.removeUserDevice` | `moodle.api.user.removeUserDevice` | `destructive` | Remove a user device from the Moodle database. Calls core_user_remove_user_device. |
| `user.setUserPreferences` | `moodle.api.user.setUserPreferences` | `write` | Set user preferences. Calls core_user_set_user_preferences. |
| `user.updatePicture` | `moodle.api.user.updatePicture` | `destructive` | Update or delete the user picture in the site. Calls core_user_update_picture. |
| `user.updateUserPreferences` | `moodle.api.user.updateUserPreferences` | `write` | Update a user\\. Calls core_user_update_user_preferences. |
| `user.viewUserList` | `moodle.api.user.viewUserList` | `read` | Simulates the web-interface view of user/index.php (triggering events),. Calls core_user_view_user_list. |
| `user.viewUserProfile` | `moodle.api.user.viewUserProfile` | `read` | Simulates the web-interface view of user/view.php and user/profile.php (triggering events),. Calls core_user_view_user_profile. |
| `users.find` | `moodle.api.users.find` | `read` | Find user profiles by an exact field value. Calls core_user_get_users_by_field. |
| `users.search` | `moodle.api.users.search` | `read` | Find users by profile criteria. Calls core_user_get_users. |

## Auth

On Moodle 4.5 or later, enable web services and the REST protocol.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/moodle

## License

Apache-2.0
