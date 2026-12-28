import type { Raw } from './transport';

// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, Raw>;
export const record = (value: Raw): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const list = (value: Raw) =>
	Array.isArray(value) ? value.map(record) : [];
export const strings = (value: Raw) =>
	Array.isArray(value) ? value.map(String) : [];
export const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

/** Leaves out the fields without a value. */
export function tidy(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, item]) => item !== null && item !== undefined && item !== '')
			.map(([name, item]) => [name, tidy(item)]),
	);
}

/** Frigate counts in seconds since 1970. */
export const iso = (seconds: Raw) =>
	typeof seconds === 'number' && Number.isFinite(seconds) && seconds > 0
		? new Date(seconds * 1000).toISOString()
		: undefined;
export const seconds = (time: Raw) =>
	time === undefined ? undefined : Date.parse(String(time)) / 1000;

const HIDDEN = '[hidden]';
const NAMED =
	/(?:pass(?:word|wd|phrase|code)?|pwd|secret|token|api[_-]?key|access[_-]?key|private[_-]?key|credentials?|authorization|cookie)[\w-]{0,40}(?:\\*["'])?\s{0,3}[:=]/i;
const BEARER = /\b(?:bearer|basic|digest)\s/i;
const EMAIL = /[\w.+-]{1,64}@(?:[a-z\d-]{1,63}\.){1,8}[a-z]{2,24}\b/gi;
/** The place where an address begins, such as rtsp:// or rtspx://. */
const ADDRESS = /(?=\b[a-z][a-z\d]{0,20}:\/\/)/i;
const MOST = 2000;

/** Leaves no more than the host of an address, which begins at from. For some cameras, such as those of UniFi, the path is the key. */
function host(address: string, from = address.indexOf('://') + 3) {
	const [name = ''] = address.slice(from).split(/[/?#]/, 1);
	const end = from + name.length;
	const more = address.slice(end + 1);
	const start = address.slice(0, from);
	// Then a password holds a /, and it is not clear where the host is.
	if (more.includes('@')) return start + HIDDEN;
	const login = name.lastIndexOf('@');
	return `${start}${login < 0 ? name : HIDDEN + name.slice(login)}${address.slice(end, end + 1)}${more && HIDDEN}`;
}

/** Whether an address has a login and a host, and a sign behind it that ends one. */
const whole = (address: string) =>
	/[,;"'`|<>()[\]{}=]$/.test(address.slice(-1)) &&
	/\w/.test(address.slice(address.lastIndexOf('@'))) &&
	address.includes('@');

/** The addresses in a word. */
function addresses(word: string) {
	const found: string[][] = [];
	let last = '';
	for (const part of word.split(ADDRESS)) {
		// A password can look like the begin of an address, as in rtsp://kim:abc://@10.0.0.2.
		if (last.includes('://') && part.includes('@') && !whole(last))
			found.at(-1)?.push(part);
		else found.push([part]);
		last = part;
	}
	return found.map((parts) => parts.join(''));
}

/** Hides what may be secret in an address, also in one that is not written well. */
function bare(word: string) {
	const shown = addresses(word).map((one) => {
		if (one.includes('://')) return host(one);
		const at = one.lastIndexOf('@');
		// Without rtsp:// in front, a login is known by its password, or by the path behind it.
		if (at > 0 && (one.lastIndexOf(':', at) >= 0 || one.includes('/', at)))
			return host(one, 0);
		const values = one.indexOf('?');
		return values >= 0 && values < one.length - 1
			? `${one.slice(0, values + 1)}${HIDDEN}`
			: one;
	});
	return shown.join('').replace(EMAIL, HIDDEN);
}

/**
 * One line of a log. Frigate writes the first password of the user admin into it, the
 * values of a configuration that it could not read, and the addresses of cameras.
 */
export function logLine(line: string) {
	// Colours of a terminal.
	const text = line.replace(/\u001b\[[\d;]{0,20}m/g, '');
	const ends = [NAMED, BEARER, /\bValue\s{0,10}:/]
		.map((words) => words.exec(text))
		.filter((found) => found !== null)
		.map((found) => found.index + found[0].length);
	const end = Math.min(...ends, text.length);
	const shown = text
		.slice(0, end)
		.split(/(\s+)/)
		.map((word) =>
			/^eyJ[\w-]+\./.test(word.replace(/^\W+/, '')) ? HIDDEN : bare(word),
		)
		.join('');
	return `${shown.length > MOST ? `${shown.slice(0, MOST)}...` : shown}${text.slice(end).trim() ? ` ${HIDDEN}` : ''}`;
}

const SCORE = '_score';
const NOT_MODELS = ['sub_label', 'recognized_license_plate', 'top'];

/** What custom classification models said about a detection: the name of the model, and its value. */
export function attributes(value: Raw): Record<string, string> {
	const data = record(value);
	return Object.fromEntries(
		Object.keys(data).flatMap((name) => {
			const model = name.endsWith(SCORE) ? name.slice(0, -SCORE.length) : '';
			const said = data[model];
			return model &&
				!NOT_MODELS.includes(model) &&
				typeof said === 'string' &&
				said
				? [[model, said]]
				: [];
		}),
	);
}

const positive = (value: Raw) =>
	typeof value === 'number' && value > 0 ? value : undefined;

export function event(value: Raw) {
	const one = record(value);
	const data = record(one.data);
	return {
		event_id: one.id,
		camera: one.camera,
		label: one.label,
		sub_label: one.sub_label,
		sub_label_score: data.sub_label_score,
		description: data.description,
		start_time: iso(one.start_time),
		end_time: iso(one.end_time),
		in_progress: one.end_time === null || one.end_time === undefined,
		zones: strings(one.zones),
		type: data.type,
		score: data.score,
		top_score: data.top_score,
		license_plate: data.recognized_license_plate,
		license_plate_score: data.recognized_license_plate_score,
		attributes: attributes(data),
		// Things that were seen on the object, such as a face or the sign of a delivery company.
		parts: [
			...new Set(list(data.attributes).map(({ label }) => String(label))),
		],
		average_speed: positive(data.average_estimated_speed),
		box: Array.isArray(data.box) ? data.box : undefined,
		has_clip: one.has_clip,
		has_snapshot: one.has_snapshot,
		kept: one.retain_indefinitely,
	};
}

export function step(value: Loose) {
	const data = record(value.data);
	return {
		time: iso(value.timestamp),
		event_id: value.source_id,
		camera: value.camera,
		what: value.class_type,
		label: data.label,
		sub_label: Array.isArray(data.sub_label)
			? data.sub_label[0]
			: data.sub_label,
		zones: Array.isArray(data.zones) ? data.zones : undefined,
		attribute: data.attribute,
		score: data.score,
		box: data.box,
	};
}

export function review(value: Raw) {
	const one = record(value);
	const data = record(one.data);
	const {
		title,
		scene,
		shortSummary,
		confidence,
		potential_threat_level,
		other_concerns,
	} = record(data.metadata);
	const said = title ?? scene ?? shortSummary;
	return {
		review_id: one.id,
		camera: one.camera,
		severity: one.severity,
		start_time: iso(one.start_time),
		end_time: iso(one.end_time),
		in_progress: one.end_time === null || one.end_time === undefined,
		reviewed: one.has_been_reviewed,
		labels: strings(data.objects),
		sub_labels: strings(data.sub_labels),
		zones: strings(data.zones),
		sounds: strings(data.audio),
		event_ids: strings(data.detections),
		description:
			said === undefined || said === null
				? undefined
				: {
						title,
						scene,
						short_summary: shortSummary,
						confidence,
						threat_level: potential_threat_level,
						other_concerns,
					},
	};
}

const counts = (value: Raw) => {
	const { total_alert, reviewed_alert, total_detection, reviewed_detection } =
		record(value);
	return {
		alerts: total_alert ?? 0,
		alerts_reviewed: reviewed_alert ?? 0,
		detections: total_detection ?? 0,
		detections_reviewed: reviewed_detection ?? 0,
	};
};
export function reviewCounts(value: Raw) {
	const { last24Hours, ...days } = record(value);
	return {
		last_24_hours: counts(last24Hours),
		days: Object.keys(days)
			.sort()
			.reverse()
			.map((day) => ({ day, ...counts(days[day]) })),
	};
}

export function exported(value: Raw) {
	const one = record(value);
	return {
		export_id: one.id,
		name: one.name,
		camera: one.camera,
		start_time: iso(one.date),
		case_id: one.export_case,
		in_progress: one.in_progress,
	};
}

export function folder(value: Raw) {
	const one = record(value);
	return {
		case_id: one.id,
		name: one.name,
		description: one.description,
		created_at: iso(one.created_at),
		updated_at: iso(one.updated_at),
	};
}

type Switch = {
	feature: string;
	path: readonly string[];
	fixed?: readonly string[];
};
/**
 * Where the configuration has the value of each switch. `fixed` is what the configuration
 * file says: Frigate does not switch on what is off there, and tells nobody.
 */
const SWITCHES: Record<string, Switch> = {
	enabled: {
		feature: 'enabled',
		path: ['enabled'],
		fixed: ['enabled_in_config'],
	},
	detect: { feature: 'detect', path: ['detect', 'enabled'] },
	motion: { feature: 'motion', path: ['motion', 'enabled'] },
	recordings: {
		feature: 'recordings',
		path: ['record', 'enabled'],
		fixed: ['record', 'enabled_in_config'],
	},
	snapshots: { feature: 'snapshots', path: ['snapshots', 'enabled'] },
	audio: {
		feature: 'audio',
		path: ['audio', 'enabled'],
		fixed: ['audio', 'enabled_in_config'],
	},
	audio_transcription: {
		feature: 'audio_transcription',
		path: ['audio_transcription', 'live_enabled'],
		fixed: ['audio_transcription', 'enabled_in_config'],
	},
	notifications: {
		feature: 'notifications',
		path: ['notifications', 'enabled'],
		fixed: ['notifications', 'enabled_in_config'],
	},
	review_alerts: {
		feature: 'review_alerts',
		path: ['review', 'alerts', 'enabled'],
		fixed: ['review', 'alerts', 'enabled_in_config'],
	},
	review_detections: {
		feature: 'review_detections',
		path: ['review', 'detections', 'enabled'],
		fixed: ['review', 'detections', 'enabled_in_config'],
	},
	object_descriptions: {
		feature: 'object_descriptions',
		path: ['objects', 'genai', 'enabled'],
		fixed: ['objects', 'genai', 'enabled_in_config'],
	},
	review_descriptions: {
		feature: 'review_descriptions',
		path: ['review', 'genai', 'enabled'],
		fixed: ['review', 'genai', 'enabled_in_config'],
	},
	ptz_autotracker: {
		feature: 'ptz_autotracker',
		path: ['onvif', 'autotracking', 'enabled'],
		fixed: ['onvif', 'autotracking', 'enabled_in_config'],
	},
	improve_contrast: {
		feature: 'improve_contrast',
		path: ['motion', 'improve_contrast'],
	},
	birdseye: { feature: 'birdseye', path: ['birdseye', 'enabled'] },
	birdseye_mode: { feature: 'birdseye_mode', path: ['birdseye', 'mode'] },
	motion_threshold: {
		feature: 'motion_threshold',
		path: ['motion', 'threshold'],
	},
	motion_contour_area: {
		feature: 'motion_contour_area',
		path: ['motion', 'contour_area'],
	},
};
/** In the order in which they are sent: motion can only go off after detection. */
export const FEATURES = Object.keys(SWITCHES);
const at = (config: Raw, path: readonly string[]) =>
	path.reduce<Raw>((value, name) => record(value)[name], config);

/** The present value of each switch of a camera. */
export const switches = (config: Loose): Loose =>
	Object.fromEntries(
		FEATURES.map((name) => [name, at(config, SWITCHES[name]!.path)]),
	);
/** The switches that the configuration file keeps off. */
export const fixedOff = (config: Loose) =>
	FEATURES.filter((name) => {
		const { fixed } = SWITCHES[name]!;
		return fixed !== undefined && at(config, fixed) !== true;
	});

type Area = {
	name: string;
	friendly_name?: Raw;
	enabled: boolean;
	fixed: boolean;
	labels?: string[];
};
const areas = (value: Raw, labels?: string[]): Area[] =>
	Object.entries(record(value)).map(([name, one]) => {
		const { friendly_name, enabled, enabled_in_config } = record(one);
		return {
			name,
			friendly_name,
			enabled: enabled === true,
			fixed: enabled_in_config !== true,
			labels,
		};
	});

export const KINDS = {
	zone: 'zones',
	motion_mask: 'motion_masks',
	object_mask: 'object_masks',
} as const;
/** The zones and masks of a camera. A mask for objects can hold for all kinds, or for one. */
export function allAreas(config: Loose): Record<keyof typeof KINDS, Area[]> {
	const { mask, filters } = record(config.objects);
	const all = areas(mask);
	for (const [label, filter] of Object.entries(record(filters)))
		for (const one of areas(record(filter).mask, [label])) {
			// Frigate copies the masks for all kinds into each filter.
			if (
				one.name.startsWith('global_') &&
				all.some(({ name }) => `global_${name}` === one.name)
			)
				continue;
			const known = all.find(({ name }) => name === one.name);
			if (!known) all.push(one);
			else if (known.labels) {
				known.labels.push(label);
				known.enabled &&= one.enabled;
				known.fixed ||= one.fixed;
			}
		}
	return {
		zone: areas(config.zones),
		motion_mask: areas(record(config.motion).mask),
		object_mask: all,
	};
}

export const health = (value: Raw) => {
	const one = record(value);
	return {
		online: Number(one.camera_fps) > 0,
		fps: one.camera_fps,
		expected_fps: one.expected_fps,
		skipped_fps: one.skipped_fps,
		detection_fps: one.detection_fps,
		connection_quality: one.connection_quality,
		reconnects_last_hour: one.reconnects_last_hour,
		stalls_last_hour: one.stalls_last_hour,
	};
};

export const camera = (name: string, config: Loose, stats: Raw) => ({
	name,
	friendly_name: config.friendly_name,
	enabled: config.enabled,
	online: health(stats).online,
	detect: record(config.detect).enabled,
	recordings: record(config.record).enabled,
	snapshots: record(config.snapshots).enabled,
	zones: Object.keys(record(config.zones)),
});

const days = (value: Raw) => record(record(value).retain).days;
export function cameraDetails(name: string, config: Loose, stats: Raw) {
	const { width, height, fps } = record(config.detect);
	const { track } = record(config.objects);
	const { alerts, detections } = record(config.review);
	const saved = record(config.record);
	const kinds = allAreas(config);
	const shown = ({ fixed, ...one }: Area) => ({
		...one,
		can_be_switched_on: !fixed,
	});
	return {
		name,
		friendly_name: config.friendly_name,
		health: health(stats),
		settings: switches(config),
		off_in_configuration_file: fixedOff(config),
		zones: kinds.zone.map(shown),
		motion_masks: kinds.motion_mask.map(shown),
		object_masks: kinds.object_mask.map(shown),
		labels: strings(track),
		alert_labels: strings(record(alerts).labels),
		alert_zones: strings(record(alerts).required_zones),
		detection_zones: strings(record(detections).required_zones),
		detect_size: { width, height, fps },
		days_kept: {
			continuous: record(saved.continuous).days,
			motion: record(saved.motion).days,
			alerts: days(saved.alerts),
			detections: days(saved.detections),
			snapshots: record(record(config.snapshots).retain).default,
		},
		profiles: Object.keys(record(config.profiles)),
	};
}

export function stats(value: Raw) {
	const all = record(value);
	const service = record(all.service);
	const load = record(record(all.cpu_usages)['frigate.full_system']);
	const part = (map: Raw) =>
		Object.entries(record(map)).map(
			([name, one]) => ({ name, ...record(one) }) as Loose,
		);
	return {
		version: service.version,
		latest_version: service.latest_version,
		uptime_seconds: service.uptime,
		last_updated: iso(service.last_updated),
		cpu_percent: load.cpu === undefined ? undefined : Number(load.cpu),
		memory_percent: load.mem === undefined ? undefined : Number(load.mem),
		detection_fps: all.detection_fps,
		detectors: part(all.detectors).map(({ name, inference_speed }) => ({
			name,
			inference_ms: inference_speed,
		})),
		gpus: part(all.gpu_usages).map(({ name, gpu, mem }) => ({
			name,
			gpu,
			memory: mem,
		})),
		storage: part(service.storage).map(({ name, total, used, free }) => ({
			path: name,
			total_mb: total,
			used_mb: used,
			free_mb: free,
		})),
		cameras: Object.entries(record(all.cameras)).map(([name, one]) => ({
			name,
			...health(one),
		})),
	};
}
