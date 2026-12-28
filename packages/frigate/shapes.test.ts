import {
	allAreas,
	attributes,
	cameraDetails,
	fixedOff,
	iso,
	logLine,
	review,
	reviewCounts,
	stats,
	switches,
	tidy,
} from './shapes';

describe('lines of a log', () => {
	it.each([
		['*** Password: 0a1b2c ***', '*** Password: [hidden]'],
		['User: admin', 'User: admin'],
		[
			'\u001b[32mrtsp://robin:pw@10.0.0.2/live\u001b[0m',
			'rtsp://[hidden]@10.0.0.2/[hidden]',
		],
		[
			'rtsp://robin:p@ss:w/rd@10.0.0.2:554/a?user=x&password=y',
			'rtsp://[hidden] [hidden]',
		],
		[
			'open rtsp://10.0.0.2/live?token=abc failed',
			'open rtsp://10.0.0.2/[hidden] [hidden]',
		],
		// The path is the key, as with the cameras of UniFi.
		[
			'rtspx://192.168.1.1:7441/abcdefghijk',
			'rtspx://192.168.1.1:7441/[hidden]',
		],
		[
			'url="rtsps://192.168.1.1:7441/abcdefghijk?enableSrtp" error=EOF',
			'url="rtsps://192.168.1.1:7441/[hidden] error=EOF',
		],
		['rtmp://10.0.0.2/live/key: refused', 'rtmp://10.0.0.2/[hidden] refused'],
		['srt://10.0.0.2:9000?streamid=key', 'srt://10.0.0.2:9000?[hidden]'],
		[
			'["http://kim:pw@10.0.0.2/flv/key","ffmpeg:rtsp://10.0.0.3/key#video=copy"]',
			'["http://[hidden]@10.0.0.2/[hidden]rtsp://10.0.0.3/[hidden]',
		],
		[
			'http://10.0.0.2/key@part and tapo://cloudpass@10.0.0.4',
			'http://[hidden] and tapo://[hidden]@10.0.0.4',
		],
		[
			'http://127.0.0.1:5001 is up, rtsp://10.0.0.2:554/ too',
			'http://127.0.0.1:5001 is up, rtsp://10.0.0.2:554/ too',
		],
		['robin:pw@10.0.0.2', '[hidden]@10.0.0.2'],
		// The same without rtsp:// in front.
		['robin:pw@10.0.0.2/live/key failed', '[hidden]@10.0.0.2/[hidden] failed'],
		['robin:pw@10.0.0.2:554?key=abc', '[hidden]@10.0.0.2:554?[hidden]'],
		['robin:p/w@10.0.0.2/live/key', '[hidden]'],
		['robin@10.0.0.2/live/key', '[hidden]@10.0.0.2/[hidden]'],
		// A password that looks like the begin of another address.
		['rtsp://robin:abc://@10.0.0.2/live', 'rtsp://[hidden]'],
		['rtsp://robinabc://@10.0.0.2/live', 'rtsp://[hidden]'],
		['rtsp://robin:pw,abc://x@10.0.0.2/live', 'rtsp://[hidden]'],
		['rtsp://robin:p@abc://x@10.0.0.2/live', 'rtsp://[hidden]'],
		[
			'["rtsp://robin:abc://@10.0.0.2/live","rtsp://10.0.0.3/key"]',
			'["rtsp://[hidden]rtsp://10.0.0.3/[hidden]',
		],
		[
			'["rtsp://kim:pw@10.0.0.2/a","rtsp://sam:pw@10.0.0.3/b"]',
			'["rtsp://[hidden]@10.0.0.2/[hidden]rtsp://[hidden]@10.0.0.3/[hidden]',
		],
		['mqtt_password=abc def', 'mqtt_password= [hidden]'],
		['"api_key": "abc"', '"api_key": [hidden]'],
		[
			String.raw`{\"user\":\"bob\",\"password\":\"hunter2\"}`,
			String.raw`{\"user\":\"bob\",\"password\": [hidden]`,
		],
		[String.raw`\"api_key\":\"hunter2\"`, String.raw`\"api_key\": [hidden]`],
		[
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\":\\\"hunter2\\\"}`,
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\": [hidden]`,
		],
		['Authorization: Bearer abc', 'Authorization: [hidden]'],
		['got bearer abc', 'got bearer [hidden]'],
		['Value     : my-secret', 'Value     : [hidden]'],
		['frigate_token=eyJhbGci.eyJz.abc', 'frigate_token= [hidden]'],
		['token eyJhbGci.eyJz.abc x', 'token [hidden] x'],
		[
			'mail kim@example.org about front_door?',
			'mail [hidden] about front_door?',
		],
		['kim.b+x@mail.example.org,sam@example.org', '[hidden],[hidden]'],
		[
			'image frigate@sha256:0a1b and numpy@2.1.0',
			'image frigate@sha256:0a1b and numpy@2.1.0',
		],
		[
			'frigate.app INFO : Capture process started for front_door: 412',
			'frigate.app INFO : Capture process started for front_door: 412',
		],
	])('%s', (line, wanted) => {
		expect(logLine(line).replace(/\s+\[hidden\]$/, ' [hidden]')).toBe(wanted);
	});
	it('cuts a long one, and is quick with an odd one', () => {
		expect(logLine('x'.repeat(5000))).toHaveLength(2003);
		const before = process.cpuUsage();
		for (const odd of [
			'password'.repeat(20_000),
			'\u001b['.repeat(50_000),
			`Value${' '.repeat(100_000)}`,
			`password${'\\'.repeat(200_000)}`,
			'a:@'.repeat(50_000),
			'a://'.repeat(50_000),
			'a://b/@'.repeat(50_000),
			'a-'.repeat(50_000),
			`a://@${'b'.repeat(200_000)}-c://@`,
			'a://@b,'.repeat(50_000),
			`a:@${'/'.repeat(200_000)}`,
		])
			logLine(odd);
		expect(process.cpuUsage(before).user).toBeLessThan(1_500_000);
	});
});

it('leaves out what has no value, but keeps false, 0 and empty lists', () => {
	expect(
		tidy({
			a: null,
			b: undefined,
			c: '',
			d: false,
			e: 0,
			f: [],
			g: { h: null },
		}),
	).toEqual({ d: false, e: 0, f: [], g: {} });
	expect([iso(0), iso(null), iso(1_800_000_000.5)]).toEqual([
		undefined,
		undefined,
		'2027-01-15T08:00:00.500Z',
	]);
});

it('takes only what a model said for an attribute', () => {
	expect(
		attributes({
			clothing: 'red',
			clothing_score: 0.9,
			sub_label: 'Kim',
			sub_label_score: 1,
			recognized_license_plate: 'B',
			recognized_license_plate_score: 1,
			top_score: 0.8,
			helmet: null,
			helmet_score: 0,
			score: 0.8,
		}),
	).toEqual({ clothing: 'red' });
});

describe('zones and masks', () => {
	const both = (enabled: boolean, enabled_in_config = enabled) => ({
		enabled,
		enabled_in_config,
	});
	it('names a mask for all kinds once, and one for two kinds with both', () => {
		const { object_mask } = allAreas({
			objects: {
				mask: { tree: both(true) },
				filters: {
					person: { mask: { global_tree: both(true), street: both(true) } },
					car: { mask: { global_tree: both(true), street: both(false, true) } },
				},
			},
		});
		expect(object_mask).toEqual([
			{
				name: 'tree',
				friendly_name: undefined,
				enabled: true,
				fixed: false,
				labels: undefined,
			},
			{
				name: 'street',
				friendly_name: undefined,
				enabled: false,
				fixed: false,
				labels: ['person', 'car'],
			},
		]);
	});
	it('knows what the configuration file keeps off', () => {
		expect(
			fixedOff({
				enabled_in_config: true,
				record: both(false, true),
				audio: both(false),
			}),
		).not.toContain('recordings');
		expect(
			fixedOff({
				enabled_in_config: true,
				record: both(false, true),
				audio: both(false),
			}),
		).toContain('audio');
		expect(switches({ motion: { threshold: 30 } })).toMatchObject({
			motion_threshold: 30,
			detect: undefined,
		});
	});
	it('can read a camera with hardly any settings', () => {
		expect(tidy(cameraDetails('shed', {}, undefined))).toMatchObject({
			name: 'shed',
			health: { online: false },
			zones: [],
			labels: [],
		});
	});
});

it('gives what the AI model said about an item only when it did', () => {
	expect(
		review({ id: 'x', data: { metadata: null } }).description,
	).toBeUndefined();
	expect(
		tidy(
			review({
				id: 'x',
				data: { metadata: { title: 'A parcel', potential_threat_level: 0 } },
			}),
		),
	).toMatchObject({
		in_progress: true,
		description: { title: 'A parcel', threat_level: 0 },
	});
});

it('puts the newest day first', () => {
	expect(
		reviewCounts({
			last24Hours: { total_alert: 2 },
			'2027-01-01': {},
			'2027-01-02': { total_detection: 5, reviewed_detection: 1 },
		}),
	).toEqual({
		last_24_hours: {
			alerts: 2,
			alerts_reviewed: 0,
			detections: 0,
			detections_reviewed: 0,
		},
		days: [
			{
				day: '2027-01-02',
				alerts: 0,
				alerts_reviewed: 0,
				detections: 5,
				detections_reviewed: 1,
			},
			{
				day: '2027-01-01',
				alerts: 0,
				alerts_reviewed: 0,
				detections: 0,
				detections_reviewed: 0,
			},
		],
	});
});

it('reads the state of a server that has only just started', () => {
	expect(tidy(stats({}))).toEqual({
		detectors: [],
		gpus: [],
		storage: [],
		cameras: [],
	});
});
