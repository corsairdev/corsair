// Generated from DeepL's OpenAPI spec (https://developers.deepl.com/api-reference/openapi.json,
// fetched 2026-12-08); deepl-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type DeepLJsonValue =
	| null
	| boolean
	| number
	| string
	| DeepLJsonValue[]
	| { [key: string]: DeepLJsonValue | undefined };

export const DEEPL_OPERATION_IDS = [
	'admin.getAnalytics',
	'admin.getLanguagePairAnalytics',
	'admin.listCustomTagAnalytics',
	'bilingualGlossaries.create',
	'bilingualGlossaries.delete',
	'bilingualGlossaries.get',
	'bilingualGlossaries.getEntries',
	'bilingualGlossaries.list',
	'developerKeys.create',
	'developerKeys.deactivate',
	'developerKeys.list',
	'developerKeys.rename',
	'developerKeys.setUsageLimits',
	'documents.download',
	'documents.getStatus',
	'documents.translate',
	'exampleDocuments.delete',
	'exampleDocuments.get',
	'exampleDocuments.getJob',
	'exampleDocuments.list',
	'exampleDocuments.startImport',
	'glossaries.create',
	'glossaries.delete',
	'glossaries.deleteDictionary',
	'glossaries.get',
	'glossaries.getEntries',
	'glossaries.list',
	'glossaries.replaceDictionary',
	'glossaries.update',
	'languages.list',
	'languages.listResources',
	'qualityEvaluations.get',
	'spokenTerms.create',
	'spokenTerms.delete',
	'spokenTerms.deleteList',
	'spokenTerms.get',
	'spokenTerms.getEntries',
	'spokenTerms.list',
	'spokenTerms.replaceList',
	'spokenTerms.update',
	'styleProfiles.create',
	'styleProfiles.delete',
	'styleProfiles.get',
	'styleProfiles.list',
	'styleProfiles.update',
	'styleRules.create',
	'styleRules.createInstruction',
	'styleRules.delete',
	'styleRules.deleteInstruction',
	'styleRules.get',
	'styleRules.getInstruction',
	'styleRules.list',
	'styleRules.update',
	'styleRules.updateConfiguredRules',
	'styleRules.updateInstruction',
	'text.correct',
	'text.rephrase',
	'text.translate',
	'translationMemories.delete',
	'translationMemories.get',
	'translationMemories.getJob',
	'translationMemories.list',
	'translationMemories.listSegments',
	'translationMemories.startExport',
	'translationMemories.startImport',
	'usage.get',
	'voice.createRealtimeSession',
	'voice.reconnect',
] as const;

export type DeepLOperationId = (typeof DEEPL_OPERATION_IDS)[number];

/** API key ID. Consists of two valid GUIDs separated by a colon. */
export type DeepLApiKeyIdInput = string;

/** API key label. The default value is `DeepL API Key`. */
export type DeepLApiKeyLabelInput = string;

/** Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume characters. Setting the limit to `null` disables… */
export type DeepLApiKeyUsageCharactersInput = number;

/** Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds. Setting the limit to `null` disables the limit, effectively allowing… */
export type DeepLApiKeyUsageSpeechToSpeechMillisecondsInput = number;

/** Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds. Setting the limit to `null` disables the limit, effectively allowing… */
export type DeepLApiKeyUsageSpeechToTextMillisecondsInput = number;

/** The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages. */
export type DeepLConfiguredRulesInput = {
	dates_and_times?: {
		/** Formatting options for Calendar Era */
		calendar_era?: 'use_bc_and_ad' | 'use_bce_and_ce';
		/** Formatting options for Centuries */
		centuries?:
			| 'spell_out'
			| 'use_arabic_numerals'
			| 'use_numerals'
			| 'use_roman_numerals';
		/** Formatting options for Date Format */
		date_format?:
			| 'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months'
			| 'use_dd_period_mm_period_yyyy'
			| 'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months'
			| 'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days'
			| 'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days'
			| 'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days'
			| 'use_dd_slash_mm_slash_yyyy'
			| 'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months'
			| 'use_dd_space_spelled_out_month_space_yyyy'
			| 'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month'
			| 'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month'
			| 'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days'
			| 'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_\u516c\u5143\u524d_or_\u516c\u5143\u540e_with_arabic_numerals_in_parentheses'
			| 'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months'
			| 'use_numerals_only_with_leading_zero_for_single_digits'
			| 'use_numerals_only_without_leading_zero_for_single_digits'
			| 'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month'
			| 'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days'
			| 'use_traditional_calendar_system_with_chinese_numbers'
			| 'use_yyyy_chinese_word_\u5e74_mm_chinese_word_\u6708_dd_chinese_word_\u65e5_with_chinese_numbers'
			| 'use_yyyy_chinese_word_\u5e74_mm_chinese_word_\u6708_dd_chinese_word_\u65e5_without_leading_zero_for_single_digit_months_and_days'
			| 'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months'
			| 'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months'
			| 'use_yyyy_korean word_\ub144_space_mm_korean word_\uc6d4_space_dd_korean word_\uc77c_without_leading_zero_for_single_digit_days_and_months'
			| 'use_yyyy_period_mm_period_dd'
			| 'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months'
			| 'use_yyyy_slash_mm_slash_dd'
			| 'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months';
		/** Formatting options for Dates In Numerical Form */
		dates_in_numerical_form?:
			| 'use_dd_hyphen_mm_hyphen_yyyy'
			| 'use_dd_period_mm_period_yyyy'
			| 'use_dd_slash_mm_slash_yyyy';
		/** Formatting options for Decades */
		decades?:
			| 'spell_out'
			| 'use_apostrophe_yy'
			| 'use_yy_for_20th_century_but_yyyy_for_other_centuries'
			| 'use_yy_without_apostrophe'
			| 'use_yyyy';
		/** Formatting options for Hours Minutes Seconds Separator */
		hours_minutes_seconds_separator?: 'use_colon' | 'use_period';
		/** Formatting options for Hours Minutes Separator */
		hours_minutes_separator?:
			| 'use_colon_without_spaces'
			| 'use_letter_h_with_regular_space_on_either_side'
			| 'use_letter_h_without_spaces';
		/** Formatting options for Midnight In Numerals */
		midnight_in_numerals?: 'use_00_00' | 'use_24_00';
		/** Formatting options for Single Digit Days And Months */
		single_digit_days_and_months?:
			| 'do_not_use_leading_zero'
			| 'use_leading_zero';
		/** Formatting options for Single Digit Hours */
		single_digit_hours?: 'do_not_use_leading_zero' | 'use_leading_zero';
		/** Formatting options for Time Format */
		time_format?:
			| 'spell_out_time_in_words'
			| 'use_12_hour_clock_and_do_not_specify_morning_or_evening'
			| 'use_12_hour_clock_and_lowercase_am_or_pm_with_periods'
			| 'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
			| 'use_12_hour_clock_and_lowercase_am_or_pm_without_periods'
			| 'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
			| 'use_12_hour_clock_and_specify_morning_or_evening'
			| 'use_12_hour_clock_and_uppercase_am_or_pm_with_periods'
			| 'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
			| 'use_12_hour_clock_and_uppercase_am_or_pm_without_periods'
			| 'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
			| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals'
			| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals_with_chinese_word_\u70b9_for_hours'
			| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals_with_chinese_words_\u65f6_and_\u5206_for_hours_and_minutes'
			| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_chinese_numbers_with_chinese_words_\u65f6_and_\u5206_for_hours_and_minutes'
			| 'use_12_hour_clock_with_arabic_numerals_and_colon'
			| 'use_12_hour_clock_with_korean_words_\uc2dc_and_\ubd84'
			| 'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods'
			| 'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods'
			| 'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces'
			| 'use_24_hour_clock'
			| 'use_24_hour_clock_with_arabic_numerals_and_colon'
			| 'use_24_hour_clock_with_colon_as_separator'
			| 'use_24_hour_clock_with_korean_words_\uc2dc_and_\ubd84'
			| 'use_24_hour_clock_with_period_as_separator'
			| 'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours'
			| 'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours'
			| 'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours'
			| 'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours'
			| 'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only';
		/** Formatting options for Writing Dates */
		writing_dates?:
			| 'use_dd_space_spelled_out_month_space_yyyy'
			| 'use_numerals';
		/** Formatting options for Years */
		years?:
			| 'use_apostrophe_yy'
			| 'use_common_era'
			| 'use_japanese_imperial_era'
			| 'use_yyyy';
	};
	formatting?: {
		/** Formatting options for Email Address Format */
		email_address_format?:
			| 'place_domain_in_parentheses'
			| 'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets'
			| 'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side'
			| 'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side'
			| 'replace_at_symbol_with_english_word_at_with_space_on_either_side'
			| 'use_standard_format';
		/** Formatting options for Phone Number Country Code Format */
		phone_number_country_code_format?:
			| 'use_00_before_country_code'
			| 'use_plus_sign_before_country_code';
		/** Formatting options for Phone Number Format */
		phone_number_format?:
			| 'do_not_use_spaces'
			| 'do_not_use_spaces_or_special_characters_between_digits_of_phone_number'
			| 'keep_original_format'
			| 'place_area_code_in_parentheses_followed_by_space'
			| 'separate_area_code_and_phone_number_with_slash'
			| 'separate_area_code_and_phone_number_with_space'
			| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens'
			| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods'
			| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces'
			| 'use_north_american_numbering_plan_format'
			| 'use_space_after_country_code';
		/** Formatting options for Space Between Arabic Numerals And Unit */
		space_between_arabic_numerals_and_unit?: 'do_not_use';
		/** Formatting options for Space Between Chinese And English */
		space_between_chinese_and_english?: 'do_not_use';
		/** Formatting options for Space Between Chinese Characters And Arabic Numerals */
		space_between_chinese_characters_and_arabic_numerals?: 'do_not_use';
	};
	numbers?: {
		/** Formatting options for Approximate Numbers */
		approximate_numbers?: 'use_kanji_numbers';
		/** Formatting options for Currency Format */
		currency_format?:
			| 'spell_out'
			| 'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space'
			| 'spell_out_currency_name_followed_by_amount_in_chinese'
			| 'use_amount_followed_by_currency_symbol_without_space'
			| 'use_amount_followed_by_space_then_currency_symbol'
			| 'use_amount_followed_by_space_then_iso_code'
			| 'use_amount_followed_by_space_then_spell_out_currency_name'
			| 'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase'
			| 'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space'
			| 'use_amount_followed_by_spelled_out_currency_name_without_space'
			| 'use_currency_symbol_but_spell_out_if_no_symbol_exists'
			| 'use_currency_symbol_but_use_iso_code_if_no_symbol_exists'
			| 'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space'
			| 'use_currency_symbol_followed_by_amount_without_space'
			| 'use_currency_symbol_followed_by_space_then_amount'
			| 'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals'
			| 'use_full_width_currency_symbol_followed_by_amount_without_space'
			| 'use_half_width_currency_symbol_followed_by_amount_without_space'
			| 'use_half_width_currency_symbol_followed_by_space_then_amount'
			| 'use_iso_code'
			| 'use_iso_code_followed_by_space_then_amount'
			| 'use_iso_code_followed_by_space_then_amount_in_arabic_numerals';
		/** Formatting options for Decimal Numbers Less Than One */
		decimal_numbers_less_than_one?: 'always_use_0_before_decimal_separator';
		/** Formatting options for Decimal Separator */
		decimal_separator?:
			| 'use_comma_and_do_not_use_thousands_separator'
			| 'use_comma_as_decimal_separator'
			| 'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations'
			| 'use_period_and_do_not_use_thousands_separator'
			| 'use_period_as_decimal_separator';
		/** Formatting options for Dimensions Separator */
		dimensions_separator?:
			| 'use_multiplication_sign_between_dimensions_with_space_on_either_side'
			| 'use_multiplication_sign_between_dimensions_without_space_on_either_side'
			| 'use_x_between_dimensions_with_space_on_either_side'
			| 'use_x_between_dimensions_without_space_on_either_side';
		/** Formatting options for Equation Formula Reference */
		equation_formula_reference?: 'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text';
		/** Formatting options for Kanji Numbers */
		kanji_numbers?: 'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings';
		/** Formatting options for Large Number Format */
		large_number_format?:
			| 'always_use_arabic_numerals'
			| 'spell_out_large_numbers'
			| 'use_abbreviations_for_large_numbers'
			| 'use_chinese_characters_for_ten_thousands_and_hundred_millions'
			| 'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years'
			| 'use_kanji_for_trillions_hundred_millions_and_ten_thousands'
			| 'use_korean_words_\ub9cc_\uc5b5_\uc870_with_space'
			| 'use_korean_words_\ub9cc_\uc5b5_\uc870_without_space';
		/** Formatting options for Large Sums Of Money */
		large_sums_of_money?:
			| 'spell_out_italian_words_milione_and_miliardo'
			| 'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo';
		/** Formatting options for Large Sums Of Money Format */
		large_sums_of_money_format?:
			| 'use_amount_followed_by_abbreviation_for_million_or_billion_without_space'
			| 'use_amount_followed_by_space_then_abbreviation_for_million_or_billion'
			| 'use_amount_followed_by_space_then_english_word_million_or_billion';
		/** Formatting options for List Of Measurements With Units */
		list_of_measurements_with_units?: 'repeat_unit_for_each_measurement_in_list';
		/** Formatting options for Mathematical Expression Spacing */
		mathematical_expression_spacing?: 'use_space_between_elements_of_mathematical_expression_or_equation';
		/** Formatting options for Number Format */
		number_format?: 'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator';
		/** Formatting options for Number Separator */
		number_separator?:
			| 'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value'
			| 'use_chinese_comma_to_separate_numbers_in_abbreviations';
		/** Formatting options for Numbers Of 5 Digits Or More */
		numbers_of_5_digits_or_more?:
			| 'use_comma_as_decimal_separator_and_period_as_thousands_separator'
			| 'use_comma_as_decimal_separator_and_space_as_thousands_separator'
			| 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations'
			| 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations'
			| 'use_period_as_decimal_separator_and_comma_as_thousands_separator'
			| 'use_period_as_decimal_separator_and_space_as_thousands_separator';
		/** Formatting options for Numbers Up To 4 Digits */
		numbers_up_to_4_digits?:
			| 'use_comma_as_decimal_separator_and_period_as_thousands_separator'
			| 'use_comma_as_decimal_separator_and_space_as_thousands_separator'
			| 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations'
			| 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations'
			| 'use_period_as_decimal_separator_and_comma_as_thousands_separator'
			| 'use_period_as_decimal_separator_and_space_as_thousands_separator';
		/** Formatting options for Percentage Format */
		percentage_format?:
			| 'use_arabic_numerals_followed_by_percent_symbol_without_space'
			| 'use_chinese_numbers_followed_by_chinese_word_\u767e\u5206\u4e4b'
			| 'use_numerals_followed_by_full_width_percent_symbol_without_space'
			| 'use_numerals_followed_by_japanese_word_\u30d1\u30fc\u30bb\u30f3\u30c8_without_space'
			| 'use_numerals_followed_by_korean_word_\ud37c\uc13c\ud2b8'
			| 'use_numerals_followed_by_percent_symbol'
			| 'use_numerals_followed_by_space_then_german_word_prozent'
			| 'use_numerals_followed_by_space_then_half_width_percent_symbol'
			| 'use_numerals_followed_by_space_then_italian_word_per_cento'
			| 'use_numerals_followed_by_space_then_italian_word_percento'
			| 'use_numerals_followed_by_space_then_korean_word_\ud37c\uc13c\ud2b8'
			| 'use_numerals_followed_by_space_then_percent_symbol'
			| 'use_numerals_followed_by_space_then_spell_out_per_cent'
			| 'use_numerals_followed_by_space_then_spell_out_percent'
			| 'use_spanish_word_por_cien'
			| 'use_spanish_word_por_ciento';
		/** Formatting options for Reference To Symbol */
		reference_to_symbol?: 'spell_out_symbol_name_followed_by_symbol_in_parentheses';
		/** Formatting options for Spelling Out Units */
		spelling_out_units?:
			| 'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral'
			| 'always_abbreviate_units_of_measure'
			| 'always_spell_out_units_of_measure'
			| 'spell_out_units_in_korean'
			| 'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral'
			| 'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji'
			| 'use_si_symbols'
			| 'use_unit_symbols';
		/** Formatting options for Temperature Format */
		temperature_format?:
			| 'spell_out_unit'
			| 'spell_out_unit_followed_by_numerals_then_korean_word_\ub3c4'
			| 'use_arabic_numerals_followed_by_space_then_spell_out_unit'
			| 'use_arabic_numerals_followed_by_unit_symbol_without_space'
			| 'use_arabic_numerals_then_spell_out_unit'
			| 'use_chinese_numbers_then_spell_out_unit'
			| 'use_italian_word_grado_and_do_not_specify_temperature_scale'
			| 'use_numerals_followed_by_japanese_word_\u5ea6_without_space'
			| 'use_numerals_followed_by_korean_word_\ub3c4'
			| 'use_numerals_followed_by_space_then_spell_out_unit'
			| 'use_numerals_followed_by_space_then_unit_symbol'
			| 'use_numerals_followed_by_unit_symbol_without_space'
			| 'use_spanish_word_grado_and_do_not_specify_temperature_scale';
		/** Formatting options for Thousands Separator */
		thousands_separator?:
			| 'do_not_use'
			| 'do_not_use_thousands_separator'
			| 'use_comma'
			| 'use_comma_to_separate_large_numbers_into_units_of_three'
			| 'use_period'
			| 'use_period_as_thousands_separator'
			| 'use_space'
			| 'use_space_as_thousands_separator'
			| 'use_space_to_separate_large_numbers_into_units_of_three'
			| 'use_straight_apostrophe_as_thousands_separator';
		/** Formatting options for Units Of Measure Spacing */
		units_of_measure_spacing?:
			| 'do_not_use_space_between_numeral_and_unit_of_measure'
			| 'use_space_between_numeral_and_unit_of_measure';
		/** Formatting options for Use Of Hiragana And Kanji */
		use_of_hiragana_and_kanji?: 'use_hiragana_japanese_word_\u304b\u6240_or_\u304b\u6708_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_\u7b87\u6240_or_\u7b87\u6708_when_using_kanji_numbers';
		/** Formatting options for Writing Numbers */
		writing_numbers?:
			| 'always_use_kanji_numbers'
			| 'use_arabic_numerals'
			| 'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural'
			| 'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural';
		/** Formatting options for Zero Format */
		zero_format?:
			| 'use_chinese_word_\u3007_for_numbering'
			| 'use_chinese_word_\u96f6_for_measurement';
	};
	punctuation?: {
		/** Formatting options for Abbreviations */
		abbreviations?:
			| 'do_not_separate_abbreviated_words'
			| 'separate_each_abbreviated_word_with_period_and_space'
			| 'separate_each_abbreviated_word_with_period_without_space'
			| 'separate_each_abbreviated_word_with_space_without_period';
		/** Formatting options for Acronyms */
		acronyms?: 'do_not_use_periods';
		/** Formatting options for Ampersand Abbreviation Spacing */
		ampersand_abbreviation_spacing?:
			| 'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation'
			| 'use_spaces_before_and_after_ampersand_as_part_of_abbreviation';
		/** Formatting options for Ampersand Usage */
		ampersand_usage?:
			| 'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations'
			| 'use_full_width_ampersand'
			| 'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations'
			| 'use_half_width_ampersand';
		/** Formatting options for Apostrophe */
		apostrophe?: 'use_curly_apostrophes' | 'use_straight_apostrophes';
		/** Formatting options for Bracket */
		bracket?:
			| 'use_hexagonal_brackets'
			| 'use_lenticular_brackets'
			| 'use_parentheses'
			| 'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period';
		/** Formatting options for Chinese Mixed With English */
		chinese_mixed_with_english?:
			| 'do_not_place_english_in_quotation_marks'
			| 'place_english_in_quotation_marks';
		/** Formatting options for Colon */
		colon?: 'use_full_width_colon' | 'use_half_width_colon';
		/** Formatting options for Colon Between Hours And Minutes Or Chapters And Verses */
		colon_between_hours_and_minutes_or_chapters_and_verses?: 'do_not_use_space_before_or_after_colon';
		/** Formatting options for Colon In Heading */
		colon_in_heading?: 'use_space_after_colon_not_before';
		/** Formatting options for Colon To Replace Versus Or To */
		colon_to_replace_versus_or_to?: 'do_not_use_space_before_or_after_colon';
		/** Formatting options for Comma After Conjunctive Adverbs */
		comma_after_conjunctive_adverbs?: 'do_not_use' | 'use';
		/** Formatting options for Comma After I E And E G */
		comma_after_i_e_and_e_g?: 'do_not_use' | 'use';
		/** Formatting options for Comma After Short Introductory Phrase */
		comma_after_short_introductory_phrase?: 'do_not_use' | 'use';
		/** Formatting options for Comma And Semicolon */
		comma_and_semicolon?:
			| 'use_comma_between_clauses'
			| 'use_semicolon_between_clauses';
		/** Formatting options for Corner Bracket And Periods */
		corner_bracket_and_periods?: 'add_period_after_closing_corner_bracket_at_end_of_sentence';
		/** Formatting options for Corner Brackets And Periods */
		corner_brackets_and_periods?: 'do_not_add_period_before_closing_corner_bracket_when_sentence_continues';
		/** Formatting options for Dash */
		dash?: 'use_em_dash' | 'use_hyphen' | 'use_tilde';
		/** Formatting options for Ellipsis */
		ellipsis?:
			| 'use_ellipsis_character'
			| 'use_one_ellipsis_character'
			| 'use_six_dots_at_the_bottom'
			| 'use_six_dots_in_the_center'
			| 'use_three_dots_at_the_bottom'
			| 'use_three_dots_in_the_center'
			| 'use_three_ellipsis_characters'
			| 'use_three_periods'
			| 'use_three_periods_without_spaces'
			| 'use_three_spaced_periods'
			| 'use_two_ellipsis_characters';
		/** Formatting options for Em Dash */
		em_dash?: 'use_double_em_dash';
		/** Formatting options for Emphasis */
		emphasis?: 'use_double_corner_brackets';
		/** Formatting options for Exclamation Marks */
		exclamation_marks?: 'do_not_use';
		/** Formatting options for Explanatory Note Indicator */
		explanatory_note_indicator?: 'use_double_em_dash' | 'use_parentheses';
		/** Formatting options for Full Sentence In Round Brackets */
		full_sentence_in_round_brackets?: 'add_period_before_closing_round_bracket';
		/** Formatting options for Highlighting Specific Expressions */
		highlighting_specific_expressions?:
			| 'use_single_curly_quotation_marks'
			| 'use_single_straight_quotation_marks';
		/** Formatting options for Japanese Reference Materials */
		japanese_reference_materials?: 'use_double_corner_brackets';
		/** Formatting options for Parentheses For Supplementary Information */
		parentheses_for_supplementary_information?: 'use_parentheses_without_space_on_either_side';
		/** Formatting options for Passage Of Time And Movement Between Locations */
		passage_of_time_and_movement_between_locations?: 'use_double_em_dash';
		/** Formatting options for Periods And Commas */
		periods_and_commas?:
			| 'use_full_width_japanese_periods_and_full_width_japanese_commas'
			| 'use_full_width_japanese_periods_and_full_width_non_japanese_commas'
			| 'use_full_width_non_japanese_periods_and_full_width_japanese_commas'
			| 'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas';
		/** Formatting options for Periods In Academic Degrees */
		periods_in_academic_degrees?: 'do_not_use' | 'use';
		/** Formatting options for Periods In Direct Quotes */
		periods_in_direct_quotes?: 'do_not_use' | 'use';
		/** Formatting options for Periods In Uppercase Initialisms And Acronyms */
		periods_in_uppercase_initialisms_and_acronyms?: 'do_not_use';
		/** Formatting options for Plus Sign Usage */
		plus_sign_usage?: 'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun';
		/** Formatting options for Possessives Of Proper Names Ending In S Style */
		possessives_of_proper_names_ending_in_s_style?:
			| 'add_apostrophe_only'
			| 'add_apostrophe_s';
		/** Formatting options for Quotation Mark */
		quotation_mark?:
			| 'use_curly_quotation_marks'
			| 'use_double_curly_quotation_marks'
			| 'use_double_straight_quotation_marks'
			| 'use_guillemets'
			| 'use_straight_quotation_marks';
		/** Formatting options for Quotation Mark And Apostrophe */
		quotation_mark_and_apostrophe?:
			| 'use_curly_quotation_marks_and_apostrophes'
			| 'use_double_and_single_curly_quotation_marks_and_curly_apostrophes'
			| 'use_double_and_single_straight_quotation_marks_and_straight_apostrophes'
			| 'use_guillemets_and_curly_apostrophes'
			| 'use_guillemets_and_straight_apostrophes'
			| 'use_straight_quotation_marks_and_apostrophes';
		/** Formatting options for Quotation Style */
		quotation_style?:
			| 'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations'
			| 'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations'
			| 'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations'
			| 'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations'
			| 'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations'
			| 'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations'
			| 'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations'
			| 'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations'
			| 'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations'
			| 'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations'
			| 'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations'
			| 'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations'
			| 'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations';
		/** Formatting options for Range Indicator */
		range_indicator?:
			| 'use_en_dash_with_spaces'
			| 'use_en_dash_without_space_on_either_side'
			| 'use_en_dash_without_spaces'
			| 'use_english_word_to'
			| 'use_full_width_dash'
			| 'use_full_width_wave_dash'
			| 'use_german_word_bis'
			| 'use_half_width_dash'
			| 'use_hyphen'
			| 'use_hyphen_with_space_on_either_side'
			| 'use_hyphen_with_spaces'
			| 'use_hyphen_without_space_on_either_side'
			| 'use_hyphen_without_spaces'
			| 'use_italian_words_da_a'
			| 'use_japanese_word_\u304b\u3089'
			| 'use_korean_words_\ubd80\ud130_\uae4c\uc9c0'
			| 'use_spanish_words_de_a'
			| 'use_tilde';
		/** Formatting options for Related Phrases Indicator */
		related_phrases_indicator?: 'use_comma' | 'use_hyphen' | 'use_middle_dot';
		/** Formatting options for Round Brackets */
		round_brackets?:
			| 'use_full_width_round_brackets'
			| 'use_half_width_round_brackets';
		/** Formatting options for Salutation */
		salutation?:
			| 'do_not_use_comma_after_salutation_capitalize_following_word'
			| 'use_colon_after_salutation'
			| 'use_comma_after_salutation'
			| 'use_exclamation_mark_after_salutation';
		/** Formatting options for Sentence Break Indicator */
		sentence_break_indicator?:
			| 'use_em_dash_with_space_on_either_side'
			| 'use_em_dash_without_space_on_either_side'
			| 'use_en_dash_with_space_on_either_side';
		/** Formatting options for Serial Comma */
		serial_comma?:
			| 'do_not_use'
			| 'do_not_use_serial_comma_when_using_chinese_comma'
			| 'use'
			| 'use_serial_comma_when_using_comma';
		/** Formatting options for Setting Off Non Quoted Phrases */
		setting_off_non_quoted_phrases?:
			| 'use_full_width_quotation_marks'
			| 'use_half_width_quotation_marks';
		/** Formatting options for Slash */
		slash?:
			| 'do_not_use_spaces_before_and_after_slashes'
			| 'use_spaces_before_and_after_slashes'
			| 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash'
			| 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash';
		/** Formatting options for Slash Usage */
		slash_usage?: 'do_not_use_slash_to_symbolize_english_word_or';
		/** Formatting options for Spacing And Punctuation */
		spacing_and_punctuation?: 'do_not_use_space' | 'use_regular_space';
		/** Formatting options for Text In Round Brackets Referring To Previous Sentence */
		text_in_round_brackets_referring_to_previous_sentence?:
			| 'add_period_after_closing_round_bracket'
			| 'add_period_before_closing_round_bracket';
		/** Formatting options for Text In Round Brackets Supplementing Preceding Text */
		text_in_round_brackets_supplementing_preceding_text?: 'add_period_after_closing_round_bracket';
		/** Formatting options for Titles Of Books And Newspapers */
		titles_of_books_and_newspapers?:
			| 'use_double_angle_brackets'
			| 'use_double_corner_brackets'
			| 'use_double_straight_quotation_marks';
		/** Formatting options for Titles Of Creative Works Trade Names Laws And Regulations */
		titles_of_creative_works_trade_names_laws_and_regulations?:
			| 'use_single_angle_brackets'
			| 'use_single_corner_brackets'
			| 'use_single_straight_quotation_marks';
		/** Formatting options for Uppercase Acronyms */
		uppercase_acronyms?: 'do_not_use_spaces' | 'use_spaces';
	};
	spelling_and_grammar?: {
		/** Formatting options for Abbreviating French Word Numero */
		abbreviating_french_word_numero?:
			| 'abbreviate_as_n_then_degree_symbol'
			| 'abbreviate_as_n_then_o_in_superscript'
			| 'abbreviate_as_no';
		/** Formatting options for Abbreviation Usage */
		abbreviation_usage?:
			| 'do_not_use_abbreviations'
			| 'do_not_use_abbreviations_unless_necessary'
			| 'use_abbreviations'
			| 'use_abbreviations_as_needed';
		/** Formatting options for Accents And Cedillas */
		accents_and_cedillas?:
			| 'do_not_use_on_capital_letters'
			| 'never_use'
			| 'use_even_on_capital_letters';
		/** Formatting options for Accents In Verbs Conjugated Like French Word Céder */
		'accents_in_verbs_conjugated_like_french_word_c\u00e9der'?:
			| 'use_acute_accent'
			| 'use_grave_accent';
		/** Formatting options for Accents With Subject Verb Inversion */
		accents_with_subject_verb_inversion?:
			| 'use_acute_accent'
			| 'use_grave_accent';
		/** Formatting options for Active Passive Voice */
		active_passive_voice?:
			| 'use_active_voice_if_subject_is_prominent_and_agent_is_clear'
			| 'use_active_voice_to_describe_operations_with_user_as_subject'
			| 'use_active_voice_unless_agent_is_unknown_or_irrelevant'
			| 'use_passive_voice_as_needed'
			| 'use_passive_voice_for_automatic_operations_from_user_perspective'
			| 'use_passive_voice_if_agent_is_unknown_or_irrelevant';
		/** Formatting options for All Caps */
		all_caps?:
			| 'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns'
			| 'do_not_use_all_caps_except_for_acronyms_or_brand_names';
		/** Formatting options for Complete Sentences */
		complete_sentences?: 'always_write_complete_sentences';
		/** Formatting options for Compound Nouns */
		compound_nouns?: 'write_as_one_word' | 'write_with_hyphen';
		/** Formatting options for Conjunctions */
		conjunctions?: 'never_start_sentence_with_coordinating_conjunction';
		/** Formatting options for Contractions */
		contractions?:
			| 'do_not_use_contractions'
			| 'use_contractions'
			| 'use_contractions_but_avoid_negative_contractions';
		/** Formatting options for Established Loanwords */
		established_loanwords?:
			| 'use_as_is'
			| 'use_native_or_sino_korean_equivalents';
		/** Formatting options for Eszett */
		eszett?: 'replace_eszett_with_ss';
		/** Formatting options for Foreign Word Translation */
		foreign_word_translation?:
			| 'use_equivalent_expressions_in_chinese'
			| 'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names'
			| 'use_literal_translation'
			| 'use_localized_names_for_brands_with_official_chinese_translations'
			| 'use_mixture_of_transliteration_and_translation'
			| 'use_transliteration';
		/** Formatting options for French Verbs Ending In Eler And Eter */
		french_verbs_ending_in_eler_and_eter?:
			| 'transcribe_open_e_sound_by_doubling_next_consonant'
			| 'transcribe_open_e_sound_with_grave_accent';
		/** Formatting options for I And U With Circumflex Accents */
		i_and_u_with_circumflex_accents?:
			| 'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones'
			| 'use_circumflex_accents';
		/** Formatting options for Informal Address Pronouns */
		informal_address_pronouns?:
			| 'capitalize_informal_address_pronouns'
			| 'do_not_capitalize_informal_address_pronouns';
		/** Formatting options for Latin Abbreviations */
		latin_abbreviations?: 'do_not_use_latin_abbreviations';
		/** Formatting options for Passive Voice */
		passive_voice?: 'avoid_passive_voice_when_agent_is_known';
		/** Formatting options for Past Participle Of French Word Laisser Followed By Infinitive */
		past_participle_of_french_word_laisser_followed_by_infinitive?:
			| 'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb'
			| 'use_invariable_form_french_word_laiss\u00e9';
		/** Formatting options for Personal Titles */
		personal_titles?: 'abbreviate' | 'do_not_abbreviate';
		/** Formatting options for Pluralizing Foreign Words */
		pluralizing_foreign_words?:
			| 'use_french_spelling_rules'
			| 'use_original_language_spelling';
		/** Formatting options for Quotation Modification */
		quotation_modification?:
			| 'do_not_modify_text_in_quotation_marks'
			| 'modify_text_in_quotation_marks_according_to_custom_rules';
		/** Formatting options for Spanish Word Solo */
		spanish_word_solo?:
			| 'never_use_acute_accent'
			| 'use_acute_accent_when_used_as_adverb';
		/** Formatting options for Special Characters */
		special_characters?: 'never_use_symbols';
		/** Formatting options for Spelled Out Numbers */
		spelled_out_numbers?:
			| 'use_hyphens'
			| 'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et';
		/** Formatting options for Umlauts */
		umlauts?: 'replace_umlauts_with_ae_oe_ue';
		/** Formatting options for Unestablished Loanwords */
		unestablished_loanwords?:
			| 'paraphrase_in_korean'
			| 'use_as_is'
			| 'use_as_is_with_explanation_in_parentheses';
	};
	style_and_tone?: {
		/** Formatting options for Abbreviations */
		abbreviations?:
			| 'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily'
			| 'use_abbreviations_and_symbols';
		/** Formatting options for Addressing Non Binary People */
		addressing_non_binary_people?:
			| 'use_spanish_word_elle'
			| 'use_spanish_word_ellx';
		/** Formatting options for Addressing The Reader */
		addressing_the_reader?:
			| 'use_formal_french_word_vous'
			| 'use_formal_italian_word_lei'
			| 'use_informal_french_word_tu'
			| 'use_informal_italian_word_tu';
		/** Formatting options for Anglicisms */
		anglicisms?: 'avoid_anglicisms_when_there_is_a_french_equivalent';
		/** Formatting options for Binary Representation Of Gender */
		binary_representation_of_gender?:
			| 'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used'
			| 'replace_binary_representations_of_gender_with_gender_neutral_language'
			| 'use_neutral_pronouns';
		/** Formatting options for Complex Sentences */
		complex_sentences?: 'avoid_unnecessarily_complex_sentences';
		/** Formatting options for Country Names */
		country_names?: 'use_long_form' | 'use_short_form';
		/** Formatting options for Declarative Endings */
		declarative_endings?:
			| 'mix_hapsho_and_haeyo_styles'
			| 'use_hae_style'
			| 'use_haeyo_style'
			| 'use_hapsho_style'
			| 'use_hara_style';
		/** Formatting options for Default First Person Pronoun */
		default_first_person_pronoun?:
			| 'do_not_use_first_person_pronouns'
			| 'omit_first_person_subject_when_clear_from_context'
			| 'use_first_person_pronouns';
		/** Formatting options for Default Second Person Pronoun */
		default_second_person_pronoun?:
			| 'do_not_use_second_person_pronouns'
			| 'use_second_person_pronouns';
		/** Formatting options for Directional Language */
		directional_language?: 'do_not_use_directional_language';
		/** Formatting options for Double Negatives */
		double_negatives?: 'do_not_use_double_negatives' | 'use_double_negatives';
		/** Formatting options for Formality */
		formality?: 'use_casual_tone' | 'use_formal_tone';
		/** Formatting options for Gender Neutral Language Readability */
		gender_neutral_language_readability?: 'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability';
		/** Formatting options for Gender Unspecified */
		gender_unspecified?:
			| 'use_both_masculine_and_feminine_forms'
			| 'use_gender_neutral_terms'
			| 'use_masculine_form_only'
			| 'use_middle_dots'
			| 'use_parentheses'
			| 'use_periods';
		/** Formatting options for Gender Unspecified Or Mixed */
		gender_unspecified_or_mixed?:
			| 'use_both_feminine_and_masculine_forms'
			| 'use_feminine_form_only'
			| 'use_inclusive_nouns_and_adjectives'
			| 'use_masculine_form_only'
			| 'use_neutral_nouns_and_adjectives';
		/** Formatting options for Idioms Colloquialisms And Culture Specific References */
		idioms_colloquialisms_and_culture_specific_references?: 'do_not_use';
		/** Formatting options for Inflected Words Masculine Noun Agreement */
		inflected_words_masculine_noun_agreement?: 'place_masculine_nouns_closest_to_inflected_words';
		/** Formatting options for Instructions Style */
		instructions_style?:
			| 'use_imperative'
			| 'use_indicative'
			| 'use_infinitive'
			| 'use_modal_verbs'
			| 'use_passive_voice';
		/** Formatting options for Mixing Styles */
		mixing_styles?: 'do_not_mix_desu_masu_style_and_dearu_style';
		/** Formatting options for Modal Verbs */
		modal_verbs?: 'avoid_modal_verbs';
		/** Formatting options for Personal Vs Impersonal Style */
		personal_vs_impersonal_style?:
			| 'use_impersonal_style'
			| 'use_personal_style';
		/** Formatting options for Positive Vs Negative Language */
		positive_vs_negative_language?: 'use_positive_language';
		/** Formatting options for Proximity Agreement */
		proximity_agreement?: 'use';
		/** Formatting options for Reader Action Required */
		reader_action_required?: 'use_you_must_when_action_is_required_from_reader';
		/** Formatting options for Redundant Introductory Phrases */
		redundant_introductory_phrases?:
			| 'avoid_redundant_introductory_phrases'
			| 'do_not_use_redundant_phrases_that_refer_to_current_text';
		/** Formatting options for Redundant Phrases */
		redundant_phrases?:
			| 'avoid_relativizing_and_redundant_phrases'
			| 'do_not_use_redundant_phrases';
		/** Formatting options for Referring To Non Binary People */
		referring_to_non_binary_people?: 'use_the_singular_and_plural_schwa';
		/** Formatting options for Short Vs Long Words */
		short_vs_long_words?: 'use_short_words';
		/** Formatting options for Simple Words And Sentences */
		simple_words_and_sentences?: 'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech';
		/** Formatting options for Text Position References */
		text_position_references?: 'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead';
		/** Formatting options for Tone */
		tone?:
			| 'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability'
			| 'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression';
		/** Formatting options for Verbal Vs Nominal Style */
		verbal_vs_nominal_style?: 'use_nominal_style' | 'use_verbal_style';
	};
	vocabulary?: {
		/** Formatting options for Abbreviations */
		abbreviations?: 'write_original_term_then_abbreviation_and_explanation';
		/** Formatting options for Loanwords */
		loanwords?:
			| 'add_explanation_to_loanword_if_difficult_to_rephrase'
			| 'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible'
			| 'rephrase_loanword_with_another_expression_if_not_established'
			| 'use_loanword_as_is_if_well_established';
	};
};

/** Additional context that can influence a translation but is not translated itself. Characters included in the `context` parameter will not be counted toward billing. */
export type DeepLContextInput = string;

/** A unique ID assigned to an example document. */
export type DeepLExampleDocumentIdInput = string;

/** Sets whether the translated text should lean towards formal or informal language. This feature is only available for certain target languages. Setting this parameter with a target language that does not support formality will fail, unless one of the `prefer_...` options are used. Possible… */
export type DeepLFormalityInput =
	| 'default'
	| 'more'
	| 'less'
	| 'prefer_more'
	| 'prefer_less';

/** A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms. */
export type DeepLGlossaryDictionaryInput = {
	source_lang?: DeepLGlossarySourceLanguageInput;
	target_lang?: DeepLMultilingualGlossaryTargetLanguageInput;
	entries?: DeepLGlossaryEntriesInput;
	entries_format?: DeepLGlossaryEntriesFormatInput;
};

/** The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter. */
export type DeepLGlossaryEntriesInput = string;

/** The format in which the glossary entries are provided. Formats currently available: - `tsv` (default) - tab-separated values - `csv` - comma-separated values See [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format. */
export type DeepLGlossaryEntriesFormatInput = 'tsv' | 'csv';

/** A unique ID assigned to a glossary. */
export type DeepLGlossaryIdInput = string;

/** The language in which the source texts in the glossary are specified. */
export type DeepLGlossarySourceLanguageInput =
	| 'ar'
	| 'bg'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'es'
	| 'et'
	| 'fi'
	| 'fr'
	| 'he'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh';

/** The language in which the target texts in the glossary are specified. */
export type DeepLGlossaryTargetLanguageInput =
	| 'ar'
	| 'bg'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'es'
	| 'et'
	| 'fi'
	| 'fr'
	| 'he'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh';

/** Specifies which DeepL model should be used for translation. */
export type DeepLModelTypeInput =
	| 'quality_optimized'
	| 'prefer_quality_optimized'
	| 'latency_optimized';

/** The language in which the target texts in the dictionary are specified. Besides the base languages, the target can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`, `fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base… */
export type DeepLMultilingualGlossaryTargetLanguageInput =
	| 'ar'
	| 'bg'
	| 'cs'
	| 'da'
	| 'de'
	| 'de-CH'
	| 'de-DE'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'en-US'
	| 'es'
	| 'es-419'
	| 'es-ES'
	| 'et'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'fr-FR'
	| 'he'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh'
	| 'zh-Hans'
	| 'zh-Hant';

/** Disable the automatic detection of XML structure by setting the `outline_detection` parameter to `false` and selecting the tags that should be considered structure tags. This will split sentences using the `splitting_tags` parameter. */
export type DeepLOutlineDetectionOptionInput = boolean;

/** Sets whether the translation engine should respect the original formatting, even if it would usually correct some aspects. */
export type DeepLPreserveFormattingOptionInput = boolean;

/** When true, the response will include the billed_characters parameter, giving the number of characters from the request that will be counted by DeepL for billing purposes. */
export type DeepLShowBilledCharactersInput = boolean;

/** When true, each translation includes a `customizations.translation_memory_matches` list with the translation memory segments that were integrated into the translated text and where they appear. Requires a translation memory on the request, set with `translation_memory_id` or… */
export type DeepLShowTranslationMemoryMatchesInput = boolean;

/** Language of the text to be translated. If this parameter is omitted, the API will attempt to detect the language of the text and translate it. For the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or… */
export type DeepLSourceLanguageInput = string;

/** Sets whether the translation engine should first split the input into sentences. Possible values are: * 0 - no splitting at all, whole input is treated as one sentence * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines * nonewlines (default when… */
export type DeepLSplitSentencesOptionInput = '0' | '1' | 'nonewlines';

/** (beta) The ID of a Spoken Terms collection used to inform transcription. */
export type DeepLSpokenTermsIdInput = string;

export type DeepLSpokenTermsListInputInput = {
	/** Language code (ISO 639-1) for this term list. */
	lang: string;
	/** Newline-separated list of terms, one term per line. Maximum 300 characters total. Terms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within… */
	entries: string;
};

/** A unique ID assigned to a style profile. */
export type DeepLStyleProfileIdInput = string;

/** The target language the style rule list applies to. Codes are matched case-insensitively; the response returns the canonical form (for example `de-CH`). A root code (for example `en`) applies to that language and all of its variants. A variant code (for example `en-GB`) applies only when… */
export type DeepLStyleRuleLanguageInput =
	| 'ar'
	| 'bg'
	| 'cs'
	| 'da'
	| 'de'
	| 'de-CH'
	| 'de-DE'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'en-US'
	| 'es'
	| 'es-419'
	| 'es-ES'
	| 'et'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'fr-FR'
	| 'he'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'th'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh'
	| 'zh-Hans'
	| 'zh-Hant';

/** Name associated with the style rule list. */
export type DeepLStyleRuleNameInput = string;

/** Sets which kind of tags should be handled. Options currently available: * `xml` * `html` */
export type DeepLTagHandlingOptionInput = 'xml' | 'html';

/** Sets which version of the tag handling algorithm should be used. Options currently available: * `v1`: Traditional algorithm (will become deprecated in the future). * `v2`: Improved algorithm released in October 2025. This is the default. The `tag_handling_version` field in the response shows… */
export type DeepLTagHandlingVersionOptionInput = 'v2' | 'v1';

/** The language into which the text should be translated. For the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages`… */
export type DeepLTargetLanguageInput = string;

/** The language for the text improvement. */
export type DeepLTargetLanguageWriteInput =
	| 'de'
	| 'en'
	| 'en-GB'
	| 'en-US'
	| 'es'
	| 'fr'
	| 'it'
	| 'ja'
	| 'ko'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'zh'
	| 'zh-Hans';

/** A unique ID assigned to a translation memory. */
export type DeepLTranslationMemoryIdInput = string;

/** The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50. */
export type DeepLTranslationMemoryThresholdInput = number;

/** Sets whether the translated text should lean towards formal or informal language. Possible options are: * `default` - use the default formality for the target language * `formal`/`more` - for a more formal language * `informal`/`less` - for a more informal language */
export type DeepLVoiceFormalityInput =
	| 'default'
	| 'formal'
	| 'more'
	| 'informal'
	| 'less';

/** Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted. Using `json`, messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings. Using `msgpack`, messages are… */
export type DeepLVoiceMessageFormatInput = 'json' | 'msgpack';

/** The source language of the audio stream. Must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags. It can be left empty only when `source_language_mode` is `auto`. Note: Some source transcription languages are provided through external service partners.… */
export type DeepLVoiceSourceLanguageInput =
	| 'ar'
	| 'bg'
	| 'bn'
	| 'ca'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'es'
	| 'et'
	| 'fi'
	| 'fr'
	| 'ga'
	| 'gl'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'ms'
	| 'mt'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'ta'
	| 'th'
	| 'tl'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh';

/** Controls how the source_language value is used. - `auto`: Treats source language as a hint; server can override - `fixed`: Treats source language as mandatory; server must use this language. Requires `source_language`. The Aure v2 speech-to-speech model requires `fixed`. See [Aure v2… */
export type DeepLVoiceSourceLanguageModeInput = 'auto' | 'fixed';

/** The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding… */
export type DeepLVoiceSourceMediaContentTypeInput =
	| 'audio/auto'
	| 'audio/flac'
	| 'audio/mpeg'
	| 'audio/ogg'
	| 'audio/webm'
	| 'audio/x-matroska'
	| 'audio/ogg;codecs=flac'
	| 'audio/ogg;codecs=opus'
	| 'audio/pcm;encoding=alaw;rate=8000'
	| 'audio/pcm;encoding=ulaw;rate=8000'
	| 'audio/pcm;encoding=s16le;rate=8000'
	| 'audio/pcm;encoding=s16le;rate=16000'
	| 'audio/pcm;encoding=s16le;rate=44100'
	| 'audio/pcm;encoding=s16le;rate=48000'
	| 'audio/webm;codecs=opus'
	| 'audio/x-matroska;codecs=aac'
	| 'audio/x-matroska;codecs=flac'
	| 'audio/x-matroska;codecs=mp3'
	| 'audio/x-matroska;codecs=opus';

/** List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details. */
export type DeepLVoiceTargetLanguagesInput = Array<
	| 'ar'
	| 'bg'
	| 'bn'
	| 'ca'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'en-US'
	| 'es'
	| 'es-419'
	| 'et'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'fr-FR'
	| 'ga'
	| 'gl'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'lt'
	| 'lv'
	| 'ms'
	| 'mt'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'ta'
	| 'th'
	| 'tl'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh'
	| 'zh-HANS'
	| 'zh-HANT'
>;

/** The audio format for synthesized target media streaming. Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages. If not specified, defaults to audio/webm;codecs=opus. Only applies when target_media_languages is specified. | Content Type |… */
export type DeepLVoiceTargetMediaContentTypeInput =
	| 'audio/flac'
	| 'video/mp2t;codecs=aac'
	| 'video/mp2t;codecs=opus'
	| 'audio/ogg'
	| 'audio/ogg;codecs=flac'
	| 'audio/ogg;codecs=opus'
	| 'audio/opus'
	| 'audio/pcm;encoding=alaw;rate=8000'
	| 'audio/pcm;encoding=ulaw;rate=8000'
	| 'audio/pcm;encoding=s16le;rate=16000'
	| 'audio/pcm;encoding=s16le;rate=24000'
	| 'audio/webm'
	| 'audio/webm;codecs=opus'
	| 'audio/x-matroska;codecs=aac'
	| 'audio/x-matroska;codecs=flac'
	| 'audio/x-matroska;codecs=opus';

/** List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and… */
export type DeepLVoiceTargetMediaLanguagesInput = Array<
	| 'ar'
	| 'bg'
	| 'ca'
	| 'cs'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'en-GB'
	| 'en-US'
	| 'es'
	| 'es-419'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'fr-FR'
	| 'gl'
	| 'he'
	| 'hi'
	| 'hr'
	| 'hu'
	| 'id'
	| 'it'
	| 'ja'
	| 'ko'
	| 'ms'
	| 'nb'
	| 'nl'
	| 'pl'
	| 'pt'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro'
	| 'ru'
	| 'sk'
	| 'sl'
	| 'sv'
	| 'ta'
	| 'th'
	| 'tl'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'zh'
	| 'zh-HANS'
	| 'zh-HANT'
>;

/** Target audio voice selection for synthesized speech. The default voice is language dependent. Use `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by… */
export type DeepLVoiceTargetMediaVoiceInput = 'male' | 'female' | 'match';

/** Specify a style to rephrase your text in a way that fits your audience and goals. The `prefer_` prefix allows falling back to the default style if the language does not yet support styles. */
export type DeepLWritingStyleInput =
	| 'academic'
	| 'business'
	| 'casual'
	| 'default'
	| 'simple'
	| 'prefer_academic'
	| 'prefer_business'
	| 'prefer_casual'
	| 'prefer_simple';

/** Specify the desired tone for your text. The `prefer_` prefix allows falling back to the default tone if the language does not yet support tones. */
export type DeepLWritingToneInput =
	| 'confident'
	| 'default'
	| 'diplomatic'
	| 'enthusiastic'
	| 'friendly'
	| 'prefer_confident'
	| 'prefer_diplomatic'
	| 'prefer_enthusiastic'
	| 'prefer_friendly';

/** The response for admin usage statistics. */
export type DeepLAdminUsageReport = {
	usage_report?: DeepLAdminUsageReportData | null;
};

/** Contains the detailed usage statistics for the specified date range. */
export type DeepLAdminUsageReportData = {
	total_usage?: DeepLUsageBreakdown | null;
	/** Start date of the usage report period. */
	start_date?: string | null;
	/** End date of the usage report period. */
	end_date?: string | null;
	/** The grouping method used, if any. */
	group_by?: string | null;
	/** Usage statistics grouped by key. Present when group_by='key'. */
	key_usages?: Array<DeepLKeyUsageItem> | null;
	/** Usage statistics grouped by key and day. Present when group_by='key_and_day'. */
	key_and_day_usages?: Array<DeepLKeyAndDayUsageItem> | null;
};

/** The API key. */
export type DeepLApiKey = {
	key_id?: DeepLApiKeyId | null;
	label?: DeepLApiKeyLabel | null;
	/** Timestamp when the key was created (ISO 8601 format) */
	creation_time?: string | null;
	/** Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`. */
	deactivated_time?: string | null;
	/** Flag indicating whether the API key is deactivated. The default value is `false`. */
	is_deactivated?: boolean | null;
	/** Usage limits for the API key. */
	usage_limits?: {
		characters?: DeepLApiKeyUsageCharacters | null;
		speech_to_text_milliseconds?: DeepLApiKeyUsageSpeechToTextMilliseconds | null;
		speech_to_speech_milliseconds?: DeepLApiKeyUsageSpeechToSpeechMilliseconds | null;
	} | null;
};

/** API key ID. Consists of two valid GUIDs separated by a colon. */
export type DeepLApiKeyId = string;

/** API key label. The default value is `DeepL API Key`. */
export type DeepLApiKeyLabel = string;

/** Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume characters. Setting the limit to `null` disables… */
export type DeepLApiKeyUsageCharacters = number;

/** Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds. Setting the limit to `null` disables the limit, effectively allowing… */
export type DeepLApiKeyUsageSpeechToSpeechMilliseconds = number;

/** Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period. Setting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds. Setting the limit to `null` disables the limit, effectively allowing… */
export type DeepLApiKeyUsageSpeechToTextMilliseconds = number;

/** The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages. */
export type DeepLConfiguredRules = {
	dates_and_times?: {
		/** Formatting options for Calendar Era */
		calendar_era?: string | null;
		/** Formatting options for Centuries */
		centuries?: string | null;
		/** Formatting options for Date Format */
		date_format?: string | null;
		/** Formatting options for Dates In Numerical Form */
		dates_in_numerical_form?: string | null;
		/** Formatting options for Decades */
		decades?: string | null;
		/** Formatting options for Hours Minutes Seconds Separator */
		hours_minutes_seconds_separator?: string | null;
		/** Formatting options for Hours Minutes Separator */
		hours_minutes_separator?: string | null;
		/** Formatting options for Midnight In Numerals */
		midnight_in_numerals?: string | null;
		/** Formatting options for Single Digit Days And Months */
		single_digit_days_and_months?: string | null;
		/** Formatting options for Single Digit Hours */
		single_digit_hours?: string | null;
		/** Formatting options for Time Format */
		time_format?: string | null;
		/** Formatting options for Writing Dates */
		writing_dates?: string | null;
		/** Formatting options for Years */
		years?: string | null;
	} | null;
	formatting?: {
		/** Formatting options for Email Address Format */
		email_address_format?: string | null;
		/** Formatting options for Phone Number Country Code Format */
		phone_number_country_code_format?: string | null;
		/** Formatting options for Phone Number Format */
		phone_number_format?: string | null;
		/** Formatting options for Space Between Arabic Numerals And Unit */
		space_between_arabic_numerals_and_unit?: string | null;
		/** Formatting options for Space Between Chinese And English */
		space_between_chinese_and_english?: string | null;
		/** Formatting options for Space Between Chinese Characters And Arabic Numerals */
		space_between_chinese_characters_and_arabic_numerals?: string | null;
	} | null;
	numbers?: {
		/** Formatting options for Approximate Numbers */
		approximate_numbers?: string | null;
		/** Formatting options for Currency Format */
		currency_format?: string | null;
		/** Formatting options for Decimal Numbers Less Than One */
		decimal_numbers_less_than_one?: string | null;
		/** Formatting options for Decimal Separator */
		decimal_separator?: string | null;
		/** Formatting options for Dimensions Separator */
		dimensions_separator?: string | null;
		/** Formatting options for Equation Formula Reference */
		equation_formula_reference?: string | null;
		/** Formatting options for Kanji Numbers */
		kanji_numbers?: string | null;
		/** Formatting options for Large Number Format */
		large_number_format?: string | null;
		/** Formatting options for Large Sums Of Money */
		large_sums_of_money?: string | null;
		/** Formatting options for Large Sums Of Money Format */
		large_sums_of_money_format?: string | null;
		/** Formatting options for List Of Measurements With Units */
		list_of_measurements_with_units?: string | null;
		/** Formatting options for Mathematical Expression Spacing */
		mathematical_expression_spacing?: string | null;
		/** Formatting options for Number Format */
		number_format?: string | null;
		/** Formatting options for Number Separator */
		number_separator?: string | null;
		/** Formatting options for Numbers Of 5 Digits Or More */
		numbers_of_5_digits_or_more?: string | null;
		/** Formatting options for Numbers Up To 4 Digits */
		numbers_up_to_4_digits?: string | null;
		/** Formatting options for Percentage Format */
		percentage_format?: string | null;
		/** Formatting options for Reference To Symbol */
		reference_to_symbol?: string | null;
		/** Formatting options for Spelling Out Units */
		spelling_out_units?: string | null;
		/** Formatting options for Temperature Format */
		temperature_format?: string | null;
		/** Formatting options for Thousands Separator */
		thousands_separator?: string | null;
		/** Formatting options for Units Of Measure Spacing */
		units_of_measure_spacing?: string | null;
		/** Formatting options for Use Of Hiragana And Kanji */
		use_of_hiragana_and_kanji?: string | null;
		/** Formatting options for Writing Numbers */
		writing_numbers?: string | null;
		/** Formatting options for Zero Format */
		zero_format?: string | null;
	} | null;
	punctuation?: {
		/** Formatting options for Abbreviations */
		abbreviations?: string | null;
		/** Formatting options for Acronyms */
		acronyms?: string | null;
		/** Formatting options for Ampersand Abbreviation Spacing */
		ampersand_abbreviation_spacing?: string | null;
		/** Formatting options for Ampersand Usage */
		ampersand_usage?: string | null;
		/** Formatting options for Apostrophe */
		apostrophe?: string | null;
		/** Formatting options for Bracket */
		bracket?: string | null;
		/** Formatting options for Chinese Mixed With English */
		chinese_mixed_with_english?: string | null;
		/** Formatting options for Colon */
		colon?: string | null;
		/** Formatting options for Colon Between Hours And Minutes Or Chapters And Verses */
		colon_between_hours_and_minutes_or_chapters_and_verses?: string | null;
		/** Formatting options for Colon In Heading */
		colon_in_heading?: string | null;
		/** Formatting options for Colon To Replace Versus Or To */
		colon_to_replace_versus_or_to?: string | null;
		/** Formatting options for Comma After Conjunctive Adverbs */
		comma_after_conjunctive_adverbs?: string | null;
		/** Formatting options for Comma After I E And E G */
		comma_after_i_e_and_e_g?: string | null;
		/** Formatting options for Comma After Short Introductory Phrase */
		comma_after_short_introductory_phrase?: string | null;
		/** Formatting options for Comma And Semicolon */
		comma_and_semicolon?: string | null;
		/** Formatting options for Corner Bracket And Periods */
		corner_bracket_and_periods?: string | null;
		/** Formatting options for Corner Brackets And Periods */
		corner_brackets_and_periods?: string | null;
		/** Formatting options for Dash */
		dash?: string | null;
		/** Formatting options for Ellipsis */
		ellipsis?: string | null;
		/** Formatting options for Em Dash */
		em_dash?: string | null;
		/** Formatting options for Emphasis */
		emphasis?: string | null;
		/** Formatting options for Exclamation Marks */
		exclamation_marks?: string | null;
		/** Formatting options for Explanatory Note Indicator */
		explanatory_note_indicator?: string | null;
		/** Formatting options for Full Sentence In Round Brackets */
		full_sentence_in_round_brackets?: string | null;
		/** Formatting options for Highlighting Specific Expressions */
		highlighting_specific_expressions?: string | null;
		/** Formatting options for Japanese Reference Materials */
		japanese_reference_materials?: string | null;
		/** Formatting options for Parentheses For Supplementary Information */
		parentheses_for_supplementary_information?: string | null;
		/** Formatting options for Passage Of Time And Movement Between Locations */
		passage_of_time_and_movement_between_locations?: string | null;
		/** Formatting options for Periods And Commas */
		periods_and_commas?: string | null;
		/** Formatting options for Periods In Academic Degrees */
		periods_in_academic_degrees?: string | null;
		/** Formatting options for Periods In Direct Quotes */
		periods_in_direct_quotes?: string | null;
		/** Formatting options for Periods In Uppercase Initialisms And Acronyms */
		periods_in_uppercase_initialisms_and_acronyms?: string | null;
		/** Formatting options for Plus Sign Usage */
		plus_sign_usage?: string | null;
		/** Formatting options for Possessives Of Proper Names Ending In S Style */
		possessives_of_proper_names_ending_in_s_style?: string | null;
		/** Formatting options for Quotation Mark */
		quotation_mark?: string | null;
		/** Formatting options for Quotation Mark And Apostrophe */
		quotation_mark_and_apostrophe?: string | null;
		/** Formatting options for Quotation Style */
		quotation_style?: string | null;
		/** Formatting options for Range Indicator */
		range_indicator?: string | null;
		/** Formatting options for Related Phrases Indicator */
		related_phrases_indicator?: string | null;
		/** Formatting options for Round Brackets */
		round_brackets?: string | null;
		/** Formatting options for Salutation */
		salutation?: string | null;
		/** Formatting options for Sentence Break Indicator */
		sentence_break_indicator?: string | null;
		/** Formatting options for Serial Comma */
		serial_comma?: string | null;
		/** Formatting options for Setting Off Non Quoted Phrases */
		setting_off_non_quoted_phrases?: string | null;
		/** Formatting options for Slash */
		slash?: string | null;
		/** Formatting options for Slash Usage */
		slash_usage?: string | null;
		/** Formatting options for Spacing And Punctuation */
		spacing_and_punctuation?: string | null;
		/** Formatting options for Text In Round Brackets Referring To Previous Sentence */
		text_in_round_brackets_referring_to_previous_sentence?: string | null;
		/** Formatting options for Text In Round Brackets Supplementing Preceding Text */
		text_in_round_brackets_supplementing_preceding_text?: string | null;
		/** Formatting options for Titles Of Books And Newspapers */
		titles_of_books_and_newspapers?: string | null;
		/** Formatting options for Titles Of Creative Works Trade Names Laws And Regulations */
		titles_of_creative_works_trade_names_laws_and_regulations?: string | null;
		/** Formatting options for Uppercase Acronyms */
		uppercase_acronyms?: string | null;
	} | null;
	spelling_and_grammar?: {
		/** Formatting options for Abbreviating French Word Numero */
		abbreviating_french_word_numero?: string | null;
		/** Formatting options for Abbreviation Usage */
		abbreviation_usage?: string | null;
		/** Formatting options for Accents And Cedillas */
		accents_and_cedillas?: string | null;
		/** Formatting options for Accents In Verbs Conjugated Like French Word Céder */
		'accents_in_verbs_conjugated_like_french_word_c\u00e9der'?: string | null;
		/** Formatting options for Accents With Subject Verb Inversion */
		accents_with_subject_verb_inversion?: string | null;
		/** Formatting options for Active Passive Voice */
		active_passive_voice?: string | null;
		/** Formatting options for All Caps */
		all_caps?: string | null;
		/** Formatting options for Complete Sentences */
		complete_sentences?: string | null;
		/** Formatting options for Compound Nouns */
		compound_nouns?: string | null;
		/** Formatting options for Conjunctions */
		conjunctions?: string | null;
		/** Formatting options for Contractions */
		contractions?: string | null;
		/** Formatting options for Established Loanwords */
		established_loanwords?: string | null;
		/** Formatting options for Eszett */
		eszett?: string | null;
		/** Formatting options for Foreign Word Translation */
		foreign_word_translation?: string | null;
		/** Formatting options for French Verbs Ending In Eler And Eter */
		french_verbs_ending_in_eler_and_eter?: string | null;
		/** Formatting options for I And U With Circumflex Accents */
		i_and_u_with_circumflex_accents?: string | null;
		/** Formatting options for Informal Address Pronouns */
		informal_address_pronouns?: string | null;
		/** Formatting options for Latin Abbreviations */
		latin_abbreviations?: string | null;
		/** Formatting options for Passive Voice */
		passive_voice?: string | null;
		/** Formatting options for Past Participle Of French Word Laisser Followed By Infinitive */
		past_participle_of_french_word_laisser_followed_by_infinitive?:
			| string
			| null;
		/** Formatting options for Personal Titles */
		personal_titles?: string | null;
		/** Formatting options for Pluralizing Foreign Words */
		pluralizing_foreign_words?: string | null;
		/** Formatting options for Quotation Modification */
		quotation_modification?: string | null;
		/** Formatting options for Spanish Word Solo */
		spanish_word_solo?: string | null;
		/** Formatting options for Special Characters */
		special_characters?: string | null;
		/** Formatting options for Spelled Out Numbers */
		spelled_out_numbers?: string | null;
		/** Formatting options for Umlauts */
		umlauts?: string | null;
		/** Formatting options for Unestablished Loanwords */
		unestablished_loanwords?: string | null;
	} | null;
	style_and_tone?: {
		/** Formatting options for Abbreviations */
		abbreviations?: string | null;
		/** Formatting options for Addressing Non Binary People */
		addressing_non_binary_people?: string | null;
		/** Formatting options for Addressing The Reader */
		addressing_the_reader?: string | null;
		/** Formatting options for Anglicisms */
		anglicisms?: string | null;
		/** Formatting options for Binary Representation Of Gender */
		binary_representation_of_gender?: string | null;
		/** Formatting options for Complex Sentences */
		complex_sentences?: string | null;
		/** Formatting options for Country Names */
		country_names?: string | null;
		/** Formatting options for Declarative Endings */
		declarative_endings?: string | null;
		/** Formatting options for Default First Person Pronoun */
		default_first_person_pronoun?: string | null;
		/** Formatting options for Default Second Person Pronoun */
		default_second_person_pronoun?: string | null;
		/** Formatting options for Directional Language */
		directional_language?: string | null;
		/** Formatting options for Double Negatives */
		double_negatives?: string | null;
		/** Formatting options for Formality */
		formality?: string | null;
		/** Formatting options for Gender Neutral Language Readability */
		gender_neutral_language_readability?: string | null;
		/** Formatting options for Gender Unspecified */
		gender_unspecified?: string | null;
		/** Formatting options for Gender Unspecified Or Mixed */
		gender_unspecified_or_mixed?: string | null;
		/** Formatting options for Idioms Colloquialisms And Culture Specific References */
		idioms_colloquialisms_and_culture_specific_references?: string | null;
		/** Formatting options for Inflected Words Masculine Noun Agreement */
		inflected_words_masculine_noun_agreement?: string | null;
		/** Formatting options for Instructions Style */
		instructions_style?: string | null;
		/** Formatting options for Mixing Styles */
		mixing_styles?: string | null;
		/** Formatting options for Modal Verbs */
		modal_verbs?: string | null;
		/** Formatting options for Personal Vs Impersonal Style */
		personal_vs_impersonal_style?: string | null;
		/** Formatting options for Positive Vs Negative Language */
		positive_vs_negative_language?: string | null;
		/** Formatting options for Proximity Agreement */
		proximity_agreement?: string | null;
		/** Formatting options for Reader Action Required */
		reader_action_required?: string | null;
		/** Formatting options for Redundant Introductory Phrases */
		redundant_introductory_phrases?: string | null;
		/** Formatting options for Redundant Phrases */
		redundant_phrases?: string | null;
		/** Formatting options for Referring To Non Binary People */
		referring_to_non_binary_people?: string | null;
		/** Formatting options for Short Vs Long Words */
		short_vs_long_words?: string | null;
		/** Formatting options for Simple Words And Sentences */
		simple_words_and_sentences?: string | null;
		/** Formatting options for Text Position References */
		text_position_references?: string | null;
		/** Formatting options for Tone */
		tone?: string | null;
		/** Formatting options for Verbal Vs Nominal Style */
		verbal_vs_nominal_style?: string | null;
	} | null;
	vocabulary?: {
		/** Formatting options for Abbreviations */
		abbreviations?: string | null;
		/** Formatting options for Loanwords */
		loanwords?: string | null;
	} | null;
};

/** A reference to a translation memory export job. */
export type DeepLCreateTranslationMemoryExport = {
	/** The identifier of the export job. Use it to poll the job's status. */
	job_id?: string | null;
	parameters?: {
		translation_memory_id?: DeepLTranslationMemoryId | null;
	} | null;
};

/** All enabled custom instructions for the style rule list */
export type DeepLCustomInstruction = {
	/** Unique identifier for the custom instruction */
	id?: string | null;
	/** Name associated with the custom instruction */
	label?: string | null;
	/** Prompt of the custom instruction */
	prompt?: string | null;
	/** Optional source language of the custom instruction */
	source_language?: string | null;
};

/** Breakdown of usage by category for a custom tag. */
export type DeepLCustomTagBreakdown = {
	/** Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total. */
	total_characters?: number | null;
	/** Number of characters used for text translation. */
	text_translation_characters?: number | null;
	/** Number of characters used for text improvement. */
	text_improvement_characters?: number | null;
	/** Duration of speech-to-text usage in minutes. */
	speech_to_text_minutes?: number | null;
	/** Duration of speech-to-speech usage in minutes. */
	speech_to_speech_minutes?: number | null;
};

/** Usage statistics for a specific custom tag. */
export type DeepLCustomTagUsageItem = {
	/** The custom tag identifier. */
	custom_tag?: string | null;
	/** The day the usage was recorded. Only returned when `aggregate_by` is `day`. */
	usage_date?: string | null;
	breakdown?: DeepLCustomTagBreakdown | null;
};

/** The response for admin custom tag usage statistics. */
export type DeepLCustomTagUsageReport = {
	custom_tag_usage_report?: DeepLCustomTagUsageReportData | null;
};

/** Contains the detailed custom tag usage statistics for the specified date range. */
export type DeepLCustomTagUsageReportData = {
	/** The aggregation method used. */
	aggregate_by?: string | null;
	/** Start date of the usage report period. */
	start_date?: string | null;
	/** End date of the usage report period. */
	end_date?: string | null;
	/** Cursor for the next page of results. Null if there are no further pages. */
	next_page?: number | null;
	/** List of custom tag usage entries. */
	usage?: Array<DeepLCustomTagUsageItem> | null;
};

export type DeepLExampleDocument = {
	example_document_id?: DeepLExampleDocumentId | null;
	/** Name associated with the example document. */
	name?: string | null;
	/** The language the example document is written in, detected during import. The document is applied to translations into this language. */
	source_language?: string | null;
	/** The creation time of the example document in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
};

/** A unique ID assigned to an example document. */
export type DeepLExampleDocumentId = string;

/** The state of an example document import job. */
export type DeepLExampleDocumentJob = {
	/** The identifier of the job. */
	job_id?: string | null;
	/** The DeepL product the job belongs to. Always `example_document`. */
	product?: string | null;
	/** Which kind of job this is. Always `import`. */
	operation?: string | null;
	/** The time the job was created, in the ISO 8601-1:2019 format. */
	creation_time?: string | null;
	/** The time the job last changed state, in the ISO 8601-1:2019 format. */
	updated_time?: string | null;
	/** The file declared when the import job was created. */
	source_file?: {
		/** The MIME type declared for the uploaded file. An empty string if none was declared. */
		content_type?: string | null;
		/** The size in bytes declared for the uploaded file. */
		content_length?: number | null;
	} | null;
	/** The parameters the job was created with. */
	parameters?: {
		/** The name given to the example document the import creates. The file name if no `display_name` was sent. */
		display_name?: string | null;
	} | null;
	/** The job's outcome. This array always holds exactly one entry. It is an array so that jobs producing multiple outputs can be represented without a breaking change. */
	results?: Array<DeepLExampleDocumentJobResult> | null;
};

/** The status of an example document import job and, once it finishes, its output. */
export type DeepLExampleDocumentJobResult = {
	/** The job's current state: * `awaiting_input` - the job exists but the file has not been uploaded yet * `processing` - the file was received and is being processed * `completed` - the job finished successfully * `failed` - the job did not finish; see `error` * `expired` - the upload URL expired… */
	status?: string | null;
	/** Extra context for states that need you to act. Present only when there is something to do. */
	status_metadata?: {
		/** What the job is waiting for. */
		required_action?: string | null;
	} | null;
	/** The ID of the example document the import created. Present on completed jobs only. */
	example_document_id?: string | null;
	/** The number of passages of the document that were not stored. Present on completed jobs only. A non-zero value does not mean the import failed. */
	skipped_chunk_count?: number | null;
	/** Why the job failed. Present only when `status` is `failed`. */
	error?: {
		/** A description of the failure. */
		message?: string | null;
	} | null;
};

/** A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms. */
export type DeepLGlossaryDictionary = {
	source_lang?: DeepLGlossarySourceLanguage | null;
	target_lang?: DeepLMultilingualGlossaryTargetLanguage | null;
	entries?: DeepLGlossaryEntries | null;
	entries_format?: DeepLGlossaryEntriesFormat | null;
	entry_count?: DeepLGlossaryEntryCount | null;
};

/** The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter. */
export type DeepLGlossaryEntries = string;

/** The format in which the glossary entries are provided. Formats currently available: - `tsv` (default) - tab-separated values - `csv` - comma-separated values See [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format. */
export type DeepLGlossaryEntriesFormat = string;

/** The number of entries in the glossary. */
export type DeepLGlossaryEntryCount = number;

/** A unique ID assigned to a glossary. */
export type DeepLGlossaryId = string;

/** Name associated with the glossary. */
export type DeepLGlossaryName = string;

/** The language in which the source texts in the glossary are specified. */
export type DeepLGlossarySourceLanguage = string;

/** The language in which the target texts in the glossary are specified. */
export type DeepLGlossaryTargetLanguage = string;

/** Usage statistics for a specific API key and optionally a specific date. */
export type DeepLKeyAndDayUsageItem = {
	/** Masked API key identifier. */
	api_key?: string | null;
	/** Label associated with the API key. */
	api_key_label?: string | null;
	/** The usage date. Only present when group_by is "key_and_day". */
	usage_date?: string | null;
	usage?: DeepLUsageBreakdown | null;
};

/** Usage statistics for a specific API key and optionally a specific date. */
export type DeepLKeyUsageItem = {
	/** Masked API key identifier. */
	api_key?: string | null;
	/** Label associated with the API key. */
	api_key_label?: string | null;
	usage?: DeepLUsageBreakdown | null;
};

/** Breakdown of usage by category for a language pair. */
export type DeepLLanguagePairUsageBreakdown = {
	/** Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total. */
	total_characters?: number | null;
	/** Number of characters used for text translation. */
	text_translation_characters?: number | null;
	/** Number of characters used for document translation. */
	document_translation_characters?: number | null;
	/** Number of characters used for text improvement. */
	text_improvement_characters?: number | null;
	/** Duration of speech-to-text usage in minutes, rounded to two decimal places. */
	speech_to_text_minutes?: number | null;
	/** Duration of speech-to-speech usage in minutes, rounded to two decimal places. */
	speech_to_speech_minutes?: number | null;
};

/** Usage statistics for a specific source and target language pair. */
export type DeepLLanguagePairUsageItem = {
	/** The source language of the language pair. */
	source_language?: string | null;
	/** The target language of the language pair. */
	target_language?: string | null;
	/** Masked API key identifier. Only returned when `group_by` includes `key`. `-` for keys that are no longer on the account. */
	api_key?: string | null;
	/** Label associated with the API key. Only returned when `group_by` includes `key`. `unknown` for keys that are no longer on the account. */
	api_key_label?: string | null;
	/** The day the usage was recorded. Only returned when `aggregate_by` is `day`. */
	usage_date?: string | null;
	usage?: DeepLLanguagePairUsageBreakdown | null;
};

/** The response for admin language pair usage statistics. */
export type DeepLLanguagePairUsageReport = {
	language_pair_usage_report?: DeepLLanguagePairUsageReportData | null;
};

/** Contains the detailed language pair usage statistics for the specified date range. */
export type DeepLLanguagePairUsageReportData = {
	/** The dimensions the usage is grouped by. Omitted when the request has no `group_by`. */
	group_by?: Array<string> | null;
	/** The aggregation method used. */
	aggregate_by?: string | null;
	/** Start date of the usage report period. */
	start_date?: string | null;
	/** End date of the usage report period. */
	end_date?: string | null;
	/** Page number of the next page of results. Null on the last page. */
	next_page?: number | null;
	/** List of usage entries, one per language pair (and per API key and day, depending on the request). Empty if the account has no language pair-level data. */
	language_pair_usages?: Array<DeepLLanguagePairUsageItem> | null;
};

export type DeepLMonolingualGlossary = {
	glossary_id?: DeepLGlossaryId | null;
	/** Name associated with the glossary. */
	name?: string | null;
	/** Indicates if the newly created glossary can already be used in `translate` requests. If the created glossary is not yet ready, you have to wait and check the `ready` status of the glossary before using it in a `translate` request. */
	ready?: boolean | null;
	source_lang?: DeepLGlossarySourceLanguage | null;
	target_lang?: DeepLGlossaryTargetLanguage | null;
	/** The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
	/** The number of entries in the glossary. */
	entry_count?: number | null;
};

export type DeepLMultilingualGlossary = {
	glossary_id?: DeepLGlossaryId | null;
	name?: DeepLGlossaryName | null;
	/** List of dictionaries contained in this glossary. Each dictionary contains a source and target language, as well as pairs of source and target entries. */
	dictionaries?: Array<DeepLGlossaryDictionary> | null;
	/** The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
};

export type DeepLMultilingualGlossaryEntries = {
	source_lang?: DeepLGlossarySourceLanguage | null;
	target_lang?: DeepLMultilingualGlossaryTargetLanguage | null;
	entries?: DeepLGlossaryEntries | null;
	entries_format?: DeepLGlossaryEntriesFormat | null;
};

export type DeepLMultilingualGlossaryEntriesInformation = {
	source_lang?: DeepLGlossarySourceLanguage | null;
	target_lang?: DeepLMultilingualGlossaryTargetLanguage | null;
	entry_count?: DeepLGlossaryEntryCount | null;
};

/** The language in which the target texts in the dictionary are specified. Besides the base languages, the target can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`, `fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base… */
export type DeepLMultilingualGlossaryTargetLanguage = string;

/** A glossary term pair that was applied to the segment's translation. */
export type DeepLQualityEvaluationAppliedGlossaryTermPair = {
	/** The source term, as defined in the glossary. */
	source_term?: string | null;
	/** The target term, as applied to the translation. */
	target_term?: string | null;
	/** Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges). */
	ranges?: Array<DeepLQualityEvaluationSpan> | null;
};

export type DeepLQualityEvaluationDone = {
	job_id?: string | null;
	status?: string | null;
	/** One entry per evaluated segment of the document, in reading order. */
	segments?: Array<DeepLQualityEvaluationSegment> | null;
};

export type DeepLQualityEvaluationFailed = {
	job_id?: string | null;
	status?: string | null;
	error?: {
		/** Machine-readable error code. `evaluation_failed` when the evaluation produced no report, or `cancelled_by_caller` when the evaluation was cancelled. */
		code?: string | null;
		/** Error message. */
		message?: string | null;
	} | null;
};

export type DeepLQualityEvaluationIssue = {
	/** Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values). */
	type?: string | null;
	/** Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values). */
	sub_type?: string | null;
	/** How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values). */
	severity?: string | null;
	/** Description of the issue. May span multiple sentences. */
	explanation?: string | null;
	/** Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges). */
	source_spans?: Array<DeepLQualityEvaluationSpan> | null;
	/** Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges). */
	target_spans?: Array<DeepLQualityEvaluationSpan> | null;
};

export type DeepLQualityEvaluationProcessing = {
	job_id?: string | null;
	status?: string | null;
};

export type DeepLQualityEvaluationSegment = {
	/** Zero-based index of this segment within the document, in reading order. */
	segment_index?: number | null;
	/** Quality score for this segment, where 0 is lowest and 100 is highest. */
	segment_score?: number | null;
	/** The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text). */
	source?: string | null;
	/** The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text). */
	target?: string | null;
	/** Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied. */
	applied_glossary_term_pairs?: Array<DeepLQualityEvaluationAppliedGlossaryTermPair> | null;
	/** The translation memory match that the translation selected for this segment, for documents translated with `translation_memory_id`. Holds at most one match, which honors the document's… */
	translation_memory_matches?: Array<DeepLQualityEvaluationTranslationMemoryMatch> | null;
	/** Quality issues identified in this segment. Empty if no issues were found. */
	errors?: Array<DeepLQualityEvaluationIssue> | null;
};

/** A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges). */
export type DeepLQualityEvaluationSpan = {
	/** Inclusive start index. A 0-based Unicode code-point offset. */
	start?: number | null;
	/** Exclusive end index. A 0-based Unicode code-point offset. */
	end?: number | null;
};

/** A translation memory entry that the translation selected for the segment. */
export type DeepLQualityEvaluationTranslationMemoryMatch = {
	/** The ID of the translation memory the entry belongs to. `null` when the match carries no translation memory ID. */
	translation_memory_id?: string | null;
	/** The source-language text of the translation memory entry. */
	source?: string | null;
	/** The target-language text of the translation memory entry. */
	target?: string | null;
	/** How closely the source of the translation memory entry matches the segment's `source`, where 100 is an exact match. */
	match_score?: number | null;
};

export type DeepLSpokenTerms = {
	/** A unique ID assigned to the Spoken Terms collection. */
	spoken_terms_id?: string | null;
	/** Name of the Spoken Terms collection. */
	name?: string | null;
	/** List of term lists contained in this collection. */
	term_lists?: Array<DeepLSpokenTermsList> | null;
	/** The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
};

export type DeepLSpokenTermsEntries = {
	/** Language code (ISO 639-1). */
	lang?: string | null;
	/** Newline-separated list of terms. */
	entries?: string | null;
};

export type DeepLSpokenTermsList = {
	/** Language code (ISO 639-1). */
	lang?: string | null;
	/** Number of terms in this list. */
	entry_count?: number | null;
};

/** A unique ID assigned to a style rule list. */
export type DeepLStyleId = string;

export type DeepLStyleProfile = {
	style_profile_id?: DeepLStyleProfileId | null;
	/** Name associated with the style profile. At most 255 characters. */
	name?: string | null;
	/** Free-text description of the style profile. At most 1000 characters. Omitted from the response when the style profile has no description. */
	description?: string | null;
	/** The industry the style profile is written for. At most 255 characters. Omitted from the response when the style profile has no industry. */
	industry?: string | null;
	/** The IDs of the glossaries linked to the style profile, highest priority first. The order only takes effect with `glossary_priority_order_enabled`. */
	glossary_ids?: Array<string> | null;
	/** The IDs of the style rule lists linked to the style profile. A style profile links at most one style rule list per target language. */
	style_rule_ids?: Array<string> | null;
	/** The IDs of the translation memories linked to the style profile. A style profile links up to 5 translation memories per source language. */
	translation_memory_ids?: Array<string> | null;
	/** Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same source term, the one listed first wins. When `false`, the order has no effect. */
	glossary_priority_order_enabled?: boolean | null;
	/** The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
	/** The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	updated_time?: string | null;
};

/** A unique ID assigned to a style profile. */
export type DeepLStyleProfileId = string;

/** The target language the style rule list applies to. Codes are matched case-insensitively; the response returns the canonical form (for example `de-CH`). A root code (for example `en`) applies to that language and all of its variants. A variant code (for example `en-GB`) applies only when… */
export type DeepLStyleRuleLanguage = string;

export type DeepLStyleRuleList = {
	style_id?: DeepLStyleId | null;
	name?: DeepLStyleRuleName | null;
	/** The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
	/** The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`). */
	updated_time?: string | null;
	language?: DeepLStyleRuleLanguage | null;
	/** The version of the style rule list. Incremented when the style rule list is updated. */
	version?: number | null;
	configured_rules?: DeepLConfiguredRules | null;
	/** List of custom instructions enabled for the style rule list. */
	custom_instructions?: Array<DeepLCustomInstruction> | null;
};

/** Name associated with the style rule list. */
export type DeepLStyleRuleName = string;

export type DeepLTranslationMemory = {
	translation_memory_id?: DeepLTranslationMemoryId | null;
	/** Name associated with the translation memory. */
	name?: string | null;
	source_language?: DeepLTranslationMemorySourceLanguage | null;
	/** The list of target languages available in the translation memory. */
	target_languages?: Array<DeepLTranslationMemoryTargetLanguage> | null;
	/** The number of segments stored in the translation memory. */
	segment_count?: number | null;
	/** The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	creation_time?: string | null;
	/** The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`). */
	updated_time?: string | null;
};

/** A unique ID assigned to a translation memory. */
export type DeepLTranslationMemoryId = string;

/** The state of a translation memory import or export job. Fields that do not apply to the job's `operation` are omitted. */
export type DeepLTranslationMemoryJob = {
	/** The identifier of the job. */
	job_id?: string | null;
	/** The DeepL product the job belongs to. Always `translation_memory`. */
	product?: string | null;
	/** Which kind of job this is. */
	operation?: string | null;
	/** The time the job was created, in the ISO 8601-1:2019 format. */
	creation_time?: string | null;
	/** The time the job last changed state, in the ISO 8601-1:2019 format. */
	updated_time?: string | null;
	/** The file declared when the import job was created. Omitted for export jobs. */
	source_file?: {
		/** The MIME type declared for the uploaded file. */
		content_type?: string | null;
		/** The size in bytes declared for the uploaded file. */
		content_length?: number | null;
	} | null;
	/** The parameters the job was created with. Import jobs report `display_name`; export jobs report `translation_memory_id`. */
	parameters?: {
		translation_memory_id?: DeepLTranslationMemoryId | null;
		/** The name given to the translation memory the import creates. */
		display_name?: string | null;
	} | null;
	/** The job's outcome. This array always holds exactly one entry. It is an array so that jobs producing multiple outputs can be represented without a breaking change. */
	results?: Array<DeepLTranslationMemoryJobResult> | null;
};

/** The status of a translation memory job and, once it finishes, its output. */
export type DeepLTranslationMemoryJobResult = {
	/** The job's current state: * `awaiting_input` - the job exists but the file has not been uploaded yet (import only) * `processing` - the file was received and is being processed * `completed` - the job finished successfully * `failed` - the job did not finish; see `error` * `expired` - the job is… */
	status?: string | null;
	/** Extra context for states that need you to act. Present only when there is something to do. */
	status_metadata?: {
		/** What the job is waiting for. */
		required_action?: string | null;
	} | null;
	/** A short-lived URL to download the exported TMX file from. Present on completed export jobs only. Download the file rather than storing this URL. */
	download_url?: string | null;
	/** The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed export jobs only. */
	expires_at?: string | null;
	/** Why the job failed. Present only when `status` is `failed`. */
	error?: {
		/** A description of the failure. */
		message?: string | null;
	} | null;
	translation_memory_id?: DeepLTranslationMemoryId | null;
	/** How many segments in the uploaded file were not imported, for example because they were malformed or duplicated an existing segment. Present on completed import jobs only. A non-zero value does not mean the import failed. */
	skipped_segment_count?: number | null;
};

/** A source segment stored in a translation memory, with its translations. */
export type DeepLTranslationMemorySegment = {
	/** A unique ID assigned to the source segment. */
	source_segment_id?: string | null;
	/** The source text of the segment. */
	source_text?: string | null;
	/** The time the segment was added, in the ISO 8601-1:2019 format. */
	creation_time?: string | null;
	/** The time the segment was last changed, in the ISO 8601-1:2019 format. */
	updated_time?: string | null;
	/** The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent if the segment has never been used. */
	last_used_time?: string | null;
	/** The translations of this source segment, one per target language. */
	targets?: Array<DeepLTranslationMemoryTargetSegment> | null;
};

/** The source language of the translation memory. */
export type DeepLTranslationMemorySourceLanguage = string;

/** The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request. */
export type DeepLTranslationMemoryTargetLanguage = string;

/** A translation of a source segment in one target language. */
export type DeepLTranslationMemoryTargetSegment = {
	/** A unique ID assigned to the target segment. */
	target_segment_id?: string | null;
	target_language?: DeepLTranslationMemoryTargetLanguage | null;
	/** The translated text. */
	target_text?: string | null;
	/** The time the translation was added, in the ISO 8601-1:2019 format. */
	creation_time?: string | null;
	/** The time the translation was last changed, in the ISO 8601-1:2019 format. */
	updated_time?: string | null;
	/** The time the translation was last applied to a translation request, in the ISO 8601-1:2019 format. Absent if it has never been used. */
	last_used_time?: string | null;
};

/** Breakdown of character usage by category. */
export type DeepLUsageBreakdown = {
	/** Total number of characters used. */
	total_characters?: number | null;
	/** Number of characters used for text translation. */
	text_translation_characters?: number | null;
	/** Number of characters used for document translation. */
	document_translation_characters?: number | null;
	/** Number of characters used for text improvement. */
	text_improvement_characters?: number | null;
	/** Duration of speech-to-text usage in minutes. */
	speech_to_text_minutes?: number | null;
};

export type DeepLUsageResponse = {
	/** Characters translated so far in the current billing period. */
	character_count?: number | null;
	/** Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field. */
	character_limit?: number | null;
	/** Documents translated so far in the current billing period. Only present for accounts with a document limit. */
	document_count?: number | null;
	/** Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit. */
	document_limit?: number | null;
	/** Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit. */
	team_document_count?: number | null;
	/** Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit. */
	team_document_limit?: number | null;
	/** Only present for API Pro users. Per-product usage details. */
	products?: Array<{
		/** The type of product (e.g., 'write', 'translate'). */
		product_type?: string | null;
		/** The billing unit for this product type. */
		billing_unit?: string | null;
		/** Units used for this product by this API key in the current period. */
		api_key_unit_count?: number | null;
		/** Total units used for this product in the current period. */
		account_unit_count?: number | null;
		/** Use api_key_unit_count instead. Characters used for this product by this API key in the current period." */
		api_key_character_count?: number | null;
		/** Use account_unit_count instead. Total characters used for this product in the current period." */
		character_count?: number | null;
	}> | null;
	/** Only present for API Pro users. Total characters used by this API key in the current period. */
	api_key_character_count?: number | null;
	/** Only present for API Pro users. Character limit for this API key in the current period. */
	api_key_character_limit?: number | null;
	/** Deprecated. Always returns 0. Use speech_to_text_minutes_count instead. */
	speech_to_text_milliseconds_count?: number | null;
	/** Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead. */
	speech_to_text_milliseconds_limit?: number | null;
	/** Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute. */
	speech_to_text_minutes_count?: number | null;
	/** Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period. */
	speech_to_text_minutes_limit?: number | null;
	/** Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute. */
	speech_to_speech_minutes_count?: number | null;
	/** Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period. */
	speech_to_speech_minutes_limit?: number | null;
	/** Only present for API Pro users. Start time of the current billing period (ISO 8601). */
	start_time?: string | null;
	/** Only present for API Pro users. End time of the current billing period (ISO 8601). */
	end_time?: string | null;
};

export type DeepLVoiceStreamingResponse = {
	/** The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming). */
	streaming_url?: string | null;
	/** A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only. */
	token?: string | null;
	/** Internal use only. A unique identifier for the requested stream. */
	session_id?: string | null;
};

export type DeepLOperationInputs = {
	'admin.getAnalytics': {
		/** Start date for the usage report (ISO 8601 date format). */
		start_date: string;
		/** End date for the usage report (ISO 8601 date format). */
		end_date: string;
		/** Optional parameter to group usage statistics. Possible values: * `key` - Group by API key * `key_and_day` - Group by API key and usage date */
		group_by?: 'key' | 'key_and_day';
	};
	'admin.getLanguagePairAnalytics': {
		/** Start date for the usage report (ISO 8601 date format). Must not be after the current UTC day, and must fall within the supported lookback window. See [Get language pair usage analytics](/api-reference/admin-api/get-language-pair-usage-analytics#date-range). */
		start_date: string;
		/** End date for the usage report (ISO 8601 date format). */
		end_date: string;
		/** Optional comma-separated list of dimensions to group usage by. Currently `key` is the only supported value: * `key` - Group by API key If omitted, usage is not split by API key. */
		group_by?: string;
		/** Optional parameter to control aggregation of usage statistics. Possible values: * `period` - Aggregate usage over the entire date range (default) * `day` - Group usage by individual UTC day */
		aggregate_by?: 'period' | 'day';
		/** Page number of the results to return. `next_page` in the response holds the page number of the following page. */
		page?: number;
	};
	'admin.listCustomTagAnalytics': {
		/** Start date for the usage report (ISO 8601 date format). */
		start_date: string;
		/** End date for the usage report (ISO 8601 date format). */
		end_date: string;
		/** Optional parameter to control aggregation of usage statistics. Possible values: * `period` - Aggregate usage over the entire date range (default) * `day` - Group usage by individual day */
		aggregate_by?: 'period' | 'day';
		/** Page number for pagination. Use the integer value returned in `next_page` from a previous response to retrieve the next page of results. */
		page?: number;
	};
	'bilingualGlossaries.create': {
		/** Name to be associated with the glossary. */
		name: string;
		source_lang: DeepLGlossarySourceLanguageInput;
		target_lang: DeepLGlossaryTargetLanguageInput;
		/** The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter. */
		entries: string;
		/** The format in which the glossary entries are provided. Formats currently available: - `tsv` (default) - tab-separated values - `csv` - comma-separated values See [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format. */
		entries_format: 'tsv' | 'csv';
	};
	'bilingualGlossaries.delete': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
	};
	'bilingualGlossaries.get': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
	};
	'bilingualGlossaries.getEntries': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
	};
	'bilingualGlossaries.list': Record<string, never>;
	'developerKeys.create': {
		label?: DeepLApiKeyLabelInput;
	};
	'developerKeys.deactivate': {
		key_id: DeepLApiKeyIdInput;
	};
	'developerKeys.list': Record<string, never>;
	'developerKeys.rename': {
		key_id: DeepLApiKeyIdInput;
		/** API key label. */
		label: string;
	};
	'developerKeys.setUsageLimits': {
		key_id: DeepLApiKeyIdInput;
		characters?: DeepLApiKeyUsageCharactersInput;
		speech_to_text_milliseconds?: DeepLApiKeyUsageSpeechToTextMillisecondsInput;
		speech_to_speech_milliseconds?: DeepLApiKeyUsageSpeechToSpeechMillisecondsInput;
	};
	'documents.download': {
		/** The document ID that was sent to the client when the document was uploaded to the API. */
		document_id: string;
		/** The document encryption key that was sent to the client when the document was uploaded to the API. */
		document_key: string;
	};
	'documents.getStatus': {
		/** The document ID that was sent to the client when the document was uploaded to the API. */
		document_id: string;
		/** The document encryption key that was sent to the client when the document was uploaded to the API. */
		document_key: string;
	};
	'documents.translate': {
		source_lang?: DeepLSourceLanguageInput;
		target_lang: DeepLTargetLanguageInput;
		/** The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported: * `docx` - Microsoft Word Document * `pptx` - Microsoft PowerPoint Document *… */
		file: FileInput;
		/** The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition. */
		filename?: string;
		/** File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file. */
		output_format?: string;
		/** Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`. Supported keys: * `suppress-image-types` - Leaves the specified types of images embedded in the… */
		input_conversion_options?: string;
		formality?: DeepLFormalityInput;
		/** A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language. Requires the `source_lang` parameter. The request returns a `400` if… */
		glossary_id?: string;
		/** Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter. Every listed glossary must contain a dictionary for the requested language pair. Requires the `source_lang`… */
		glossary_ids?: Array<string>;
		/** Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation. **Important:** The target language has to match the language of the style rule list. A list created for a root language (for example `en`) applies to that language and all of its variants (`EN-GB`,… */
		style_id?: string;
		translation_memory_id?: DeepLTranslationMemoryIdInput;
		translation_memory_threshold?: DeepLTranslationMemoryThresholdInput;
		/** Comma-separated list of up to 5 translation memory IDs to use for the translation. Each segment is compared against all of them and the best match is applied, wherever it is stored; the order of the list does not set a priority. `translation_memory_threshold` applies to every listed translation… */
		translation_memory_ids?: Array<string>;
		/** Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters. Rejected with `400` before the upload is accepted if the… */
		custom_instructions?: string;
		/** Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries, style rule lists and translation memories through one ID. The profile is applied once the document's source language is known: the glossaries with a dictionary for the language pair, the… */
		style_profile_id?: string;
		/** When `true`, adds a "Translated by DeepL" watermark to the translated document. Only supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark. */
		enable_watermark?: boolean;
		/** (beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.… */
		enable_quality_evaluation?: boolean;
		/** This parameter is maintained for backward compatibility and has no effect. */
		enable_beta_languages?: boolean;
	};
	'exampleDocuments.delete': {
		/** The ID of the example document to delete. A value that is not a UUID is rejected with `400 Bad Request`. */
		example_document_id: DeepLExampleDocumentIdInput;
	};
	'exampleDocuments.get': {
		/** The ID of the example document to retrieve. A value that is not a UUID is rejected with `400 Bad Request`. */
		example_document_id: DeepLExampleDocumentIdInput;
	};
	'exampleDocuments.getJob': {
		/** The identifier of the job, returned when you created the import. */
		job_id: string;
	};
	'exampleDocuments.list': {
		/** The index of the page to return, starting at 0. Use with `page_size` to get the next page of example documents. A negative value is rejected with `400 Bad Request`. */
		page?: number;
		/** The maximum number of example documents to return. A value above the [largest page size](/api-reference/example-documents/import-an-example-document#limits) is reduced to it. A value below 1 is rejected with `400 Bad Request`. */
		page_size?: number;
	};
	'exampleDocuments.startImport': {
		source_file: {
			/** The name of the file you intend to upload, including its extension. The extension selects how the file is read and must belong to a [supported file format](/api-reference/example-documents/import-an-example-document#supported-file-formats). A missing name, a name over the [length… */
			file_name: string;
			/** The MIME type of the file. Optional. A value over the [length limit](/api-reference/example-documents/import-an-example-document#limits) is rejected with `400 Bad Request`. */
			content_type?: string;
			/** The size of the file in bytes. Must be greater than 0. A missing or zero value, or one over the [file size limit](/api-reference/example-documents/import-an-example-document#limits), is rejected with `400 Bad Request`. */
			content_length: number;
		};
		parameters?: {
			/** The name to give the new example document. A value over the [length limit](/api-reference/example-documents/import-an-example-document#limits) is rejected with `400 Bad Request`. If you omit this, the example document is named after the file. */
			display_name?: string;
		};
	};
	'glossaries.create': {
		/** Name to be associated with the glossary. */
		name: string;
		/** Dictionaries to populate the glossary with. */
		dictionaries: Array<DeepLGlossaryDictionaryInput>;
	};
	'glossaries.delete': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
	};
	'glossaries.deleteDictionary': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
		source_lang: DeepLGlossarySourceLanguageInput;
		target_lang: DeepLMultilingualGlossaryTargetLanguageInput;
	};
	'glossaries.get': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
	};
	'glossaries.getEntries': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
		source_lang: DeepLGlossarySourceLanguageInput;
		target_lang: DeepLMultilingualGlossaryTargetLanguageInput;
	};
	'glossaries.list': Record<string, never>;
	'glossaries.replaceDictionary': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
		source_lang?: DeepLGlossarySourceLanguageInput;
		target_lang?: DeepLMultilingualGlossaryTargetLanguageInput;
		entries?: DeepLGlossaryEntriesInput;
		entries_format?: DeepLGlossaryEntriesFormatInput;
	};
	'glossaries.update': {
		/** A unique ID assigned to the glossary. */
		glossary_id: string;
		name?: DeepLGlossaryIdInput;
		/** Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array. */
		dictionaries?: Array<DeepLGlossaryDictionaryInput>;
	};
	'languages.list': {
		/** The resource to retrieve languages for. Supported values: `translate_text`, `translate_document`, `glossary`, `voice`, `write`, `style_rules`, `translation_memory`, `example_documents`. */
		resource:
			| 'translate_text'
			| 'translate_document'
			| 'glossary'
			| 'voice'
			| 'write'
			| 'style_rules'
			| 'translation_memory'
			| 'example_documents';
		/** Controls which languages and features are included in the response. By default, only stable languages and features are returned. Values can be combined with repeated parameters (e.g. `?include=beta&include=external`). - `beta`: Include languages and features in beta, in addition to stable -… */
		include?: Array<'beta' | 'external'>;
	};
	'languages.listResources': Record<string, never>;
	'qualityEvaluations.get': {
		/** The unique ID of the quality evaluation, returned as `quality_evaluation_job_id` when the document was [uploaded for translation](/api-reference/document/upload-and-translate-a-document). */
		job_id: string;
	};
	'spokenTerms.create': {
		/** Name for the Spoken Terms collection. */
		name: string;
		/** Array of term lists, one per language. */
		term_lists: Array<DeepLSpokenTermsListInputInput>;
	};
	'spokenTerms.delete': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
	};
	'spokenTerms.deleteList': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
		/** The language code (ISO 639-1) for the term list to delete. */
		lang: string;
	};
	'spokenTerms.get': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
	};
	'spokenTerms.getEntries': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
		/** The language code (ISO 639-1) for the term list to retrieve. */
		lang: string;
	};
	'spokenTerms.list': Record<string, never>;
	'spokenTerms.replaceList': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
		/** Language code (ISO 639-1) for this term list. */
		lang: string;
		/** Newline-separated list of terms, one term per line. Maximum 300 characters total. Terms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within… */
		entries: string;
	};
	'spokenTerms.update': {
		/** A unique ID assigned to the Spoken Terms collection. */
		spoken_terms_id: string;
		/** New name for the Spoken Terms collection. */
		name?: string;
		/** Term lists to merge with existing lists. */
		term_lists?: Array<DeepLSpokenTermsListInputInput>;
	};
	'styleProfiles.create': {
		/** Name for the style profile. At most 255 characters. An empty name is rejected with `400 Bad Request`. */
		name: string;
		/** Free-text description of the style profile. At most 1000 characters. Omit it to create the style profile without a description. */
		description?: string;
		/** The industry the style profile is written for. At most 255 characters. Omit it to create the style profile without an industry. */
		industry?: string;
		/** The IDs of the glossaries to link, highest priority first. The order only takes effect with `glossary_priority_order_enabled`. Defaults to an empty list. */
		glossary_ids?: Array<string>;
		/** The IDs of the style rule lists to link. At most one style rule list per target language. Defaults to an empty list. */
		style_rule_ids?: Array<string>;
		/** The IDs of the translation memories to link. Up to 5 translation memories per source language. Defaults to an empty list. */
		translation_memory_ids?: Array<string>;
		/** Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same source term, the one listed first wins. When `false`, the order has no effect. Defaults to `false`. */
		glossary_priority_order_enabled?: boolean;
	};
	'styleProfiles.delete': {
		/** The ID of the style profile to delete. */
		style_profile_id: DeepLStyleProfileIdInput;
	};
	'styleProfiles.get': {
		/** The ID of the style profile to retrieve. */
		style_profile_id: DeepLStyleProfileIdInput;
	};
	'styleProfiles.list': {
		/** The index of the first page to return. Use with `page_size` to get the next page of style profiles. */
		page?: number;
		/** The maximum number of style profiles to return. Values above 100 are reduced to 100. */
		page_size?: number;
	};
	'styleProfiles.update': {
		/** The ID of the style profile to update. */
		style_profile_id: DeepLStyleProfileIdInput;
		/** A new name for the style profile. At most 255 characters. An empty string is rejected with `400 Bad Request`. */
		name?: string;
		/** A new description for the style profile. At most 1000 characters. Send an empty string to clear it. */
		description?: string;
		/** A new industry for the style profile. At most 255 characters. Send an empty string to clear it. */
		industry?: string;
		/** The IDs of the glossaries to link, highest priority first. The order only takes effect with `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an empty list to unlink all of them. */
		glossary_ids?: Array<string>;
		/** The IDs of the style rule lists to link. At most one style rule list per target language. Replaces the linked style rule lists in full. Send an empty list to unlink all of them. */
		style_rule_ids?: Array<string>;
		/** The IDs of the translation memories to link. Up to 5 translation memories per source language. Replaces the linked translation memories in full. Send an empty list to unlink all of them. */
		translation_memory_ids?: Array<string>;
		/** Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same source term, the one listed first wins. When `false`, the order has no effect. */
		glossary_priority_order_enabled?: boolean;
	};
	'styleRules.create': {
		name: DeepLStyleRuleNameInput;
		language: DeepLStyleRuleLanguageInput;
		configured_rules?: DeepLConfiguredRulesInput;
		/** Array of custom instruction objects */
		custom_instructions?: Array<{
			/** Label for the custom instruction */
			label: string;
			/** Instruction text */
			prompt: string;
			/** Optional source language code */
			source_language?: string;
		}>;
	};
	'styleRules.createInstruction': {
		/** The ID of the style rule list */
		style_id: string;
		/** Label for the custom instruction */
		label: string;
		/** Instruction text */
		prompt: string;
		/** Optional source language code */
		source_language?: string;
	};
	'styleRules.delete': {
		/** The ID of the style rule list */
		style_id: string;
	};
	'styleRules.deleteInstruction': {
		/** The ID of the style rule list */
		style_id: string;
		/** The ID of the custom instruction */
		instruction_id: string;
	};
	'styleRules.get': {
		/** The ID of the style rule list */
		style_id: string;
	};
	'styleRules.getInstruction': {
		/** The ID of the style rule list */
		style_id: string;
		/** The ID of the custom instruction */
		instruction_id: string;
	};
	'styleRules.list': {
		/** The index of the first page to return. Use with `page_size` to get the next page of rule lists */
		page?: number;
		/** The maximum number of style rule lists to return. */
		page_size?: number;
		/** Determines if the rule list's `configured_rules` and `custom_instructions` should be included in the response body. */
		detailed?: boolean;
	};
	'styleRules.update': {
		/** The ID of the style rule list */
		style_id: string;
		name?: DeepLStyleRuleNameInput;
	};
	'styleRules.updateConfiguredRules': {
		/** The ID of the style rule list */
		style_id: string;
		dates_and_times?: {
			/** Formatting options for Calendar Era */
			calendar_era?: 'use_bc_and_ad' | 'use_bce_and_ce';
			/** Formatting options for Centuries */
			centuries?:
				| 'spell_out'
				| 'use_arabic_numerals'
				| 'use_numerals'
				| 'use_roman_numerals';
			/** Formatting options for Date Format */
			date_format?:
				| 'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months'
				| 'use_dd_period_mm_period_yyyy'
				| 'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months'
				| 'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days'
				| 'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days'
				| 'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days'
				| 'use_dd_slash_mm_slash_yyyy'
				| 'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months'
				| 'use_dd_space_spelled_out_month_space_yyyy'
				| 'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month'
				| 'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month'
				| 'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days'
				| 'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_\u516c\u5143\u524d_or_\u516c\u5143\u540e_with_arabic_numerals_in_parentheses'
				| 'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months'
				| 'use_numerals_only_with_leading_zero_for_single_digits'
				| 'use_numerals_only_without_leading_zero_for_single_digits'
				| 'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month'
				| 'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days'
				| 'use_traditional_calendar_system_with_chinese_numbers'
				| 'use_yyyy_chinese_word_\u5e74_mm_chinese_word_\u6708_dd_chinese_word_\u65e5_with_chinese_numbers'
				| 'use_yyyy_chinese_word_\u5e74_mm_chinese_word_\u6708_dd_chinese_word_\u65e5_without_leading_zero_for_single_digit_months_and_days'
				| 'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months'
				| 'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months'
				| 'use_yyyy_korean word_\ub144_space_mm_korean word_\uc6d4_space_dd_korean word_\uc77c_without_leading_zero_for_single_digit_days_and_months'
				| 'use_yyyy_period_mm_period_dd'
				| 'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months'
				| 'use_yyyy_slash_mm_slash_dd'
				| 'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months';
			/** Formatting options for Dates In Numerical Form */
			dates_in_numerical_form?:
				| 'use_dd_hyphen_mm_hyphen_yyyy'
				| 'use_dd_period_mm_period_yyyy'
				| 'use_dd_slash_mm_slash_yyyy';
			/** Formatting options for Decades */
			decades?:
				| 'spell_out'
				| 'use_apostrophe_yy'
				| 'use_yy_for_20th_century_but_yyyy_for_other_centuries'
				| 'use_yy_without_apostrophe'
				| 'use_yyyy';
			/** Formatting options for Hours Minutes Seconds Separator */
			hours_minutes_seconds_separator?: 'use_colon' | 'use_period';
			/** Formatting options for Hours Minutes Separator */
			hours_minutes_separator?:
				| 'use_colon_without_spaces'
				| 'use_letter_h_with_regular_space_on_either_side'
				| 'use_letter_h_without_spaces';
			/** Formatting options for Midnight In Numerals */
			midnight_in_numerals?: 'use_00_00' | 'use_24_00';
			/** Formatting options for Single Digit Days And Months */
			single_digit_days_and_months?:
				| 'do_not_use_leading_zero'
				| 'use_leading_zero';
			/** Formatting options for Single Digit Hours */
			single_digit_hours?: 'do_not_use_leading_zero' | 'use_leading_zero';
			/** Formatting options for Time Format */
			time_format?:
				| 'spell_out_time_in_words'
				| 'use_12_hour_clock_and_do_not_specify_morning_or_evening'
				| 'use_12_hour_clock_and_lowercase_am_or_pm_with_periods'
				| 'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
				| 'use_12_hour_clock_and_lowercase_am_or_pm_without_periods'
				| 'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
				| 'use_12_hour_clock_and_specify_morning_or_evening'
				| 'use_12_hour_clock_and_uppercase_am_or_pm_with_periods'
				| 'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
				| 'use_12_hour_clock_and_uppercase_am_or_pm_without_periods'
				| 'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm'
				| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals'
				| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals_with_chinese_word_\u70b9_for_hours'
				| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_arabic_numerals_with_chinese_words_\u65f6_and_\u5206_for_hours_and_minutes'
				| 'use_12_hour_clock_and_write_chinese_word_\u4e0a\u5348_or_\u4e0b\u5348_or_chinese_word_\u65e9\u4e0a_or_\u665a\u4e0a_followed_by_chinese_numbers_with_chinese_words_\u65f6_and_\u5206_for_hours_and_minutes'
				| 'use_12_hour_clock_with_arabic_numerals_and_colon'
				| 'use_12_hour_clock_with_korean_words_\uc2dc_and_\ubd84'
				| 'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods'
				| 'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods'
				| 'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces'
				| 'use_24_hour_clock'
				| 'use_24_hour_clock_with_arabic_numerals_and_colon'
				| 'use_24_hour_clock_with_colon_as_separator'
				| 'use_24_hour_clock_with_korean_words_\uc2dc_and_\ubd84'
				| 'use_24_hour_clock_with_period_as_separator'
				| 'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours'
				| 'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours'
				| 'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours'
				| 'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours'
				| 'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only';
			/** Formatting options for Writing Dates */
			writing_dates?:
				| 'use_dd_space_spelled_out_month_space_yyyy'
				| 'use_numerals';
			/** Formatting options for Years */
			years?:
				| 'use_apostrophe_yy'
				| 'use_common_era'
				| 'use_japanese_imperial_era'
				| 'use_yyyy';
		};
		formatting?: {
			/** Formatting options for Email Address Format */
			email_address_format?:
				| 'place_domain_in_parentheses'
				| 'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets'
				| 'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side'
				| 'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side'
				| 'replace_at_symbol_with_english_word_at_with_space_on_either_side'
				| 'use_standard_format';
			/** Formatting options for Phone Number Country Code Format */
			phone_number_country_code_format?:
				| 'use_00_before_country_code'
				| 'use_plus_sign_before_country_code';
			/** Formatting options for Phone Number Format */
			phone_number_format?:
				| 'do_not_use_spaces'
				| 'do_not_use_spaces_or_special_characters_between_digits_of_phone_number'
				| 'keep_original_format'
				| 'place_area_code_in_parentheses_followed_by_space'
				| 'separate_area_code_and_phone_number_with_slash'
				| 'separate_area_code_and_phone_number_with_space'
				| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens'
				| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods'
				| 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces'
				| 'use_north_american_numbering_plan_format'
				| 'use_space_after_country_code';
			/** Formatting options for Space Between Arabic Numerals And Unit */
			space_between_arabic_numerals_and_unit?: 'do_not_use';
			/** Formatting options for Space Between Chinese And English */
			space_between_chinese_and_english?: 'do_not_use';
			/** Formatting options for Space Between Chinese Characters And Arabic Numerals */
			space_between_chinese_characters_and_arabic_numerals?: 'do_not_use';
		};
		numbers?: {
			/** Formatting options for Approximate Numbers */
			approximate_numbers?: 'use_kanji_numbers';
			/** Formatting options for Currency Format */
			currency_format?:
				| 'spell_out'
				| 'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space'
				| 'spell_out_currency_name_followed_by_amount_in_chinese'
				| 'use_amount_followed_by_currency_symbol_without_space'
				| 'use_amount_followed_by_space_then_currency_symbol'
				| 'use_amount_followed_by_space_then_iso_code'
				| 'use_amount_followed_by_space_then_spell_out_currency_name'
				| 'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase'
				| 'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space'
				| 'use_amount_followed_by_spelled_out_currency_name_without_space'
				| 'use_currency_symbol_but_spell_out_if_no_symbol_exists'
				| 'use_currency_symbol_but_use_iso_code_if_no_symbol_exists'
				| 'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space'
				| 'use_currency_symbol_followed_by_amount_without_space'
				| 'use_currency_symbol_followed_by_space_then_amount'
				| 'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals'
				| 'use_full_width_currency_symbol_followed_by_amount_without_space'
				| 'use_half_width_currency_symbol_followed_by_amount_without_space'
				| 'use_half_width_currency_symbol_followed_by_space_then_amount'
				| 'use_iso_code'
				| 'use_iso_code_followed_by_space_then_amount'
				| 'use_iso_code_followed_by_space_then_amount_in_arabic_numerals';
			/** Formatting options for Decimal Numbers Less Than One */
			decimal_numbers_less_than_one?: 'always_use_0_before_decimal_separator';
			/** Formatting options for Decimal Separator */
			decimal_separator?:
				| 'use_comma_and_do_not_use_thousands_separator'
				| 'use_comma_as_decimal_separator'
				| 'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations'
				| 'use_period_and_do_not_use_thousands_separator'
				| 'use_period_as_decimal_separator';
			/** Formatting options for Dimensions Separator */
			dimensions_separator?:
				| 'use_multiplication_sign_between_dimensions_with_space_on_either_side'
				| 'use_multiplication_sign_between_dimensions_without_space_on_either_side'
				| 'use_x_between_dimensions_with_space_on_either_side'
				| 'use_x_between_dimensions_without_space_on_either_side';
			/** Formatting options for Equation Formula Reference */
			equation_formula_reference?: 'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text';
			/** Formatting options for Kanji Numbers */
			kanji_numbers?: 'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings';
			/** Formatting options for Large Number Format */
			large_number_format?:
				| 'always_use_arabic_numerals'
				| 'spell_out_large_numbers'
				| 'use_abbreviations_for_large_numbers'
				| 'use_chinese_characters_for_ten_thousands_and_hundred_millions'
				| 'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years'
				| 'use_kanji_for_trillions_hundred_millions_and_ten_thousands'
				| 'use_korean_words_\ub9cc_\uc5b5_\uc870_with_space'
				| 'use_korean_words_\ub9cc_\uc5b5_\uc870_without_space';
			/** Formatting options for Large Sums Of Money */
			large_sums_of_money?:
				| 'spell_out_italian_words_milione_and_miliardo'
				| 'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo';
			/** Formatting options for Large Sums Of Money Format */
			large_sums_of_money_format?:
				| 'use_amount_followed_by_abbreviation_for_million_or_billion_without_space'
				| 'use_amount_followed_by_space_then_abbreviation_for_million_or_billion'
				| 'use_amount_followed_by_space_then_english_word_million_or_billion';
			/** Formatting options for List Of Measurements With Units */
			list_of_measurements_with_units?: 'repeat_unit_for_each_measurement_in_list';
			/** Formatting options for Mathematical Expression Spacing */
			mathematical_expression_spacing?: 'use_space_between_elements_of_mathematical_expression_or_equation';
			/** Formatting options for Number Format */
			number_format?: 'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator';
			/** Formatting options for Number Separator */
			number_separator?:
				| 'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value'
				| 'use_chinese_comma_to_separate_numbers_in_abbreviations';
			/** Formatting options for Numbers Of 5 Digits Or More */
			numbers_of_5_digits_or_more?:
				| 'use_comma_as_decimal_separator_and_period_as_thousands_separator'
				| 'use_comma_as_decimal_separator_and_space_as_thousands_separator'
				| 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations'
				| 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations'
				| 'use_period_as_decimal_separator_and_comma_as_thousands_separator'
				| 'use_period_as_decimal_separator_and_space_as_thousands_separator';
			/** Formatting options for Numbers Up To 4 Digits */
			numbers_up_to_4_digits?:
				| 'use_comma_as_decimal_separator_and_period_as_thousands_separator'
				| 'use_comma_as_decimal_separator_and_space_as_thousands_separator'
				| 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations'
				| 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations'
				| 'use_period_as_decimal_separator_and_comma_as_thousands_separator'
				| 'use_period_as_decimal_separator_and_space_as_thousands_separator';
			/** Formatting options for Percentage Format */
			percentage_format?:
				| 'use_arabic_numerals_followed_by_percent_symbol_without_space'
				| 'use_chinese_numbers_followed_by_chinese_word_\u767e\u5206\u4e4b'
				| 'use_numerals_followed_by_full_width_percent_symbol_without_space'
				| 'use_numerals_followed_by_japanese_word_\u30d1\u30fc\u30bb\u30f3\u30c8_without_space'
				| 'use_numerals_followed_by_korean_word_\ud37c\uc13c\ud2b8'
				| 'use_numerals_followed_by_percent_symbol'
				| 'use_numerals_followed_by_space_then_german_word_prozent'
				| 'use_numerals_followed_by_space_then_half_width_percent_symbol'
				| 'use_numerals_followed_by_space_then_italian_word_per_cento'
				| 'use_numerals_followed_by_space_then_italian_word_percento'
				| 'use_numerals_followed_by_space_then_korean_word_\ud37c\uc13c\ud2b8'
				| 'use_numerals_followed_by_space_then_percent_symbol'
				| 'use_numerals_followed_by_space_then_spell_out_per_cent'
				| 'use_numerals_followed_by_space_then_spell_out_percent'
				| 'use_spanish_word_por_cien'
				| 'use_spanish_word_por_ciento';
			/** Formatting options for Reference To Symbol */
			reference_to_symbol?: 'spell_out_symbol_name_followed_by_symbol_in_parentheses';
			/** Formatting options for Spelling Out Units */
			spelling_out_units?:
				| 'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral'
				| 'always_abbreviate_units_of_measure'
				| 'always_spell_out_units_of_measure'
				| 'spell_out_units_in_korean'
				| 'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral'
				| 'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji'
				| 'use_si_symbols'
				| 'use_unit_symbols';
			/** Formatting options for Temperature Format */
			temperature_format?:
				| 'spell_out_unit'
				| 'spell_out_unit_followed_by_numerals_then_korean_word_\ub3c4'
				| 'use_arabic_numerals_followed_by_space_then_spell_out_unit'
				| 'use_arabic_numerals_followed_by_unit_symbol_without_space'
				| 'use_arabic_numerals_then_spell_out_unit'
				| 'use_chinese_numbers_then_spell_out_unit'
				| 'use_italian_word_grado_and_do_not_specify_temperature_scale'
				| 'use_numerals_followed_by_japanese_word_\u5ea6_without_space'
				| 'use_numerals_followed_by_korean_word_\ub3c4'
				| 'use_numerals_followed_by_space_then_spell_out_unit'
				| 'use_numerals_followed_by_space_then_unit_symbol'
				| 'use_numerals_followed_by_unit_symbol_without_space'
				| 'use_spanish_word_grado_and_do_not_specify_temperature_scale';
			/** Formatting options for Thousands Separator */
			thousands_separator?:
				| 'do_not_use'
				| 'do_not_use_thousands_separator'
				| 'use_comma'
				| 'use_comma_to_separate_large_numbers_into_units_of_three'
				| 'use_period'
				| 'use_period_as_thousands_separator'
				| 'use_space'
				| 'use_space_as_thousands_separator'
				| 'use_space_to_separate_large_numbers_into_units_of_three'
				| 'use_straight_apostrophe_as_thousands_separator';
			/** Formatting options for Units Of Measure Spacing */
			units_of_measure_spacing?:
				| 'do_not_use_space_between_numeral_and_unit_of_measure'
				| 'use_space_between_numeral_and_unit_of_measure';
			/** Formatting options for Use Of Hiragana And Kanji */
			use_of_hiragana_and_kanji?: 'use_hiragana_japanese_word_\u304b\u6240_or_\u304b\u6708_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_\u7b87\u6240_or_\u7b87\u6708_when_using_kanji_numbers';
			/** Formatting options for Writing Numbers */
			writing_numbers?:
				| 'always_use_kanji_numbers'
				| 'use_arabic_numerals'
				| 'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural'
				| 'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural';
			/** Formatting options for Zero Format */
			zero_format?:
				| 'use_chinese_word_\u3007_for_numbering'
				| 'use_chinese_word_\u96f6_for_measurement';
		};
		punctuation?: {
			/** Formatting options for Abbreviations */
			abbreviations?:
				| 'do_not_separate_abbreviated_words'
				| 'separate_each_abbreviated_word_with_period_and_space'
				| 'separate_each_abbreviated_word_with_period_without_space'
				| 'separate_each_abbreviated_word_with_space_without_period';
			/** Formatting options for Acronyms */
			acronyms?: 'do_not_use_periods';
			/** Formatting options for Ampersand Abbreviation Spacing */
			ampersand_abbreviation_spacing?:
				| 'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation'
				| 'use_spaces_before_and_after_ampersand_as_part_of_abbreviation';
			/** Formatting options for Ampersand Usage */
			ampersand_usage?:
				| 'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations'
				| 'use_full_width_ampersand'
				| 'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations'
				| 'use_half_width_ampersand';
			/** Formatting options for Apostrophe */
			apostrophe?: 'use_curly_apostrophes' | 'use_straight_apostrophes';
			/** Formatting options for Bracket */
			bracket?:
				| 'use_hexagonal_brackets'
				| 'use_lenticular_brackets'
				| 'use_parentheses'
				| 'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period';
			/** Formatting options for Chinese Mixed With English */
			chinese_mixed_with_english?:
				| 'do_not_place_english_in_quotation_marks'
				| 'place_english_in_quotation_marks';
			/** Formatting options for Colon */
			colon?: 'use_full_width_colon' | 'use_half_width_colon';
			/** Formatting options for Colon Between Hours And Minutes Or Chapters And Verses */
			colon_between_hours_and_minutes_or_chapters_and_verses?: 'do_not_use_space_before_or_after_colon';
			/** Formatting options for Colon In Heading */
			colon_in_heading?: 'use_space_after_colon_not_before';
			/** Formatting options for Colon To Replace Versus Or To */
			colon_to_replace_versus_or_to?: 'do_not_use_space_before_or_after_colon';
			/** Formatting options for Comma After Conjunctive Adverbs */
			comma_after_conjunctive_adverbs?: 'do_not_use' | 'use';
			/** Formatting options for Comma After I E And E G */
			comma_after_i_e_and_e_g?: 'do_not_use' | 'use';
			/** Formatting options for Comma After Short Introductory Phrase */
			comma_after_short_introductory_phrase?: 'do_not_use' | 'use';
			/** Formatting options for Comma And Semicolon */
			comma_and_semicolon?:
				| 'use_comma_between_clauses'
				| 'use_semicolon_between_clauses';
			/** Formatting options for Corner Bracket And Periods */
			corner_bracket_and_periods?: 'add_period_after_closing_corner_bracket_at_end_of_sentence';
			/** Formatting options for Corner Brackets And Periods */
			corner_brackets_and_periods?: 'do_not_add_period_before_closing_corner_bracket_when_sentence_continues';
			/** Formatting options for Dash */
			dash?: 'use_em_dash' | 'use_hyphen' | 'use_tilde';
			/** Formatting options for Ellipsis */
			ellipsis?:
				| 'use_ellipsis_character'
				| 'use_one_ellipsis_character'
				| 'use_six_dots_at_the_bottom'
				| 'use_six_dots_in_the_center'
				| 'use_three_dots_at_the_bottom'
				| 'use_three_dots_in_the_center'
				| 'use_three_ellipsis_characters'
				| 'use_three_periods'
				| 'use_three_periods_without_spaces'
				| 'use_three_spaced_periods'
				| 'use_two_ellipsis_characters';
			/** Formatting options for Em Dash */
			em_dash?: 'use_double_em_dash';
			/** Formatting options for Emphasis */
			emphasis?: 'use_double_corner_brackets';
			/** Formatting options for Exclamation Marks */
			exclamation_marks?: 'do_not_use';
			/** Formatting options for Explanatory Note Indicator */
			explanatory_note_indicator?: 'use_double_em_dash' | 'use_parentheses';
			/** Formatting options for Full Sentence In Round Brackets */
			full_sentence_in_round_brackets?: 'add_period_before_closing_round_bracket';
			/** Formatting options for Highlighting Specific Expressions */
			highlighting_specific_expressions?:
				| 'use_single_curly_quotation_marks'
				| 'use_single_straight_quotation_marks';
			/** Formatting options for Japanese Reference Materials */
			japanese_reference_materials?: 'use_double_corner_brackets';
			/** Formatting options for Parentheses For Supplementary Information */
			parentheses_for_supplementary_information?: 'use_parentheses_without_space_on_either_side';
			/** Formatting options for Passage Of Time And Movement Between Locations */
			passage_of_time_and_movement_between_locations?: 'use_double_em_dash';
			/** Formatting options for Periods And Commas */
			periods_and_commas?:
				| 'use_full_width_japanese_periods_and_full_width_japanese_commas'
				| 'use_full_width_japanese_periods_and_full_width_non_japanese_commas'
				| 'use_full_width_non_japanese_periods_and_full_width_japanese_commas'
				| 'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas';
			/** Formatting options for Periods In Academic Degrees */
			periods_in_academic_degrees?: 'do_not_use' | 'use';
			/** Formatting options for Periods In Direct Quotes */
			periods_in_direct_quotes?: 'do_not_use' | 'use';
			/** Formatting options for Periods In Uppercase Initialisms And Acronyms */
			periods_in_uppercase_initialisms_and_acronyms?: 'do_not_use';
			/** Formatting options for Plus Sign Usage */
			plus_sign_usage?: 'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun';
			/** Formatting options for Possessives Of Proper Names Ending In S Style */
			possessives_of_proper_names_ending_in_s_style?:
				| 'add_apostrophe_only'
				| 'add_apostrophe_s';
			/** Formatting options for Quotation Mark */
			quotation_mark?:
				| 'use_curly_quotation_marks'
				| 'use_double_curly_quotation_marks'
				| 'use_double_straight_quotation_marks'
				| 'use_guillemets'
				| 'use_straight_quotation_marks';
			/** Formatting options for Quotation Mark And Apostrophe */
			quotation_mark_and_apostrophe?:
				| 'use_curly_quotation_marks_and_apostrophes'
				| 'use_double_and_single_curly_quotation_marks_and_curly_apostrophes'
				| 'use_double_and_single_straight_quotation_marks_and_straight_apostrophes'
				| 'use_guillemets_and_curly_apostrophes'
				| 'use_guillemets_and_straight_apostrophes'
				| 'use_straight_quotation_marks_and_apostrophes';
			/** Formatting options for Quotation Style */
			quotation_style?:
				| 'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations'
				| 'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations'
				| 'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations'
				| 'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations'
				| 'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations'
				| 'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations'
				| 'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations'
				| 'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations'
				| 'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations'
				| 'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations'
				| 'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations'
				| 'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations'
				| 'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations';
			/** Formatting options for Range Indicator */
			range_indicator?:
				| 'use_en_dash_with_spaces'
				| 'use_en_dash_without_space_on_either_side'
				| 'use_en_dash_without_spaces'
				| 'use_english_word_to'
				| 'use_full_width_dash'
				| 'use_full_width_wave_dash'
				| 'use_german_word_bis'
				| 'use_half_width_dash'
				| 'use_hyphen'
				| 'use_hyphen_with_space_on_either_side'
				| 'use_hyphen_with_spaces'
				| 'use_hyphen_without_space_on_either_side'
				| 'use_hyphen_without_spaces'
				| 'use_italian_words_da_a'
				| 'use_japanese_word_\u304b\u3089'
				| 'use_korean_words_\ubd80\ud130_\uae4c\uc9c0'
				| 'use_spanish_words_de_a'
				| 'use_tilde';
			/** Formatting options for Related Phrases Indicator */
			related_phrases_indicator?: 'use_comma' | 'use_hyphen' | 'use_middle_dot';
			/** Formatting options for Round Brackets */
			round_brackets?:
				| 'use_full_width_round_brackets'
				| 'use_half_width_round_brackets';
			/** Formatting options for Salutation */
			salutation?:
				| 'do_not_use_comma_after_salutation_capitalize_following_word'
				| 'use_colon_after_salutation'
				| 'use_comma_after_salutation'
				| 'use_exclamation_mark_after_salutation';
			/** Formatting options for Sentence Break Indicator */
			sentence_break_indicator?:
				| 'use_em_dash_with_space_on_either_side'
				| 'use_em_dash_without_space_on_either_side'
				| 'use_en_dash_with_space_on_either_side';
			/** Formatting options for Serial Comma */
			serial_comma?:
				| 'do_not_use'
				| 'do_not_use_serial_comma_when_using_chinese_comma'
				| 'use'
				| 'use_serial_comma_when_using_comma';
			/** Formatting options for Setting Off Non Quoted Phrases */
			setting_off_non_quoted_phrases?:
				| 'use_full_width_quotation_marks'
				| 'use_half_width_quotation_marks';
			/** Formatting options for Slash */
			slash?:
				| 'do_not_use_spaces_before_and_after_slashes'
				| 'use_spaces_before_and_after_slashes'
				| 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash'
				| 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash';
			/** Formatting options for Slash Usage */
			slash_usage?: 'do_not_use_slash_to_symbolize_english_word_or';
			/** Formatting options for Spacing And Punctuation */
			spacing_and_punctuation?: 'do_not_use_space' | 'use_regular_space';
			/** Formatting options for Text In Round Brackets Referring To Previous Sentence */
			text_in_round_brackets_referring_to_previous_sentence?:
				| 'add_period_after_closing_round_bracket'
				| 'add_period_before_closing_round_bracket';
			/** Formatting options for Text In Round Brackets Supplementing Preceding Text */
			text_in_round_brackets_supplementing_preceding_text?: 'add_period_after_closing_round_bracket';
			/** Formatting options for Titles Of Books And Newspapers */
			titles_of_books_and_newspapers?:
				| 'use_double_angle_brackets'
				| 'use_double_corner_brackets'
				| 'use_double_straight_quotation_marks';
			/** Formatting options for Titles Of Creative Works Trade Names Laws And Regulations */
			titles_of_creative_works_trade_names_laws_and_regulations?:
				| 'use_single_angle_brackets'
				| 'use_single_corner_brackets'
				| 'use_single_straight_quotation_marks';
			/** Formatting options for Uppercase Acronyms */
			uppercase_acronyms?: 'do_not_use_spaces' | 'use_spaces';
		};
		spelling_and_grammar?: {
			/** Formatting options for Abbreviating French Word Numero */
			abbreviating_french_word_numero?:
				| 'abbreviate_as_n_then_degree_symbol'
				| 'abbreviate_as_n_then_o_in_superscript'
				| 'abbreviate_as_no';
			/** Formatting options for Abbreviation Usage */
			abbreviation_usage?:
				| 'do_not_use_abbreviations'
				| 'do_not_use_abbreviations_unless_necessary'
				| 'use_abbreviations'
				| 'use_abbreviations_as_needed';
			/** Formatting options for Accents And Cedillas */
			accents_and_cedillas?:
				| 'do_not_use_on_capital_letters'
				| 'never_use'
				| 'use_even_on_capital_letters';
			/** Formatting options for Accents In Verbs Conjugated Like French Word Céder */
			'accents_in_verbs_conjugated_like_french_word_c\u00e9der'?:
				| 'use_acute_accent'
				| 'use_grave_accent';
			/** Formatting options for Accents With Subject Verb Inversion */
			accents_with_subject_verb_inversion?:
				| 'use_acute_accent'
				| 'use_grave_accent';
			/** Formatting options for Active Passive Voice */
			active_passive_voice?:
				| 'use_active_voice_if_subject_is_prominent_and_agent_is_clear'
				| 'use_active_voice_to_describe_operations_with_user_as_subject'
				| 'use_active_voice_unless_agent_is_unknown_or_irrelevant'
				| 'use_passive_voice_as_needed'
				| 'use_passive_voice_for_automatic_operations_from_user_perspective'
				| 'use_passive_voice_if_agent_is_unknown_or_irrelevant';
			/** Formatting options for All Caps */
			all_caps?:
				| 'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns'
				| 'do_not_use_all_caps_except_for_acronyms_or_brand_names';
			/** Formatting options for Complete Sentences */
			complete_sentences?: 'always_write_complete_sentences';
			/** Formatting options for Compound Nouns */
			compound_nouns?: 'write_as_one_word' | 'write_with_hyphen';
			/** Formatting options for Conjunctions */
			conjunctions?: 'never_start_sentence_with_coordinating_conjunction';
			/** Formatting options for Contractions */
			contractions?:
				| 'do_not_use_contractions'
				| 'use_contractions'
				| 'use_contractions_but_avoid_negative_contractions';
			/** Formatting options for Established Loanwords */
			established_loanwords?:
				| 'use_as_is'
				| 'use_native_or_sino_korean_equivalents';
			/** Formatting options for Eszett */
			eszett?: 'replace_eszett_with_ss';
			/** Formatting options for Foreign Word Translation */
			foreign_word_translation?:
				| 'use_equivalent_expressions_in_chinese'
				| 'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names'
				| 'use_literal_translation'
				| 'use_localized_names_for_brands_with_official_chinese_translations'
				| 'use_mixture_of_transliteration_and_translation'
				| 'use_transliteration';
			/** Formatting options for French Verbs Ending In Eler And Eter */
			french_verbs_ending_in_eler_and_eter?:
				| 'transcribe_open_e_sound_by_doubling_next_consonant'
				| 'transcribe_open_e_sound_with_grave_accent';
			/** Formatting options for I And U With Circumflex Accents */
			i_and_u_with_circumflex_accents?:
				| 'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones'
				| 'use_circumflex_accents';
			/** Formatting options for Informal Address Pronouns */
			informal_address_pronouns?:
				| 'capitalize_informal_address_pronouns'
				| 'do_not_capitalize_informal_address_pronouns';
			/** Formatting options for Latin Abbreviations */
			latin_abbreviations?: 'do_not_use_latin_abbreviations';
			/** Formatting options for Passive Voice */
			passive_voice?: 'avoid_passive_voice_when_agent_is_known';
			/** Formatting options for Past Participle Of French Word Laisser Followed By Infinitive */
			past_participle_of_french_word_laisser_followed_by_infinitive?:
				| 'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb'
				| 'use_invariable_form_french_word_laiss\u00e9';
			/** Formatting options for Personal Titles */
			personal_titles?: 'abbreviate' | 'do_not_abbreviate';
			/** Formatting options for Pluralizing Foreign Words */
			pluralizing_foreign_words?:
				| 'use_french_spelling_rules'
				| 'use_original_language_spelling';
			/** Formatting options for Quotation Modification */
			quotation_modification?:
				| 'do_not_modify_text_in_quotation_marks'
				| 'modify_text_in_quotation_marks_according_to_custom_rules';
			/** Formatting options for Spanish Word Solo */
			spanish_word_solo?:
				| 'never_use_acute_accent'
				| 'use_acute_accent_when_used_as_adverb';
			/** Formatting options for Special Characters */
			special_characters?: 'never_use_symbols';
			/** Formatting options for Spelled Out Numbers */
			spelled_out_numbers?:
				| 'use_hyphens'
				| 'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et';
			/** Formatting options for Umlauts */
			umlauts?: 'replace_umlauts_with_ae_oe_ue';
			/** Formatting options for Unestablished Loanwords */
			unestablished_loanwords?:
				| 'paraphrase_in_korean'
				| 'use_as_is'
				| 'use_as_is_with_explanation_in_parentheses';
		};
		style_and_tone?: {
			/** Formatting options for Abbreviations */
			abbreviations?:
				| 'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily'
				| 'use_abbreviations_and_symbols';
			/** Formatting options for Addressing Non Binary People */
			addressing_non_binary_people?:
				| 'use_spanish_word_elle'
				| 'use_spanish_word_ellx';
			/** Formatting options for Addressing The Reader */
			addressing_the_reader?:
				| 'use_formal_french_word_vous'
				| 'use_formal_italian_word_lei'
				| 'use_informal_french_word_tu'
				| 'use_informal_italian_word_tu';
			/** Formatting options for Anglicisms */
			anglicisms?: 'avoid_anglicisms_when_there_is_a_french_equivalent';
			/** Formatting options for Binary Representation Of Gender */
			binary_representation_of_gender?:
				| 'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used'
				| 'replace_binary_representations_of_gender_with_gender_neutral_language'
				| 'use_neutral_pronouns';
			/** Formatting options for Complex Sentences */
			complex_sentences?: 'avoid_unnecessarily_complex_sentences';
			/** Formatting options for Country Names */
			country_names?: 'use_long_form' | 'use_short_form';
			/** Formatting options for Declarative Endings */
			declarative_endings?:
				| 'mix_hapsho_and_haeyo_styles'
				| 'use_hae_style'
				| 'use_haeyo_style'
				| 'use_hapsho_style'
				| 'use_hara_style';
			/** Formatting options for Default First Person Pronoun */
			default_first_person_pronoun?:
				| 'do_not_use_first_person_pronouns'
				| 'omit_first_person_subject_when_clear_from_context'
				| 'use_first_person_pronouns';
			/** Formatting options for Default Second Person Pronoun */
			default_second_person_pronoun?:
				| 'do_not_use_second_person_pronouns'
				| 'use_second_person_pronouns';
			/** Formatting options for Directional Language */
			directional_language?: 'do_not_use_directional_language';
			/** Formatting options for Double Negatives */
			double_negatives?: 'do_not_use_double_negatives' | 'use_double_negatives';
			/** Formatting options for Formality */
			formality?: 'use_casual_tone' | 'use_formal_tone';
			/** Formatting options for Gender Neutral Language Readability */
			gender_neutral_language_readability?: 'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability';
			/** Formatting options for Gender Unspecified */
			gender_unspecified?:
				| 'use_both_masculine_and_feminine_forms'
				| 'use_gender_neutral_terms'
				| 'use_masculine_form_only'
				| 'use_middle_dots'
				| 'use_parentheses'
				| 'use_periods';
			/** Formatting options for Gender Unspecified Or Mixed */
			gender_unspecified_or_mixed?:
				| 'use_both_feminine_and_masculine_forms'
				| 'use_feminine_form_only'
				| 'use_inclusive_nouns_and_adjectives'
				| 'use_masculine_form_only'
				| 'use_neutral_nouns_and_adjectives';
			/** Formatting options for Idioms Colloquialisms And Culture Specific References */
			idioms_colloquialisms_and_culture_specific_references?: 'do_not_use';
			/** Formatting options for Inflected Words Masculine Noun Agreement */
			inflected_words_masculine_noun_agreement?: 'place_masculine_nouns_closest_to_inflected_words';
			/** Formatting options for Instructions Style */
			instructions_style?:
				| 'use_imperative'
				| 'use_indicative'
				| 'use_infinitive'
				| 'use_modal_verbs'
				| 'use_passive_voice';
			/** Formatting options for Mixing Styles */
			mixing_styles?: 'do_not_mix_desu_masu_style_and_dearu_style';
			/** Formatting options for Modal Verbs */
			modal_verbs?: 'avoid_modal_verbs';
			/** Formatting options for Personal Vs Impersonal Style */
			personal_vs_impersonal_style?:
				| 'use_impersonal_style'
				| 'use_personal_style';
			/** Formatting options for Positive Vs Negative Language */
			positive_vs_negative_language?: 'use_positive_language';
			/** Formatting options for Proximity Agreement */
			proximity_agreement?: 'use';
			/** Formatting options for Reader Action Required */
			reader_action_required?: 'use_you_must_when_action_is_required_from_reader';
			/** Formatting options for Redundant Introductory Phrases */
			redundant_introductory_phrases?:
				| 'avoid_redundant_introductory_phrases'
				| 'do_not_use_redundant_phrases_that_refer_to_current_text';
			/** Formatting options for Redundant Phrases */
			redundant_phrases?:
				| 'avoid_relativizing_and_redundant_phrases'
				| 'do_not_use_redundant_phrases';
			/** Formatting options for Referring To Non Binary People */
			referring_to_non_binary_people?: 'use_the_singular_and_plural_schwa';
			/** Formatting options for Short Vs Long Words */
			short_vs_long_words?: 'use_short_words';
			/** Formatting options for Simple Words And Sentences */
			simple_words_and_sentences?: 'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech';
			/** Formatting options for Text Position References */
			text_position_references?: 'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead';
			/** Formatting options for Tone */
			tone?:
				| 'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability'
				| 'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression';
			/** Formatting options for Verbal Vs Nominal Style */
			verbal_vs_nominal_style?: 'use_nominal_style' | 'use_verbal_style';
		};
		vocabulary?: {
			/** Formatting options for Abbreviations */
			abbreviations?: 'write_original_term_then_abbreviation_and_explanation';
			/** Formatting options for Loanwords */
			loanwords?:
				| 'add_explanation_to_loanword_if_difficult_to_rephrase'
				| 'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible'
				| 'rephrase_loanword_with_another_expression_if_not_established'
				| 'use_loanword_as_is_if_well_established';
		};
	};
	'styleRules.updateInstruction': {
		/** The ID of the style rule list */
		style_id: string;
		/** The ID of the custom instruction */
		instruction_id: string;
		/** Updated label for the custom instruction */
		label: string;
		/** Updated instruction text */
		prompt: string;
		/** Optional source language code */
		source_language?: string;
	};
	'text.correct': {
		/** Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested. */
		text: Array<string>;
		target_lang?: DeepLTargetLanguageWriteInput;
	};
	'text.rephrase': {
		/** Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested. */
		text: Array<string>;
		target_lang?: DeepLTargetLanguageWriteInput;
		writing_style?: DeepLWritingStyleInput;
		tone?: DeepLWritingToneInput;
	};
	'text.translate': {
		/** An optional custom reporting tag used to attribute this request's usage to a team, project, customer, or other category of your choosing. Values are limited to 100 characters. See [How to use custom reporting tags](/docs/learning-how-tos/examples-and-guides/how-to-use-custom-reporting-tags) for… */
		'X-DeepL-Reporting-Tag'?: string;
		/** Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts… */
		text: Array<string>;
		source_lang?: DeepLSourceLanguageInput;
		target_lang: DeepLTargetLanguageInput;
		context?: DeepLContextInput;
		show_billed_characters?: DeepLShowBilledCharactersInput;
		split_sentences?: DeepLSplitSentencesOptionInput;
		preserve_formatting?: DeepLPreserveFormattingOptionInput;
		formality?: DeepLFormalityInput;
		model_type?: DeepLModelTypeInput;
		/** Specify the glossary to use for the translation. The glossary needs a dictionary for the language pair of the request. If `source_lang` is omitted, DeepL detects the source language and uses the dictionary for the detected language pair. The request returns a `400` if the glossary has no… */
		glossary_id?: string;
		/** Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation. Every listed glossary must contain a dictionary for the requested language pair. If `source_lang` is omitted, DeepL detects the source language and… */
		glossary_ids?: Array<string>;
		/** Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation. **Important:** The target language has to match the language of the style rule list. A list created for a root language (for example `en`) applies to that language and all of its variants (`EN-GB`,… */
		style_id?: string;
		translation_memory_id?: DeepLTranslationMemoryIdInput;
		translation_memory_threshold?: DeepLTranslationMemoryThresholdInput;
		show_translation_memory_matches?: DeepLShowTranslationMemoryMatchesInput;
		/** Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters. */
		custom_instructions?: Array<string>;
		/** Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries, style rule lists and translation memories through one ID. The profile is applied per text once the source language is known: the glossaries with a dictionary for the text's language pair, the… */
		style_profile_id?: string;
		/** All customizations of the request in one object: glossaries, a style rule list, custom instructions, translation memories and example documents. For new integrations we recommend this object over the individual customization parameters. Each field behaves like the parameter it corresponds to.… */
		customizations?: {
			/** Up to 5 glossaries to use for the translation, in the order they should be applied. Corresponds to `glossary_ids`: every listed glossary must contain a dictionary for the language pair of the request. If `source_lang` is omitted, DeepL detects the source language and uses the dictionaries for… */
			glossary_ids?: Array<string>;
			/** The [style rule list](/docs/customize/using-style-rules) to use for the translation. Corresponds to `style_id`: the target language has to match the language of the style rule list. */
			style_rule_id?: string;
			/** Up to 10 instructions of at most 300 characters each. Corresponds to `custom_instructions`, including its target language restriction. */
			custom_instructions?: Array<string>;
			/** Up to 5 translation memories to use for the translation, with an optional matching threshold. With one entry, this corresponds to `translation_memory_id` and `translation_memory_threshold`. With several, each segment is compared against all of them and the best match is applied, wherever it is… */
			translation_memories?: Array<{
				id: DeepLTranslationMemoryIdInput;
				/** The minimum matching percentage required for a translation memory segment to be applied, between 50 and 100. Defaults to 75. A value outside this range is rejected with `400 Bad Request`. */
				threshold?: number;
			}>;
			/** Up to 10 [example documents](/docs/customize/using-example-documents) whose style, tone and terminology the translation adapts to, in the order they should be applied. A document must be fully imported and written in the target language; a document in another language is left out without an… */
			example_document_ids?: Array<string>;
		};
		tag_handling?: DeepLTagHandlingOptionInput;
		tag_handling_version?: DeepLTagHandlingVersionOptionInput;
		outline_detection?: DeepLOutlineDetectionOptionInput;
		/** This parameter is maintained for backward compatibility and has no effect. */
		enable_beta_languages?: boolean;
		/** Comma-separated list of XML tags which never split sentences. */
		non_splitting_tags?: Array<string>;
		/** Comma-separated list of XML tags which always cause splits. */
		splitting_tags?: Array<string>;
		/** Comma-separated list of XML tags that indicate text not to be translated. */
		ignore_tags?: Array<string>;
	};
	'translationMemories.delete': {
		/** The ID of the translation memory to delete. */
		translation_memory_id: DeepLTranslationMemoryIdInput;
	};
	'translationMemories.get': {
		/** The ID of the translation memory to retrieve. */
		translation_memory_id: DeepLTranslationMemoryIdInput;
	};
	'translationMemories.getJob': {
		/** The identifier of the job, returned when you created the import or export. */
		job_id: string;
	};
	'translationMemories.list': {
		/** The index of the first page to return. Use with `page_size` to get the next page of translation memories. */
		page?: number;
		/** The maximum number of translation memories to return. Values above 100 are reduced to 100. */
		page_size?: number;
	};
	'translationMemories.listSegments': {
		/** The ID of the translation memory whose segments you want to list. */
		translation_memory_id: DeepLTranslationMemoryIdInput;
		/** The maximum number of segments to return per page. Values above 100 are reduced to 100. */
		page_size?: number;
		/** The `next_page_cursor` from a previous response. Omit this on your first call. Treat the value as opaque: do not build or modify it yourself. */
		page_cursor?: string;
		/** Return only segments where this text appears in the source or in any target translation. Must be at least 2 characters. */
		filter_text?: string;
		/** Whether `filter_text` is matched case-sensitively. */
		filter_case_sensitive?: boolean;
	};
	'translationMemories.startExport': {
		/** The ID of the translation memory to export. */
		translation_memory_id: DeepLTranslationMemoryIdInput;
	};
	'translationMemories.startImport': {
		source_file: {
			/** The name of the TMX file you intend to upload, including its extension. At most 100 characters. */
			file_name: string;
			/** The MIME type of the file. Defaults to `application/xml`, which is correct for TMX. TMX is currently the only supported import format. At most 127 characters. */
			content_type?: string;
			/** The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize value is rejected with `400 Bad Request`. */
			content_length: number;
		};
		parameters?: {
			/** The name to give the new translation memory. If you omit this, the translation memory is created without a name. */
			display_name?: string;
		};
	};
	'usage.get': Record<string, never>;
	'voice.createRealtimeSession': {
		/** An optional custom reporting tag used to attribute this request's usage to a team, project, customer, or other category of your choosing. Values are limited to 100 characters. See [How to use custom reporting tags](/docs/learning-how-tos/examples-and-guides/how-to-use-custom-reporting-tags) for… */
		'X-DeepL-Reporting-Tag'?: string;
		message_format?: DeepLVoiceMessageFormatInput;
		source_media_content_type: DeepLVoiceSourceMediaContentTypeInput;
		source_language?: DeepLVoiceSourceLanguageInput;
		source_language_mode?: DeepLVoiceSourceLanguageModeInput;
		target_languages?: DeepLVoiceTargetLanguagesInput;
		target_media_languages?: DeepLVoiceTargetMediaLanguagesInput;
		target_media_content_type?: DeepLVoiceTargetMediaContentTypeInput;
		target_media_voice?: DeepLVoiceTargetMediaVoiceInput;
		spoken_terms_id?: DeepLSpokenTermsIdInput;
		/** Specify the glossary to use for the target transcripts (translations). For new integrations we recommend the more general `glossary_ids`. Cannot be used together with `glossary_ids`. */
		glossary_id?: string;
		/** Specify the glossaries to use for the target transcripts (translations), as an array of glossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to the translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs are ignored. In… */
		glossary_ids?: Array<string>;
		formality?: DeepLVoiceFormalityInput;
	};
	'voice.reconnect': {
		/** The latest ephemeral token obtained for the stream. */
		token: string;
	};
};

export type DeepLOperationOutputs = {
	'admin.getAnalytics': DeepLAdminUsageReport;
	'admin.getLanguagePairAnalytics': DeepLLanguagePairUsageReport;
	'admin.listCustomTagAnalytics': DeepLCustomTagUsageReport;
	'bilingualGlossaries.create': DeepLMonolingualGlossary;
	'bilingualGlossaries.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'bilingualGlossaries.get': DeepLMonolingualGlossary;
	'bilingualGlossaries.getEntries': {
		/** The response body as text. */
		text: string;
		/** The content type DeepL answered with. */
		contentType: string | null;
	};
	'bilingualGlossaries.list': {
		glossaries?: Array<DeepLMonolingualGlossary> | null;
	};
	'developerKeys.create': DeepLApiKey;
	'developerKeys.deactivate': DeepLApiKey;
	'developerKeys.list': Array<DeepLApiKey>;
	'developerKeys.rename': DeepLApiKey;
	'developerKeys.setUsageLimits': DeepLApiKey;
	'documents.download': FileOutput;
	'documents.getStatus': {
		/** A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status. */
		document_id?: string | null;
		/** A short description of the state the document translation process is currently in. Possible values are: * `queued` - the translation job is waiting in line to be processed * `translating` - the translation is currently ongoing * `done` - the translation is done and the translated document is… */
		status?: string | null;
		/** Estimated number of seconds until the translation is done. This parameter is only included while `status` is `"translating"`. */
		seconds_remaining?: number | null;
		/** The number of characters billed to your account. The characters will only be billed after a successful download request. */
		billed_characters?: number | null;
		/** A short description of the error, if available. Note that the content is subject to change. This parameter may be included if an error occurred during translation. */
		error_message?: string | null;
	};
	'documents.translate': {
		/** A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests. */
		document_id?: string | null;
		/** A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document. */
		document_key?: string | null;
		/** (beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll). */
		quality_evaluation_job_id?: string | null;
	};
	'exampleDocuments.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'exampleDocuments.get': DeepLExampleDocument;
	'exampleDocuments.getJob': DeepLExampleDocumentJob;
	'exampleDocuments.list': {
		example_documents?: Array<DeepLExampleDocument> | null;
		/** The total number of example documents available. */
		total_count?: number | null;
	};
	'exampleDocuments.startImport': {
		/** The identifier of the import job. Use it to poll the job's status. */
		job_id?: string | null;
		/** A signed URL to `PUT` the file to. Do not send your `Authorization` header with the upload request. */
		upload_url?: string | null;
		/** The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After this time, create a new import job. */
		expires_at?: string | null;
	};
	'glossaries.create': DeepLMultilingualGlossary;
	'glossaries.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.deleteDictionary': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'glossaries.get': DeepLMultilingualGlossary;
	'glossaries.getEntries': {
		/** The dictionaries of the glossary, each with its entries in the requested format. */
		dictionaries?: Array<DeepLMultilingualGlossaryEntries> | null;
	};
	'glossaries.list': {
		glossaries?: Array<DeepLMultilingualGlossary> | null;
	};
	'glossaries.replaceDictionary': DeepLMultilingualGlossaryEntriesInformation;
	'glossaries.update': DeepLMultilingualGlossary;
	'languages.list': Array<{
		/** The language code (BCP 47). */
		lang?: string | null;
		/** Name of the language in English. */
		name?: string | null;
		/** Whether this language can be used as a source language with the specified resource. */
		usable_as_source?: boolean | null;
		/** Whether this language can be used as a target language with the specified resource. */
		usable_as_target?: boolean | null;
		/** Availability status of this language. */
		status?: string | null;
		/** Features supported for this language with the specified resource. Always present; empty object if no optional features are supported. Each key is a feature name; the value is an object with at least a `status` field. Consult `GET /v3/languages/resources` to determine whether a feature must be… */
		features?: Record<
			string,
			{
				/** Availability status of this feature for this language. */
				status?: string | null;
			}
		> | null;
	}>;
	'languages.listResources': Array<{
		/** The resource identifier. */
		name?: string | null;
		/** Features supported by this resource. Each feature indicates which languages must support it for the feature to be available — source, target, or both. */
		features?: Array<{
			/** The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`. */
			name?: string | null;
			/** If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent. */
			needs_source_support?: boolean | null;
			/** If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent. */
			needs_target_support?: boolean | null;
		}> | null;
	}>;
	'qualityEvaluations.get':
		| (DeepLQualityEvaluationDone | DeepLQualityEvaluationFailed)
		| DeepLQualityEvaluationProcessing;
	'spokenTerms.create': DeepLSpokenTerms;
	'spokenTerms.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'spokenTerms.deleteList': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'spokenTerms.get': DeepLSpokenTerms;
	'spokenTerms.getEntries': DeepLSpokenTermsEntries;
	'spokenTerms.list': {
		spoken_terms?: Array<DeepLSpokenTerms> | null;
	};
	'spokenTerms.replaceList': DeepLSpokenTermsList;
	'spokenTerms.update': DeepLSpokenTerms;
	'styleProfiles.create': DeepLStyleProfile;
	'styleProfiles.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'styleProfiles.get': DeepLStyleProfile;
	'styleProfiles.list': {
		style_profiles?: Array<DeepLStyleProfile> | null;
		/** The total number of style profiles available to the account. */
		total_count?: number | null;
	};
	'styleProfiles.update': DeepLStyleProfile;
	'styleRules.create': DeepLStyleRuleList;
	'styleRules.createInstruction': DeepLCustomInstruction;
	'styleRules.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'styleRules.deleteInstruction': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'styleRules.get': DeepLStyleRuleList;
	'styleRules.getInstruction': DeepLCustomInstruction;
	'styleRules.list': {
		style_rules?: Array<DeepLStyleRuleList> | null;
	};
	'styleRules.update': DeepLStyleRuleList;
	'styleRules.updateConfiguredRules': DeepLStyleRuleList;
	'styleRules.updateInstruction': DeepLCustomInstruction;
	'text.correct': {
		improvements?: Array<{
			/** The language detected in the source text. */
			detected_source_language?: string | null;
			/** The target language specified by the request. */
			target_language?: string | null;
			/** The corrected text. */
			text?: string | null;
		}> | null;
	};
	'text.rephrase': {
		improvements?: Array<{
			/** The language detected in the source text. */
			detected_source_language?: string | null;
			/** The target language specified by the request. */
			target_language?: string | null;
			/** The improved text. */
			text?: string | null;
		}> | null;
	};
	'text.translate': {
		translations?: Array<{
			/** The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified. */
			detected_source_language?: string | null;
			/** The translated text. */
			text?: string | null;
			/** Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true. */
			billed_characters?: number | null;
			/** Indicates the translation model used. Only present if model_type parameter is included in the request. */
			model_type_used?: string | null;
			/** The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied. */
			tag_handling_version?: string | null;
			/** Details about the customizations applied to this text. Present if the `show_translation_memory_matches` parameter is set to true, or if a request with several translation memories in `customizations.translation_memories` left one out or could not search all of them. */
			customizations?: {
				/** The translation memories of `customizations.translation_memories` that could not be used for this text, each once, with the reason. A translation memory left out because of the search limit is not listed here; see `translation_memory_search_capped`. Only returned for requests that list several… */
				skipped_translation_memories?: Array<{
					translation_memory_id?: DeepLTranslationMemoryId | null;
					/** Why the translation memory was left out: * `not_found` - it does not exist or your account cannot access it * `language_pair_not_supported` - it does not support the language pair of the text */
					reason?: string | null;
				}> | null;
				/** `true` when the listed translation memories were too large to search in full for this text, so a better match may exist in one that was not searched. Only returned for requests that list several translation memories, and omitted otherwise. */
				translation_memory_search_capped?: boolean | null;
				/** The translation memory segments that were integrated into the translated text, in text order. An empty list means nothing from the translation memory reached the output. A stored segment that was found but not used does not appear. A fuzzy match that was adapted can be reported in several pieces. */
				translation_memory_matches?: Array<{
					translation_memory_id?: DeepLTranslationMemoryId | null;
					/** Identifier of the matched segment inside the translation memory. */
					segment_id?: string | null;
					/** Similarity between the source text and the matched segment, up to 100. 100 means the two are identical. */
					match_score?: number | null;
					/** Where the segment appears in `text`, as half-open ranges of Unicode code points: `start` is the index of the first code point and `end` is one past the last, as in [span ranges](/api-reference/quality-evaluations/poll#span-ranges). A range that does not start the text includes the whitespace… */
					text_ranges?: Array<{
						/** Position of the first code point of the range. */
						start?: number | null;
						/** Position after the last code point of the range. */
						end?: number | null;
					}> | null;
				}> | null;
			} | null;
		}> | null;
	};
	'translationMemories.delete': {
		/** DeepL accepted the call; it answered with no body. */
		success: true;
	};
	'translationMemories.get': DeepLTranslationMemory;
	'translationMemories.getJob': DeepLTranslationMemoryJob;
	'translationMemories.list': {
		translation_memories?: Array<DeepLTranslationMemory> | null;
		/** The total number of translation memories available. */
		total_count?: number | null;
	};
	'translationMemories.listSegments': {
		/** The segments on this page. */
		segments?: Array<DeepLTranslationMemorySegment> | null;
		/** The total number of segments in the translation memory. This is not reduced by `filter_text`, so a filtered request still reports the full count. Do not use it to predict how many results a filtered query returns. */
		segment_count?: number | null;
		/** The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page. */
		next_page_cursor?: string | null;
	};
	'translationMemories.startExport': DeepLCreateTranslationMemoryExport;
	'translationMemories.startImport': {
		/** The identifier of the import job. Use it to poll the job's status. */
		job_id?: string | null;
		/** A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the upload request. */
		upload_url?: string | null;
		/** The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After this time, create a new import job. */
		expires_at?: string | null;
	};
	'usage.get': DeepLUsageResponse;
	'voice.createRealtimeSession': DeepLVoiceStreamingResponse;
	'voice.reconnect': DeepLVoiceStreamingResponse;
};
