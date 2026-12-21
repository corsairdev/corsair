import { z } from 'zod';
export function page<O extends z.ZodType>(result: O) {
	return z.object({ result });
}
export type Page<O extends z.ZodType> = ReturnType<typeof page<O>>;

const str = z.string(),
	n = z.number(),
	b = z.boolean(),
	obj = z.looseObject,
	time = z.union([str, n]);
const profile = {
	id: str,
	name: str,
	title: str.nullish(),
	flair: str.nullish(),
	patron: b.optional(),
};
const player = obj(profile);
const perfs = z.record(
	str,
	obj({
		rating: n,
		games: n.optional(),
		prog: n.optional(),
		progress: n.optional(),
		rd: n.optional(),
	}).or(obj({ runs: n, score: n })),
);
export const user = obj({
	id: str,
	username: str,
	title: str.nullish(),
	perfs: perfs.optional(),
	createdAt: time.optional(),
	seenAt: time.optional(),
	url: str.optional(),
	followable: b.optional(),
	following: b.optional(),
	disabled: b.optional(),
	count: obj({
		all: n.optional(),
		rated: n.optional(),
		win: n.optional(),
		loss: n.optional(),
		draw: n.optional(),
	}).optional(),
	profile: obj({
		flag: str.nullish(),
		bio: str.nullish(),
		fideRating: n.nullish(),
	}).optional(),
});
export const preferences = obj({
	prefs: obj({
		theme: str.optional(),
		pieceSet: str.optional(),
		is3d: b.optional(),
	}),
	language: str.optional(),
});
export const kid = obj({ kid: b });
export const status = z.object({
	...profile,
	online: b.optional(),
	playing: b.optional(),
	signal: n.optional(),
	streaming: b.optional(),
});
export const activity = obj({ interval: obj({ start: time, end: time }) });
export const history = obj({
	name: str,
	points: z.array(z.tuple([n, n, n, n])),
});
export const performance = obj({
	user: obj({ name: str }),
	perf: obj({
		glicko: obj({ rating: n, deviation: n }),
		nb: n,
		progress: n.optional(),
	}),
	percentile: n.nullish(),
	rank: n.nullish(),
});
export const autocomplete = z.union([
	str.array(),
	obj({ result: player.array() }),
]);
export const top = obj({ users: user.array() });
export const boards = obj({
	blitz: user.array(),
	rapid: user.array(),
	bullet: user.array(),
}).catchall(user.array());
export const headToHead = obj({ users: z.record(str, n), nbGames: n });
export const streamer = obj({
	...profile,
	stream: obj({ service: str, status: str.nullish() }),
});
export const ok = obj({ ok: z.literal(true) });
export const fide = obj({
	id: n,
	name: str,
	title: str.nullish(),
	year: n.nullish(),
	standard: n.nullish(),
	rapid: n.nullish(),
	blitz: n.nullish(),
	federation: str.nullish(),
});
export const fideRatings = obj({
	standard: n.array(),
	rapid: n.array(),
	blitz: n.array(),
});
function results<S extends z.ZodType>(item: S) {
	return obj({
		currentPage: n,
		maxPerPage: n,
		currentPageResults: item.array(),
		previousPage: n.nullish(),
		nextPage: n.nullish(),
		nbResults: n.optional(),
		nbPages: n.optional(),
	});
}
export const team = obj({
	id: str,
	name: str,
	nbMembers: n,
	open: b,
	description: str.optional(),
	leaders: player.array().optional(),
	joined: b.optional(),
	requested: b.optional(),
});
export const teams = results(team);
export const member = z.union([
	obj({ ...profile, joinedTeamAt: time.optional() }),
	user,
]);
export const request = obj({
	request: obj({
		userId: str,
		teamId: str,
		message: str.nullish(),
		date: time,
	}),
	user,
});
export const updates = obj({
	updates: results(
		obj({ msg: obj({ id: str, team: obj({ id: str, name: str }) }) }),
	),
	subscribed: b.optional(),
});
// Event summaries exclude featured positions and move lists.
const event = {
	id: str,
	createdBy: str.optional(),
	nbPlayers: n,
	startsAt: time,
	status: z.union([str, n]).optional(),
};
export const arena = z.object({
	...event,
	fullName: str,
	minutes: n.optional(),
	isFinished: b.optional(),
	standing: z
		.object({
			page: n,
			players: z.array(z.object({ name: str, rank: n, rating: n, score: n })),
		})
		.optional(),
});
export const swiss = z.object({
	...event,
	name: str,
	round: n,
	nbRounds: n,
	nbOngoing: n.optional(),
});
export const schedule = z.object({
	created: arena.array(),
	started: arena.array(),
	finished: arena.array(),
});
export const standing = z.object({
	rank: n,
	username: str,
	rating: n,
	performance: n.nullish(),
	score: n.optional(),
	points: n.optional(),
	tieBreak: n.optional(),
});
export const participation = z.object({
	tournament: arena,
	player: z.object({ games: n, score: n, rank: n, performance: n.nullish() }),
});
export const teamScores = z.object({
	id: str,
	teams: z.array(z.object({ id: str, rank: n, score: n })),
});
const tour = z.object({
	tour: z.object({
		id: str,
		name: str,
		slug: str.optional(),
		startsAt: time.optional(),
		endsAt: time.optional(),
		dates: z.array(z.int()).min(1).max(2).optional(),
	}),
	round: z
		.object({
			id: str,
			name: str,
			slug: str.optional(),
			ongoing: b.optional(),
			startsAt: z.int().optional(),
			startsAfterPrevious: b.optional(),
			finishedAt: z.int().optional(),
		})
		.nullish(),
});
export const tours = results(tour);
export const broadcasts = z.object({
	active: tour.array(),
	upcoming: tour.array(),
	past: tours,
});
const simul = z.object({
	id: str,
	name: str,
	host: z.object({ ...profile, rating: n.optional() }),
	estimatedStartAt: z.int().optional(),
	startedAt: z.int().optional(),
	finishedAt: z.int().optional(),
});
export const simuls = z.object({
	pending: simul.array().optional(),
	created: simul.array(),
	started: simul.array(),
	finished: simul.array(),
});
