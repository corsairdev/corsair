import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SkilljarContext } from '../index';
import type { Raw, Route } from '../transport';
import { fieldsOf, notSent } from '../transport';
import { routes } from './routes';
import {
	skilljarEndpointInputSchemas as inputs,
	skilljarEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Where in a value something is wrong. A name that is not in the schema can be personal, so it is not repeated. */
const place = (path: readonly PropertyKey[] | undefined, schema: z.ZodType) => {
	const known = fieldsOf(schema);
	return path
		?.map((key) =>
			typeof key === 'number' || known.has(String(key)) ? key : '[name]',
		)
		.join('.');
};

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SkilljarContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const fields = Object.keys(Object(inputs[id].def).shape ?? {});
			const why =
				issue?.code !== 'unrecognized_keys'
					? (issue?.message ?? 'not accepted')
					: issue.path.length || !fields.length
						? 'it has a field this operation does not know'
						: `it has a field this operation does not know. The fields are ${fields.join(', ')}`;
			throw notSent(
				`Invalid Skilljar ${id} input at ${place(issue?.path, inputs[id]) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const at =
				place(output.error.issues[0]?.path, outputs[id]) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Skilljar ${id} answered in a shape this operation does not know, at ${at}.`
					: `Skilljar accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	domains: {
		list: operation('domains.list'),
		get: operation('domains.get'),
		listSignupFields: operation('domains.listSignupFields'),
	},
	students: {
		list: operation('students.list'),
		get: operation('students.get'),
		update: operation('students.update'),
		anonymize: operation('students.anonymize'),
		listGroups: operation('students.listGroups'),
		listCourses: operation('students.listCourses'),
		getCourse: operation('students.getCourse'),
		updateCourseProgress: operation('students.updateCourseProgress'),
		listLessons: operation('students.listLessons'),
		getLesson: operation('students.getLesson'),
		updateLessonProgress: operation('students.updateLessonProgress'),
		listPathEnrollments: operation('students.listPathEnrollments'),
		listPlanEnrollments: operation('students.listPlanEnrollments'),
	},
	members: {
		list: operation('members.list'),
		add: operation('members.add'),
		get: operation('members.get'),
		update: operation('members.update'),
		addMany: operation('members.addMany'),
		listInvites: operation('members.listInvites'),
		invite: operation('members.invite'),
		getInvite: operation('members.getInvite'),
		revokeManagerAccess: operation('members.revokeManagerAccess'),
		listSignupFields: operation('members.listSignupFields'),
		setSignupFields: operation('members.setSignupFields'),
	},
	courses: {
		list: operation('courses.list'),
		create: operation('courses.create'),
		get: operation('courses.get'),
		update: operation('courses.update'),
		delete: operation('courses.delete'),
		listLabels: operation('courses.listLabels'),
		addLabel: operation('courses.addLabel'),
		removeLabel: operation('courses.removeLabel'),
	},
	lessons: {
		list: operation('lessons.list'),
		create: operation('lessons.create'),
		get: operation('lessons.get'),
		update: operation('lessons.update'),
		delete: operation('lessons.delete'),
		listContentItems: operation('lessons.listContentItems'),
		addContentItem: operation('lessons.addContentItem'),
		getContentItem: operation('lessons.getContentItem'),
		updateContentItem: operation('lessons.updateContentItem'),
	},
	assets: {
		list: operation('assets.list'),
		create: operation('assets.create'),
		get: operation('assets.get'),
		delete: operation('assets.delete'),
	},
	webPackages: {
		list: operation('webPackages.list'),
		create: operation('webPackages.create'),
		get: operation('webPackages.get'),
		delete: operation('webPackages.delete'),
	},
	quizzes: {
		list: operation('quizzes.list'),
		create: operation('quizzes.create'),
		get: operation('quizzes.get'),
		update: operation('quizzes.update'),
		delete: operation('quizzes.delete'),
		listQuestions: operation('quizzes.listQuestions'),
		listQuestionBanks: operation('quizzes.listQuestionBanks'),
	},
	questionBanks: {
		list: operation('questionBanks.list'),
		create: operation('questionBanks.create'),
		get: operation('questionBanks.get'),
		update: operation('questionBanks.update'),
		delete: operation('questionBanks.delete'),
		listQuestions: operation('questionBanks.listQuestions'),
	},
	questions: {
		get: operation('questions.get'),
		update: operation('questions.update'),
		delete: operation('questions.delete'),
		create: operation('questions.create'),
	},
	publishedCourses: {
		list: operation('publishedCourses.list'),
		publish: operation('publishedCourses.publish'),
		get: operation('publishedCourses.get'),
		update: operation('publishedCourses.update'),
		unpublish: operation('publishedCourses.unpublish'),
		listTags: operation('publishedCourses.listTags'),
		addTag: operation('publishedCourses.addTag'),
		removeTag: operation('publishedCourses.removeTag'),
		listPrerequisites: operation('publishedCourses.listPrerequisites'),
		addPrerequisite: operation('publishedCourses.addPrerequisite'),
		removePrerequisite: operation('publishedCourses.removePrerequisite'),
		listGroupPrerequisites: operation(
			'publishedCourses.listGroupPrerequisites',
		),
		addGroupPrerequisite: operation('publishedCourses.addGroupPrerequisite'),
		removeGroupPrerequisite: operation(
			'publishedCourses.removeGroupPrerequisite',
		),
		listGroupVisibility: operation('publishedCourses.listGroupVisibility'),
		setGroupVisibility: operation('publishedCourses.setGroupVisibility'),
		removeGroupVisibility: operation('publishedCourses.removeGroupVisibility'),
		getReenrollmentRule: operation('publishedCourses.getReenrollmentRule'),
	},
	enrollments: {
		list: operation('enrollments.list'),
		create: operation('enrollments.create'),
		get: operation('enrollments.get'),
		update: operation('enrollments.update'),
	},
	paths: {
		list: operation('paths.list'),
		create: operation('paths.create'),
		get: operation('paths.get'),
		update: operation('paths.update'),
		delete: operation('paths.delete'),
		updateContent: operation('paths.updateContent'),
		listItems: operation('paths.listItems'),
		addItem: operation('paths.addItem'),
		updateItem: operation('paths.updateItem'),
		removeItem: operation('paths.removeItem'),
		listLabels: operation('paths.listLabels'),
		addLabel: operation('paths.addLabel'),
		removeLabel: operation('paths.removeLabel'),
		listTags: operation('paths.listTags'),
		addTag: operation('paths.addTag'),
		removeTag: operation('paths.removeTag'),
		listGroupVisibility: operation('paths.listGroupVisibility'),
		setGroupVisibility: operation('paths.setGroupVisibility'),
		removeGroupVisibility: operation('paths.removeGroupVisibility'),
		listEnrollments: operation('paths.listEnrollments'),
		enroll: operation('paths.enroll'),
		getEnrollment: operation('paths.getEnrollment'),
		updateEnrollment: operation('paths.updateEnrollment'),
	},
	plans: {
		list: operation('plans.list'),
		get: operation('plans.get'),
		listEnrollments: operation('plans.listEnrollments'),
		enroll: operation('plans.enroll'),
		getEnrollment: operation('plans.getEnrollment'),
		updateEnrollment: operation('plans.updateEnrollment'),
	},
	courseFamilies: {
		list: operation('courseFamilies.list'),
		get: operation('courseFamilies.get'),
		listCourses: operation('courseFamilies.listCourses'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		listUsers: operation('groups.listUsers'),
		addUser: operation('groups.addUser'),
		removeUser: operation('groups.removeUser'),
		listEmailDomains: operation('groups.listEmailDomains'),
		updateEmailDomains: operation('groups.updateEmailDomains'),
	},
	groupCategories: { list: operation('groupCategories.list') },
	labels: {
		list: operation('labels.list'),
		create: operation('labels.create'),
		update: operation('labels.update'),
		delete: operation('labels.delete'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
	},
	instructors: { list: operation('instructors.list') },
	sessions: {
		list: operation('sessions.list'),
		create: operation('sessions.create'),
		get: operation('sessions.get'),
		listEvents: operation('sessions.listEvents'),
		getEvent: operation('sessions.getEvent'),
	},
	registrations: {
		list: operation('registrations.list'),
		create: operation('registrations.create'),
		get: operation('registrations.get'),
		update: operation('registrations.update'),
		delete: operation('registrations.delete'),
	},
	licensePackages: {
		list: operation('licensePackages.list'),
		get: operation('licensePackages.get'),
		listStudents: operation('licensePackages.listStudents'),
		addStudent: operation('licensePackages.addStudent'),
		updateStudent: operation('licensePackages.updateStudent'),
	},
	offers: {
		list: operation('offers.list'),
		get: operation('offers.get'),
		update: operation('offers.update'),
	},
	promoCodePools: {
		list: operation('promoCodePools.list'),
		create: operation('promoCodePools.create'),
		get: operation('promoCodePools.get'),
		update: operation('promoCodePools.update'),
		delete: operation('promoCodePools.delete'),
		listOffers: operation('promoCodePools.listOffers'),
		addOffer: operation('promoCodePools.addOffer'),
		removeOffer: operation('promoCodePools.removeOffer'),
	},
	promoCodes: {
		list: operation('promoCodes.list'),
		create: operation('promoCodes.create'),
		get: operation('promoCodes.get'),
		update: operation('promoCodes.update'),
		delete: operation('promoCodes.delete'),
	},
	trainingCreditCodes: {
		list: operation('trainingCreditCodes.list'),
		get: operation('trainingCreditCodes.get'),
	},
	purchases: { get: operation('purchases.get') },
	catalogPages: {
		list: operation('catalogPages.list'),
		get: operation('catalogPages.get'),
	},
};
