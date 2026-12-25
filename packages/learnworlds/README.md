# @corsair-dev/learnworlds

Manage LearnWorlds courses, enroll learners, track progress and handle sales and community access.

## Install

```bash
pnpm add @corsair-dev/learnworlds
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `affiliates.create` | `learnworlds.api.affiliates.create` | `destructive` | Make an affiliate. The school's automations may message the learner. |
| `affiliates.list` | `learnworlds.api.affiliates.list` | `read` | Get affiliates. |
| `affiliates.listCompletedPayouts` | `learnworlds.api.affiliates.listCompletedPayouts` | `read` | Get completed affiliate payouts. |
| `affiliates.listCustomers` | `learnworlds.api.affiliates.listCustomers` | `read` | Get all customers per affiliate. |
| `affiliates.listDuePayouts` | `learnworlds.api.affiliates.listDuePayouts` | `read` | Get due affiliate payouts. |
| `affiliates.listLeads` | `learnworlds.api.affiliates.listLeads` | `read` | Get all leads per affiliate. |
| `affiliates.listPayments` | `learnworlds.api.affiliates.listPayments` | `read` | Get affiliate payments. |
| `affiliates.listUpcomingPayouts` | `learnworlds.api.affiliates.listUpcomingPayouts` | `read` | Get upcoming affiliate payouts. |
| `assessments.listResponses` | `learnworlds.api.assessments.listResponses` | `read` | Get assessment responses. |
| `assessments.review` | `learnworlds.api.assessments.review` | `destructive` | Review the submission of a user's assessment submission. Applies grades and feedback to the learner submission. The school's automations may message the learner. |
| `bulk.addTags` | `learnworlds.api.bulk.addTags` | `write` | Add tags to many users. Queues a job. Pass job_id to jobs.get to check the result. A tag change can start automations that message learners. |
| `bulk.addToGroup` | `learnworlds.api.bulk.addToGroup` | `destructive` | Add many users to a user group. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.addToSeatOffering` | `learnworlds.api.bulk.addToSeatOffering` | `destructive` | Add many users to a seat offering. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.addUsers` | `learnworlds.api.bulk.addUsers` | `destructive` | Add many users. Queues a job. Pass job_id to jobs.get to check the result. Can email learners. The school's automations may message the learner. |
| `bulk.completeProgress` | `learnworlds.api.bulk.completeProgress` | `destructive` | Mark the progress of many users as complete. Queues a job. Pass job_id to jobs.get to check the result. Can email learners. The school's automations may message the learner. |
| `bulk.editExpiration` | `learnworlds.api.bulk.editExpiration` | `destructive` | Change the expiry of many users' enrollments. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.enroll` | `learnworlds.api.bulk.enroll` | `destructive` | Enroll many users. Queues a job. Pass job_id to jobs.get to check the result. Can email learners. The school's automations may message the learner. |
| `bulk.occupySeat` | `learnworlds.api.bulk.occupySeat` | `destructive` | Give a seat to many members of a seat offering. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.removeFromGroup` | `learnworlds.api.bulk.removeFromGroup` | `destructive` | Remove many users from a user group. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.removeFromSeatOffering` | `learnworlds.api.bulk.removeFromSeatOffering` | `destructive` | Remove many users from a seat offering. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bulk.removeTags` | `learnworlds.api.bulk.removeTags` | `write` | Remove tags from many users. Queues a job. Pass job_id to jobs.get to check the result. A tag change can start automations that message learners. |
| `bulk.resetProgress` | `learnworlds.api.bulk.resetProgress` | `destructive` | Reset the progress of many users. Queues a job. Pass job_id to jobs.get to check the result. Can also delete certificates. The school's automations may message the learner. |
| `bulk.unenroll` | `learnworlds.api.bulk.unenroll` | `destructive` | Unenroll many users. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `bundles.get` | `learnworlds.api.bundles.get` | `read` | Get a bundle. |
| `bundles.list` | `learnworlds.api.bundles.list` | `read` | Get all bundles. |
| `certificates.list` | `learnworlds.api.certificates.list` | `read` | Get certificates. |
| `certificates.reissue` | `learnworlds.api.certificates.reissue` | `destructive` | Update a certificate (Reissue). The school's automations may message the learner. |
| `certificates.remove` | `learnworlds.api.certificates.remove` | `destructive` | Delete a certificate. |
| `certificates.revoke` | `learnworlds.api.certificates.revoke` | `destructive` | Revoke a certificate. |
| `community.listCollections` | `learnworlds.api.community.listCollections` | `read` | Get all community collections. |
| `courses.create` | `learnworlds.api.courses.create` | `destructive` | Create a course. Access and price can make the course available for sale. |
| `courses.createSection` | `learnworlds.api.courses.createSection` | `destructive` | Create course section. Can release content and notify learners. |
| `courses.get` | `learnworlds.api.courses.get` | `read` | Get a course. |
| `courses.getAnalytics` | `learnworlds.api.courses.getAnalytics` | `read` | Get analytics for a course. |
| `courses.getContents` | `learnworlds.api.courses.getContents` | `read` | Get contents of a course. |
| `courses.getUnitAnalytics` | `learnworlds.api.courses.getUnitAnalytics` | `read` | Get analytics for a learning activity. |
| `courses.list` | `learnworlds.api.courses.list` | `read` | Get all courses. |
| `courses.listGrades` | `learnworlds.api.courses.listGrades` | `read` | Get course grades. |
| `courses.listUsers` | `learnworlds.api.courses.listUsers` | `read` | Get all users per course. |
| `courses.update` | `learnworlds.api.courses.update` | `destructive` | Update a course. Changing price or access affects learners. |
| `courses.updateDetails` | `learnworlds.api.courses.updateDetails` | `write` | Edit the title or description without changing access. |
| `events.list` | `learnworlds.api.events.list` | `read` | Get event logs. |
| `forms.listResponses` | `learnworlds.api.forms.listResponses` | `read` | Get form responses. |
| `groups.addUser` | `learnworlds.api.groups.addUser` | `destructive` | Add a user to a user group. The school's automations may message the learner. |
| `groups.create` | `learnworlds.api.groups.create` | `destructive` | Create a user group. |
| `groups.get` | `learnworlds.api.groups.get` | `read` | Get a user group. |
| `groups.list` | `learnworlds.api.groups.list` | `read` | Get all user groups. |
| `groups.listUsers` | `learnworlds.api.groups.listUsers` | `read` | Get users of a user group. |
| `groups.remove` | `learnworlds.api.groups.remove` | `destructive` | Deletes a user group. Queues a job. Pass job_id to jobs.get to check the result. |
| `groups.removeUser` | `learnworlds.api.groups.removeUser` | `destructive` | Remove user from a user group. The school's automations may message the learner. |
| `groups.update` | `learnworlds.api.groups.update` | `destructive` | Update a user group. Products and managers affect access and enrollment. |
| `installments.listActive` | `learnworlds.api.installments.listActive` | `read` | Get active installments. |
| `jobs.get` | `learnworlds.api.jobs.get` | `read` | Get the progress of an asynchronous action. |
| `leads.list` | `learnworlds.api.leads.list` | `read` | Get leads. |
| `memory.get` | `learnworlds.api.memory.get` | `read` | Get a user's AI memory. |
| `memory.remove` | `learnworlds.api.memory.remove` | `destructive` | Delete a user's AI memory. |
| `memory.setStatus` | `learnworlds.api.memory.setStatus` | `destructive` | Turn a user's AI memory on or off. deleteMemory can erase the existing summary. |
| `memory.updateSection` | `learnworlds.api.memory.updateSection` | `write` | Update a section of a user's AI memory summary. An empty string clears this section. |
| `notes.create` | `learnworlds.api.notes.create` | `write` | Add an admin note. |
| `notes.list` | `learnworlds.api.notes.list` | `read` | List a user's admin notes. |
| `notes.remove` | `learnworlds.api.notes.remove` | `destructive` | Delete an admin note. |
| `notes.update` | `learnworlds.api.notes.update` | `write` | Edit an admin note. |
| `payments.get` | `learnworlds.api.payments.get` | `read` | Get payment. |
| `payments.getInvoiceLink` | `learnworlds.api.payments.getInvoiceLink` | `read` | Get invoice link per payment. |
| `payments.list` | `learnworlds.api.payments.list` | `read` | Get payments. |
| `payments.markPaid` | `learnworlds.api.payments.markPaid` | `destructive` | Mark off-platform payment as paid. The transaction becomes successful and can grant product access. The school's automations may message the learner. |
| `posts.get` | `learnworlds.api.posts.get` | `read` | Get a community post. |
| `posts.list` | `learnworlds.api.posts.list` | `read` | Get community posts. |
| `promotions.create` | `learnworlds.api.promotions.create` | `destructive` | Create a promotion. |
| `promotions.createCoupon` | `learnworlds.api.promotions.createCoupon` | `destructive` | Create a coupon in a promotion. |
| `promotions.createCoupons` | `learnworlds.api.promotions.createCoupons` | `destructive` | Create coupons in a promotion (Bulk). |
| `promotions.get` | `learnworlds.api.promotions.get` | `read` | Get promotion. |
| `promotions.getCouponUsage` | `learnworlds.api.promotions.getCouponUsage` | `read` | Get coupon usage. |
| `promotions.list` | `learnworlds.api.promotions.list` | `read` | Get promotions. |
| `promotions.listCoupons` | `learnworlds.api.promotions.listCoupons` | `read` | Get promotions coupons. |
| `roles.list` | `learnworlds.api.roles.list` | `read` | Get all user roles. |
| `school.listEvents` | `learnworlds.api.school.listEvents` | `read` | Get school events. |
| `seats.addUser` | `learnworlds.api.seats.addUser` | `destructive` | Add a user to a seat offering. The school's automations may message the learner. |
| `seats.create` | `learnworlds.api.seats.create` | `destructive` | Create a seat offering. |
| `seats.get` | `learnworlds.api.seats.get` | `read` | Get a specific seat offering. |
| `seats.list` | `learnworlds.api.seats.list` | `read` | Get all seat offerings. |
| `seats.listUsers` | `learnworlds.api.seats.listUsers` | `read` | Get all users of seat offering. |
| `seats.remove` | `learnworlds.api.seats.remove` | `destructive` | Delete a seat offering. Queues a job. Pass job_id to jobs.get to check the result. |
| `seats.removeUser` | `learnworlds.api.seats.removeUser` | `destructive` | Remove user from a seat. The school's automations may message the learner. |
| `seats.update` | `learnworlds.api.seats.update` | `destructive` | Update a seat offering. |
| `spaces.create` | `learnworlds.api.spaces.create` | `destructive` | Create community space. |
| `spaces.get` | `learnworlds.api.spaces.get` | `read` | Get a community space. |
| `spaces.inviteUsers` | `learnworlds.api.spaces.inviteUsers` | `destructive` | Add/Invite users to a community space. May send invitations. The school's automations may message the learner. |
| `spaces.list` | `learnworlds.api.spaces.list` | `read` | Get community spaces. |
| `spaces.listUsers` | `learnworlds.api.spaces.listUsers` | `read` | Get users of a community space. |
| `spaces.remove` | `learnworlds.api.spaces.remove` | `destructive` | Delete a community space. |
| `spaces.removeUser` | `learnworlds.api.spaces.removeUser` | `destructive` | Remove a user from a community space. |
| `spaces.update` | `learnworlds.api.spaces.update` | `destructive` | Update a community space. May change visibility and posting permissions. |
| `spaces.updateDetails` | `learnworlds.api.spaces.updateDetails` | `write` | Edit the title or description without changing access. |
| `subscriptionPlans.get` | `learnworlds.api.subscriptionPlans.get` | `read` | Get subscription plan. |
| `subscriptionPlans.list` | `learnworlds.api.subscriptionPlans.list` | `read` | Get a list of subscription plans. |
| `subscriptions.list` | `learnworlds.api.subscriptions.list` | `read` | Get users subscriptions. |
| `users.changeExpiry` | `learnworlds.api.users.changeExpiry` | `destructive` | Change the expiry of an enrollment. The school's automations may message the learner. |
| `users.completeCourse` | `learnworlds.api.users.completeCourse` | `destructive` | Mark as complete. An empty units list completes the entire course and the email flag can notify the user. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `users.create` | `learnworlds.api.users.create` | `destructive` | Create a user. May grant admin rights and send a registration email. The school's automations may message the learner. |
| `users.enroll` | `learnworlds.api.users.enroll` | `destructive` | Enroll user to product. Changes access and can send an enrollment email. The school's automations may message the learner. |
| `users.get` | `learnworlds.api.users.get` | `read` | Get a user. |
| `users.getCourseProgress` | `learnworlds.api.users.getCourseProgress` | `read` | Get user progress per course. |
| `users.getProgress` | `learnworlds.api.users.getProgress` | `read` | Get user progress. |
| `users.getRole` | `learnworlds.api.users.getRole` | `read` | Get user role of a user. |
| `users.list` | `learnworlds.api.users.list` | `read` | Get all users. |
| `users.listByProduct` | `learnworlds.api.users.listByProduct` | `read` | Get all users by product. |
| `users.listBySegment` | `learnworlds.api.users.listBySegment` | `read` | Get all users by segment. |
| `users.listCourses` | `learnworlds.api.users.listCourses` | `read` | Get courses (enrollments) of user. |
| `users.listGroups` | `learnworlds.api.users.listGroups` | `read` | Get user groups that a user is member of. |
| `users.listProducts` | `learnworlds.api.users.listProducts` | `read` | Get products of user. |
| `users.listSeats` | `learnworlds.api.users.listSeats` | `read` | Get seat offerings that a user is member of. |
| `users.listSegments` | `learnworlds.api.users.listSegments` | `read` | Get user segments. |
| `users.resendActivation` | `learnworlds.api.users.resendActivation` | `destructive` | Resend the activation email. |
| `users.resendVerification` | `learnworlds.api.users.resendVerification` | `destructive` | Resend the verification email. |
| `users.resetProgress` | `learnworlds.api.users.resetProgress` | `destructive` | Reset user progress. An empty units list resets the whole course. Can also delete certificates. Queues a job. Pass job_id to jobs.get to check the result. The school's automations may message the learner. |
| `users.sendPasswordReset` | `learnworlds.api.users.sendPasswordReset` | `destructive` | Send a password-reset email. |
| `users.suspend` | `learnworlds.api.users.suspend` | `destructive` | Suspend a user. The school's automations may message the learner. |
| `users.unenroll` | `learnworlds.api.users.unenroll` | `destructive` | Unenroll user from product. The school's automations may message the learner. |
| `users.unsuspend` | `learnworlds.api.users.unsuspend` | `destructive` | Unsuspend a user. The school's automations may message the learner. |
| `users.update` | `learnworlds.api.users.update` | `destructive` | Update a user. Can change email, tags, admin access and marketing consent. The school's automations may message the learner. |
| `users.updateDetails` | `learnworlds.api.users.updateDetails` | `write` | Edit profile details without changing access. |
| `users.updateRole` | `learnworlds.api.users.updateRole` | `destructive` | Update user role of a user. Changes permissions and assignments. The school's automations may message the learner. |
| `users.updateTags` | `learnworlds.api.users.updateTags` | `write` | Update user tags. Tag changes may start automations that send messages. |

## Auth

On a Learning Center or High Volume plan, open Settings → Developers → API. Use the client secret as the API key, the client ID and the full original address of the school, ending in .learnworlds.com or .mylearnworlds.com.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/learnworlds

## License

Apache-2.0
