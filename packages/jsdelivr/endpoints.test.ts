// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { JsDelivrEndpointInputs, JsDelivrOperation } from './index';
import { jsdelivr, jsdelivrEndpointSchemas } from './index';

// Response fixtures use jsDelivr's published v1 OpenAPI examples.

const plugin = jsdelivr();
const {
	jsdelivr: { api },
} = createCorsair({ plugins: [plugin] });
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function run(id: JsDelivrOperation, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
type Example = {
	[K in JsDelivrOperation]: {
		id: K;
		args: JsDelivrEndpointInputs[K];
		method: string;
		url: string;
		reply: unknown;
		expected?: unknown;
		auth: boolean;
	};
}[JsDelivrOperation];
const examples: Example[] = [
	{
		url: 'https://data.jsdelivr.com/v1/packages/npm/jquery',
		reply: {
			type: 'npm',
			name: 'jquery',
			tags: { beta: '3.6.1', latest: '3.6.1' },
			versions: [
				{
					version: '3.6.1',
					links: {
						self: 'https://data.jsdelivr.com/v1/packages/npm/jquery@3.6.1',
						entrypoints:
							'https://data.jsdelivr.com/v1/packages/npm/jquery@3.6.1/entrypoints',
						stats:
							'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.6.1',
					},
				},
				{
					version: '3.6.0',
					links: {
						self: 'https://data.jsdelivr.com/v1/packages/npm/jquery@3.6.0',
						entrypoints:
							'https://data.jsdelivr.com/v1/packages/npm/jquery@3.6.0/entrypoints',
						stats:
							'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.6.0',
					},
				},
			],
			links: {
				stats: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery',
			},
		},
		method: 'GET',
		auth: false,
		id: 'npm.get',
		args: { package: 'jquery' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/npm/jquery/resolved?specifier=3.7.1',
		reply: {
			type: 'npm',
			name: 'jquery',
			version: '2.2.4',
			links: {
				self: 'https://data.jsdelivr.com/v1/packages/npm/jquery@2.2.4',
				entrypoints:
					'https://data.jsdelivr.com/v1/packages/npm/jquery@2.2.4/entrypoints',
				stats: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@2.2.4',
			},
		},
		method: 'GET',
		auth: false,
		id: 'npm.resolve',
		args: { package: 'jquery', specifier: '3.7.1' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/npm/jquery@3.7.1?structure=flat',
		reply: {
			type: 'npm',
			name: 'jquery',
			version: '2.2.1',
			default: '/dist/jquery.min.js',
			files: [
				{
					name: '/dist/jquery.js',
					hash: 'eNcUzO3jsv0XlJLveFEkbB8bA7/CroNpNVk3XpmnwHc=',
					size: 258549,
				},
				{
					name: '/README.md',
					hash: 'dDAW4KVJC79PWRZaShIMialayIp1cX7IVxL3FSr3O4g=',
					size: 1794,
				},
			],
			links: {
				stats: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@2.2.1',
				entrypoints:
					'https://data.jsdelivr.com/v1/packages/npm/jquery@2.2.1/entrypoints',
			},
		},
		method: 'GET',
		auth: false,
		id: 'npm.files',
		args: { package: 'jquery', version: '3.7.1', structure: 'flat' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/npm/jquery@3.7.1/entrypoints',
		reply: {
			entrypoints: { js: { file: '/dist/jquery.min.js', guessed: false } },
		},
		method: 'GET',
		auth: false,
		id: 'npm.entrypoints',
		args: { package: 'jquery', version: '3.7.1' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery?period=week',
		reply: {
			hits: {
				rank: 12,
				typeRank: 8,
				total: 391125652,
				dates: {
					'2022-10-15': 55837846,
					'2022-10-16': 55338508,
					'2022-10-17': 57214095,
					'2022-10-18': 54958178,
					'2022-10-19': 56141707,
					'2022-10-20': 55554972,
					'2022-10-21': 56080346,
				},
				prev: { rank: 11, typeRank: 7, total: 394596626 },
			},
			bandwidth: {
				rank: 14,
				typeRank: 8,
				total: 13814261430272,
				dates: {
					'2022-10-15': 1967179162485,
					'2022-10-16': 1934764912863,
					'2022-10-17': 2033354400453,
					'2022-10-18': 1949298371800,
					'2022-10-19': 1989111366447,
					'2022-10-20': 1971311589445,
					'2022-10-21': 1969241626779,
				},
				prev: { rank: 12, typeRank: 8, total: 13953579906384 },
			},
			links: {
				self: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery?period=week',
				versions:
					'https://data.jsdelivr.com/v1/stats/packages/npm/jquery/versions?period=week',
			},
		},
		method: 'GET',
		auth: false,
		id: 'npm.stats',
		args: { package: 'jquery', period: 'week' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery/versions?period=week&page=1&limit=3',
		reply: [
			{
				type: 'version',
				version: '3.6.0',
				hits: {
					total: 104340391,
					dates: {
						'2022-10-15': 14876209,
						'2022-10-16': 14918710,
						'2022-10-17': 14857650,
						'2022-10-18': 14480282,
						'2022-10-19': 14746639,
						'2022-10-20': 15045700,
						'2022-10-21': 15415201,
					},
				},
				bandwidth: {
					total: 3501550774379,
					dates: {
						'2022-10-15': 502854503736,
						'2022-10-16': 503247991129,
						'2022-10-17': 499509969372,
						'2022-10-18': 485407686287,
						'2022-10-19': 493984194209,
						'2022-10-20': 502396212836,
						'2022-10-21': 514150216810,
					},
				},
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.6.0?period=week',
					files:
						'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.6.0/files?period=week',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'npm.topVersions',
		args: { package: 'jquery', period: 'week', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.7.1?period=week',
		reply: {
			hits: {
				total: 111095,
				dates: {
					'2022-10-15': 15819,
					'2022-10-16': 15319,
					'2022-10-17': 14437,
					'2022-10-18': 15936,
					'2022-10-19': 16318,
					'2022-10-20': 16561,
					'2022-10-21': 16705,
				},
			},
			bandwidth: {
				total: 3621969180,
				dates: {
					'2022-10-15': 513853653,
					'2022-10-16': 503432370,
					'2022-10-17': 466969419,
					'2022-10-18': 522886594,
					'2022-10-19': 533948831,
					'2022-10-20': 541273344,
					'2022-10-21': 539604969,
				},
			},
			links: {
				self: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@2.2.1?period=week',
				files:
					'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@2.2.1/files?period=week',
			},
		},
		method: 'GET',
		auth: false,
		id: 'npm.versionStats',
		args: { package: 'jquery', version: '3.7.1', period: 'week' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@3.7.1/files?period=week&page=1&limit=3',
		reply: [
			{
				name: '/dist/jquery.min.js',
				hits: {
					total: 111047,
					dates: {
						'2022-10-15': 15815,
						'2022-10-16': 15313,
						'2022-10-17': 14425,
						'2022-10-18': 15929,
						'2022-10-19': 16308,
						'2022-10-20': 16559,
						'2022-10-21': 16698,
					},
				},
				bandwidth: {
					total: 3617854047,
					dates: {
						'2022-10-15': 513536933,
						'2022-10-16': 502957519,
						'2022-10-17': 466069773,
						'2022-10-18': 522148981,
						'2022-10-19': 532971501,
						'2022-10-20': 541113496,
						'2022-10-21': 539055844,
					},
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'npm.topFiles',
		args: {
			package: 'jquery',
			version: '3.7.1',
			period: 'week',
			page: 1,
			limit: 3,
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap',
		reply: {
			type: 'gh',
			name: 'twbs/bootstrap',
			tags: {},
			versions: [
				{
					version: '5.2.2',
					links: {
						self: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap@5.2.2',
						stats:
							'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@5.2.2',
					},
				},
				{
					version: '5.2.1',
					links: {
						self: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap@5.2.1',
						stats:
							'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@5.2.1',
					},
				},
			],
			links: {
				stats: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap',
			},
		},
		method: 'GET',
		auth: false,
		id: 'github.get',
		args: { user: 'twbs', repo: 'bootstrap' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap/resolved?specifier=5.3.3',
		reply: {
			type: 'gh',
			name: 'twbs/bootstrap',
			version: '5.2.2',
			links: {
				self: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap@5.2.2',
				stats:
					'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@5.2.2',
			},
		},
		method: 'GET',
		auth: false,
		id: 'github.resolve',
		args: { user: 'twbs', repo: 'bootstrap', specifier: '5.3.3' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/packages/gh/twbs/bootstrap@5.3.3?structure=flat',
		reply: {
			type: 'gh',
			name: 'twbs/bootstrap',
			version: '2.2.1',
			default: null,
			files: [
				{
					name: '/img/glyphicons-halflings.png',
					hash: '2Z4/oyxkEDLwgUmRSyjC3GrPLsYvcJh/Ilnqu/p/wN4=',
					size: 12799,
				},
				{
					name: '/README.md',
					hash: 'thpBIpeGxhNkVzLrOXmdBR8ReuuXauxF37X1AwA6t0E=',
					size: 4017,
				},
			],
			links: {
				stats:
					'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@2.2.1',
			},
		},
		method: 'GET',
		auth: false,
		id: 'github.files',
		args: {
			user: 'twbs',
			repo: 'bootstrap',
			version: '5.3.3',
			structure: 'flat',
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap?period=week',
		reply: {
			hits: {
				rank: 817,
				typeRank: 273,
				total: 2077449,
				dates: {
					'2022-10-15': 311693,
					'2022-10-16': 334698,
					'2022-10-17': 283700,
					'2022-10-18': 266822,
					'2022-10-19': 263361,
					'2022-10-20': 319285,
					'2022-10-21': 297890,
				},
				prev: { rank: 819, typeRank: 269, total: 2038555 },
			},
			bandwidth: {
				rank: 1174,
				typeRank: 608,
				total: 33431191086,
				dates: {
					'2022-10-15': 5148082281,
					'2022-10-16': 5449361001,
					'2022-10-17': 4642068503,
					'2022-10-18': 4460342994,
					'2022-10-19': 4497136347,
					'2022-10-20': 4590028290,
					'2022-10-21': 4644171670,
				},
				prev: { rank: 1160, typeRank: 607, total: 34557768886 },
			},
			links: {
				self: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap?period=week',
				versions:
					'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap/versions?period=week',
			},
		},
		method: 'GET',
		auth: false,
		id: 'github.stats',
		args: { user: 'twbs', repo: 'bootstrap', period: 'week' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap/versions?period=week&page=1&limit=3',
		reply: [
			{
				type: 'version',
				version: '3.3.7',
				hits: {
					total: 1151861,
					dates: {
						'2022-10-15': 195449,
						'2022-10-16': 202512,
						'2022-10-17': 151396,
						'2022-10-18': 147114,
						'2022-10-19': 152232,
						'2022-10-20': 151406,
						'2022-10-21': 151752,
					},
				},
				bandwidth: {
					total: 15380230133,
					dates: {
						'2022-10-15': 2716576082,
						'2022-10-16': 2853275668,
						'2022-10-17': 1958465183,
						'2022-10-18': 1883115991,
						'2022-10-19': 1987523165,
						'2022-10-20': 1933111899,
						'2022-10-21': 2048162145,
					},
				},
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@3.3.7?period=week',
					files:
						'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@3.3.7/files?period=week',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'github.topVersions',
		args: {
			user: 'twbs',
			repo: 'bootstrap',
			period: 'week',
			page: 1,
			limit: 3,
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@5.3.3?period=week',
		reply: {
			hits: {
				total: 0,
				dates: {
					'2022-10-15': 0,
					'2022-10-16': 0,
					'2022-10-17': 0,
					'2022-10-18': 0,
					'2022-10-19': 0,
					'2022-10-20': 0,
					'2022-10-21': 0,
				},
			},
			bandwidth: {
				total: 0,
				dates: {
					'2022-10-15': 0,
					'2022-10-16': 0,
					'2022-10-17': 0,
					'2022-10-18': 0,
					'2022-10-19': 0,
					'2022-10-20': 0,
					'2022-10-21': 0,
				},
			},
			links: {
				self: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@2.2.1?period=week',
				files:
					'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@2.2.1/files?period=week',
			},
		},
		method: 'GET',
		auth: false,
		id: 'github.versionStats',
		args: { user: 'twbs', repo: 'bootstrap', version: '5.3.3', period: 'week' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@5.3.3/files?period=week&page=1&limit=3',
		reply: [
			{
				name: '/js/bootstrap-carousel.min.js',
				hits: {
					total: 134,
					dates: {
						'2022-10-15': 28,
						'2022-10-16': 12,
						'2022-10-17': 16,
						'2022-10-18': 34,
						'2022-10-19': 18,
						'2022-10-20': 14,
						'2022-10-21': 12,
					},
				},
				bandwidth: {
					total: 599978,
					dates: {
						'2022-10-15': 124012,
						'2022-10-16': 55282,
						'2022-10-17': 73670,
						'2022-10-18': 151462,
						'2022-10-19': 82890,
						'2022-10-20': 59728,
						'2022-10-21': 52934,
					},
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'github.topFiles',
		args: {
			user: 'twbs',
			repo: 'bootstrap',
			version: '5.3.3',
			period: 'week',
			page: 1,
			limit: 3,
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/periods?page=1&limit=3',
		reply: [
			{
				period: '2022-03',
				periodType: 's-month',
				links: {
					browsers:
						'https://data.jsdelivr.com/v1/stats/browsers?period=2022-03',
					network: 'https://data.jsdelivr.com/v1/stats/network?period=2022-03',
					packages:
						'https://data.jsdelivr.com/v1/stats/packages?period=2022-03',
					platforms:
						'https://data.jsdelivr.com/v1/stats/platforms?period=2022-03',
					proxies:
						'https://data.jsdelivr.com/v1/stats/proxies/{name}?period=2022-03',
				},
			},
			{
				period: '2022-02',
				periodType: 's-month',
				links: {
					network: 'https://data.jsdelivr.com/v1/stats/network?period=2022-02',
					packages:
						'https://data.jsdelivr.com/v1/stats/packages?period=2022-02',
					proxies:
						'https://data.jsdelivr.com/v1/stats/proxies/{name}?period=2022-02',
				},
			},
			{
				period: '2022-01',
				periodType: 's-month',
				links: {
					network: 'https://data.jsdelivr.com/v1/stats/network?period=2022-01',
					packages:
						'https://data.jsdelivr.com/v1/stats/packages?period=2022-01',
					proxies:
						'https://data.jsdelivr.com/v1/stats/proxies/{name}?period=2022-01',
				},
			},
			{
				period: '2021',
				periodType: 's-year',
				links: {
					network: 'https://data.jsdelivr.com/v1/stats/network?period=2021',
					packages: 'https://data.jsdelivr.com/v1/stats/packages?period=2021',
					proxies:
						'https://data.jsdelivr.com/v1/stats/proxies/{name}?period=2021',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'stats.periods',
		args: { page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/packages?period=week&page=1&limit=3',
		reply: [
			{
				type: 'gh',
				name: 'prebid/currency-file',
				hits: 5383263850,
				bandwidth: 9421801565730,
				prev: { hits: 5320563477, bandwidth: 9262933914958 },
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/gh/prebid/currency-file?period=week',
					versions:
						'https://data.jsdelivr.com/v1/stats/packages/gh/prebid/currency-file/versions?period=week',
				},
			},
			{
				type: 'npm',
				name: 'prebid-universal-creative',
				hits: 2060705889,
				bandwidth: 18652589467183,
				prev: { hits: 2023986926, bandwidth: 18246267828070 },
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/npm/prebid-universal-creative?period=week',
					versions:
						'https://data.jsdelivr.com/v1/stats/packages/npm/prebid-universal-creative/versions?period=week',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'stats.packages',
		args: { period: 'week', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/network?period=day',
		reply: {
			hits: {
				total: 5236807991,
				providers: [
					{
						code: 'CF',
						name: 'Cloudflare',
						total: 3509781800,
						dates: { '2022-10-23': { total: 3509781800 } },
						prev: { total: 3437754799 },
					},
				],
				prev: { total: 5158940426 },
			},
			bandwidth: {
				total: 204537754976314,
				providers: [
					{
						code: 'CF',
						name: 'Cloudflare',
						total: 146452745277697,
						dates: { '2022-10-23': { total: 146452745277697 } },
						prev: { total: 139211612004975 },
					},
				],
				prev: { total: 198629311655708 },
			},
		},
		method: 'GET',
		auth: false,
		id: 'network.overview',
		args: { period: 'day' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/network/content?period=day',
		reply: {
			hits: {
				total: 5236810375,
				packages: {
					total: 5067685353,
					dates: { '2022-10-23': { total: 5067685353 } },
					prev: { total: 4993550683 },
				},
				proxies: {
					total: 135237495,
					dates: { '2022-10-23': { total: 135237495 } },
					prev: { total: 133491234 },
				},
				other: {
					total: 33887527,
					dates: { '2022-10-23': { total: 33887527 } },
					prev: { total: 31900761 },
				},
				prev: { total: 5158942678 },
			},
			bandwidth: {
				total: 204537758715384,
				packages: {
					total: 195505252690783,
					dates: { '2022-10-23': { total: 195505252690783 } },
					prev: { total: 190014119098992 },
				},
				proxies: {
					total: 1911013174714,
					dates: { '2022-10-23': { total: 1911013174714 } },
					prev: { total: 1779181827857 },
				},
				other: {
					total: 7121492849887,
					dates: { '2022-10-23': { total: 7121492849887 } },
					prev: { total: 6836013276124 },
				},
				prev: { total: 198629314202973 },
			},
		},
		method: 'GET',
		auth: false,
		id: 'network.content',
		args: { period: 'day' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/network/countries?period=day',
		reply: {
			hits: {
				total: 37199989390,
				countries: [
					{
						code: 'PL',
						name: 'Poland',
						total: 676857172,
						providers: [{ code: 'CF', name: 'Cloudflare', total: 617283578 }],
						prev: { total: 670350408 },
					},
				],
				prev: { total: 37169818190 },
			},
			bandwidth: {
				total: 1436261193038398,
				countries: [
					{
						code: 'PL',
						name: 'Poland',
						total: 14859574455734,
						providers: [
							{ code: 'CF', name: 'Cloudflare', total: 13651650238655 },
						],
						prev: { total: 670350408 },
					},
				],
				prev: { total: 37169818190 },
			},
		},
		method: 'GET',
		auth: false,
		id: 'network.countries',
		args: { period: 'day' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Chrome',
				share: 59.13,
				prev: { share: 59.92 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/countries',
					platforms:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/platforms',
					versions:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions',
				},
			},
			{
				name: 'Safari',
				share: 22.69,
				prev: { share: 22.12 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Safari/countries',
					platforms:
						'https://data.jsdelivr.com/v1/stats/browsers/Safari/platforms',
					versions:
						'https://data.jsdelivr.com/v1/stats/browsers/Safari/versions',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.list',
		args: { period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers/versions?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Chrome',
				version: '105',
				share: 30.32,
				prev: { share: 0.08 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions/105/countries',
				},
			},
			{
				name: 'Chrome',
				version: '104',
				share: 11.94,
				prev: { share: 26.87 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions/104/countries',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.versions',
		args: { period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers/Chrome/countries?period=s-month&page=1&limit=3',
		reply: [
			{
				country: 'GS',
				share: 98.38,
				prev: { share: 95.79 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=GS',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=GS',
				},
			},
			{
				country: 'BD',
				share: 86.55,
				prev: { share: 86.51 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=BD',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=BD',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.countries',
		args: { name: 'Chrome', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers/Chrome/platforms?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Windows',
				share: 53.75,
				prev: { share: 43.11 },
				links: {
					browsers:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/browsers',
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/countries',
					versions:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/versions',
				},
			},
			{
				name: 'Android',
				share: 42.12,
				prev: { share: 48.99 },
				links: {
					browsers:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/browsers',
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/countries',
					versions:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/versions',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.platforms',
		args: { name: 'Chrome', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions?period=s-month&page=1&limit=3',
		reply: [
			{
				version: '105',
				share: 30.32,
				prev: { share: 0.08 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions/105/countries',
				},
			},
			{
				version: '104',
				share: 11.94,
				prev: { share: 26.87 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions/104/countries',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.releases',
		args: { name: 'Chrome', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions/131/countries?period=s-month&page=1&limit=3',
		reply: [
			{
				country: 'CO',
				share: 51.29,
				prev: { share: 0.09 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=CO',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=CO',
				},
			},
			{
				country: 'EC',
				share: 50.17,
				prev: { share: 0.1 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=EC',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=EC',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'browsers.releaseCountries',
		args: {
			name: 'Chrome',
			version: '131',
			period: 's-month',
			page: 1,
			limit: 3,
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Android',
				share: 40.12,
				prev: { share: 40.33 },
				links: {
					browsers:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/browsers',
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/countries',
					versions:
						'https://data.jsdelivr.com/v1/stats/platforms/Android/versions',
				},
			},
			{
				name: 'Windows',
				share: 25.16,
				prev: { share: 24.51 },
				links: {
					browsers:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/browsers',
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/countries',
					versions:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/versions',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.list',
		args: { period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms/versions?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Windows',
				version: '10',
				versionName: '',
				share: 21.13,
				prev: { share: 20.22 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/Windows/versions/10/countries',
				},
			},
			{
				name: 'macOS',
				version: '10.15',
				versionName: 'Catalina',
				share: 4.74,
				prev: { share: 4.39 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/macOS/versions/10.15/countries',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.versions',
		args: { period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms/Windows/countries?period=s-month&page=1&limit=3',
		reply: [
			{
				country: 'PN',
				share: 79.64,
				prev: { share: 61.22 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=PN',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=PN',
				},
			},
			{
				country: 'VA',
				share: 69.19,
				prev: { share: 68.13 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=VA',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=VA',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.countries',
		args: { name: 'Windows', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms/Windows/browsers?period=s-month&page=1&limit=3',
		reply: [
			{
				name: 'Chrome',
				share: 80.84,
				prev: { share: 76.01 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/countries',
					platforms:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/platforms',
					versions:
						'https://data.jsdelivr.com/v1/stats/browsers/Chrome/versions',
				},
			},
			{
				name: 'Microsoft Edge',
				share: 9.4,
				prev: { share: 7.58 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/browsers/Microsoft%20Edge/countries',
					platforms:
						'https://data.jsdelivr.com/v1/stats/browsers/Microsoft%20Edge/platforms',
					versions:
						'https://data.jsdelivr.com/v1/stats/browsers/Microsoft%20Edge/versions',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.browsers',
		args: { name: 'Windows', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms/Windows/versions?period=s-month&page=1&limit=3',
		reply: [
			{
				version: '10.15',
				versionName: 'Catalina',
				share: 4.74,
				prev: { share: 4.39 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/macOS/versions/10.15/countries',
				},
			},
			{
				version: '10.14',
				versionName: 'Mojave',
				share: 0.37,
				prev: { share: 0.33 },
				links: {
					countries:
						'https://data.jsdelivr.com/v1/stats/platforms/macOS/versions/10.14/countries',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.releases',
		args: { name: 'Windows', period: 's-month', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/platforms/Windows/versions/10/countries?period=s-month&page=1&limit=3',
		reply: [
			{
				country: 'PN',
				share: 65.33,
				prev: { share: 30.79 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=PN',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=PN',
				},
			},
			{
				country: 'LS',
				share: 63.36,
				prev: { share: 27.65 },
				links: {
					browsers: 'https://data.jsdelivr.com/v1/stats/browsers?country=LS',
					platforms: 'https://data.jsdelivr.com/v1/stats/platforms?country=LS',
				},
			},
		],
		method: 'GET',
		auth: false,
		id: 'platforms.releaseCountries',
		args: {
			name: 'Windows',
			version: '10',
			period: 's-month',
			page: 1,
			limit: 3,
		},
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/proxies/cocoa?period=week',
		reply: {
			hits: {
				total: 501974973,
				dates: {
					'2022-10-18': 94023831,
					'2022-10-19': 99855963,
					'2022-10-20': 96454369,
					'2022-10-21': 88777244,
					'2022-10-22': 18647264,
					'2022-10-23': 20868989,
					'2022-10-24': 83347313,
				},
				prev: { total: 505414658 },
			},
			bandwidth: {
				total: 830708341009,
				dates: {
					'2022-10-18': 167445787621,
					'2022-10-19': 173491229423,
					'2022-10-20': 168976602219,
					'2022-10-21': 147140856970,
					'2022-10-22': 23661278859,
					'2022-10-23': 27455033406,
					'2022-10-24': 122537552511,
				},
				prev: { total: 842658445699 },
			},
			links: {
				files:
					'https://data.jsdelivr.com/v1/stats/proxies/cocoa/files?period=week',
			},
		},
		method: 'GET',
		auth: false,
		id: 'proxies.stats',
		args: { name: 'cocoa', period: 'week' },
	},
	{
		url: 'https://data.jsdelivr.com/v1/stats/proxies/cocoa/files?period=week&page=1&limit=3',
		reply: [
			{
				name: '/Specs/8/b/d/FirebaseCore/10.0.0/FirebaseCore.podspec.json',
				hits: { total: 189895 },
				bandwidth: { total: 365643085 },
			},
			{
				name: '/Specs/0/8/4/GoogleUtilities/7.8.0/GoogleUtilities.podspec.json',
				hits: { total: 188103 },
				bandwidth: { total: 388346532 },
			},
		],
		method: 'GET',
		auth: false,
		id: 'proxies.topFiles',
		args: { name: 'cocoa', period: 'week', page: 1, limit: 3 },
	},
	{
		url: 'https://data.jsdelivr.com/v1/lookup/hash/87083882cc6015984eb0411a99d3981817f5dc5c90ba24f0940420c5548d82de',
		reply: {
			type: 'npm',
			name: 'jquery',
			version: '3.2.1',
			file: '/dist/jquery.min.js',
		},
		method: 'GET',
		auth: false,
		id: 'files.lookup',
		args: {
			hash: '87083882cc6015984eb0411a99d3981817f5dc5c90ba24f0940420c5548d82de',
		},
	},
];
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());
it('covers the entire registry and every documented input', () => {
	const names = Object.keys(jsdelivrEndpointSchemas).sort();
	expect(plugin.keyBuilder).toBeUndefined();
	expect(examples.map((a) => a.id).sort()).toEqual(names);
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<JsDelivrOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const a of examples)
		expect(
			jsdelivrEndpointSchemas[a.id].input.safeParse(docs.apiExamples[a.id].args)
				.success,
		).toBe(true);
});
it.each(examples)(
	'$id uses the correct route and validates registry metadata',
	async (c) => {
		const f = mock().mockResolvedValueOnce(Response.json(c.reply));
		await expect(run(c.id, c.args)).resolves.toEqual(c.expected ?? c.reply);
		expect(f).toHaveBeenCalledTimes(1);
		const [url, init] = f.mock.calls[0]!;
		expect(url).toBe(c.url);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(c.auth ? 'fixture' : null);
		expect(headers.get('User-Agent')).toContain('Corsair-');
	},
);
it.each(examples)('$id rejects malformed success data', async (c) => {
	const f = mock().mockResolvedValueOnce(Response.json(null));
	await expect(run(c.id, c.args)).rejects.toThrow();
	expect(f).toHaveBeenCalledTimes(1);
});
it('rejects unsafe inputs before opening a request', async () => {
	const f = mock();
	await expect(run('npm.get', { package: '@scope/../x' })).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it.each([302, 404, 429, 503])(
	'does not replay or leak a %i response',
	async (status) => {
		const f = mock().mockResolvedValueOnce(
			new Response('PRIVATE DATA', {
				status,
				headers: {
					'retry-after': '120',
					location: 'https://example.org/redirect',
				},
			}),
		);
		const err = await run('npm.get', { package: 'jquery' }).catch(
			(e: unknown) => e,
		);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(String(err) + JSON.stringify(err)).not.toContain('PRIVATE DATA');
		expect(f).toHaveBeenCalledTimes(1);
		if (status === 429) {
			expect(errorHandlers.RATE_LIMIT_ERROR.match(err as Error)).toBe(true);
			expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		}
	},
);
it('masks malformed JSON and transport errors', async () => {
	mock()
		.mockResolvedValueOnce(new Response('PRIVATE DATA'))
		.mockRejectedValueOnce(new Error('PRIVATE DATA'));
	await expect(run('npm.get', { package: 'jquery' })).rejects.toThrow(
		/Invalid/,
	);
	await expect(run('npm.get', { package: 'jquery' })).rejects.toThrow(
		/Could not reach/,
	);
});

it('also accepts scoped packages, file trees and no-match responses from the v1 spec', () => {
	const extra: { id: JsDelivrOperation; response: unknown }[] = [
		{
			id: 'github.resolve',
			response: {
				type: 'gh',
				name: 'twbs/bootstrap',
				version: null,
				links: {},
			},
		},
		{
			id: 'github.files',
			response: {
				type: 'gh',
				name: 'twbs/bootstrap',
				version: '2.2.1',
				default: null,
				files: [
					{
						type: 'directory',
						name: 'img',
						files: [
							{
								type: 'file',
								name: 'glyphicons-halflings.png',
								hash: '2Z4/oyxkEDLwgUmRSyjC3GrPLsYvcJh/Ilnqu/p/wN4=',
								size: 12799,
							},
						],
					},
					{
						type: 'file',
						name: 'README.md',
						hash: 'thpBIpeGxhNkVzLrOXmdBR8ReuuXauxF37X1AwA6t0E=',
						size: 4017,
					},
				],
				links: {
					stats:
						'https://data.jsdelivr.com/v1/stats/packages/gh/twbs/bootstrap@2.2.1',
				},
			},
		},
		{
			id: 'npm.get',
			response: {
				type: 'npm',
				name: '@popperjs/core',
				tags: { latest: '2.11.6' },
				versions: [
					{
						version: '2.11.6',
						links: {
							self: 'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.11.6',
							entrypoints:
								'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.11.6/entrypoints',
							stats:
								'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.11.6',
						},
					},
					{
						version: '2.11.5',
						links: {
							self: 'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.11.5',
							entrypoints:
								'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.11.5/entrypoints',
							stats:
								'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.11.5',
						},
					},
				],
				links: {
					stats:
						'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core',
				},
			},
		},
		{
			id: 'npm.resolve',
			response: { type: 'npm', name: 'jquery', version: null, links: {} },
		},
		{
			id: 'npm.resolve',
			response: {
				type: 'npm',
				name: '@popperjs/core',
				version: '2.2.3',
				links: {
					self: 'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.2.3',
					entrypoints:
						'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.2.3/entrypoints',
					stats:
						'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.2.3',
				},
			},
		},
		{
			id: 'npm.resolve',
			response: {
				type: 'npm',
				name: '@popperjs/core',
				version: null,
				links: {},
			},
		},
		{
			id: 'npm.files',
			response: {
				type: 'npm',
				name: 'jquery',
				version: '2.2.1',
				default: '/dist/jquery.min.js',
				files: [
					{
						type: 'directory',
						name: 'dist',
						files: [
							{
								type: 'file',
								name: 'jquery.js',
								hash: 'eNcUzO3jsv0XlJLveFEkbB8bA7/CroNpNVk3XpmnwHc=',
								size: 258549,
							},
						],
					},
					{
						type: 'file',
						name: 'README.md',
						hash: 'dDAW4KVJC79PWRZaShIMialayIp1cX7IVxL3FSr3O4g=',
						size: 1794,
					},
				],
				links: {
					stats: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery@2.2.1',
					entrypoints:
						'https://data.jsdelivr.com/v1/packages/npm/jquery@2.2.1/entrypoints',
				},
			},
		},
		{
			id: 'npm.files',
			response: {
				type: 'npm',
				name: '@popperjs/core',
				version: '2.2.1',
				default: '/dist/cjs/popper.min.js',
				files: [
					{
						type: 'directory',
						name: 'dist',
						files: [
							{
								type: 'directory',
								name: 'umd',
								files: [
									{
										type: 'file',
										name: 'popper.js',
										hash: 'zbwpmNIy7sbBONeMvSVMIXmJsqIhqnTi1A4YgapOgwA=',
										size: 60568,
									},
								],
							},
						],
					},
					{
						type: 'file',
						name: 'README.md',
						hash: 'mIdfA921f1MkxXhmCKaJ+Y59puSj97J9dzPKoOVoMpY=',
						size: 12373,
					},
				],
				links: {
					stats:
						'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.2.1',
					entrypoints:
						'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.2.1/entrypoints',
				},
			},
		},
		{
			id: 'npm.files',
			response: {
				type: 'npm',
				name: '@popperjs/core',
				version: '2.2.1',
				default: '/dist/cjs/popper.min.js',
				files: [
					{
						name: '/dist/umd/popper.js',
						hash: 'zbwpmNIy7sbBONeMvSVMIXmJsqIhqnTi1A4YgapOgwA=',
						size: 60568,
					},
					{
						name: '/README.md',
						hash: 'mIdfA921f1MkxXhmCKaJ+Y59puSj97J9dzPKoOVoMpY=',
						size: 12373,
					},
				],
				links: {
					stats:
						'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.2.1',
					entrypoints:
						'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core@2.2.1/entrypoints',
				},
			},
		},
		{
			id: 'npm.entrypoints',
			response: {
				entrypoints: { js: { file: '/dist/umd/popper.min.js', guessed: true } },
			},
		},
		{
			id: 'npm.stats',
			response: {
				hits: {
					rank: 12,
					typeRank: 8,
					total: 391125652,
					dates: {
						'2022-10-15': 55837846,
						'2022-10-16': 55338508,
						'2022-10-17': 57214095,
						'2022-10-18': 54958178,
						'2022-10-19': 56141707,
						'2022-10-20': 55554972,
						'2022-10-21': 56080346,
					},
					prev: { rank: 11, typeRank: 7, total: 394596626 },
				},
				bandwidth: {
					rank: 14,
					typeRank: 8,
					total: 13814261430272,
					dates: {
						'2022-10-15': 1967179162485,
						'2022-10-16': 1934764912863,
						'2022-10-17': 2033354400453,
						'2022-10-18': 1949298371800,
						'2022-10-19': 1989111366447,
						'2022-10-20': 1971311589445,
						'2022-10-21': 1969241626779,
					},
					prev: { rank: 12, typeRank: 8, total: 13953579906384 },
				},
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/npm/jquery?period=week',
					versions:
						'https://data.jsdelivr.com/v1/stats/packages/npm/jquery/versions?period=week',
				},
			},
		},
		{
			id: 'npm.topVersions',
			response: [
				{
					type: 'version',
					version: '2.9.2',
					hits: {
						total: 18603551,
						dates: {
							'2022-10-15': 2392472,
							'2022-10-16': 2203952,
							'2022-10-17': 2808902,
							'2022-10-18': 2913953,
							'2022-10-19': 2900852,
							'2022-10-20': 2755628,
							'2022-10-21': 2627792,
						},
					},
					bandwidth: {
						total: 169134241165,
						dates: {
							'2022-10-15': 20296860206,
							'2022-10-16': 18320250509,
							'2022-10-17': 26257370945,
							'2022-10-18': 27116370898,
							'2022-10-19': 27096903718,
							'2022-10-20': 26144952955,
							'2022-10-21': 23901531934,
						},
					},
					links: {
						self: 'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.9.2?period=week',
						files:
							'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.9.2/files?period=week',
					},
				},
			],
		},
		{
			id: 'npm.versionStats',
			response: {
				hits: {
					total: 24,
					dates: {
						'2022-10-15': 0,
						'2022-10-16': 0,
						'2022-10-17': 0,
						'2022-10-18': 0,
						'2022-10-19': 24,
						'2022-10-20': 0,
						'2022-10-21': 0,
					},
				},
				bandwidth: {
					total: 355871,
					dates: {
						'2022-10-15': 0,
						'2022-10-16': 0,
						'2022-10-17': 0,
						'2022-10-18': 0,
						'2022-10-19': 355871,
						'2022-10-20': 0,
						'2022-10-21': 0,
					},
				},
				links: {
					self: 'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.2.1?period=week',
					files:
						'https://data.jsdelivr.com/v1/stats/packages/npm/@popperjs/core@2.2.1/files?period=week',
				},
			},
		},
		{
			id: 'npm.topFiles',
			response: [
				{
					name: '/dist/umd/popper.min.js',
					hits: {
						total: 13,
						dates: {
							'2022-10-15': 0,
							'2022-10-16': 0,
							'2022-10-17': 0,
							'2022-10-18': 0,
							'2022-10-19': 13,
							'2022-10-20': 0,
							'2022-10-21': 0,
						},
					},
					bandwidth: {
						total: 78968,
						dates: {
							'2022-10-15': 0,
							'2022-10-16': 0,
							'2022-10-17': 0,
							'2022-10-18': 0,
							'2022-10-19': 78968,
							'2022-10-20': 0,
							'2022-10-21': 0,
						},
					},
				},
			],
		},
	];
	for (const example of extra)
		expect(
			jsdelivrEndpointSchemas[example.id].output.safeParse(example.response)
				.success,
		).toBe(true);
});
it('supports scoped package names and encodes semver ranges once', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({
			type: 'npm',
			name: '@popperjs/core',
			version: null,
			links: {},
		}),
	);
	const data = await api.npm.resolve({
		package: '@popperjs/core',
		specifier: '^2.0.0',
	});
	expect(data.version).toBeNull();
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://data.jsdelivr.com/v1/packages/npm/@popperjs/core/resolved?specifier=%5E2.0.0',
	);
});
it('guards period and location filters before calling the provider', async () => {
	const f = mock();
	await expect(api.browsers.list({ period: 'day' })).rejects.toThrow();
	await expect(
		api.network.overview({ country: 'DE', continent: 'EU' }),
	).rejects.toThrow();
	await expect(api.github.get({ user: 'twbs', repo: '..' })).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});

it('rejects an unexpected registry origin before connecting', async () => {
	const { get } = await import('./client');
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('should not reach transport'));
	try {
		await expect(
			get('/catalog', {}, 'https://example.invalid' as never),
		).rejects.toThrow(/Invalid/);
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		fetch.mockRestore();
	}
});
