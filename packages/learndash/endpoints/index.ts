import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LearnDashContext } from '../index';
import { routes } from './routes';
import {
	learndashEndpointInputSchemas as inputs,
	learndashEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LearnDashContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid LearnDash ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty LearnDash ' + id + ' response.'
					: 'LearnDash accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	courses: {
		list: operation('courses.list'),
		get: operation('courses.get'),
		createDraft: operation('courses.createDraft'),
		create: operation('courses.create'),
		updateContent: operation('courses.updateContent'),
		update: operation('courses.update'),
		remove: operation('courses.remove'),
		getSteps: operation('courses.getSteps'),
		listSteps: operation('courses.listSteps'),
		setSteps: operation('courses.setSteps'),
		listUsers: operation('courses.listUsers'),
		addUsers: operation('courses.addUsers'),
		removeUsers: operation('courses.removeUsers'),
		listGroups: operation('courses.listGroups'),
		addGroups: operation('courses.addGroups'),
		removeGroups: operation('courses.removeGroups'),
		listPrerequisites: operation('courses.listPrerequisites'),
	},
	lessons: {
		list: operation('lessons.list'),
		get: operation('lessons.get'),
		createDraft: operation('lessons.createDraft'),
		create: operation('lessons.create'),
		updateContent: operation('lessons.updateContent'),
		update: operation('lessons.update'),
		remove: operation('lessons.remove'),
	},
	topics: {
		list: operation('topics.list'),
		get: operation('topics.get'),
		createDraft: operation('topics.createDraft'),
		create: operation('topics.create'),
		updateContent: operation('topics.updateContent'),
		update: operation('topics.update'),
		remove: operation('topics.remove'),
	},
	quizzes: {
		list: operation('quizzes.list'),
		get: operation('quizzes.get'),
		createDraft: operation('quizzes.createDraft'),
		create: operation('quizzes.create'),
		updateContent: operation('quizzes.updateContent'),
		update: operation('quizzes.update'),
		remove: operation('quizzes.remove'),
		listStatistics: operation('quizzes.listStatistics'),
		getStatistic: operation('quizzes.getStatistic'),
		listStatisticQuestions: operation('quizzes.listStatisticQuestions'),
		getStatisticQuestion: operation('quizzes.getStatisticQuestion'),
	},
	questions: {
		list: operation('questions.list'),
		get: operation('questions.get'),
		createDraft: operation('questions.createDraft'),
		create: operation('questions.create'),
		updateContent: operation('questions.updateContent'),
		update: operation('questions.update'),
		remove: operation('questions.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		createDraft: operation('groups.createDraft'),
		create: operation('groups.create'),
		updateContent: operation('groups.updateContent'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		listUsers: operation('groups.listUsers'),
		addUsers: operation('groups.addUsers'),
		removeUsers: operation('groups.removeUsers'),
		listLeaders: operation('groups.listLeaders'),
		addLeaders: operation('groups.addLeaders'),
		removeLeaders: operation('groups.removeLeaders'),
		listCourses: operation('groups.listCourses'),
		addCourses: operation('groups.addCourses'),
		removeCourses: operation('groups.removeCourses'),
	},
	users: {
		listCourses: operation('users.listCourses'),
		addCourses: operation('users.addCourses'),
		removeCourses: operation('users.removeCourses'),
		listGroups: operation('users.listGroups'),
		addGroups: operation('users.addGroups'),
		removeGroups: operation('users.removeGroups'),
		setEnrollmentDate: operation('users.setEnrollmentDate'),
		find: operation('users.find'),
		listCourseProgress: operation('users.listCourseProgress'),
		getCourseProgress: operation('users.getCourseProgress'),
		listStepProgress: operation('users.listStepProgress'),
		getExamProgress: operation('users.getExamProgress'),
		listQuizProgress: operation('users.listQuizProgress'),
	},
	account: { get: operation('account.get') },
	assignments: {
		list: operation('assignments.list'),
		get: operation('assignments.get'),
		grade: operation('assignments.grade'),
	},
	essays: {
		list: operation('essays.list'),
		get: operation('essays.get'),
		grade: operation('essays.grade'),
	},
	settings: {
		listPriceTypes: operation('settings.listPriceTypes'),
		listProgressStatuses: operation('settings.listProgressStatuses'),
		listQuestionTypes: operation('settings.listQuestionTypes'),
		listProgressStatusesByType: operation(
			'settings.listProgressStatusesByType',
		),
	},
};
