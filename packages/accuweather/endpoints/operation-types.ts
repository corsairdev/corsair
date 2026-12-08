// Generated from Accuweather's OpenAPI spec (https://developer.accuweather.com/core-weather,
// fetched 2026-12-08); accuweather-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type AccuweatherJsonValue =
	| null
	| boolean
	| number
	| string
	| AccuweatherJsonValue[]
	| { [key: string]: AccuweatherJsonValue | undefined };

export const ACCUWEATHER_OPERATION_IDS = [
	'adminAreas.get',
	'adminAreas.list',
	'adminAreas.listByCountry',
	'adminAreas.search',
	'adminAreas.searchByCountry',
	'alarms.list10Day',
	'alarms.list15Day',
	'alarms.list1Day',
	'alarms.list5Day',
	'alerts.list',
	'cities.autocomplete',
	'cities.autocompleteByCountry',
	'cities.listNeighbors',
	'cities.listTop100',
	'cities.listTop150',
	'cities.listTop50',
	'cities.listTopByRegion',
	'cities.lookupIp',
	'cities.search',
	'cities.searchByArea',
	'cities.searchByCoordinates',
	'cities.searchByCountry',
	'cities.translate',
	'cities.translateByArea',
	'cities.translateByCountry',
	'countries.get',
	'countries.list',
	'countries.listByRegion',
	'currentConditions.get',
	'currentConditions.listPast24Hours',
	'currentConditions.listRecent',
	'currentConditions.listTopCities',
	'dailyForecasts.get10Day',
	'dailyForecasts.get15Day',
	'dailyForecasts.get1Day',
	'dailyForecasts.get5Day',
	'dailyForecasts.get7Day',
	'dailyIndices.get10Day',
	'dailyIndices.get10DayByGroup',
	'dailyIndices.get10DayByType',
	'dailyIndices.get15Day',
	'dailyIndices.get15DayByGroup',
	'dailyIndices.get15DayByType',
	'dailyIndices.get1Day',
	'dailyIndices.get1DayByGroup',
	'dailyIndices.get1DayByType',
	'dailyIndices.get5Day',
	'dailyIndices.get5DayByGroup',
	'dailyIndices.get5DayByType',
	'dailyIndices.getGroup',
	'dailyIndices.getType',
	'dailyIndices.listGroups',
	'dailyIndices.listTypes',
	'hourlyForecasts.get120Hour',
	'hourlyForecasts.get12Hour',
	'hourlyForecasts.get1Hour',
	'hourlyForecasts.get24Hour',
	'hourlyForecasts.get72Hour',
	'hourlyIndices.get120Hour',
	'hourlyIndices.get120HourByType',
	'hourlyIndices.get12Hour',
	'hourlyIndices.get12HourByType',
	'hourlyIndices.get1Hour',
	'hourlyIndices.get1HourByType',
	'hourlyIndices.get240Hour',
	'hourlyIndices.get240HourByType',
	'hourlyIndices.get24Hour',
	'hourlyIndices.get24HourByType',
	'hourlyIndices.get360Hour',
	'hourlyIndices.get360HourByType',
	'hourlyIndices.get72Hour',
	'hourlyIndices.get72HourByType',
	'hourlyIndices.getType',
	'hourlyIndices.listTypes',
	'imagery.getRadar1024By1024',
	'imagery.getRadar480By480',
	'imagery.getRadar640By480',
	'lightning.getForecast',
	'lightning.listHistorical',
	'lightning.listInBounds',
	'lightning.listNearPoint',
	'locations.autocomplete',
	'locations.autocompleteByCountry',
	'locations.get',
	'locations.search',
	'locations.searchByArea',
	'locations.searchByCoordinates',
	'locations.searchByCountry',
	'minutecast.get',
	'minutecast.listColorBands',
	'minutecast.listColors',
	'pointsOfInterest.autocomplete',
	'pointsOfInterest.autocompleteByCountry',
	'pointsOfInterest.search',
	'pointsOfInterest.searchByArea',
	'pointsOfInterest.searchByCoordinates',
	'pointsOfInterest.searchByCountry',
	'postalCodes.search',
	'postalCodes.searchByCountry',
	'regions.get',
	'regions.list',
	'storms.getActive',
	'storms.getCurrentPosition',
	'storms.getHistorical',
	'storms.listActive',
	'storms.listActiveByBasin',
	'storms.listForecasts',
	'storms.listHistorical',
	'storms.listHistoricalByBasin',
	'storms.listPositions',
	'storms.listStatuses',
	'storms.listStatusesByBasin',
	'translations.getGroup',
	'translations.getLanguageByCode',
	'translations.getLanguageById',
	'translations.listGroups',
	'translations.listLanguages',
] as const;

export type AccuweatherOperationId = (typeof ACCUWEATHER_OPERATION_IDS)[number];

export type AccuweatherCoreAPIAlarmsEntitiesOpenAPIAlarm = {
	/** Type of alarms in effect: Rain, Ice, Snow, Wind, WindGust or Thunderstorm. */
	AlarmType?: string | null;
	/** Rounded metric and imperial values of the alarms. For Rain, Snow and Ice, this will be the total accumulation for the day. Rain and Ice will be provided in Inch/Millimeter and Snow as Inch/Centimeter. For Wind or WindGust, the value is the maximum speed. Wind and WindGust will be provided in… */
	Value?: {
		Metric?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Imperial?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** Rounded metric and imperial day values of the alarms. Applies to the daytime forecast. For Rain, Snow and Ice, this will be the total accumulation. Rain and Ice will be provided in Inch/Millimeter and Snow as Inch/Centimeter. For Wind or Wind or WindGust, the value is the maximum speed. Wind and… */
	Day?: {
		Metric?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Imperial?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** Rounded metric and imperial night values of the alarms. Applies to the overnight forecast. For Rain, Snow and Ice, this will be the total accumulation. Rain and Ice will be provided in Inch/Millimeter and Snow as Inch/Centimeter. For Wind or Wind or WindGust, the value is the maximum speed. Wind… */
	Night?: {
		Metric?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Imperial?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
};

export type AccuweatherCoreAPIAlarmsEntitiesOpenAPIDailyAlarm = {
	/** The date for which the alarms exist as displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
	Date?: string | null;
	/** Date of the forecast, displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochDate?: number | null;
	/** A list of alarms that exist for the location on that date. */
	Alarms?: Array<AccuweatherCoreAPIAlarmsEntitiesOpenAPIAlarm> | null;
	/** Link to AccuWeather's mobile site. */
	MobileLink?: string | null;
	/** Link to AccuWeather's traditional site. */
	Link?: string | null;
};

export type AccuweatherCoreAPIAlertsEntitiesOpenAPIArea = {
	/** The name for the area that encompasses the requested location and falls under the current alert. */
	Name?: string | null;
	/** The time at which the alert was created, returned in ISO 8601 format:(yyyy-mm-ddThh:mm:ss±hh:mm). */
	IssuedTime?: string | null;
	/** The time at which the alert was created, returned in the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochIssuedTime?: number | null;
	/** The time at which the alert began, returned in ISO 8601 format:(yyyy-mm-ddThh:mm:ss±hh:mm). */
	StartTime?: string | null;
	/** The time at which the alert began, returned in the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochStartTime?: number | null;
	/** The time at which the alert ended or will end, returned in ISO 8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
	EndTime?: string | null;
	/** The time at which the alert ended or will end, returned in the total number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochEndTime?: number | null;
	/** An object containing the alert's current status. */
	LastAction?: {
		/** The alert's current status in the specified language. */
		Localized?: string | null;
		/** The alert's current status in US English. */
		English?: string | null;
	} | null;
	/** A full description of the alert. */
	Text?: string | null;
	/** The code for the language in which the alert is returned (for example, en for English). */
	LanguageCode?: string | null;
	/** A brief description of the alert. */
	Summary?: string | null;
};

export type AccuweatherCoreAPIAlertsEntitiesOpenAPIGlobalAlert = {
	/** A unique ID number assigned to a specific country. */
	CountryCode?: string | null;
	/** A unique ID number that identifies a specific alert for a particular country. */
	AlertID?: number | null;
	/** An object containing a short phrase that summarizes the alert. */
	Description?: {
		/** The alert's current status in the specified language. */
		Localized?: string | null;
		/** The alert's current status in US English. */
		English?: string | null;
	} | null;
	/** An descriptive text that summarizes the alert. */
	Text?: string | null;
	/** A classification word or phrase that describes the alert type. */
	Category?: string | null;
	/** A ranking number that indicates the alert's importance based on the issuing authority's list of alert types. Higher impact alerts have a lower numnber. The highest priority is 1. */
	Priority?: number | null;
	/** An abbreviated alert description. */
	Type?: string | null;
	/** An alphanumeric ID that indicates the alert description. */
	TypeID?: string | null;
	/** The alert classification. Not available for all countries. Can be null. */
	Class?: string | null;
	/** Indicates the alert severity. Not available for all countries. Can be null. */
	Level?: string | null;
	/** A color-based system that indicates the alert severity. */
	AlarmLevel?: string | null;
	/** An object containing definitions for an additive color that indicates the alert type. */
	Color?: {
		/** A descriptive name for the color. */
		Name?: string | null;
		/** The color's red component. */
		Red?: number | null;
		/** The color's green component. */
		Green?: number | null;
		/** The color's blue component. */
		Blue?: number | null;
		/** The hexadecimal code that specifies the color. */
		Hex?: string | null;
	} | null;
	/** The alert data provider. */
	Source?: string | null;
	/** An ID integer that identifies the alert data provider. */
	SourceId?: number | null;
	/** SourceIconUrl */
	SourceIconUrl?: string | null;
	/** SourceTeam */
	SourceTeam?: string | null;
	/** SourceTeamIconUrl */
	SourceTeamIconUrl?: string | null;
	/** A disclaimer that must be displayed with the alert data. Can be null. */
	Disclaimer?: string | null;
	/** An array containing information that defines the requested alert location, alert timing, and alert text. */
	Area?: Array<AccuweatherCoreAPIAlertsEntitiesOpenAPIArea> | null;
	/** A boolean value determining if ready statements are available. */
	HaveReadyStatements?: boolean | null;
	/** Link to severe weather alerts on AccuWeather's mobile site for the requested location. */
	MobileLink?: string | null;
	/** Link to severe weather alerts on AccuWeather's free site for the requested location. */
	Link?: string | null;
};

export type AccuweatherCoreAPICurrentConditionsEntitiesOpenAPICurrentConditions =
	{
		/** The date and time at which the data was collected, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss±hh:mm). */
		LocalObservationDateTime?: string | null;
		/** The date and time at which the data was collected, displayed as the number of seconds that have elapsed since midnight UTC/GMT on January 1, 1970. */
		EpochTime?: number | null;
		/** A phrase describing the current weather conditions in the specified language. */
		WeatherText?: string | null;
		/** A numeric value representing an image that displays the phrase returned in the WeatherText parameter. */
		WeatherIcon?: number | null;
		/** A flag indicating the presence or absence of precipitation. A true response indicates precipitation, false indicates no precipitation. */
		HasPrecipitation?: boolean | null;
		/** The type of precipitation, if any. Possible values are Rain, Snow, Ice, Mixed, or Null for no precipitation. */
		PrecipitationType?: string | null;
		/** A boolean flag that indicates the day/night status. True at daytime, false at nighttime. */
		IsDayTime?: boolean | null;
		/** An object containing information about the observed air temperature at the requested location with a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		Temperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing the AccuWeather patented RealFeel™ temperature with a rounded value for Fahrenheit or Celsius. The object may be NULL. */
		RealFeelTemperature?: {
			Metric?: {
				Phrase?: string | null;
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				Phrase?: string | null;
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing the AccuWeather patented RealFeel™ shade temperature with a rounded value for Fahrenheit or Celsius. The object may be NULL. */
		RealFeelTemperatureShade?: {
			Metric?: {
				Phrase?: string | null;
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				Phrase?: string | null;
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** A measure of moisture in the air, expressed as a percentage of the maximum amount possible at the same temperature. */
		RelativeHumidity?: number | null;
		/** A measure of moisture in the air inside a typical heated home, expressed as a percentage of the maximum amount possible at the same temperature. At temperatures above 68°F this is set to the outdoor relative humidity. */
		IndoorRelativeHumidity?: number | null;
		/** The temperature at which the humidity in the air will begin to condense on surfaces. The object contains a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		DewPoint?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing wind direction and speed information with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
		Wind?: {
			/** An object containing wind direction in azimuth degrees. */
			Direction?: {
				/** Wind direction in azimuth degrees from north (180° indicates a wind coming from the south). */
				Degrees?: number | null;
				/** A wind direction abbreviation in the specified language. */
				Localized?: string | null;
				/** An English wind direction abbreviation. */
				English?: string | null;
			} | null;
			/** An object containing information about wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
			Speed?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
		} | null;
		/** An object containing information about the maximum short-burst wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
		WindGust?: {
			/** An object containing information about the maximum wind gust speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
			Speed?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
		} | null;
		/** A numerical value that indicates the sun's measured ultraviolet radiation strength. */
		UVIndex?: number | null;
		/** A decimal value that indicates the sun's measured ultraviolet radiation strength. */
		UVIndexFloat?: number | null;
		/** A brief UV index status description. */
		UVIndexText?: string | null;
		/** An object containing information about visibility distance with a rounded value for Miles and Kilometer. The object may be NULL. */
		Visibility?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** A code that indicates the visibility distance's limiting factor. See [Obstructions to visibility](/documentation/visibility-obstructions) for more information and a code list. */
		ObstructionsToVisibility?: string | null;
		/** A number representing the percentage of the sky that is covered by clouds. May be NULL. */
		CloudCover?: number | null;
		/** An object containing information about the cloud base elevation with a rounded value for Feet and Meter. The object may be NULL. */
		Ceiling?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing information about the measured air pressure at ground level with a rounded value for Inches of Mercury and Millibar. The object may be NULL. */
		Pressure?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing information about the atmospheric pressure change. */
		PressureTendency?: {
			localizedText?: string | null;
			code?: string | null;
		} | null;
		/** An object containing information about departure from the temperature observed 24 hours ago with rounded values for Fahrenheit and Celsius. The object may be NULL. */
		Past24HourTemperatureDeparture?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing information about perceived air temperature on exposed skin due to wind with rounded values for Fahrenheit and Celsius. The object may be NULL. */
		WindChillTemperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** The temperature to which air may be cooled by evaporating water into it at constant pressure until it reaches saturation. An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		WetBulbTemperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** A temperature value that indicates heat stress on the human body in direct sunlight based on temperature, humidity, wind speed, sun angle, and cloud cover. An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		WetBulbGlobeTemperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** Amount of liquid water equivalent of precipitation that has fallen in the past hour. An object containing a rounded value for Inch and Millimeter. The object may be NULL. */
		Precip1hr?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** Summary of precipitation amounts over the past 24 hours, in 3-hour increments. */
		PrecipitationSummary?: {
			/** Deprecated. Please use the precipitation summary for a specific time span. */
			Precipitation?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past hour. An object containing a rounded value for Inch and Millimeter. The object may be NULL. */
			PastHour?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past three hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past3Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past six hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past6Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past nine hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past9Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past 12 hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past12Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past 18 hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past18Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			/** The amount of precipitation (liquid equivalent) that has fallen in the past 24 hours. An object containing a rounded value for Inch and Millimeter. The object may be NULL */
			Past24Hours?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
		} | null;
		/** Summary of temperature fluctuations over the past 6, 12, and 24 hours. */
		TemperatureSummary?: {
			/** Summary of temperature fluctuations over the past 6 hours. */
			Past6HourRange?: {
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Minimum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Maximum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
			} | null;
			/** Summary of temperature fluctuations over the past 12 hours. */
			Past12HourRange?: {
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Minimum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Maximum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
			} | null;
			/** Summary of temperature fluctuations over the past 24 hours. */
			Past24HourRange?: {
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Minimum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
				/** An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL */
				Maximum?: {
					Metric?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
					Imperial?: {
						UnitType?: number | null;
						Value?: number | null;
						Unit?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
		/** Link to current conditions on AccuWeather's mobile site for the requested location. */
		MobileLink?: string | null;
		/** Link to current conditions on AccuWeather's free site for the requested location. */
		Link?: string | null;
		/** Perceived outdoor temperature from combined air temperature and humidity. Works across both hot and cold conditions, computed via the RAPP 16-term polynomial. An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		ApparentTemperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** Perceived outdoor temperature from combined air temperature and humidity. Valid in hot conditions (≥80 °F), computed via the NWS Rothfusz 9-term equation. An object containing a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		HeatIndex?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
	};

export type AccuweatherCoreAPICurrentConditionsEntitiesOpenAPITopCityCurrentConditions =
	{
		/** Unique ID to search a location. */
		Key?: string | null;
		/** Display name in local dialect set with language code in URL. Default is US English (us-en). */
		LocalizedName?: string | null;
		/** Location name as displayed in English. */
		EnglishName?: string | null;
		/** An object containing country information. */
		Country?: {
			/** Unique ISO or Microsoft Localization Code for the country. */
			ID?: string | null;
			/** Country name as displayed in the local dialect set with language code in the URL. If no language code is selected, the default is US English (us-en). */
			LocalizedName?: string | null;
			/** Country name displayed in English. */
			EnglishName?: string | null;
		} | null;
		/** An object containing timezone information. */
		TimeZone?: {
			/** Official abbreviation code for designated Time Zone. */
			Code?: string | null;
			/** Official name of designated Time Zone. */
			Name?: string | null;
			/** Number of hours offset from local GMT time. */
			GmtOffset?: number | null;
			/** A “true” or “false” verification of whether a location is currently observing Day Light Saving time. */
			IsDaylightSaving?: boolean | null;
			/** Next time that daylight saving time changes. */
			NextOffsetChange?: string | null;
		} | null;
		/** An object containing geoposition information. */
		GeoPosition?: {
			/** An object containing information about elevation of the the city above sea level with with a rounded value for Feet and Meter. The object may be NULL. */
			Elevation?: {
				Metric?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
				Imperial?: {
					UnitType?: number | null;
					Value?: number | null;
					Unit?: string | null;
				} | null;
			} | null;
			Latitude?: number | null;
			Longitude?: number | null;
		} | null;
		/** Datetime of the current observation displayed in ISO8601 format: yyyy-mm-ddThh:mm:ss±hh:mm. */
		LocalObservationDateTime?: string | null;
		/** Datetime of the current observation displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
		EpochTime?: number | null;
		/** Phrase description of the current weather condition. Displayed in specified language. */
		WeatherText?: string | null;
		/** Numeric value representing an image that displays the WeatherText. */
		WeatherIcon?: number | null;
		/** Flag indicating the presence or absence of precipitation. True indicates the presence of precipitation, false indicates the absence of precipitation. */
		HasPrecipitation?: boolean | null;
		/** If precipitation is present, the type of precipitation will be returned. Possible values are Rain, Snow, Ice, or Mixed. Null in the absence of precipitation. */
		PrecipitationType?: string | null;
		/** Flag indicating the time of day (true=>day, false=>night). */
		IsDayTime?: boolean | null;
		/** An object containing temperature information with a rounded value for Fahrenheit and Celsius. The object may be NULL. */
		Temperature?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** Link to current conditions on AccuWeather's mobile site for the requested location. */
		MobileLink?: string | null;
		/** Link to current conditions on AccuWeather's free site for the requested location. */
		Link?: string | null;
		/** Information specific to the local data source. This parameter is not returned if there is no local source information. */
		LocalSource?: {
			/** A numeric identifier unique to the local data provider. */
			Id?: number | null;
			/** The local data provider's name, displayed in the requested language if it is available. Otherwise the name is displayed in English or the language in which the name was provided. */
			Name?: string | null;
			/** A unique code provided by the local data provider. This code allows the current condition to be matched to icons provided by the local data provider instead of AccuWeather's icons. */
			WeatherCode?: string | null;
		} | null;
	};

export type AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIAirQuality = {
	/** Name of the pollen or pollutant. For example: grass, mold, weed, air quality, tree and UV index. */
	Name?: string | null;
	/** Value of the given type above. Values associated with mold, grass, weed and tree are in units of parts per cubic meter. Both air quality and UV are indices, so they are unitless. */
	Value?: number | null;
	/** Category of the air quality or pollution type. For example: low, high, good, moderate, unhealthy, hazardous. */
	Category?: string | null;
	/** Value associated with the air quality or pollution category. These values range from 1 to 6. 1 implying good conditions, 6 implying hazardous conditions. */
	CategoryValue?: number | null;
	/** Only exists for air quality. Examples include ozone and particle pollution. */
	Type?: string | null;
};

export type AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecast = {
	/** Date of the forecast displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
	Date?: string | null;
	/** Date of the forecast displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochDate?: number | null;
	/** Object containing details about the sun. */
	Sun?: {
		/** Sun rise displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
		Rise?: string | null;
		/** Sun rise displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
		EpochRise?: number | null;
		/** Sun set displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
		Set?: string | null;
		/** Sun set displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
		EpochSet?: number | null;
	} | null;
	/** Object containing details about the moon. */
	Moon?: {
		/** Moon rise displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
		Rise?: string | null;
		/** Moon rise displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
		EpochRise?: number | null;
		/** Moon set displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
		Set?: string | null;
		/** Moon set displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
		EpochSet?: number | null;
		/** The phase of the moon. */
		Phase?: string | null;
		/** The number of days since the new moon. */
		Age?: number | null;
	} | null;
	/** An object containing the forecasted temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	Temperature?: {
		Minimum?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Maximum?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** An object containing the patented AccuWeather RealFeel™ temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	RealFeelTemperature?: {
		Minimum?: {
			Phrase?: string | null;
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Maximum?: {
			Phrase?: string | null;
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** An object containing the patented AccuWeather RealFeel™ shade temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	RealFeelTemperatureShade?: {
		Minimum?: {
			Phrase?: string | null;
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Maximum?: {
			Phrase?: string | null;
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** Number of hours of sun. */
	HoursOfSun?: number | null;
	/** Summary of Heating Degree Day or Cooling Degree Day information. */
	DegreeDaySummary?: {
		/** Number of degrees that the mean temperature is below 65 degrees F. An object with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		Heating?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** Number of degrees that the mean temperature is above 65 degrees F. An object with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		Cooling?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** List of air quality and pollutants. */
	AirAndPollen?: Array<AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIAirQuality> | null;
	/** Object containing details about the day. */
	Day?: {
		/** Numeric value representing an icon that matches the forecast. */
		Icon?: number | null;
		/** Phrase description of the Icon. */
		IconPhrase?: string | null;
		/** Boolean value that indicates the presence of any type of precipitation. Displays true if precipitation is present. */
		HasPrecipitation?: boolean | null;
		/** Indicates if the precipitation is rain, snow, ice, or mixed. Only returned if HasPrecipitation is true. */
		PrecipitationType?: string | null;
		/** Indicates if the precipitation strength is light, moderate, or heavy. Only returned if HasPrecipitation is true. */
		PrecipitationIntensity?: string | null;
		/** Phrase description of the forecast. (Note: AccuWeather attempts to keep this phrase under 30 characters in length, but some languages/weather events may result in a longer phrase length, exceeding 30 characters.). */
		ShortPhrase?: string | null;
		/** Phrase description of the forecast. (Note: AccuWeather attempts to keep this phrase under 100 characters in length, but some languages/weather events may result in a longer phrase length, exceeding 100 characters.). */
		LongPhrase?: string | null;
		/** A percentage value representing the probability of precipitation. */
		PrecipitationProbability?: number | null;
		/** A percentage value representing the probability of a thunderstorm. */
		ThunderstormProbability?: number | null;
		/** A percentage value representing the probability of rain. */
		RainProbability?: number | null;
		/** A percentage value representing the probability of snow. */
		SnowProbability?: number | null;
		/** A percentage value representing the probability of ice. */
		IceProbability?: number | null;
		/** An object containing wind direction and speed information with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
		Wind?: {
			Speed?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Direction?: {
				Degrees?: number | null;
				Localized?: string | null;
				English?: string | null;
			} | null;
		} | null;
		/** An object containing information about the maximum short-burst wind speed with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
		WindGust?: {
			Speed?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Direction?: {
				Degrees?: number | null;
				Localized?: string | null;
				English?: string | null;
			} | null;
		} | null;
		/** A measurement of total liquid for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		TotalLiquid?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of rain for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Rain?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of snow for the 12-hour period. An object with a rounded value in the specified units, Inch or Centimeter. The object may be NULL. */
		Snow?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of ice for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Ice?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** The total number of hours containing any type of precipitation in the indicated 12-hour period. */
		HoursOfPrecipitation?: number | null;
		/** The total number of hours containing rain in the indicated 12-hour period. */
		HoursOfRain?: number | null;
		/** The total number of hours containing snowfall in the indicated 12-hour period. */
		HoursOfSnow?: number | null;
		/** The total number of hours containing ice precipitation in the indicated 12-hour period. */
		HoursOfIce?: number | null;
		/** The percentage of cloud cover. */
		CloudCover?: number | null;
		/** Soil water loss by evaporation and plant transpiration. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Evapotranspiration?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** The sun's electromagnetic radiation (global horizontal irradiance) as measured at the Earth's surface. An object with a rounded value in Watts per square Meter. The object may be NULL. */
		SolarIrradiance?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measure of water vapor in the air, expressed as a percentage of the amount needed for saturation. */
		RelativeHumidity?: {
			/** The lowest observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Minimum?: number | null;
			/** The highest observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Maximum?: number | null;
			/** The average observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Average?: number | null;
		} | null;
		/** The temperature to which air may be cooled by evaporating water into it at constant pressure until it reaches saturation. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		WetBulbTemperature?: {
			Average?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Minimum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Maximum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** A temperature value that indicates heat stress on the human body in direct sunlight based on temperature, humidity, wind speed, sun angle, and cloud cover. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		WetBulbGlobeTemperature?: {
			Average?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Minimum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Maximum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing the sun's measured ultraviolet radiation strength. */
		UVIndexFloat?: {
			/** A numerical value that indicates the sun's minimum measured ultraviolet radiation strength. */
			Minimum?: number | null;
			/** A numerical value that indicates the sun's maximum measured ultraviolet radiation strength. */
			Maximum?: number | null;
		} | null;
	} | null;
	/** Object containing detailsa about the night. */
	Night?: {
		/** Numeric value representing an icon that matches the forecast. */
		Icon?: number | null;
		/** Phrase description of the Icon. */
		IconPhrase?: string | null;
		/** Boolean value that indicates the presence of any type of precipitation. Displays true if precipitation is present. */
		HasPrecipitation?: boolean | null;
		/** Indicates if the precipitation is rain, snow, ice, or mixed. Only returned if HasPrecipitation is true. */
		PrecipitationType?: string | null;
		/** Indicates if the precipitation strength is light, moderate, or heavy. Only returned if HasPrecipitation is true. */
		PrecipitationIntensity?: string | null;
		/** Phrase description of the forecast. (Note: AccuWeather attempts to keep this phrase under 30 characters in length, but some languages/weather events may result in a longer phrase length, exceeding 30 characters.). */
		ShortPhrase?: string | null;
		/** Phrase description of the forecast. (Note: AccuWeather attempts to keep this phrase under 100 characters in length, but some languages/weather events may result in a longer phrase length, exceeding 100 characters.). */
		LongPhrase?: string | null;
		/** A percentage value representing the probability of precipitation. */
		PrecipitationProbability?: number | null;
		/** A percentage value representing the probability of a thunderstorm. */
		ThunderstormProbability?: number | null;
		/** A percentage value representing the probability of rain. */
		RainProbability?: number | null;
		/** A percentage value representing the probability of snow. */
		SnowProbability?: number | null;
		/** A percentage value representing the probability of ice. */
		IceProbability?: number | null;
		/** An object containing wind direction and speed information with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
		Wind?: {
			Speed?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Direction?: {
				Degrees?: number | null;
				Localized?: string | null;
				English?: string | null;
			} | null;
		} | null;
		/** An object containing information about the maximum short-burst wind speed with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
		WindGust?: {
			Speed?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Direction?: {
				Degrees?: number | null;
				Localized?: string | null;
				English?: string | null;
			} | null;
		} | null;
		/** A measurement of total liquid for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		TotalLiquid?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of rain for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Rain?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of snow for the 12-hour period. An object with a rounded value in the specified units, Inch or Centimeter. The object may be NULL. */
		Snow?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measurement of ice for the 12-hour period. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Ice?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** The total number of hours containing any type of precipitation in the indicated 12-hour period. */
		HoursOfPrecipitation?: number | null;
		/** The total number of hours containing rain in the indicated 12-hour period. */
		HoursOfRain?: number | null;
		/** The total number of hours containing snowfall in the indicated 12-hour period. */
		HoursOfSnow?: number | null;
		/** The total number of hours containing ice precipitation in the indicated 12-hour period. */
		HoursOfIce?: number | null;
		/** The percentage of cloud cover. */
		CloudCover?: number | null;
		/** Soil water loss by evaporation and plant transpiration. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
		Evapotranspiration?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** The sun's electromagnetic radiation (global horizontal irradiance) as measured at the Earth's surface. An object with a rounded value in Watts per square Meter. The object may be NULL. */
		SolarIrradiance?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		/** A measure of water vapor in the air, expressed as a percentage of the amount needed for saturation. */
		RelativeHumidity?: {
			/** The lowest observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Minimum?: number | null;
			/** The highest observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Maximum?: number | null;
			/** The average observed water vapor amount expressed as a percentage of the amount needed for saturation, measured over the indicated 12-hour period. */
			Average?: number | null;
		} | null;
		/** The temperature to which air may be cooled by evaporating water into it at constant pressure until it reaches saturation. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		WetBulbTemperature?: {
			Average?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Minimum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Maximum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** A temperature value that indicates heat stress on the human body in direct sunlight based on temperature, humidity, wind speed, sun angle, and cloud cover. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
		WetBulbGlobeTemperature?: {
			Average?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Minimum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Maximum?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		/** An object containing the sun's measured ultraviolet radiation strength. */
		UVIndexFloat?: {
			/** A numerical value that indicates the sun's minimum measured ultraviolet radiation strength. */
			Minimum?: number | null;
			/** A numerical value that indicates the sun's maximum measured ultraviolet radiation strength. */
			Maximum?: number | null;
		} | null;
	} | null;
	/** List of forecast sources. */
	Sources?: Array<string> | null;
	/** Link to daily forecasts on AccuWeather's mobile site for the requested location. */
	MobileLink?: string | null;
	/** Link to daily forecasts on AccuWeather's free site for the requested location. */
	Link?: string | null;
};

export type AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary =
	{
		/** Represents the most significant weather event over the next five days, regardless of selected timespan. */
		Headline?: {
			/** Datetime displayed in ISO8601 format: yyyy-mm-ddThh:mm:ss±hh:mm that the headline is in effect. */
			EffectiveDate?: string | null;
			/** Effective datetime of the headline displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
			EffectiveEpochDate?: number | null;
			/** Severity of the headline displayed as an integer. The lower the number, the greater the severity. */
			Severity?: number | null;
			/** Text of the headline. */
			Text?: string | null;
			/** Category of the headline. */
			Category?: string | null;
			/** Datetime displayed in ISO8601 format: yyyy-mm-ddThh:mm:ss±hh:mm that the headline period ends. */
			EndDate?: string | null;
			/** End datetime of the headline displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
			EndEpochDate?: number | null;
			/** Link to extended forecasts on AccuWeather's mobile site for the requested location. */
			MobileLink?: string | null;
			/** Link to extended forecasts on AccuWeather's free site for the requested location. */
			Link?: string | null;
		} | null;
		/** Forecasts for each 12-hour period. */
		DailyForecasts?: Array<AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecast> | null;
	};

export type AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast = {
	/** Datetime of the forecast displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
	DateTime?: string | null;
	/** Datetime of the forecast displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochDateTime?: number | null;
	/** Numeric value representing an image that displays the IconPhrase. */
	WeatherIcon?: number | null;
	/** Phrase description of the forecast. Displayed in specified language. */
	IconPhrase?: string | null;
	/** Boolean value that indicates the presence of any type of precipitation. Displays true if precipitation is present. */
	HasPrecipitation?: boolean | null;
	/** Indicates if the precipitation is rain, snow, ice, or mixed. Only returned if HasPrecipitation is true. */
	PrecipitationType?: string | null;
	/** Indicates if the precipitation strength is light, moderate, or heavy. Only returned if HasPrecipitation is true. */
	PrecipitationIntensity?: string | null;
	/** Boolean value (true or false) that specifies whether or not it is daylight. */
	IsDaylight?: boolean | null;
	/** An object containing the forecasted temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	Temperature?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** An object containing the patented AccuWeather RealFeel™ temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object also contains a brief description of how warm or cold the temperature actually feels outside. The object may be NULL. */
	RealFeelTemperature?: {
		Phrase?: string | null;
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** An object containing the patented AccuWeather RealFeel™ shade temperature with a rounded value in the specified units, Fahrenheit or Celsius. The object also contains a brief description of how warm or cold the temperature actually feels outside. The object may be NULL. */
	RealFeelTemperatureShade?: {
		Phrase?: string | null;
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** The temperature to which air may be cooled by evaporating water into it at constant pressure until it reaches saturation. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	WetBulbTemperature?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** A temperature value that indicates heat stress on the human body in direct sunlight based on temperature, humidity, wind speed, sun angle, and cloud cover. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	WetBulbGlobeTemperature?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** The temperature at which the humidity in the air will begin to condense on surfaces. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	DewPoint?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** An object containing wind direction and speed information with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
	Wind?: {
		Speed?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Direction?: {
			Degrees?: number | null;
			Localized?: string | null;
			English?: string | null;
		} | null;
	} | null;
	/** An object containing information about the maximum short-burst wind speed with a rounded value in the specified units, Miles per hour or Kilometer per hour. The object may be NULL. */
	WindGust?: {
		Speed?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Direction?: {
			Degrees?: number | null;
			Localized?: string | null;
			English?: string | null;
		} | null;
	} | null;
	/** A measure of water vapor in the air, expressed as a percentage of the amount needed for saturation. */
	RelativeHumidity?: number | null;
	/** A measure of moisture in the air inside a typical heated home, expressed as a percentage of the maximum amount possible at the same temperature. At temperatures above 68°F this is set to the outdoor relative humidity. */
	IndoorRelativeHumidity?: number | null;
	/** An object containing information about visibility distance with a rounded value in the specified units, Miles or Kilometer. The object may be NULL. */
	Visibility?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** An object containing information about the cloud base elevation with a rounded value in the specified units, Feet or Meter. The object may be NULL. */
	Ceiling?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** A numerical value that indicates the sun's measured ultraviolet radiation strength. */
	UVIndex?: number | null;
	/** A decimal value that indicates the sun's measured ultraviolet radiation strength. */
	UVIndexFloat?: number | null;
	/** Text associated with the UVIndex. */
	UVIndexText?: string | null;
	/** A percentage value representing the probability of precipitation. */
	PrecipitationProbability?: number | null;
	/** A percentage value representing the probability of a thunderstorm. */
	ThunderstormProbability?: number | null;
	/** A percentage value representing the probability of rain. */
	RainProbability?: number | null;
	/** A percentage value representing the probability of snow. */
	SnowProbability?: number | null;
	/** A percentage value representing the probability of ice. */
	IceProbability?: number | null;
	/** A measurement of total liquid for the hour. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
	TotalLiquid?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** A measurement of rain for the hour. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
	Rain?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** A measurement of snow for the hour. An object with a rounded value in the specified units, Inch or Centimeter. The object may be NULL. */
	Snow?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** A measurement of ice for the hour. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
	Ice?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** The percentage of cloud cover. */
	CloudCover?: number | null;
	/** Soil water loss by evaporation and plant transpiration. An object with a rounded value in the specified units, Inch or Millimeter. The object may be NULL. */
	Evapotranspiration?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** The sun's electromagnetic radiation (global horizontal irradiance) as measured at the Earth's surface. An object with a rounded value in Watts per square Meter. The object may be NULL. */
	SolarIrradiance?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** An index value that indicates how bright the sunlight will be. Values are returned as a decimal from 0 to 10.00. */
	AccuLumenBrightnessIndex?: number | null;
	/** The temperature combined with wind speed to express how it will feel. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	WindChillTemperature?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** Perceived outdoor temperature from combined air temperature and humidity. Valid in hot conditions (≥80 °F), computed via the NWS Rothfusz 9-term equation. The object contains a rounded value in the specified units, Fahrenheit or Celsius. The object may be NULL. */
	HeatIndex?: {
		UnitType?: number | null;
		Value?: number | null;
		Unit?: string | null;
	} | null;
	/** Link to hourly forecasts on AccuWeather's mobile site for the requested location. */
	MobileLink?: string | null;
	/** Link to hourly forecasts on AccuWeather's free site for the requested location. */
	Link?: string | null;
};

export type AccuweatherCoreAPIImageryMapsEntitiesOpenAPIImageDetails = {
	/** The date/time of the image, displayed in ISO8601 format. */
	Date?: string | null;
	/** The url of the image. */
	Url?: string | null;
};

export type AccuweatherCoreAPIImageryMapsEntitiesOpenAPIMapLinks = {
	/** Link to AccuWeather's mobile site for the requested location. */
	MobileLink?: string | null;
	/** Link to AccuWeather's traditional site for the requested location. */
	Link?: string | null;
	/** An object containing the list of available radar images. Radar images are not available for all locations worldwide at this time. */
	Radar?: {
		/** The resolution of the image. */
		Size?: string | null;
		/** List of image details with links. */
		Images?: Array<AccuweatherCoreAPIImageryMapsEntitiesOpenAPIImageDetails> | null;
	} | null;
	/** An object containing the list of available satellite images. */
	Satellite?: {
		/** The resolution of the image. */
		Size?: string | null;
		/** List of image details with links. */
		Images?: Array<AccuweatherCoreAPIImageryMapsEntitiesOpenAPIImageDetails> | null;
	} | null;
};

export type AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex = {
	/** Name of the index. */
	Name?: string | null;
	/** Numeric id used to identify the specific index. */
	ID?: number | null;
	/** Bit that describes the direction of the index value. When true, the poorest value is 0, best value is 10. When false, the poorest value is 10, best value is 0. */
	Ascending?: boolean | null;
	/** Valid datetime of the index displayed in ISO8601 format: (yyyy-mm-ddThh:mm:ss±hh:mm). */
	LocalDateTime?: string | null;
	/** Valid datetime for the index displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	EpochDateTime?: number | null;
	/** Index value that ranges from 0.0 to 10.0. */
	Value?: number | null;
	/** Level that the index value falls. Categories differ among indices. */
	Category?: string | null;
	/** Level that the index value falls represented by an int. This value can be 1 through 5 and should be used in combination with the ascending flag because it can differ among indices. */
	CategoryValue?: number | null;
	/** Sentence that can be used for display purposes to sum up the index value and category. */
	Text?: string | null;
	/** Link to indices on AccuWeather's mobile site for the requested location. */
	MobileLink?: string | null;
	/** Link to indices on AccuWeather's free site for the requested location. */
	Link?: string | null;
};

export type AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexGroup = {
	/** Name of the index group. */
	Name?: string | null;
	/** Numeric id used to identify a group of related indices. */
	ID?: number | null;
	/** Bit that describes the direction of the index value. When true, the poorest value is 0, best value is 10. When false, the poorest value is 10, best value is 0. */
	Ascending?: boolean | null;
	/** A text value that provides detail about the index group. */
	Description?: string | null;
};

export type AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo = {
	/** Name of the index group. */
	Name?: string | null;
	/** Numeric id used to identify the specific index group. */
	ID?: number | null;
	/** Bit that describes the direction of the index value. When true, the poorest value is 0, best value is 10. When false, the poorest value is 10, best value is 0. */
	Ascending?: boolean | null;
	/** A text value that provides detail about the index group. */
	Description?: string | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea = {
	/** An assigned number to describe the scale of the administrative subdivisions for countries. As the Level number increases, the scale of the subdivision will decrease. Numbers of 10 or greater are reserved for non-political boundaries and should be used independently */
	Level?: number | null;
	/** Administrative Area type displayed in the local dialect set with the language code in the URL. Default is US English (en-us). */
	LocalizedType?: string | null;
	/** Administrative Area type displayed in English. */
	EnglishType?: string | null;
	/** Unique ISO or Microsoft Localization Code for the country that contains the AdministrativeArea. */
	CountryID?: string | null;
	/** Unique administrative area ID */
	ID?: string | null;
	/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
	LocalizedName?: string | null;
	/** Administrative area name displayed in English */
	EnglishName?: string | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPIArea = {
	/** Unique administrative area ID */
	ID?: string | null;
	/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
	LocalizedName?: string | null;
	/** Administrative area name displayed in English */
	EnglishName?: string | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPILocation = {
	/** Official postal code provided by our main location data provider for the requested location */
	PrimaryPostalCode?: string | null;
	/** The object containing the region details */
	Region?: {
		/** Unique administrative area ID */
		ID?: string | null;
		/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Administrative area name displayed in English */
		EnglishName?: string | null;
	} | null;
	/** The object containing the timezone details */
	TimeZone?: {
		/** Official abbreviation code for designated Time Zone */
		Code?: string | null;
		/** Next time that daylight saving time changes */
		NextOffsetChange?: string | null;
		/** Official name of designated Time Zone */
		Name?: string | null;
		/** Number of hours offset from local GMT time */
		GmtOffset?: number | null;
		/** A “true” or “false” verification of whether a location is currently observing Day Light Saving time */
		IsDaylightSaving?: boolean | null;
	} | null;
	/** The object containing the geoposition details */
	GeoPosition?: {
		/** The location elevation compared to the sea level. An object containing a rounded value for Feet and Meter. The object may be NULL. */
		Elevation?: {
			Metric?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
			Imperial?: {
				UnitType?: number | null;
				Value?: number | null;
				Unit?: string | null;
			} | null;
		} | null;
		Latitude?: number | null;
		Longitude?: number | null;
	} | null;
	/** “True” or “false” verification of whether a location is an “alias” or an alternative name or spelling for a requested location */
	IsAlias?: boolean | null;
	/** The object containing the parentcity details. This object will be displayed only if the location is part of a larger metropolitan area or parent city. */
	ParentCity?: {
		/** Parent city location key. */
		Key?: string | null;
		/** Parent city name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Parent city name displayed in English */
		EnglishName?: string | null;
	} | null;
	/** The object containing a list of administrative area details */
	SupplementalAdminAreas?: Array<AccuweatherCoreAPILocationsEntitiesOpenAPISupplementalAdminArea> | null;
	/** Array of location-specific products that are available for this location. Products include Alerts, PremiumAirQuality, AirQuality, MinuteCast, and ForecastConfidence. If no location-specific products are available, the array will be empty. */
	DataSets?: Array<string> | null;
	/** AccuWeather related details about the specific location */
	Details?: {
		/** Unique ID to identify a location. */
		Key?: string | null;
		/** Weather station code of the location. */
		StationCode?: string | null;
		/** GMT offset of the weather station. */
		StationGmtOffset?: number | null;
		/** Temperature and precipitation band map code. */
		BandMap?: string | null;
		/** Source of climatology data for the location. */
		Climo?: string | null;
		/** Local radar code associated with the location. */
		LocalRadar?: string | null;
		/** Media region associated with the location. */
		MediaRegion?: string | null;
		/** Metar station of the location. */
		Metar?: string | null;
		/** City level radar code. */
		NXMetro?: string | null;
		/** State level radar code. */
		NXState?: string | null;
		/** Reported population of the location. */
		Population?: number | null;
		/** Primary warning county code. */
		PrimaryWarningCountyCode?: string | null;
		/** Primary warning zone code. */
		PrimaryWarningZoneCode?: string | null;
		/** Satellite associated with the location. */
		Satellite?: string | null;
		/** Synoptic station associated with the location. */
		Synoptic?: string | null;
		/** Marine station code. */
		MarineStation?: string | null;
		/** GMT offset of the marine station. */
		MarineStationGMTOffset?: number | null;
		/** Code that identifies city or region for video. */
		VideoCode?: string | null;
		/** Country ID/location name/postal code or Country ID/location name/Location Key when the location does not have a postal code. For AccuWeather internal use only. */
		LocationStem?: string | null;
		/** Designated Marketing Area */
		DMA?: {
			/** Numeric id to identify the marketing area. */
			ID?: string | null;
			/** Name of the Designated Marketing Area. */
			EnglishName?: string | null;
		} | null;
		/** Unique number that identifies a display partner for the Designated Marketing Area (DMA). Language dependent. */
		PartnerID?: string | null;
		/** Official sources of data by type */
		Sources?: Array<AccuweatherCoreAPILocationsEntitiesOpenAPISourceElement> | null;
		/** Optimized postal code which may be the postal code of the location or a nearby metropolitan area. May be empty. */
		CanonicalPostalCode?: string | null;
		/** Optimized locationKey which may be the locationKey of the location or a nearby metropolitan area. May be empty. */
		CanonicalLocationKey?: string | null;
	} | null;
	/** Location name as displayed in English */
	EnglishName?: string | null;
	/** Current version of the API */
	Version?: number | null;
	/** Unique ID to search a location */
	Key?: string | null;
	/** Location type such as City, PostalCode, POI or LatLong */
	Type?: string | null;
	/** Number applied to locations set by factors such as population, political importance, and geographic size */
	Rank?: number | null;
	/** Display name in local dialect set with language code in URL. Default is US English (us-en) */
	LocalizedName?: string | null;
	/** THe object containing the country details */
	Country?: {
		/** Unique administrative area ID */
		ID?: string | null;
		/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Administrative area name displayed in English */
		EnglishName?: string | null;
	} | null;
	/** The object containing the amdministrative area details */
	AdministrativeArea?: {
		/** An assigned number to describe the scale of the administrative subdivisions for countries. As the Level number increases, the scale of the subdivision will decrease. Numbers of 10 or greater are reserved for non-political boundaries and should be used independently */
		Level?: number | null;
		/** Administrative Area type displayed in the local dialect set with the language code in the URL. Default is US English (en-us). */
		LocalizedType?: string | null;
		/** Administrative Area type displayed in English. */
		EnglishType?: string | null;
		/** Unique ISO or Microsoft Localization Code for the country that contains the AdministrativeArea. */
		CountryID?: string | null;
		/** Unique administrative area ID */
		ID?: string | null;
		/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Administrative area name displayed in English */
		EnglishName?: string | null;
	} | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase = {
	/** Current version of the API */
	Version?: number | null;
	/** Unique ID to search a location */
	Key?: string | null;
	/** Location type such as City, PostalCode, POI or LatLong */
	Type?: string | null;
	/** Number applied to locations set by factors such as population, political importance, and geographic size */
	Rank?: number | null;
	/** Display name in local dialect set with language code in URL. Default is US English (us-en) */
	LocalizedName?: string | null;
	/** THe object containing the country details */
	Country?: {
		/** Unique administrative area ID */
		ID?: string | null;
		/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Administrative area name displayed in English */
		EnglishName?: string | null;
	} | null;
	/** The object containing the amdministrative area details */
	AdministrativeArea?: {
		/** An assigned number to describe the scale of the administrative subdivisions for countries. As the Level number increases, the scale of the subdivision will decrease. Numbers of 10 or greater are reserved for non-political boundaries and should be used independently */
		Level?: number | null;
		/** Administrative Area type displayed in the local dialect set with the language code in the URL. Default is US English (en-us). */
		LocalizedType?: string | null;
		/** Administrative Area type displayed in English. */
		EnglishType?: string | null;
		/** Unique ISO or Microsoft Localization Code for the country that contains the AdministrativeArea. */
		CountryID?: string | null;
		/** Unique administrative area ID */
		ID?: string | null;
		/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
		LocalizedName?: string | null;
		/** Administrative area name displayed in English */
		EnglishName?: string | null;
	} | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPISourceElement = {
	/** The type of data the source provides. */
	DataType?: string | null;
	/** Name of the data provider. */
	Source?: string | null;
	/** Id associated with the source. Can be used as a key. */
	SourceId?: number | null;
	/** Source URL for the display partner of a Designated Marketing Area (DMA */
	PartnerSourceUrl?: string | null;
};

export type AccuweatherCoreAPILocationsEntitiesOpenAPISupplementalAdminArea = {
	/** An assigned number to describe the scale of the administrative subdivisions for countries. As the Level number increases, the scale of the subdivision will decrease. Numbers of 10 or greater are reserved for non-political boundaries and should be used independently */
	Level?: number | null;
	/** Administrative area name as displayed in local dialect set with language code in the URL. If no language code is selected, the default is English */
	LocalizedName?: string | null;
	/** Administrative area name displayed in English */
	EnglishName?: string | null;
};

export type AccuweatherCoreAPITranslationsEntitiesOpenAPILanguage = {
	/** Unique ID for the language */
	ID?: number | null;
	/** The internal name of the language */
	Name?: string | null;
	/** Display Name (English) of the language */
	DisplayName?: string | null;
	/** The translated name of the language */
	LocalizedName?: string | null;
	/** The culture code for the language */
	ISO?: string | null;
	/** The unique ID for the language type */
	LanguageType?: number | null;
	/** The Microsoft display name of the language */
	MicroSoftName?: string | null;
	/** The Microsoft culture code for the language */
	MicroSoftCode?: string | null;
	TimeStamp?: string | null;
};

export type AccuweatherCoreAPITranslationsEntitiesOpenAPITranslation = {
	/** The culture code for the language to which the phrase is translated */
	LanguageCode?: string | null;
	/** The word or phrase (without spaces) to use as a key for joining the translations */
	PhraseCode?: string | null;
	/** The translated word or phrase */
	Text?: string | null;
	/** The key to use for translation */
	DataCode?: string | null;
};

export type AccuweatherCoreAPITranslationsEntitiesOpenAPITranslationGroup = {
	/** A unique ID (integer) for the translation group */
	ID?: number | null;
	/** The translation group name */
	Name?: string | null;
};

export type AccuweatherCoreAPITropicalCommonEntitiesOpenAPIStormBase = {
	/** The year of origination. */
	year?: number | null;
	/** Basin identifier (AL, EP, SI, NI, CP, NP, SP). */
	basinId?: string | null;
	/** Government depression number. May be NULL. */
	depressionNumber?: number | null;
	/** The name of the depression. */
	name?: string | null;
	/** A boolean flag indicating if the storm has been updated recently. */
	isActive?: boolean | null;
	/** A boolean flag indicating if the storm name had been retired and false if it has not been retired. */
	isRetired?: boolean | null;
	/** A boolean flag indicating when the depression is classified as a subtropical cyclone. */
	isSubtropical?: boolean | null;
	/** The unique depression number associated with a tropical cyclone. Equivalent to depressionId. */
	govId?: number | null;
	/** AccuWeather storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	accuId?: number | null;
	/** ATCF storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	atcfId?: number | null;
	/** Hurdat (hurricane database) storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	hurdatId?: number | null;
	/** A unique identifier in the format BBDDYYYY where BB is the basin code, DD is the depression number, and YYYY is the year. */
	eventKey?: string | null;
	/** Link to the specific government storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	govBaseLink?: string | null;
	/** Link to the specific AccuWeather storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	accuBaseLink?: string | null;
	/** Link to the specific ATCF storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	atcfBaseLink?: string | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIForecastSummary = {
	/** The date and time at which the forecast is valid, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss±hh:mm). */
	validDateTime?: string | null;
	/** The date and time at which the forecast is valid, displayed as the number of seconds that have elapsed since midnight UTC/GMT on January 1, 1970. */
	validEpochDateTime?: number | null;
	/** Datetime the forecast was created, displayed in ISO8601 format. */
	initializedDateTime?: string | null;
	/** Datetime the forecast was created, displayed as the number of seconds that have elapsed since January 1, 1970 (midnight UTC/GMT). */
	epochInitializedDateTime?: number | null;
	/** An object containing the location details. */
	position?: {
		Latitude?: number | null;
		Longitude?: number | null;
	} | null;
	/** An object containing information about the maximum short-burst wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
	maxWindGust?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
	/** An object containing information about the maximum sustained wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
	sustainedWind?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
	/** Storm status, in English, including category values of hurricanes and tropical cyclones. Some examples are: Hurricane – Category 3, Tropical Depression, Tropical Cyclone - Category 1, Depression, and Typhoon. */
	status?: string | null;
	/** The storm status in the requested language. */
	localizedStatus?: string | null;
	/** An object containing information about the forecast window for the storm during the specified time period (not the entire cone). If windowgeometry=true in the request, this object will include geoJSON details for window geometry. */
	window?: {
		/** An object containing the geoposition of the point on the left side of the window at the time of the timeframe (window.endDateTime). */
		left?: {
			Latitude?: number | null;
			Longitude?: number | null;
		} | null;
		/** An object continaing the geoposition of the point on the right side of the window at the end of the timeframe (window.endDateTime). */
		right?: {
			Latitude?: number | null;
			Longitude?: number | null;
		} | null;
	} | null;
	/** A list of objects containing wind radii information. */
	windRadiiSummary?: Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIWindRadiiSummary> | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPILandmarkReference = {
	/** The landmark name, in English. */
	landmark?: string | null;
	/** An object containing information about the storm's direction of travel. */
	direction?: {
		/** Direction of movmement in azimuth degrees. May be NULL. */
		degrees?: number | null;
		/** Direction abbreviated in English. */
		english?: string | null;
	} | null;
	/** An object containing distance to the landmark. */
	range?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIPositionSummary = {
	/** The date and time at which the forecast is valid, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss±hh:mm). */
	validDateTime?: string | null;
	/** The date and time at which the forecast is valid, displayed as the number of seconds that have elapsed since midnight UTC/GMT on January 1, 1970. */
	validEpochDateTime?: number | null;
	/** An object containing the location details. */
	position?: {
		Latitude?: number | null;
		Longitude?: number | null;
	} | null;
	/** An object containing information about the maximum short-burst wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
	maxWindGust?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
	/** An object containing information about the maximum sustained wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
	sustainedWind?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
	/** An object containing information about the measured air pressure at ground level with a rounded value for Inches of Mercury and Millibar. The object may be NULL. */
	minimumPressure?: {
		Metric?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
		Imperial?: {
			UnitType?: number | null;
			Value?: number | null;
			Unit?: string | null;
		} | null;
	} | null;
	/** An object containing information about the depression movement. */
	movement?: {
		Speed?: {
			metric?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
			imperial?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
		} | null;
		Direction?: {
			Degrees?: number | null;
			Localized?: string | null;
			English?: string | null;
		} | null;
	} | null;
	/** Storm status, in English, including category values of hurricanes and tropical cyclones. Some examples are: Hurricane – Category 3, Tropical Depression, Tropical Cyclone - Category 1, Depression, and Typhoon. */
	status?: string | null;
	/** The storm status in the requested language. */
	localizedStatus?: string | null;
	/** A boolean flag indicating when the depression is classified as a subtropical cyclone. */
	isSubtropical?: boolean | null;
	/** The name of the depression. */
	name?: string | null;
	/** A boolean value determining if the storm could be tropical. */
	hasTropicalPotential?: boolean | null;
	/** A boolean value describing if the storm is post tropical. */
	isPostTropical?: boolean | null;
	/** A list of objects containing details of surrounding landmarks. */
	landmarkReferences?: Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPILandmarkReference> | null;
	/** A list of objects containing containing wind radii information. */
	windRadiiSummary?: Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIWindRadiiSummary> | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIRadiusSector = {
	/** Bearing, in degrees, of the beginning of the quadrant. */
	beginBearing?: number | null;
	/** Bearing, in degrees, of the end of the quadrant. */
	endBearing?: number | null;
	/** The radius of the quadrant, in nautical miles. */
	range?: number | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIStorm = {
	/** AccuWeather storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	accuId?: number | null;
	/** Automated Tropical Cyclone Forecasting (ATCF) storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	atcfId?: number | null;
	/** An object containing information about the total length of time the storm lasted. Only available after the storm has ended. */
	duration?: {
		/** The date and time at which the storm began in ISO 8601 format (yyyy-mm-ddThh:mm:ss+hh:mm). */
		startDateTime?: string | null;
		/** The date and time at which the storm began as a count of the number of seconds that had elapsed since midnight on January 1st, 1970 UTC/GMT. */
		startEpochDateTime?: number | null;
		/** The date and time at which the storm ended in ISO 8601 format (yyyy-mm-ddThh:mm:ss+hh:mm). */
		endDateTime?: string | null;
		/** The date and time at which the storm ended as a count of the number of seconds that had elapsed since midnight on January 1st, 1970 UTC/GMT. */
		endEpochDateTime?: number | null;
	} | null;
	/** An object containing information about the storm's maximum strength. */
	peakIntensity?: {
		/** The date and time at which the peak intensity was observed, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss+hh:mm). */
		validDateTime?: string | null;
		/** The date and time at which the peak intensity was observed, displayed as a count of the number of seconds that have elapsed since midnight on January 1st, 1970 UTC/GMT. */
		validEpochDateTime?: number | null;
		/** Storm status, in English, including category values of hurricanes and tropical cyclones. Some examples are: Hurricane – Category 3, Tropical Depression, Tropical Cyclone - Category 1, Depression, and Typhoon. */
		status?: string | null;
		/** The storm status in the requested language. */
		localizedStatus?: string | null;
		/** An object containing the location details. */
		position?: {
			Latitude?: number | null;
			Longitude?: number | null;
		} | null;
		/** An object containing information about the maximum sustained wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
		sustainedWind?: {
			metric?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
			imperial?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
		} | null;
	} | null;
	/** The list of impact polygon types. */
	ImpactPolygonTypes?: Array<string> | null;
	/** Link to the specific AccuWeather storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	accuBaseLink?: string | null;
	/** The year of origination. */
	year?: number | null;
	/** Basin identifier (AL, EP, SI, NI, CP, NP, SP). */
	basinId?: string | null;
	/** Government depression number. May be NULL. */
	depressionNumber?: number | null;
	/** The name of the depression. */
	name?: string | null;
	/** A boolean flag indicating if the storm has been updated recently. */
	isActive?: boolean | null;
	/** A boolean flag indicating if the storm name had been retired and false if it has not been retired. */
	isRetired?: boolean | null;
	/** A boolean flag indicating when the depression is classified as a subtropical cyclone. */
	isSubtropical?: boolean | null;
	/** The unique depression number associated with a tropical cyclone. Equivalent to depressionId. */
	govId?: number | null;
	/** Hurdat (hurricane database) storm ID. May be NULL. If NULL, this parameter will not be displayed. */
	hurdatId?: number | null;
	/** A unique identifier in the format BBDDYYYY where BB is the basin code, DD is the depression number, and YYYY is the year. */
	eventKey?: string | null;
	/** Link to the specific government storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	govBaseLink?: string | null;
	/** Link to the specific ATCF storm URL. May be NULL. If NULL, this parameter will not be displayed. */
	atcfBaseLink?: string | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIStormStatus = {
	/** Basin identifier (NP, SP, NI, SI, AL, EP). */
	basin?: string | null;
	/** Storm status, in English, including category values of hurricanes and tropical cyclones. Some examples are: Hurricane – Category 3, Tropical Depression, Tropical Cyclone - Category 1, Depression, and Typhoon. */
	status?: string | null;
	/** An object containing the Maximum and Minimum sustained wind associated with the storm. */
	sustainedWinds?: {
		/** An object containing information about the minimum sustained wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
		minimum?: {
			metric?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
			imperial?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
		} | null;
		/** An object containing information about the maximum sustained wind speed with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
		maximum?: {
			metric?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
			imperial?: {
				value?: number | null;
				unit?: string | null;
				unitType?: number | null;
			} | null;
		} | null;
	} | null;
};

export type AccuweatherCoreAPITropicalGovEntitiesOpenAPIWindRadiiSummary = {
	/** The date and time at which the wind radii summary data is valid, displayed in ISO 8601 format (yyyy-mm-ddThh:mm:ss±hh:mm). */
	validDateTime?: string | null;
	/** The date and time at which the wind radii summary data is valid, displayed as the number of seconds that have elapsed since midnight UTC/GMT on January 1, 1970. */
	validEpochDateTime?: number | null;
	/** An object containing wind speed associated with the radiusSectorData with a rounded value for Miles per hour and Kilometer per hour. The object may be NULL. */
	windSpeed?: {
		metric?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
		imperial?: {
			value?: number | null;
			unit?: string | null;
			unitType?: number | null;
		} | null;
	} | null;
	/** A list of objects containing the information needed to plot wind radius quadrants. Bearing 0–90 = NE quadrant; 90–180 = SE quadrant; 180–270 = SW quadrant; 270–360 = NW quadrant. */
	radiusSectorData?: Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIRadiusSector> | null;
	/** An object containing GeoJSON information that describes the outline of the wind radius quadrants. Displayed when radiigeometry=true in request and the following wind conditions are met: Tropical storm force winds (34 knots), Storm force winds (50 knots), Hurricane force winds (64 knots). */
	radiiGeometry?: AccuweatherJsonValue | null;
};

export type AccuweatherLightningAPILightningEntitiesFeature1AccuWeatherAPILightningEntitiesLightningObservationAccuWeatherAPILightningVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** A string that describes the object data set following. */
		type?: string | null;
		/** An object that contains location data about the lightning strike in question. */
		geometry?: {
			/** A string that describes the location data following. */
			type?: string | null;
			/** An array that contains geolocation data for the lightning strike. */
			coordinates?: Array<number> | null;
		} | null;
		/** An object that contains general metadata about the lightning strike. */
		properties?: {
			/** A unique code used to identify the lightning strike. */
			id?: string | null;
			/** The date and time at which the lightning strike was observed, reported in the UTC timezone regardless of location. */
			date?: string | null;
			/** An integer that identifies the lightning strike data source. Possible values are: 84—GOES East GLM; 85—GOES West GLM; 86—AccuLightning Network. */
			sourceId?: number | null;
			/** A code that identifies the type of lightning strike. Possible values are: ic—intra-cloud (cloud-to-cloud); cg—cloud-to-ground; ""—missing or not applicable. */
			strikeType?: string | null;
			/** The lightning strike's amperage. A positive (+) polarity value indicates a positively-charged cloud-to-ground strike, which is typically more energetic and can be more destructive. A negative (-) polarity value indicates a negatively-charged cloud-to-ground strike, which is the most common type… */
			peakCurrent?: number | null;
		} | null;
	};

export type AccuweatherLightningAPILightningEntitiesForecastLightning = {
	/** The latitude of the location for which the lightning forecast is being provided. */
	latitude?: number | null;
	/** The longitude of the location for which the lightning forecast is being provided. */
	longitude?: number | null;
	/** The date and time when the lightning forecast was initialized. */
	initDateTime?: string | null;
	/** A list of lightning forecast data points, each containing a date and the probability of lightning occurring at that time. */
	forecasts?: Array<AccuweatherLightningAPILightningEntitiesForecastLightningProbability> | null;
};

export type AccuweatherLightningAPILightningEntitiesForecastLightningProbability =
	{
		/** The date and time for which the lightning forecast is being provided. */
		startDateTime?: string | null;
		/** The date and time for which the lightning forecast is being provided, expressed as a Unix timestamp (number of seconds since January 1, 1970). */
		startEpochTime?: number | null;
		/** The probability of lightning occurring at the specified date and time, expressed as a percentage. */
		probability?: number | null;
	};

export type AccuweatherLightningAPILightningEntitiesHistoricalLightning = {
	/** An integer that indicates which set of results are displayed. Results are returned in sets of 5000. Offset=0 indicates the first set of 5000 results, Offset=1 indicates the second set of 5000 results, etc. */
	pageCount?: number | null;
	/** An integer that indicates that total number of lightning strikes available with this query. */
	totalCount?: number | null;
	/** An integer that indicates that total number of lightning strikes returned with this query. */
	resultsCount?: number | null;
	/** An object that contains an overview of the lightning strike results included with this response. */
	lightningSummary?: {
		/** A count of the total positively-charged lightning strikes included with this response. */
		positiveStrikes?: number | null;
		/** A count of the total negatively-charged lightning strikes included with this response. */
		negativeStrikes?: number | null;
		/** A count of the total intracloud (IC) lightning strikes included with this response. */
		icStrikes?: number | null;
		/** A count of the total cloud-to-ground (CG) lightning strikes included with this response. */
		cgStrikes?: number | null;
		/** An object that contains information about the lightning strike which occurred nearest to the search center indicated by q in the query string. */
		closestStrike?: {
			/** A string that describes the array following. */
			type?: string | null;
			/** An array that contains all lightning strike data for the specified time and location. */
			features?: Array<AccuweatherLightningAPILightningEntitiesFeature1AccuWeatherAPILightningEntitiesLightningObservationAccuWeatherAPILightningVersion1000CultureNeutralPublicKeyTokenNull> | null;
		} | null;
	} | null;
	/** An object that contains information about each individual lightning strike. */
	lightningStrikes?: {
		/** A string that describes the array following. */
		type?: string | null;
		/** An array that contains all lightning strike data for the specified time and location. */
		features?: Array<AccuweatherLightningAPILightningEntitiesFeature1AccuWeatherAPILightningEntitiesLightningObservationAccuWeatherAPILightningVersion1000CultureNeutralPublicKeyTokenNull> | null;
	} | null;
};

export type AccuweatherLightningAPILightningEntitiesLightningObservationGeoJson =
	{
		/** A string that describes the array following. */
		type?: string | null;
		/** An array that contains all lightning strike data for the specified time and location. */
		features?: Array<AccuweatherLightningAPILightningEntitiesFeature1AccuWeatherAPILightningEntitiesLightningObservationAccuWeatherAPILightningVersion1000CultureNeutralPublicKeyTokenNull> | null;
	};

export type AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPIDbzColor = {
	/** The precipitation type. */
	Type?: string | null;
	/** A unit that represents precipitation intensity in weather radar. */
	Dbz?: number | null;
	/** Red component of the RGB value. */
	Red?: number | null;
	/** Green component of the RGB value. */
	Green?: number | null;
	/** Blue component of the RGB value. */
	Blue?: number | null;
	/** The hexadecimal color value. */
	Hex?: string | null;
};

export type AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPISegmentSummary =
	{
		/** The first minute to which the summary applies. */
		StartMinute?: number | null;
		/** The last minute to which the summary applies. */
		EndMinute?: number | null;
		/** The number of minutes for which the summary applies. */
		CountMinute?: number | null;
		/** Templated summary for one minute. */
		MinuteText?: string | null;
		/** Templated summary for multiple minutes. */
		MinutesText?: string | null;
		/** The precipitation type. */
		Type?: string | null;
		/** The unique ID associated to the precipitation type. */
		TypeId?: number | null;
		/** Summary phrase for the next 120 minutes, for use in limited-space locations. Phrase length is approximately 15 characters. */
		WidgetPhrase?: string | null;
		/** Short summary phrase for the next 120 minutes. Phrase length is approximately 25 characters. */
		ShortPhrase?: string | null;
		/** Summary phrase for the next 120 minutes. Phrase length is approximately 60 characters. */
		BriefPhrase?: string | null;
		/** Long summary phrase for the next 120 minutes. Phrase length is 60+ characters. */
		LongPhrase?: string | null;
		/** Standard AccuWeather icon code representing the forecast. */
		IconCode?: number | null;
	};

export type AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPISimplifiedDbzColor =
	{
		/** The precipitation type. */
		Type?: string | null;
		/** Key that specifies the threshold value. Along with Precipitation type, can be used to determine the simplified color. If Dbz is zero, not present in the response. */
		Threshold?: string | null;
		/** A unit that represents the start of precipitation intensity in weather radar. */
		StartDbz?: number | null;
		/** A unit that represents the end of precipitation intensity in weather radar. */
		EndDbz?: number | null;
		/** Red component of the RGB value. */
		Red?: number | null;
		/** Green component of the RGB value. */
		Green?: number | null;
		/** Blue component of the RGB value. */
		Blue?: number | null;
		/** The hexadecimal color value. */
		Hex?: string | null;
	};

export type AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPITruncatedMinuteForecast =
	{
		/** Phrase summaries for the entire forecast period. */
		Summary?: {
			/** Summary phrase for the next 120 minutes. Phrase length is approximately 60 characters. */
			Phrase?: string | null;
			/** The precipitation type. */
			Type?: string | null;
			/** The unique ID associated to the precipitation type. */
			TypeId?: number | null;
		} | null;
		/** Summary information for each interval in the forecast. */
		Summaries?: Array<AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPISegmentSummary> | null;
		/** Link to minute forecasts on AccuWeather's mobile site for the requested location. */
		MobileLink?: string | null;
		/** Link to minute forecasts on AccuWeather's free site for the requested location. */
		Link?: string | null;
	};

export type AccuweatherOperationInputs = {
	'adminAreas.get': {
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'adminAreas.list': {
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'adminAreas.listByCountry': {
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'adminAreas.search': {
		/** A string that indicates a free-form query to search. */
		q?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'adminAreas.searchByCountry': {
		/** A string that indicates a free-form query to search. */
		q?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'alarms.list10Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'alarms.list15Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'alarms.list1Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'alarms.list5Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'alerts.list': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'cities.autocomplete': {
		/** A string that indicates a partial city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.autocompleteByCountry': {
		/** A string that indicates a partial city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.listNeighbors': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: number;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.listTop100': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.listTop150': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.listTop50': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.listTopByRegion': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode: string;
		/** A unique ID that designates a specific language. */
		languageID?: number;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'cities.lookupIp': {
		/** A string that indicates an ip address to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'cities.search': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'cities.searchByArea': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'cities.searchByCoordinates': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value indicating whether or not return only locations with the highest rank. Large cities have higher rank than the neighborhoods within them, so toplevel=true delivers a more generic location result. (Example: 40.73,-74.00 returns Greenwich Village, NY when toplevel=false. If… */
		topLevel?: boolean;
	};
	'cities.searchByCountry': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'cities.translate': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'cities.translateByArea': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'cities.translateByCountry': {
		/** A string that indicates a city name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'countries.get': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'countries.list': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'countries.listByRegion': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'currentConditions.get': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include photos representing the requested location and current weather. */
		getPhotos?: boolean;
	};
	'currentConditions.listPast24Hours': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include photos representing the requested location and current weather. */
		getPhotos?: boolean;
	};
	'currentConditions.listRecent': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include photos representing the requested location and current weather. */
		getPhotos?: boolean;
	};
	'currentConditions.listTopCities': {
		/** A numerical value representing the amount of results to be returned. */
		listLength: 50 | 100 | 150;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'dailyForecasts.get10Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
	};
	'dailyForecasts.get15Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
	};
	'dailyForecasts.get1Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
	};
	'dailyForecasts.get5Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
	};
	'dailyForecasts.get7Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
	};
	'dailyIndices.get10Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get10DayByGroup': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get10DayByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get15Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get15DayByGroup': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get15DayByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get1Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get1DayByGroup': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get1DayByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get5Day': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get5DayByGroup': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.get5DayByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'dailyIndices.getGroup': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value representing a group of related indices. More information can be found <a href="/documentation/index-categories">here</a>. */
		groupID: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'dailyIndices.getType': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'dailyIndices.listGroups': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'dailyIndices.listTypes': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'hourlyForecasts.get120Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyForecasts.get12Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyForecasts.get1Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyForecasts.get24Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyForecasts.get72Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether to return the data in metric units (true) or imperial units (false). More information can be found <a href="/documentation/unit-types">here</a>. */
		metric?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get120Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get120HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get12Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get12HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get1Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get1HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get240Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get240HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get24Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get24HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get360Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get360HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get72Hour': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID?: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.get72HourByType': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A boolean value that specifies whether or not filter the results by a group of related indices. */
		groups?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'hourlyIndices.getType': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A numerical value used to identify a specific index. More information can be found <a href="/documentation/indices">here</a>. */
		indexID: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'hourlyIndices.listTypes': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'imagery.getRadar1024By1024': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'imagery.getRadar480By480': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'imagery.getRadar640By480': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'lightning.getForecast': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
	};
	'lightning.listHistorical': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** The starting date-time value for search results in ISO 8601 format (yyyy-mm-ddThh:mm:ss+hh:mm). */
		startDate: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 5000. Offset=0 will return the first 5000 results, Offset=1 will return the second 5000 results, etc. */
		offset: number;
		/** The distance, in miles, from the center of the search area to the circle's outer edge. The maximum radius is 60 miles. */
		distanceRadius: number;
		/** A code to filter by lightning strike type. Valid values are: intra-cloud (cloud-to-cloud): ic; cloud-to-ground: cg. */
		strikeType?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'lightning.listInBounds': {
		/** The northwestern-most corner of the bounding box. Provide the coordinates as latitude,longitude in decimal format. */
		upperLeft: string;
		/** The southeastern-most corner of the bounding box. Provide the coordinates as latitude,longitude in decimal format. */
		lowerRight: string;
		/** The total amount of time, in minutes, for which lightning strike data will be returned. Available timespans are 5, 15, 30, 60, and 120. */
		timeInterval: 5 | 15 | 30 | 60 | 120;
		/** A numerical value representing the first result to return. Results will be returned in sets of 5000. Offset=0 will return the first 5000 results, Offset=1 will return the second 5000 results, etc. */
		offset?: number;
	};
	'lightning.listNearPoint': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** The distance, in miles, from the center of the search area to the circle's outer edge. The maximum radius is 60 miles. */
		distanceRadius?: number;
		/** The total amount of time, in minutes, for which lightning strike data will be returned. Available timespans are 5, 15, 30, 60, and 120. */
		timeInterval: 5 | 15 | 30 | 60 | 120;
	};
	'locations.autocomplete': {
		/** A string that indicates a partial city or point of interest name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'locations.autocompleteByCountry': {
		/** A string that indicates a partial city or point of interest name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'locations.get': {
		/** A unique ID that designates a specific location. More information can be found <a href="/documentation/location-keys">here</a>. */
		locationKey: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'locations.search': {
		/** A string that indicates a city name or point of interest to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'locations.searchByArea': {
		/** A string that indicates a city name or point of interest to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'locations.searchByCoordinates': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value indicating whether or not return only locations with the highest rank. Large cities have higher rank than the neighborhoods within them, so toplevel=true delivers a more generic location result. (Example: 40.73,-74.00 returns Greenwich Village, NY when toplevel=false. If… */
		topLevel?: boolean;
	};
	'locations.searchByCountry': {
		/** A string that indicates a city name or point of interest to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A numerical value representing the first result to return. Results will be returned in sets of 25. Offset=0 will return the first 25 results, Offset=1 will return the second 25 results, etc. */
		offset?: number;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A numerical value indicating the mode of alias searching (0=Always, 1=Never, 2=No Official Match). No official match indicates an alias could be returned if no official location could be found. */
		alias?: 0 | 1 | 2;
	};
	'minutecast.get': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'minutecast.listColorBands': {
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'minutecast.listColors': {
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'pointsOfInterest.autocomplete': {
		/** A string that indicates a partial point of interest name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'pointsOfInterest.autocompleteByCountry': {
		/** A string that indicates a partial point of interest name to search by. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A boolean indicating whether or not to include alias location results. */
		includeAliases?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'pointsOfInterest.search': {
		/** A string that indicates a point of interest to search by. */
		q: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the type of POIs to include. */
		type?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to search translated locations. */
		allLanguages?: boolean;
	};
	'pointsOfInterest.searchByArea': {
		/** A string that indicates a point of interest to search by. */
		q: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode: string;
		/** A string that indicates the type of POIs to include. */
		type?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to search translated locations. */
		allLanguages?: boolean;
	};
	'pointsOfInterest.searchByCoordinates': {
		/** A string that identifies the central location from which to search. Provide the coordinates as latitude,longitude in decimal format. */
		q: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value indicating whether or not return only locations with the highest rank. Large cities have higher rank than the neighborhoods within them, so toplevel=true delivers a more generic location result. (Example: 40.73,-74.00 returns Greenwich Village, NY when toplevel=false. If… */
		topLevel?: boolean;
	};
	'pointsOfInterest.searchByCountry': {
		/** A string that indicates a point of interest to search by. */
		q: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A unique ID that designates a specific administrative area. More information can be found <a href="/documentation/administrative-areas">here</a>. */
		adminCode?: string;
		/** A string that indicates the type of POIs to include. */
		type?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to search translated locations. */
		allLanguages?: boolean;
	};
	'postalCodes.search': {
		/** A string that indicates a postal code to search by. */
		q: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'postalCodes.searchByCountry': {
		/** A string that indicates a postal code to search by. */
		q: string;
		/** A unique ISO or Microsoft Localization Code for a specific country. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		countryCode: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'regions.get': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'regions.list': {
		/** A unique ID that designates a specific region. More information can be found <a href="/documentation/regions-and-countries">here</a>. */
		regionCode?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'storms.getActive': {
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A numerical ID that matches the depression ID. */
		govId: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'storms.getCurrentPosition': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A numerical ID that matches the depression ID. */
		govId: number;
		/** A boolean value that specifies whether or not to include landmark-specific information. */
		includeLandmarks?: boolean;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include wind radii summary data. */
		radiiGeometry?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
	};
	'storms.getHistorical': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A numerical ID that matches the depression ID. */
		govId: number;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		language?: string;
	};
	'storms.listActive': {
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'storms.listActiveByBasin': {
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'storms.listForecasts': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A numerical ID that matches the depression ID. */
		govId: number;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include window geometry data. */
		windowGeometry?: boolean;
		/** A boolean value that specifies whether or not to include wind radii summary data. */
		radiiGeometry?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
	};
	'storms.listHistorical': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
	};
	'storms.listHistoricalByBasin': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
	};
	'storms.listPositions': {
		/** A numerical value indicating the four digit year. */
		year: number;
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A numerical ID that matches the depression ID. */
		govId: number;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
		/** A boolean value that specifies whether or not to include landmark-specific information. */
		includeLandmarks?: boolean;
		/** A boolean value that specifies whether or not to include wind radii summary data. */
		radiiGeometry?: boolean;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
	};
	'storms.listStatuses': {
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'storms.listStatusesByBasin': {
		/** A unique ID that designates a specific basin (NP, CP, SP, EP, NI, SI, AL). */
		basin: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
		/** A boolean value that specifies whether or not to include extended information. */
		details?: boolean;
	};
	'translations.getGroup': {
		/** A numerical value representing a group of related translations. */
		groupID: number;
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'translations.getLanguageByCode': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		languageCode: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'translations.getLanguageById': {
		/** A unique ID that designates a specific language. */
		languageID: number;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'translations.listGroups': {
		/** A string that indicates the language in which to return the response. More information can be found <a href="/documentation/languages-localizations">here</a>. */
		language?: string;
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
	'translations.listLanguages': {
		/** A string value that specifies what type of format to provide the response. */
		format?: string;
	};
};

export type AccuweatherOperationOutputs = {
	'adminAreas.get': AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea;
	'adminAreas.list': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea>;
	'adminAreas.listByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea>;
	'adminAreas.search': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea>;
	'adminAreas.searchByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIAdministrativeArea>;
	'alarms.list10Day': Array<AccuweatherCoreAPIAlarmsEntitiesOpenAPIDailyAlarm>;
	'alarms.list15Day': Array<AccuweatherCoreAPIAlarmsEntitiesOpenAPIDailyAlarm>;
	'alarms.list1Day': Array<AccuweatherCoreAPIAlarmsEntitiesOpenAPIDailyAlarm>;
	'alarms.list5Day': Array<AccuweatherCoreAPIAlarmsEntitiesOpenAPIDailyAlarm>;
	'alerts.list': Array<AccuweatherCoreAPIAlertsEntitiesOpenAPIGlobalAlert>;
	'cities.autocomplete': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'cities.autocompleteByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'cities.listNeighbors': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.listTop100': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.listTop150': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.listTop50': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.listTopByRegion': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.lookupIp': AccuweatherCoreAPILocationsEntitiesOpenAPILocation;
	'cities.search': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.searchByArea': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.searchByCoordinates': AccuweatherCoreAPILocationsEntitiesOpenAPILocation;
	'cities.searchByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.translate': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.translateByArea': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'cities.translateByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'countries.get': AccuweatherCoreAPILocationsEntitiesOpenAPIArea;
	'countries.list': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIArea>;
	'countries.listByRegion': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIArea>;
	'currentConditions.get': Array<AccuweatherCoreAPICurrentConditionsEntitiesOpenAPICurrentConditions>;
	'currentConditions.listPast24Hours': Array<AccuweatherCoreAPICurrentConditionsEntitiesOpenAPICurrentConditions>;
	'currentConditions.listRecent': Array<AccuweatherCoreAPICurrentConditionsEntitiesOpenAPICurrentConditions>;
	'currentConditions.listTopCities': Array<AccuweatherCoreAPICurrentConditionsEntitiesOpenAPITopCityCurrentConditions>;
	'dailyForecasts.get10Day': AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary;
	'dailyForecasts.get15Day': AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary;
	'dailyForecasts.get1Day': AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary;
	'dailyForecasts.get5Day': AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary;
	'dailyForecasts.get7Day': AccuweatherCoreAPIForecastsDailyEntitiesOpenAPIDailyForecastSummary;
	'dailyIndices.get10Day': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get10DayByGroup': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get10DayByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get15Day': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get15DayByGroup': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get15DayByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get1Day': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get1DayByGroup': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get1DayByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get5Day': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get5DayByGroup': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.get5DayByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'dailyIndices.getGroup': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo>;
	'dailyIndices.getType': AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo;
	'dailyIndices.listGroups': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexGroup>;
	'dailyIndices.listTypes': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo>;
	'hourlyForecasts.get120Hour': Array<AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast>;
	'hourlyForecasts.get12Hour': Array<AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast>;
	'hourlyForecasts.get1Hour': Array<AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast>;
	'hourlyForecasts.get24Hour': Array<AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast>;
	'hourlyForecasts.get72Hour': Array<AccuweatherCoreAPIForecastsHourlyEntitiesOpenAPIHourlyForecast>;
	'hourlyIndices.get120Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get120HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get12Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get12HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get1Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get1HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get240Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get240HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get24Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get24HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get360Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get360HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get72Hour': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.get72HourByType': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndex>;
	'hourlyIndices.getType': AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo;
	'hourlyIndices.listTypes': Array<AccuweatherCoreAPIIndicesEntitiesOpenAPIIndexInfo>;
	'imagery.getRadar1024By1024': AccuweatherCoreAPIImageryMapsEntitiesOpenAPIMapLinks;
	'imagery.getRadar480By480': AccuweatherCoreAPIImageryMapsEntitiesOpenAPIMapLinks;
	'imagery.getRadar640By480': AccuweatherCoreAPIImageryMapsEntitiesOpenAPIMapLinks;
	'lightning.getForecast': AccuweatherLightningAPILightningEntitiesForecastLightning;
	'lightning.listHistorical': AccuweatherLightningAPILightningEntitiesHistoricalLightning;
	'lightning.listInBounds': AccuweatherLightningAPILightningEntitiesLightningObservationGeoJson;
	'lightning.listNearPoint': AccuweatherLightningAPILightningEntitiesLightningObservationGeoJson;
	'locations.autocomplete': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'locations.autocompleteByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'locations.get': AccuweatherCoreAPILocationsEntitiesOpenAPILocation;
	'locations.search': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'locations.searchByArea': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'locations.searchByCoordinates': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'locations.searchByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'minutecast.get': AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPITruncatedMinuteForecast;
	'minutecast.listColorBands': Array<AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPISimplifiedDbzColor>;
	'minutecast.listColors': Array<AccuweatherMinutecastAPIForecastsMinuteEntitiesOpenAPIDbzColor>;
	'pointsOfInterest.autocomplete': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'pointsOfInterest.autocompleteByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocationBase>;
	'pointsOfInterest.search': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'pointsOfInterest.searchByArea': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'pointsOfInterest.searchByCoordinates': AccuweatherCoreAPILocationsEntitiesOpenAPILocation | null;
	'pointsOfInterest.searchByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'postalCodes.search': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'postalCodes.searchByCountry': Array<AccuweatherCoreAPILocationsEntitiesOpenAPILocation>;
	'regions.get': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIArea>;
	'regions.list': Array<AccuweatherCoreAPILocationsEntitiesOpenAPIArea>;
	'storms.getActive': AccuweatherCoreAPITropicalCommonEntitiesOpenAPIStormBase | null;
	'storms.getCurrentPosition': AccuweatherCoreAPITropicalGovEntitiesOpenAPIPositionSummary;
	'storms.getHistorical': AccuweatherCoreAPITropicalGovEntitiesOpenAPIStorm;
	'storms.listActive': Array<AccuweatherCoreAPITropicalCommonEntitiesOpenAPIStormBase>;
	'storms.listActiveByBasin': Array<AccuweatherCoreAPITropicalCommonEntitiesOpenAPIStormBase>;
	'storms.listForecasts': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIForecastSummary> | null;
	'storms.listHistorical': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIStorm>;
	'storms.listHistoricalByBasin': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIStorm>;
	'storms.listPositions': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIPositionSummary>;
	'storms.listStatuses': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIStormStatus>;
	'storms.listStatusesByBasin': Array<AccuweatherCoreAPITropicalGovEntitiesOpenAPIStormStatus>;
	'translations.getGroup': Array<AccuweatherCoreAPITranslationsEntitiesOpenAPITranslation>;
	'translations.getLanguageByCode': number;
	'translations.getLanguageById': string;
	'translations.listGroups': Array<AccuweatherCoreAPITranslationsEntitiesOpenAPITranslationGroup>;
	'translations.listLanguages': Array<AccuweatherCoreAPITranslationsEntitiesOpenAPILanguage>;
};
