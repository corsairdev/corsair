/** One course outline, in the order learners see it. */
export type Outline = {
	lessons: Lesson[];
	/** Quizzes at the end of the course. */
	quizzes: number[];
};
type Topic = { id: number; quizzes: number[] };
type Lesson = { id: number; topics: Topic[]; quizzes: number[] };

// LearnDash writes the outline as objects keyed by post ID and takes the key order as the course order.
// JavaScript sorts number keys, so 20 before 10 would come back as 10 before 20. A mark in front of
// each ID keeps the order through JSON.parse and JSON.stringify.
export function keepOrder(json: string) {
	return json.replace(/"(\d+)"(\s*:)/g, '"#$1"$2');
}

// The transport hands over whatever the site sent. An empty level is [] or {} in PHP.
function children(value: unknown): [number, unknown][] {
	if (Array.isArray(value))
		return value.map((id) => [Number(id), undefined] as [number, unknown]);
	if (value === undefined || value === null) return [];
	// Read as empty, a broken level would be saved back as one, and the course would lose its steps.
	if (typeof value !== 'object') throw new Error('Unexpected outline');
	return Object.entries(value).map(([key, child]) => [
		Number(key.replace('#', '')),
		child,
	]);
}
function part(value: unknown, name: string): unknown {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)[name]
		: undefined;
}
const quizIds = (value: unknown) =>
	children(part(value, 'sfwd-quiz')).map(([id]) => id);

export function readOutline(value: unknown): Outline {
	const empty = Array.isArray(value) && value.length === 0;
	if (
		!empty &&
		(!value || typeof value !== 'object' || !('sfwd-lessons' in value))
	)
		throw new Error('Unexpected outline');
	return {
		lessons: children(part(value, 'sfwd-lessons')).map(([id, lesson]) => ({
			id,
			topics: children(part(lesson, 'sfwd-topic')).map(([topic, inside]) => ({
				id: topic,
				quizzes: quizIds(inside),
			})),
			quizzes: quizIds(lesson),
		})),
		quizzes: quizIds(value),
	};
}

type Input = {
	lessons: {
		id: number;
		topics?: { id: number; quizzes?: number[] }[];
		quizzes?: number[];
	}[];
	quizzes: number[];
};
export function writeOutline(outline: Input) {
	const keyed = <T>(
		items: T[],
		id: (item: T) => number,
		child: (item: T) => object,
	) => Object.fromEntries(items.map((item) => ['#' + id(item), child(item)]));
	const quizzes = (ids: number[] = []) =>
		keyed(
			ids,
			(id) => id,
			() => ({}),
		);
	return JSON.stringify({
		'sfwd-lessons': keyed(
			outline.lessons,
			(l) => l.id,
			(l) => ({
				'sfwd-topic': keyed(
					l.topics ?? [],
					(t) => t.id,
					(t) => ({ 'sfwd-quiz': quizzes(t.quizzes) }),
				),
				'sfwd-quiz': quizzes(l.quizzes),
			}),
		),
		'sfwd-quiz': quizzes(outline.quizzes),
	}).replace(/"#(\d+)":/g, '"$1":');
}
