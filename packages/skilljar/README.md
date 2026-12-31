# Skilljar for Corsair

Run a customer academy on Skilljar: students, courses, lessons, quizzes, learning paths, enrollments, progress, live training, groups and promo codes, and follow what students do as events.

## Connect

In the Skilljar dashboard, go to Organization settings > API Credentials, click Create a Key and copy the key. A read-only key can look things up but change nothing.

Install `@corsair-dev/skilljar` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { skilljar } from '@corsair-dev/skilljar';

const corsair = createCorsair({
  plugins: [
    skilljar({
      key: process.env.SKILLJAR_API_KEY,
    }),
  ],
});

const result = await corsair.skilljar.api.enrollments.list({"domain_name": "learn.example.com", "published_course_id": "p3f8w2n6hc5", "page_size": 50});
```

## Good to know

A course reaches students in two steps: courses.create makes it, and publishedCourses.publish puts it on a domain. Enrollments, visibility and prerequisites belong to the published course, so they take published_course_id and not course_id.

Many actions take domain_name, such as learn.example.com. domains.list gives it.

A person has to be a member of a domain before they can be enrolled there. Use members.add first.

Enrolling someone or completing a course for them is not silent. Skilljar sends the emails and starts the follow-ups that are set up for the course or path. The reply does not say which. Emails with a delay count from the date of the enrollment or the completion, so bringing in old dates can send many at once.

Lists come in pages. Go on with page until next is null.

Skilljar allows 600 requests a minute and 5,000 an hour for the whole organization.

Links that sign a student in and codes that open a private domain are left out of the replies. Only members.invite gives a link, for the person it is meant for.

The API is not part of the Skilljar Starter package.

To receive events on your own server, give the webhook in Skilljar an extra header `x-skilljar-secret` with a long random secret, and save the same secret as webhook_signature. Without a database, pass it to the plugin as webhookSecret instead, which works for the default tenant only, and not for calls that name an account. Deliveries without it are refused. Skilljar switches a webhook off as soon as a server answers one event with a 4xx, such as after a wrong secret, and tells nobody. Switch it on again in Skilljar then.

[Skilljar API reference](https://api.skilljar.com/docs/)
