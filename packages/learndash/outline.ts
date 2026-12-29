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

// The transport hands over whatever the site sent, so each level stays unknown until it is checked here.
// An empty level is [] or {} in PHP.
function children(value: unknown): [number, unknown][] {
	if (Array.isArray(value))
		return value.map((id) => [Number(id), undefined] as [number, unknown]);
	// Read as empty, a broken level would be saved back as one, and the course would lose its steps.
	if (!value || typeof value !== 'object')
		throw new Error('Unexpected outline');
	return Object.entries(value).map(([key, child]) => [
		Number(key.replace('#', '')),
		child,
	]);
}
// One step's record. In a list of IDs there is none, and PHP writes an empty one as []. The site names every
// level it has, so a record without one is broken, and saving it back would drop steps.
function part(record: unknown, name: string): unknown {
	if (record === undefined || (Array.isArray(record) && !record.length))
		return [];
	if (!record || typeof record !== 'object' || !(name in record))
		throw new Error('Unexpected outline');
	// Checked by the next call to children or part.
	return (record as { [level: string]: unknown })[name];
}
// A quiz holds nothing, so its own record has to be empty.
const quizIds = (record: unknown) =>
	children(part(record, 'sfwd-quiz')).map(([id, inside]) => {
		if (inside !== undefined && children(inside).length)
			throw new Error('Unexpected outline');
		return id;
	});

// Reads the reply of the site, so it takes anything.
export function readOutline(value: unknown): Outline {
	if (value === undefined) throw new Error('Unexpected outline');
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
