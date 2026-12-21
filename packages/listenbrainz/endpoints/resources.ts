import { z } from 'zod';
export function page<O extends z.ZodType>(result: O) {
	return z.object({
		result,
		remaining: z.int().optional(),
		resetIn: z.int().optional(),
	});
}
export type Page<O extends z.ZodType> = ReturnType<typeof page<O>>;

const str = z.string(),
	n = z.number(),
	number = z.union([n, str.regex(/^-?\d+(?:\.\d+)?$/)]),
	obj = z.looseObject;
const payload = <S extends z.ZodType>(value: S) => obj({ payload: value });
export const empty = z.strictObject({ status: z.literal(204) });
export const identity = z.object({
	valid: z.literal(true),
	code: z.literal(200),
	user_name: str.min(1),
});
export const ok = obj({
	status: z.literal('ok'),
	recording_msid: str.nullish(),
});
export const users = obj({
	users: z.array(
		z.union([str, obj({ user_name: str }), obj({ musicbrainz_id: str })]),
	),
});
const track = obj({
	artist_name: str,
	track_name: str,
	release_name: str.nullish(),
	additional_info: obj({
		recording_mbid: str.nullish(),
		release_mbid: str.nullish(),
		artist_mbids: str.array().nullish(),
		duration_ms: number.nullish(),
	}).optional(),
	mbid_mapping: obj({
		recording_mbid: str.nullish(),
		artist_mbids: str.array().nullish(),
	}).nullish(),
});
export const listens = payload(
	obj({
		count: number,
		listens: obj({
			listened_at: number.optional(),
			recording_msid: str.nullish(),
			track_metadata: track,
		}).array(),
		user_id: str.optional(),
		playing_now: z.boolean().optional(),
		latest_listen_ts: number.nullish(),
		oldest_listen_ts: number.nullish(),
	}),
);
export const count = payload(obj({ count: number }));
export const latest = z.object({
	musicbrainz_id: str,
	latest_import: number.nullable(),
	status: str.nullish(),
});
export const following = obj({ user: str, following: str.array() });
export const followers = obj({ user: str, followers: str.array() });
const similar = obj({ user_name: str, similarity: number });
export const similarUsers = payload(similar.array()),
	similarity = payload(similar);
export const services = z.object({ user_name: str, services: str.array() });
export const playlist = obj({
	playlist: obj({
		title: str,
		creator: str.nullish(),
		identifier: str.nullish(),
		annotation: str.nullish(),
		date: str.nullish(),
		track: obj({
			title: str.nullish(),
			identifier: str.array().optional(),
			creator: str.nullish(),
			album: str.nullish(),
			duration: number.nullish(),
		})
			.array()
			.nullish(),
	}),
});
export const playlists = obj({
	count: number,
	offset: number,
	playlist_count: number,
	playlists: playlist.array(),
});
export const created = obj({ status: z.literal('ok'), playlist_mbid: str });
const info = {
	range: str.optional(),
	from_ts: number.nullish(),
	to_ts: number.nullish(),
	last_updated: number.nullish(),
	user_id: str.optional(),
	count: number.optional(),
	offset: number.optional(),
};
const base = {
	listen_count: number,
	artist_name: str,
	artist_mbids: str.array().nullish(),
	release_mbid: str.nullish(),
};
export const artists = payload(
	obj({
		...info,
		artists: obj({
			artist_name: str,
			artist_mbid: str.nullish(),
			listen_count: number,
		}).array(),
		total_artist_count: number.optional(),
	}),
);
export const recordings = payload(
	obj({
		...info,
		recordings: obj({
			...base,
			track_name: str,
			recording_mbid: str.nullish(),
			release_name: str.nullish(),
		}).array(),
		total_recording_count: number.optional(),
	}),
);
export const releases = payload(
	obj({
		...info,
		releases: obj({ ...base, release_name: str.nullish() }).array(),
		total_release_count: number.optional(),
	}),
);
export const releaseGroups = payload(
	obj({
		...info,
		release_groups: obj({
			...base,
			release_group_name: str,
			release_group_mbid: str.nullish(),
		}).array(),
		total_release_group_count: number.optional(),
	}),
);
export const activity = payload(
	obj({
		...info,
		listening_activity: obj({
			time_range: str,
			from_ts: number,
			to_ts: number,
			listen_count: number,
		}).array(),
	}),
);
export const eraActivity = payload(
	obj({
		...info,
		era_activity: obj({ year: number, listen_count: number }).array(),
	}),
);
export const artistMap = payload(
	obj({
		...info,
		artist_map: obj({ country: str, artist_count: number }).array(),
	}),
);
export const artistActivity = payload(
	obj({
		...info,
		artist_activity: obj({
			name: str.optional(),
			artist_name: str.nullish(),
			artist_mbid: str.nullish(),
			listen_count: number,
			albums: obj({ name: str.nullish(), listen_count: number })
				.array()
				.optional(),
		}).array(),
	}),
);
export const evolution = payload(
	obj({
		...info,
		artist_evolution_activity: obj({
			time_unit: str,
			artist_name: str.nullish(),
			artist_mbid: str.nullish(),
			listen_count: number,
		}).array(),
	}),
);
export const daily = payload(
	obj({
		...info,
		daily_activity: z.record(
			str,
			obj({ hour: number, listen_count: number }).array(),
		),
	}),
);
export const listeners = payload(
	obj({
		...info,
		listeners: obj({ user_name: str, listen_count: number }).array(),
		total_listen_count: number.optional(),
	}),
);
export const feedback = obj({
	feedback: obj({
		score: number,
		user_id: z.union([n, str]).optional(),
		recording_mbid: str.nullish(),
		recording_msid: str.nullish(),
		created: number.optional(),
		track_metadata: track.nullish(),
	}).array(),
	offset: number.optional(),
	count: number.optional(),
	total_count: number.optional(),
});
export const recommendations = payload(
	obj({
		mbids: obj({ recording_mbid: str, score: number }).array(),
		count: number,
		total_mbid_count: number,
		offset: number,
	}),
);
export const recommendationFeedback = obj({
	feedback: obj({ recording_mbid: str, rating: str, created: number }).array(),
	count: number,
	offset: number,
	total_count: number,
});
const popularity = {
	total_listen_count: number.nullable(),
	total_user_count: number.nullable(),
};
export const artistsCounts = obj({ ...popularity, artist_mbid: str }).array();
export const recordingsCounts = obj({
	...popularity,
	recording_mbid: str,
}).array();
export const releasesCounts = obj({ ...popularity, release_mbid: str }).array();
export const releaseGroupsCounts = obj({
	...popularity,
	release_group_mbid: str,
}).array();
export const top = obj({
	recording_mbid: str,
	recording_name: str,
	total_listen_count: number,
	artist_name: str.optional(),
});
export const lookup = z.union([
	z.strictObject({}),
	obj({
		artist_credit_name: str,
		artist_mbids: str.array().nullish(),
		recording_mbid: str,
		recording_name: str,
		release_name: str.nullish(),
		release_mbid: str.nullish(),
	}),
]);
export const artistMetadata = obj({
	artist_mbid: str,
	name: str,
	begin_year: number.nullish(),
	area: str.nullish(),
	type: str.nullish(),
});
const details = obj({
	name: str.nullish(),
	mbid: str.nullish(),
	recording_mbid: str.nullish(),
	release_mbid: str.nullish(),
	release_group_mbid: str.nullish(),
});
export const metadata = z.record(
	z.uuid(),
	obj({
		recording: details.nullish(),
		artist: details.nullish(),
		release: details.nullish(),
		release_group: details.nullish(),
		tag: obj({
			recording: z
				.array(obj({ count: number, tag: str.optional() }))
				.optional(),
		}).nullish(),
	}).nullable(),
);
