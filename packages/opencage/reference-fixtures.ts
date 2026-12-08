// Response excerpts from https://opencagedata.com/api#response
export default {
	reverse: {
		documentation: 'https://opencagedata.com/api',
		licenses: [
			{
				name: 'see attribution guide',
				url: 'https://opencagedata.com/credits',
			},
		],
		rate: {
			limit: 10000,
			remaining: 8976,
			reset: 1718841600,
		},
		results: [
			{
				components: {
					'ISO_3166-1_alpha-2': 'NA',
					'ISO_3166-1_alpha-3': 'NAM',
					'ISO_3166-2': ['NA-ER'],
					_category: 'road',
					_normalized_city: 'Swakopmund',
					_type: 'road',
					city: 'Swakopmund',
					continent: 'Africa',
					country: 'Namibia',
					country_code: 'na',
					postcode: '13001',
					road: 'Woermann Street',
					road_type: 'residential',
					state: 'Erongo Region',
					suburb: 'Central',
				},
				confidence: 9,
				formatted: 'Woermann Street, Swakopmund 13001, Namibia',
				geometry: {
					lat: -22.6792396,
					lng: 14.5272048,
				},
			},
		],
		status: {
			code: 200,
			message: 'OK',
		},
		timestamp: {
			created_http: 'Wed, 19 Jun 2024 11:03:55 GMT',
			created_unix: 1718795035,
		},
		total_results: 1,
	},
	forward: {
		documentation: 'https://opencagedata.com/api',
		licenses: [
			{
				name: 'see attribution guide',
				url: 'https://opencagedata.com/credits',
			},
		],
		rate: {
			limit: 10000,
			remaining: 8980,
			reset: 1718841600,
		},
		results: [
			{
				components: {
					'ISO_3166-1_alpha-2': 'BR',
					'ISO_3166-1_alpha-3': 'BRA',
					'ISO_3166-2': ['BR-SP'],
					_category: 'road',
					_normalized_city: 'Carapicuíba',
					_type: 'road',
					city: 'Carapicuíba',
					city_district: 'Carapicuíba',
					continent: 'South America',
					country: 'Brazil',
					country_code: 'br',
					county: 'Região Metropolitana de São Paulo',
					municipality: 'Região Imediata de São Paulo',
					postcode: '06386',
					region: 'Southeast Region',
					road: 'Rua Cafelândia',
					road_type: 'residential',
					state: 'São Paulo',
					state_code: 'SP',
					state_district: 'Região Geográfica Intermediária de São Paulo',
					suburb: 'Parque José Alexandre',
				},
				confidence: 9,
				formatted:
					'Rua Cafelândia, Parque José Alexandre, Carapicuíba - SP, 06386, Brazil',
				geometry: {
					lat: -23.5370962,
					lng: -46.8359735,
				},
			},
		],
		status: {
			code: 200,
			message: 'OK',
		},
		timestamp: {
			created_http: 'Wed, 19 Jun 2024 11:03:54 GMT',
			created_unix: 1718795034,
		},
		total_results: 1,
	},
	geo: {
		documentation: 'https://opencagedata.com/api',
		features: [
			{
				geometry: {
					coordinates: [14.5272048111108, -22.6792396465822],
					type: 'Point',
				},
				type: 'Feature',
			},
		],
		licenses: [
			{
				name: 'see attribution guide',
				url: 'https://opencagedata.com/credits',
			},
		],
		rate: {
			limit: 10000,
			remaining: 8974,
			reset: 1718841600,
		},
		status: {
			code: 200,
			message: 'OK',
		},
		stay_informed: {
			blog: 'https://blog.opencagedata.com',
			mastodon: 'https://en.osm.town/@opencage',
		},
		thanks: 'For using an OpenCage API',
		timestamp: {
			created_http: 'Wed, 19 Jun 2024 11:03:56 GMT',
			created_unix: 1718795036,
		},
		total_results: 1,
		type: 'FeatureCollection',
	},
	google: {
		results: [
			{
				formatted_address: 'London SW1A 2DX, United Kingdom',
				geometry: {
					bounds: {
						northeast: {
							lat: '51.6673219',
							lng: '0.0323526',
						},
						southwest: {
							lat: '51.3473219',
							lng: '-0.2876474',
						},
					},
					location: {
						lat: '51.5073219',
						lng: '-0.1276474',
					},
				},
			},
			{
				formatted_address: 'London, United Kingdom',
				geometry: {
					bounds: {
						northeast: {
							lat: '51.6918741',
							lng: '0.3340155',
						},
						southwest: {
							lat: '51.2867601',
							lng: '-0.5103751',
						},
					},
					location: {
						lat: '51.4893335',
						lng: '-0.144055084527687',
					},
				},
			},
			{
				formatted_address: 'City of London, United Kingdom',
				geometry: {
					bounds: {
						northeast: {
							lat: '51.5233213',
							lng: '-0.0727261',
						},
						southwest: {
							lat: '51.5068696',
							lng: '-0.1138211',
						},
					},
					location: {
						lat: '51.514947',
						lng: '-0.0930460965094679',
					},
				},
			},
			{
				formatted_address: 'London, ON N6B 2P8, Canada',
				geometry: {
					bounds: {
						northeast: {
							lat: '43.148576',
							lng: '-81.086643',
						},
						southwest: {
							lat: '42.828576',
							lng: '-81.406643',
						},
					},
					location: {
						lat: '42.988576',
						lng: '-81.246643',
					},
				},
			},
			{
				formatted_address: 'Southwestern Ontario, ON, Canada',
				geometry: {
					bounds: {
						northeast: {
							lat: '43.0730461',
							lng: '-81.1070784',
						},
						southwest: {
							lat: '42.824599',
							lng: '-81.3906556',
						},
					},
					location: {
						lat: '42.9537654',
						lng: '-81.2291529',
					},
				},
			},
			{
				formatted_address: 'London, KY 40741, United States of America',
				geometry: {
					bounds: {
						northeast: {
							lat: '37.15226',
							lng: '-84.035957',
						},
						southwest: {
							lat: '37.079759',
							lng: '-84.126262',
						},
					},
					location: {
						lat: '37.1289771',
						lng: '-84.0832646',
					},
				},
			},
			{
				formatted_address: 'London, OH 43140, United States of America',
				geometry: {
					bounds: {
						northeast: {
							lat: '39.921786',
							lng: '-83.389997',
						},
						southwest: {
							lat: '39.85928',
							lng: '-83.478923',
						},
					},
					location: {
						lat: '39.8864493',
						lng: '-83.448253',
					},
				},
			},
			{
				formatted_address: 'London, AR, United States of America',
				geometry: {
					bounds: {
						northeast: {
							lat: '35.3389327',
							lng: '-93.1874567',
						},
						southwest: {
							lat: '35.3169503',
							lng: '-93.2716305',
						},
					},
					location: {
						lat: '35.328973',
						lng: '-93.2529553',
					},
				},
			},
			{
				formatted_address: 'London, CA, United States of America',
				geometry: {
					bounds: {
						northeast: {
							lat: '36.4884367',
							lng: '-119.4385395',
						},
						southwest: {
							lat: '36.4734452',
							lng: '-119.4497699',
						},
					},
					location: {
						lat: '36.4760619',
						lng: '-119.4431785',
					},
				},
			},
		],
		status: 'OK',
	},
	xml: '<response>\n<documentation>https://opencagedata.com/api</documentation>\n<status>\n    <code>200</code>\n    <message>OK</message>\n  </status>\n<total_results>1</total_results>\n</response>',
};
