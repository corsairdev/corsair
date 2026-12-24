# @corsair-dev/learndash

Run LearnDash courses on your WordPress site: lessons, quizzes, enrollment, groups, grading and learner progress.

## Install

```bash
pnpm add @corsair-dev/learndash
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `learndash.api.account.get` | `read` | See which WordPress user this connection uses, and its roles. |
| `assignments.get` | `learndash.api.assignments.get` | `read` | Get one assignment a learner handed in. |
| `assignments.grade` | `learndash.api.assignments.grade` | `destructive` | Approve an assignment or give it points. Approval can complete the lesson for the learner, and it can't be taken back. LearnDash has no way to reject one here. The site's automations may message the learner. |
| `assignments.list` | `learndash.api.assignments.list` | `read` | List files learners handed in. Set approved_status to not_approved for the ones that still need you. |
| `courses.addGroups` | `learndash.api.courses.addGroups` | `destructive` | Add a course to groups. Everyone in them gets access. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `courses.addUsers` | `learndash.api.courses.addUsers` | `destructive` | Give people access to a course. An open course refuses, because everyone has it. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `courses.create` | `learndash.api.courses.create` | `destructive` | Create a course with any setting, and publish it if status says so. Learners see it, and an open or free course lets people in at once. |
| `courses.createDraft` | `learndash.api.courses.createDraft` | `write` | Write a course as a draft. Learners do not see it until courses.update publishes it. |
| `courses.get` | `learndash.api.courses.get` | `read` | Get one course with its text and settings. |
| `courses.getSteps` | `learndash.api.courses.getSteps` | `read` | Get the outline of a course in the order learners see it: lessons, the topics and quizzes in each, and the quizzes at the end. |
| `courses.list` | `learndash.api.courses.list` | `read` | List courses. |
| `courses.listGroups` | `learndash.api.courses.listGroups` | `read` | List the groups that give a course. |
| `courses.listPrerequisites` | `learndash.api.courses.listPrerequisites` | `read` | List the courses someone must finish before this one. |
| `courses.listSteps` | `learndash.api.courses.listSteps` | `read` | See the steps of a course another way: as one ordered list, by type, or with the parents of each step. |
| `courses.listUsers` | `learndash.api.courses.listUsers` | `read` | List the people in a course. |
| `courses.remove` | `learndash.api.courses.remove` | `destructive` | Move a course to the trash, or delete it for good with force. |
| `courses.removeGroups` | `learndash.api.courses.removeGroups` | `destructive` | Take a course out of groups. People who had it only through them lose access. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `courses.removeUsers` | `learndash.api.courses.removeUsers` | `destructive` | Take people out of a course. Someone who also has it through a group keeps it. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `courses.setSteps` | `learndash.api.courses.setSteps` | `destructive` | Set the whole outline of a course, in order. Any lesson, topic or quiz you leave out drops out of the course. The section headings of the course go too, and this API can't put them back: courses.listSteps shows them with type sections. Read courses.getSteps right before and change that. |
| `courses.update` | `learndash.api.courses.update` | `destructive` | Publish or hide a course, or change its price, access rules, dates or certificate. Fields you leave out stay. With expire_access_delete_progress on, learners lose their progress when access ends. |
| `courses.updateContent` | `learndash.api.courses.updateContent` | `write` | Edit the title, text, image or categories of a course. Learners see a change to something already published. Settings stay as they are. |
| `essays.get` | `learndash.api.essays.get` | `read` | Get one essay answer. |
| `essays.grade` | `learndash.api.essays.grade` | `destructive` | Grade an essay answer with points. The learner sees them, the quiz percentage changes, and the quiz can be completed by it. Grade it again to change the points. A first grade of 0 points is refused, because LearnDash would not count it: give that one in WordPress. The site's automations may message the learner. |
| `essays.list` | `learndash.api.essays.list` | `read` | List essay answers. Set status to not_graded for the ones that still need you. |
| `groups.addCourses` | `learndash.api.groups.addCourses` | `destructive` | Add courses to a group. Everyone in it gets access. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `groups.addLeaders` | `learndash.api.groups.addLeaders` | `destructive` | Make people leaders of a group, so they can manage its learners and see their results. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. |
| `groups.addUsers` | `learndash.api.groups.addUsers` | `destructive` | Add people to a group. They get all of its courses. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `groups.create` | `learndash.api.groups.create` | `destructive` | Create a group of learners who share courses with any setting, and publish it if status says so. People can find and join it. |
| `groups.createDraft` | `learndash.api.groups.createDraft` | `write` | Write a group of learners who share courses as a draft. Learners do not see it until groups.update publishes it. |
| `groups.get` | `learndash.api.groups.get` | `read` | Get one group with its text and settings. |
| `groups.list` | `learndash.api.groups.list` | `read` | List groups. |
| `groups.listCourses` | `learndash.api.groups.listCourses` | `read` | List the courses of a group. |
| `groups.listLeaders` | `learndash.api.groups.listLeaders` | `read` | List the leaders of a group. |
| `groups.listUsers` | `learndash.api.groups.listUsers` | `read` | List the people in a group. |
| `groups.remove` | `learndash.api.groups.remove` | `destructive` | Move a group of learners who share courses to the trash, or delete it for good with force. |
| `groups.removeCourses` | `learndash.api.groups.removeCourses` | `destructive` | Take courses out of a group. People who had them only through it lose access. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `groups.removeLeaders` | `learndash.api.groups.removeLeaders` | `destructive` | Take away group leader rights. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. |
| `groups.removeUsers` | `learndash.api.groups.removeUsers` | `destructive` | Take people out of a group. They lose the courses it gave them. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `groups.update` | `learndash.api.groups.update` | `destructive` | Publish or hide a group of learners who share courses, or change its price, dates, seats or certificate. Fields you leave out stay. |
| `groups.updateContent` | `learndash.api.groups.updateContent` | `write` | Edit the title, text, image or categories of a group of learners who share courses. Learners see a change to something already published. Settings stay as they are. |
| `lessons.create` | `learndash.api.lessons.create` | `destructive` | Create a lesson with any setting, and publish it if status says so. Learners in the course see it. |
| `lessons.createDraft` | `learndash.api.lessons.createDraft` | `write` | Write a lesson as a draft. Learners do not see it until lessons.update publishes it. |
| `lessons.get` | `learndash.api.lessons.get` | `read` | Get one lesson with its text and settings. |
| `lessons.list` | `learndash.api.lessons.list` | `read` | List lessons. Set course for one course. |
| `lessons.remove` | `learndash.api.lessons.remove` | `destructive` | Move a lesson to the trash, or delete it for good with force. |
| `lessons.update` | `learndash.api.lessons.update` | `destructive` | Publish or hide a lesson, or change its video, assignment, timer or release settings. Fields you leave out stay. |
| `lessons.updateContent` | `learndash.api.lessons.updateContent` | `write` | Edit the title, text, image or categories of a lesson. Learners see a change to something already published. Settings stay as they are. |
| `questions.create` | `learndash.api.questions.create` | `destructive` | Create a quiz question with any setting, and publish it if status says so. Learners meet it in the quiz. |
| `questions.createDraft` | `learndash.api.questions.createDraft` | `write` | Write a quiz question as a draft. Learners do not see it until questions.update publishes it. |
| `questions.get` | `learndash.api.questions.get` | `read` | Get one question with its text and settings. |
| `questions.list` | `learndash.api.questions.list` | `read` | List questions. Set quiz for one quiz. |
| `questions.remove` | `learndash.api.questions.remove` | `destructive` | Delete a quiz question for good. LearnDash has no trash for questions. |
| `questions.update` | `learndash.api.questions.update` | `destructive` | Publish or hide a quiz question, or change its type, answers or points. Fields you leave out stay. answers replaces every answer. Setting quiz adds the question to that quiz and leaves it in the old one too. |
| `questions.updateContent` | `learndash.api.questions.updateContent` | `write` | Edit the title, text or image of a quiz question. Learners see a change to something already published. Settings stay as they are. |
| `quizzes.create` | `learndash.api.quizzes.create` | `destructive` | Create a quiz with any setting, and publish it if status says so. Learners can take it, and it can email them and you. |
| `quizzes.createDraft` | `learndash.api.quizzes.createDraft` | `write` | Write a quiz as a draft. Learners do not see it until quizzes.update publishes it. |
| `quizzes.get` | `learndash.api.quizzes.get` | `read` | Get one quiz with its text and settings. |
| `quizzes.getStatistic` | `learndash.api.quizzes.getStatistic` | `read` | Get one saved attempt at a quiz. |
| `quizzes.getStatisticQuestion` | `learndash.api.quizzes.getStatisticQuestion` | `read` | See what a learner answered to one question. |
| `quizzes.list` | `learndash.api.quizzes.list` | `read` | List quizzes. Set course for one course, and lesson or topic as well to narrow it down. |
| `quizzes.listStatisticQuestions` | `learndash.api.quizzes.listStatisticQuestions` | `read` | See what a learner answered to each question in one attempt. |
| `quizzes.listStatistics` | `learndash.api.quizzes.listStatistics` | `read` | List the saved attempts at a quiz with points and right and wrong answers. The quiz needs statistics turned on. |
| `quizzes.remove` | `learndash.api.quizzes.remove` | `destructive` | Move a quiz to the trash, or delete it for good with force. |
| `quizzes.update` | `learndash.api.quizzes.update` | `destructive` | Publish or hide a quiz, or change its passing score, attempts, timing, emails or result settings. Fields you leave out stay. |
| `quizzes.updateContent` | `learndash.api.quizzes.updateContent` | `write` | Edit the title, text or image of a quiz. Learners see a change to something already published. Settings stay as they are. |
| `settings.listPriceTypes` | `learndash.api.settings.listPriceTypes` | `read` | List the price types a course or group can have. |
| `settings.listProgressStatuses` | `learndash.api.settings.listProgressStatuses` | `read` | List the progress statuses and their names. |
| `settings.listProgressStatusesByType` | `learndash.api.settings.listProgressStatusesByType` | `read` | List the progress statuses of one kind of step, such as sfwd-quiz. |
| `settings.listQuestionTypes` | `learndash.api.settings.listQuestionTypes` | `read` | List the question types. |
| `topics.create` | `learndash.api.topics.create` | `destructive` | Create a topic, a step inside a lesson with any setting, and publish it if status says so. Learners in the course see it. |
| `topics.createDraft` | `learndash.api.topics.createDraft` | `write` | Write a topic, a step inside a lesson as a draft. Learners do not see it until topics.update publishes it. |
| `topics.get` | `learndash.api.topics.get` | `read` | Get one topic with its text and settings. |
| `topics.list` | `learndash.api.topics.list` | `read` | List topics. Set course for one course, and lesson as well to narrow it down. |
| `topics.remove` | `learndash.api.topics.remove` | `destructive` | Move a topic to the trash, or delete it for good with force. |
| `topics.update` | `learndash.api.topics.update` | `destructive` | Publish or hide a topic, or change its video, assignment, timer or release settings. Fields you leave out stay. |
| `topics.updateContent` | `learndash.api.topics.updateContent` | `write` | Edit the title, text, image or categories of a topic. Learners see a change to something already published. Settings stay as they are. |
| `users.addCourses` | `learndash.api.users.addCourses` | `destructive` | Give a person access to courses. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `users.addGroups` | `learndash.api.users.addGroups` | `destructive` | Add a person to groups. They get the courses of each one. Each one gets its own result, so look for status failed. An ID that is unknown or already added counts as failed. The site's automations may message the learners. |
| `users.find` | `learndash.api.users.find` | `read` | Find a WordPress user by name, username or email. Every other user operation takes the ID. |
| `users.getCourseProgress` | `learndash.api.users.getCourseProgress` | `read` | See how far a person is in one course. |
| `users.getExamProgress` | `learndash.api.users.getExamProgress` | `read` | See how a person did in the challenge exam of a course. |
| `users.listCourseProgress` | `learndash.api.users.listCourseProgress` | `read` | See how far a person is in each course. |
| `users.listCourses` | `learndash.api.users.listCourses` | `read` | List the courses a person has, with the date they got each one. |
| `users.listGroups` | `learndash.api.users.listGroups` | `read` | List the groups a person is in. |
| `users.listQuizProgress` | `learndash.api.users.listQuizProgress` | `read` | List the quiz attempts of a person with score and time. Set quiz or course for one of them. |
| `users.listStepProgress` | `learndash.api.users.listStepProgress` | `read` | See which lessons, topics and quizzes of a course a person has finished. |
| `users.removeCourses` | `learndash.api.users.removeCourses` | `destructive` | Take courses away from a person. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `users.removeGroups` | `learndash.api.users.removeGroups` | `destructive` | Take a person out of groups. They lose the courses those gave them. Each one gets its own result, so look for status failed. An ID that is unknown or was not there counts as failed. The site's automations may message the learners. |
| `users.setEnrollmentDate` | `learndash.api.users.setEnrollmentDate` | `destructive` | Change the date a person got a course. It moves when timed lessons open and when access ends. The reply says failed if the date is the one they already have. The site's automations may message the learner. |

## Auth

In WordPress, sign in as an administrator, open Users → Profile → Application Passwords and add one. Spaces in the password are fine. LearnDash has to be version 5.0 or newer. Its REST API is on unless someone turned it off.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/learndash

## License

Apache-2.0
