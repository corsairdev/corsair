// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
import type { FileInput, FileOutput } from 'corsair/http';

type In_ActionFilterValidator = {
	id?: number;
	logicType: 'any' | 'any-short' | 'all' | 'none';
	conditions?: Array<
		| {
				id?: number;
				type: 'age_comparison';
				comparison: {
					comparisonType: 'older' | 'newer';
					value: number;
					time: 'minute' | 'hour' | 'day' | 'week';
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'assigned_to';
				comparison: {
					targetType: 'Unassigned' | 'Team' | 'Member';
					targetIdentifier?: number | string;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'event_attribute';
				comparison: In_shared_78f595958d;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'event_frequency_count';
				comparison: In_shared_b7313130c5;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'event_frequency_percent';
				comparison: In_shared_4484a02a2d;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'event_unique_user_frequency_count';
				comparison: In_shared_b7313130c5;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'event_unique_user_frequency_percent';
				comparison: In_shared_4484a02a2d;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_category';
				comparison: {
					value:
						| 1
						| 2
						| 3
						| 4
						| 5
						| 6
						| 7
						| 8
						| 9
						| 10
						| 11
						| 12
						| 13
						| 14
						| 15
						| 16
						| 17
						| 19;
					include?: boolean;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_occurrences';
				comparison: {
					value: number;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_priority_deescalating';
				comparison: 25 | 50 | 75;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_priority_greater_or_equal';
				comparison: 25 | 50 | 75;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_type';
				comparison: {
					value:
						| 'performance_slow_db_query'
						| 'performance_render_blocking_asset_span'
						| 'performance_n_plus_one_db_queries'
						| 'performance_n_plus_one_db_queries_experimental'
						| 'performance_consecutive_db_queries'
						| 'performance_file_io_main_thread'
						| 'performance_consecutive_http'
						| 'performance_n_plus_one_api_calls'
						| 'performance_n_plus_one_api_calls_experimental'
						| 'performance_m_n_plus_one_db_queries'
						| 'performance_m_n_plus_one_db_queries_experimental'
						| 'performance_uncompressed_assets'
						| 'performance_db_main_thread'
						| 'performance_large_http_payload'
						| 'performance_http_overhead'
						| 'performance_p95_endpoint_regression'
						| 'performance_streamed_spans_exp'
						| 'db_query_injection_vulnerability'
						| 'query_injection_vulnerability'
						| 'profile_file_io_main_thread'
						| 'profile_image_decode_main_thread'
						| 'profile_json_decode_main_thread'
						| 'profile_regex_main_thread'
						| 'profile_frame_drop'
						| 'profile_function_regression'
						| 'llm_detected_experimental'
						| 'llm_detected_experimental_v2'
						| 'ai_detected_http'
						| 'ai_detected_db'
						| 'ai_detected_runtime_performance'
						| 'ai_detected_security'
						| 'ai_detected_code_health'
						| 'ai_detected_general'
						| 'replay_click_rage'
						| 'replay_hydration_error'
						| 'feedback'
						| 'web_vitals'
						| 'issue_stream'
						| 'metric_issue'
						| 'error'
						| 'uptime_domain_failure'
						| 'send-test-notification'
						| 'monitor_check_in_failure'
						| 'sourcemap_configuration'
						| 'low_value_span_configuration'
						| 'preprod_size_analysis';
					include?: boolean;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'latest_adopted_release';
				comparison: {
					releaseAgeType: 'oldest' | 'newest';
					ageComparison: 'older' | 'newer';
					environment: string;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'latest_release';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'level';
				comparison: {
					level: 0 | 10 | 20 | 30 | 40 | 50;
					match: 'eq' | 'gte' | 'lte';
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'percent_sessions_count';
				comparison: {
					interval: '1m' | '5m' | '10m' | '30m' | '1h';
					value: number;
					filters?: In_shared_41a17f6b17;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'percent_sessions_percent';
				comparison: {
					interval: '1m' | '5m' | '10m' | '30m' | '1h';
					value: number;
					comparisonInterval: '5m' | '15m' | '1h' | '1d' | '1w' | '30d';
					filters?: In_shared_41a17f6b17;
				};
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'tagged_event';
				comparison: In_shared_f4e54157f9;
				conditionResult: unknown;
		  }
	>;
	actions: Array<In_WorkflowAction>;
};
type In_BaseDataConditionGroupValidator = {
	id?: number;
	logicType: 'any' | 'any-short' | 'all' | 'none';
	conditions?: Array<unknown>;
};
type In_BranchOverride = {
	tag_name: string;
	tag_value: string;
	branch_name: string;
};
type In_ConfigValidator = {
	schedule_type?: 'crontab' | 'interval';
	schedule: unknown;
	checkin_margin?: number | null;
	max_runtime?: number | null;
	timezone?:
		| 'Africa/Abidjan'
		| 'Africa/Accra'
		| 'Africa/Addis_Ababa'
		| 'Africa/Algiers'
		| 'Africa/Asmara'
		| 'Africa/Asmera'
		| 'Africa/Bamako'
		| 'Africa/Bangui'
		| 'Africa/Banjul'
		| 'Africa/Bissau'
		| 'Africa/Blantyre'
		| 'Africa/Brazzaville'
		| 'Africa/Bujumbura'
		| 'Africa/Cairo'
		| 'Africa/Casablanca'
		| 'Africa/Ceuta'
		| 'Africa/Conakry'
		| 'Africa/Dakar'
		| 'Africa/Dar_es_Salaam'
		| 'Africa/Djibouti'
		| 'Africa/Douala'
		| 'Africa/El_Aaiun'
		| 'Africa/Freetown'
		| 'Africa/Gaborone'
		| 'Africa/Harare'
		| 'Africa/Johannesburg'
		| 'Africa/Juba'
		| 'Africa/Kampala'
		| 'Africa/Khartoum'
		| 'Africa/Kigali'
		| 'Africa/Kinshasa'
		| 'Africa/Lagos'
		| 'Africa/Libreville'
		| 'Africa/Lome'
		| 'Africa/Luanda'
		| 'Africa/Lubumbashi'
		| 'Africa/Lusaka'
		| 'Africa/Malabo'
		| 'Africa/Maputo'
		| 'Africa/Maseru'
		| 'Africa/Mbabane'
		| 'Africa/Mogadishu'
		| 'Africa/Monrovia'
		| 'Africa/Nairobi'
		| 'Africa/Ndjamena'
		| 'Africa/Niamey'
		| 'Africa/Nouakchott'
		| 'Africa/Ouagadougou'
		| 'Africa/Porto-Novo'
		| 'Africa/Sao_Tome'
		| 'Africa/Timbuktu'
		| 'Africa/Tripoli'
		| 'Africa/Tunis'
		| 'Africa/Windhoek'
		| 'America/Adak'
		| 'America/Anchorage'
		| 'America/Anguilla'
		| 'America/Antigua'
		| 'America/Araguaina'
		| 'America/Argentina/Buenos_Aires'
		| 'America/Argentina/Catamarca'
		| 'America/Argentina/ComodRivadavia'
		| 'America/Argentina/Cordoba'
		| 'America/Argentina/Jujuy'
		| 'America/Argentina/La_Rioja'
		| 'America/Argentina/Mendoza'
		| 'America/Argentina/Rio_Gallegos'
		| 'America/Argentina/Salta'
		| 'America/Argentina/San_Juan'
		| 'America/Argentina/San_Luis'
		| 'America/Argentina/Tucuman'
		| 'America/Argentina/Ushuaia'
		| 'America/Aruba'
		| 'America/Asuncion'
		| 'America/Atikokan'
		| 'America/Atka'
		| 'America/Bahia'
		| 'America/Bahia_Banderas'
		| 'America/Barbados'
		| 'America/Belem'
		| 'America/Belize'
		| 'America/Blanc-Sablon'
		| 'America/Boa_Vista'
		| 'America/Bogota'
		| 'America/Boise'
		| 'America/Buenos_Aires'
		| 'America/Cambridge_Bay'
		| 'America/Campo_Grande'
		| 'America/Cancun'
		| 'America/Caracas'
		| 'America/Catamarca'
		| 'America/Cayenne'
		| 'America/Cayman'
		| 'America/Chicago'
		| 'America/Chihuahua'
		| 'America/Ciudad_Juarez'
		| 'America/Coral_Harbour'
		| 'America/Cordoba'
		| 'America/Costa_Rica'
		| 'America/Coyhaique'
		| 'America/Creston'
		| 'America/Cuiaba'
		| 'America/Curacao'
		| 'America/Danmarkshavn'
		| 'America/Dawson'
		| 'America/Dawson_Creek'
		| 'America/Denver'
		| 'America/Detroit'
		| 'America/Dominica'
		| 'America/Edmonton'
		| 'America/Eirunepe'
		| 'America/El_Salvador'
		| 'America/Ensenada'
		| 'America/Fort_Nelson'
		| 'America/Fort_Wayne'
		| 'America/Fortaleza'
		| 'America/Glace_Bay'
		| 'America/Godthab'
		| 'America/Goose_Bay'
		| 'America/Grand_Turk'
		| 'America/Grenada'
		| 'America/Guadeloupe'
		| 'America/Guatemala'
		| 'America/Guayaquil'
		| 'America/Guyana'
		| 'America/Halifax'
		| 'America/Havana'
		| 'America/Hermosillo'
		| 'America/Indiana/Indianapolis'
		| 'America/Indiana/Knox'
		| 'America/Indiana/Marengo'
		| 'America/Indiana/Petersburg'
		| 'America/Indiana/Tell_City'
		| 'America/Indiana/Vevay'
		| 'America/Indiana/Vincennes'
		| 'America/Indiana/Winamac'
		| 'America/Indianapolis'
		| 'America/Inuvik'
		| 'America/Iqaluit'
		| 'America/Jamaica'
		| 'America/Jujuy'
		| 'America/Juneau'
		| 'America/Kentucky/Louisville'
		| 'America/Kentucky/Monticello'
		| 'America/Knox_IN'
		| 'America/Kralendijk'
		| 'America/La_Paz'
		| 'America/Lima'
		| 'America/Los_Angeles'
		| 'America/Louisville'
		| 'America/Lower_Princes'
		| 'America/Maceio'
		| 'America/Managua'
		| 'America/Manaus'
		| 'America/Marigot'
		| 'America/Martinique'
		| 'America/Matamoros'
		| 'America/Mazatlan'
		| 'America/Mendoza'
		| 'America/Menominee'
		| 'America/Merida'
		| 'America/Metlakatla'
		| 'America/Mexico_City'
		| 'America/Miquelon'
		| 'America/Moncton'
		| 'America/Monterrey'
		| 'America/Montevideo'
		| 'America/Montreal'
		| 'America/Montserrat'
		| 'America/Nassau'
		| 'America/New_York'
		| 'America/Nipigon'
		| 'America/Nome'
		| 'America/Noronha'
		| 'America/North_Dakota/Beulah'
		| 'America/North_Dakota/Center'
		| 'America/North_Dakota/New_Salem'
		| 'America/Nuuk'
		| 'America/Ojinaga'
		| 'America/Panama'
		| 'America/Pangnirtung'
		| 'America/Paramaribo'
		| 'America/Phoenix'
		| 'America/Port-au-Prince'
		| 'America/Port_of_Spain'
		| 'America/Porto_Acre'
		| 'America/Porto_Velho'
		| 'America/Puerto_Rico'
		| 'America/Punta_Arenas'
		| 'America/Rainy_River'
		| 'America/Rankin_Inlet'
		| 'America/Recife'
		| 'America/Regina'
		| 'America/Resolute'
		| 'America/Rio_Branco'
		| 'America/Rosario'
		| 'America/Santa_Isabel'
		| 'America/Santarem'
		| 'America/Santiago'
		| 'America/Santo_Domingo'
		| 'America/Sao_Paulo'
		| 'America/Scoresbysund'
		| 'America/Shiprock'
		| 'America/Sitka'
		| 'America/St_Barthelemy'
		| 'America/St_Johns'
		| 'America/St_Kitts'
		| 'America/St_Lucia'
		| 'America/St_Thomas'
		| 'America/St_Vincent'
		| 'America/Swift_Current'
		| 'America/Tegucigalpa'
		| 'America/Thule'
		| 'America/Thunder_Bay'
		| 'America/Tijuana'
		| 'America/Toronto'
		| 'America/Tortola'
		| 'America/Vancouver'
		| 'America/Virgin'
		| 'America/Whitehorse'
		| 'America/Winnipeg'
		| 'America/Yakutat'
		| 'America/Yellowknife'
		| 'Antarctica/Casey'
		| 'Antarctica/Davis'
		| 'Antarctica/DumontDUrville'
		| 'Antarctica/Macquarie'
		| 'Antarctica/Mawson'
		| 'Antarctica/McMurdo'
		| 'Antarctica/Palmer'
		| 'Antarctica/Rothera'
		| 'Antarctica/South_Pole'
		| 'Antarctica/Syowa'
		| 'Antarctica/Troll'
		| 'Antarctica/Vostok'
		| 'Arctic/Longyearbyen'
		| 'Asia/Aden'
		| 'Asia/Almaty'
		| 'Asia/Amman'
		| 'Asia/Anadyr'
		| 'Asia/Aqtau'
		| 'Asia/Aqtobe'
		| 'Asia/Ashgabat'
		| 'Asia/Ashkhabad'
		| 'Asia/Atyrau'
		| 'Asia/Baghdad'
		| 'Asia/Bahrain'
		| 'Asia/Baku'
		| 'Asia/Bangkok'
		| 'Asia/Barnaul'
		| 'Asia/Beirut'
		| 'Asia/Bishkek'
		| 'Asia/Brunei'
		| 'Asia/Calcutta'
		| 'Asia/Chita'
		| 'Asia/Choibalsan'
		| 'Asia/Chongqing'
		| 'Asia/Chungking'
		| 'Asia/Colombo'
		| 'Asia/Dacca'
		| 'Asia/Damascus'
		| 'Asia/Dhaka'
		| 'Asia/Dili'
		| 'Asia/Dubai'
		| 'Asia/Dushanbe'
		| 'Asia/Famagusta'
		| 'Asia/Gaza'
		| 'Asia/Harbin'
		| 'Asia/Hebron'
		| 'Asia/Ho_Chi_Minh'
		| 'Asia/Hong_Kong'
		| 'Asia/Hovd'
		| 'Asia/Irkutsk'
		| 'Asia/Istanbul'
		| 'Asia/Jakarta'
		| 'Asia/Jayapura'
		| 'Asia/Jerusalem'
		| 'Asia/Kabul'
		| 'Asia/Kamchatka'
		| 'Asia/Karachi'
		| 'Asia/Kashgar'
		| 'Asia/Kathmandu'
		| 'Asia/Katmandu'
		| 'Asia/Khandyga'
		| 'Asia/Kolkata'
		| 'Asia/Krasnoyarsk'
		| 'Asia/Kuala_Lumpur'
		| 'Asia/Kuching'
		| 'Asia/Kuwait'
		| 'Asia/Macao'
		| 'Asia/Macau'
		| 'Asia/Magadan'
		| 'Asia/Makassar'
		| 'Asia/Manila'
		| 'Asia/Muscat'
		| 'Asia/Nicosia'
		| 'Asia/Novokuznetsk'
		| 'Asia/Novosibirsk'
		| 'Asia/Omsk'
		| 'Asia/Oral'
		| 'Asia/Phnom_Penh'
		| 'Asia/Pontianak'
		| 'Asia/Pyongyang'
		| 'Asia/Qatar'
		| 'Asia/Qostanay'
		| 'Asia/Qyzylorda'
		| 'Asia/Rangoon'
		| 'Asia/Riyadh'
		| 'Asia/Saigon'
		| 'Asia/Sakhalin'
		| 'Asia/Samarkand'
		| 'Asia/Seoul'
		| 'Asia/Shanghai'
		| 'Asia/Singapore'
		| 'Asia/Srednekolymsk'
		| 'Asia/Taipei'
		| 'Asia/Tashkent'
		| 'Asia/Tbilisi'
		| 'Asia/Tehran'
		| 'Asia/Tel_Aviv'
		| 'Asia/Thimbu'
		| 'Asia/Thimphu'
		| 'Asia/Tokyo'
		| 'Asia/Tomsk'
		| 'Asia/Ujung_Pandang'
		| 'Asia/Ulaanbaatar'
		| 'Asia/Ulan_Bator'
		| 'Asia/Urumqi'
		| 'Asia/Ust-Nera'
		| 'Asia/Vientiane'
		| 'Asia/Vladivostok'
		| 'Asia/Yakutsk'
		| 'Asia/Yangon'
		| 'Asia/Yekaterinburg'
		| 'Asia/Yerevan'
		| 'Atlantic/Azores'
		| 'Atlantic/Bermuda'
		| 'Atlantic/Canary'
		| 'Atlantic/Cape_Verde'
		| 'Atlantic/Faeroe'
		| 'Atlantic/Faroe'
		| 'Atlantic/Jan_Mayen'
		| 'Atlantic/Madeira'
		| 'Atlantic/Reykjavik'
		| 'Atlantic/South_Georgia'
		| 'Atlantic/St_Helena'
		| 'Atlantic/Stanley'
		| 'Australia/ACT'
		| 'Australia/Adelaide'
		| 'Australia/Brisbane'
		| 'Australia/Broken_Hill'
		| 'Australia/Canberra'
		| 'Australia/Currie'
		| 'Australia/Darwin'
		| 'Australia/Eucla'
		| 'Australia/Hobart'
		| 'Australia/LHI'
		| 'Australia/Lindeman'
		| 'Australia/Lord_Howe'
		| 'Australia/Melbourne'
		| 'Australia/NSW'
		| 'Australia/North'
		| 'Australia/Perth'
		| 'Australia/Queensland'
		| 'Australia/South'
		| 'Australia/Sydney'
		| 'Australia/Tasmania'
		| 'Australia/Victoria'
		| 'Australia/West'
		| 'Australia/Yancowinna'
		| 'Brazil/Acre'
		| 'Brazil/DeNoronha'
		| 'Brazil/East'
		| 'Brazil/West'
		| 'CET'
		| 'CST6CDT'
		| 'Canada/Atlantic'
		| 'Canada/Central'
		| 'Canada/Eastern'
		| 'Canada/Mountain'
		| 'Canada/Newfoundland'
		| 'Canada/Pacific'
		| 'Canada/Saskatchewan'
		| 'Canada/Yukon'
		| 'Chile/Continental'
		| 'Chile/EasterIsland'
		| 'Cuba'
		| 'EET'
		| 'EST'
		| 'EST5EDT'
		| 'Egypt'
		| 'Eire'
		| 'Etc/GMT'
		| 'Etc/GMT+0'
		| 'Etc/GMT+1'
		| 'Etc/GMT+10'
		| 'Etc/GMT+11'
		| 'Etc/GMT+12'
		| 'Etc/GMT+2'
		| 'Etc/GMT+3'
		| 'Etc/GMT+4'
		| 'Etc/GMT+5'
		| 'Etc/GMT+6'
		| 'Etc/GMT+7'
		| 'Etc/GMT+8'
		| 'Etc/GMT+9'
		| 'Etc/GMT-0'
		| 'Etc/GMT-1'
		| 'Etc/GMT-10'
		| 'Etc/GMT-11'
		| 'Etc/GMT-12'
		| 'Etc/GMT-13'
		| 'Etc/GMT-14'
		| 'Etc/GMT-2'
		| 'Etc/GMT-3'
		| 'Etc/GMT-4'
		| 'Etc/GMT-5'
		| 'Etc/GMT-6'
		| 'Etc/GMT-7'
		| 'Etc/GMT-8'
		| 'Etc/GMT-9'
		| 'Etc/GMT0'
		| 'Etc/Greenwich'
		| 'Etc/UCT'
		| 'Etc/UTC'
		| 'Etc/Universal'
		| 'Etc/Zulu'
		| 'Europe/Amsterdam'
		| 'Europe/Andorra'
		| 'Europe/Astrakhan'
		| 'Europe/Athens'
		| 'Europe/Belfast'
		| 'Europe/Belgrade'
		| 'Europe/Berlin'
		| 'Europe/Bratislava'
		| 'Europe/Brussels'
		| 'Europe/Bucharest'
		| 'Europe/Budapest'
		| 'Europe/Busingen'
		| 'Europe/Chisinau'
		| 'Europe/Copenhagen'
		| 'Europe/Dublin'
		| 'Europe/Gibraltar'
		| 'Europe/Guernsey'
		| 'Europe/Helsinki'
		| 'Europe/Isle_of_Man'
		| 'Europe/Istanbul'
		| 'Europe/Jersey'
		| 'Europe/Kaliningrad'
		| 'Europe/Kiev'
		| 'Europe/Kirov'
		| 'Europe/Kyiv'
		| 'Europe/Lisbon'
		| 'Europe/Ljubljana'
		| 'Europe/London'
		| 'Europe/Luxembourg'
		| 'Europe/Madrid'
		| 'Europe/Malta'
		| 'Europe/Mariehamn'
		| 'Europe/Minsk'
		| 'Europe/Monaco'
		| 'Europe/Moscow'
		| 'Europe/Nicosia'
		| 'Europe/Oslo'
		| 'Europe/Paris'
		| 'Europe/Podgorica'
		| 'Europe/Prague'
		| 'Europe/Riga'
		| 'Europe/Rome'
		| 'Europe/Samara'
		| 'Europe/San_Marino'
		| 'Europe/Sarajevo'
		| 'Europe/Saratov'
		| 'Europe/Simferopol'
		| 'Europe/Skopje'
		| 'Europe/Sofia'
		| 'Europe/Stockholm'
		| 'Europe/Tallinn'
		| 'Europe/Tirane'
		| 'Europe/Tiraspol'
		| 'Europe/Ulyanovsk'
		| 'Europe/Uzhgorod'
		| 'Europe/Vaduz'
		| 'Europe/Vatican'
		| 'Europe/Vienna'
		| 'Europe/Vilnius'
		| 'Europe/Volgograd'
		| 'Europe/Warsaw'
		| 'Europe/Zagreb'
		| 'Europe/Zaporozhye'
		| 'Europe/Zurich'
		| 'GB'
		| 'GB-Eire'
		| 'GMT'
		| 'GMT+0'
		| 'GMT-0'
		| 'GMT0'
		| 'Greenwich'
		| 'HST'
		| 'Hongkong'
		| 'Iceland'
		| 'Indian/Antananarivo'
		| 'Indian/Chagos'
		| 'Indian/Christmas'
		| 'Indian/Cocos'
		| 'Indian/Comoro'
		| 'Indian/Kerguelen'
		| 'Indian/Mahe'
		| 'Indian/Maldives'
		| 'Indian/Mauritius'
		| 'Indian/Mayotte'
		| 'Indian/Reunion'
		| 'Iran'
		| 'Israel'
		| 'Jamaica'
		| 'Japan'
		| 'Kwajalein'
		| 'Libya'
		| 'MET'
		| 'MST'
		| 'MST7MDT'
		| 'Mexico/BajaNorte'
		| 'Mexico/BajaSur'
		| 'Mexico/General'
		| 'NZ'
		| 'NZ-CHAT'
		| 'Navajo'
		| 'PRC'
		| 'PST8PDT'
		| 'Pacific/Apia'
		| 'Pacific/Auckland'
		| 'Pacific/Bougainville'
		| 'Pacific/Chatham'
		| 'Pacific/Chuuk'
		| 'Pacific/Easter'
		| 'Pacific/Efate'
		| 'Pacific/Enderbury'
		| 'Pacific/Fakaofo'
		| 'Pacific/Fiji'
		| 'Pacific/Funafuti'
		| 'Pacific/Galapagos'
		| 'Pacific/Gambier'
		| 'Pacific/Guadalcanal'
		| 'Pacific/Guam'
		| 'Pacific/Honolulu'
		| 'Pacific/Johnston'
		| 'Pacific/Kanton'
		| 'Pacific/Kiritimati'
		| 'Pacific/Kosrae'
		| 'Pacific/Kwajalein'
		| 'Pacific/Majuro'
		| 'Pacific/Marquesas'
		| 'Pacific/Midway'
		| 'Pacific/Nauru'
		| 'Pacific/Niue'
		| 'Pacific/Norfolk'
		| 'Pacific/Noumea'
		| 'Pacific/Pago_Pago'
		| 'Pacific/Palau'
		| 'Pacific/Pitcairn'
		| 'Pacific/Pohnpei'
		| 'Pacific/Ponape'
		| 'Pacific/Port_Moresby'
		| 'Pacific/Rarotonga'
		| 'Pacific/Saipan'
		| 'Pacific/Samoa'
		| 'Pacific/Tahiti'
		| 'Pacific/Tarawa'
		| 'Pacific/Tongatapu'
		| 'Pacific/Truk'
		| 'Pacific/Wake'
		| 'Pacific/Wallis'
		| 'Pacific/Yap'
		| 'Poland'
		| 'Portugal'
		| 'ROC'
		| 'ROK'
		| 'Singapore'
		| 'Turkey'
		| 'UCT'
		| 'US/Alaska'
		| 'US/Aleutian'
		| 'US/Arizona'
		| 'US/Central'
		| 'US/East-Indiana'
		| 'US/Eastern'
		| 'US/Hawaii'
		| 'US/Indiana-Starke'
		| 'US/Michigan'
		| 'US/Mountain'
		| 'US/Pacific'
		| 'US/Samoa'
		| 'UTC'
		| 'Universal'
		| 'W-SU'
		| 'WET'
		| 'Zulu'
		| 'localtime'
		| '';
	failure_issue_threshold?: number | null;
	recovery_threshold?: number | null;
};
type In_CustomInboundFilterCondition = {
	type:
		| 'error_type'
		| 'error_message'
		| 'log_message'
		| 'metric_name'
		| 'release'
		| 'environment'
		| 'ip_address'
		| 'geo_country_code';
	operator?:
		| 'glob'
		| 'equals'
		| 'starts_with'
		| 'contains'
		| 'ends_with'
		| 'does_not_start_with'
		| 'does_not_contain'
		| 'does_not_end_with'
		| 'cidr'
		| 'not_cidr'
		| 'gt'
		| 'gte'
		| 'lt'
		| 'lte';
	value: Array<string>;
};
type In_DashboardCreateWidget = {
	id?: string;
	title?: string;
	description?: string | null;
	thresholds?: Record<string, unknown> | null;
	display_type?: In_shared_65de3a3291;
	interval?: string;
	queries?: Array<In_DashboardWidgetQuery>;
	widget_type?: In_shared_43cae37086;
	limit?: number | null;
	layout?: In_DashboardCreateWidgetLayout | null;
	axis_range?: ('auto' | 'dataMin' | null) | null;
	legend_type?: ('default' | 'breakdown' | null) | null;
};
type In_DashboardCreateWidgetLayout = {
	x: number;
	y: number;
	w: number;
	h: number;
};
type In_DashboardPermissions = {
	is_editable_by_everyone: boolean;
	teams_with_edit_access?: Array<number>;
};
type In_DashboardWidget = {
	id?: string;
	title?: string;
	description?: string | null;
	thresholds?: Record<string, unknown> | null;
	display_type?: In_shared_65de3a3291;
	interval?: string;
	queries?: Array<In_DashboardWidgetQuery>;
	widget_type?: In_shared_43cae37086;
	limit?: number | null;
	layout?: In_WidgetLayout | null;
	axis_range?: ('auto' | 'dataMin' | null) | null;
	legend_type?: ('default' | 'breakdown' | null) | null;
};
type In_DashboardWidgetQuery = {
	id?: string;
	fields?: Array<string>;
	aggregates?: Array<string> | null;
	transformations?: Record<string, Array<string>>;
	columns?: Array<string> | null;
	field_aliases?: Array<string> | null;
	name?: string;
	conditions?: string;
	orderby?: string;
	is_hidden?: boolean;
	on_demand_extraction?: In_DashboardWidgetQueryOnDemand;
	on_demand_extraction_disabled?: boolean;
	selected_aggregate?: number | null;
	linked_dashboards?: Array<In_LinkedDashboard> | null;
};
type In_DashboardWidgetQueryOnDemand = {
	extraction_state?: string;
	enabled?: boolean;
};
type In_DynamicSdkLoaderOption = {
	hasReplay?: boolean;
	hasPerformance?: boolean;
	hasDebug?: boolean;
	hasFeedback?: boolean;
	hasLogsAndMetrics?: boolean;
};
type In_Filters = {
	filetypes?: Array<
		| 'pe'
		| 'pdb'
		| 'portablepdb'
		| 'mach_debug'
		| 'mach_code'
		| 'elf_debug'
		| 'elf_code'
		| 'wasm_debug'
		| 'wasm_code'
		| 'breakpad'
		| 'sourcebundle'
		| 'uuidmap'
		| 'bcsymbolmap'
		| 'il2cpp'
		| 'proguard'
		| 'dartsymbolmap'
	>;
	path_patterns?: Array<string>;
	requires_checksum?: boolean;
};
type In_GroupSearchViewTimeFilters = {
	start?: string | null;
	end?: string | null;
	period?: string | null;
	utc?: boolean | null;
};
type In_InCommitValidator = {
	commit: string;
	repository: string;
};
type In_Layout = {
	type:
		| 'native'
		| 'symstore'
		| 'symstore_index2'
		| 'ssqp'
		| 'unified'
		| 'debuginfod'
		| 'slashsymbols'
		| 'nnsymstore';
	casing: 'lowercase' | 'uppercase' | 'default';
};
type In_LinkedDashboard = {
	field: string;
	dashboard_id: string;
};
type In_MappingItem = {
	stack_root: string;
	source_root: string;
};
type In_MonitorDataSourceValidator = {
	name?: string;
	slug?: string;
	status?: string;
	owner?: string | null;
	is_muted?: boolean;
	config: Record<string, unknown>;
};
type In_RateLimit = {
	count?: number | null;
	window?: number | null;
};
type In_ReplayDeletionJobCreateData = {
	rangeStart: string;
	rangeEnd: string;
	environments: Array<string>;
	query: string | null;
};
type In_SCIMTeamPatchOperation = {
	op: string;
	value?: Record<string, unknown>;
	path?: string;
};
type In_SeerProjectRepoCreate = {
	repository_id: number;
	branch_name?: string | null;
	instructions?: string | null;
	branch_overrides?: Array<In_BranchOverride>;
};
type In_SnubaQueryValidator = {
	query_type?: number;
	dataset: string;
	query: string;
	aggregate: string;
	time_window: number;
	environment: string | null;
	event_types: Array<string>;
	group_by?: Array<string>;
	extrapolation_mode?: string | null;
};
type In_StatusDetailsValidator = {
	inNextRelease?: boolean;
	inRelease?: string;
	inCommit?: In_InCommitValidator;
	ignoreDuration?: number;
	ignoreCount?: number;
	ignoreWindow?: number;
	ignoreUserCount?: number;
	ignoreUserWindow?: number;
};
type In_UptimeMonitorDataSourceValidator = {
	url: string;
	headers?: Record<string, unknown>;
	timeout_ms: number;
	method?: 'GET' | 'POST' | 'HEAD' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS';
	trace_sampling?: boolean;
	response_capture_enabled?: boolean;
	body?: string | null;
	interval_seconds: 60 | 300 | 600 | 1200 | 1800 | 3600;
	assertion?: Record<string, unknown> | null;
};
type In_WidgetLayout = {
	x: number;
	y: number;
	w: number;
	h: number;
	min_h: number;
};
type In_WorkflowAction =
	| {
			id?: string;
			type: 'discord';
			data: {
				tags?: string;
			};
			config: {
				targetIdentifier: string;
				targetDisplay?: string | null;
				targetType: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'email';
			data: {
				fallthroughType?: 'AllMembers' | 'ActiveMembers' | 'NoOne';
			};
			config: {
				targetIdentifier?: string | null;
				targetDisplay?: unknown | null;
				targetType: 'user' | 'team' | 'issue_owners';
			};
			status?: string;
	  }
	| {
			id?: string;
			type: 'github';
			data: In_shared_ef7bd5e364;
			config: {
				targetIdentifier?: unknown | null;
				targetDisplay?: unknown | null;
				targetType?: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'github_enterprise';
			data: In_shared_ef7bd5e364;
			config: {
				targetIdentifier?: unknown | null;
				targetDisplay?: unknown | null;
				targetType?: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'jira';
			data: In_shared_2dfbb0ec03;
			config: {
				targetIdentifier?: unknown | null;
				targetDisplay?: unknown | null;
				targetType?: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'jira_server';
			data: In_shared_2dfbb0ec03;
			config: {
				targetIdentifier?: unknown | null;
				targetDisplay?: unknown | null;
				targetType?: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'msteams';
			data: Record<string, unknown>;
			config: {
				targetIdentifier?: string;
				targetDisplay: string;
				targetType: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'opsgenie';
			data: {
				priority?: 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
			};
			config: In_shared_54712c3e7d;
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'pagerduty';
			data: {
				priority?: 'default' | 'critical' | 'warning' | 'error' | 'info';
			};
			config: In_shared_54712c3e7d;
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'seer_workflow';
			data: Record<string, unknown>;
			config: Record<string, unknown>;
			status?: string;
	  }
	| {
			id?: string;
			type: 'sentry_app';
			data: {
				settings?: Array<unknown>;
			};
			config: {
				targetIdentifier: string;
				targetDisplay?: string | null;
				targetType: 'sentry_app';
			};
			status?: string;
	  }
	| {
			id?: string;
			type: 'slack';
			data: {
				tags?: string;
				notes?: string;
			};
			config: {
				targetIdentifier?: string;
				targetDisplay?: string;
				targetType: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'slack_staging';
			data: {
				tags?: string;
				notes?: string;
			};
			config: {
				targetIdentifier?: string;
				targetDisplay?: string;
				targetType: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'vsts';
			data: In_shared_2dfbb0ec03;
			config: {
				targetIdentifier?: unknown | null;
				targetDisplay?: unknown | null;
				targetType?: 'specific';
			};
			status?: string;
			integrationId: string;
	  }
	| {
			id?: string;
			type: 'webhook';
			data: Record<string, unknown>;
			config: {
				targetIdentifier?: string;
				targetDisplay?: unknown | null;
				targetType?: null;
			};
			status?: string;
	  };
type In_shared_002dbc6099 =
	| 'errors'
	| 'logs'
	| 'profile_functions'
	| 'spans'
	| 'tracemetrics'
	| 'uptime_results';
type In_shared_027268a2c3 = {
	thresholdType: 'absolute_diff' | 'absolute' | 'relative_diff';
	measurement: 'install_size' | 'download_size';
	query?: string;
};
type In_shared_05fc35c02f = 'sum(quantity)' | 'sum(times_seen)';
type In_shared_08cbb68a60 = {
	id?: number;
	logicType: 'any-short';
	conditions?: Array<
		| {
				id?: number;
				type: 'every_event';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'first_seen_event';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'issue_resolved_trigger';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'reappeared_event';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'regression_event';
				comparison: boolean;
				conditionResult: unknown;
		  }
		| {
				id?: number;
				type: 'seer_activity_trigger';
				comparison: Array<
					| 'rca_completed'
					| 'solution_completed'
					| 'coding_completed'
					| 'pr_ready_for_review'
				>;
				conditionResult: unknown;
		  }
	>;
};
type In_shared_17b0c9949e = Record<string, string>;
type In_shared_1e9dfc82ff =
	| 'message'
	| 'platform'
	| 'environment'
	| 'type'
	| 'error.handled'
	| 'error.unhandled'
	| 'error.main_thread'
	| 'exception.type'
	| 'exception.value'
	| 'user.id'
	| 'user.email'
	| 'user.username'
	| 'user.ip_address'
	| 'http.method'
	| 'http.url'
	| 'http.status_code'
	| 'sdk.name'
	| 'stacktrace.code'
	| 'stacktrace.module'
	| 'stacktrace.filename'
	| 'stacktrace.abs_path'
	| 'stacktrace.package'
	| 'unreal.crash_type'
	| 'app.in_foreground'
	| 'os.distribution_name'
	| 'os.distribution_version'
	| 'symbolicated_in_app'
	| 'ota_updates.channel'
	| 'ota_updates.runtime_version'
	| 'ota_updates.update_id';
type In_shared_2595f2cfea =
	| 'github'
	| 'github_enterprise'
	| 'jira_server'
	| 'slack'
	| 'slack_staging'
	| 'perforce'
	| 'gitlab'
	| 'cursor_origin'
	| 'msteams'
	| 'custom_scm';
type In_shared_2aa7d8a854 = Array<In_ActionFilterValidator>;
type In_shared_2dfbb0ec03 = {
	dynamicFormFields?: Array<Record<string, unknown>>;
	additionalFields?: Record<string, unknown>;
};
type In_shared_366eddfc4f =
	| 'accepted'
	| 'filtered'
	| 'rate_limited'
	| 'invalid'
	| 'abuse'
	| 'client_discard'
	| 'cardinality_limited';
type In_shared_402247f6c0 = number;
type In_shared_40df67cc8a = Array<number | string> | (number | string);
type In_shared_41a17f6b17 = Array<In_shared_7e62e6d99f>;
type In_shared_43cae37086 =
	| (
			| 'discover'
			| 'issue'
			| 'metrics'
			| 'error-events'
			| 'transaction-like'
			| 'spans'
			| 'logs'
			| 'tracemetrics'
			| 'preprod-app-size'
			| null
	  )
	| null;
type In_shared_4484a02a2d = {
	interval: '1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d';
	value: number;
	comparisonInterval: '5m' | '15m' | '1h' | '1d' | '1w' | '30d';
	filters?: In_shared_41a17f6b17;
};
type In_shared_450e6fd42e =
	| 'us-east-2'
	| 'us-east-1'
	| 'us-west-1'
	| 'us-west-2'
	| 'ap-east-1'
	| 'ap-south-1'
	| 'ap-northeast-2'
	| 'ap-southeast-1'
	| 'ap-southeast-2'
	| 'ap-northeast-1'
	| 'ca-central-1'
	| 'cn-north-1'
	| 'cn-northwest-1'
	| 'eu-central-1'
	| 'eu-west-1'
	| 'eu-west-2'
	| 'eu-west-3'
	| 'eu-north-1'
	| 'sa-east-1'
	| 'us-gov-east-1'
	| 'us-gov-west-1';
type In_shared_54712c3e7d = {
	targetIdentifier: string;
	targetDisplay?: string | null;
	targetType: 'specific';
};
type In_shared_54c8f209e3 = Array<
	| {
			query_type?: 0;
			dataset: 'events';
			query: string;
			aggregate:
				| 'count()'
				| 'count_unique(user)'
				| 'count_unique(dist)'
				| 'count_unique(release)'
				| 'count_unique(tags[sentry:user])'
				| 'count_unique(tags[sentry:dist])'
				| 'count_unique(tags[sentry:release])';
			time_window: number;
			environment: string | null;
			event_types: Array<'error' | 'default'>;
			extrapolation_mode?: string | null;
	  }
	| {
			query_type?: 1;
			dataset: 'events_analytics_platform';
			query: string;
			aggregate: string;
			time_window: number;
			environment: string | null;
			event_types: Array<'trace_item_span'>;
			extrapolation_mode?: string | null;
	  }
	| {
			query_type?: 1;
			dataset: 'events_analytics_platform';
			query: string;
			aggregate: string;
			time_window: number;
			environment: string | null;
			event_types: Array<'trace_item_log'>;
			extrapolation_mode?: string | null;
	  }
	| {
			query_type?: 1;
			dataset: 'events_analytics_platform';
			query: string;
			aggregate: string;
			time_window: number;
			environment: string | null;
			event_types: Array<'trace_item_metric'>;
			extrapolation_mode?: string | null;
	  }
	| {
			query_type?: 2;
			dataset: 'metrics';
			query: string;
			aggregate: string;
			time_window: number;
			environment: string | null;
			event_types: Array<string>;
			extrapolation_mode?: string | null;
	  }
>;
type In_shared_55e473d73a = string;
type In_shared_65de3a3291 =
	| 'line'
	| 'area'
	| 'bar'
	| 'table'
	| 'big_number'
	| 'details'
	| 'categorical_bar'
	| 'wheel'
	| 'rage_and_dead_clicks'
	| 'server_tree'
	| 'text'
	| 'agents_traces_table'
	| 'heatmap';
type In_shared_6aeab0e587 = 'all' | 'error' | 'log' | 'metric' | 'span';
type In_shared_6e1611b6f7 = {
	id?: number;
	logicType: 'any' | 'any-short' | 'all' | 'none';
	conditions: In_shared_dd5cd5e731;
};
type In_shared_78f595958d = {
	attribute?: In_shared_1e9dfc82ff;
	match?:
		| 'co'
		| 'ew'
		| 'eq'
		| 'is'
		| 'in'
		| 'nc'
		| 'new'
		| 'ne'
		| 'ns'
		| 'nsw'
		| 'nin'
		| 'sw';
	value?: string;
};
type In_shared_7e62e6d99f =
	| {
			key?: string;
			match?:
				| 'co'
				| 'ew'
				| 'eq'
				| 'is'
				| 'in'
				| 'nc'
				| 'new'
				| 'ne'
				| 'ns'
				| 'nsw'
				| 'nin'
				| 'sw';
			value?: string;
	  }
	| {
			attribute?: In_shared_1e9dfc82ff;
			match?:
				| 'co'
				| 'ew'
				| 'eq'
				| 'is'
				| 'in'
				| 'nc'
				| 'new'
				| 'ne'
				| 'ns'
				| 'nsw'
				| 'nin'
				| 'sw';
			value?: string;
	  };
type In_shared_7ed221c2b3 =
	| 'date'
	| 'freq'
	| 'inbox'
	| 'new'
	| 'recommended'
	| 'trends'
	| 'user';
type In_shared_87877a00f4 = Array<string> | null;
type In_shared_88c5ae7821 = Array<In_CustomInboundFilterCondition>;
type In_shared_8b68f085b0 = Array<string> | string;
type In_shared_8f6487c510 = In_shared_ee39b6dcf4 | In_shared_ff2c5949df;
type In_shared_901b327098 = string;
type In_shared_a8b2147882 = {
	attribute: In_shared_1e9dfc82ff;
	match: 'is' | 'ns';
};
type In_shared_ae9e3d64a9 = string;
type In_shared_b50ecc6b35 = Record<string, unknown>;
type In_shared_b7313130c5 = {
	interval: '1m' | '5m' | '15m' | '1h' | '1d' | '1w' | '30d';
	value: number;
	filters?: In_shared_41a17f6b17;
};
type In_shared_c2a579d791 = In_shared_08cbb68a60;
type In_shared_c37790dab7 = {
	mode: 1 | 2 | 3;
	environment: string | null;
	recoveryThreshold: number;
	downtimeThreshold: number;
};
type In_shared_d90085094b =
	| In_shared_54c8f209e3
	| Array<In_SnubaQueryValidator>
	| Array<In_MonitorDataSourceValidator>
	| Array<In_UptimeMonitorDataSourceValidator>;
type In_shared_dc57ce2a79 = number | string;
type In_shared_dd5cd5e731 = Array<
	| {
			id?: number;
			conditionResult: 0 | 50 | 75;
			type: 'gt' | 'lt' | 'gte' | 'lte';
			comparison: number;
	  }
	| {
			id?: number;
			conditionResult: 0 | 50 | 75;
			type: 'anomaly_detection';
			comparison: {
				sensitivity: 'low' | 'medium' | 'high';
				seasonality:
					| 'auto'
					| 'hourly'
					| 'daily'
					| 'weekly'
					| 'hourly_daily'
					| 'hourly_weekly'
					| 'hourly_daily_weekly'
					| 'daily_weekly';
				thresholdType: 0 | 1 | 2;
			};
	  }
>;
type In_shared_e7aa402139 = {
	attribute: In_shared_1e9dfc82ff;
	match: unknown;
	value: string;
};
type In_shared_ee39b6dcf4 = Array<
	| 'activity'
	| 'browser'
	| 'clicks'
	| 'count_dead_clicks'
	| 'count_errors'
	| 'count_infos'
	| 'count_rage_clicks'
	| 'count_segments'
	| 'count_urls'
	| 'count_warnings'
	| 'device'
	| 'dist'
	| 'duration'
	| 'environment'
	| 'error_ids'
	| 'finished_at'
	| 'has_viewed'
	| 'id'
	| 'is_archived'
	| 'os'
	| 'ota_updates'
	| 'platform'
	| 'project_id'
	| 'releases'
	| 'replay_type'
	| 'sdk'
	| 'segment_names'
	| 'started_at'
	| 'tags'
	| 'trace_ids'
	| 'urls'
	| 'user'
>;
type In_shared_ef7bd5e364 = {
	dynamicFormFields?: Array<Record<string, unknown>>;
	additionalFields: {
		repo: string;
		labels?: Array<string> | null;
		assignee?: string | null;
	} & Record<string, unknown>;
};
type In_shared_f18ac7809e = In_BaseDataConditionGroupValidator;
type In_shared_f4e54157f9 = {
	key?: string;
	match?:
		| 'co'
		| 'ew'
		| 'eq'
		| 'is'
		| 'in'
		| 'nc'
		| 'new'
		| 'ne'
		| 'ns'
		| 'nsw'
		| 'nin'
		| 'sw';
	value?: string;
};
type In_shared_fa3adab816 =
	| {
			comparisonDelta?: 300 | 900 | 3600 | 86400 | 604800 | 2592000;
			detectionType: 'static';
	  }
	| {
			comparisonDelta?: 300 | 900 | 3600 | 86400 | 604800 | 2592000;
			detectionType: 'percent';
	  }
	| {
			comparisonDelta?: 300 | 900 | 3600 | 86400 | 604800 | 2592000;
			detectionType: 'dynamic';
	  };
type In_shared_ff2c5949df =
	| 'activity'
	| 'browser'
	| 'clicks'
	| 'count_dead_clicks'
	| 'count_errors'
	| 'count_infos'
	| 'count_rage_clicks'
	| 'count_segments'
	| 'count_urls'
	| 'count_warnings'
	| 'device'
	| 'dist'
	| 'duration'
	| 'environment'
	| 'error_ids'
	| 'finished_at'
	| 'has_viewed'
	| 'id'
	| 'is_archived'
	| 'os'
	| 'ota_updates'
	| 'platform'
	| 'project_id'
	| 'releases'
	| 'replay_type'
	| 'sdk'
	| 'segment_names'
	| 'started_at'
	| 'tags'
	| 'trace_ids'
	| 'urls'
	| 'user';
type Out_ApiIndexResponse = {
	version?: string | null;
	auth?:
		| ({
				scopes?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	user?:
		| ({
				identities?: Out_shared_764260911b | null;
				avatar?: Out_shared_038aa9ad73 | null;
				authenticators?: Out_shared_df4c1a5c20 | null;
				canReset2fa?: boolean | null;
				id?: string | null;
				name?: string | null;
				username?: string | null;
				email?: string | null;
				avatarUrl?: string | null;
				isActive?: boolean | null;
				isSuspended?: boolean | null;
				hasPasswordAuth?: boolean | null;
				isManaged?: boolean | null;
				dateJoined?: string | null;
				lastLogin?: string | null;
				has2fa?: boolean | null;
				lastActive?: string | null;
				isSuperuser?: boolean | null;
				isStaff?: boolean | null;
				experiments?: Record<string, string> | null;
				emails?: Out_shared_3a50c791f6 | null;
				options?:
					| ({
							theme?: string | null;
							language?: string | null;
							stacktraceOrder?: -1 | 1 | 2 | null;
							defaultIssueEvent?: string | null;
							timezone?: string | null;
							clock24Hours?: boolean | null;
							prefersIssueDetailsStreamlinedUI?: boolean | null;
					  } & Record<string, unknown>)
					| null;
				flags?:
					| ({
							newsletter_consent_prompt?: boolean | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ArtifactBundleAssembleResponse = {
	state?: string | null;
	missingChunks?: Array<string | null> | null;
	detail?: string | null;
} & Record<string, unknown>;
type Out_AssembleProjectDebugFilesResponse = Record<
	string,
	{
		state?: string | null;
		missingChunks?: Array<string | null> | null;
		detail?: string | null;
		dif?:
			| ({
					id?: string | null;
					uuid?: string | null;
					debugId?: string | null;
					codeId?: string | null;
					cpuName?: string | null;
					objectName?: string | null;
					symbolType?: string | null;
					headers?: Record<string, string> | null;
					size?: number | null;
					sha1?: string | null;
					dateCreated?: string | null;
					data?: Out_shared_99a9b919d4 | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>
>;
type Out_AutofixPostResponse = {
	run_id?: number | null;
	sentry_run_id?: string | null;
	feature_id?: string | null;
} & Record<string, unknown>;
type Out_AutofixStateResponse = {
	formatted?: Out_shared_8c35db3426 | null;
	autofix?: Record<string, unknown> | null;
} & Record<string, unknown>;
type Out_BaseTeam = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	dateCreated?: string | null;
	isMember?: boolean | null;
	teamRole?: string | null;
	flags?: Record<string, boolean> | null;
	access?: Array<string | null> | null;
	hasAccess?: boolean | null;
	isPending?: boolean | null;
	memberCount?: number | null;
	avatar?: Out_shared_05eebeffcd | null;
} & Record<string, unknown>;
type Out_BulkCodeMappingsPartialResponse = {
	created?: number | null;
	updated?: number | null;
	errors?: number | null;
	mappings?: Array<
		| ({
				stackRoot?: string | null;
				sourceRoot?: string | null;
				status?: 'created' | 'updated' | 'error' | (string & {}) | null;
				detail?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_BulkUpdateProjectEnvironments = Array<Out_EnvironmentProject | null>;
type Out_CheckInList = Array<
	| ({
			groups?: Array<string | null> | null;
			id?: string | null;
			environment?: string | null;
			status?:
				| 'unknown'
				| 'ok'
				| 'error'
				| 'in_progress'
				| 'missed'
				| 'timeout'
				| (string & {})
				| null;
			duration?: number | null;
			dateCreated?: string | null;
			dateAdded?: string | null;
			dateUpdated?: string | null;
			dateInProgress?: string | null;
			dateClock?: string | null;
			expectedTime?: string | null;
			monitorConfig?:
				| ({
						schedule_type?: 'crontab' | 'interval' | (string & {}) | null;
						schedule?: Out_shared_e7c36b9aae | null;
						checkin_margin?: number | null;
						max_runtime?: number | null;
						timezone?: string | null;
						failure_issue_threshold?: number | null;
						recovery_threshold?: number | null;
						alert_rule_id?: number | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ChunkUploadOptionsResponse = {
	url?: string | null;
	chunkSize?: number | null;
	chunksPerRequest?: number | null;
	maxFileSize?: number | null;
	maxRequestSize?: number | null;
	concurrency?: number | null;
	hashAlgorithm?: string | null;
	compression?: Array<string | null> | null;
	accept?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_CommitSerializerResponse = Array<
	| ({
			id?: string | null;
			message?: string | null;
			dateCreated?: string | null;
			pullRequest?: Out_shared_91611e50e1 | null;
			suspectCommitType?: string | null;
			repository?: Out_shared_6b9c87ff9a | null;
			author?: Out_shared_f0261a7352 | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_CreateOrganizationReleaseResponse = {
	ref?: string | null;
	url?: string | null;
	dateReleased?: string | null;
	dateCreated?: string | null;
	dateStarted?: string | null;
	owner?:
		| ({
				identities?: Out_shared_764260911b | null;
				avatar?: Out_shared_038aa9ad73 | null;
				authenticators?: Out_shared_df4c1a5c20 | null;
				canReset2fa?: boolean | null;
				id?: string | null;
				name?: string | null;
				username?: string | null;
				email?: string | null;
				avatarUrl?: string | null;
				isActive?: boolean | null;
				isSuspended?: boolean | null;
				hasPasswordAuth?: boolean | null;
				isManaged?: boolean | null;
				dateJoined?: string | null;
				lastLogin?: string | null;
				has2fa?: boolean | null;
				lastActive?: string | null;
				isSuperuser?: boolean | null;
				isStaff?: boolean | null;
				experiments?: Record<string, string> | null;
				emails?: Out_shared_3a50c791f6 | null;
		  } & Record<string, unknown>)
		| null;
	lastCommit?: Out_shared_b3ea624b71 | null;
	lastDeploy?: Out_shared_a8d2cd2a81 | null;
	firstEvent?: string | null;
	lastEvent?: string | null;
	currentProjectMeta?:
		| ({
				sessionsLowerBound?: string | null;
				sessionsUpperBound?: string | null;
				nextReleaseVersion?: string | null;
				prevReleaseVersion?: string | null;
				firstReleaseVersion?: string | null;
				lastReleaseVersion?: string | null;
		  } & Record<string, unknown>)
		| null;
	userAgent?: string | null;
	adoptionStages?: Record<
		string,
		{
			stage?: 'adopted' | 'low_adoption' | 'replaced' | (string & {}) | null;
			adopted?: string | null;
			unadopted?: string | null;
		} & Record<string, unknown>
	> | null;
	id?: number | null;
	version?: string | null;
	newGroups?: number | null;
	status?: 'open' | 'archived' | (string & {}) | null;
	shortVersion?: string | null;
	versionInfo?: Out_shared_f01a436bba | null;
	data?: Record<string, unknown> | null;
	commitCount?: number | null;
	deployCount?: number | null;
	authors?: Array<
		| Out_shared_3c90cceb49
		| ({
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	projects?: Array<
		| ({
				healthData?:
					| ({
							durationP50?: number | null;
							durationP90?: number | null;
							crashFreeUsers?: number | null;
							crashFreeSessions?: number | null;
							totalUsers?: number | null;
							totalUsers24h?: number | null;
							totalProjectUsers24h?: number | null;
							totalSessions?: number | null;
							totalSessions24h?: number | null;
							totalProjectSessions24h?: number | null;
							adoption?: number | null;
							sessionsAdoption?: number | null;
							sessionsCrashed?: number | null;
							sessionsErrored?: number | null;
							hasHealthData?: boolean | null;
							stats?: Record<string, Array<Array<number | null> | null>> | null;
					  } & Record<string, unknown>)
					| null;
				dateReleased?: string | null;
				dateCreated?: string | null;
				dateStarted?: string | null;
				id?: number | null;
				slug?: string | null;
				name?: string | null;
				platform?: string | null;
				platforms?: Array<string | null> | null;
				hasHealthData?: boolean | null;
				newGroups?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_CreateReplayDeletionJob = {
	data?:
		| ({
				id?: number | null;
				dateCreated?: string | null;
				dateUpdated?: string | null;
				rangeStart?: string | null;
				rangeEnd?: string | null;
				environments?: Array<string | null> | null;
				status?: string | null;
				query?: string | null;
				countDeleted?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_CustomInboundFilter = {
	id?: string | null;
	dataType?: Out_shared_6aeab0e587 | null;
	conditions?: Out_shared_88c5ae7821 | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	legacyFilter?: string | null;
	name?: string | null;
	active?: boolean | null;
} & Record<string, unknown>;
type Out_CustomInboundFilterCondition = {
	type?:
		| 'error_type'
		| 'error_message'
		| 'log_message'
		| 'metric_name'
		| 'release'
		| 'environment'
		| 'ip_address'
		| 'geo_country_code'
		| (string & {})
		| null;
	operator?:
		| 'glob'
		| 'equals'
		| 'starts_with'
		| 'contains'
		| 'ends_with'
		| 'does_not_start_with'
		| 'does_not_contain'
		| 'does_not_end_with'
		| 'cidr'
		| 'not_cidr'
		| 'gt'
		| 'gte'
		| 'lt'
		| 'lte'
		| (string & {})
		| null;
	value?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_DashboardDetailsModel = {
	environment?: Array<string | null> | null;
	period?: string | null;
	utc?: string | null;
	expired?: boolean | null;
	start?: string | null;
	end?: string | null;
	id?: string | null;
	title?: string | null;
	dateCreated?: string | null;
	createdBy?: Out_shared_aadf727ef6 | null;
	widgets?: Array<
		| ({
				id?: string | null;
				title?: string | null;
				description?: string | null;
				displayType?: string | null;
				thresholds?:
					| ({
							preferredPolarity?: string | null;
							timeWindow?: string | null;
							max_values?: Record<string, number> | null;
							unit?: string | null;
					  } & Record<string, unknown>)
					| null;
				interval?: string | null;
				dateCreated?: string | null;
				dashboardId?: string | null;
				queries?: Array<
					| ({
							id?: string | null;
							name?: string | null;
							fields?: Array<string | null> | null;
							aggregates?: Array<string | null> | null;
							transformations?: Record<string, Array<string | null>> | null;
							columns?: Array<string | null> | null;
							fieldAliases?: Array<string | null> | null;
							conditions?: string | null;
							orderby?: string | null;
							widgetId?: string | null;
							onDemand?: Array<
								| ({
										enabled?: boolean | null;
										extractionState?: string | null;
										dashboardWidgetQueryId?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
							isHidden?: boolean | null;
							selectedAggregate?: number | null;
							linkedDashboards?: Array<
								| ({
										field?: string | null;
										dashboardId?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				limit?: number | null;
				widgetType?: string | null;
				layout?: Record<string, number> | null;
				axisRange?: string | null;
				legendType?: ('default' | 'breakdown' | (string & {}) | null) | null;
				datasetSource?: string | null;
				exploreUrls?: Array<string | null> | null;
				changedReason?: Array<
					| ({
							orderby?: Array<Record<string, string> | null> | null;
							equations?: Array<Record<
								string,
								string | Array<string | null>
							> | null> | null;
							selected_columns?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	projects?: Array<number | null> | null;
	filters?: Out_shared_b96d36832c | null;
	permissions?: Out_shared_962f2b8449 | null;
	isFavorited?: boolean | null;
	prebuiltId?: number | null;
	queryPriority?: string | null;
} & Record<string, unknown>;
type Out_DashboardListResponse = Array<
	| ({
			id?: string | null;
			title?: string | null;
			dateCreated?: string | null;
			createdBy?: Out_shared_aadf727ef6 | null;
			environment?: Array<string | null> | null;
			filters?: Out_shared_b96d36832c | null;
			lastVisited?: string | null;
			widgetDisplay?: Array<string | null | null> | null;
			widgetPreview?: Array<Record<string, string | null> | null> | null;
			permissions?: Out_shared_962f2b8449 | null;
			isFavorited?: boolean | null;
			projects?: Array<number | null> | null;
			prebuiltId?: number | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_DashboardRevisionListResponse = Array<
	| ({
			id?: string | null;
			title?: string | null;
			dateCreated?: string | null;
			createdBy?:
				| ({
						id?: string | null;
						name?: string | null;
						email?: string | null;
						avatarType?: string | null;
						avatarUrl?: string | null;
				  } & Record<string, unknown>)
				| null;
			source?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_DataForwarderResponse = {
	id?: string | null;
	organizationId?: string | null;
	isEnabled?: boolean | null;
	enrollNewProjects?: boolean | null;
	enrolledProjects?: Array<
		| ({
				id?: string | null;
				slug?: string | null;
				platform?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	provider?: string | null;
	config?: Record<string, string> | null;
	projectConfigs?: Array<
		| ({
				id?: string | null;
				isEnabled?: boolean | null;
				dataForwarderId?: string | null;
				project?:
					| ({
							id?: string | null;
							slug?: string | null;
							platform?: string | null;
					  } & Record<string, unknown>)
					| null;
				overrides?: Record<string, string> | null;
				effectiveConfig?: Record<string, string> | null;
				dateAdded?: string | null;
				dateUpdated?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	dateAdded?: string | null;
	dateUpdated?: string | null;
} & Record<string, unknown>;
type Out_DeployResponse = {
	id?: string | null;
	environment?: string | null;
	dateStarted?: string | null;
	dateFinished?: string | null;
	name?: string | null;
	url?: string | null;
} & Record<string, unknown>;
type Out_DetailedSelfUser = {
	identities?: Out_shared_764260911b | null;
	avatar?: Out_shared_038aa9ad73 | null;
	authenticators?: Out_shared_df4c1a5c20 | null;
	canReset2fa?: boolean | null;
	id?: string | null;
	name?: string | null;
	username?: string | null;
	email?: string | null;
	avatarUrl?: string | null;
	isActive?: boolean | null;
	isSuspended?: boolean | null;
	hasPasswordAuth?: boolean | null;
	isManaged?: boolean | null;
	dateJoined?: string | null;
	lastLogin?: string | null;
	has2fa?: boolean | null;
	lastActive?: string | null;
	isSuperuser?: boolean | null;
	isStaff?: boolean | null;
	experiments?: Record<string, string> | null;
	emails?: Out_shared_3a50c791f6 | null;
	permissions?: Array<string | null> | null;
	options?:
		| ({
				theme?: string | null;
				language?: string | null;
				stacktraceOrder?: -1 | 1 | 2 | null;
				defaultIssueEvent?: string | null;
				timezone?: string | null;
				clock24Hours?: boolean | null;
				prefersIssueDetailsStreamlinedUI?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	flags?:
		| ({
				newsletter_consent_prompt?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_Detector = {
	owner?:
		| ({
				type?: 'user' | 'team' | (string & {}) | null;
				id?: string | null;
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null;
	createdBy?: string | null;
	latestGroup?:
		| ({
				id?: string | null;
				title?: string | null;
				culprit?: string | null;
				shortId?: string | null;
				level?:
					| 'sample'
					| 'debug'
					| 'info'
					| 'warning'
					| 'error'
					| 'fatal'
					| 'unknown'
					| (string & {})
					| null;
				status?:
					| 'resolved'
					| 'ignored'
					| 'pending_deletion'
					| 'pending_merge'
					| 'reprocessing'
					| 'unresolved'
					| (string & {})
					| null;
				substatus?:
					| (
							| 'archived_until_escalating'
							| 'archived_until_condition_met'
							| 'archived_forever'
							| 'escalating'
							| 'ongoing'
							| 'regressed'
							| 'new'
							| (string & {})
							| null
					  )
					| null;
				platform?: string | null;
				project?: Out_shared_e65a978438 | null;
				type?:
					| 'default'
					| 'error'
					| 'csp'
					| 'nel'
					| 'hpkp'
					| 'expectct'
					| 'expectstaple'
					| 'transaction'
					| 'generic'
					| 'feedback'
					| (string & {})
					| null;
				issueType?: string | null;
				issueCategory?: string | null;
				metadata?: Out_shared_3966510f6f | null;
				numComments?: number | null;
				firstSeen?: string | null;
				lastSeen?: string | null;
		  } & Record<string, unknown>)
		| null;
	description?: string | null;
	id?: string | null;
	projectId?: string | null;
	name?: string | null;
	type?: string | null;
	workflowIds?: Array<string | null> | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	dataSources?: Array<
		| ({
				id?: string | null;
				organizationId?: string | null;
				type?:
					| 'snuba_query_subscription'
					| 'cron_monitor'
					| 'uptime_subscription'
					| (string & {})
					| null;
				sourceId?: string | null;
				queryObj?:
					| ({
							id?: string | null;
							status?: number | null;
							subscription?: string | null;
							snubaQuery?: Out_shared_2a7935b498 | null;
					  } & Record<string, unknown>)
					| Out_Monitor
					| ({
							url?: string | null;
							method?: string | null;
							body?: string | null;
							headers?: Array<Array<string | null> | null> | null;
							intervalSeconds?: number | null;
							timeoutMs?: number | null;
							traceSampling?: boolean | null;
							responseCaptureEnabled?: boolean | null;
							assertion?:
								| ({
										root?:
											| ({
													op?: 'and' | (string & {}) | null;
													children?: Array<Record<
														string,
														unknown
													> | null> | null;
											  } & Record<string, unknown>)
											| ({
													op?: 'or' | (string & {}) | null;
													children?: Array<Record<
														string,
														unknown
													> | null> | null;
											  } & Record<string, unknown>)
											| ({
													op?: 'not' | (string & {}) | null;
													operand?: Record<string, unknown> | null;
											  } & Record<string, unknown>)
											| ({
													value?: number | null;
													operator?:
														| 'always'
														| 'never'
														| 'less_than'
														| 'greater_than'
														| 'equals'
														| 'not_equals'
														| (string & {})
														| null
														| null;
											  } & Record<string, unknown>)
											| ({
													op?: 'json_path' | (string & {}) | null;
													value?: string | null;
													operator?:
														| (
																| 'always'
																| 'never'
																| 'less_than'
																| 'greater_than'
																| 'equals'
																| 'not_equals'
																| (string & {})
																| null
														  )
														| null;
													operand?:
														| Out_shared_aff715dacf
														| ({
																jsonpath_op?: 'literal' | (string & {}) | null;
																value?: string | null;
														  } & Record<string, unknown>)
														| ({
																header_op?: 'none' | (string & {}) | null;
														  } & Record<string, unknown>)
														| null
														| null;
											  } & Record<string, unknown>)
											| ({
													key_op?:
														| 'always'
														| 'never'
														| 'less_than'
														| 'greater_than'
														| 'equals'
														| 'not_equals'
														| (string & {})
														| null
														| null;
													key_operand?: Out_shared_669a5978b2 | null;
													value_op?:
														| 'always'
														| 'never'
														| 'less_than'
														| 'greater_than'
														| 'equals'
														| 'not_equals'
														| (string & {})
														| null
														| null;
													value_operand?: Out_shared_669a5978b2 | null;
											  } & Record<string, unknown>)
											| null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
	conditionGroup?:
		| ({
				id?: string | null;
				organizationId?: string | null;
				logicType?: 'any' | 'any-short' | 'all' | 'none' | (string & {}) | null;
				conditions?: Out_shared_d451304612 | null;
				actions?: Out_shared_6f71cccb7d | null;
		  } & Record<string, unknown>)
		| null;
	config?:
		| Record<string, unknown>
		| ({
				'sentry:fingerprintingRules'?: string | null;
				'sentry:resolveAge'?: number | null;
		  } & Record<string, unknown>)
		| ({
				organizationId?: number | null;
		  } & Record<string, unknown>)
		| ({
				comparisonDelta?: 300 | 900 | 3600 | 86400 | 604800 | 2592000 | null;
				detectionType?: 'static' | 'percent' | 'dynamic' | (string & {}) | null;
		  } & Record<string, unknown>)
		| Out_shared_027268a2c3
		| ({
				mode?: 1 | 2 | 3 | null;
				environment?: string | null;
				recoveryThreshold?: number | null;
				downtimeThreshold?: number | null;
		  } & Record<string, unknown>)
		| null;
	enabled?: boolean | null;
} & Record<string, unknown>;
type Out_DiscoverSavedQueryListResponse =
	Array<Out_DiscoverSavedQueryModel | null>;
type Out_DiscoverSavedQueryModel = {
	environment?: Array<string | null> | null;
	query?: string | null;
	fields?: Array<string | null> | null;
	widths?: Array<string | null> | null;
	conditions?: Array<string | null> | null;
	aggregations?: Array<string | null> | null;
	range?: string | null;
	start?: string | null;
	end?: string | null;
	orderby?: string | null;
	limit?: string | null;
	yAxis?: Array<string | null> | null;
	display?: string | null;
	topEvents?: number | null;
	interval?: string | null;
	exploreQuery?:
		| ({
				environment?: Array<string | null> | null;
				query?: Array<
					| ({
							fields?: Array<string | null> | null;
							orderby?: string | null;
							groupby?: Array<string | null> | null;
							query?: string | null;
							visualize?: Array<
								| ({
										chartType?: number | null;
										transformations?: Array<string | null> | null;
										yAxes?: Array<string | null> | null;
								  } & Record<string, unknown>)
								| null
							> | null;
							aggregateField?: Array<
								| ({
										chartType?: number | null;
										yAxes?: Array<string | null> | null;
										groupBy?: string | null;
										transformations?: Array<string | null> | null;
								  } & Record<string, unknown>)
								| null
							> | null;
							aggregateOrderby?: string | null;
							metric?:
								| ({
										unit?: string | null;
										name?: string | null;
										type?:
											| 'counter'
											| 'gauge'
											| 'distribution'
											| (string & {})
											| null;
								  } & Record<string, unknown>)
								| null;
							caseInsensitive?: boolean | null;
							mode?: 'samples' | 'aggregate' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				statsPeriod?: string | null;
				start?: string | null;
				end?: string | null;
				interval?: string | null;
				id?: string | null;
				name?: string | null;
				projects?: Array<number | null> | null;
				dataset?:
					| 'spans'
					| 'logs'
					| 'segment_spans'
					| 'metrics'
					| 'replays'
					| 'ai_conversations'
					| (string & {})
					| null;
				expired?: boolean | null;
				isPrebuilt?: boolean | null;
				changedReason?:
					| ({
							orderby?: Array<Record<string, string> | null> | null;
							equations?: Array<Record<
								string,
								string | Array<string | null>
							> | null> | null;
							columns?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	lastVisited?: string | null;
	starred?: boolean | null;
	position?: number | null;
	id?: string | null;
	name?: string | null;
	projects?: Array<number | null> | null;
	version?: number | null;
	queryDataset?: string | null;
	datasetSource?: string | null;
	expired?: boolean | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	createdBy?:
		| ({
				identities?: Out_shared_764260911b | null;
				avatar?: Out_shared_038aa9ad73 | null;
				authenticators?: Out_shared_df4c1a5c20 | null;
				canReset2fa?: boolean | null;
				id?: string | null;
				name?: string | null;
				username?: string | null;
				email?: string | null;
				avatarUrl?: string | null;
				isActive?: boolean | null;
				isSuspended?: boolean | null;
				hasPasswordAuth?: boolean | null;
				isManaged?: boolean | null;
				dateJoined?: string | null;
				lastLogin?: string | null;
				has2fa?: boolean | null;
				lastActive?: string | null;
				isSuperuser?: boolean | null;
				isStaff?: boolean | null;
				experiments?: Record<string, string> | null;
				emails?: Out_shared_3a50c791f6 | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_DsnLookupResponse = {
	organizationSlug?: string | null;
	projectSlug?: string | null;
	projectId?: string | null;
	projectName?: string | null;
	projectPlatform?: string | null;
	keyLabel?: string | null;
	keyId?: string | null;
} & Record<string, unknown>;
type Out_EnvironmentProject = {
	id?: string | null;
	name?: string | null;
	isHidden?: boolean | null;
} & Record<string, unknown>;
type Out_EventAttachmentDetailsResponse = {
	id?: string | null;
	event_id?: string | null;
	type?: string | null;
	name?: string | null;
	mimetype?: string | null;
	dateCreated?: string | null;
	size?: number | null;
	headers?: Record<string, string | null> | null;
	sha1?: string | null;
} & Record<string, unknown>;
type Out_EventIdLookupResponse = {
	organizationSlug?: string | null;
	projectSlug?: string | null;
	groupId?: string | null;
	eventId?: string | null;
	event?:
		| ({
				id?: string | null;
				groupID?: string | null;
				eventID?: string | null;
				projectID?: string | null;
				message?: string | null;
				title?: string | null;
				location?: string | null;
				platform?: string | null;
				dateReceived?: string | null;
				size?: number | null;
				entries?: Array<unknown | null> | null;
				dist?: string | null;
				packages?: Record<string, string | null> | null;
				type?:
					| 'default'
					| 'error'
					| 'csp'
					| 'nel'
					| 'hpkp'
					| 'expectct'
					| 'expectstaple'
					| 'transaction'
					| 'generic'
					| 'feedback'
					| (string & {})
					| null;
				metadata?: Out_shared_f835bf4df0 | null;
				occurrence?: Out_shared_2e1d66df43 | null;
				_meta?: Record<string, unknown> | null;
				user?: Out_shared_5b5ae60a9c | null;
				tags?: Out_shared_b767c970bd | null;
				contexts?: Out_shared_d0bbe536af | null;
				sdk?: Out_shared_d89ec692c4 | null;
				context?: Record<string, unknown> | null;
				errors?: Out_shared_aa564e8644 | null;
				crashFile?: string | null;
				culprit?: string | null;
				dateCreated?: string | null;
				fingerprints?: Array<string | null> | null;
				groupingConfig?: Out_shared_216423d0f4 | null;
				startTimestamp?: number | null;
				endTimestamp?: number | null;
				measurements?: Out_shared_35c7bd391b | null;
				breakdowns?: Out_shared_b7e291ab80 | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ExternalActor = {
	externalId?: string | null;
	userId?: string | null;
	teamId?: string | null;
	id?: string | null;
	provider?: string | null;
	externalName?: string | null;
	integrationId?: string | null;
} & Record<string, unknown>;
type Out_ExternalIssueLinkResponse = {
	id?: number | null;
	key?: string | null;
	url?: string | null;
	integrationId?: number | null;
	displayName?: string | null;
} & Record<string, unknown>;
type Out_GetFlagLogResponse = {
	data?:
		| ({
				id?: number | null;
				action?: 'created' | 'deleted' | 'updated' | (string & {}) | null;
				createdAt?: string | null;
				createdBy?: string | null;
				createdByType?: ('email' | 'id' | 'name' | (string & {}) | null) | null;
				flag?: string | null;
				provider?:
					| (
							| 'generic'
							| 'flagpole'
							| 'launchdarkly'
							| 'unleash'
							| 'statsig'
							| (string & {})
							| null
					  )
					| null;
				tags?: Record<string, unknown> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_GetReplay = {
	data?:
		| ({
				id?: string | null;
				project_id?: string | null;
				trace_ids?: Array<string | null> | null;
				error_ids?: Array<string | null> | null;
				environment?: string | null;
				tags?:
					| Record<string, Array<string | null>>
					| Array<string | null>
					| null;
				user?: Out_shared_4d897727a6 | null;
				sdk?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				os?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				browser?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				device?: Out_shared_8b969cda4a | null;
				ota_updates?: Out_shared_da0045edf2 | null;
				is_archived?: boolean | null;
				urls?: Array<string | null> | null;
				segment_names?: Array<string | null> | null;
				clicks?: Out_shared_79a53b5c7b | null;
				count_dead_clicks?: number | null;
				count_rage_clicks?: number | null;
				count_errors?: number | null;
				duration?: number | null;
				finished_at?: string | null;
				started_at?: string | null;
				activity?: number | null;
				count_urls?: number | null;
				replay_type?: string | null;
				count_segments?: number | null;
				platform?: string | null;
				releases?: Array<string | null> | null;
				dist?: string | null;
				count_warnings?: number | null;
				count_infos?: number | null;
				has_viewed?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_GetReplayRecordingSegment = {
	data?:
		| ({
				replayId?: string | null;
				segmentId?: number | null;
				projectId?: string | null;
				dateAdded?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_GetReplayViewedBy = {
	data?:
		| ({
				viewed_by?: Array<
					| ({
							id?: string | null;
							name?: string | null;
							username?: string | null;
							email?: string | null;
							avatarUrl?: string | null;
							avatar?: Out_shared_038aa9ad73 | null;
							isActive?: boolean | null;
							hasPasswordAuth?: boolean | null;
							isManaged?: boolean | null;
							dateJoined?: string | null;
							lastLogin?: string | null;
							has2fa?: boolean | null;
							lastActive?: string | null;
							isSuperuser?: boolean | null;
							isStaff?: boolean | null;
							experiments?: Record<string, string> | null;
							emails?: Out_shared_3a50c791f6 | null;
							type?: 'user' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_GroupEventsResponseDict = Array<Out_shared_9becd2287b | null>;
type Out_GroupExternalIssueResponse =
	Array<Out_PlatformExternalIssueResponse | null>;
type Out_GroupHashesResponse = Array<
	| ({
			id?: string | null;
			latestEvent?:
				| ({
						id?: string | null;
						groupID?: string | null;
						eventID?: string | null;
						projectID?: string | null;
						message?: string | null;
						title?: string | null;
						location?: string | null;
						platform?: string | null;
						dateReceived?: string | null;
						size?: number | null;
						entries?: Array<unknown | null> | null;
						dist?: string | null;
						packages?: Record<string, string | null> | null;
						type?:
							| 'default'
							| 'error'
							| 'csp'
							| 'nel'
							| 'hpkp'
							| 'expectct'
							| 'expectstaple'
							| 'transaction'
							| 'generic'
							| 'feedback'
							| (string & {})
							| null;
						metadata?: Out_shared_f835bf4df0 | null;
						occurrence?: Out_shared_2e1d66df43 | null;
						_meta?: Record<string, unknown> | null;
						user?: Out_shared_5b5ae60a9c | null;
						tags?: Out_shared_b767c970bd | null;
						contexts?: Out_shared_d0bbe536af | null;
						sdk?: Out_shared_d89ec692c4 | null;
						context?: Record<string, unknown> | null;
						errors?: Out_shared_aa564e8644 | null;
						crashFile?: string | null;
						culprit?: string | null;
						dateCreated?: string | null;
						fingerprints?: Array<string | null> | null;
						groupingConfig?: Out_shared_216423d0f4 | null;
						startTimestamp?: number | null;
						endTimestamp?: number | null;
						measurements?: Out_shared_35c7bd391b | null;
						breakdowns?: Out_shared_b7e291ab80 | null;
				  } & Record<string, unknown>)
				| Out_shared_9becd2287b
				| null
				| null;
			mergedBySeer?: boolean | null;
			seerMatchDistance?: number | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_InstallInfoResponse = {
	buildId?: string | null;
	state?:
		| 'UPLOADING'
		| 'UPLOADED'
		| 'PROCESSED'
		| 'FAILED'
		| (string & {})
		| null;
	appInfo?: Out_shared_d400d2ef92 | null;
	gitInfo?: Out_shared_a8a4c22a80 | null;
	platform?: string | null;
	projectId?: string | null;
	projectSlug?: string | null;
	buildConfiguration?: string | null;
	isInstallable?: boolean | null;
	installUrl?: string | null;
	installUrlExpiresAt?: string | null;
	downloadCount?: number | null;
	releaseNotes?: string | null;
	installGroups?: Array<string | null> | null;
	isCodeSignatureValid?: boolean | null;
	profileName?: string | null;
	codesigningType?: string | null;
} & Record<string, unknown>;
type Out_IntegrationChannelValidationResponse = {
	detail?: string | null;
	valid?: boolean | null;
} & Record<string, unknown>;
type Out_IntegrationChannelsResponse = {
	warning?: string | null;
	results?: Array<
		| ({
				id?: string | null;
				name?: string | null;
				display?: string | null;
				type?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_IntegrationIssueConfigResponse = {
	id?: string | null;
	name?: string | null;
	icon?: string | null;
	domainName?: string | null;
	accountType?: string | null;
	scopes?: Array<string | null> | null;
	outOfDate?: boolean | null;
	missingFeatures?: Out_shared_db2ccc29ed | null;
	status?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	provider?: Out_shared_269acca8a1 | null;
	linkIssueConfig?: Array<Out_shared_3262cddc7a | null> | null;
	createIssueConfig?: Array<Out_shared_3262cddc7a | null> | null;
} & Record<string, unknown>;
type Out_IntegrationRepositoriesResponse = {
	repos?: Array<
		| ({
				name?: string | null;
				identifier?: string | null;
				isInstalled?: boolean | null;
				defaultBranch?: string | null;
				externalId?: string | null;
				url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	searchable?: boolean | null;
} & Record<string, unknown>;
type Out_IssueEventDetailsResponse = {
	id?: string | null;
	groupID?: string | null;
	eventID?: string | null;
	projectID?: string | null;
	message?: string | null;
	title?: string | null;
	location?: string | null;
	platform?: string | null;
	dateReceived?: string | null;
	size?: number | null;
	entries?: Array<unknown | null> | null;
	dist?: string | null;
	packages?: Record<string, string | null> | null;
	type?:
		| 'default'
		| 'error'
		| 'csp'
		| 'nel'
		| 'hpkp'
		| 'expectct'
		| 'expectstaple'
		| 'transaction'
		| 'generic'
		| 'feedback'
		| (string & {})
		| null;
	metadata?: Out_shared_f835bf4df0 | null;
	occurrence?: Out_shared_2e1d66df43 | null;
	_meta?: Record<string, unknown> | null;
	user?: Out_shared_5b5ae60a9c | null;
	tags?: Out_shared_b767c970bd | null;
	contexts?: Out_shared_d0bbe536af | null;
	sdk?: Out_shared_d89ec692c4 | null;
	context?: Record<string, unknown> | null;
	errors?: Out_shared_aa564e8644 | null;
	crashFile?: string | null;
	culprit?: string | null;
	dateCreated?: string | null;
	fingerprints?: Array<string | null> | null;
	groupingConfig?: Out_shared_216423d0f4 | null;
	startTimestamp?: number | null;
	endTimestamp?: number | null;
	measurements?: Out_shared_35c7bd391b | null;
	breakdowns?: Out_shared_b7e291ab80 | null;
	release?:
		| ({
				id?: number | null;
				commitCount?: number | null;
				data?: Record<string, unknown> | null;
				dateCreated?: string | null;
				dateReleased?: string | null;
				deployCount?: number | null;
				ref?: string | null;
				lastCommit?: Out_shared_b3ea624b71 | null;
				lastDeploy?: Out_shared_a8d2cd2a81 | null;
				status?: 'open' | 'archived' | (string & {}) | null;
				url?: string | null;
				userAgent?: string | null;
				version?: string | null;
				versionInfo?: Out_shared_f01a436bba | null;
		  } & Record<string, unknown>)
		| null;
	userReport?:
		| ({
				id?: string | null;
				eventID?: string | null;
				name?: string | null;
				email?: string | null;
				comments?: string | null;
				dateCreated?: string | null;
				user?: Out_shared_f5bbd715f1 | null;
				event?:
					| ({
							id?: string | null;
							eventID?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
	sdkUpdates?: Array<
		| ({
				type?: 'enableIntegration' | (string & {}) | null;
				integrationName?: string | null;
				integrationUrl?: string | null;
				enables?: Array<
					| Record<string, unknown>
					| ({
							type?: 'updateSdk' | (string & {}) | null;
							sdkName?: string | null;
							newSdkVersion?: string | null;
							sdkUrl?: string | null;
							enables?: Out_shared_8e6d6eeca7 | null;
					  } & Record<string, unknown>)
					| ({
							type?: 'changeSdk' | (string & {}) | null;
							newSdkName?: string | null;
							sdkUrl?: string | null;
							enables?: Out_shared_c682d0a83a | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| ({
				type?: 'updateSdk' | (string & {}) | null;
				sdkName?: string | null;
				newSdkVersion?: string | null;
				sdkUrl?: string | null;
				enables?: Array<
					| ({
							type?: 'enableIntegration' | (string & {}) | null;
							integrationName?: string | null;
							integrationUrl?: string | null;
							enables?: Out_shared_8e6d6eeca7 | null;
					  } & Record<string, unknown>)
					| Record<string, unknown>
					| ({
							type?: 'changeSdk' | (string & {}) | null;
							newSdkName?: string | null;
							sdkUrl?: string | null;
							enables?: Out_shared_5949bcd822 | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| ({
				type?: 'changeSdk' | (string & {}) | null;
				newSdkName?: string | null;
				sdkUrl?: string | null;
				enables?: Array<
					| ({
							type?: 'enableIntegration' | (string & {}) | null;
							integrationName?: string | null;
							integrationUrl?: string | null;
							enables?: Out_shared_c682d0a83a | null;
					  } & Record<string, unknown>)
					| ({
							type?: 'updateSdk' | (string & {}) | null;
							sdkName?: string | null;
							newSdkVersion?: string | null;
							sdkUrl?: string | null;
							enables?: Out_shared_5949bcd822 | null;
					  } & Record<string, unknown>)
					| Record<string, unknown>
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	resolvedWith?: Array<string | null> | null;
	nextEventID?: string | null;
	previousEventID?: string | null;
	formatted?: Out_shared_8c35db3426 | null;
} & Record<string, unknown>;
type Out_IssueIntegrationsResponse = Array<
	| ({
			id?: string | null;
			name?: string | null;
			icon?: string | null;
			domainName?: string | null;
			accountType?: string | null;
			scopes?: Array<string | null> | null;
			outOfDate?: boolean | null;
			missingFeatures?: Out_shared_db2ccc29ed | null;
			status?:
				| 'active'
				| 'disabled'
				| 'pending_deletion'
				| 'deletion_in_progress'
				| (string & {})
				| null;
			provider?: Out_shared_269acca8a1 | null;
			externalIssues?: Array<
				| ({
						id?: string | null;
						key?: string | null;
						url?: string | null;
						title?: string | null;
						description?: string | null;
						displayName?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_LatestBaseSnapshotResponse = {
	head_artifact_id?: string | null;
	project_id?: string | null;
	project_slug?: string | null;
	app_id?: string | null;
	image_count?: number | null;
	images?: Array<
		| ({
				key?: string | null;
				display_name?: string | null;
				group?: string | null;
				image_file_name?: string | null;
				width?: number | null;
				height?: number | null;
				canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
				image_url?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	diff_threshold?: number | null;
	date_added?: string | null;
	vcs_info?:
		| ({
				head_sha?: string | null;
				base_sha?: string | null;
				head_ref?: string | null;
				base_ref?: string | null;
				head_repo_name?: string | null;
				pr_number?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_LatestInstallableBuildResponse = {
	latestArtifact?:
		| ({
				buildId?: string | null;
				state?:
					| 'UPLOADING'
					| 'UPLOADED'
					| 'PROCESSED'
					| 'FAILED'
					| (string & {})
					| null;
				appInfo?: Out_shared_d400d2ef92 | null;
				gitInfo?: Out_shared_a8a4c22a80 | null;
				platform?: string | null;
				projectId?: string | null;
				projectSlug?: string | null;
				buildConfiguration?: string | null;
				isInstallable?: boolean | null;
				installUrl?: string | null;
				installUrlExpiresAt?: string | null;
				downloadCount?: number | null;
				releaseNotes?: string | null;
				installGroups?: Array<string | null> | null;
				isCodeSignatureValid?: boolean | null;
				profileName?: string | null;
				codesigningType?: string | null;
		  } & Record<string, unknown>)
		| null;
	currentArtifact?:
		| ({
				buildId?: string | null;
				state?:
					| 'UPLOADING'
					| 'UPLOADED'
					| 'PROCESSED'
					| 'FAILED'
					| (string & {})
					| null;
				appInfo?: Out_shared_d400d2ef92 | null;
				gitInfo?: Out_shared_a8a4c22a80 | null;
				platform?: string | null;
				projectId?: string | null;
				projectSlug?: string | null;
				buildConfiguration?: string | null;
				isInstallable?: boolean | null;
				installUrl?: string | null;
				installUrlExpiresAt?: string | null;
				downloadCount?: number | null;
				releaseNotes?: string | null;
				installGroups?: Array<string | null> | null;
				isCodeSignatureValid?: boolean | null;
				profileName?: string | null;
				codesigningType?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ListAvailableActionResponse = Array<
	| ({
			type?: string | null;
			handlerGroup?: string | null;
			configSchema?:
				| ({
						$schema?: string | null;
						type?: string | Array<string | null> | null;
						description?: string | null;
						properties?: Out_shared_45cb9a40be | null;
						required?: Array<string | null> | null;
						additionalProperties?: boolean | null;
						enum?: Array<
							string | number | number | boolean | null | null
						> | null;
						default?:
							| string
							| number
							| number
							| boolean
							| Array<string | null>
							| Record<string, string>
							| null
							| null;
						items?: Record<string, unknown> | null;
						allOf?: Array<Record<string, unknown> | null> | null;
						if?: Record<string, unknown> | null;
						then?: Record<string, unknown> | null;
						pattern?: string | null;
				  } & Record<string, unknown>)
				| null;
			dataSchema?:
				| ({
						$schema?: string | null;
						type?: string | Array<string | null> | null;
						description?: string | null;
						properties?: Out_shared_45cb9a40be | null;
						required?: Array<string | null> | null;
						additionalProperties?: boolean | null;
						enum?: Array<
							string | number | number | boolean | null | null
						> | null;
						default?:
							| string
							| number
							| number
							| boolean
							| Array<string | null>
							| Record<string, string>
							| null
							| null;
						items?: Record<string, unknown> | null;
						allOf?: Array<Record<string, unknown> | null> | null;
						if?: Record<string, unknown> | null;
						then?: Record<string, unknown> | null;
						pattern?: string | null;
				  } & Record<string, unknown>)
				| null;
			sentryApp?:
				| ({
						id?: string | null;
						name?: string | null;
						installationId?: string | null;
						installationUuid?: string | null;
						status?:
							| 'unpublished'
							| 'published'
							| 'internal'
							| 'publish_request_inprogress'
							| 'deletion_in_progress'
							| (string & {})
							| null;
						settings?:
							| ({
									type?: 'alert-rule-settings' | (string & {}) | null;
									description?: string | null;
									uri?: string | null;
									required_fields?: Out_shared_5390bc8ce6 | null;
									optional_fields?: Out_shared_ffef97a11f | null;
							  } & Record<string, unknown>)
							| null;
						title?: string | null;
				  } & Record<string, unknown>)
				| null;
			integrations?: Array<
				| ({
						id?: string | null;
						name?: string | null;
						services?: Array<
							| ({
									id?: string | null;
									name?: string | null;
							  } & Record<string, unknown>)
							| null
						> | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			services?: Array<
				| ({
						slug?: string | null;
						name?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			disabledReason?: 'plan' | (string & {}) | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListClientKeysResponse = Array<Out_ProjectKey | null>;
type Out_ListDataForwarderResponse = Array<Out_DataForwarderResponse | null>;
type Out_ListDetectorSerializerResponse = Array<Out_Detector | null>;
type Out_ListEventAttachmentsResponse =
	Array<Out_EventAttachmentDetailsResponse | null>;
type Out_ListFlagLogsResponse = {
	data?: Array<
		| ({
				id?: number | null;
				action?: 'created' | 'deleted' | 'updated' | (string & {}) | null;
				createdAt?: string | null;
				createdBy?: string | null;
				createdByType?: ('email' | 'id' | 'name' | (string & {}) | null) | null;
				flag?: string | null;
				provider?:
					| (
							| 'generic'
							| 'flagpole'
							| 'launchdarkly'
							| 'unleash'
							| 'statsig'
							| (string & {})
							| null
					  )
					| null;
				tags?: Record<string, unknown> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ListMemberOnTeamResponse = Array<
	| ({
			externalUsers?: Array<Out_ExternalActor | null> | null;
			role?: string | null;
			roleName?: string | null;
			id?: string | null;
			email?: string | null;
			name?: string | null;
			user?:
				| ({
						identities?: Out_shared_764260911b | null;
						avatar?: Out_shared_038aa9ad73 | null;
						authenticators?: Out_shared_df4c1a5c20 | null;
						canReset2fa?: boolean | null;
						id?: string | null;
						name?: string | null;
						username?: string | null;
						email?: string | null;
						avatarUrl?: string | null;
						isActive?: boolean | null;
						isSuspended?: boolean | null;
						hasPasswordAuth?: boolean | null;
						isManaged?: boolean | null;
						dateJoined?: string | null;
						lastLogin?: string | null;
						has2fa?: boolean | null;
						lastActive?: string | null;
						isSuperuser?: boolean | null;
						isStaff?: boolean | null;
						experiments?: Record<string, string> | null;
						emails?: Out_shared_3a50c791f6 | null;
				  } & Record<string, unknown>)
				| null;
			orgRole?: string | null;
			pending?: boolean | null;
			expired?: boolean | null;
			flags?: Out_shared_7e9b6157ef | null;
			dateCreated?: string | null;
			inviteStatus?:
				| (
						| 'approved'
						| 'requested_to_be_invited'
						| 'requested_to_join'
						| (string & {})
						| null
				  )
				| null;
			inviterName?: string | null;
			teamRole?: string | null;
			teamSlug?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListOrgMembersResponse = Array<Out_OrganizationMember | null>;
type Out_ListOrgTeamResponse = Array<Out_Team | null>;
type Out_ListOrganizationAIConversationsResponse = Array<
	| ({
			endTimestamp?: number | null;
			errors?: number | null;
			generationDuration?: number | null;
			inputTokens?: number | null;
			llmCalls?: number | null;
			outputTokens?: number | null;
			startTimestamp?: number | null;
			toolCalls?: number | null;
			toolErrors?: number | null;
			toolNames?: Array<string | null> | null;
			totalCost?: number | null;
			totalTokens?: number | null;
			conversationId?: string | null;
			timeSpan?: number | null;
			title?: string | null;
			projectId?: number | null;
			flow?: Array<string | null> | null;
			traceCount?: number | null;
			traceIds?: Array<string | null> | null;
			firstInput?: string | null;
			lastOutput?: string | null;
			user?:
				| ({
						id?: string | null;
						email?: string | null;
						username?: string | null;
						ip_address?: string | null;
				  } & Record<string, unknown>)
				| null;
			projects?: Out_shared_bd16ad9d87 | null;
			webUrl?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListOrganizationCodeMappingsResponse =
	Array<Out_OrganizationCodeMappingResponse | null>;
type Out_ListOrganizationIntegrationResponse =
	Array<Out_OrganizationIntegrationResponse | null>;
type Out_ListOrganizationReleaseCommitsResponse = Array<
	| ({
			id?: string | null;
			message?: string | null;
			dateCreated?: string | null;
			pullRequest?: Out_shared_91611e50e1 | null;
			suspectCommitType?: string | null;
			repository?: Out_shared_6b9c87ff9a | null;
			author?: Out_shared_f0261a7352 | null;
			releases?: Array<
				| ({
						version?: string | null;
						shortVersion?: string | null;
						ref?: string | null;
						url?: string | null;
						dateReleased?: string | null;
						dateCreated?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListOrganizationReleasesResponse =
	Array<Out_CreateOrganizationReleaseResponse | null>;
type Out_ListOrganizationRepositoriesResponse = Array<
	| ({
			url?: string | null;
			provider?: Record<string, string> | null;
			status?:
				| 'active'
				| 'disabled'
				| 'pending_deletion'
				| 'deletion_in_progress'
				| (string & {})
				| null;
			integrationId?: string | null;
			externalSlug?: string | null;
			externalId?: string | null;
			settings?: Out_shared_a8f931f5c9 | null;
			id?: string | null;
			name?: string | null;
			dateCreated?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListOrganizationTagsResponse = Array<Out_TagKeyDetailsDict | null>;
type Out_ListOrganizationTraceMetricsResponse = Array<
	| ({
			name?: string | null;
			type?: 'counter' | 'gauge' | 'distribution' | (string & {}) | null;
			unit?: string | null;
			count?: number | null;
			lastSeen?: number | null;
			context?:
				| ({
						brief?: string | null;
						details?: Array<string | null> | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListProjectDebugFilesResponse = Array<
	| ({
			id?: string | null;
			uuid?: string | null;
			debugId?: string | null;
			codeId?: string | null;
			cpuName?: string | null;
			objectName?: string | null;
			symbolType?: string | null;
			headers?: Record<string, string> | null;
			size?: number | null;
			sha1?: string | null;
			dateCreated?: string | null;
			data?: Out_shared_99a9b919d4 | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListProjectUserFeedbackResponse =
	Array<Out_SubmitUserFeedbackResponse | null>;
type Out_ListProjectUsersResponse = Array<
	| ({
			id?: string | null;
			tagValue?: string | null;
			identifier?: number | string | null | null;
			username?: string | null;
			email?: string | null;
			name?: string | null;
			ipAddress?: string | null;
			avatarUrl?: string | null;
			hash?: string | null;
			dateCreated?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListReleaseFiles = Array<Out_ReleaseFileResponse | null>;
type Out_ListReleaseSetupSteps = Array<
	| ({
			step?: 'tag' | 'repo' | 'commit' | 'deploy' | (string & {}) | null;
			complete?: boolean | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListReplayClicks = {
	data?: Array<
		| ({
				node_id?: number | null;
				timestamp?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ListReplayDeletionJobs = {
	data?: Array<
		| ({
				id?: number | null;
				dateCreated?: string | null;
				dateUpdated?: string | null;
				rangeStart?: string | null;
				rangeEnd?: string | null;
				environments?: Array<string | null> | null;
				status?: string | null;
				query?: string | null;
				countDeleted?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ListReplays = {
	data?: Array<
		| ({
				id?: string | null;
				project_id?: string | null;
				trace_ids?: Array<string | null> | null;
				error_ids?: Array<string | null> | null;
				environment?: string | null;
				tags?:
					| Record<string, Array<string | null>>
					| Array<string | null>
					| null;
				user?: Out_shared_4d897727a6 | null;
				sdk?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				os?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				browser?:
					| ({
							name?: string | null;
							version?: string | null;
					  } & Record<string, unknown>)
					| null;
				device?: Out_shared_8b969cda4a | null;
				ota_updates?: Out_shared_da0045edf2 | null;
				is_archived?: boolean | null;
				urls?: Array<string | null> | null;
				segment_names?: Array<string | null> | null;
				clicks?: Out_shared_79a53b5c7b | null;
				count_dead_clicks?: number | null;
				count_rage_clicks?: number | null;
				count_errors?: number | null;
				duration?: number | null;
				finished_at?: string | null;
				started_at?: string | null;
				activity?: number | null;
				count_urls?: number | null;
				replay_type?: string | null;
				count_segments?: number | null;
				platform?: string | null;
				releases?: Array<string | null> | null;
				dist?: string | null;
				count_warnings?: number | null;
				count_infos?: number | null;
				has_viewed?: boolean | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ListSelectors = {
	data?: Array<
		| ({
				count_dead_clicks?: number | null;
				count_rage_clicks?: number | null;
				dom_element?: string | null;
				element?:
					| ({
							alt?: string | null;
							aria_label?: string | null;
							class?: Array<string | null> | null;
							component_name?: string | null;
							id?: string | null;
							role?: string | null;
							tag?: string | null;
							testid?: string | null;
							title?: string | null;
					  } & Record<string, unknown>)
					| null;
				project_id?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ListTeamProjectResponse = Array<Out_ProjectSummary | null>;
type Out_ListTraceItemAttributesResponse = Array<
	| ({
			key?: string | null;
			name?: string | null;
			secondaryAliases?: Array<string | null> | null;
			attributeSource?:
				| ({
						source_type?: 'sentry' | 'user' | (string & {}) | null;
						is_transformed_alias?: boolean | null;
				  } & Record<string, unknown>)
				| null;
			attributeType?:
				| 'string'
				| 'number'
				| 'boolean'
				| 'array'
				| (string & {})
				| null;
			context?:
				| ({
						isConvention?: boolean | null;
						isCustom?: boolean | null;
						brief?: string | null;
						isDeprecated?: boolean | null;
						details?: Array<string | null> | null;
						examples?: Array<string | number | number | boolean | null> | null;
						replacementAttribute?: string | null;
						isInOtel?: boolean | null;
						unit?:
							| 'byte'
							| 'currency'
							| 'millisecond'
							| 'percentage'
							| 'second'
							| (string & {})
							| null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ListWorkflow = Array<Out_Workflow | null>;
type Out_Monitor = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	status?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	isMuted?: boolean | null;
	isUpserting?: boolean | null;
	config?:
		| ({
				schedule_type?: 'crontab' | 'interval' | (string & {}) | null;
				schedule?: Out_shared_e7c36b9aae | null;
				checkin_margin?: number | null;
				max_runtime?: number | null;
				timezone?: string | null;
				failure_issue_threshold?: number | null;
				recovery_threshold?: number | null;
				alert_rule_id?: number | null;
		  } & Record<string, unknown>)
		| null;
	dateCreated?: string | null;
	project?:
		| ({
				stats?: Out_shared_1facdc9ad1 | null;
				transactionStats?: Array<Array<number | null> | null> | null;
				sessionStats?: Out_shared_a4b9c754f9 | null;
				id?: string | null;
				slug?: string | null;
				name?: string | null;
				platform?: string | null;
				dateCreated?: string | null;
				isBookmarked?: boolean | null;
				isMember?: boolean | null;
				features?: Array<string | null> | null;
				firstEvent?: string | null;
				firstTransactionEvent?: boolean | null;
				access?: Array<string | null> | null;
				hasAccess?: boolean | null;
				hasFeedbacks?: boolean | null;
				hasFlags?: boolean | null;
				hasMinifiedStackTrace?: boolean | null;
				hasMonitors?: boolean | null;
				hasNewFeedbacks?: boolean | null;
				hasProfiles?: boolean | null;
				hasReplays?: boolean | null;
				hasSessions?: boolean | null;
				hasInsightsHttp?: boolean | null;
				hasInsightsDb?: boolean | null;
				hasInsightsAssets?: boolean | null;
				hasInsightsAppStart?: boolean | null;
				hasInsightsScreenLoad?: boolean | null;
				hasInsightsVitals?: boolean | null;
				hasInsightsCaches?: boolean | null;
				hasInsightsQueues?: boolean | null;
				hasInsightsAgentMonitoring?: boolean | null;
				hasInsightsMCP?: boolean | null;
				hasLogs?: boolean | null;
				hasTraceMetrics?: boolean | null;
				isInternal?: boolean | null;
				isPublic?: boolean | null;
				avatar?: Out_shared_79dc882322 | null;
				color?: string | null;
				status?: string | null;
		  } & Record<string, unknown>)
		| null;
	environments?: Array<
		| ({
				name?: string | null;
				status?:
					| 'active'
					| 'disabled'
					| 'pending_deletion'
					| 'deletion_in_progress'
					| 'ok'
					| 'error'
					| (string & {})
					| null;
				isMuted?: boolean | null;
				dateCreated?: string | null;
				lastCheckIn?: string | null;
				nextCheckIn?: string | null;
				nextCheckInLatest?: string | null;
				activeIncident?:
					| ({
							startingTimestamp?: string | null;
							resolvingTimestamp?: string | null;
							brokenNotice?:
								| ({
										userNotifiedTimestamp?: string | null;
										environmentMutedTimestamp?: string | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
	owner?:
		| ({
				type?: 'user' | 'team' | (string & {}) | null;
				id?: string | null;
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_MonitorList = Array<Out_Monitor | null>;
type Out_NotebookBlockResponse = {
	id?: string | null;
	position?: number | null;
	kind?: string | null;
	title?: string | null;
	content?: string | null;
	generationPrompt?: string | null;
	generatedContent?: string | null;
	output?:
		| (Record<string, unknown> | null)
		| Array<unknown | null>
		| string
		| number
		| boolean
		| null;
	outputStatus?: string | null;
	currentExecution?:
		| ({
				id?: string | null;
				status?: string | null;
				executor?: string | null;
				schemaVersion?: number | null;
				startedAt?: string | null;
				completedAt?: string | null;
				error?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
		  } & Record<string, unknown>)
		| null;
	config?: Record<
		string,
		| (Record<string, unknown> | null)
		| Array<unknown | null>
		| string
		| number
		| boolean
	> | null;
	display?: Record<
		string,
		| (Record<string, unknown> | null)
		| Array<unknown | null>
		| string
		| number
		| boolean
	> | null;
	dependencies?: Array<string | null> | null;
	parameterKeys?: Array<string | null> | null;
	version?: number | null;
	staleAt?: string | null;
	createdBy?: string | null;
	lastEditedBy?: string | null;
	producerKey?: string | null;
	producerRevision?: number | null;
} & Record<string, unknown>;
type Out_NotebookDetailsResponse = {
	id?: string | null;
	title?: string | null;
	summary?: string | null;
	summaryDescription?: string | null;
	status?: string | null;
	sourceType?: string | null;
	createdBy?: string | null;
	creator?:
		| ({
				type?:
					| 'user'
					| 'service_account'
					| 'system'
					| 'integration'
					| 'agent'
					| 'unknown'
					| (string & {})
					| null;
				id?: string | null;
		  } & Record<string, unknown>)
		| null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	version?: number | null;
	blockCount?: number | null;
	isFavorited?: boolean | null;
	titleGeneration?:
		| ({
				status?: string | null;
		  } & Record<string, unknown>)
		| null;
	orchestration?:
		| ({
				phase?: string | null;
				status?: string | null;
				heartbeatAt?: string | null;
				notebookRevision?: number | null;
		  } & Record<string, unknown>)
		| null;
	template?:
		| ({
				key?: string | null;
				version?: number | null;
		  } & Record<string, unknown>)
		| null;
	source?:
		| ({
				snapshot?: Record<
					string,
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
				> | null;
				type?: string | null;
				ref?: Record<
					string,
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
				> | null;
				revision?: number | null;
		  } & Record<string, unknown>)
		| null;
	filters?: Record<
		string,
		| (Record<string, unknown> | null)
		| Array<unknown | null>
		| string
		| number
		| boolean
	> | null;
	projectIds?: Array<number | null> | null;
	parameters?: Array<
		| ({
				id?: string | null;
				key?: string | null;
				label?: string | null;
				description?: string | null;
				type?: string | null;
				required?: boolean | null;
				constraints?: Record<
					string,
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
				> | null;
				defaultValue?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
				savedValue?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
				source?: string | null;
				position?: number | null;
				version?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	blocks?: Array<Out_NotebookBlockResponse | null> | null;
	actionRequests?: Array<
		| ({
				id?: string | null;
				key?: string | null;
				reportRevision?: number | null;
				primary?: boolean | null;
				anchor?:
					| ({
							type?: string | null;
							id?: string | null;
							blockId?: string | null;
					  } & Record<string, unknown>)
					| null;
				title?: string | null;
				rationale?: string | null;
				impact?: string | null;
				state?: string | null;
				reason?: string | null;
				action?: Record<
					string,
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
				> | null;
				canApply?: boolean | null;
				cannotApplyReason?:
					| (
							| 'investigation_archived'
							| 'not_suggested'
							| 'unsupported_action'
							| 'no_access'
							| 'not_target_detector'
							| 'detector_not_found'
							| 'permission_denied'
							| 'dynamic_detector'
							| (string & {})
							| null
					  )
					| null;
				appliedBy?:
					| ({
							identities?: Out_shared_764260911b | null;
							avatar?: Out_shared_038aa9ad73 | null;
							authenticators?: Out_shared_df4c1a5c20 | null;
							canReset2fa?: boolean | null;
							id?: string | null;
							name?: string | null;
							username?: string | null;
							email?: string | null;
							avatarUrl?: string | null;
							isActive?: boolean | null;
							isSuspended?: boolean | null;
							hasPasswordAuth?: boolean | null;
							isManaged?: boolean | null;
							dateJoined?: string | null;
							lastLogin?: string | null;
							has2fa?: boolean | null;
							lastActive?: string | null;
							isSuperuser?: boolean | null;
							isStaff?: boolean | null;
							experiments?: Record<string, string> | null;
							emails?: Out_shared_3a50c791f6 | null;
					  } & Record<string, unknown>)
					| null;
				appliedDetails?:
					| ({
							detectorId?: string | null;
							detectorName?: string | null;
							fields?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| ({
							provider?: 'datadog' | 'gcp' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
					| null;
				dateApplied?: string | null;
				error?:
					| ({
							code?:
								| 'already_applied'
								| 'withdrawn'
								| 'stale'
								| 'validation_failed'
								| 'action_changed'
								| 'not_stale'
								| 'not_retryable'
								| (string & {})
								| null;
							current?: Record<string, number | number | string | null> | null;
							messages?: Array<string | null> | null;
					  } & Record<string, unknown>)
					| null;
				followUp?:
					| ({
							status?:
								| 'accepted'
								| 'dispatched'
								| 'acknowledged'
								| 'failed'
								| (string & {})
								| null;
							reason?:
								| (
										| 'workflow_version_conflict'
										| 'idempotency_conflict'
										| 'invalid_command_target'
										| 'action_requests_report_changed'
										| 'run_cancelled'
										| 'run_failed'
										| 'provider_not_connected'
										| 'provider_already_used'
										| (string & {})
										| null
								  )
								| null;
							rerun?:
								| ('started' | 'held' | 'skipped' | (string & {}) | null)
								| null;
							retryable?: boolean | null;
					  } & Record<string, unknown>)
					| null;
				dateCreated?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrgAuthToken = {
	id?: string | null;
	name?: string | null;
	scopes?: Array<string | null> | null;
	tokenLastCharacters?: string | null;
	dateCreated?: string | null;
	dateLastUsed?: string | null;
	projectLastUsedId?: string | null;
	token?: string | null;
} & Record<string, unknown>;
type Out_OrgAuthTokenListResponse = Array<Out_OrgAuthToken | null>;
type Out_OrganizationCodeMappingResponse = {
	id?: string | null;
	projectId?: string | null;
	projectSlug?: string | null;
	repoId?: string | null;
	repoName?: string | null;
	integrationId?: string | null;
	provider?: Out_shared_c2c9fdab64 | null;
	stackRoot?: string | null;
	sourceRoot?: string | null;
	defaultBranch?: string | null;
	automaticallyGenerated?: boolean | null;
	hasCodeOwner?: boolean | null;
} & Record<string, unknown>;
type Out_OrganizationCodeOwnersAssociationsResponse = Record<
	string,
	{
		associations?: Record<string, string> | null;
		errors?:
			| ({
					missing_user_emails?: Array<string | null> | null;
					missing_external_users?: Array<string | null> | null;
					missing_external_teams?: Array<string | null> | null;
					teams_without_access?: Array<string | null> | null;
					users_without_access?: Array<string | null> | null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>
>;
type Out_OrganizationConfigIntegrationsEndpointResponse = {
	providers?: Array<
		| ({
				key?: string | null;
				slug?: string | null;
				name?: string | null;
				metadata?:
					| ({
							description?: string | null;
							features?: Array<
								| ({
										description?: string | null;
										featureGate?: string | null;
								  } & Record<string, unknown>)
								| null
							> | null;
							author?: string | null;
							noun?: string | null;
							issue_url?: string | null;
							source_url?: string | null;
							aspects?: Out_shared_b9c25a1c72 | null;
					  } & Record<string, unknown>)
					| null;
				canAdd?: boolean | null;
				canDisable?: boolean | null;
				features?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrganizationEnvironmentResponse = Array<
	| ({
			id?: string | null;
			name?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_OrganizationEventsDroppedResponse = {
	meta?:
		| ({
				dataset?: string | null;
				start?: number | null;
				end?: number | null;
				interval?: number | null;
				suppressedDrops?: Array<
					| ({
							cause?: string | null;
							category?: string | null;
							outcome?: string | null;
							reason?: string | null;
							count?: number | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
	droppedEvents?: Array<Out_shared_9ce5818f47 | null> | null;
	acceptedEvents?: Array<Out_shared_9ce5818f47 | null> | null;
} & Record<string, unknown>;
type Out_OrganizationEventsResponseDict = {
	data?: Array<Record<string, unknown> | null> | null;
	meta?:
		| ({
				fields?: Record<string, string> | null;
				units?: Record<string, string | null> | null;
				tips?: Record<string, string> | null;
				datasetReason?: string | null;
				isMetricsData?: boolean | null;
				isMetricsExtractedData?: boolean | null;
				dataset?: string | null;
				discoverSplitDecision?:
					| 'error-events'
					| 'transaction-like'
					| (string & {})
					| null;
				dataScanned?: string | null;
				bytesScanned?: number | null;
				routingHint?: string | null;
				debug_info?: unknown | null;
				ingestion?: Out_shared_ee1e22223c | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_OrganizationEventsTimeseriesResponse = {
	meta?:
		| ({
				dataset?: string | null;
				start?: number | null;
				end?: number | null;
				ingestion?: Out_shared_ee1e22223c | null;
		  } & Record<string, unknown>)
		| null;
	timeSeries?: Array<
		| ({
				values?: Array<
					| ({
							timestamp?: number | null;
							value?: number | null;
							incomplete?: boolean | null;
							comparisonValue?: number | null;
							filled?: boolean | null;
							smoothed?: boolean | null;
							comparisonFilled?: boolean | null;
							comparisonSmoothed?: boolean | null;
							sampleCount?: number | null;
							sampleRate?: number | null;
							confidence?: ('low' | 'high' | (string & {}) | null) | null;
							incompleteReason?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				yAxis?: string | null;
				groupBy?: Array<
					| ({
							key?: string | null;
							value?: string | number | null | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				meta?:
					| ({
							order?: number | null;
							isOther?: boolean | null;
							valueUnit?: string | null;
							dataScanned?: 'partial' | 'full' | (string & {}) | null;
							valueType?: string | null;
							interval?: number | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrganizationGroupIndexGetResponse = Array<
	| ({
			id?: string | null;
			shareId?: string | null;
			shortId?: string | null;
			title?: string | null;
			culprit?: string | null;
			permalink?: string | null;
			logger?: string | null;
			level?:
				| 'sample'
				| 'debug'
				| 'info'
				| 'warning'
				| 'error'
				| 'fatal'
				| 'unknown'
				| (string & {})
				| null;
			status?:
				| 'resolved'
				| 'ignored'
				| 'pending_deletion'
				| 'pending_merge'
				| 'reprocessing'
				| 'unresolved'
				| (string & {})
				| null;
			statusDetails?: Out_shared_124f75f5e3 | null;
			substatus?:
				| (
						| 'archived_until_escalating'
						| 'archived_until_condition_met'
						| 'archived_forever'
						| 'escalating'
						| 'ongoing'
						| 'regressed'
						| 'new'
						| (string & {})
						| null
				  )
				| null;
			isPublic?: boolean | null;
			platform?: string | null;
			priority?: ('low' | 'medium' | 'high' | (string & {}) | null) | null;
			priorityLockedAt?: string | null;
			seerFixabilityScore?: number | null;
			seerAutofixLastTriggered?: string | null;
			seerExplorerAutofixLastTriggered?: string | null;
			project?: Out_shared_e65a978438 | null;
			type?:
				| 'default'
				| 'error'
				| 'csp'
				| 'nel'
				| 'hpkp'
				| 'expectct'
				| 'expectstaple'
				| 'transaction'
				| 'generic'
				| 'feedback'
				| (string & {})
				| null;
			issueType?: string | null;
			issueCategory?: string | null;
			metadata?: Out_shared_3966510f6f | null;
			numComments?: number | null;
			assignedTo?: Out_shared_c5d83cb76d | null;
			isBookmarked?: boolean | null;
			isSubscribed?: boolean | null;
			subscriptionDetails?: Out_shared_b6728e06a4 | null;
			hasSeen?: boolean | null;
			annotations?: Out_shared_ef85edd8a3 | null;
			isUnhandled?: boolean | null;
			count?: string | null;
			userCount?: number | null;
			firstSeen?: string | null;
			lastSeen?: string | null;
			derivedData?: Out_shared_a06a1397bb | null;
			stats?: Record<string, Array<Array<number | null> | null>> | null;
			lifetime?:
				| ({
						count?: string | null;
						userCount?: number | null;
						firstSeen?: string | null;
						lastSeen?: string | null;
						stats?: null | null;
				  } & Record<string, unknown>)
				| null;
			filtered?:
				| ({
						count?: string | null;
						userCount?: number | null;
						firstSeen?: string | null;
						lastSeen?: string | null;
						stats?: Record<string, Array<Array<number | null> | null>> | null;
				  } & Record<string, unknown>)
				| null;
			sessionCount?: number | null;
			inbox?:
				| ({
						reason?: number | null;
						reason_details?:
							| ({
									until?: string | null;
									count?: number | null;
									window?: number | null;
									user_count?: number | null;
									user_window?: number | null;
							  } & Record<string, unknown>)
							| null;
						date_added?: string | null;
				  } & Record<string, unknown>)
				| null;
			owners?: Array<
				| ({
						type?: string | null;
						owner?: string | null;
						date_added?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			integrationIssues?: Array<
				| ({
						id?: string | null;
						key?: string | null;
						title?: string | null;
						description?: string | null;
						displayName?: string | null;
						integrationKey?: string | null;
						integrationName?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			sentryAppIssues?: Array<Out_PlatformExternalIssueResponse | null> | null;
			latestEventHasAttachments?: boolean | null;
			matchingEventId?: string | null;
			matchingEventEnvironment?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_OrganizationGroupIndexPutResponse = {
	assignedTo?:
		| ({
				type?: 'user' | 'team' | (string & {}) | null;
				id?: string | null;
				name?: string | null;
				email?: string | null;
		  } & Record<string, unknown>)
		| null;
	discard?: boolean | null;
	hasSeen?: boolean | null;
	inbox?: boolean | null;
	isBookmarked?: boolean | null;
	isPublic?: boolean | null;
	isSubscribed?: boolean | null;
	merge?:
		| ({
				parent?: string | null;
				children?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	priority?: string | null;
	shareId?: string | null;
	status?: string | null;
	statusDetails?:
		| ({
				inNextRelease?: boolean | null;
				inRelease?: string | null;
				inCommit?:
					| ({
							commit?: string | null;
							repository?: string | null;
					  } & Record<string, unknown>)
					| null;
				ignoreDuration?: number | null;
				ignoreCount?: number | null;
				ignoreWindow?: number | null;
				ignoreUserCount?: number | null;
				ignoreUserWindow?: number | null;
		  } & Record<string, unknown>)
		| null;
	subscriptionDetails?:
		| ({
				disabled?: boolean | null;
				reason?: string | null;
		  } & Record<string, unknown>)
		| null;
	substatus?: string | null;
} & Record<string, unknown>;
type Out_OrganizationIntegrationResponse = {
	id?: string | null;
	name?: string | null;
	icon?: string | null;
	domainName?: string | null;
	accountType?: string | null;
	scopes?: Array<string | null> | null;
	outOfDate?: boolean | null;
	missingFeatures?: Out_shared_db2ccc29ed | null;
	status?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	provider?: Out_shared_269acca8a1 | null;
	configOrganization?: unknown | null;
	configData?: unknown | null;
	externalId?: string | null;
	organizationId?: number | null;
	organizationIntegrationStatus?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	gracePeriodEnd?: string | null;
} & Record<string, unknown>;
type Out_OrganizationIssueView = {
	id?: string | null;
	createdBy?:
		| ({
				identities?: Out_shared_764260911b | null;
				avatar?: Out_shared_038aa9ad73 | null;
				authenticators?: Out_shared_df4c1a5c20 | null;
				canReset2fa?: boolean | null;
				id?: string | null;
				name?: string | null;
				username?: string | null;
				email?: string | null;
				avatarUrl?: string | null;
				isActive?: boolean | null;
				isSuspended?: boolean | null;
				hasPasswordAuth?: boolean | null;
				isManaged?: boolean | null;
				dateJoined?: string | null;
				lastLogin?: string | null;
				has2fa?: boolean | null;
				lastActive?: string | null;
				isSuperuser?: boolean | null;
				isStaff?: boolean | null;
				experiments?: Record<string, string> | null;
				emails?: Out_shared_3a50c791f6 | null;
		  } & Record<string, unknown>)
		| null;
	name?: string | null;
	query?: string | null;
	querySort?:
		| 'date'
		| 'new'
		| 'trends'
		| 'freq'
		| 'user'
		| 'inbox'
		| 'recommended'
		| (string & {})
		| null;
	projects?: Array<number | null> | null;
	environments?: Array<string | null> | null;
	timeFilters?:
		| ({
				start?: string | null;
				end?: string | null;
				period?: string | null;
				utc?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	lastVisited?: string | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	starred?: boolean | null;
	stars?: number | null;
} & Record<string, unknown>;
type Out_OrganizationIssueViewList = Array<Out_OrganizationIssueView | null>;
type Out_OrganizationMember = {
	externalUsers?: Array<Out_ExternalActor | null> | null;
	id?: string | null;
	email?: string | null;
	name?: string | null;
	user?: Out_shared_379483ba90 | null;
	orgRole?: string | null;
	pending?: boolean | null;
	expired?: boolean | null;
	flags?: Out_shared_7e9b6157ef | null;
	dateCreated?: string | null;
	inviteStatus?:
		| (
				| 'approved'
				| 'requested_to_be_invited'
				| 'requested_to_join'
				| (string & {})
				| null
		  )
		| null;
	inviterName?: string | null;
} & Record<string, unknown>;
type Out_OrganizationMemberSCIM = {
	active?: boolean | null;
	schemas?: Array<string | null> | null;
	id?: string | null;
	userName?: string | null;
	name?:
		| ({
				givenName?: string | null;
				familyName?: string | null;
		  } & Record<string, unknown>)
		| null;
	emails?: Array<
		| ({
				primary?: boolean | null;
				value?: string | null;
				type?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	meta?:
		| ({
				resourceType?: string | null;
		  } & Record<string, unknown>)
		| null;
	sentryOrgRole?: string | null;
} & Record<string, unknown>;
type Out_OrganizationMemberTeamDetails = {
	isActive?: boolean | null;
	teamRole?: 'contributor' | 'admin' | (string & {}) | null;
} & Record<string, unknown>;
type Out_OrganizationMemberWithRoles = {
	externalUsers?: Array<Out_ExternalActor | null> | null;
	role?: string | null;
	roleName?: string | null;
	id?: string | null;
	email?: string | null;
	name?: string | null;
	user?: Out_shared_379483ba90 | null;
	orgRole?: string | null;
	pending?: boolean | null;
	expired?: boolean | null;
	flags?: Out_shared_7e9b6157ef | null;
	dateCreated?: string | null;
	inviteStatus?:
		| (
				| 'approved'
				| 'requested_to_be_invited'
				| 'requested_to_join'
				| (string & {})
				| null
		  )
		| null;
	inviterName?: string | null;
	teams?: Array<string | null> | null;
	teamRoles?: Array<
		| ({
				teamSlug?: string | null;
				role?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	isOnlyOwner?: boolean | null;
	orgRoleList?: Array<
		| ({
				id?: string | null;
				name?: string | null;
				desc?: string | null;
				scopes?: Array<string | null> | null;
				allowed?: boolean | null;
				isAllowed?: boolean | null;
				isRetired?: boolean | null;
				isTeamRolesAllowed?: boolean | null;
				is_global?: boolean | null;
				isGlobal?: boolean | null;
				minimumTeamRole?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	teamRoleList?: Array<
		| ({
				id?: string | null;
				name?: string | null;
				desc?: string | null;
				scopes?: Array<string | null> | null;
				allowed?: boolean | null;
				isAllowed?: boolean | null;
				isRetired?: boolean | null;
				isTeamRolesAllowed?: boolean | null;
				isMinimumRoleFor?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrganizationRelayResponse = Array<
	| ({
			relayId?: string | null;
			version?: string | null;
			publicKey?: string | null;
			firstSeen?: string | null;
			lastSeen?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_OrganizationSentryAppDetailsResponse =
	Array<Out_SentryAppDetailsResponse | null>;
type Out_OrganizationStatsSummaryResponse = {
	start?: string | null;
	end?: string | null;
	projects?: Array<
		| ({
				id?: number | null;
				slug?: string | null;
				stats?: Array<
					| ({
							category?: string | null;
							outcomes?: Record<string, number> | null;
							totals?: Record<string, number> | null;
							reason?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OrganizationTraceMetaResponse = {
	uptimeCount?: number | null;
	errorsCount?: number | null;
	logsCount?: number | null;
	metricsCount?: number | null;
	performanceIssuesCount?: number | null;
	spansCount?: number | null;
	transactionChildCountMap?: Array<
		| ({
				'transaction.event_id'?: string | null;
				'count()'?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	spansCountMap?: Record<string, number> | null;
} & Record<string, unknown>;
type Out_OrganizationTraceResponse = Array<
	| ({
			description?: string | null;
			event_id?: string | null;
			project_id?: number | null;
			project_slug?: string | null;
			transaction?: string | null;
			event_type?: 'span' | (string & {}) | null;
			children?: Out_shared_8b3c4e2a50 | null;
			errors?: Out_shared_b498489c2f | null;
			occurrences?: Out_shared_74f5de4be8 | null;
			duration?: number | null;
			end_timestamp?: number | null;
			measurements?: Record<string, number> | null;
			browser_web_vital?: Record<string, number> | null;
			mobile_app_vital?: Record<string, number> | null;
			op?: string | null;
			name?: string | null;
			parent_span_id?: string | null;
			profile_id?: string | null;
			profiler_id?: string | null;
			sdk_name?: string | null;
			start_timestamp?: number | null;
			is_transaction?: boolean | null;
			transaction_id?: string | null;
			additional_attributes?: Record<
				string,
				string | number | number | boolean
			> | null;
	  } & Record<string, unknown>)
	| Out_shared_6ad4fd791b
	| ({
			description?: string | null;
			event_id?: string | null;
			project_id?: number | null;
			project_slug?: string | null;
			transaction?: string | null;
			event_type?: 'uptime_check' | (string & {}) | null;
			children?: Out_shared_8b3c4e2a50 | null;
			errors?: Out_shared_b498489c2f | null;
			occurrences?: Out_shared_74f5de4be8 | null;
			transaction_id?: string | null;
			op?: string | null;
			start_timestamp?: number | null;
			end_timestamp?: number | null;
			duration?: number | null;
			name?: string | null;
			region_name?: string | null;
			additional_attributes?:
				| ({
						id?: string | null;
						trace?: string | null;
						span_id?: string | null;
						environment?: string | null;
						guid?: string | null;
						subscription_id?: string | null;
						check_id?: string | null;
						check_status?:
							| 'success'
							| 'failure'
							| 'missed_window'
							| 'disallowed_by_robots'
							| (string & {})
							| null;
						region?: string | null;
						scheduled_check_time_us?: number | null;
						actual_check_time_us?: number | null;
						check_duration_us?: number | null;
						status_reason_type?:
							| 'timeout'
							| 'dns_error'
							| 'failure'
							| 'tls_error'
							| 'connection_error'
							| 'redirect_error'
							| 'miss_produced'
							| 'miss_backfill'
							| 'assertion_compilation_error'
							| 'assertion_evaluation_error'
							| (string & {})
							| null;
						status_reason_description?: string | null;
						assertion_failure_data?: string | null;
						method?:
							| 'GET'
							| 'POST'
							| 'HEAD'
							| 'PUT'
							| 'DELETE'
							| 'PATCH'
							| 'OPTIONS'
							| (string & {})
							| null;
						original_url?: string | null;
						request_sequence?: number | null;
						request_type?:
							| 'GET'
							| 'POST'
							| 'HEAD'
							| 'PUT'
							| 'DELETE'
							| 'PATCH'
							| 'OPTIONS'
							| (string & {})
							| null;
						request_url?: string | null;
						http_status_code?: number | null;
						request_body_size_bytes?: number | null;
						response_body_size_bytes?: number | null;
						request_duration_us?: number | null;
						dns_lookup_start_us?: number | null;
						dns_lookup_duration_us?: number | null;
						tcp_connection_start_us?: number | null;
						tcp_connection_duration_us?: number | null;
						tls_handshake_start_us?: number | null;
						tls_handshake_duration_us?: number | null;
						time_to_first_byte_start_us?: number | null;
						time_to_first_byte_duration_us?: number | null;
						send_request_start_us?: number | null;
						send_request_duration_us?: number | null;
						receive_response_start_us?: number | null;
						receive_response_duration_us?: number | null;
						incident_status?: number | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_OutcomesResponse = {
	start?: string | null;
	end?: string | null;
	intervals?: Array<string | null> | null;
	groups?: Array<
		| ({
				by?: Record<string, string | number> | null;
				totals?: Record<string, number> | null;
				series?: Record<string, Array<number | null>> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_OutgoingNotificationAction = {
	id?: number | null;
	organizationId?: number | null;
	integrationId?: number | null;
	sentryAppId?: number | null;
	projects?: Array<number | null> | null;
	serviceType?: string | null;
	triggerType?: string | null;
	targetType?: string | null;
	targetIdentifier?: string | null;
	targetDisplay?: string | null;
} & Record<string, unknown>;
type Out_PlatformExternalIssueResponse = {
	id?: string | null;
	issueId?: string | null;
	serviceType?: string | null;
	displayName?: string | null;
	webUrl?: string | null;
} & Record<string, unknown>;
type Out_PreprodArtifactAssembleResponse = {
	state?: string | null;
	missingChunks?: Array<string | null> | null;
	artifactUrl?: string | null;
} & Record<string, unknown>;
type Out_PreviousReleaseWithCommitsResponse =
	| Out_CreateOrganizationReleaseResponse
	| Record<string, unknown>;
type Out_ProjectCodeOwners = {
	codeMapping?:
		| ({
				id?: string | null;
				projectId?: string | null;
				projectSlug?: string | null;
				repoId?: string | null;
				repoName?: string | null;
				integrationId?: string | null;
				provider?: Out_shared_c2c9fdab64 | null;
				stackRoot?: string | null;
				sourceRoot?: string | null;
				defaultBranch?: string | null;
				automaticallyGenerated?: boolean | null;
				hasCodeOwner?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	ownershipSyntax?: string | null;
	errors?:
		| ({
				missing_user_emails?: Array<string | null> | null;
				missing_external_users?: Array<string | null> | null;
				missing_external_teams?: Array<string | null> | null;
				teams_without_access?: Array<string | null> | null;
				users_without_access?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	schema?:
		| ({
				$version?: number | null;
				rules?: Out_shared_47ba6b90bc | null;
		  } & Record<string, unknown>)
		| Record<string, unknown>
		| null;
	codeOwnersUrl?: string | null;
	id?: string | null;
	raw?: string | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	dateSynced?: string | null;
	codeMappingId?: string | null;
	provider?: string | null;
} & Record<string, unknown>;
type Out_ProjectCodeOwnersList = Array<Out_ProjectCodeOwners | null>;
type Out_ProjectFilterResponse = Array<
	| ({
			id?: string | null;
			active?: boolean | Array<string | null> | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ProjectKey = {
	id?: string | null;
	name?: string | null;
	label?: string | null;
	public?: string | null;
	secret?: string | null;
	projectId?: number | null;
	isActive?: boolean | null;
	rateLimit?:
		| ({
				window?: number | null;
				count?: number | null;
		  } & Record<string, unknown>)
		| null;
	dsn?:
		| ({
				secret?: string | null;
				public?: string | null;
				csp?: string | null;
				security?: string | null;
				minidump?: string | null;
				nel?: string | null;
				unreal?: string | null;
				crons?: string | null;
				cdn?: string | null;
				playstation?: string | null;
				integration?: string | null;
				otlp_traces?: string | null;
				otlp_logs?: string | null;
		  } & Record<string, unknown>)
		| null;
	browserSdkVersion?: string | null;
	browserSdk?:
		| ({
				choices?: Array<Array<string | null> | null> | null;
		  } & Record<string, unknown>)
		| null;
	dateCreated?: string | null;
	dynamicSdkLoaderOptions?:
		| ({
				hasReplay?: boolean | null;
				hasPerformance?: boolean | null;
				hasDebug?: boolean | null;
				hasFeedback?: boolean | null;
				hasLogsAndMetrics?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	useCase?: string | null;
} & Record<string, unknown>;
type Out_ProjectOwnership = {
	schema?:
		| ({
				$version?: number | null;
				rules?: Out_shared_47ba6b90bc | null;
		  } & Record<string, unknown>)
		| null;
	raw?: string | null;
	fallthrough?: boolean | null;
	dateCreated?: string | null;
	lastUpdated?: string | null;
	isActive?: boolean | null;
	autoAssignment?: string | null;
	codeownersAutoSync?: boolean | null;
} & Record<string, unknown>;
type Out_ProjectRepoLinkResponse = {
	id?: string | null;
	projectId?: string | null;
	repositoryId?: string | null;
	source?: string | null;
	created?: boolean | null;
} & Record<string, unknown>;
type Out_ProjectRepoListResponse = Array<
	| ({
			id?: string | null;
			integrationId?: string | null;
			externalId?: string | null;
			projectId?: string | null;
			repositoryId?: string | null;
			repoName?: string | null;
			source?: string | null;
			providerKey?: string | null;
			mappingCount?: number | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ProjectSeerRepositoriesResponse = Array<
	| ({
			id?: string | null;
			repositoryId?: string | null;
			organizationId?: string | null;
			provider?: string | null;
			owner?: string | null;
			name?: string | null;
			externalId?: string | null;
			integrationId?: string | null;
			branchName?: string | null;
			branchOverrides?: Array<
				| ({
						id?: string | null;
						tagName?: string | null;
						tagValue?: string | null;
						branchName?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			instructions?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_ProjectSizeStatusCheckRulesResponse = {
	enabled?: boolean | null;
	rules?: Array<
		| ({
				id?: string | null;
				metric?: 'install_size' | 'download_size' | (string & {}) | null;
				measurement?:
					| 'absolute'
					| 'absolute_diff'
					| 'relative_diff'
					| (string & {})
					| null;
				value?: string | null;
				filterQuery?: string | null;
				filters?: Array<
					| ({
							key?:
								| 'app_id'
								| 'build_configuration_name'
								| 'git_head_ref'
								| 'platform_name'
								| (string & {})
								| null;
							conditions?: Array<
								| ({
										operator?:
											| 'contains'
											| 'endsWith'
											| 'equals'
											| 'in'
											| 'matches'
											| 'notContains'
											| 'notEndsWith'
											| 'notEquals'
											| 'notIn'
											| 'notMatches'
											| 'notStartsWith'
											| 'startsWith'
											| (string & {})
											| null;
										values?: Array<string | null> | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				artifactType?:
					| 'main_artifact'
					| 'watch_artifact'
					| 'android_dynamic_feature_artifact'
					| 'app_clip_artifact'
					| 'all_artifacts'
					| (string & {})
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_ProjectSnapshotStatusCheckRulesResponse = {
	enabled?: boolean | null;
	rules?:
		| ({
				failOnAdded?: boolean | null;
				failOnRemoved?: boolean | null;
				failOnChanged?: boolean | null;
				failOnRenamed?: boolean | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ProjectSummary = {
	latestDeploys?: Record<string, Record<string, string>> | null;
	options?: Record<string, unknown> | null;
	stats?: Out_shared_1facdc9ad1 | null;
	transactionStats?: Array<Array<number | null> | null> | null;
	sessionStats?: Out_shared_a4b9c754f9 | null;
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	platform?: string | null;
	dateCreated?: string | null;
	isBookmarked?: boolean | null;
	isMember?: boolean | null;
	features?: Array<string | null> | null;
	firstEvent?: string | null;
	firstTransactionEvent?: boolean | null;
	access?: Array<string | null> | null;
	hasAccess?: boolean | null;
	hasFeedbacks?: boolean | null;
	hasFlags?: boolean | null;
	hasMinifiedStackTrace?: boolean | null;
	hasMonitors?: boolean | null;
	hasNewFeedbacks?: boolean | null;
	hasProfiles?: boolean | null;
	hasReplays?: boolean | null;
	hasSessions?: boolean | null;
	hasInsightsHttp?: boolean | null;
	hasInsightsDb?: boolean | null;
	hasInsightsAssets?: boolean | null;
	hasInsightsAppStart?: boolean | null;
	hasInsightsScreenLoad?: boolean | null;
	hasInsightsVitals?: boolean | null;
	hasInsightsCaches?: boolean | null;
	hasInsightsQueues?: boolean | null;
	hasInsightsAgentMonitoring?: boolean | null;
	hasInsightsMCP?: boolean | null;
	hasLogs?: boolean | null;
	hasTraceMetrics?: boolean | null;
	team?:
		| ({
				id?: string | null;
				name?: string | null;
				slug?: string | null;
		  } & Record<string, unknown>)
		| null;
	teams?: Out_shared_8043f4f9a0 | null;
	platforms?: Array<string | null> | null;
	hasUserReports?: boolean | null;
	environments?: Array<string | null> | null;
	latestRelease?:
		| ({
				version?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ProjectTeamsResponse = Array<Out_BaseTeam | null>;
type Out_ProjectWithTeam = {
	stats?: Out_shared_1facdc9ad1 | null;
	transactionStats?: Array<Array<number | null> | null> | null;
	sessionStats?: Out_shared_a4b9c754f9 | null;
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	platform?: string | null;
	dateCreated?: string | null;
	isBookmarked?: boolean | null;
	isMember?: boolean | null;
	features?: Array<string | null> | null;
	firstEvent?: string | null;
	firstTransactionEvent?: boolean | null;
	access?: Array<string | null> | null;
	hasAccess?: boolean | null;
	hasFeedbacks?: boolean | null;
	hasFlags?: boolean | null;
	hasMinifiedStackTrace?: boolean | null;
	hasMonitors?: boolean | null;
	hasNewFeedbacks?: boolean | null;
	hasProfiles?: boolean | null;
	hasReplays?: boolean | null;
	hasSessions?: boolean | null;
	hasInsightsHttp?: boolean | null;
	hasInsightsDb?: boolean | null;
	hasInsightsAssets?: boolean | null;
	hasInsightsAppStart?: boolean | null;
	hasInsightsScreenLoad?: boolean | null;
	hasInsightsVitals?: boolean | null;
	hasInsightsCaches?: boolean | null;
	hasInsightsQueues?: boolean | null;
	hasInsightsAgentMonitoring?: boolean | null;
	hasInsightsMCP?: boolean | null;
	hasLogs?: boolean | null;
	hasTraceMetrics?: boolean | null;
	isInternal?: boolean | null;
	isPublic?: boolean | null;
	avatar?: Out_shared_79dc882322 | null;
	color?: string | null;
	status?: string | null;
	team?:
		| ({
				id?: string | null;
				name?: string | null;
				slug?: string | null;
		  } & Record<string, unknown>)
		| null;
	teams?: Out_shared_8043f4f9a0 | null;
} & Record<string, unknown>;
type Out_ReleaseFileResponse = {
	id?: string | FileInput | null | null;
	name?: string | null;
	dist?: string | null;
	headers?: Record<string, string> | null;
	size?: number | null;
	sha1?: string | null;
	dateCreated?: string | null;
} & Record<string, unknown>;
type Out_ReleaseThresholdStatusResponse = Record<
	string,
	Array<
		| ({
				id?: string | null;
				date_added?: string | null;
				environment?:
					| ({
							id?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
				project?:
					| ({
							stats?: Out_shared_1facdc9ad1 | null;
							transactionStats?: Array<Array<number | null> | null> | null;
							sessionStats?: Out_shared_a4b9c754f9 | null;
							id?: string | null;
							slug?: string | null;
							name?: string | null;
							platform?: string | null;
							dateCreated?: string | null;
							isBookmarked?: boolean | null;
							isMember?: boolean | null;
							features?: Array<string | null> | null;
							firstEvent?: string | null;
							firstTransactionEvent?: boolean | null;
							access?: Array<string | null> | null;
							hasAccess?: boolean | null;
							hasFeedbacks?: boolean | null;
							hasFlags?: boolean | null;
							hasMinifiedStackTrace?: boolean | null;
							hasMonitors?: boolean | null;
							hasNewFeedbacks?: boolean | null;
							hasProfiles?: boolean | null;
							hasReplays?: boolean | null;
							hasSessions?: boolean | null;
							hasInsightsHttp?: boolean | null;
							hasInsightsDb?: boolean | null;
							hasInsightsAssets?: boolean | null;
							hasInsightsAppStart?: boolean | null;
							hasInsightsScreenLoad?: boolean | null;
							hasInsightsVitals?: boolean | null;
							hasInsightsCaches?: boolean | null;
							hasInsightsQueues?: boolean | null;
							hasInsightsAgentMonitoring?: boolean | null;
							hasInsightsMCP?: boolean | null;
							hasLogs?: boolean | null;
							hasTraceMetrics?: boolean | null;
							isInternal?: boolean | null;
							isPublic?: boolean | null;
							avatar?: Out_shared_79dc882322 | null;
							color?: string | null;
							status?: string | null;
					  } & Record<string, unknown>)
					| null;
				release?: string | null;
				threshold_type?:
					| 'total_error_count'
					| 'new_issue_count'
					| 'unhandled_issue_count'
					| 'regressed_issue_count'
					| 'failure_rate'
					| 'crash_free_session_rate'
					| 'crash_free_user_rate'
					| (string & {})
					| null;
				trigger_type?: 'over' | 'under' | (string & {}) | null;
				value?: number | null;
				window_in_seconds?: number | null;
				end?: string | null;
				is_healthy?: boolean | null;
				key?: string | null;
				project_slug?: string | null;
				project_id?: number | null;
				start?: string | null;
				metric_value?: number | number | null | null;
		  } & Record<string, unknown>)
		| null
	>
>;
type Out_RetrieveOrganizationAIConversationResponse = {
	conversationId?: string | null;
	title?: string | null;
	projects?: Out_shared_bd16ad9d87 | null;
	webUrl?: string | null;
	spans?: Array<Record<string, unknown> | null> | null;
	stats?:
		| ({
				endTimestamp?: number | null;
				errors?: number | null;
				generationDuration?: number | null;
				inputTokens?: number | null;
				llmCalls?: number | null;
				outputTokens?: number | null;
				startTimestamp?: number | null;
				toolCalls?: number | null;
				toolErrors?: number | null;
				toolNames?: Array<string | null> | null;
				totalCost?: number | null;
				totalTokens?: number | null;
				cacheReadTokens?: number | null;
				cacheWriteTokens?: number | null;
				errorToolNames?: Array<string | null> | null;
				reasoningTokens?: number | null;
				cacheReadCost?: number | null;
				cacheWriteCost?: number | null;
				reasoningCost?: number | null;
				usageByModel?: Array<
					| ({
							model?: string | null;
							llmCalls?: number | null;
							inputTokens?: number | null;
							outputTokens?: number | null;
							totalTokens?: number | null;
							cacheReadTokens?: number | null;
							cacheWriteTokens?: number | null;
							reasoningTokens?: number | null;
							inputCost?: number | null;
							outputCost?: number | null;
							cacheReadCost?: number | null;
							cacheWriteCost?: number | null;
							reasoningCost?: number | null;
							totalCost?: number | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_SCIMListResourceTypesResponse = {
	schemas?: Array<string | null> | null;
	totalResults?: number | null;
	startIndex?: number | null;
	itemsPerPage?: number | null;
	Resources?: Array<Out_SCIMResourceTypeResponse | null> | null;
} & Record<string, unknown>;
type Out_SCIMListResponseEnvelopeSCIMMemberIndexResponse = {
	schemas?: Array<string | null> | null;
	totalResults?: number | null;
	startIndex?: number | null;
	itemsPerPage?: number | null;
	Resources?: Array<Out_OrganizationMemberSCIM | null> | null;
} & Record<string, unknown>;
type Out_SCIMListResponseEnvelopeSCIMTeamIndexResponse = {
	schemas?: Array<string | null> | null;
	totalResults?: number | null;
	startIndex?: number | null;
	itemsPerPage?: number | null;
	Resources?: Array<Out_TeamSCIM | null> | null;
} & Record<string, unknown>;
type Out_SCIMResourceTypeResponse = {
	schemas?: Array<string | null> | null;
	id?: string | null;
	name?: string | null;
	description?: string | null;
	endpoint?: string | null;
	schema?: string | null;
	meta?:
		| ({
				resourceType?: string | null;
				location?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_SCIMSchemaResponse = {
	schemas?: Array<string | null> | null;
	id?: string | null;
	name?: string | null;
	description?: string | null;
	attributes?: Array<
		| ({
				name?: string | null;
				type?:
					| 'string'
					| 'boolean'
					| 'decimal'
					| 'integer'
					| 'dateTime'
					| 'reference'
					| 'complex'
					| 'binary'
					| (string & {})
					| null;
				multiValued?: boolean | null;
				description?: string | null;
				required?: boolean | null;
				caseExact?: boolean | null;
				canonicalValues?: Array<string | null> | null;
				mutability?:
					| 'readOnly'
					| 'readWrite'
					| 'immutable'
					| 'writeOnly'
					| (string & {})
					| null;
				returned?:
					| 'always'
					| 'never'
					| 'default'
					| 'request'
					| (string & {})
					| null;
				uniqueness?: 'none' | 'server' | 'global' | (string & {}) | null;
				subAttributes?: Array<
					| ({
							name?: string | null;
							type?:
								| 'string'
								| 'boolean'
								| 'decimal'
								| 'integer'
								| 'dateTime'
								| 'reference'
								| 'complex'
								| 'binary'
								| (string & {})
								| null;
							multiValued?: boolean | null;
							description?: string | null;
							required?: boolean | null;
							caseExact?: boolean | null;
							canonicalValues?: Array<string | null> | null;
							mutability?:
								| 'readOnly'
								| 'readWrite'
								| 'immutable'
								| 'writeOnly'
								| (string & {})
								| null;
							returned?:
								| 'always'
								| 'never'
								| 'default'
								| 'request'
								| (string & {})
								| null;
							uniqueness?: 'none' | 'server' | 'global' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	meta?:
		| ({
				resourceType?: string | null;
				location?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_SCIMServiceProviderConfigResponse = {
	schemas?: Array<string | null> | null;
	documentationUri?: string | null;
	patch?:
		| ({
				supported?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	bulk?:
		| ({
				supported?: boolean | null;
				maxOperations?: number | null;
				maxPayloadSize?: number | null;
		  } & Record<string, unknown>)
		| null;
	filter?:
		| ({
				supported?: boolean | null;
				maxResults?: number | null;
		  } & Record<string, unknown>)
		| null;
	changePassword?:
		| ({
				supported?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	sort?:
		| ({
				supported?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	etag?:
		| ({
				supported?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	authenticationSchemes?: Array<
		| ({
				type?: string | null;
				name?: string | null;
				description?: string | null;
				specUri?: string | null;
				primary?: boolean | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	meta?:
		| ({
				resourceType?: string | null;
				location?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_SeerModelsResponse = {
	models?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_SentryAppComponentsResponse = Array<
	| ({
			uuid?: string | null;
			type?: string | null;
			schema?:
				| ({
						type?: 'issue-link' | (string & {}) | null;
						link?:
							| ({
									uri?: string | null;
									required_fields?: Out_shared_5390bc8ce6 | null;
									optional_fields?: Out_shared_ffef97a11f | null;
							  } & Record<string, unknown>)
							| null;
						create?:
							| ({
									uri?: string | null;
									required_fields?: Out_shared_5390bc8ce6 | null;
									optional_fields?: Out_shared_ffef97a11f | null;
							  } & Record<string, unknown>)
							| null;
				  } & Record<string, unknown>)
				| ({
						type?: 'alert-rule-action' | (string & {}) | null;
						title?: string | null;
						settings?:
							| ({
									type?: 'alert-rule-settings' | (string & {}) | null;
									description?: string | null;
									uri?: string | null;
									required_fields?: Out_shared_5390bc8ce6 | null;
									optional_fields?: Out_shared_ffef97a11f | null;
							  } & Record<string, unknown>)
							| null;
				  } & Record<string, unknown>)
				| ({
						type?: 'issue-media' | (string & {}) | null;
						title?: string | null;
						elements?: Array<
							| ({
									type?: 'header' | (string & {}) | null;
									text?: string | null;
							  } & Record<string, unknown>)
							| ({
									type?: 'markdown' | (string & {}) | null;
									text?: string | null;
							  } & Record<string, unknown>)
							| ({
									type?: 'image' | (string & {}) | null;
									url?: string | null;
									alt?: string | null;
							  } & Record<string, unknown>)
							| ({
									type?: 'video' | (string & {}) | null;
									url?: string | null;
							  } & Record<string, unknown>)
							| null
						> | null;
				  } & Record<string, unknown>)
				| ({
						type?: 'stacktrace-link' | (string & {}) | null;
						uri?: string | null;
						url?: string | null;
				  } & Record<string, unknown>)
				| null;
			error?:
				| string
				| ({
						detail?: string | null;
						context?: Record<string, unknown> | null;
				  } & Record<string, unknown>)
				| null;
			sentryApp?:
				| ({
						uuid?: string | null;
						slug?: string | null;
						name?: string | null;
						avatars?: Out_shared_682f4a17ad | null;
				  } & Record<string, unknown>)
				| null;
			installationUuid?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_SentryAppDetailsResponse = {
	allowedOrigins?: Array<string | null> | null;
	avatars?: Out_shared_682f4a17ad | null;
	events?: Array<string | null> | null;
	webhookEvents?: Array<string | null> | null;
	featureData?: Array<string | null> | null;
	isAlertable?: boolean | null;
	metadata?: string | null;
	name?: string | null;
	schema?: string | null;
	scopes?: Array<string | null> | null;
	slug?: string | null;
	status?:
		| 'unpublished'
		| 'published'
		| 'internal'
		| 'publish_request_inprogress'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	uuid?: string | null;
	verifyInstall?: boolean | null;
	webhookHeaders?: Array<string | null> | null;
	isDisabled?: boolean | null;
	author?: string | null;
	overview?: string | null;
	popularity?: number | null;
	redirectUrl?: string | null;
	webhookUrl?: string | null;
	clientSecret?: string | null;
	datePublished?: string | null;
	clientId?: string | null;
	owner?:
		| ({
				id?: number | null;
				slug?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_SentryAppExternalRequestOptionsResponse = {
	choices?: Array<Array<string | null> | null> | null;
	defaultValue?: string | null;
} & Record<string, unknown>;
type Out_SessionsQueryResult = {
	start?: string | null;
	end?: string | null;
	intervals?: Array<string | null> | null;
	groups?: Array<
		| ({
				by?:
					| ({
							project?: number | null;
							release?: string | null;
							environment?: string | null;
							'session.status'?: string | null;
					  } & Record<string, unknown>)
					| null;
				series?: Record<string, Array<number | null | null>> | null;
				totals?: Record<string, number | null> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	query?: string | null;
} & Record<string, unknown>;
type Out_SharedIssueResponse = {
	culprit?: string | null;
	id?: string | null;
	isUnhandled?: boolean | null;
	issueCategory?: string | null;
	permalink?: string | null;
	shortId?: string | null;
	title?: string | null;
	latestEvent?:
		| ({
				id?: string | null;
				groupID?: string | null;
				eventID?: string | null;
				projectID?: string | null;
				message?: string | null;
				title?: string | null;
				location?: string | null;
				platform?: string | null;
				dateReceived?: string | null;
				size?: number | null;
				entries?: Array<unknown | null> | null;
				dist?: string | null;
				packages?: Record<string, string | null> | null;
				type?:
					| 'default'
					| 'error'
					| 'csp'
					| 'nel'
					| 'hpkp'
					| 'expectct'
					| 'expectstaple'
					| 'transaction'
					| 'generic'
					| 'feedback'
					| (string & {})
					| null;
				metadata?: Out_shared_f835bf4df0 | null;
				occurrence?: Out_shared_2e1d66df43 | null;
				_meta?: Record<string, unknown> | null;
				crashFile?: string | null;
				culprit?: string | null;
				dateCreated?: string | null;
				fingerprints?: Array<string | null> | null;
				groupingConfig?: Out_shared_216423d0f4 | null;
				startTimestamp?: number | null;
				endTimestamp?: number | null;
				measurements?: Out_shared_35c7bd391b | null;
				breakdowns?: Out_shared_b7e291ab80 | null;
		  } & Record<string, unknown>)
		| null;
	project?:
		| ({
				slug?: string | null;
				name?: string | null;
				color?: string | null;
				features?: Array<string | null> | null;
				organization?:
					| ({
							slug?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_ShortIdLookupResponse = {
	organizationSlug?: string | null;
	projectSlug?: string | null;
	groupId?: string | null;
	group?:
		| ({
				isUnhandled?: boolean | null;
				count?: string | null;
				userCount?: number | null;
				firstSeen?: string | null;
				lastSeen?: string | null;
				derivedData?: Out_shared_a06a1397bb | null;
				id?: string | null;
				shareId?: string | null;
				shortId?: string | null;
				title?: string | null;
				culprit?: string | null;
				permalink?: string | null;
				logger?: string | null;
				level?:
					| 'sample'
					| 'debug'
					| 'info'
					| 'warning'
					| 'error'
					| 'fatal'
					| 'unknown'
					| (string & {})
					| null;
				status?:
					| 'resolved'
					| 'ignored'
					| 'pending_deletion'
					| 'pending_merge'
					| 'reprocessing'
					| 'unresolved'
					| (string & {})
					| null;
				statusDetails?: Out_shared_124f75f5e3 | null;
				substatus?:
					| (
							| 'archived_until_escalating'
							| 'archived_until_condition_met'
							| 'archived_forever'
							| 'escalating'
							| 'ongoing'
							| 'regressed'
							| 'new'
							| (string & {})
							| null
					  )
					| null;
				isPublic?: boolean | null;
				platform?: string | null;
				priority?: ('low' | 'medium' | 'high' | (string & {}) | null) | null;
				priorityLockedAt?: string | null;
				seerFixabilityScore?: number | null;
				seerAutofixLastTriggered?: string | null;
				seerExplorerAutofixLastTriggered?: string | null;
				project?: Out_shared_e65a978438 | null;
				type?:
					| 'default'
					| 'error'
					| 'csp'
					| 'nel'
					| 'hpkp'
					| 'expectct'
					| 'expectstaple'
					| 'transaction'
					| 'generic'
					| 'feedback'
					| (string & {})
					| null;
				issueType?: string | null;
				issueCategory?: string | null;
				metadata?: Out_shared_3966510f6f | null;
				numComments?: number | null;
				assignedTo?: Out_shared_c5d83cb76d | null;
				isBookmarked?: boolean | null;
				isSubscribed?: boolean | null;
				subscriptionDetails?: Out_shared_b6728e06a4 | null;
				hasSeen?: boolean | null;
				annotations?: Out_shared_ef85edd8a3 | null;
		  } & Record<string, unknown>)
		| null;
	shortId?: string | null;
} & Record<string, unknown>;
type Out_SizeAnalysisResponse = {
	buildId?: string | null;
	state?:
		| 'PENDING'
		| 'PROCESSING'
		| 'COMPLETED'
		| 'FAILED'
		| 'NOT_RAN'
		| (string & {})
		| null;
	appInfo?: Out_shared_d400d2ef92 | null;
	gitInfo?: Out_shared_a8a4c22a80 | null;
	errorCode?: string | null;
	errorMessage?: string | null;
	downloadSize?: number | null;
	installSize?: number | null;
	analysisDuration?: number | null;
	analysisVersion?: string | null;
	baseBuildId?: string | null;
	baseAppInfo?:
		| ({
				appId?: string | null;
				name?: string | null;
				version?: string | null;
				buildNumber?: number | null;
				artifactType?:
					| ('XCARCHIVE' | 'AAB' | 'APK' | (string & {}) | null)
					| null;
				dateAdded?: string | null;
				dateBuilt?: string | null;
		  } & Record<string, unknown>)
		| null;
	insights?:
		| ({
				platform?: 'android' | (string & {}) | null;
				duplicateFiles?: Out_shared_6027ce1fd3 | null;
				webpOptimization?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				largeImages?: Out_shared_71e884db19 | null;
				largeVideos?: Out_shared_71d27c8a0a | null;
				largeAudio?: Out_shared_e43d9b25e2 | null;
				hermesDebugInfo?: Out_shared_0a627f6946 | null;
				multipleNativeLibraryArchs?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| ({
				platform?: 'apple' | (string & {}) | null;
				duplicateFiles?: Out_shared_6027ce1fd3 | null;
				largeImages?: Out_shared_71e884db19 | null;
				largeAudios?: Out_shared_e43d9b25e2 | null;
				largeVideos?: Out_shared_71d27c8a0a | null;
				stripBinary?:
					| ({
							totalSavings?: number | null;
							files?: Array<
								| ({
										filePath?: string | null;
										debugSectionsSavings?: number | null;
										symbolTableSavings?: number | null;
										totalSavings?: number | null;
								  } & Record<string, unknown>)
								| null
							> | null;
							totalDebugSectionsSavings?: number | null;
							totalSymbolTableSavings?: number | null;
					  } & Record<string, unknown>)
					| null;
				localizedStringsMinify?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				smallFiles?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				looseImages?:
					| ({
							totalSavings?: number | null;
							groups?: Out_shared_60ff3759e7 | null;
					  } & Record<string, unknown>)
					| null;
				hermesDebugInfo?: Out_shared_0a627f6946 | null;
				imageOptimization?:
					| ({
							totalSavings?: number | null;
							optimizableFiles?: Out_shared_031459778f | null;
					  } & Record<string, unknown>)
					| null;
				mainBinaryExportedSymbols?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				unnecessaryFiles?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				audioCompression?:
					| ({
							totalSavings?: number | null;
							files?: Out_shared_deb6cfcecd | null;
					  } & Record<string, unknown>)
					| null;
				videoCompression?:
					| ({
							totalSavings?: number | null;
							files?: Array<
								| ({
										filePath?: string | null;
										totalSavings?: number | null;
										recommendedCodec?: string | null;
								  } & Record<string, unknown>)
								| null
							> | null;
					  } & Record<string, unknown>)
					| null;
				alternateIconsOptimization?:
					| ({
							totalSavings?: number | null;
							optimizableFiles?: Out_shared_031459778f | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
		| null;
	appComponents?: Array<
		| ({
				componentType?:
					| 'MAIN_ARTIFACT'
					| 'WATCH_ARTIFACT'
					| 'ANDROID_DYNAMIC_FEATURE'
					| 'APP_CLIP_ARTIFACT'
					| (string & {})
					| null;
				name?: string | null;
				appId?: string | null;
				path?: string | null;
				downloadSize?: number | null;
				installSize?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	comparisons?: Array<
		| ({
				metricsArtifactType?:
					| 'MAIN_ARTIFACT'
					| 'WATCH_ARTIFACT'
					| 'ANDROID_DYNAMIC_FEATURE'
					| 'APP_CLIP_ARTIFACT'
					| (string & {})
					| null;
				identifier?: string | null;
				state?:
					| 'PENDING'
					| 'PROCESSING'
					| 'SUCCESS'
					| 'FAILED'
					| (string & {})
					| null;
				errorCode?: string | null;
				errorMessage?: string | null;
				sizeMetricDiff?:
					| ({
							metricsArtifactType?:
								| 'MAIN_ARTIFACT'
								| 'WATCH_ARTIFACT'
								| 'ANDROID_DYNAMIC_FEATURE'
								| 'APP_CLIP_ARTIFACT'
								| (string & {})
								| null;
							identifier?: string | null;
							headInstallSize?: number | null;
							headDownloadSize?: number | null;
							baseInstallSize?: number | null;
							baseDownloadSize?: number | null;
					  } & Record<string, unknown>)
					| null;
				diffItems?: Array<Out_shared_cecacda9a1 | null> | null;
				insightDiffItems?: Array<
					| ({
							insightType?: string | null;
							status?: 'new' | 'resolved' | 'unresolved' | (string & {}) | null;
							totalSavingsChange?: number | null;
							fileDiffs?: Array<Out_shared_cecacda9a1 | null> | null;
							groupDiffs?: Array<Out_shared_cecacda9a1 | null> | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_SnapshotArchiveBuildResponse = {
	detail?: string | null;
} & Record<string, unknown>;
type Out_SnapshotArchiveStatusResponse = {
	ready?: boolean | null;
} & Record<string, unknown>;
type Out_SnapshotCreateResponse = {
	artifactId?: string | null;
	snapshotMetricsId?: string | null;
	imageCount?: number | null;
	snapshotUrl?: string | null;
} & Record<string, unknown>;
type Out_SnapshotDetailsResponse = {
	head_artifact_id?: string | null;
	base_artifact_id?: string | null;
	project_id?: string | null;
	comparison_type?: string | null;
	state?: string | null;
	vcs_info?:
		| ({
				head_sha?: string | null;
				base_sha?: string | null;
				provider?: string | null;
				head_repo_name?: string | null;
				base_repo_name?: string | null;
				head_ref?: string | null;
				base_ref?: string | null;
				pr_number?: number | null;
		  } & Record<string, unknown>)
		| null;
	app_id?: string | null;
	is_selective?: boolean | null;
	images?: Array<Out_shared_99caba0e2e | null> | null;
	image_count?: number | null;
	added?: Array<Out_shared_99caba0e2e | null> | null;
	added_count?: number | null;
	removed?: Array<Out_shared_99caba0e2e | null> | null;
	removed_count?: number | null;
	renamed?: Array<Out_shared_5b40953027 | null> | null;
	renamed_count?: number | null;
	changed?: Array<Out_shared_5b40953027 | null> | null;
	changed_count?: number | null;
	unchanged?: Array<Out_shared_99caba0e2e | null> | null;
	unchanged_count?: number | null;
	errored?: Array<Out_shared_5b40953027 | null> | null;
	errored_count?: number | null;
	skipped?: Array<Out_shared_99caba0e2e | null> | null;
	skipped_count?: number | null;
	diff_threshold?: number | null;
	comparison_state?: string | null;
	approval_status?: string | null;
	comparison_error_message?: string | null;
	approvers?: Array<
		| ({
				id?: string | null;
				name?: string | null;
				email?: string | null;
				username?: string | null;
				avatar_url?: string | null;
				approved_at?: string | null;
				source?: 'sentry' | 'github' | (string & {}) | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_SnapshotImageDetailResponse = {
	image_file_name?: string | null;
	comparison_status?: string | null;
	head_image?:
		| ({
				key?: string | null;
				display_name?: string | null;
				group?: string | null;
				image_file_name?: string | null;
				width?: number | null;
				height?: number | null;
				canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
				diff_threshold?: number | null;
				description?: string | null;
				tags?: Record<string, string> | null;
				image_url?: string | null;
		  } & Record<string, unknown>)
		| null;
	base_image?:
		| ({
				key?: string | null;
				display_name?: string | null;
				group?: string | null;
				image_file_name?: string | null;
				width?: number | null;
				height?: number | null;
				canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
				diff_threshold?: number | null;
				description?: string | null;
				tags?: Record<string, string> | null;
				image_url?: string | null;
		  } & Record<string, unknown>)
		| null;
	diff_image_url?: string | null;
	diff_percentage?: number | null;
	previous_image_file_name?: string | null;
} & Record<string, unknown>;
type Out_SourceMapDebug = {
	dist?: string | null;
	release?: string | null;
	exceptions?: Array<
		| ({
				frames?: Array<
					| ({
							debug_id_process?:
								| ({
										debug_id?: string | null;
										uploaded_source_file_with_correct_debug_id?: boolean | null;
										uploaded_source_map_with_correct_debug_id?: boolean | null;
								  } & Record<string, unknown>)
								| null;
							release_process?:
								| ({
										abs_path?: string | null;
										matching_source_file_names?: Array<string | null> | null;
										matching_source_map_name?: string | null;
										source_map_reference?: string | null;
										source_file_lookup_result?:
											| 'found'
											| 'wrong-dist'
											| 'unsuccessful'
											| (string & {})
											| null;
										source_map_lookup_result?:
											| 'found'
											| 'wrong-dist'
											| 'unsuccessful'
											| (string & {})
											| null;
								  } & Record<string, unknown>)
								| null;
							scraping_process?:
								| ({
										source_file?:
											| ({
													url?: string | null;
													status?: 'success' | (string & {}) | null;
											  } & Record<string, unknown>)
											| ({
													url?: string | null;
													status?: 'not_attempted' | (string & {}) | null;
											  } & Record<string, unknown>)
											| Out_shared_161f118a4b
											| null
											| null;
										source_map?:
											| ({
													url?: string | null;
													status?: 'success' | (string & {}) | null;
											  } & Record<string, unknown>)
											| ({
													url?: string | null;
													status?: 'not_attempted' | (string & {}) | null;
											  } & Record<string, unknown>)
											| Out_shared_161f118a4b
											| null
											| null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	has_debug_ids?: boolean | null;
	min_debug_id_sdk_version?: string | null;
	sdk_version?: string | null;
	project_has_some_artifact_bundle?: boolean | null;
	release_has_some_artifact?: boolean | null;
	has_uploaded_some_artifact_with_a_debug_id?: boolean | null;
	sdk_debug_id_support?:
		| 'not-supported'
		| 'unofficial-sdk'
		| 'needs-upgrade'
		| 'full'
		| (string & {})
		| null;
	has_scraping_data?: boolean | null;
} & Record<string, unknown>;
type Out_StackPrefixesResponse = {
	prefixes?: Array<
		| ({
				path?: string | null;
				fileCount?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_StacktraceLinkResponse = {
	sourcePath?: string | null;
	attemptedUrl?: string | null;
	error?: string | null;
	config?:
		| ({
				id?: string | null;
				projectId?: string | null;
				projectSlug?: string | null;
				repoId?: string | null;
				repoName?: string | null;
				integrationId?: string | null;
				provider?: Out_shared_c2c9fdab64 | null;
				stackRoot?: string | null;
				sourceRoot?: string | null;
				defaultBranch?: string | null;
				automaticallyGenerated?: boolean | null;
				hasCodeOwner?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	sourceUrl?: string | null;
	integrations?: Array<
		| ({
				id?: string | null;
				name?: string | null;
				icon?: string | null;
				domainName?: string | null;
				accountType?: string | null;
				scopes?: Array<string | null> | null;
				outOfDate?: boolean | null;
				missingFeatures?: Out_shared_db2ccc29ed | null;
				status?:
					| 'active'
					| 'disabled'
					| 'pending_deletion'
					| 'deletion_in_progress'
					| (string & {})
					| null;
				provider?: Out_shared_269acca8a1 | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_SubmitUserFeedbackResponse = {
	id?: string | null;
	eventID?: string | null;
	name?: string | null;
	email?: string | null;
	comments?: string | null;
	dateCreated?: string | null;
	user?: Out_shared_f5bbd715f1 | null;
	event?:
		| ({
				id?: string | null;
				eventID?: string | null;
		  } & Record<string, unknown>)
		| null;
	issue?:
		| ({
				isUnhandled?: boolean | null;
				count?: string | null;
				userCount?: number | null;
				firstSeen?: string | null;
				lastSeen?: string | null;
				derivedData?: Out_shared_a06a1397bb | null;
				id?: string | null;
				shareId?: string | null;
				shortId?: string | null;
				title?: string | null;
				culprit?: string | null;
				permalink?: string | null;
				logger?: string | null;
				level?:
					| 'sample'
					| 'debug'
					| 'info'
					| 'warning'
					| 'error'
					| 'fatal'
					| 'unknown'
					| (string & {})
					| null;
				status?:
					| 'resolved'
					| 'ignored'
					| 'pending_deletion'
					| 'pending_merge'
					| 'reprocessing'
					| 'unresolved'
					| (string & {})
					| null;
				statusDetails?: Out_shared_124f75f5e3 | null;
				substatus?:
					| (
							| 'archived_until_escalating'
							| 'archived_until_condition_met'
							| 'archived_forever'
							| 'escalating'
							| 'ongoing'
							| 'regressed'
							| 'new'
							| (string & {})
							| null
					  )
					| null;
				isPublic?: boolean | null;
				platform?: string | null;
				priority?: ('low' | 'medium' | 'high' | (string & {}) | null) | null;
				priorityLockedAt?: string | null;
				seerFixabilityScore?: number | null;
				seerAutofixLastTriggered?: string | null;
				seerExplorerAutofixLastTriggered?: string | null;
				project?: Out_shared_e65a978438 | null;
				type?:
					| 'default'
					| 'error'
					| 'csp'
					| 'nel'
					| 'hpkp'
					| 'expectct'
					| 'expectstaple'
					| 'transaction'
					| 'generic'
					| 'feedback'
					| (string & {})
					| null;
				issueType?: string | null;
				issueCategory?: string | null;
				metadata?: Out_shared_3966510f6f | null;
				numComments?: number | null;
				assignedTo?: Out_shared_c5d83cb76d | null;
				isBookmarked?: boolean | null;
				isSubscribed?: boolean | null;
				subscriptionDetails?: Out_shared_b6728e06a4 | null;
				hasSeen?: boolean | null;
				annotations?: Out_shared_ef85edd8a3 | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_TagKeyDetailsDict = {
	uniqueValues?: number | null;
	totalValues?: number | null;
	topValues?: Array<Out_shared_dcba5b3875 | null> | null;
	key?: string | null;
	name?: string | null;
} & Record<string, unknown>;
type Out_TagKeyValuesDict = Array<Out_shared_dcba5b3875 | null>;
type Out_Team = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	dateCreated?: string | null;
	isMember?: boolean | null;
	teamRole?: string | null;
	flags?: Record<string, boolean> | null;
	access?: Array<string | null> | null;
	hasAccess?: boolean | null;
	isPending?: boolean | null;
	memberCount?: number | null;
	avatar?: Out_shared_05eebeffcd | null;
	externalTeams?: Array<Out_ExternalActor | null> | null;
	organization?:
		| ({
				features?: Array<string | null> | null;
				extraOptions?: Record<string, Record<string, unknown>> | null;
				access?: Array<string | null> | null;
				onboardingTasks?: Array<
					| ({
							task?: string | null;
							status?: string | null;
							completionSeen?: string | null;
							dateCompleted?: string | null;
							data?:
								| ({
										invited_member_id?: number | null;
										platform?: string | null;
										plugin?: string | null;
										providers?: Array<string | null> | null;
								  } & Record<string, unknown>)
								| null;
					  } & Record<string, unknown>)
					| null
				> | null;
				id?: string | null;
				slug?: string | null;
				status?:
					| ({
							id?: string | null;
							name?: string | null;
					  } & Record<string, unknown>)
					| null;
				name?: string | null;
				dateCreated?: string | null;
				isEarlyAdopter?: boolean | null;
				require2FA?: boolean | null;
				avatar?:
					| ({
							avatarType?:
								| 'letter_avatar'
								| 'upload'
								| 'gravatar'
								| (string & {})
								| null;
							avatarUuid?: string | null;
							avatarUrl?: string | null;
					  } & Record<string, unknown>)
					| null;
				links?:
					| ({
							organizationUrl?: string | null;
							regionUrl?: string | null;
					  } & Record<string, unknown>)
					| null;
				hasAuthProvider?: boolean | null;
				allowMemberInvite?: boolean | null;
				allowMemberProjectCreation?: boolean | null;
				allowSuperuserAccess?: boolean | null;
		  } & Record<string, unknown>)
		| null;
	projects?: Array<
		| ({
				stats?: Out_shared_1facdc9ad1 | null;
				transactionStats?: Array<Array<number | null> | null> | null;
				sessionStats?: Out_shared_a4b9c754f9 | null;
				id?: string | null;
				slug?: string | null;
				name?: string | null;
				platform?: string | null;
				dateCreated?: string | null;
				isBookmarked?: boolean | null;
				isMember?: boolean | null;
				features?: Array<string | null> | null;
				firstEvent?: string | null;
				firstTransactionEvent?: boolean | null;
				access?: Array<string | null> | null;
				hasAccess?: boolean | null;
				hasFeedbacks?: boolean | null;
				hasFlags?: boolean | null;
				hasMinifiedStackTrace?: boolean | null;
				hasMonitors?: boolean | null;
				hasNewFeedbacks?: boolean | null;
				hasProfiles?: boolean | null;
				hasReplays?: boolean | null;
				hasSessions?: boolean | null;
				hasInsightsHttp?: boolean | null;
				hasInsightsDb?: boolean | null;
				hasInsightsAssets?: boolean | null;
				hasInsightsAppStart?: boolean | null;
				hasInsightsScreenLoad?: boolean | null;
				hasInsightsVitals?: boolean | null;
				hasInsightsCaches?: boolean | null;
				hasInsightsQueues?: boolean | null;
				hasInsightsAgentMonitoring?: boolean | null;
				hasInsightsMCP?: boolean | null;
				hasLogs?: boolean | null;
				hasTraceMetrics?: boolean | null;
				isInternal?: boolean | null;
				isPublic?: boolean | null;
				avatar?: Out_shared_79dc882322 | null;
				color?: string | null;
				status?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_TeamSCIM = {
	schemas?: Array<string | null> | null;
	id?: string | null;
	displayName?: string | null;
	meta?:
		| ({
				resourceType?: string | null;
		  } & Record<string, unknown>)
		| null;
	members?: Array<
		| ({
				value?: string | null;
				display?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_TraceItemDetailsResponse = {
	itemId?: string | null;
	timestamp?: string | null;
	attributes?: Array<
		| ({
				name?: string | null;
				rawName?: string | null;
				type?:
					| ('str' | 'int' | 'float' | 'bool' | (string & {}))
					| ('array' | (string & {}))
					| null;
				value?:
					| number
					| boolean
					| string
					| Array<number | boolean | string | null>
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
	meta?: Record<
		string,
		| (Record<string, unknown> | null)
		| Array<unknown | null>
		| string
		| number
		| boolean
	> | null;
	links?: Array<
		| ({
				itemId?: string | null;
				traceId?: string | null;
				sampled?: boolean | null;
				attributes?: Array<
					| ({
							name?: string | null;
							value?: string | number | number | boolean | null;
							type?: 'str' | 'int' | 'float' | 'bool' | (string & {}) | null;
					  } & Record<string, unknown>)
					| null
				> | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	event?:
		| ({
				contexts?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
				extra?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
				breadcrumbs?:
					| (Record<string, unknown> | null)
					| Array<unknown | null>
					| string
					| number
					| boolean
					| null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_TraceItemStatsResponse = {
	data?: Array<
		| ({
				attributeDistributions?:
					| ({
							data?: Record<
								string,
								Array<
									| ({
											label?: string | null;
											value?: number | null;
									  } & Record<string, unknown>)
									| null
								>
							> | null;
					  } & Record<string, unknown>)
					| null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_TraceLogsResponse = {
	data?: Array<
		| ({
				id?: string | null;
				'project.id'?: number | null;
				trace?: string | null;
				severity_number?: number | null;
				severity?: string | null;
				timestamp?: string | null;
				timestamp_precise?: number | null;
				message?: string | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	meta?:
		| ({
				fields?: Record<string, string> | null;
				full_scan?: boolean | null;
				bytes_scanned?: number | null;
				routingHint?: string | null;
		  } & Record<string, unknown>)
		| null;
	confidence?: Array<Record<
		string,
		('low' | 'high' | (string & {}) | null) | null
	> | null> | null;
} & Record<string, unknown>;
type Out_Workflow = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	organizationId?: string | null;
	createdBy?: string | null;
	dateCreated?: string | null;
	dateUpdated?: string | null;
	triggers?:
		| ({
				id?: string | null;
				organizationId?: string | null;
				logicType?: 'any' | 'any-short' | 'all' | 'none' | (string & {}) | null;
				conditions?: Out_shared_d451304612 | null;
				actions?: Out_shared_6f71cccb7d | null;
		  } & Record<string, unknown>)
		| null;
	actionFilters?: Array<
		| ({
				id?: string | null;
				organizationId?: string | null;
				logicType?: 'any' | 'any-short' | 'all' | 'none' | (string & {}) | null;
				conditions?: Out_shared_d451304612 | null;
				actions?: Out_shared_6f71cccb7d | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	environment?: string | null;
	config?:
		| ({
				frequency?: number | null;
		  } & Record<string, unknown>)
		| null;
	detectorIds?: Array<string | null> | null;
	enabled?: boolean | null;
	lastTriggered?: string | null;
	owner?: string | null;
} & Record<string, unknown>;
type Out_shared_027268a2c3 = {
	thresholdType?:
		| 'absolute_diff'
		| 'absolute'
		| 'relative_diff'
		| (string & {})
		| null;
	measurement?: 'install_size' | 'download_size' | (string & {}) | null;
	query?: string | null;
} & Record<string, unknown>;
type Out_shared_031459778f = Array<
	| ({
			filePath?: string | null;
			currentSize?: number | null;
			minifySavings?: number | null;
			minifiedSize?: number | null;
			conversionSavings?: number | null;
			heicSize?: number | null;
			idiom?: string | null;
			colorspace?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_038aa9ad73 = {
	avatarType?: 'letter_avatar' | 'upload' | 'gravatar' | (string & {}) | null;
	avatarUuid?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_shared_05eebeffcd = {
	avatarType?: 'letter_avatar' | 'upload' | 'gravatar' | (string & {}) | null;
	avatarUuid?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_shared_09421ff68f =
	| Out_shared_545dc37c09
	| Out_shared_2617dba428
	| Out_shared_fe5beda48f
	| Out_shared_bbee74aa92
	| Out_shared_cddaf9bc7c;
type Out_shared_0a627f6946 =
	| ({
			totalSavings?: number | null;
			files?: Out_shared_deb6cfcecd | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_0ecacd0f4d = {
	id?: string | null;
	type?: string | null;
	name?: string | null;
	dateCreated?: string | null;
	dateUsed?: string | null;
} & Record<string, unknown>;
type Out_shared_124f75f5e3 = {
	ignoreCount?: number | null;
	ignoreUntil?: string | null;
	ignoreUserCount?: number | null;
	ignoreUserWindow?: number | null;
	ignoreWindow?: number | null;
	actor?:
		| ({
				identities?: Out_shared_764260911b | null;
				avatar?: Out_shared_038aa9ad73 | null;
				authenticators?: Out_shared_df4c1a5c20 | null;
				canReset2fa?: boolean | null;
				id?: string | null;
				name?: string | null;
				username?: string | null;
				email?: string | null;
				avatarUrl?: string | null;
				isActive?: boolean | null;
				isSuspended?: boolean | null;
				hasPasswordAuth?: boolean | null;
				isManaged?: boolean | null;
				dateJoined?: string | null;
				lastLogin?: string | null;
				has2fa?: boolean | null;
				lastActive?: string | null;
				isSuperuser?: boolean | null;
				isStaff?: boolean | null;
				experiments?: Record<string, string> | null;
				emails?: Out_shared_3a50c791f6 | null;
		  } & Record<string, unknown>)
		| null;
	inNextRelease?: boolean | null;
	inRelease?: string | null;
	inCommit?: string | null;
	pendingEvents?: number | null;
	info?:
		| ({
				dateCreated?: string | null;
				syncCount?: number | null;
				totalEvents?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_1376ee8f0d = {
	items: Out_ListClientKeysResponse;
	nextCursor: string | null;
	hasMore: boolean;
};
type Out_shared_161f118a4b = {
	url?: string | null;
	status?: 'failure' | (string & {}) | null;
	reason?:
		| 'not_found'
		| 'disabled'
		| 'invalid_host'
		| 'permission_denied'
		| 'timeout'
		| 'download_error'
		| 'other'
		| (string & {})
		| null;
	details?: string | null;
} & Record<string, unknown>;
type Out_shared_19ea2767db =
	| ({
			identities?: Array<
				| ({
						id?: string | null;
						name?: string | null;
						organization?:
							| ({
									slug?: string | null;
									name?: string | null;
							  } & Record<string, unknown>)
							| null;
						provider?:
							| ({
									id?: string | null;
									name?: string | null;
							  } & Record<string, unknown>)
							| null;
						dateVerified?: string | null;
						dateSynced?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			avatar?:
				| ({
						avatarType?:
							| 'letter_avatar'
							| 'upload'
							| 'gravatar'
							| (string & {})
							| null;
						avatarUuid?: string | null;
						avatarUrl?: string | null;
				  } & Record<string, unknown>)
				| null;
			authenticators?: Array<
				| ({
						id?: string | null;
						type?: string | null;
						name?: string | null;
						dateCreated?: string | null;
						dateUsed?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
			canReset2fa?: boolean | null;
			id?: string | null;
			name?: string | null;
			username?: string | null;
			email?: string | null;
			avatarUrl?: string | null;
			isActive?: boolean | null;
			isSuspended?: boolean | null;
			hasPasswordAuth?: boolean | null;
			isManaged?: boolean | null;
			dateJoined?: string | null;
			lastLogin?: string | null;
			has2fa?: boolean | null;
			lastActive?: string | null;
			isSuperuser?: boolean | null;
			isStaff?: boolean | null;
			experiments?: Record<string, string> | null;
			emails?: Array<
				| ({
						id?: string | null;
						email?: string | null;
						is_verified?: boolean | null;
				  } & Record<string, unknown>)
				| null
			> | null;
	  } & Record<string, unknown>)
	| ({
			name?: string | null;
			email?: string | null;
	  } & Record<string, unknown>)
	| Record<string, unknown>;
type Out_shared_1d463371bb =
	| ({
			type?: 'select' | (string & {}) | null;
			label?: string | null;
			name?: string | null;
			async?: boolean | null;
			skip_load_on_open?: boolean | null;
			multiple?: boolean | null;
			uri?: string | null;
			options?: Array<Array<string | number | null> | null> | null;
			depends_on?: Array<string | null> | null;
			choices?: Array<Array<string | number | null> | null> | null;
			defaultValue?: string | null;
	  } & Record<string, unknown>)
	| ({
			type?: 'text' | (string & {}) | null;
			label?: string | null;
			name?: string | null;
			default?: 'issue.title' | 'issue.description' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			type?: 'textarea' | (string & {}) | null;
			label?: string | null;
			name?: string | null;
			default?: 'issue.title' | 'issue.description' | (string & {}) | null;
	  } & Record<string, unknown>);
type Out_shared_1d9e5bd566 = {
	items: Out_ListOrganizationReleaseCommitsResponse;
	nextCursor: string | null;
	hasMore: boolean;
};
type Out_shared_1eff81e1ed = Array<
	| Record<string, unknown>
	| Record<string, unknown>
	| Record<string, unknown>
	| null
>;
type Out_shared_1facdc9ad1 =
	| Array<Array<number | null> | null>
	| Record<string, number>;
type Out_shared_216423d0f4 = {
	id?: string | null;
	enhancements?: string | null;
} & Record<string, unknown>;
type Out_shared_2617dba428 = {
	type?: 's3' | (string & {}) | null;
	bucket?: string | null;
	region?: string | null;
	access_key?: string | null;
	secret_key?:
		| ({
				'hidden-secret'?: true | null;
		  } & Record<string, unknown>)
		| null;
	prefix?: string | null;
	id?: string | null;
	name?: string | null;
	layout?: Out_shared_f9f196c725 | null;
	filters?: Out_shared_d9b9d1804e | null;
	is_public?: boolean | null;
	has_index?: boolean | null;
	platforms?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_269acca8a1 = {
	key?: string | null;
	slug?: string | null;
	name?: string | null;
	canAdd?: boolean | null;
	canDisable?: boolean | null;
	features?: Array<string | null> | null;
	aspects?: Out_shared_b9c25a1c72 | null;
} & Record<string, unknown>;
type Out_shared_2a7935b498 = {
	id?: string | null;
	dataset?: string | null;
	query?: string | null;
	aggregate?: string | null;
	timeWindow?: number | null;
	environment?: string | null;
	eventTypes?: Array<string | null> | null;
	extrapolationMode?: string | null;
} & Record<string, unknown>;
type Out_shared_2e1d66df43 =
	| ({
			id?: string | null;
			projectId?: number | null;
			eventId?: string | null;
			fingerprint?: Array<string | null> | null;
			issueTitle?: string | null;
			subtitle?: string | null;
			resourceId?: string | null;
			evidenceDisplay?: Out_shared_74130151e5 | null;
			detectionTime?: number | null;
			level?: string | null;
			culprit?: string | null;
			assignee?: string | null;
			priority?: number | null;
			type?: 8001 | null;
			evidenceData?:
				| ({
						detectorId?: number | null;
						alertId?: number | null;
						value?:
							| number
							| ({
									value?: number | null;
									sourceId?: string | null;
									subscriptionId?: string | null;
									timestamp?: string | null;
							  } & Record<string, unknown>)
							| null
							| null;
						dataPacketSourceId?: string | null;
						conditions?: Array<
							| ({
									id?: number | null;
									type?: string | null;
									comparison?:
										| number
										| ({
												sensitivity?:
													| 'low'
													| 'medium'
													| 'high'
													| (string & {})
													| null;
												seasonality?:
													| 'auto'
													| 'hourly'
													| 'daily'
													| 'weekly'
													| 'hourly_daily'
													| 'hourly_weekly'
													| 'hourly_daily_weekly'
													| 'daily_weekly'
													| (string & {})
													| null;
												thresholdType?: 0 | 1 | 2 | null;
										  } & Record<string, unknown>)
										| null;
									conditionResult?: number | null;
							  } & Record<string, unknown>)
							| null
						> | null;
						config?:
							| ({
									detectionType?:
										| 'static'
										| 'percent'
										| 'dynamic'
										| (string & {})
										| null;
									comparisonDelta?: number | null;
							  } & Record<string, unknown>)
							| null;
						dataSources?: Array<
							| ({
									id?: string | null;
									organizationId?: string | null;
									type?: string | null;
									sourceId?: string | null;
									queryObj?:
										| ({
												id?: string | null;
												status?: number | null;
												subscription?: string | null;
												snubaQuery?:
													| ({
															id?: string | null;
															dataset?: string | null;
															query?: string | null;
															aggregate?: string | null;
															timeWindow?: number | null;
															environment?: string | null;
															eventTypes?: Array<string | null> | null;
															extrapolationMode?: string | null;
													  } & Record<string, unknown>)
													| null;
										  } & Record<string, unknown>)
										| null;
							  } & Record<string, unknown>)
							| null
						> | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| ({
			id?: string | null;
			projectId?: number | null;
			eventId?: string | null;
			fingerprint?: Array<string | null> | null;
			issueTitle?: string | null;
			subtitle?: string | null;
			resourceId?: string | null;
			evidenceDisplay?: Out_shared_74130151e5 | null;
			detectionTime?: number | null;
			level?: string | null;
			culprit?: string | null;
			assignee?: string | null;
			priority?: number | null;
			type?: number | null;
			evidenceData?: Record<string, unknown> | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_3111ede174 = {
	nextCursor: string | null;
	hasMore: boolean;
};
type Out_shared_3262cddc7a = {
	name?: string | null;
	label?: string | null;
	type?: string | null;
	default?: string | number | boolean | Array<string | null> | null | null;
	defaultValue?: string | number | boolean | Array<string | null> | null | null;
	required?: boolean | null;
	choices?: Array<Array<string | number | null> | null> | null;
	url?: string | null;
	updatesForm?: boolean | null;
	multiple?: boolean | null;
	autosize?: boolean | null;
	maxRows?: number | null;
	maxLength?: number | null;
	help?: string | null;
	placeholder?: string | null;
	prefetch?: boolean | null;
	dependsOn?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_35c7bd391b = Record<
	string,
	{
		value?: number | null;
		unit?: string | null;
	} & Record<string, unknown>
> | null;
type Out_shared_378c7285c1 =
	| 'message'
	| 'platform'
	| 'environment'
	| 'type'
	| 'error.handled'
	| 'error.unhandled'
	| 'error.main_thread'
	| 'exception.type'
	| 'exception.value'
	| 'user.id'
	| 'user.email'
	| 'user.username'
	| 'user.ip_address'
	| 'http.method'
	| 'http.url'
	| 'http.status_code'
	| 'sdk.name'
	| 'stacktrace.code'
	| 'stacktrace.module'
	| 'stacktrace.filename'
	| 'stacktrace.abs_path'
	| 'stacktrace.package'
	| 'unreal.crash_type'
	| 'app.in_foreground'
	| 'os.distribution_name'
	| 'os.distribution_version'
	| 'symbolicated_in_app'
	| 'ota_updates.channel'
	| 'ota_updates.runtime_version'
	| 'ota_updates.update_id'
	| (string & {});
type Out_shared_379483ba90 =
	| ({
			identities?: Out_shared_764260911b | null;
			avatar?: Out_shared_038aa9ad73 | null;
			authenticators?: Out_shared_df4c1a5c20 | null;
			canReset2fa?: boolean | null;
			id?: string | null;
			name?: string | null;
			username?: string | null;
			email?: string | null;
			avatarUrl?: string | null;
			isActive?: boolean | null;
			isSuspended?: boolean | null;
			hasPasswordAuth?: boolean | null;
			isManaged?: boolean | null;
			dateJoined?: string | null;
			lastLogin?: string | null;
			has2fa?: boolean | null;
			lastActive?: string | null;
			isSuperuser?: boolean | null;
			isStaff?: boolean | null;
			experiments?: Record<string, string> | null;
			emails?: Out_shared_3a50c791f6 | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_391db9c562 = Array<
	| ({
			name?: string | null;
			label?: string | null;
			type?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_3966510f6f = {
	title?: string | null;
	value?: string | null;
	type?: string | null;
	synthetic?: boolean | null;
	filename?: string | null;
	function?: string | null;
	message?: string | null;
	uri?: string | null;
	directive?: string | null;
	origin?: string | null;
	name?: string | null;
	contact_email?: string | null;
	source?: string | null;
	in_app_frame_mix?: string | null;
	stripped_crash?: boolean | null;
	sdk?:
		| ({
				name?: string | null;
				name_normalized?: string | null;
		  } & Record<string, unknown>)
		| null;
	severity?: number | null;
	severity_reason?: string | null;
	initial_priority?: number | null;
} & Record<string, unknown>;
type Out_shared_3a50c791f6 = Array<
	| ({
			id?: string | null;
			email?: string | null;
			is_verified?: boolean | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_3c90cceb49 = {
	identities?: Out_shared_764260911b | null;
	avatar?: Out_shared_038aa9ad73 | null;
	authenticators?: Out_shared_df4c1a5c20 | null;
	canReset2fa?: boolean | null;
	id?: string | null;
	name?: string | null;
	username?: string | null;
	email?: string | null;
	avatarUrl?: string | null;
	isActive?: boolean | null;
	isSuspended?: boolean | null;
	hasPasswordAuth?: boolean | null;
	isManaged?: boolean | null;
	dateJoined?: string | null;
	lastLogin?: string | null;
	has2fa?: boolean | null;
	lastActive?: string | null;
	isSuperuser?: boolean | null;
	isStaff?: boolean | null;
	experiments?: Record<string, string> | null;
	emails?: Out_shared_3a50c791f6 | null;
} & Record<string, unknown>;
type Out_shared_45cb9a40be = Record<string, Record<string, unknown> | boolean>;
type Out_shared_47ba6b90bc = Array<
	| ({
			matcher?:
				| ({
						type?: string | null;
						pattern?: string | null;
				  } & Record<string, unknown>)
				| null;
			owners?: Array<
				| ({
						type?: string | null;
						name?: string | null;
						id?: string | null;
				  } & Record<string, unknown>)
				| null
			> | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_4cad3dfdf1 = {
	dateCreated?: string | null;
	events?: Array<string | null> | null;
	id?: string | null;
	secret?: string | null;
	status?: string | null;
	url?: string | null;
} & Record<string, unknown>;
type Out_shared_4d897727a6 = {
	id?: string | null;
	username?: string | null;
	email?: string | null;
	ip?: string | null;
	display_name?: string | null;
	geo?:
		| ({
				city?: string | null;
				country_code?: string | null;
				region?: string | null;
				subdivision?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_5390bc8ce6 = Array<Out_shared_1d463371bb | null>;
type Out_shared_545dc37c09 = {
	type?: 'http' | (string & {}) | null;
	url?: string | null;
	username?: string | null;
	password?:
		| ({
				'hidden-secret'?: true | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	name?: string | null;
	layout?: Out_shared_f9f196c725 | null;
	filters?: Out_shared_d9b9d1804e | null;
	is_public?: boolean | null;
	has_index?: boolean | null;
	platforms?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_5949bcd822 = Array<
	| ({
			type?: 'enableIntegration' | (string & {}) | null;
			integrationName?: string | null;
			integrationUrl?: string | null;
			enables?: Out_shared_1eff81e1ed | null;
	  } & Record<string, unknown>)
	| Record<string, unknown>
	| Record<string, unknown>
	| null
>;
type Out_shared_5b40953027 = {
	base_image?:
		| ({
				key?: string | null;
				display_name?: string | null;
				group?: string | null;
				image_file_name?: string | null;
				width?: number | null;
				height?: number | null;
				canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
		  } & Record<string, unknown>)
		| null;
	head_image?:
		| ({
				key?: string | null;
				display_name?: string | null;
				group?: string | null;
				image_file_name?: string | null;
				width?: number | null;
				height?: number | null;
				canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
		  } & Record<string, unknown>)
		| null;
	diff_image_key?: string | null;
	diff?: number | null;
} & Record<string, unknown>;
type Out_shared_5b5ae60a9c =
	| ({
			id?: string | null;
			email?: string | null;
			username?: string | null;
			ip_address?: string | null;
			name?: string | null;
			geo?: Record<string, string> | null;
			data?: Record<string, unknown> | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_6027ce1fd3 =
	| ({
			totalSavings?: number | null;
			groups?: Array<Out_shared_e19c92006f | null> | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_60ff3759e7 = Array<Out_shared_e19c92006f | null>;
type Out_shared_669a5978b2 =
	| ({
			header_op?: 'glob' | (string & {}) | null;
			pattern?:
				| ({
						value?: string | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| ({
			header_op?: 'literal' | (string & {}) | null;
			value?: string | null;
	  } & Record<string, unknown>)
	| ({
			header_op?: 'none' | (string & {}) | null;
	  } & Record<string, unknown>);
type Out_shared_682f4a17ad = Array<
	| ({
			avatarType?: string | null;
			avatarUuid?: string | null;
			avatarUrl?: string | null;
			color?: boolean | null;
			photoType?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_6ad4fd791b = {
	description?: string | null;
	event_id?: string | null;
	project_id?: number | null;
	project_slug?: string | null;
	transaction?: string | null;
	event_type?: 'error' | 'occurrence' | (string & {}) | null;
	issue_id?: number | null;
	level?: string | null;
	start_timestamp?: number | null;
	end_timestamp?: number | null;
	culprit?: string | null;
	short_id?: string | null;
	issue_type?: number | null;
} & Record<string, unknown>;
type Out_shared_6aeab0e587 =
	| 'all'
	| 'error'
	| 'log'
	| 'metric'
	| 'span'
	| (string & {});
type Out_shared_6b9c87ff9a = {
	url?: string | null;
	provider?: Record<string, string> | null;
	status?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	integrationId?: string | null;
	externalSlug?: string | null;
	externalId?: string | null;
	settings?: Out_shared_a8f931f5c9 | null;
	id?: string | null;
	name?: string | null;
	dateCreated?: string | null;
} & Record<string, unknown>;
type Out_shared_6f71cccb7d = Array<
	| ({
			id?: string | null;
			type?:
				| 'slack'
				| 'slack_staging'
				| 'msteams'
				| 'discord'
				| 'pagerduty'
				| 'opsgenie'
				| 'github'
				| 'github_enterprise'
				| 'jira'
				| 'jira_server'
				| 'vsts'
				| 'email'
				| 'sentry_app'
				| 'plugin'
				| 'webhook'
				| 'seer_workflow'
				| (string & {})
				| null;
			integrationId?: string | null;
			data?:
				| ({
						tags?: string | null;
				  } & Record<string, unknown>)
				| ({
						fallthroughType?:
							| 'AllMembers'
							| 'ActiveMembers'
							| 'NoOne'
							| (string & {})
							| null;
				  } & Record<string, unknown>)
				| ({
						dynamicFormFields?: Out_shared_391db9c562 | null;
						additionalFields?:
							| ({
									repo?: string | null;
									labels?: Array<string | null> | null;
									assignee?: string | null;
							  } & Record<string, unknown>)
							| null;
				  } & Record<string, unknown>)
				| ({
						dynamicFormFields?: Out_shared_391db9c562 | null;
						additionalFields?: Record<
							string,
							(string | null) | number | boolean | Array<string | number | null>
						> | null;
				  } & Record<string, unknown>)
				| Record<string, unknown>
				| ({
						priority?: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						priority?:
							| 'default'
							| 'critical'
							| 'warning'
							| 'error'
							| 'info'
							| (string & {})
							| null;
				  } & Record<string, unknown>)
				| Record<string, string>
				| Record<string, unknown>
				| ({
						settings?: Array<unknown | null> | null;
				  } & Record<string, unknown>)
				| ({
						tags?: string | null;
						notes?: string | null;
				  } & Record<string, unknown>)
				| null;
			config?:
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: 'specific' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: null | null;
						targetType?:
							| 'user'
							| 'team'
							| 'issue_owners'
							| (string & {})
							| null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: null | null;
						targetDisplay?: null | null;
						targetType?: 'specific' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: 'specific' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: 'specific' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: null | null;
				  } & Record<string, unknown>)
				| Record<string, unknown>
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: 'sentry_app' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: string | null;
						targetType?: 'specific' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						targetIdentifier?: string | null;
						targetDisplay?: null | null;
						targetType?: null | null;
				  } & Record<string, unknown>)
				| null;
			status?:
				| 'active'
				| 'disabled'
				| 'pending_deletion'
				| 'deletion_in_progress'
				| (string & {})
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_71d27c8a0a =
	| ({
			totalSavings?: number | null;
			files?: Out_shared_deb6cfcecd | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_71e884db19 =
	| ({
			totalSavings?: number | null;
			files?: Out_shared_deb6cfcecd | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_74130151e5 = Array<
	| ({
			name?: string | null;
			value?: string | null;
			important?: boolean | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_74f5de4be8 = Array<Out_shared_6ad4fd791b | null>;
type Out_shared_764260911b = Array<Out_shared_b6db81ea55 | null>;
type Out_shared_7937c9e0f3 = Array<
	| ({
			key?: string | null;
			match?:
				| 'co'
				| 'ew'
				| 'eq'
				| 'is'
				| 'in'
				| 'nc'
				| 'new'
				| 'ne'
				| 'ns'
				| 'nsw'
				| 'nin'
				| 'sw'
				| (string & {})
				| null;
			value?: string | null;
	  } & Record<string, unknown>)
	| ({
			attribute?:
				| 'message'
				| 'platform'
				| 'environment'
				| 'type'
				| 'error.handled'
				| 'error.unhandled'
				| 'error.main_thread'
				| 'exception.type'
				| 'exception.value'
				| 'user.id'
				| 'user.email'
				| 'user.username'
				| 'user.ip_address'
				| 'http.method'
				| 'http.url'
				| 'http.status_code'
				| 'sdk.name'
				| 'stacktrace.code'
				| 'stacktrace.module'
				| 'stacktrace.filename'
				| 'stacktrace.abs_path'
				| 'stacktrace.package'
				| 'unreal.crash_type'
				| 'app.in_foreground'
				| 'os.distribution_name'
				| 'os.distribution_version'
				| 'symbolicated_in_app'
				| 'ota_updates.channel'
				| 'ota_updates.runtime_version'
				| 'ota_updates.update_id'
				| (string & {})
				| null;
			match?:
				| 'co'
				| 'ew'
				| 'eq'
				| 'is'
				| 'in'
				| 'nc'
				| 'new'
				| 'ne'
				| 'ns'
				| 'nsw'
				| 'nin'
				| 'sw'
				| (string & {})
				| null;
			value?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_79a53b5c7b = Array<
	| ({
			'click.alt'?: string | null;
			'click.label'?: string | null;
			'click.classes'?: Array<string | null> | null;
			'click.component_name'?: string | null;
			'click.id'?: string | null;
			'click.role'?: string | null;
			'click.tag'?: string | null;
			'click.testid'?: string | null;
			'click.text'?: string | null;
			'click.title'?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_79dc882322 = {
	avatarType?: 'letter_avatar' | 'upload' | 'gravatar' | (string & {}) | null;
	avatarUuid?: string | null;
	avatarUrl?: string | null;
} & Record<string, unknown>;
type Out_shared_7e9b6157ef = {
	'idp:provisioned'?: boolean | null;
	'idp:role-restricted'?: boolean | null;
	'sso:linked'?: boolean | null;
	'sso:invalid'?: boolean | null;
	'member-limit:restricted'?: boolean | null;
	'partnership:restricted'?: boolean | null;
} & Record<string, unknown>;
type Out_shared_8043f4f9a0 = Array<
	| ({
			id?: string | null;
			name?: string | null;
			slug?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_813286d7f7 = Array<
	| ({
			type?: string | null;
			icon?: string | null;
			text?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_88c5ae7821 = Array<Out_CustomInboundFilterCondition | null>;
type Out_shared_8b3c4e2a50 = Array<
	| ({
			description?: string | null;
			event_id?: string | null;
			project_id?: number | null;
			project_slug?: string | null;
			transaction?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_8b85eef872 = {
	items: Out_ListReleaseFiles;
	nextCursor: string | null;
	hasMore: boolean;
};
type Out_shared_8b969cda4a = {
	name?: string | null;
	brand?: string | null;
	model?: string | null;
	family?: string | null;
} & Record<string, unknown>;
type Out_shared_8c35db3426 = {
	format?: 'markdown' | 'xml' | 'json' | (string & {}) | null;
	content?: string | null;
} & Record<string, unknown>;
type Out_shared_8e6d6eeca7 = Array<
	| Record<string, unknown>
	| Record<string, unknown>
	| ({
			type?: 'changeSdk' | (string & {}) | null;
			newSdkName?: string | null;
			sdkUrl?: string | null;
			enables?: Out_shared_1eff81e1ed | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_91611e50e1 =
	| ({
			id?: string | null;
			title?: string | null;
			message?: string | null;
			dateCreated?: string | null;
			mergedAt?: string | null;
			status?:
				| (
						| 'merged'
						| 'open'
						| 'closed'
						| 'draft'
						| 'unknown'
						| (string & {})
						| null
				  )
				| null;
			repository?: Out_shared_966350da1f | null;
			author?: Out_shared_19ea2767db | null;
			externalUrl?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_962f2b8449 =
	| ({
			isEditableByEveryone?: boolean | null;
			teamsWithEditAccess?: Array<number | null> | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_966350da1f = {
	url?: string | null;
	provider?: Record<string, string> | null;
	status?:
		| 'active'
		| 'disabled'
		| 'pending_deletion'
		| 'deletion_in_progress'
		| (string & {})
		| null;
	integrationId?: string | null;
	externalSlug?: string | null;
	externalId?: string | null;
	settings?:
		| ({
				enabledCodeReview?: boolean | null;
				codeReviewTriggers?: Array<string | null> | null;
		  } & Record<string, unknown>)
		| null;
	id?: string | null;
	name?: string | null;
	dateCreated?: string | null;
} & Record<string, unknown>;
type Out_shared_99a9b919d4 = {
	type?: string | null;
	features?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_99caba0e2e = {
	key?: string | null;
	display_name?: string | null;
	group?: string | null;
	image_file_name?: string | null;
	width?: number | null;
	height?: number | null;
	canvas_theme?: ('light' | 'dark' | (string & {}) | null) | null;
} & Record<string, unknown>;
type Out_shared_9becd2287b = {
	id?: string | null;
	'event.type'?: string | null;
	groupID?: string | null;
	eventID?: string | null;
	projectID?: string | null;
	message?: string | null;
	title?: string | null;
	location?: string | null;
	culprit?: string | null;
	user?:
		| ({
				id?: string | null;
				email?: string | null;
				username?: string | null;
				ip_address?: string | null;
				name?: string | null;
				geo?: Record<string, string> | null;
				data?: Record<string, unknown> | null;
		  } & Record<string, unknown>)
		| null;
	tags?: Array<Out_shared_c960a9e05c | null> | null;
	platform?: string | null;
	dateCreated?: string | null;
	crashFile?: string | null;
	metadata?:
		| ({
				title?: string | null;
				value?: string | null;
				type?: string | null;
				synthetic?: boolean | null;
				filename?: string | null;
				function?: string | null;
				message?: string | null;
				uri?: string | null;
				directive?: string | null;
				origin?: string | null;
				name?: string | null;
				contact_email?: string | null;
				source?: string | null;
				in_app_frame_mix?: string | null;
				stripped_crash?: boolean | null;
				sdk?:
					| ({
							name?: string | null;
							name_normalized?: string | null;
					  } & Record<string, unknown>)
					| null;
				severity?: number | null;
				severity_reason?: string | null;
				initial_priority?: number | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_9ce5818f47 = {
	type?: string | null;
	category?: string | null;
	outcome?: string | null;
	reason?: string | null;
	start?: number | null;
	end?: number | null;
	count?: number | null;
	tags?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_a06a1397bb = {
	blocker?: string | null;
	progress?: string | null;
	status?: string | null;
	viewCount?: number | null;
	hasOpenFixPr?: boolean | null;
	isAssigned?: boolean | null;
	hasRootCause?: boolean | null;
	lastCompletedAutofixStep?: string | null;
	lastProgressedAt?: string | null;
	impact?:
		| ({
				score?: number | null;
				level?:
					| (
							| 'super_low'
							| 'low'
							| 'moderate'
							| 'high'
							| 'super_high'
							| (string & {})
							| null
					  )
					| null;
				description?: string | null;
				citations?: Array<
					| ({
							reference?: string | null;
							claim?: string | null;
							source?: string | null;
					  } & Record<string, unknown>)
					| null
				> | null;
				sourceEventId?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_a4b9c754f9 = {
	currentCrashFreeRate?: number | null;
	previousCrashFreeRate?: number | null;
	hasHealthData?: boolean | null;
} & Record<string, unknown>;
type Out_shared_a8a4c22a80 =
	| ({
			headSha?: string | null;
			baseSha?: string | null;
			provider?: string | null;
			headRepoName?: string | null;
			baseRepoName?: string | null;
			headRef?: string | null;
			baseRef?: string | null;
			prNumber?: number | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_a8d2cd2a81 =
	| ({
			dateStarted?: string | null;
			url?: string | null;
			id?: string | null;
			environment?: string | null;
			dateFinished?: string | null;
			name?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_a8f931f5c9 =
	| ({
			enabledCodeReview?: boolean | null;
			codeReviewTriggers?: Array<string | null> | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_aa564e8644 = Array<
	| ({
			type?: string | null;
			message?: string | null;
			data?:
				| ({
						name?: string | null;
						message?: string | null;
						url?: string | null;
						image_path?: string | null;
						image_name?: string | null;
						image_uuid?: string | null;
						image_arch?: string | null;
						symbolicator_type?: string | null;
						source?: string | null;
						sourcemap?: string | null;
						row?: number | null;
						column?: number | null;
						sdk_time?: string | null;
						server_time?: string | null;
				  } & Record<string, unknown>)
				| null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_aadf727ef6 =
	| ({
			identities?: Out_shared_764260911b | null;
			avatar?: Out_shared_038aa9ad73 | null;
			authenticators?: Out_shared_df4c1a5c20 | null;
			canReset2fa?: boolean | null;
			id?: string | null;
			name?: string | null;
			username?: string | null;
			email?: string | null;
			avatarUrl?: string | null;
			isActive?: boolean | null;
			isSuspended?: boolean | null;
			hasPasswordAuth?: boolean | null;
			isManaged?: boolean | null;
			dateJoined?: string | null;
			lastLogin?: string | null;
			has2fa?: boolean | null;
			lastActive?: string | null;
			isSuperuser?: boolean | null;
			isStaff?: boolean | null;
			experiments?: Record<string, string> | null;
			emails?: Out_shared_3a50c791f6 | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_aff715dacf = {
	header_op?: 'glob' | (string & {}) | null;
	pattern?:
		| ({
				value?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_b3ea624b71 =
	| ({
			id?: string | null;
			message?: string | null;
			dateCreated?: string | null;
			pullRequest?:
				| ({
						id?: string | null;
						title?: string | null;
						message?: string | null;
						dateCreated?: string | null;
						mergedAt?: string | null;
						status?:
							| (
									| 'merged'
									| 'open'
									| 'closed'
									| 'draft'
									| 'unknown'
									| (string & {})
									| null
							  )
							| null;
						repository?: Out_shared_966350da1f | null;
						author?: Out_shared_19ea2767db | null;
						externalUrl?: string | null;
				  } & Record<string, unknown>)
				| null;
			suspectCommitType?: string | null;
			repository?:
				| ({
						url?: string | null;
						provider?: Record<string, string> | null;
						status?:
							| 'active'
							| 'disabled'
							| 'pending_deletion'
							| 'deletion_in_progress'
							| (string & {})
							| null;
						integrationId?: string | null;
						externalSlug?: string | null;
						externalId?: string | null;
						settings?: Out_shared_a8f931f5c9 | null;
						id?: string | null;
						name?: string | null;
						dateCreated?: string | null;
				  } & Record<string, unknown>)
				| null;
			author?:
				| Out_shared_3c90cceb49
				| ({
						name?: string | null;
						email?: string | null;
				  } & Record<string, unknown>)
				| Record<string, unknown>
				| null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_b498489c2f = Array<Out_shared_6ad4fd791b | null>;
type Out_shared_b6728e06a4 =
	| ({
			disabled?: boolean | null;
			reason?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_b6db81ea55 = {
	id?: string | null;
	name?: string | null;
	organization?:
		| ({
				slug?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	provider?:
		| ({
				id?: string | null;
				name?: string | null;
		  } & Record<string, unknown>)
		| null;
	dateVerified?: string | null;
	dateSynced?: string | null;
} & Record<string, unknown>;
type Out_shared_b767c970bd = Array<Out_shared_c960a9e05c | null>;
type Out_shared_b7e291ab80 = Record<
	string,
	Record<
		string,
		{
			value?: number | null;
			unit?: string | null;
		} & Record<string, unknown>
	>
> | null;
type Out_shared_b96d36832c = {
	release?: Array<string | null> | null;
	releaseId?: Array<string | null> | null;
	globalFilter?: Array<
		| ({
				dataset?: string | null;
				tag?:
					| ({
							key?: string | null;
							name?: string | null;
							kind?: string | null;
					  } & Record<string, unknown>)
					| null;
				value?: string | null;
				isTemporary?: boolean | null;
		  } & Record<string, unknown>)
		| null
	> | null;
} & Record<string, unknown>;
type Out_shared_b9c25a1c72 = {
	alerts?: Out_shared_813286d7f7 | null;
	configure_integration?:
		| ({
				title?: string | null;
		  } & Record<string, unknown>)
		| null;
	directEnable?: boolean | null;
	disable_dialog?:
		| ({
				actionText?: string | null;
				body?: string | null;
		  } & Record<string, unknown>)
		| null;
	externalInstall?: Out_shared_d1cbe8db26 | null;
	removal_dialog?:
		| ({
				actionText?: string | null;
				body?: string | null;
		  } & Record<string, unknown>)
		| null;
} & Record<string, unknown>;
type Out_shared_bbee74aa92 = {
	type?: 'azure' | (string & {}) | null;
	account?: string | null;
	container?: string | null;
	tenant_id?: string | null;
	client_id?: string | null;
	client_secret?:
		| ({
				'hidden-secret'?: true | null;
		  } & Record<string, unknown>)
		| null;
	prefix?: string | null;
	id?: string | null;
	name?: string | null;
	layout?: Out_shared_f9f196c725 | null;
	filters?: Out_shared_d9b9d1804e | null;
	is_public?: boolean | null;
	has_index?: boolean | null;
	platforms?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_bd16ad9d87 = Array<
	| ({
			id?: number | null;
			name?: string | null;
			slug?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_c2c9fdab64 =
	| ({
			key?: string | null;
			slug?: string | null;
			name?: string | null;
			canAdd?: boolean | null;
			canDisable?: boolean | null;
			features?: Array<string | null> | null;
			aspects?: Out_shared_b9c25a1c72 | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_c5d83cb76d =
	| ({
			type?: 'user' | 'team' | (string & {}) | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_c682d0a83a = Array<
	| Record<string, unknown>
	| ({
			type?: 'updateSdk' | (string & {}) | null;
			sdkName?: string | null;
			newSdkVersion?: string | null;
			sdkUrl?: string | null;
			enables?: Out_shared_1eff81e1ed | null;
	  } & Record<string, unknown>)
	| Record<string, unknown>
	| null
>;
type Out_shared_c960a9e05c = {
	query?: string | null;
	key?: string | null;
	value?: string | null;
} & Record<string, unknown>;
type Out_shared_cddaf9bc7c = {
	type?: 'appStoreConnect' | (string & {}) | null;
	id?: string | null;
	name?: string | null;
	appconnectIssuer?: string | null;
	appconnectKey?: string | null;
	appconnectPrivateKey?: string | null;
	appName?: string | null;
	appId?: string | null;
	bundleId?: string | null;
} & Record<string, unknown>;
type Out_shared_cecacda9a1 = {
	sizeDiff?: number | null;
	headSize?: number | null;
	baseSize?: number | null;
	path?: string | null;
	itemType?: string | null;
	type?: 'added' | 'removed' | 'increased' | 'decreased' | (string & {}) | null;
	diffItems?: Array<Record<string, unknown> | null> | null;
} & Record<string, unknown>;
type Out_shared_d0bbe536af = Record<
	string,
	| ({
			app_build?: string | null;
			app_identifier?: string | null;
			app_memory?: number | string | null | null;
			app_name?: string | null;
			app_start_time?: string | null;
			app_version?: string | null;
			build_type?: string | null;
			device_app_hash?: string | null;
			in_foreground?: boolean | null;
			view_names?: Array<string | null | null> | null;
			type?: 'app' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			name?: string | null;
			version?: string | null;
			type?: 'browser' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			type?: 'default' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			arch?: string | null;
			battery_level?: number | string | null | null;
			battery_status?: string | null;
			boot_time?: string | null;
			brand?: string | null;
			charging?: boolean | null;
			cpu_description?: string | null;
			device_type?: string | null;
			device_unique_identifier?: string | null;
			external_free_storage?: number | string | null | null;
			external_storage_size?: number | string | null | null;
			family?: string | null;
			free_memory?: number | string | null | null;
			free_storage?: number | string | null | null;
			locale?: string | null;
			low_memory?: boolean | null;
			manufacturer?: string | null;
			memory_size?: number | string | null | null;
			model?: string | null;
			model_id?: string | null;
			name?: string | null;
			online?: boolean | null;
			orientation?: string | null;
			processor_count?: number | string | null | null;
			processor_frequency?: number | string | null | null;
			screen_density?: number | string | null | null;
			screen_dpi?: number | string | null | null;
			screen_height_pixels?: number | string | null | null;
			screen_resolution?: string | null;
			screen_width_pixels?: number | string | null | null;
			simulator?: boolean | null;
			storage_size?: number | string | null | null;
			supports_accelerometer?: boolean | null;
			supports_audio?: boolean | null;
			supports_gyroscope?: boolean | null;
			supports_location_service?: boolean | null;
			supports_vibration?: boolean | null;
			timezone?: string | null;
			usable_memory?: number | string | null | null;
			uuid?: string | null;
			type?: 'device' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			api_type?: string | null;
			graphics_shader_level?: string | null;
			id?: number | string | null;
			max_texture_size?: number | string | null | null;
			memory_size?: number | string | null | null;
			multi_threaded_rendering?: boolean | null;
			name?: string | null;
			npot_support?: string | null;
			supports_compute_shaders?: boolean | null;
			supports_draw_call_instancing?: boolean | null;
			supports_geometry_shaders?: boolean | null;
			supports_ray_tracing?: boolean | null;
			vendor_id?: string | null;
			vendor_name?: string | null;
			version?: string | null;
			type?: 'gpu' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			type?: 'monitor' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			build?: string | null;
			kernel_version?: string | null;
			name?: string | null;
			raw_description?: string | null;
			rooted?: boolean | null;
			version?: string | null;
			type?: 'os' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			attributes?: Record<
				string,
				| string
				| boolean
				| number
				| number
				| Array<string | boolean | number | number | null>
			> | null;
			resource?: Record<
				string,
				| string
				| boolean
				| number
				| number
				| Array<string | boolean | number | number | null>
			> | null;
			type?: 'otel' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			build?: string | null;
			name?: string | null;
			raw_description?: string | null;
			version?: string | null;
			type?: 'runtime' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			client_sample_rate?: number | string | null | null;
			exclusive_time?: number | string | null | null;
			op?: string | null;
			origin?: string | null;
			parent_span_id?: string | null | null;
			sampled?: boolean | null;
			span_id?: string | null | null;
			status?:
				| (
						| 'ok'
						| 'cancelled'
						| 'unknown'
						| 'invalid_argument'
						| 'deadline_exceeded'
						| 'not_found'
						| 'already_exists'
						| 'permission_denied'
						| 'resource_exhausted'
						| 'failed_precondition'
						| 'aborted'
						| 'out_of_range'
						| 'unimplemented'
						| 'internal_error'
						| 'unavailable'
						| 'data_loss'
						| 'unauthenticated'
						| (string & {})
						| null
				  )
				| null;
			trace_id?: string | null | null;
			type?: 'trace' | (string & {}) | null;
	  } & Record<string, unknown>)
	| ({
			type?: 'unity' | (string & {}) | null;
	  } & Record<string, unknown>)
> | null;
type Out_shared_d1cbe8db26 = {
	url?: string | null;
	buttonText?: string | null;
	noticeText?: string | null;
} & Record<string, unknown>;
type Out_shared_d400d2ef92 = {
	appId?: string | null;
	name?: string | null;
	version?: string | null;
	buildNumber?: number | null;
	artifactType?: ('XCARCHIVE' | 'AAB' | 'APK' | (string & {}) | null) | null;
	dateAdded?: string | null;
	dateBuilt?: string | null;
} & Record<string, unknown>;
type Out_shared_d451304612 = Array<
	| ({
			id?: string | null;
			type?: string | null;
			comparison?:
				| number
				| string
				| boolean
				| ({
						comparisonType?: 'older' | 'newer' | (string & {}) | null;
						value?: number | null;
						time?: 'minute' | 'hour' | 'day' | 'week' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						sensitivity?: 'low' | 'medium' | 'high' | (string & {}) | null;
						seasonality?:
							| 'auto'
							| 'hourly'
							| 'daily'
							| 'weekly'
							| 'hourly_daily'
							| 'hourly_weekly'
							| 'hourly_daily_weekly'
							| 'daily_weekly'
							| (string & {})
							| null;
						thresholdType?: 0 | 1 | 2 | null;
				  } & Record<string, unknown>)
				| ({
						targetType?:
							| 'Unassigned'
							| 'Team'
							| 'Member'
							| (string & {})
							| null;
						targetIdentifier?: number | string | null;
				  } & Record<string, unknown>)
				| ({
						attribute?: Out_shared_378c7285c1 | null;
						match?:
							| 'co'
							| 'ew'
							| 'eq'
							| 'is'
							| 'in'
							| 'nc'
							| 'new'
							| 'ne'
							| 'ns'
							| 'nsw'
							| 'nin'
							| 'sw'
							| (string & {})
							| null;
						value?: string | null;
				  } & Record<string, unknown>)
				| number
				| ({
						interval?:
							| '1m'
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						value?: number | null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| ({
						interval?:
							| '1m'
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						value?: number | null;
						comparisonInterval?:
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| ({
						interval?:
							| '1m'
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						value?: number | null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| ({
						interval?:
							| '1m'
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						value?: number | null;
						comparisonInterval?:
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| ({
						value?:
							| 1
							| 2
							| 3
							| 4
							| 5
							| 6
							| 7
							| 8
							| 9
							| 10
							| 11
							| 12
							| 13
							| 14
							| 15
							| 16
							| 17
							| 19
							| null;
						include?: boolean | null;
				  } & Record<string, unknown>)
				| ({
						value?: number | null;
				  } & Record<string, unknown>)
				| (25 | 50 | 75)
				| 1
				| ({
						value?:
							| 'performance_slow_db_query'
							| 'performance_render_blocking_asset_span'
							| 'performance_n_plus_one_db_queries'
							| 'performance_n_plus_one_db_queries_experimental'
							| 'performance_consecutive_db_queries'
							| 'performance_file_io_main_thread'
							| 'performance_consecutive_http'
							| 'performance_n_plus_one_api_calls'
							| 'performance_n_plus_one_api_calls_experimental'
							| 'performance_m_n_plus_one_db_queries'
							| 'performance_m_n_plus_one_db_queries_experimental'
							| 'performance_uncompressed_assets'
							| 'performance_db_main_thread'
							| 'performance_large_http_payload'
							| 'performance_http_overhead'
							| 'performance_p95_endpoint_regression'
							| 'performance_streamed_spans_exp'
							| 'db_query_injection_vulnerability'
							| 'query_injection_vulnerability'
							| 'profile_file_io_main_thread'
							| 'profile_image_decode_main_thread'
							| 'profile_json_decode_main_thread'
							| 'profile_regex_main_thread'
							| 'profile_frame_drop'
							| 'profile_function_regression'
							| 'llm_detected_experimental'
							| 'llm_detected_experimental_v2'
							| 'ai_detected_http'
							| 'ai_detected_db'
							| 'ai_detected_runtime_performance'
							| 'ai_detected_security'
							| 'ai_detected_code_health'
							| 'ai_detected_general'
							| 'replay_click_rage'
							| 'replay_hydration_error'
							| 'feedback'
							| 'web_vitals'
							| 'issue_stream'
							| 'metric_issue'
							| 'error'
							| 'uptime_domain_failure'
							| 'send-test-notification'
							| 'monitor_check_in_failure'
							| 'sourcemap_configuration'
							| 'low_value_span_configuration'
							| 'preprod_size_analysis'
							| (string & {})
							| null;
						include?: boolean | null;
				  } & Record<string, unknown>)
				| ({
						releaseAgeType?: 'oldest' | 'newest' | (string & {}) | null;
						ageComparison?: 'older' | 'newer' | (string & {}) | null;
						environment?: string | null;
				  } & Record<string, unknown>)
				| ({
						level?: 0 | 10 | 20 | 30 | 40 | 50 | null;
						match?: 'eq' | 'gte' | 'lte' | (string & {}) | null;
				  } & Record<string, unknown>)
				| ({
						interval?:
							| '1m'
							| '5m'
							| '10m'
							| '30m'
							| '1h'
							| (string & {})
							| null;
						value?: number | null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| ({
						interval?:
							| '1m'
							| '5m'
							| '10m'
							| '30m'
							| '1h'
							| (string & {})
							| null;
						value?: number | null;
						comparisonInterval?:
							| '5m'
							| '15m'
							| '1h'
							| '1d'
							| '1w'
							| '30d'
							| (string & {})
							| null;
						filters?: Out_shared_7937c9e0f3 | null;
				  } & Record<string, unknown>)
				| Array<
						| 'rca_completed'
						| 'solution_completed'
						| 'coding_completed'
						| 'pr_ready_for_review'
						| (string & {})
						| null
				  >
				| ({
						key?: string | null;
						match?:
							| 'co'
							| 'ew'
							| 'eq'
							| 'is'
							| 'in'
							| 'nc'
							| 'new'
							| 'ne'
							| 'ns'
							| 'nsw'
							| 'nin'
							| 'sw'
							| (string & {})
							| null;
						value?: string | null;
				  } & Record<string, unknown>)
				| null;
			conditionResult?: boolean | number | number | null | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_d89ec692c4 =
	| ({
			name?: string | null;
			version?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_d9b9d1804e = {
	filetypes?: Array<
		| 'pe'
		| 'pdb'
		| 'portablepdb'
		| 'mach_debug'
		| 'mach_code'
		| 'elf_debug'
		| 'elf_code'
		| 'wasm_debug'
		| 'wasm_code'
		| 'breakpad'
		| 'sourcebundle'
		| 'uuidmap'
		| 'bcsymbolmap'
		| 'il2cpp'
		| 'proguard'
		| 'dartsymbolmap'
		| (string & {})
		| null
	> | null;
	path_patterns?: Array<string | null> | null;
	requires_checksum?: boolean | null;
} & Record<string, unknown>;
type Out_shared_da0045edf2 = {
	channel?: string | null;
	runtime_version?: string | null;
	update_id?: string | null;
} & Record<string, unknown>;
type Out_shared_db2ccc29ed = Array<
	| ({
			key?: string | null;
			description?: string | null;
	  } & Record<string, unknown>)
	| null
> | null;
type Out_shared_dcba5b3875 = {
	query?: string | null;
	key?: string | null;
	name?: string | null;
	value?: string | null;
	count?: number | null;
	lastSeen?: string | null;
	firstSeen?: string | null;
} & Record<string, unknown>;
type Out_shared_deb6cfcecd = Array<
	| ({
			filePath?: string | null;
			totalSavings?: number | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_df4c1a5c20 = Array<Out_shared_0ecacd0f4d | null>;
type Out_shared_e19c92006f = {
	name?: string | null;
	files?: Array<
		| ({
				filePath?: string | null;
				totalSavings?: number | null;
		  } & Record<string, unknown>)
		| null
	> | null;
	totalSavings?: number | null;
} & Record<string, unknown>;
type Out_shared_e43d9b25e2 =
	| ({
			totalSavings?: number | null;
			files?: Out_shared_deb6cfcecd | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_e65a978438 = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	platform?: string | null;
} & Record<string, unknown>;
type Out_shared_e7c36b9aae =
	| string
	| Array<
			| number
			| ('year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | (string & {}))
			| null
	  >;
type Out_shared_ee1e22223c = {
	status?: string | null;
	delaySeconds?: number | null;
	completeThrough?: number | null;
} & Record<string, unknown>;
type Out_shared_ef85edd8a3 = Array<
	| ({
			displayName?: string | null;
			url?: string | null;
	  } & Record<string, unknown>)
	| null
>;
type Out_shared_f01a436bba =
	| ({
			description?: string | null;
			package?: string | null;
			version?:
				| ({
						major?: number | null;
						minor?: number | null;
						patch?: number | null;
						pre?: string | null;
						buildCode?: string | null;
						components?: number | null;
						raw?: string | null;
				  } & Record<string, unknown>)
				| null;
			buildHash?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_f0261a7352 =
	| Out_shared_3c90cceb49
	| ({
			name?: string | null;
			email?: string | null;
	  } & Record<string, unknown>)
	| Record<string, unknown>;
type Out_shared_f5bbd715f1 =
	| ({
			id?: string | null;
			username?: string | null;
			email?: string | null;
			name?: string | null;
			ipAddress?: string | null;
			avatarUrl?: string | null;
	  } & Record<string, unknown>)
	| null;
type Out_shared_f835bf4df0 = {
	title?: string | null;
	value?: string | null;
	type?: string | null;
	synthetic?: boolean | null;
	filename?: string | null;
	function?: string | null;
	message?: string | null;
	uri?: string | null;
	directive?: string | null;
	origin?: string | null;
	name?: string | null;
	contact_email?: string | null;
	source?: string | null;
	in_app_frame_mix?: string | null;
	stripped_crash?: boolean | null;
	sdk?:
		| ({
				name?: string | null;
				name_normalized?: string | null;
		  } & Record<string, unknown>)
		| null;
	severity?: number | null;
	severity_reason?: string | null;
	initial_priority?: number | null;
} & Record<string, unknown>;
type Out_shared_f9f196c725 = {
	type?:
		| 'native'
		| 'symstore'
		| 'symstore_index2'
		| 'ssqp'
		| 'unified'
		| 'debuginfod'
		| 'slashsymbols'
		| 'nnsymstore'
		| (string & {})
		| null;
	casing?: 'lowercase' | 'uppercase' | 'default' | (string & {}) | null;
} & Record<string, unknown>;
type Out_shared_fe5beda48f = {
	type?: 'gcs' | (string & {}) | null;
	bucket?: string | null;
	client_email?: string | null;
	private_key?:
		| ({
				'hidden-secret'?: true | null;
		  } & Record<string, unknown>)
		| null;
	prefix?: string | null;
	id?: string | null;
	name?: string | null;
	layout?: Out_shared_f9f196c725 | null;
	filters?: Out_shared_d9b9d1804e | null;
	is_public?: boolean | null;
	has_index?: boolean | null;
	platforms?: Array<string | null> | null;
} & Record<string, unknown>;
type Out_shared_ffef97a11f = Array<Out_shared_1d463371bb | null>;
export type SentryOperationInputs = {
	'aiConversations.get': {
		organization_id_or_slug: string;
		conversation_id: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		cursor?: string;
		per_page?: number | string;
	};
	'aiConversations.list': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		query?: string;
		sort?:
			| '-conversation.age'
			| '-conversation.conversationId'
			| '-conversation.errors'
			| '-conversation.generationDuration'
			| '-conversation.inputTokens'
			| '-conversation.llmCalls'
			| '-conversation.outputTokens'
			| '-conversation.timeSpan'
			| '-conversation.toolCalls'
			| '-conversation.toolErrors'
			| '-conversation.totalCost'
			| '-conversation.totalTokens'
			| 'conversation.age'
			| 'conversation.conversationId'
			| 'conversation.errors'
			| 'conversation.generationDuration'
			| 'conversation.inputTokens'
			| 'conversation.llmCalls'
			| 'conversation.outputTokens'
			| 'conversation.timeSpan'
			| 'conversation.toolCalls'
			| 'conversation.toolErrors'
			| 'conversation.totalCost'
			| 'conversation.totalTokens';
		cursor?: string;
		per_page?: number | string;
	};
	'alertWorkflows.bulkDelete': {
		organization_id_or_slug: string;
		query?: string;
		id?: Array<number | string> | (number | string);
		project?: In_shared_40df67cc8a;
	};
	'alertWorkflows.bulkUpdate': {
		organization_id_or_slug: string;
		query?: string;
		id?: Array<number | string> | (number | string);
		project?: In_shared_40df67cc8a;
		enabled: boolean;
	};
	'alertWorkflows.create': {
		organization_id_or_slug: string;
		name: string;
		id?: string;
		enabled?: boolean;
		detectorIds?: Array<number>;
		config?: Record<string, unknown>;
		environment?: string | null;
		triggers?: In_shared_c2a579d791;
		actionFilters?: In_shared_2aa7d8a854;
		owner?: string | null;
	};
	'alertWorkflows.delete': {
		organization_id_or_slug: string;
		workflow_id: number | string;
	};
	'alertWorkflows.listAvailableActions': {
		organization_id_or_slug: string;
		type?:
			| Array<
					| 'discord'
					| 'email'
					| 'github'
					| 'github_enterprise'
					| 'jira'
					| 'jira_server'
					| 'msteams'
					| 'opsgenie'
					| 'pagerduty'
					| 'seer_workflow'
					| 'sentry_app'
					| 'slack'
					| 'slack_staging'
					| 'vsts'
					| 'webhook'
			  >
			| (
					| 'discord'
					| 'email'
					| 'github'
					| 'github_enterprise'
					| 'jira'
					| 'jira_server'
					| 'msteams'
					| 'opsgenie'
					| 'pagerduty'
					| 'seer_workflow'
					| 'sentry_app'
					| 'slack'
					| 'slack_staging'
					| 'vsts'
					| 'webhook'
			  );
	};
	'alertWorkflows.update': {
		organization_id_or_slug: string;
		workflow_id: number | string;
		name: string;
		id?: string;
		enabled?: boolean;
		detectorIds?: Array<number>;
		config?: Record<string, unknown>;
		environment?: string | null;
		triggers?: In_shared_c2a579d791;
		actionFilters?: In_shared_2aa7d8a854;
		owner?: string | null;
	};
	'apiIndex.get': Record<string, unknown>;
	'authTokens.create': {
		organization_id_or_slug: string;
		name?: string | null;
		scopes?: Array<string>;
	};
	'authTokens.delete': {
		organization_id_or_slug: string;
		token_id: number | string;
	};
	'authTokens.list': {
		organization_id_or_slug: string;
	};
	'chunkUpload.getOptions': {
		organization_id_or_slug: string;
	};
	'chunkUpload.upload': {
		organization_id_or_slug: string;
		file: Array<FileInput>;
	};
	'clientKeys.create': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		name?: string | null;
		rateLimit?: In_RateLimit;
		useCase?: 'user' | 'profiling' | 'tempest' | 'demo';
	};
	'clientKeys.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		key_id: string;
	};
	'clientKeys.get': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		key_id: string;
	};
	'clientKeys.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		cursor?: string;
		status?: string;
	};
	'clientKeys.listForOrganization': {
		organization_id_or_slug: string;
		cursor?: string;
		team?: string;
		status?: 'active' | 'inactive';
	};
	'clientKeys.lookupDsn': {
		organization_id_or_slug: string;
		dsn: string;
	};
	'clientKeys.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		key_id: string;
		name?: string;
		isActive?: boolean;
		rateLimit?: In_RateLimit;
		browserSdkVersion?: 'latest' | '7.x';
		dynamicSdkLoaderOptions?: In_DynamicSdkLoaderOption;
	};
	'codeMappings.bulkUpsert': {
		organization_id_or_slug: string;
		project: number | string;
		repository: string;
		mappings: Array<In_MappingItem>;
		provider?: string | null;
		default_branch?: string;
	};
	'codeMappings.create': {
		organization_id_or_slug: string;
		repository_id: number;
		project_id: number;
		stack_root: string;
		source_root: string;
		integration_id: number;
		default_branch?: string;
	};
	'codeMappings.delete': {
		organization_id_or_slug: string;
		config_id: number | string;
	};
	'codeMappings.getStacktraceLink': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		file: string;
		platform?: string;
		absPath?: string;
		commitId?: string;
		sdkName?: string;
		module?: string;
		package?: string;
		lineNo?: string;
		groupId?: string;
	};
	'codeMappings.list': {
		organization_id_or_slug: string;
		integrationId?: string;
		project?: Array<string> | string;
		cursor?: string;
		per_page?: number | string;
	};
	'codeMappings.listStackPrefixes': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'codeMappings.update': {
		organization_id_or_slug: string;
		config_id: number | string;
		repository_id: number;
		project_id: number;
		stack_root: string;
		source_root: string;
		default_branch?: string;
	};
	'codeowners.create': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		raw: string;
		codeMappingId: string;
	};
	'codeowners.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		codeowners_id: string;
	};
	'codeowners.get': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		codeowners_id: string;
	};
	'codeowners.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		expand?:
			| Array<'codeMapping' | 'ownershipSyntax'>
			| ('codeMapping' | 'ownershipSyntax');
	};
	'codeowners.listAssociations': {
		organization_id_or_slug: string;
		project?: Array<string> | string;
		provider?: string;
	};
	'codeowners.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		codeowners_id: string;
		raw?: string;
		codeMappingId?: string;
	};
	'customInboundFilters.create': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		dataType: In_shared_6aeab0e587;
		conditions: In_shared_88c5ae7821;
		name?: string | null;
		active?: boolean;
	};
	'customInboundFilters.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		filter_id: string;
	};
	'customInboundFilters.get': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		filter_id: string;
	};
	'customInboundFilters.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'customInboundFilters.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		filter_id: string;
		dataType: In_shared_6aeab0e587;
		conditions: In_shared_88c5ae7821;
		name?: string | null;
		active?: boolean;
	};
	'dashboards.create': {
		organization_id_or_slug: string;
		title: string;
		id?: string;
		widgets?: Array<In_DashboardCreateWidget>;
		projects?: Array<number>;
		environment?: Array<string> | null;
		period?: string | null;
		start?: string | null;
		end?: string | null;
		filters?: Record<string, unknown>;
		utc?: boolean;
		permissions?: In_DashboardPermissions | null;
		query_priority?: ('normal' | 'faster' | null) | null;
		is_favorited?: boolean;
	};
	'dashboards.delete': {
		organization_id_or_slug: string;
		dashboard_id: number | string;
	};
	'dashboards.get': {
		organization_id_or_slug: string;
		dashboard_id: number | string;
	};
	'dashboards.list': {
		organization_id_or_slug: string;
		filter?:
			| Array<
					| 'excludeFavorites'
					| 'excludePrebuilt'
					| 'onlyFavorites'
					| 'onlyPrebuilt'
					| 'owned'
					| 'shared'
					| 'showHidden'
			  >
			| (
					| 'excludeFavorites'
					| 'excludePrebuilt'
					| 'onlyFavorites'
					| 'onlyPrebuilt'
					| 'owned'
					| 'shared'
					| 'showHidden'
			  );
		query?: string;
		sort?: string;
		pin?: 'favorites';
		per_page?: number | string;
		cursor?: string;
	};
	'dashboards.listRevisions': {
		organization_id_or_slug: string;
		dashboard_id: number | string;
		per_page?: number | string;
		cursor?: string;
	};
	'dashboards.restoreRevision': {
		organization_id_or_slug: string;
		dashboard_id: number | string;
		revision_id: number | string;
	};
	'dashboards.update': {
		organization_id_or_slug: string;
		dashboard_id: number | string;
		id?: string;
		title?: string;
		widgets?: Array<In_DashboardWidget>;
		projects?: Array<number>;
		environment?: Array<string> | null;
		period?: string | null;
		start?: string | null;
		end?: string | null;
		filters?: Record<string, unknown>;
		utc?: boolean;
		permissions?: In_DashboardPermissions | null;
		query_priority?: ('normal' | 'faster' | null) | null;
	};
	'dataForwarders.create': {
		organization_id_or_slug: string;
		organization_id: number;
		provider: 'segment' | 'sqs' | 'splunk';
		is_enabled?: boolean;
		enroll_new_projects?: boolean;
		config?: In_shared_17b0c9949e;
		project_ids?: Array<number>;
	};
	'dataForwarders.delete': {
		organization_id_or_slug: string;
		data_forwarder_id: number | string;
	};
	'dataForwarders.list': {
		organization_id_or_slug: string;
	};
	'dataForwarders.update': {
		organization_id_or_slug: string;
		data_forwarder_id: number | string;
		organization_id: number;
		provider: 'segment' | 'sqs' | 'splunk';
		is_enabled?: boolean;
		enroll_new_projects?: boolean;
		config?: In_shared_17b0c9949e;
		project_ids?: Array<number>;
	};
	'debugFiles.assemble': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'debugFiles.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		query?: string;
		debug_id?: string;
		code_id?: string;
		file_formats?: Array<string> | string;
		cursor?: string;
	};
	'deploys.create': {
		organization_id_or_slug: string;
		version: string;
		environment: string;
		name?: string | null;
		url?: string | null;
		dateStarted?: string | null;
		dateFinished?: string | null;
		projects?: Array<string>;
	};
	'detectors.bulkDelete': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		query?: string;
		sortBy?: string;
		id?: Array<number | string> | (number | string);
	};
	'detectors.bulkUpdate': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		query?: string;
		id?: Array<number | string> | (number | string);
		enabled: boolean;
	};
	'detectors.create': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		name: string;
		type:
			| string
			| 'metric_issue'
			| 'monitor_check_in_failure'
			| 'preprod_size_analysis'
			| 'uptime_domain_failure';
		workflowIds?: Array<number>;
		dataSources?: In_shared_d90085094b;
		config?:
			| In_shared_b50ecc6b35
			| In_shared_fa3adab816
			| Record<string, unknown>
			| In_shared_027268a2c3
			| In_shared_c37790dab7;
		conditionGroup?: In_shared_f18ac7809e | In_shared_6e1611b6f7;
		owner?: string | null;
		description?: string | null;
		enabled?: boolean;
	};
	'detectors.delete': {
		organization_id_or_slug: string;
		detector_id: number | string;
	};
	'detectors.get': {
		organization_id_or_slug: string;
		detector_id: number | string;
	};
	'detectors.list': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		query?: string;
		sortBy?: string;
		id?: Array<number | string> | (number | string);
		type?: Array<string> | string;
		enabled?: boolean;
		per_page?: number | string;
		cursor?: string;
	};
	'detectors.update': {
		organization_id_or_slug: string;
		detector_id: number | string;
		name?: string;
		type?:
			| string
			| 'error'
			| 'metric_issue'
			| 'monitor_check_in_failure'
			| 'preprod_size_analysis'
			| 'uptime_domain_failure';
		workflowIds?: Array<number>;
		dataSources?: In_shared_d90085094b;
		config?:
			| In_shared_b50ecc6b35
			| Record<string, unknown>
			| In_shared_fa3adab816
			| Record<string, unknown>
			| In_shared_027268a2c3
			| In_shared_c37790dab7;
		conditionGroup?:
			| In_shared_f18ac7809e
			| (Record<string, unknown> | null)
			| In_shared_6e1611b6f7;
		owner?: string | null;
		description?: string | null;
		enabled?: boolean;
		fingerprintingRules?: string | null;
		resolveAge?: number | null;
	};
	'discoverQueries.create': {
		organization_id_or_slug: string;
		name: string;
		projects?: Array<number>;
		queryDataset?: 'discover' | 'error-events' | 'transaction-like';
		start?: string | null;
		end?: string | null;
		range?: string | null;
		fields?: In_shared_87877a00f4;
		orderby?: string | null;
		rollup?: number | null;
		aggregations?: Array<Array<unknown>> | null;
		groupby?: Array<string> | null;
		conditions?: Array<Array<unknown>> | null;
		limit?: number | null;
		version?: number | null;
		environment?: Array<string> | null;
		query?: string | null;
		widths?: Array<string> | null;
		yAxis?: Array<string> | null;
		display?: string | null;
		topEvents?: number | null;
		interval?: string | null;
	};
	'discoverQueries.delete': {
		organization_id_or_slug: string;
		query_id: number | string;
	};
	'discoverQueries.get': {
		organization_id_or_slug: string;
		query_id: number | string;
	};
	'discoverQueries.list': {
		organization_id_or_slug: string;
		per_page?: number | string;
		cursor?: string;
		query?: string;
		sortBy?: string;
	};
	'discoverQueries.update': {
		organization_id_or_slug: string;
		query_id: number | string;
		name: string;
		projects?: Array<number>;
		queryDataset?: 'discover' | 'error-events' | 'transaction-like';
		start?: string | null;
		end?: string | null;
		range?: string | null;
		fields?: In_shared_87877a00f4;
		orderby?: string | null;
		rollup?: number | null;
		aggregations?: Array<Array<unknown>> | null;
		groupby?: Array<string> | null;
		conditions?: Array<Array<unknown>> | null;
		limit?: number | null;
		version?: number | null;
		environment?: Array<string> | null;
		query?: string | null;
		widths?: Array<string> | null;
		yAxis?: Array<string> | null;
		display?: string | null;
		topEvents?: number | null;
		interval?: string | null;
	};
	'environments.bulkUpdate': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		environmentNames: Array<string>;
		isHidden: boolean;
	};
	'environments.get': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		environment: string;
	};
	'environments.list': {
		organization_id_or_slug: string;
		visibility?: 'all' | 'hidden' | 'visible';
	};
	'environments.listForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		visibility?: 'all' | 'hidden' | 'visible';
	};
	'environments.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		environment: string;
		isHidden: boolean;
	};
	'events.getAttachment': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		event_id: string;
		attachment_id: string;
		download?: string;
	};
	'events.getSourceMapDebug': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		event_id: string;
	};
	'events.listAttachments': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		event_id: string;
		query?: string;
		cursor?: string;
	};
	'events.query': {
		organization_id_or_slug: string;
		field: Array<string> | string;
		dataset: In_shared_002dbc6099;
		end?: string;
		environment?: Array<string> | string;
		referrer?: string;
		project?: In_shared_40df67cc8a;
		start?: string;
		statsPeriod?: string;
		per_page?: number | string;
		query?: In_shared_901b327098;
		sort?: string;
		allowAggregateConditions?: boolean;
		cursor?: string;
	};
	'events.queryTimeseries': {
		organization_id_or_slug: string;
		dataset: In_shared_002dbc6099;
		end?: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		start?: string;
		statsPeriod?: string;
		topEvents?: number | string;
		comparisonDelta?: number | string;
		interval?: In_shared_dc57ce2a79;
		sort?: string;
		groupBy?: Array<string> | string;
		yAxis?: Array<string> | string;
		transformations_0?: Array<string> | string;
		query?: In_shared_901b327098;
		disableAggregateExtrapolation?: '0' | '1';
		preventMetricAggregates?: '0' | '1';
		excludeOther?: '0' | '1';
	};
	'events.resolveId': {
		organization_id_or_slug: string;
		event_id: string;
	};
	'explore.starServiceSpan': {
		organization_id_or_slug: string;
		service_span: string;
		project_id: number;
	};
	'explore.unstarServiceSpan': {
		organization_id_or_slug: string;
		service_span: string;
		project_id: number | string;
	};
	'externalTeams.create': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		team_id: number;
		external_name: string;
		provider: In_shared_2595f2cfea;
		integration_id: number;
		external_id?: string | null;
	};
	'externalTeams.delete': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		external_team_id: number | string;
	};
	'externalTeams.update': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		external_team_id: number | string;
		team_id: number;
		external_name: string;
		provider: In_shared_2595f2cfea;
		integration_id: number;
		external_id?: string | null;
	};
	'externalUsers.create': {
		organization_id_or_slug: string;
		user_id: number;
		external_name: string;
		provider: In_shared_2595f2cfea;
		integration_id: number;
		external_id?: string | null;
	};
	'externalUsers.delete': {
		organization_id_or_slug: string;
		external_user_id: number | string;
	};
	'externalUsers.update': {
		organization_id_or_slug: string;
		external_user_id: number | string;
		user_id: number;
		external_name: string;
		provider: In_shared_2595f2cfea;
		integration_id: number;
		external_id?: string | null;
	};
	'flags.getLog': {
		organization_id_or_slug: string;
		flag_log_id: number | string;
	};
	'flags.listLogs': {
		organization_id_or_slug: string;
		start?: string;
		end?: string;
		statsPeriod?: string;
		statsPeriodStart?: string;
		statsPeriodEnd?: string;
		flag?: Array<string> | string;
		provider?:
			| Array<
					| 'flagpole'
					| 'generic'
					| 'launchdarkly'
					| 'statsig'
					| 'unknown'
					| 'unleash'
			  >
			| (
					| 'flagpole'
					| 'generic'
					| 'launchdarkly'
					| 'statsig'
					| 'unknown'
					| 'unleash'
			  );
		sort?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'inboundFilters.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'inboundFilters.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		filter_id: string;
		active?: boolean;
		subfilters?: Array<
			| 'ie'
			| 'edge'
			| 'safari'
			| 'firefox'
			| 'chrome'
			| 'opera'
			| 'android'
			| 'opera_mini'
			| 'ie_pre_9'
			| 'ie9'
			| 'ie10'
			| 'ie11'
			| 'opera_pre_15'
			| 'android_pre_4'
			| 'safari_pre_6'
			| 'opera_mini_pre_8'
			| 'edge_pre_79'
		>;
	};
	'integrations.delete': {
		organization_id_or_slug: string;
		integration_id: string;
	};
	'integrations.get': {
		organization_id_or_slug: string;
		integration_id: string;
	};
	'integrations.list': {
		organization_id_or_slug: string;
		providerKey?: string;
		features?: Array<string> | string;
		includeConfig?: boolean;
		cursor?: string;
	};
	'integrations.listChannels': {
		organization_id_or_slug: string;
		integration_id: string;
	};
	'integrations.listProviders': {
		organization_id_or_slug: string;
		providerKey?: string;
	};
	'integrations.listRepositories': {
		organization_id_or_slug: string;
		integration_id: string;
		search?: string;
		installableOnly?: boolean;
		accessibleOnly?: boolean;
	};
	'integrations.validateChannel': {
		organization_id_or_slug: string;
		integration_id: string;
		channel: string;
	};
	'issueViews.create': {
		organization_id_or_slug: string;
		name: string;
		query: string;
		projects: Array<number>;
		environments: Array<string>;
		timeFilters: In_GroupSearchViewTimeFilters;
		querySort?:
			| 'date'
			| 'new'
			| 'trends'
			| 'freq'
			| 'user'
			| 'inbox'
			| 'recommended';
		starred?: boolean;
	};
	'issueViews.list': {
		organization_id_or_slug: string;
		createdBy?: 'me' | 'others';
		sort?:
			| Array<
					| 'popularity'
					| '-popularity'
					| 'visited'
					| '-visited'
					| 'name'
					| '-name'
					| 'created'
					| '-created'
			  >
			| (
					| 'popularity'
					| '-popularity'
					| 'visited'
					| '-visited'
					| 'name'
					| '-name'
					| 'created'
					| '-created'
			  );
		query?: string;
		cursor?: string;
	};
	'issues.bulkDelete': {
		organization_id_or_slug: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		id?: Array<number | string> | (number | string);
		statsPeriod?: string;
		start?: string;
		end?: string;
		query?: string;
		sort?: In_shared_7ed221c2b3;
	};
	'issues.bulkDeleteForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		id?: number | string;
		query?: string;
	};
	'issues.bulkUpdate': {
		organization_id_or_slug: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		id?: Array<number | string> | (number | string);
		statsPeriod?: string;
		start?: string;
		end?: string;
		query?: string;
		sort?: In_shared_7ed221c2b3;
		inbox?: boolean;
		status?:
			| 'resolved'
			| 'unresolved'
			| 'ignored'
			| 'resolvedInNextRelease'
			| 'muted';
		statusDetails?: In_StatusDetailsValidator;
		substatus?:
			| (
					| 'archived_until_escalating'
					| 'archived_until_condition_met'
					| 'archived_forever'
					| 'escalating'
					| 'ongoing'
					| 'regressed'
					| 'new'
					| null
			  )
			| null;
		hasSeen?: boolean;
		isBookmarked?: boolean;
		isPublic?: boolean;
		isSubscribed?: boolean;
		merge?: boolean;
		discard?: boolean;
		assignedTo?: string;
		priority?: 'low' | 'medium' | 'high';
		ignoreDuration?: number;
		ignoreCount?: number;
		ignoreWindow?: number;
		ignoreUserCount?: number;
		ignoreUserWindow?: number;
		snoozeDuration?: number | null;
	};
	'issues.bulkUpdateForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		id?: number | string;
		query?: string;
		status?: string;
		statusDetails?: {
			inRelease?: string;
			inNextRelease?: boolean;
			inCommit?: string;
			ignoreDuration?: number;
			ignoreCount?: number;
			ignoreWindow?: number;
			ignoreUserCount?: number;
			ignoreUserWindow?: number;
		};
		ignoreDuration?: number;
		isPublic?: boolean;
		merge?: boolean;
		assignedTo?: string;
		hasSeen?: boolean;
		isBookmarked?: boolean;
	};
	'issues.createExternalIssue': {
		organization_id_or_slug: string;
		issue_id: string;
		integration_id: string;
		title: string;
		description?: string;
	};
	'issues.deleteExternalIssue': {
		organization_id_or_slug: string;
		issue_id: string;
		external_issue_id: string;
	};
	'issues.getAutofix': {
		organization_id_or_slug: string;
		issue_id: string;
		llmFormat?: 'json' | 'markdown' | 'xml';
	};
	'issues.getEvent': {
		organization_id_or_slug: string;
		issue_id: string;
		event_id: string;
		environment?: Array<string> | string;
		start?: string;
		end?: string;
		statsPeriod?: string;
		statsPeriodStart?: string;
		statsPeriodEnd?: string;
		collapse?: Array<'adjacentEvents'> | 'adjacentEvents';
		llmFormat?: 'json' | 'markdown' | 'xml';
	};
	'issues.getIntegrationConfig': {
		organization_id_or_slug: string;
		issue_id: string;
		integration_id: string;
		action: 'create' | 'link';
	};
	'issues.getShared': {
		organization_id_or_slug: string;
		share_id: string;
	};
	'issues.getTag': {
		issue_id: string;
		organization_id_or_slug: string;
		key: string;
		environment?: Array<string> | string;
	};
	'issues.linkExternalIssue': {
		organization_id_or_slug: string;
		issue_id: string;
		integration_id: string;
		externalIssue: string;
		repo?: string;
		comment?: string;
	};
	'issues.listEvents': {
		organization_id_or_slug: string;
		issue_id: string;
		start?: string;
		end?: string;
		statsPeriod?: string;
		statsPeriodStart?: string;
		statsPeriodEnd?: string;
		environment?: Array<string> | string;
		full?: boolean;
		sample?: boolean;
		query?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'issues.listExternalIssues': {
		organization_id_or_slug: string;
		issue_id: string;
		cursor?: string;
	};
	'issues.listForOrganization': {
		organization_id_or_slug: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		statsPeriod?: string;
		statsPeriodStart?: string;
		statsPeriodEnd?: string;
		start?: string;
		end?: string;
		groupStatsPeriod?: '' | '14d' | '24h' | 'auto';
		shortIdLookup?: '0' | '1';
		query?: string;
		sort?: In_shared_7ed221c2b3;
		limit?: number | string;
		expand?:
			| Array<
					| 'inbox'
					| 'integrationIssues'
					| 'latestEventHasAttachments'
					| 'owners'
					| 'sentryAppIssues'
					| 'sessions'
			  >
			| (
					| 'inbox'
					| 'integrationIssues'
					| 'latestEventHasAttachments'
					| 'owners'
					| 'sentryAppIssues'
					| 'sessions'
			  );
		collapse?:
			| Array<'base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled'>
			| ('base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled');
		cursor?: string;
	};
	'issues.listHashes': {
		organization_id_or_slug: string;
		issue_id: string;
		full?: boolean;
		cursor?: string;
	};
	'issues.listIntegrations': {
		organization_id_or_slug: string;
		issue_id: string;
		cursor?: string;
		per_page?: number | string;
	};
	'issues.listTagValues': {
		issue_id: string;
		organization_id_or_slug: string;
		key: string;
		sort?: 'age' | 'count' | 'date' | 'id';
		environment?: Array<string> | string;
	};
	'issues.resolveShortId': {
		organization_id_or_slug: string;
		issue_id: string;
		collapse?:
			| Array<'base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled'>
			| ('base' | 'filtered' | 'lifetime' | 'stats' | 'unhandled');
	};
	'issues.startAutofix': {
		organization_id_or_slug: string;
		issue_id: string;
		step?:
			| 'root_cause'
			| 'solution'
			| 'code_changes'
			| 'pr_iteration'
			| 'open_pr'
			| 'coding_agent_handoff';
		stopping_point?: 'root_cause' | 'solution' | 'code_changes' | 'open_pr';
		run_id?: number;
		sentry_run_id?: string;
		integration_id?: number;
		provider?: string;
		user_context?: string;
		repo_name?: string;
		insert_index?: number;
		referrer?: string;
	};
	'issues.unlinkExternalIssue': {
		organization_id_or_slug: string;
		issue_id: string;
		integration_id: string;
		externalIssue: number | string;
	};
	'members.add': {
		organization_id_or_slug: string;
		email: string;
		role?: 'member' | 'admin' | 'manager' | 'owner';
		orgRole?: 'billing' | 'member' | 'manager' | 'owner' | 'admin';
		teams?: Array<unknown>;
		teamRoles?: Array<Record<string, unknown>> | null;
		sendInvite?: boolean;
		reinvite?: boolean;
		regenerate?: boolean;
	};
	'members.addToTeam': {
		organization_id_or_slug: string;
		member_id: string;
		team_id_or_slug: string;
	};
	'members.delete': {
		organization_id_or_slug: string;
		member_id: string;
	};
	'members.get': {
		organization_id_or_slug: string;
		member_id: string;
	};
	'members.list': {
		organization_id_or_slug: string;
		query?: string;
		cursor?: string;
	};
	'members.removeFromTeam': {
		organization_id_or_slug: string;
		member_id: string;
		team_id_or_slug: string;
	};
	'members.update': {
		organization_id_or_slug: string;
		member_id: string;
		orgRole?: 'billing' | 'member' | 'manager' | 'owner' | 'admin';
		teamRoles?: Array<Record<string, unknown>> | null;
	};
	'members.updateTeamRole': {
		organization_id_or_slug: string;
		member_id: string;
		team_id_or_slug: string;
		teamRole?: 'contributor' | 'admin';
	};
	'monitors.create': {
		organization_id_or_slug: string;
		project: string;
		name: string;
		config: In_ConfigValidator;
		slug?: string;
		status?: 'active' | 'disabled';
		owner?: string | null;
		is_muted?: boolean;
	};
	'monitors.delete': {
		organization_id_or_slug: string;
		monitor_id_or_slug: string;
		environment?: Array<string> | string;
	};
	'monitors.deleteForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		monitor_id_or_slug: string;
		environment?: Array<string> | string;
	};
	'monitors.get': {
		organization_id_or_slug: string;
		monitor_id_or_slug: string;
		environment?: Array<string> | string;
	};
	'monitors.getForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		monitor_id_or_slug: string;
	};
	'monitors.list': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		owner?: string;
		cursor?: string;
	};
	'monitors.listCheckins': {
		organization_id_or_slug: string;
		monitor_id_or_slug: string;
		cursor?: string;
	};
	'monitors.listCheckinsForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		monitor_id_or_slug: string;
	};
	'monitors.update': {
		organization_id_or_slug: string;
		monitor_id_or_slug: string;
		project: string;
		name: string;
		config: In_ConfigValidator;
		slug?: string;
		status?: 'active' | 'disabled';
		owner?: string | null;
		is_muted?: boolean;
	};
	'monitors.updateForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		monitor_id_or_slug: string;
		project: string;
		name: string;
		config: In_ConfigValidator;
		slug?: string;
		status?: 'active' | 'disabled';
		owner?: string | null;
		is_muted?: boolean;
	};
	'notebooks.create': {
		organization_id_or_slug: string;
		title: string;
		projectIds?: Array<number>;
		filters?: Record<string, unknown>;
		source?: {
			type: string;
		} & Record<string, unknown>;
	};
	'notebooks.createBlock': {
		organization_id_or_slug: string;
		notebook_id: string;
		kind: 'text' | 'query';
		notebookVersion?: number;
		key?: string;
		revision?: number;
		position?: number;
		title?: string;
		content?: string;
		generationPrompt?: string;
		config?: Record<string, unknown>;
		display?: Record<string, unknown>;
	};
	'notebooks.deleteBlock': {
		organization_id_or_slug: string;
		notebook_id: string;
		block_id: string;
		notebookVersion: number;
		version: number;
	};
	'notebooks.get': {
		organization_id_or_slug: string;
		notebook_id: string;
	};
	'notebooks.reorderBlocks': {
		organization_id_or_slug: string;
		notebook_id: string;
		notebookVersion: number;
		blockIds: Array<number>;
	};
	'notebooks.updateBlock': {
		organization_id_or_slug: string;
		notebook_id: string;
		block_id: string;
		notebookVersion: number;
		version: number;
		title?: string;
		content?: string;
		generationPrompt?: string;
		config?: Record<string, unknown>;
		display?: Record<string, unknown>;
	};
	'notificationActions.create': {
		organization_id_or_slug: string;
		trigger_type: string;
		service_type: string;
		integration_id?: In_shared_402247f6c0;
		target_identifier?: string;
		target_display?: string;
		projects?: Array<string>;
		sentry_app_id?: number;
		target_type?: string;
	};
	'notificationActions.delete': {
		organization_id_or_slug: string;
		action_id: number | string;
	};
	'notificationActions.get': {
		organization_id_or_slug: string;
		action_id: number | string;
	};
	'notificationActions.list': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		project_id_or_slug?: In_shared_8b68f085b0;
		triggerType?: string;
	};
	'notificationActions.update': {
		organization_id_or_slug: string;
		action_id: number | string;
		trigger_type: string;
		service_type: string;
		integration_id?: In_shared_402247f6c0;
		target_identifier?: string;
		target_display?: string;
		projects?: Array<string>;
		sentry_app_id?: number;
		target_type?: string;
	};
	'ownership.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		raw?: string;
		fallthrough?: boolean;
		autoAssignment?: string;
		codeownersAutoSync?: boolean;
	};
	'preprod.assembleArtifact': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		checksum: string;
		chunks: Array<string>;
		build_configuration?: string;
		release_notes?: string;
		install_groups?: Array<string>;
		head_sha?: string;
		base_sha?: string;
		provider?: string;
		head_repo_name?: string;
		base_repo_name?: string;
		head_ref?: string;
		base_ref?: string;
		pr_number?: number;
	};
	'preprod.deleteSnapshot': {
		organization_id_or_slug: string;
		snapshot_id: string;
	};
	'preprod.getInstallDetails': {
		organization_id_or_slug: string;
		artifact_id: string;
	};
	'preprod.getLatestBaseSnapshot': {
		organization_id_or_slug: string;
		app_id: string;
		branch?: string;
		project?: number | string;
		compact_metadata?: string;
	};
	'preprod.getLatestInstallableBuild': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		appId: string;
		platform: 'apple' | 'android';
		buildVersion?: string;
		buildNumber?: number | string;
		mainBinaryIdentifier?: string;
		buildConfiguration?: string;
		codesigningType?: string;
		installGroups?: Array<string> | string;
	};
	'preprod.getSizeAnalysis': {
		organization_id_or_slug: string;
		artifact_id: string;
		baseArtifactId?: string;
	};
	'preprod.getSizeAnalysisStatusCheckRules': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'preprod.getSnapshot': {
		organization_id_or_slug: string;
		snapshot_id: string;
		compact_metadata?: string;
	};
	'preprod.getSnapshotArchiveStatus': {
		organization_id_or_slug: string;
		snapshot_id: string;
	};
	'preprod.getSnapshotImage': {
		organization_id_or_slug: string;
		snapshot_id: string;
		image_identifier: string;
	};
	'preprod.getSnapshotStatusCheckRules': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'preprod.skipSizeAnalysisStatusCheck': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		sha: string;
		repository: string;
		provider: 'github' | 'github_enterprise';
	};
	'preprod.skipSnapshotStatusCheck': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		sha: string;
		repository: string;
		provider: 'github' | 'github_enterprise';
	};
	'preprod.startSnapshotArchive': {
		organization_id_or_slug: string;
		snapshot_id: string;
	};
	'preprod.uploadSnapshot': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		app_id: string;
		images: Record<
			string,
			{
				content_hash: string;
				display_name?: string | null;
				group?: string | null;
				width: number;
				height: number;
				diff_threshold?: number | null;
				description?: string | null;
				tags?: (Record<string, string> | Array<string>) | null;
				canvas_theme?: ('light' | 'dark' | null) | null;
			} & Record<string, unknown>
		>;
		diff_threshold?: number;
		selective?: boolean;
		all_image_file_names?: Array<string>;
		head_sha?: string;
		base_sha?: string;
		provider?: string;
		head_repo_name?: string;
		base_repo_name?: string;
		head_ref?: string;
		base_ref?: string;
		pr_number?: number;
	};
	'profiling.getFlamegraph': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		fingerprint?: number | string;
		dataSource?: 'transactions' | 'profiles' | 'functions' | 'spans';
		query?: string;
		expand?: Array<'metrics'> | 'metrics';
	};
	'profiling.getProfile': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		profile_id: string;
	};
	'profiling.listChunks': {
		organization_id_or_slug: string;
		project: string;
		profiler_id: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
	};
	'projects.addTeam': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		team_id_or_slug: string;
	};
	'projects.createInOrganization': {
		organization_id_or_slug: string;
		name: string;
		slug?: string | null;
		platform?: string | null;
		default_rules?: boolean;
	};
	'projects.listMembers': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'projects.listTeams': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		cursor?: string;
	};
	'projects.listUsers': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		query?: string;
		cursor?: string;
	};
	'projects.removeTeam': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		team_id_or_slug: string;
	};
	'releases.assembleArtifactBundle': {
		organization_id_or_slug: string;
		projects: Array<string>;
		checksum: string;
		chunks: Array<string>;
		version?: string;
		dist?: string;
	};
	'releases.deleteFile': {
		organization_id_or_slug: string;
		version: string;
		file_id: string;
	};
	'releases.deleteFileForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		file_id: string;
	};
	'releases.getFile': {
		organization_id_or_slug: string;
		version: string;
		file_id: string;
		download?: string;
	};
	'releases.getFileForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		file_id: string;
		download?: string;
	};
	'releases.getPreviousWithCommits': {
		organization_id_or_slug: string;
		version: string;
		project?: In_shared_40df67cc8a;
	};
	'releases.getSetupCompletion': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'releases.listCommitFiles': {
		organization_id_or_slug: string;
		version: string;
	};
	'releases.listCommits': {
		organization_id_or_slug: string;
		version: string;
		cursor?: string;
	};
	'releases.listCommitsForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		cursor?: string;
	};
	'releases.listFiles': {
		organization_id_or_slug: string;
		version: string;
		query?: Array<string> | string;
		checksum?: Array<string> | string;
		cursor?: string;
	};
	'releases.listFilesForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		query?: Array<string> | string;
		checksum?: Array<string> | string;
		cursor?: string;
	};
	'releases.listForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		environment?: Array<string> | string;
		query?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'releases.listThresholdStatuses': {
		organization_id_or_slug: string;
		start: string;
		end: string;
		environment?: Array<string> | string;
		projectSlug?: Array<string> | string;
		release?: Array<string> | string;
		project?: Array<number | string> | (number | string);
	};
	'releases.updateFile': {
		organization_id_or_slug: string;
		version: string;
		file_id: string;
		name: string;
	};
	'releases.updateFileForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		file_id: string;
		name: string;
	};
	'releases.uploadFile': {
		organization_id_or_slug: string;
		version: string;
		file: FileInput;
		name?: string;
		dist?: string;
		header?: Array<string>;
	};
	'releases.uploadFileForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		version: string;
		file: FileInput;
		name?: string;
		dist?: string;
		header?: Array<string>;
	};
	'replays.count': {
		organization_id_or_slug: string;
		query: string;
		data_source: 'errors' | 'search_issues' | 'spans';
		environment?: Array<string> | string;
		start?: string;
		end?: string;
		statsPeriod?: string;
		project?: In_shared_40df67cc8a;
		project_id_or_slug?: In_shared_8b68f085b0;
		returnIds?: boolean;
	};
	'replays.createDeletionJob': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		data: In_ReplayDeletionJobCreateData;
	};
	'replays.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		replay_id: string;
	};
	'replays.get': {
		organization_id_or_slug: string;
		replay_id: string;
		statsPeriod?: In_shared_ae9e3d64a9;
		start?: string;
		end?: string;
		field?: In_shared_8f6487c510;
		project?: Array<number | string> | (number | string);
		projectSlug?: Array<string> | string;
		environment?: Array<string> | string;
		sort?: string;
		sortBy?: string;
		orderBy?: string;
		query?: string;
		queryReferrer?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'replays.getDeletionJob': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		job_id: number | string;
	};
	'replays.getRecordingSegment': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		replay_id: string;
		segment_id: number | string;
	};
	'replays.list': {
		organization_id_or_slug: string;
		statsPeriod?: In_shared_ae9e3d64a9;
		start?: string;
		end?: string;
		field?: In_shared_8f6487c510;
		project?: Array<number | string> | (number | string);
		projectSlug?: Array<string> | string;
		environment?: Array<string> | string;
		sort?: string;
		sortBy?: string;
		orderBy?: string;
		query?: string;
		queryReferrer?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'replays.listClicks': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		replay_id: string;
		cursor?: string;
		environment?: Array<string> | string;
		per_page?: number | string;
		query?: string;
	};
	'replays.listDeletionJobs': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
	};
	'replays.listRecordingSegments': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		replay_id: string;
		cursor?: string;
		per_page?: number | string;
	};
	'replays.listSelectors': {
		organization_id_or_slug: string;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		project?: Array<number | string> | (number | string);
		projectSlug?: Array<string> | string;
		sort?: string;
		sortBy?: string;
		orderBy?: string;
		cursor?: string;
		per_page?: number | string;
		query?: string;
	};
	'replays.listViewedBy': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		replay_id: string;
	};
	'repositories.linkToProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		repositoryId: number;
	};
	'repositories.list': {
		organization_id_or_slug: string;
		query?: string;
		status?: 'active' | 'deleted';
		integration_id?: string;
		expand?: Array<string> | string;
		cursor?: string;
		per_page?: number | string;
	};
	'repositories.listCommits': {
		organization_id_or_slug: string;
		repo_id: string;
		cursor?: string;
	};
	'repositories.listForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		includeMappingCount?: string;
	};
	'repositories.updateSettings': {
		organization_id_or_slug: string;
		repositoryIds: Array<number>;
		enabledCodeReview?: boolean;
		codeReviewTriggers?: Array<'on_new_commit' | 'on_ready_for_review'>;
	};
	'scim.deleteGroup': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
	};
	'scim.deleteUser': {
		organization_id_or_slug: string;
		member_id: string;
	};
	'scim.getGroup': {
		team_id_or_slug: string;
		organization_id_or_slug: string;
	};
	'scim.getResourceType': {
		organization_id_or_slug: string;
		resource_type_name: string;
	};
	'scim.getSchema': {
		organization_id_or_slug: string;
		schema_uri: string;
	};
	'scim.getServiceProviderConfig': {
		organization_id_or_slug: string;
	};
	'scim.getUser': {
		organization_id_or_slug: string;
		member_id: string;
	};
	'scim.listGroups': {
		organization_id_or_slug: string;
		startIndex?: number | string;
		count?: number | string;
		filter?: string;
		excludedAttributes?: Array<string> | string;
	};
	'scim.listResourceTypes': {
		organization_id_or_slug: string;
	};
	'scim.listUsers': {
		organization_id_or_slug: string;
		startIndex?: number | string;
		count?: number | string;
		filter?: string;
		excludedAttributes?: Array<string> | string;
	};
	'scim.provisionGroup': {
		organization_id_or_slug: string;
		displayName: string;
	};
	'scim.provisionUser': {
		organization_id_or_slug: string;
		userName: string;
		sentryOrgRole?: 'billing' | 'member' | 'manager' | 'admin';
	};
	'scim.updateGroup': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		schemas: Array<string>;
		Operations: Array<In_SCIMTeamPatchOperation>;
	};
	'scim.updateUser': {
		organization_id_or_slug: string;
		member_id: string;
		Operations: Array<{
			op: string;
			value: unknown;
			path?: string;
		}>;
		schemas?: Array<string>;
	};
	'seer.addRepositories': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		repos: Array<In_SeerProjectRepoCreate>;
	};
	'seer.listModels': Record<string, unknown>;
	'seer.listRepositories': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		query?: string;
		sortBy?: '-name' | '-provider' | 'name' | 'provider';
		cursor?: string;
		per_page?: number | string;
	};
	'seer.replaceRepositories': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		repos: Array<In_SeerProjectRepoCreate>;
	};
	'sentryAppInstallations.deleteExternalIssue': {
		uuid: string;
		external_issue_id: string;
	};
	'sentryAppInstallations.executeExternalIssueAction': {
		uuid: string;
		expectedExternalIssueUrl?: string;
		groupId: string;
		action: 'link' | 'create';
		uri: string;
	};
	'sentryAppInstallations.getExternalRequestOptions': {
		uuid: string;
		uri: string;
		projectId?: number | string;
		query?: string;
		dependentData?: string;
	};
	'sentryAppInstallations.upsertExternalIssue': {
		uuid: string;
		issueId: number;
		webUrl: string;
		project: string;
		identifier: string;
	};
	'sentryApps.delete': {
		sentry_app_id_or_slug: string;
	};
	'sentryApps.get': {
		sentry_app_id_or_slug: string;
	};
	'sentryApps.list': {
		organization_id_or_slug: string;
	};
	'sentryApps.listComponents': {
		organization_id_or_slug: string;
		cursor?: string;
		filter?: string;
	};
	'sentryApps.listInstallations': {
		organization_id_or_slug: string;
		cursor?: string;
	};
	'sentryApps.update': {
		sentry_app_id_or_slug: string;
		name: string;
		scopes: Array<string> | null;
		author?: string | null;
		events?: Array<string> | null;
		features?: Array<
			0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 12 | '' | null
		> | null;
		schema?: Record<string, unknown> | null;
		webhookUrl?: string | null;
		redirectUrl?: string | null;
		isInternal?: boolean;
		isAlertable?: boolean;
		overview?: string | null;
		verifyInstall?: boolean;
		allowedOrigins?: Array<string>;
		webhookHeaders?: Array<string>;
	};
	'serviceHooks.create': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		url: string;
		events: Array<string>;
	};
	'serviceHooks.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		hook_id: string;
	};
	'serviceHooks.get': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		hook_id: string;
	};
	'serviceHooks.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		cursor?: string;
	};
	'serviceHooks.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		hook_id: string;
		url: string;
		events: Array<string>;
	};
	'spikeProtection.disable': {
		organization_id_or_slug: string;
		projects: Array<string>;
	};
	'spikeProtection.enable': {
		organization_id_or_slug: string;
		projects: Array<string>;
	};
	'stats.getSessions': {
		organization_id_or_slug: string;
		field: Array<string> | string;
		start?: string;
		end?: string;
		environment?: Array<string> | string;
		statsPeriod?: string;
		project?: In_shared_40df67cc8a;
		per_page?: number | string;
		interval?: string;
		groupBy?: Array<string> | string;
		orderBy?: string;
		includeTotals?: number | string;
		includeSeries?: number | string;
		query?: string;
	};
	'stats.getSummary': {
		organization_id_or_slug: string;
		field: In_shared_05fc35c02f;
		statsPeriod?: In_shared_ae9e3d64a9;
		interval?: In_shared_55e473d73a;
		start?: string;
		end?: string;
		project?: Array<unknown> | unknown;
		category?: 'error' | 'transaction' | 'attachment' | 'replays' | 'profiles';
		outcome?: In_shared_366eddfc4f;
		reason?: string;
		download?: boolean;
	};
	'stats.listDroppedEvents': {
		organization_id_or_slug: string;
		dataset: In_shared_002dbc6099;
		end?: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		start?: string;
		statsPeriod?: string;
		interval?: In_shared_dc57ce2a79;
		outcome?:
			| 'filtered'
			| 'rate_limited'
			| 'invalid'
			| 'abuse'
			| 'client_discard'
			| 'cardinality_limited';
		reason?: string;
	};
	'stats.listForProject': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		stat?: 'blacklisted' | 'generated' | 'received' | 'rejected';
		since?: number;
		until?: number;
		resolution?: '10s' | '1d' | '1h';
	};
	'stats.listRelayUsage': {
		organization_id_or_slug: string;
	};
	'stats.query': {
		organization_id_or_slug: string;
		groupBy:
			| Array<'outcome' | 'category' | 'reason' | 'project'>
			| ('outcome' | 'category' | 'reason' | 'project');
		field: In_shared_05fc35c02f;
		statsPeriod?: In_shared_ae9e3d64a9;
		interval?: In_shared_55e473d73a;
		start?: string;
		end?: string;
		project?: Array<unknown> | unknown;
		category?:
			| 'error'
			| 'transaction'
			| 'attachment'
			| 'replay'
			| 'profile'
			| 'profile_duration'
			| 'profile_duration_ui'
			| 'profile_chunk'
			| 'profile_chunk_ui'
			| 'monitor';
		outcome?: In_shared_366eddfc4f;
		reason?: string;
	};
	'symbolSources.add': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		type: 'http' | 'gcs' | 's3' | 'azure';
		name: string;
		id?: string;
		layout?: In_Layout;
		filters?: In_Filters;
		url?: string;
		username?: string;
		password?: string;
		bucket?: string;
		region?: In_shared_450e6fd42e;
		access_key?: string;
		secret_key?: string;
		prefix?: string;
		client_email?: string;
		private_key?: string;
		account?: string;
		container?: string;
		tenant_id?: string;
		client_id?: string;
		client_secret?: string;
	};
	'symbolSources.delete': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		id: string;
	};
	'symbolSources.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		id?: string;
	};
	'symbolSources.update': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		id: string;
		type: 'http' | 'gcs' | 's3' | 'azure';
		name: string;
		body_id?: string;
		layout?: In_Layout;
		filters?: In_Filters;
		url?: string;
		username?: string;
		password?: string;
		bucket?: string;
		region?: In_shared_450e6fd42e;
		access_key?: string;
		secret_key?: string;
		prefix?: string;
		client_email?: string;
		private_key?: string;
		account?: string;
		container?: string;
		tenant_id?: string;
		client_id?: string;
		client_secret?: string;
	};
	'tags.list': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		dataset?: 'discover' | 'events' | 'replays' | 'search_issues';
		use_cache?: '0' | '1';
		useFlagsBackend?: '0' | '1';
	};
	'tags.listValues': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		key: string;
		cursor?: string;
	};
	'teams.listMembers': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		cursor?: string;
	};
	'teams.listMine': {
		organization_id_or_slug: string;
	};
	'teams.listProjects': {
		organization_id_or_slug: string;
		team_id_or_slug: string;
		cursor?: string;
	};
	'traces.get': {
		organization_id_or_slug: string;
		trace_id: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		referrer?: string;
		timestamp?: string;
		errorId?: string;
		additional_attributes?: Array<string> | string;
		include_uptime?: '0' | '1';
	};
	'traces.getItem': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		item_id: string;
		trace_id: string;
		item_type:
			| 'attachments'
			| 'logs'
			| 'occurrences'
			| 'preprod'
			| 'processing_errors'
			| 'profile_functions'
			| 'spans'
			| 'tracemetrics'
			| 'uptime_results';
		routing_hint?: string;
		timestamp?: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
	};
	'traces.getItemStats': {
		organization_id_or_slug: string;
		statsType: Array<'attributeDistributions'> | 'attributeDistributions';
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		query?: string;
		substringMatch?: string;
		traceItemsLimit?: number | string;
		itemType?: 'spans' | 'occurrences';
		cursor?: string;
	};
	'traces.getMeta': {
		organization_id_or_slug: string;
		trace_id: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		timestamp?: string;
		include_uptime?: '0' | '1';
	};
	'traces.listItemAttributes': {
		organization_id_or_slug: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		environment?: Array<string> | string;
		project?: In_shared_40df67cc8a;
		dataset?:
			| 'logs'
			| 'preprod'
			| 'processing_errors'
			| 'spans'
			| 'tracemetrics';
		attributeType?:
			| Array<'array' | 'boolean' | 'number' | 'string'>
			| ('array' | 'boolean' | 'number' | 'string');
		substringMatch?: string;
		query?: string;
		expand?: Array<'context'> | 'context';
		cursor?: string;
	};
	'traces.listLogs': {
		organization_id_or_slug: string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		traceId?: Array<string> | string;
		replayId?: string;
		query?: string;
		sort?: Array<string> | string;
		timestamp?: string;
		per_page?: number | string;
		cursor?: string;
	};
	'traces.listMetrics': {
		organization_id_or_slug: string;
		project?: In_shared_40df67cc8a;
		environment?: Array<string> | string;
		statsPeriod?: string;
		start?: string;
		end?: string;
		query?: string;
		sort?:
			| '-count'
			| '-lastSeen'
			| '-name'
			| '-type'
			| '-unit'
			| 'count'
			| 'lastSeen'
			| 'name'
			| 'type'
			| 'unit';
		expand?: Array<'context'> | 'context';
		contextOnly?: boolean;
	};
	'userFeedback.list': {
		organization_id_or_slug: string;
		project_id_or_slug: string;
		cursor?: string;
	};
	'users.get': {
		user_id: string;
	};
};
export type SentryOperationOutputs = {
	'aiConversations.get': Out_RetrieveOrganizationAIConversationResponse &
		Out_shared_3111ede174;
	'aiConversations.list': {
		items: Out_ListOrganizationAIConversationsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'alertWorkflows.bulkDelete': undefined;
	'alertWorkflows.bulkUpdate': Out_ListWorkflow;
	'alertWorkflows.create': Out_Workflow;
	'alertWorkflows.delete': undefined;
	'alertWorkflows.listAvailableActions': Out_ListAvailableActionResponse;
	'alertWorkflows.update': Out_Workflow;
	'apiIndex.get': Out_ApiIndexResponse;
	'authTokens.create': Out_OrgAuthToken;
	'authTokens.delete': undefined;
	'authTokens.list': Out_OrgAuthTokenListResponse;
	'chunkUpload.getOptions': Out_ChunkUploadOptionsResponse;
	'chunkUpload.upload': undefined;
	'clientKeys.create': Out_ProjectKey;
	'clientKeys.delete': undefined;
	'clientKeys.get': Out_ProjectKey;
	'clientKeys.list': Out_shared_1376ee8f0d;
	'clientKeys.listForOrganization': Out_shared_1376ee8f0d;
	'clientKeys.lookupDsn': Out_DsnLookupResponse;
	'clientKeys.update': Out_ProjectKey;
	'codeMappings.bulkUpsert': Out_BulkCodeMappingsPartialResponse;
	'codeMappings.create': Out_OrganizationCodeMappingResponse;
	'codeMappings.delete': undefined;
	'codeMappings.getStacktraceLink': Out_StacktraceLinkResponse;
	'codeMappings.list': {
		items: Out_ListOrganizationCodeMappingsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'codeMappings.listStackPrefixes': Out_StackPrefixesResponse;
	'codeMappings.update': Out_OrganizationCodeMappingResponse;
	'codeowners.create': Out_ProjectCodeOwners;
	'codeowners.delete': undefined;
	'codeowners.get': Out_ProjectCodeOwners;
	'codeowners.list': Out_ProjectCodeOwnersList;
	'codeowners.listAssociations': Out_OrganizationCodeOwnersAssociationsResponse;
	'codeowners.update': Out_ProjectCodeOwners;
	'customInboundFilters.create': Out_CustomInboundFilter;
	'customInboundFilters.delete': undefined;
	'customInboundFilters.get': Out_CustomInboundFilter;
	'customInboundFilters.list': Array<Out_CustomInboundFilter | null>;
	'customInboundFilters.update': Out_CustomInboundFilter;
	'dashboards.create': Out_DashboardDetailsModel;
	'dashboards.delete': undefined;
	'dashboards.get': Out_DashboardDetailsModel;
	'dashboards.list': {
		items: Out_DashboardListResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'dashboards.listRevisions': {
		items: Out_DashboardRevisionListResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'dashboards.restoreRevision': Out_DashboardDetailsModel;
	'dashboards.update': Out_DashboardDetailsModel;
	'dataForwarders.create': Out_DataForwarderResponse;
	'dataForwarders.delete': undefined;
	'dataForwarders.list': Out_ListDataForwarderResponse;
	'dataForwarders.update': Out_DataForwarderResponse;
	'debugFiles.assemble': Out_AssembleProjectDebugFilesResponse;
	'debugFiles.list': {
		items: Out_ListProjectDebugFilesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'deploys.create': Out_DeployResponse;
	'detectors.bulkDelete': undefined;
	'detectors.bulkUpdate': Out_ListDetectorSerializerResponse;
	'detectors.create': Out_Detector;
	'detectors.delete': undefined;
	'detectors.get': Out_Detector;
	'detectors.list': {
		items: Out_ListDetectorSerializerResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'detectors.update': Out_Detector;
	'discoverQueries.create': Out_DiscoverSavedQueryModel;
	'discoverQueries.delete': undefined;
	'discoverQueries.get': Out_DiscoverSavedQueryModel;
	'discoverQueries.list': {
		items: Out_DiscoverSavedQueryListResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'discoverQueries.update': Out_DiscoverSavedQueryModel;
	'environments.bulkUpdate': Out_BulkUpdateProjectEnvironments;
	'environments.get': Out_EnvironmentProject;
	'environments.list': Out_OrganizationEnvironmentResponse;
	'environments.listForProject': Out_BulkUpdateProjectEnvironments;
	'environments.update': Out_EnvironmentProject;
	'events.getAttachment': Out_EventAttachmentDetailsResponse | FileOutput;
	'events.getSourceMapDebug': Out_SourceMapDebug;
	'events.listAttachments': {
		items: Out_ListEventAttachmentsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'events.query': Out_OrganizationEventsResponseDict & Out_shared_3111ede174;
	'events.queryTimeseries': Out_OrganizationEventsTimeseriesResponse;
	'events.resolveId': Out_EventIdLookupResponse;
	'explore.starServiceSpan': undefined;
	'explore.unstarServiceSpan': undefined;
	'externalTeams.create': Out_ExternalActor;
	'externalTeams.delete': undefined;
	'externalTeams.update': Out_ExternalActor;
	'externalUsers.create': Out_ExternalActor;
	'externalUsers.delete': undefined;
	'externalUsers.update': Out_ExternalActor;
	'flags.getLog': Out_GetFlagLogResponse;
	'flags.listLogs': Out_ListFlagLogsResponse & Out_shared_3111ede174;
	'inboundFilters.list': Out_ProjectFilterResponse;
	'inboundFilters.update': undefined;
	'integrations.delete': undefined;
	'integrations.get': Out_OrganizationIntegrationResponse;
	'integrations.list': {
		items: Out_ListOrganizationIntegrationResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'integrations.listChannels': Out_IntegrationChannelsResponse;
	'integrations.listProviders': Out_OrganizationConfigIntegrationsEndpointResponse;
	'integrations.listRepositories': Out_IntegrationRepositoriesResponse;
	'integrations.validateChannel': Out_IntegrationChannelValidationResponse;
	'issueViews.create': Out_OrganizationIssueView;
	'issueViews.list': {
		items: Out_OrganizationIssueViewList;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.bulkDelete': undefined;
	'issues.bulkDeleteForProject': undefined;
	'issues.bulkUpdate': Out_OrganizationGroupIndexPutResponse | undefined;
	'issues.bulkUpdateForProject': {
		isPublic?: boolean | null;
		status?: 'resolved' | 'unresolved' | 'ignored' | (string & {}) | null;
		statusDetails?:
			| ({
					ignoreCount?: number | null;
					ignoreUntil?: string | null;
					ignoreUserCount?: number | null;
					ignoreUserWindow?: number | null;
					ignoreWindow?: number | null;
					ignoreUntilEscalating?: boolean | null;
					actor?:
						| ({
								id?: string | null;
								name?: string | null;
								username?: string | null;
								email?: string | null;
						  } & Record<string, unknown>)
						| null;
					inNextRelease?: boolean | null;
					inRelease?: string | null;
					inCommit?:
						| ({
								id?: string | null;
								message?: string | null;
								dateCreated?: string | null;
						  } & Record<string, unknown>)
						| null;
			  } & Record<string, unknown>)
			| null;
	} & Record<string, unknown>;
	'issues.createExternalIssue': Out_ExternalIssueLinkResponse;
	'issues.deleteExternalIssue': undefined;
	'issues.getAutofix': Out_AutofixStateResponse;
	'issues.getEvent': Out_IssueEventDetailsResponse;
	'issues.getIntegrationConfig': Out_IntegrationIssueConfigResponse;
	'issues.getShared': Out_SharedIssueResponse;
	'issues.getTag': Out_TagKeyDetailsDict;
	'issues.linkExternalIssue': Out_ExternalIssueLinkResponse;
	'issues.listEvents': {
		items: Out_GroupEventsResponseDict;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.listExternalIssues': {
		items: Out_GroupExternalIssueResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.listForOrganization': {
		items: Out_OrganizationGroupIndexGetResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.listHashes': {
		items: Out_GroupHashesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.listIntegrations': {
		items: Out_IssueIntegrationsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'issues.listTagValues': Out_TagKeyValuesDict;
	'issues.resolveShortId': Out_ShortIdLookupResponse;
	'issues.startAutofix': Out_AutofixPostResponse;
	'issues.unlinkExternalIssue': undefined;
	'members.add': Out_OrganizationMember;
	'members.addToTeam': Out_BaseTeam | undefined;
	'members.delete': undefined;
	'members.get': Out_OrganizationMemberWithRoles;
	'members.list': {
		items: Out_ListOrgMembersResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'members.removeFromTeam': Out_BaseTeam;
	'members.update': Out_OrganizationMemberWithRoles;
	'members.updateTeamRole': Out_OrganizationMemberTeamDetails;
	'monitors.create': Out_Monitor;
	'monitors.delete': undefined;
	'monitors.deleteForProject': undefined;
	'monitors.get': Out_Monitor;
	'monitors.getForProject': Out_Monitor;
	'monitors.list': {
		items: Out_MonitorList;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'monitors.listCheckins': {
		items: Out_CheckInList;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'monitors.listCheckinsForProject': Out_CheckInList;
	'monitors.update': Out_Monitor;
	'monitors.updateForProject': Out_Monitor;
	'notebooks.create': Out_NotebookDetailsResponse;
	'notebooks.createBlock': Out_NotebookBlockResponse;
	'notebooks.deleteBlock': undefined;
	'notebooks.get': Out_NotebookDetailsResponse;
	'notebooks.reorderBlocks': Out_NotebookDetailsResponse;
	'notebooks.updateBlock': Out_NotebookBlockResponse;
	'notificationActions.create': Out_OutgoingNotificationAction;
	'notificationActions.delete': undefined;
	'notificationActions.get': Out_OutgoingNotificationAction;
	'notificationActions.list': Array<Out_OutgoingNotificationAction | null>;
	'notificationActions.update': Out_OutgoingNotificationAction;
	'ownership.update': Out_ProjectOwnership;
	'preprod.assembleArtifact': Out_PreprodArtifactAssembleResponse;
	'preprod.deleteSnapshot': undefined;
	'preprod.getInstallDetails': Out_InstallInfoResponse;
	'preprod.getLatestBaseSnapshot': Out_LatestBaseSnapshotResponse;
	'preprod.getLatestInstallableBuild': Out_LatestInstallableBuildResponse;
	'preprod.getSizeAnalysis': Out_SizeAnalysisResponse;
	'preprod.getSizeAnalysisStatusCheckRules': Out_ProjectSizeStatusCheckRulesResponse;
	'preprod.getSnapshot': Out_SnapshotDetailsResponse;
	'preprod.getSnapshotArchiveStatus': Out_SnapshotArchiveStatusResponse;
	'preprod.getSnapshotImage': Out_SnapshotImageDetailResponse;
	'preprod.getSnapshotStatusCheckRules': Out_ProjectSnapshotStatusCheckRulesResponse;
	'preprod.skipSizeAnalysisStatusCheck': undefined;
	'preprod.skipSnapshotStatusCheck': undefined;
	'preprod.startSnapshotArchive': Out_SnapshotArchiveBuildResponse;
	'preprod.uploadSnapshot': Out_SnapshotCreateResponse;
	'profiling.getFlamegraph': Record<string, unknown>;
	'profiling.getProfile': Record<string, unknown>;
	'profiling.listChunks': Record<string, unknown>;
	'projects.addTeam': Out_ProjectWithTeam;
	'projects.createInOrganization': Out_ProjectSummary;
	'projects.listMembers': Out_ListOrgMembersResponse;
	'projects.listTeams': {
		items: Out_ProjectTeamsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'projects.listUsers': {
		items: Out_ListProjectUsersResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'projects.removeTeam': Out_ProjectWithTeam;
	'releases.assembleArtifactBundle': Out_ArtifactBundleAssembleResponse;
	'releases.deleteFile': undefined;
	'releases.deleteFileForProject': undefined;
	'releases.getFile': Out_ReleaseFileResponse | FileOutput;
	'releases.getFileForProject': Out_ReleaseFileResponse | FileOutput;
	'releases.getPreviousWithCommits': Out_PreviousReleaseWithCommitsResponse;
	'releases.getSetupCompletion': Out_ListReleaseSetupSteps;
	'releases.listCommitFiles': Array<Record<string, unknown> | null>;
	'releases.listCommits': Out_shared_1d9e5bd566;
	'releases.listCommitsForProject': Out_shared_1d9e5bd566;
	'releases.listFiles': Out_shared_8b85eef872;
	'releases.listFilesForProject': Out_shared_8b85eef872;
	'releases.listForProject': {
		items: Out_ListOrganizationReleasesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'releases.listThresholdStatuses': Out_ReleaseThresholdStatusResponse;
	'releases.updateFile': Out_ReleaseFileResponse;
	'releases.updateFileForProject': Out_ReleaseFileResponse;
	'releases.uploadFile': Out_ReleaseFileResponse;
	'releases.uploadFileForProject': Out_ReleaseFileResponse;
	'replays.count': Record<string, number>;
	'replays.createDeletionJob': Out_CreateReplayDeletionJob;
	'replays.delete': undefined;
	'replays.get': Out_GetReplay & Out_shared_3111ede174;
	'replays.getDeletionJob': Out_CreateReplayDeletionJob;
	'replays.getRecordingSegment': Out_GetReplayRecordingSegment;
	'replays.list': Out_ListReplays & Out_shared_3111ede174;
	'replays.listClicks': Out_ListReplayClicks & Out_shared_3111ede174;
	'replays.listDeletionJobs': Out_ListReplayDeletionJobs;
	'replays.listRecordingSegments': {
		items: Array<Array<Record<string, unknown> | null> | null>;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'replays.listSelectors': Out_ListSelectors & Out_shared_3111ede174;
	'replays.listViewedBy': Out_GetReplayViewedBy;
	'repositories.linkToProject': Out_ProjectRepoLinkResponse;
	'repositories.list': {
		items: Out_ListOrganizationRepositoriesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'repositories.listCommits': {
		items: Out_CommitSerializerResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'repositories.listForProject': Out_ProjectRepoListResponse;
	'repositories.updateSettings': Out_ListOrganizationRepositoriesResponse;
	'scim.deleteGroup': undefined;
	'scim.deleteUser': undefined;
	'scim.getGroup': Out_TeamSCIM;
	'scim.getResourceType': Out_SCIMResourceTypeResponse;
	'scim.getSchema': Out_SCIMSchemaResponse;
	'scim.getServiceProviderConfig': Out_SCIMServiceProviderConfigResponse;
	'scim.getUser': Out_OrganizationMemberSCIM;
	'scim.listGroups': Out_SCIMListResponseEnvelopeSCIMTeamIndexResponse;
	'scim.listResourceTypes': Out_SCIMListResourceTypesResponse;
	'scim.listUsers': Out_SCIMListResponseEnvelopeSCIMMemberIndexResponse;
	'scim.provisionGroup': Out_TeamSCIM;
	'scim.provisionUser': Out_OrganizationMemberSCIM;
	'scim.updateGroup': undefined;
	'scim.updateUser': undefined;
	'seer.addRepositories': undefined;
	'seer.listModels': Out_SeerModelsResponse;
	'seer.listRepositories': {
		items: Out_ProjectSeerRepositoriesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'seer.replaceRepositories': undefined;
	'sentryAppInstallations.deleteExternalIssue': undefined;
	'sentryAppInstallations.executeExternalIssueAction': Out_PlatformExternalIssueResponse;
	'sentryAppInstallations.getExternalRequestOptions': Out_SentryAppExternalRequestOptionsResponse;
	'sentryAppInstallations.upsertExternalIssue': {
		id?: string | null;
		issueId?: string | null;
		serviceType?: string | null;
		displayName?: string | null;
		webUrl?: string | null;
	} & Record<string, unknown>;
	'sentryApps.delete': undefined;
	'sentryApps.get': Out_SentryAppDetailsResponse;
	'sentryApps.list': Out_OrganizationSentryAppDetailsResponse;
	'sentryApps.listComponents': {
		items: Out_SentryAppComponentsResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'sentryApps.listInstallations': {
		items: Array<
			| ({
					app?:
						| ({
								uuid?: string | null;
								slug?: string | null;
								sentryAppId?: number | null;
						  } & Record<string, unknown>)
						| null;
					organization?:
						| ({
								slug?: string | null;
						  } & Record<string, unknown>)
						| null;
					uuid?: string | null;
					status?: string | null;
			  } & Record<string, unknown>)
			| null
		>;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'sentryApps.update': Out_SentryAppDetailsResponse;
	'serviceHooks.create': Out_shared_4cad3dfdf1;
	'serviceHooks.delete': undefined;
	'serviceHooks.get': Out_shared_4cad3dfdf1;
	'serviceHooks.list': {
		items: Array<Out_shared_4cad3dfdf1 | null>;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'serviceHooks.update': Out_shared_4cad3dfdf1;
	'spikeProtection.disable': undefined;
	'spikeProtection.enable': undefined;
	'stats.getSessions': Out_SessionsQueryResult;
	'stats.getSummary': Out_OrganizationStatsSummaryResponse | FileOutput;
	'stats.listDroppedEvents': Out_OrganizationEventsDroppedResponse;
	'stats.listForProject': Array<Array<number | null> | null>;
	'stats.listRelayUsage': Out_OrganizationRelayResponse;
	'stats.query': Out_OutcomesResponse;
	'symbolSources.add': Out_shared_09421ff68f;
	'symbolSources.delete': undefined;
	'symbolSources.list': Array<Out_shared_09421ff68f | null>;
	'symbolSources.update': Out_shared_09421ff68f;
	'tags.list': Out_ListOrganizationTagsResponse;
	'tags.listValues': {
		items: Array<
			| ({
					name?: string | null;
			  } & Record<string, unknown>)
			| null
		>;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'teams.listMembers': {
		items: Out_ListMemberOnTeamResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'teams.listMine': Out_ListOrgTeamResponse;
	'teams.listProjects': {
		items: Out_ListTeamProjectResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'traces.get': Out_OrganizationTraceResponse;
	'traces.getItem': Out_TraceItemDetailsResponse;
	'traces.getItemStats': Out_TraceItemStatsResponse & Out_shared_3111ede174;
	'traces.getMeta': Out_OrganizationTraceMetaResponse;
	'traces.listItemAttributes': {
		items: Out_ListTraceItemAttributesResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'traces.listLogs': Out_TraceLogsResponse & Out_shared_3111ede174;
	'traces.listMetrics': Out_ListOrganizationTraceMetricsResponse;
	'userFeedback.list': {
		items: Out_ListProjectUserFeedbackResponse;
		nextCursor: string | null;
		hasMore: boolean;
	};
	'users.get': Out_DetailedSelfUser;
};
export type SentryOperationId = keyof SentryOperationInputs;
