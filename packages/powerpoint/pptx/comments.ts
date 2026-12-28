import type { Deck } from './deck';
import { isComment } from './deck';
import { CONTENT_TYPE, REL } from './package';
import { paragraphText } from './text';
import type { Element } from './xml';
import {
	below,
	cleanText,
	int,
	kid,
	kids,
	make,
	NS,
	ownerDoc,
	PptxFormatError,
	rootOf,
	setText,
	XML_HEAD,
} from './xml';

export type CommentView = {
	id: string;
	slide: number;
	author: string;
	date?: string;
	text: string;
	/** The comment this one replies to. */
	parentId?: string;
	resolved?: boolean;
};

const MAX_NAME = 200;
const THREADED_AUTHORS_TYPE = 'application/vnd.ms-powerpoint.authors+xml';

// PowerPoint has two kinds of comments: the classic ones, and since 2021
// threaded ones with replies. A deck uses one or the other, so a new comment
// follows what the deck has.

/** Every comment on the given slides, oldest kind first. */
export function listComments(
	deck: Deck,
	slides: { part: string; slide: number }[],
): CommentView[] {
	const names = authors(deck);
	const seen = new Set<string>();
	/** A slide has comments of its own. A file that gives many slides the same ones is read for the first. */
	const isNew = (part: string, type: string) => {
		const comments = deck.pkg.related(part, type);
		if (!comments || seen.has(comments)) return false;
		seen.add(comments);
		return true;
	};
	return slides.flatMap(({ part, slide }) => {
		const found = [
			...(isNew(part, REL.comments)
				? classic(deck, part, slide, names.classic)
				: []),
			...(isNew(part, REL.threadedComments)
				? threaded(deck, part, slide, names.threaded)
				: []),
		];
		// One slide's comments in memory at a time.
		deck.pkg.settle();
		return found;
	});
}

function authors(deck: Deck): {
	classic: Map<string, string>;
	threaded: Map<string, string>;
} {
	const read = (type: string) => {
		const part = deck.pkg.related(deck.pkg.mainPart, type);
		return new Map(
			(part ? kids(rootOf(deck.pkg.xml(part))) : []).map((el) => [
				el.getAttribute('id') ?? '',
				// Repeated with every comment of theirs, so a name no person has is cut.
				(el.getAttribute('name') ?? '').slice(0, MAX_NAME),
			]),
		);
	};
	return {
		classic: read(REL.commentAuthors),
		threaded: read(REL.threadedAuthors),
	};
}

function commentsIn(deck: Deck, part: string, type: string): Element[] {
	const comments = deck.pkg.related(part, type);
	return comments ? kids(rootOf(deck.pkg.xml(comments))).filter(isComment) : [];
}

function classic(
	deck: Deck,
	part: string,
	slide: number,
	names: Map<string, string>,
): CommentView[] {
	return commentsIn(deck, part, REL.comments).map((cm) => {
		const author = cm.getAttribute('authorId') ?? '';
		const date = cm.getAttribute('dt');
		// PowerPoint 2013 keeps a reply's parent in an extension.
		const parent = below(cm, 'p:extLst').flatMap((ext) => {
			const found: Element[] = [];
			const walk = (el: Element) => {
				if (el.localName === 'parentCm') found.push(el);
				for (const child of kids(el)) walk(child);
			};
			walk(ext);
			return found;
		})[0];
		return {
			id: `${author}:${cm.getAttribute('idx') ?? ''}`,
			slide,
			author: names.get(author) ?? '',
			...(date ? { date } : {}),
			text: kid(cm, 'p:text')?.textContent ?? '',
			...(parent
				? {
						parentId: `${parent.getAttribute('authorId')}:${parent.getAttribute('idx')}`,
					}
				: {}),
		};
	});
}

function threaded(
	deck: Deck,
	part: string,
	slide: number,
	names: Map<string, string>,
): CommentView[] {
	const view = (el: Element, parentId?: string): CommentView => {
		const date = el.getAttribute('created');
		const body = kid(el, 'p188:txBody');
		return {
			id: el.getAttribute('id') ?? '',
			slide,
			author: names.get(el.getAttribute('authorId') ?? '') ?? '',
			...(date ? { date } : {}),
			text: body ? kids(body, 'a:p').map(paragraphText).join('\n') : '',
			...(parentId
				? { parentId }
				: { resolved: el.getAttribute('status') === 'resolved' }),
		};
	};
	return commentsIn(deck, part, REL.threadedComments).flatMap((cm) => {
		const replies = kid(cm, 'p188:replyLst');
		return [
			view(cm),
			...(replies ? kids(replies, 'p188:reply') : []).map((reply) =>
				view(reply, cm.getAttribute('id') ?? ''),
			),
		];
	});
}

/** Adds a comment to a slide and returns its id. */
export function addComment(
	deck: Deck,
	part: string,
	input: { comment: string; author: string },
): string {
	const date = new Date().toISOString().replace('Z', '');
	const usesThreads =
		deck.pkg.related(deck.pkg.mainPart, REL.threadedAuthors) !== null ||
		deck
			.slides()
			.some((slide) => deck.pkg.related(slide, REL.threadedComments));
	return usesThreads
		? addThreaded(deck, part, input, date)
		: addClassic(deck, part, input, date);
}

/** A part related to `from`, made with `xml` when the deck has none. */
function ensure(
	deck: Deck,
	from: string,
	type: string,
	like: string,
	xml: string,
	contentType: string,
): string {
	const existing = deck.pkg.related(from, type);
	if (existing) return existing;
	const part = like.includes('/comments/') ? deck.pkg.newName(like) : like;
	deck.pkg.addXml(part, xml, contentType);
	deck.pkg.relate(from, type, part);
	return part;
}

function initials(name: string): string {
	return (
		name
			.split(/\s+/)
			.map((word) => [...word][0]?.toUpperCase() ?? '')
			.join('')
			.slice(0, 3) || 'C'
	);
}

function addClassic(
	deck: Deck,
	part: string,
	input: { comment: string; author: string },
	date: string,
): string {
	const { pkg } = deck;
	const authorsPart = ensure(
		deck,
		pkg.mainPart,
		REL.commentAuthors,
		'ppt/commentAuthors.xml',
		`${XML_HEAD}<p:cmAuthorLst xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p="${NS.p}"/>`,
		CONTENT_TYPE.commentAuthors,
	);
	const list = rootOf(pkg.xml(authorsPart));
	const all = kids(list, 'p:cmAuthor');
	let author = all.find((el) => el.getAttribute('name') === input.author);
	if (!author) {
		author = make(ownerDoc(list), 'p:cmAuthor', {
			id: Math.max(-1, ...all.map((el) => int(el, 'id') ?? 0)) + 1,
			name: input.author,
			initials: initials(input.author),
			lastIdx: 0,
			clrIdx: all.length % 8,
		});
		list.appendChild(author);
	}
	const authorId = author.getAttribute('id') ?? '0';
	// Other programs leave lastIdx behind, so the comments themselves count too.
	const idx =
		Math.max(
			int(author, 'lastIdx') ?? 0,
			...deck
				.slides()
				.flatMap((slide) => commentsIn(deck, slide, REL.comments))
				.filter((cm) => cm.getAttribute('authorId') === authorId)
				.map((cm) => int(cm, 'idx') ?? 0),
		) + 1;
	author.setAttribute('lastIdx', String(idx));
	pkg.touch(authorsPart);
	const commentsPart = ensure(
		deck,
		part,
		REL.comments,
		'ppt/comments/comment1.xml',
		`${XML_HEAD}<p:cmLst xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p="${NS.p}"/>`,
		CONTENT_TYPE.comments,
	);
	const comments = rootOf(pkg.xml(commentsPart));
	const doc = ownerDoc(comments);
	const text = make(doc, 'p:text');
	setText(text, input.comment);
	// Each new marker sits a little below the last, in PowerPoint's 1/576 inch.
	const step = 10 + 100 * kids(comments, 'p:cm').length;
	comments.appendChild(
		make(doc, 'p:cm', { authorId, dt: date, idx }, [
			make(doc, 'p:pos', { x: 10, y: step }),
			text,
		]),
	);
	pkg.touch(commentsPart);
	return `${authorId}:${idx}`;
}

const guid = () => `{${crypto.randomUUID().toUpperCase()}}`;

function addThreaded(
	deck: Deck,
	part: string,
	input: { comment: string; author: string },
	date: string,
): string {
	const { pkg } = deck;
	const authorsPart = ensure(
		deck,
		pkg.mainPart,
		REL.threadedAuthors,
		'ppt/authors.xml',
		`${XML_HEAD}<p188:authorLst xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p188="${NS.p188}"/>`,
		THREADED_AUTHORS_TYPE,
	);
	const list = rootOf(pkg.xml(authorsPart));
	let author = kids(list, 'p188:author').find(
		(el) => el.getAttribute('name') === input.author,
	);
	if (!author) {
		author = make(ownerDoc(list), 'p188:author', {
			id: guid(),
			name: input.author,
			initials: initials(input.author),
			userId: input.author,
			providerId: 'None',
		});
		list.appendChild(author);
		pkg.touch(authorsPart);
	}
	const slideId = below(deck.root, 'p:sldId').find(
		(el) => pkg.target(pkg.mainPart, el.getAttributeNS(NS.r, 'id')) === part,
	);
	if (!slideId) throw new PptxFormatError('That slide is not in the deck.');
	const created = deck.creationId(part);
	const commentsPart = ensure(
		deck,
		part,
		REL.threadedComments,
		'ppt/comments/modernComment1.xml',
		`${XML_HEAD}<p188:cmLst xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p188="${NS.p188}"/>`,
		CONTENT_TYPE.threadedComments,
	);
	const comments = rootOf(pkg.xml(commentsPart));
	const doc = ownerDoc(comments);
	const id = guid();
	comments.appendChild(
		make(
			doc,
			'p188:cm',
			{ id, authorId: author.getAttribute('id') ?? '', created: date },
			[
				make(doc, 'pc:sldMkLst', {}, [
					make(doc, 'pc:docMk'),
					make(doc, 'pc:sldMk', {
						cId: created?.getAttribute('val') ?? 0,
						sldId: slideId.getAttribute('id') ?? '',
					}),
				]),
				make(doc, 'p188:txBody', {}, [
					make(doc, 'a:bodyPr'),
					make(doc, 'a:lstStyle'),
					...cleanText(input.comment)
						.split('\n')
						.map((line) => {
							const t = make(doc, 'a:t');
							setText(t, line);
							return make(doc, 'a:p', {}, [make(doc, 'a:r', {}, [t])]);
						}),
				]),
			],
		),
	);
	pkg.touch(commentsPart);
	return id;
}
