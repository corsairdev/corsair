// Generated from Iqair's OpenAPI spec (https://api-docs.iqair.com/,
// fetched 2026-12-12); iqair-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type IqairJsonValue =
	| null
	| boolean
	| number
	| string
	| IqairJsonValue[]
	| { [key: string]: IqairJsonValue | undefined };

export const IQAIR_OPERATION_IDS = [
	'cities.get',
	'cities.getNearest',
	'cities.list',
	'cities.listRanking',
	'countries.list',
	'states.list',
	'stations.get',
	'stations.getNearest',
	'stations.list',
] as const;

export type IqairOperationId = (typeof IQAIR_OPERATION_IDS)[number];

type NearestLocation =
	| { lat: number; lon: number; ip?: never }
	| { lat?: never; lon?: never; ip?: string };

export type IqairOperationInputs = {
	'cities.get': {
		city: string;
		state: string;
		country: string;
	};
	'cities.getNearest': NearestLocation;
	'cities.list': {
		state: string;
		country: string;
	};
	'cities.listRanking': {
		sort?: 'asc' | 'desc';
		country?: string;
	};
	'countries.list': Record<string, never>;
	'states.list': {
		country: string;
	};
	'stations.get': {
		station: string;
		city: string;
		state: string;
		country: string;
	};
	'stations.getNearest': NearestLocation;
	'stations.list': {
		city: string;
		state: string;
		country: string;
	};
};

export type IqairOperationOutputs = {
	'cities.get': {
		status?: string | null;
		data?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			location?: {
				type?: string | null;
				coordinates?: Array<number> | null;
			} | null;
			current?: {
				pollution?: {
					ts?: string | null;
					aqius?: number | null;
					mainus?: string | null;
					aqicn?: number | null;
					maincn?: string | null;
					p2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					p1?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					o3?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					n2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					s2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					co?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
				} | null;
				weather?: {
					ts?: string | null;
					ic?: string | null;
					hu?: number | null;
					pr?: number | null;
					tp?: number | null;
					wd?: number | null;
					ws?: number | null;
					heatIndex?: number | null;
				} | null;
			} | null;
			units?: {
				p2?: string | null;
				p1?: string | null;
				o3?: string | null;
				n2?: string | null;
				s2?: string | null;
				co?: string | null;
				pm25?: string | null;
				pm10?: string | null;
			} | null;
		} | null;
	};
	'cities.getNearest': {
		status?: string | null;
		data?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			location?: {
				type?: string | null;
				coordinates?: Array<number> | null;
			} | null;
			current?: {
				pollution?: {
					ts?: string | null;
					aqius?: number | null;
					mainus?: string | null;
					aqicn?: number | null;
					maincn?: string | null;
				} | null;
				weather?: {
					ts?: string | null;
					ic?: string | null;
					hu?: number | null;
					pr?: number | null;
					tp?: number | null;
					wd?: number | null;
					ws?: number | null;
					heatIndex?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'cities.list': {
		status?: string | null;
		data?: Array<{
			city?: string | null;
		}> | null;
	};
	'cities.listRanking': {
		status?: string | null;
		data?: Array<{
			city?: string | null;
			state?: string | null;
			country?: string | null;
			ranking?: {
				current_aqi?: number | null;
				current_aqi_cn?: number | null;
				last_aqi?: number | null;
				last_aqi_cn?: number | null;
			} | null;
		}> | null;
	};
	'countries.list': {
		status?: string | null;
		data?: Array<{
			country?: string | null;
		}> | null;
	};
	'states.list': {
		status?: string | null;
		data?: Array<{
			state?: string | null;
		}> | null;
	};
	'stations.get': {
		status?: string | null;
		data?: {
			name?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			location?: {
				type?: string | null;
				coordinates?: Array<number> | null;
			} | null;
			units?: {
				p2?: string | null;
				p1?: string | null;
				o3?: string | null;
				n2?: string | null;
				s2?: string | null;
				co?: string | null;
				pm25?: string | null;
				pm10?: string | null;
			} | null;
			current?: {
				pollution?: {
					ts?: string | null;
					aqius?: number | null;
					mainus?: string | null;
					aqicn?: number | null;
					maincn?: string | null;
					p2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					p1?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					o3?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					n2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					s2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					co?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
				} | null;
				weather?: {
					ts?: string | null;
					ic?: string | null;
					hu?: number | null;
					pr?: number | null;
					tp?: number | null;
					wd?: number | null;
					ws?: number | null;
					heatIndex?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'stations.getNearest': {
		status?: string | null;
		data?: {
			name?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			location?: {
				type?: string | null;
				coordinates?: Array<number> | null;
			} | null;
			units?: {
				p2?: string | null;
				p1?: string | null;
				o3?: string | null;
				n2?: string | null;
				s2?: string | null;
				co?: string | null;
				pm25?: string | null;
				pm10?: string | null;
			} | null;
			current?: {
				pollution?: {
					ts?: string | null;
					aqius?: number | null;
					mainus?: string | null;
					aqicn?: number | null;
					maincn?: string | null;
					p2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					p1?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					o3?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					n2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					s2?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
					co?: {
						conc?: number | null;
						aqius?: number | null;
						aqicn?: number | null;
					} | null;
				} | null;
				weather?: {
					ts?: string | null;
					ic?: string | null;
					hu?: number | null;
					pr?: number | null;
					tp?: number | null;
					wd?: number | null;
					ws?: number | null;
					heatIndex?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'stations.list': {
		status?: string | null;
		data?: Array<{
			location?: {
				type?: string | null;
				coordinates?: Array<number> | null;
			} | null;
			station?: string | null;
		}> | null;
	};
};
