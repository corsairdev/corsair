import type { Route } from '../transport';

// https://api.skilljar.com/docs/
export const routes = {
	'domains.list': {
		method: 'GET',
		path: '/domains',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the training domains with catalog title and who may enter. The name, such as learn.example.com, is what other actions take as domain_name.',
	},
	'domains.get': {
		method: 'GET',
		path: '/domains/{domain_name}',
		riskLevel: 'read',
		description:
			'Get one training domain with catalog title, messages and who may enter.',
	},
	'domains.listSignupFields': {
		method: 'GET',
		path: '/domains/{domain_name}/signup-fields',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the questions a domain asks people when they sign up, with their choices.',
	},
	'students.list': {
		method: 'GET',
		path: '/users',
		query: [
			'email',
			'first_name',
			'last_name',
			'is_inactive',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the students of all domains, with how many courses they registered for and completed. Look one up by email. Narrow it with the filters: an organization can have very many.',
	},
	'students.get': {
		method: 'GET',
		path: '/users/{user_id}',
		riskLevel: 'read',
		description:
			'Get one student with name, email and how many courses they registered for and completed.',
	},
	'students.update': {
		method: 'PATCH',
		path: '/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name or the email address of a student. They sign in with the email address. What you leave out stays.',
	},
	'students.anonymize': {
		method: 'POST',
		path: '/users/{user_id}/anonymize',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Erase who a student is. Name, email address, photo, the answers from signing up and the name on certificates are gone for good. Enrollments and results stay without a name. They can never sign in to this account again, only sign up as a new person.',
	},
	'students.listGroups': {
		method: 'GET',
		path: '/users/{user_id}/groups',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the groups a student is in, and since when.',
	},
	'students.listCourses': {
		method: 'GET',
		path: '/users/{user_id}/published-courses',
		riskLevel: 'read',
		description:
			'List the courses a student is enrolled in, on all domains, with progress, score and certificate.',
	},
	'students.getCourse': {
		method: 'GET',
		path: '/users/{user_id}/published-courses/{published_course_id}',
		riskLevel: 'read',
		description:
			'Get the progress of a student in one course, with score, certificate and enrollments.',
	},
	'students.updateCourseProgress': {
		method: 'PATCH',
		path: '/users/{user_id}/published-courses/{published_course_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the progress of a student in a course, such as marking it complete. Completing it can email the student, issue a certificate, end their access and start what the course does after completion, such as another enrollment. What you leave out stays. Emails that go out some days later count from the date you give, so a date in the past can send them at once.',
	},
	'students.listLessons': {
		method: 'GET',
		path: '/users/{user_id}/published-courses/{published_course_id}/lessons',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the progress of a student in each lesson of a course.',
	},
	'students.getLesson': {
		method: 'GET',
		path: '/users/{user_id}/published-courses/{published_course_id}/lessons/{lesson_id}',
		riskLevel: 'read',
		description: 'Get the progress of a student in one lesson.',
	},
	'students.updateLessonProgress': {
		method: 'PATCH',
		path: '/users/{user_id}/published-courses/{published_course_id}/lessons/{lesson_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the progress of a student in a lesson, such as marking it complete. The last required lesson completes the course, which can email the student and end their access. What you leave out stays. Emails that go out some days later count from the date you give, so a date in the past can send them at once.',
	},
	'students.listPathEnrollments': {
		method: 'GET',
		path: '/users/{user_id}/published-path-enrollments',
		riskLevel: 'read',
		description:
			'List the learning paths a student is enrolled in, with progress.',
	},
	'students.listPlanEnrollments': {
		method: 'GET',
		path: '/users/{user_id}/plan-enrollments',
		riskLevel: 'read',
		description: 'List the plans a student is enrolled in.',
	},
	'members.list': {
		method: 'GET',
		path: '/domains/{domain_name}/users',
		query: [
			'user__email',
			'user__first_name',
			'user__last_name',
			'active',
			'signup_field_id',
			'signup_field_label',
			'signup_field_value',
			'include_signup_field_data',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the students of one domain, with whether they are active and when their access ends.',
	},
	'members.add': {
		method: 'POST',
		path: '/domains/{domain_name}/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a person to a domain, which gives them access to it. Someone Skilljar already knows by the email address is added with the name they have. members.invite sends them an invitation.',
	},
	'members.get': {
		method: 'GET',
		path: '/domains/{domain_name}/users/{user_id}',
		riskLevel: 'read',
		description:
			'Get one member of a domain with access and the answers from signing up.',
	},
	'members.update': {
		method: 'PATCH',
		path: '/domains/{domain_name}/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch the access of a member on or off, or change when it ends. What you leave out stays.',
	},
	'members.addMany': {
		method: 'POST',
		path: '/domains/{domain_name}/users/bulk-create',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Add up to 1,000 people to a domain at once, which gives them access. Skilljar checks the whole list first and refuses it if one entry is wrong. It then adds them in the background, so look with members.list whether they are there.',
	},
	'members.listInvites': {
		method: 'GET',
		path: '/domains/{domain_name}/users/{user_id}/invites',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the invitations a member got, and whether they were used. The links are left out, because they sign the person in.',
	},
	'members.invite': {
		method: 'POST',
		path: '/domains/{domain_name}/users/{user_id}/invites',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Invite a member to a domain. Skilljar emails them unless send_email is false. The reply has the link to join. It is meant for that person only.',
	},
	'members.getInvite': {
		method: 'GET',
		path: '/domains/{domain_name}/users/{user_id}/invites/{domain_user_invite_id}',
		riskLevel: 'read',
		description:
			'Get one invitation: when it was sent and used. The link is left out, because it signs the person in.',
	},
	'members.revokeManagerAccess': {
		method: 'DELETE',
		path: '/domains/{domain_name}/users/{user_id}/manager-access',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take away the right of a person to manage students on a domain. They stay a student.',
	},
	'members.listSignupFields': {
		method: 'GET',
		path: '/domains/{domain_name}/users/{user_id}/signup-fields',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the answers a member gave when they signed up.',
	},
	'members.setSignupFields': {
		method: 'POST',
		path: '/domains/{domain_name}/users/{user_id}/signup-fields-bulk',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set answers to the signup questions for a member. An earlier answer is replaced, other answers stay. Groups can take in or drop people by these answers. The reply has only what changed.',
	},
	'courses.list': {
		method: 'GET',
		path: '/courses',
		query: ['label__name', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the courses of the organization. A course reaches students only once it is published on a domain, see publishedCourses.list.',
	},
	'courses.create': {
		method: 'POST',
		path: '/courses',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a course. Students see it only after publishedCourses.publish.',
	},
	'courses.get': {
		method: 'GET',
		path: '/courses/{course_id}',
		riskLevel: 'read',
		description: 'Get one course with descriptions, labels, length and rating.',
	},
	'courses.update': {
		method: 'PATCH',
		path: '/courses/{course_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a course. Students of a published course see it. What you leave out stays.',
	},
	'courses.delete': {
		method: 'DELETE',
		path: '/courses/{course_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a course and its drafts for good, with the record of who took it and how they did. publishedCourses.unpublish takes it off a domain and keeps both.',
	},
	'courses.listLabels': {
		method: 'GET',
		path: '/courses/{course_id}/labels',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the labels of a course.',
	},
	'courses.addLabel': {
		method: 'POST',
		path: '/courses/{course_id}/labels',
		body: 'json',
		riskLevel: 'write',
		description: 'Put a label on a course. Students do not see labels.',
	},
	'courses.removeLabel': {
		method: 'DELETE',
		path: '/courses/{course_id}/labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a label off a course. The label itself stays.',
	},
	'lessons.list': {
		method: 'GET',
		path: '/lessons',
		query: ['course_id', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List lessons with their type and content. Give course_id for the lessons of one course.',
	},
	'lessons.create': {
		method: 'POST',
		path: '/lessons',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a lesson to a course. Students of a published course can see it at once.',
	},
	'lessons.get': {
		method: 'GET',
		path: '/lessons/{lesson_id}',
		riskLevel: 'read',
		description: 'Get one lesson with its type and content.',
	},
	'lessons.update': {
		method: 'PATCH',
		path: '/lessons/{lesson_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a lesson. Students of a published course see it at once. What you leave out stays.',
	},
	'lessons.delete': {
		method: 'DELETE',
		path: '/lessons/{lesson_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a lesson with its content for good. Skilljar does not say what happens to what students did in it.',
	},
	'lessons.listContentItems': {
		method: 'GET',
		path: '/lessons/{lesson_id}/content-items',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the parts of a lesson of the type MODULAR.',
	},
	'lessons.addContentItem': {
		method: 'POST',
		path: '/lessons/{lesson_id}/content-items',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a part to a lesson of the type MODULAR. Students of a published course can see it at once.',
	},
	'lessons.getContentItem': {
		method: 'GET',
		path: '/lessons/{lesson_id}/content-items/{lesson_content_item_id}',
		riskLevel: 'read',
		description: 'Get one part of a lesson.',
	},
	'lessons.updateContentItem': {
		method: 'PATCH',
		path: '/lessons/{lesson_id}/content-items/{lesson_content_item_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a part of a lesson. Students of a published course see it at once. What you leave out stays.',
	},
	'assets.list': {
		method: 'GET',
		path: '/assets',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the files and videos for lessons.',
	},
	'assets.create': {
		method: 'POST',
		path: '/assets',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a file or video from a public link. Skilljar copies it. Type and download address come once it is done, see assets.get.',
	},
	'assets.get': {
		method: 'GET',
		path: '/assets/{asset_id}',
		riskLevel: 'read',
		description: 'Get one file or video with its download address.',
	},
	'assets.delete': {
		method: 'DELETE',
		path: '/assets/{asset_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a file or video for good. Skilljar refuses while a lesson uses it.',
	},
	'webPackages.list': {
		method: 'GET',
		path: '/web-packages',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the web packages, such as SCORM courses, with their state.',
	},
	'webPackages.create': {
		method: 'POST',
		path: '/web-packages',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a web package, such as a SCORM course, from a public link to a zip file. Skilljar copies it. See webPackages.get for its state.',
	},
	'webPackages.get': {
		method: 'GET',
		path: '/web-packages/{web_package_id}',
		riskLevel: 'read',
		description: 'Get one web package with its state and download address.',
	},
	'webPackages.delete': {
		method: 'DELETE',
		path: '/web-packages/{web_package_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a web package for good. Skilljar refuses while a lesson uses it.',
	},
	'quizzes.list': {
		method: 'GET',
		path: '/quizzes',
		query: ['name', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the quizzes with their settings.',
	},
	'quizzes.create': {
		method: 'POST',
		path: '/quizzes',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a quiz without questions. Add them with questions.create, and use it in a lesson of the type QUIZ.',
	},
	'quizzes.get': {
		method: 'GET',
		path: '/quizzes/{quiz_id}',
		riskLevel: 'read',
		description: 'Get the settings of one quiz.',
	},
	'quizzes.update': {
		method: 'PATCH',
		path: '/quizzes/{quiz_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the settings of a quiz. They count for students at once. What you leave out stays. Students who are taking the quiz may have to start again.',
	},
	'quizzes.delete': {
		method: 'DELETE',
		path: '/quizzes/{quiz_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a quiz and everything that belongs to it for good, such as its questions and what students answered.',
	},
	'quizzes.listQuestions': {
		method: 'GET',
		path: '/quizzes/{quiz_id}/questions',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the questions of a quiz with answers and which are right.',
	},
	'quizzes.listQuestionBanks': {
		method: 'GET',
		path: '/quizzes/{quiz_id}/question-banks',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the question banks a quiz takes questions from.',
	},
	'questionBanks.list': {
		method: 'GET',
		path: '/question-banks',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the question banks, which are sets of questions that several quizzes can use.',
	},
	'questionBanks.create': {
		method: 'POST',
		path: '/question-banks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make an empty question bank. Add questions with questions.create.',
	},
	'questionBanks.get': {
		method: 'GET',
		path: '/question-banks/{question_bank_id}',
		riskLevel: 'read',
		description:
			'Get one question bank with how many questions it has and how many quizzes use it.',
	},
	'questionBanks.update': {
		method: 'PATCH',
		path: '/question-banks/{question_bank_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Rename a question bank.',
	},
	'questionBanks.delete': {
		method: 'DELETE',
		path: '/question-banks/{question_bank_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a question bank for good, with all its questions and with what students answered. Quizzes that use it lose them.',
	},
	'questionBanks.listQuestions': {
		method: 'GET',
		path: '/question-banks/{question_bank_id}/questions',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the questions of a question bank with answers and which are right.',
	},
	'questions.get': {
		method: 'GET',
		path: '/quiz-questions/{question_id}',
		riskLevel: 'read',
		description: 'Get one question with answers and which are right.',
	},
	'questions.update': {
		method: 'PATCH',
		path: '/quiz-questions/{question_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the text or the feedback of a question. Students see it at once. The answers cannot be changed here. What you leave out stays. Students who are taking the quiz may have to start again.',
	},
	'questions.delete': {
		method: 'DELETE',
		path: '/quiz-questions/{question_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a question for good, with its answers and with what students answered. Students who are taking the quiz may have to start again.',
	},
	'questions.create': {
		method: 'POST',
		path: '/quiz-questions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a question to a quiz or to a question bank. If a published course uses it, students can get the question at once. Students who are taking the quiz may have to start again.',
	},
	'publishedCourses.list': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses',
		query: ['course__id', 'search', 'include_searchable_content', 'page'],
		riskLevel: 'read',
		description:
			'List the courses students can take on a domain, with address, dates and price.',
	},
	'publishedCourses.publish': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Publish a course on a domain. Students can find and take it at once, unless hidden is true. A course can be published once on a domain.',
	},
	'publishedCourses.get': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}',
		riskLevel: 'read',
		description:
			'Get one published course with address, dates, price and who can see it.',
	},
	'publishedCourses.update': {
		method: 'PATCH',
		path: '/domains/{domain_name}/published-courses/{published_course_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change address, dates and visibility of a published course. Links to an old address stop working. What you leave out stays.',
	},
	'publishedCourses.unpublish': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-courses/{published_course_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take a course off a domain. Students can no longer open it there, and Skilljar cannot undo this. The course itself stays.',
	},
	'publishedCourses.listTags': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/tags',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the tags of a published course.',
	},
	'publishedCourses.addTag': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put a tag on a published course. Students can find it by the tag.',
	},
	'publishedCourses.removeTag': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/tags/{tag_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a tag off a published course. The tag itself stays.',
	},
	'publishedCourses.listPrerequisites': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/published-course-prerequisites',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the courses a student has to complete before this one.',
	},
	'publishedCourses.addPrerequisite': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/published-course-prerequisites',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Ask for another course before this one. Students who have not completed it can no longer enroll.',
	},
	'publishedCourses.removePrerequisite': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/published-course-prerequisites/{prerequisite_published_course_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'No longer ask for another course before this one.',
	},
	'publishedCourses.listGroupPrerequisites': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/student-group-prerequisites',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the groups a student has to be in to take this course.',
	},
	'publishedCourses.addGroupPrerequisite': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/student-group-prerequisites',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Let only students of a group take this course.',
	},
	'publishedCourses.removeGroupPrerequisite': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/student-group-prerequisites/{student_group_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'No longer ask for a group to take this course.',
	},
	'publishedCourses.listGroupVisibility': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/visibility-overrides',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the groups for which a published course is shown or hidden.',
	},
	'publishedCourses.setGroupVisibility': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/visibility-overrides',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Show a published course to a group, or hide it from the group, whatever its general setting is.',
	},
	'publishedCourses.removeGroupVisibility': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/visibility-overrides/{student_group_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Drop the own setting of a group, so that the general setting of the published course counts for it again.',
	},
	'publishedCourses.getReenrollmentRule': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/reenrollment_rule',
		riskLevel: 'read',
		description:
			'Get the rule by which Skilljar enrolls the students of a course again after some time.',
	},
	'enrollments.list': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/enrollments',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the students enrolled in a course, with dates, whether the enrollment is active and what they paid.',
	},
	'enrollments.create': {
		method: 'POST',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/enrollments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Enroll a student in a course, without a payment. They have to be a member of the domain, see members.add. Skilljar can email them, as the course is set up. Emails that go out some days later count from the date you give, so a date in the past can send them at once. A repeat with the same enrolled_at makes no second enrollment, and with another one it can.',
	},
	'enrollments.get': {
		method: 'GET',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/enrollments/{enrollment_id}',
		riskLevel: 'read',
		description: 'Get one enrollment in a course.',
	},
	'enrollments.update': {
		method: 'PATCH',
		path: '/domains/{domain_name}/published-courses/{published_course_id}/enrollments/{enrollment_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch an enrollment in a course on or off, or change when it ends. active false takes the student out of it. What you leave out stays.',
	},
	'paths.list': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths',
		query: ['search', 'label__name', 'include_searchable_content', 'page'],
		riskLevel: 'read',
		description:
			'List the learning paths of a domain. A path is a set of courses to take in order.',
	},
	'paths.create': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a learning path and publish it on a domain. Students can find it at once, unless hidden is true. Add courses with paths.addItem.',
	},
	'paths.get': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}',
		riskLevel: 'read',
		description:
			'Get one learning path with texts, address, price and who can see it.',
	},
	'paths.update': {
		method: 'PATCH',
		path: '/domains/{domain_name}/published-paths/{published_path_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change address and visibility of a learning path. Links to an old address stop working. For its texts use paths.updateContent. What you leave out stays.',
	},
	'paths.delete': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-paths/{published_path_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a learning path from a domain. Its courses stay. Skilljar does not say what happens to who is enrolled in the path.',
	},
	'paths.updateContent': {
		method: 'PATCH',
		path: '/paths/{path_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change title and texts of a learning path. Students see it at once. It takes path.id of paths.get, not the ID of the published path. What you leave out stays.',
	},
	'paths.listItems': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/path-items',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the courses of a learning path in their order.',
	},
	'paths.addItem': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/path-items',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a published course to a learning path. Students of the path see it at once.',
	},
	'paths.updateItem': {
		method: 'PATCH',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/path-items/{path_item_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Move a course to another place in a learning path.',
	},
	'paths.removeItem': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/path-items/{path_item_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a course out of a learning path. The course stays on the domain.',
	},
	'paths.listLabels': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/labels',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the labels of a learning path.',
	},
	'paths.addLabel': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/labels',
		body: 'json',
		riskLevel: 'write',
		description: 'Put a label on a learning path. Students do not see labels.',
	},
	'paths.removeLabel': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a label off a learning path. The label itself stays.',
	},
	'paths.listTags': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/tags',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the tags of a learning path.',
	},
	'paths.addTag': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put a tag on a learning path. Students can find it by the tag.',
	},
	'paths.removeTag': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/tags/{tag_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a tag off a learning path. The tag itself stays.',
	},
	'paths.listGroupVisibility': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/visibility-overrides',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the groups for which a learning path is shown or hidden.',
	},
	'paths.setGroupVisibility': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/visibility-overrides',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Show a learning path to a group, or hide it from the group, whatever its general setting is.',
	},
	'paths.removeGroupVisibility': {
		method: 'DELETE',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/visibility-overrides/{student_group_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Drop the own setting of a group, so that the general setting of the learning path counts for it again.',
	},
	'paths.listEnrollments': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/published-path-enrollments',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the students enrolled in a learning path, with dates, whether the enrollment is active and what they paid.',
	},
	'paths.enroll': {
		method: 'POST',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/published-path-enrollments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Enroll a student in a learning path, without a payment. They have to be a member of the domain, see members.add. Skilljar can email them, as the learning path is set up. Emails that go out some days later count from the date you give, so a date in the past can send them at once. A repeat with the same enrolled_at makes no second enrollment, and with another one it can.',
	},
	'paths.getEnrollment': {
		method: 'GET',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/published-path-enrollments/{published_path_enrollment_id}',
		riskLevel: 'read',
		description: 'Get one enrollment in a learning path.',
	},
	'paths.updateEnrollment': {
		method: 'PATCH',
		path: '/domains/{domain_name}/published-paths/{published_path_id}/published-path-enrollments/{published_path_enrollment_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch an enrollment in a learning path on or off, or change when it ends. active false takes the student out of it. What you leave out stays.',
	},
	'plans.list': {
		method: 'GET',
		path: '/domains/{domain_name}/plan',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the plans of a domain. A plan gives access to a set of courses, often for a price.',
	},
	'plans.get': {
		method: 'GET',
		path: '/domains/{domain_name}/plan/{plan_id}',
		riskLevel: 'read',
		description: 'Get one plan with address and price.',
	},
	'plans.listEnrollments': {
		method: 'GET',
		path: '/domains/{domain_name}/plan/{plan_id}/plan-enrollments',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the students enrolled in a plan, with dates, whether the enrollment is active and what they paid.',
	},
	'plans.enroll': {
		method: 'POST',
		path: '/domains/{domain_name}/plan/{plan_id}/plan-enrollments',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Enroll a student in a plan, without a payment. They have to be a member of the domain, see members.add. Skilljar can email them, as the plan is set up. Emails that go out some days later count from the date you give, so a date in the past can send them at once. A repeat with the same enrolled_at makes no second enrollment, and with another one it can.',
	},
	'plans.getEnrollment': {
		method: 'GET',
		path: '/domains/{domain_name}/plan/{plan_id}/plan-enrollments/{plan_enrollment_id}',
		riskLevel: 'read',
		description: 'Get one enrollment in a plan.',
	},
	'plans.updateEnrollment': {
		method: 'PATCH',
		path: '/domains/{domain_name}/plan/{plan_id}/plan-enrollments/{plan_enrollment_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch an enrollment in a plan on or off, or change when it ends. active false takes the student out of it. What you leave out stays.',
	},
	'courseFamilies.list': {
		method: 'GET',
		path: '/domains/{domain_name}/course-series',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the course families of a domain. A family is one entry in the catalog for several versions of a course.',
	},
	'courseFamilies.get': {
		method: 'GET',
		path: '/domains/{domain_name}/course-series/{course_series_id}',
		riskLevel: 'read',
		description: 'Get one course family with address and price.',
	},
	'courseFamilies.listCourses': {
		method: 'GET',
		path: '/domains/{domain_name}/course-series/{course_series_id}/published-courses',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the published courses of a course family.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: ['name', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the groups of students, with size, discount and the rules that add people by themselves.',
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make an empty group. Add students with groups.addUser. Groups can see hidden courses and get discounts.',
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{group_id}',
		riskLevel: 'read',
		description:
			'Get one group with size, discount and the rules that add people by themselves.',
	},
	'groups.update': {
		method: 'PATCH',
		path: '/groups/{group_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change name, discount or category of a group. A discount counts at once for everyone in it. What you leave out stays.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{group_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group for good. The students stay, but lose what the group let them see.',
	},
	'groups.listUsers': {
		method: 'GET',
		path: '/groups/{group_id}/users',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the students in a group.',
	},
	'groups.addUser': {
		method: 'POST',
		path: '/groups/{group_id}/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put a student in a group. That can open courses to them, enroll them, which can email them, and give a discount, as the group is set up.',
	},
	'groups.removeUser': {
		method: 'DELETE',
		path: '/groups/{group_id}/users/{user_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a student out of a group. They can lose access to courses.',
	},
	'groups.listEmailDomains': {
		method: 'GET',
		path: '/groups/{group_id}/email-domain-rules',
		riskLevel: 'read',
		description:
			'List the email domains whose people join a group by themselves.',
	},
	'groups.updateEmailDomains': {
		method: 'PATCH',
		path: '/groups/{group_id}/email-domain-rules',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose which email domains join a group by themselves. From then on, everyone who registers with such an address gets what the group gives. Public mail services such as gmail.com cannot be added.',
	},
	'groupCategories.list': {
		method: 'GET',
		path: '/group-categories',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the categories groups can be sorted into.',
	},
	'labels.list': {
		method: 'GET',
		path: '/labels',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the labels. They order courses and paths for your own team.',
	},
	'labels.create': {
		method: 'POST',
		path: '/labels',
		body: 'json',
		riskLevel: 'write',
		description: 'Make a label.',
	},
	'labels.update': {
		method: 'PATCH',
		path: '/labels/{label_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Rename a label everywhere it is used.',
	},
	'labels.delete': {
		method: 'DELETE',
		path: '/labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a label for good and take it off everything.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the tags. Students can filter the catalog by them.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Make a tag.',
	},
	'tags.update': {
		method: 'PATCH',
		path: '/tags/{tag_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Rename a tag everywhere it is used.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tag_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a tag for good and take it off everything.',
	},
	'instructors.list': {
		method: 'GET',
		path: '/ilt-instructors',
		query: ['email', 'provider', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List who can hold live training, and with which video services.',
	},
	'sessions.list': {
		method: 'GET',
		path: '/ilt-sessions',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the live training sessions with instructor, dates and seats.',
	},
	'sessions.create': {
		method: 'POST',
		path: '/ilt-sessions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Schedule live training for a lesson of the type VILT. Students of a published course can register at once. With a video service it also makes the meeting there. Skilljar emails the instructor, unless that is switched off in the dashboard.',
	},
	'sessions.get': {
		method: 'GET',
		path: '/ilt-sessions/{ilt_session_id}',
		riskLevel: 'read',
		description:
			'Get one live training session with instructor, dates and seats.',
	},
	'sessions.listEvents': {
		method: 'GET',
		path: '/vilt-session-events',
		query: [
			'starts_at__gte',
			'ends_at__lte',
			'session__lesson__course__id',
			'session__lesson__id',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the dates of live training with course, lesson and how many registered.',
	},
	'sessions.getEvent': {
		method: 'GET',
		path: '/vilt-session-events/{vilt_session_event_id}',
		riskLevel: 'read',
		description:
			'Get one date of live training with course, lesson and how many registered.',
	},
	'registrations.list': {
		method: 'GET',
		path: '/vilt-session-registrations',
		query: ['session__id', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List who registered for live training, and whether they came.',
	},
	'registrations.create': {
		method: 'POST',
		path: '/vilt-session-registrations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Register a student for live training. They have to be enrolled in the course. Skilljar can email them the invitation.',
	},
	'registrations.get': {
		method: 'GET',
		path: '/vilt-session-registrations/{vilt_session_registration_id}',
		riskLevel: 'read',
		description:
			'Get one registration for live training with student and lesson.',
	},
	'registrations.update': {
		method: 'PATCH',
		path: '/vilt-session-registrations/{vilt_session_registration_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Save whether a student came to live training. That can complete the lesson.',
	},
	'registrations.delete': {
		method: 'DELETE',
		path: '/vilt-session-registrations/{vilt_session_registration_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take back a registration for live training. The student also counts as not attended, and Skilljar cannot undo this. The instructor can get an email about it.',
	},
	'licensePackages.list': {
		method: 'GET',
		path: '/license-packages',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the license packages, which are sets of seats sold to a customer, with how many are left. Only for organizations with license packages.',
	},
	'licensePackages.get': {
		method: 'GET',
		path: '/license-packages/{license_package_id}',
		riskLevel: 'read',
		description:
			'Get one license package with its dates, offers and how many seats are left.',
	},
	'licensePackages.listStudents': {
		method: 'GET',
		path: '/license-packages/{license_package_id}/students',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the students with a seat in a license package.',
	},
	'licensePackages.addStudent': {
		method: 'POST',
		path: '/license-packages/{license_package_id}/students',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give a student a seat in a license package. It uses up a seat and enrolls them in what the package holds without a payment, which can email them. An email address Skilljar does not know can invite that person to the domain.',
	},
	'licensePackages.updateStudent': {
		method: 'PATCH',
		path: '/license-packages/{license_package_id}/students/{student_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch the seat of a student in a license package on or off. Off takes away what the package gave them.',
	},
	'offers.list': {
		method: 'GET',
		path: '/offers',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List what is for sale: courses, paths and plans with price and currency.',
	},
	'offers.get': {
		method: 'GET',
		path: '/offers/{offer_id}',
		riskLevel: 'read',
		description: 'Get one offer with price and currency.',
	},
	'offers.update': {
		method: 'PATCH',
		path: '/offers/{offer_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the price of a course. Students pay the new price at once. It works only for the own offer of a published course. What you leave out stays.',
	},
	'promoCodePools.list': {
		method: 'GET',
		path: '/promo-code-pools',
		query: ['name', 'offer_id', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the pools of promo codes. A pool says what its codes take off, and when.',
	},
	'promoCodePools.create': {
		method: 'POST',
		path: '/promo-code-pools',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a pool for promo codes. Nothing gets cheaper until it has codes, see promoCodes.create, and offers, see promoCodePools.addOffer.',
	},
	'promoCodePools.get': {
		method: 'GET',
		path: '/promo-code-pools/{promo_code_pool_id}',
		riskLevel: 'read',
		description: 'Get one pool of promo codes with its discount and dates.',
	},
	'promoCodePools.update': {
		method: 'PATCH',
		path: '/promo-code-pools/{promo_code_pool_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change name or dates of a pool of promo codes, or switch it off. It counts for all its codes at once. What you leave out stays.',
	},
	'promoCodePools.delete': {
		method: 'DELETE',
		path: '/promo-code-pools/{promo_code_pool_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a pool with all its promo codes for good. Purchases no longer show which of these codes they used.',
	},
	'promoCodePools.listOffers': {
		method: 'GET',
		path: '/promo-code-pools/{promo_code_pool_id}/offers',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the offers a pool of promo codes works for.',
	},
	'promoCodePools.addOffer': {
		method: 'POST',
		path: '/promo-code-pools/{promo_code_pool_id}/offers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let the promo codes of a pool work for an offer. They count for it at once.',
	},
	'promoCodePools.removeOffer': {
		method: 'DELETE',
		path: '/promo-code-pools/{promo_code_pool_id}/offers/{offer_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'No longer let the promo codes of a pool work for an offer. Both stay.',
	},
	'promoCodes.list': {
		method: 'GET',
		path: '/promo-codes',
		query: ['code', 'active', 'promo_code_pool_id', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the promo codes with how often each was used and may be used.',
	},
	'promoCodes.create': {
		method: 'POST',
		path: '/promo-codes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a promo code in a pool. Anyone who has it can use it at once, within the dates of the pool.',
	},
	'promoCodes.get': {
		method: 'GET',
		path: '/promo-codes/{promo_code_id}',
		riskLevel: 'read',
		description:
			'Get one promo code with how often it was used and may be used.',
	},
	'promoCodes.update': {
		method: 'PATCH',
		path: '/promo-codes/{promo_code_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a promo code or how often it can be used, or switch it off. What you leave out stays.',
	},
	'promoCodes.delete': {
		method: 'DELETE',
		path: '/promo-codes/{promo_code_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a promo code for good.',
	},
	'trainingCreditCodes.list': {
		method: 'GET',
		path: '/training-credit-codes',
		query: ['training_credit_code', 'tracking_identifier', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the training credit codes with how many credits are used and left. A code pays for courses, so treat it like money.',
	},
	'trainingCreditCodes.get': {
		method: 'GET',
		path: '/training-credit-codes/{training_credit_code_id}',
		riskLevel: 'read',
		description:
			'Get one training credit code with credits, groups and offers. It pays for courses, so treat it like money.',
	},
	'purchases.get': {
		method: 'GET',
		path: '/purchases/{purchase_id}',
		riskLevel: 'read',
		description:
			'Get one purchase with student, state, price, tax, promo code and refund.',
	},
	'catalogPages.list': {
		method: 'GET',
		path: '/domains/{domain_name}/catalog-pages',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the catalog pages of a domain with address and who can see them.',
	},
	'catalogPages.get': {
		method: 'GET',
		path: '/domains/{domain_name}/catalog-pages/{catalog_page_id}',
		riskLevel: 'read',
		description: 'Get one catalog page with texts, address and who can see it.',
	},
} as const satisfies Record<string, Route>;
