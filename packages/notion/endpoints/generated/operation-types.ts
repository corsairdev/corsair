// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
import type { FileInput } from 'corsair/http';

type In_annotationRequest = {
	bold?: boolean;
	italic?: boolean;
	strikethrough?: boolean;
	underline?: boolean;
	code?: boolean;
	color?: In_apiColor;
};
type In_apiColor =
	| 'default'
	| 'gray'
	| 'brown'
	| 'orange'
	| 'yellow'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red'
	| 'default_background'
	| 'gray_background'
	| 'brown_background'
	| 'orange_background'
	| 'yellow_background'
	| 'green_background'
	| 'blue_background'
	| 'purple_background'
	| 'pink_background'
	| 'red_background';
type In_boardViewConfigRequest = {
	type: 'board';
	group_by: In_groupByConfigRequest;
	sub_group_by?: In_groupByConfigRequest | null;
	properties?: Array<In_viewPropertyConfigRequest> | null;
	cover?: In_coverConfigRequest | null;
	cover_size?: ('small' | 'medium' | 'large') | null;
	cover_aspect?: ('contain' | 'cover') | null;
	card_layout?: ('list' | 'compact') | null;
};
type In_buttonPropertyConfigurationRequest = {
	type?: 'button';
	button: In_emptyObject;
};
type In_calendarViewConfigRequest = {
	type: 'calendar';
	date_property_id: string;
	properties?: Array<In_viewPropertyConfigRequest> | null;
	view_range?: ('week' | 'month') | null;
	show_weekends?: boolean | null;
};
type In_chartAggregationRequest = {
	aggregator:
		| 'count'
		| 'count_values'
		| 'sum'
		| 'average'
		| 'median'
		| 'min'
		| 'max'
		| 'range'
		| 'unique'
		| 'empty'
		| 'not_empty'
		| 'percent_empty'
		| 'percent_not_empty'
		| 'checked'
		| 'unchecked'
		| 'percent_checked'
		| 'percent_unchecked'
		| 'earliest_date'
		| 'latest_date'
		| 'date_range';
	property_id?: string;
};
type In_chartReferenceLineRequest = {
	value: number;
	label: string;
	color:
		| 'gray'
		| 'lightgray'
		| 'brown'
		| 'yellow'
		| 'orange'
		| 'green'
		| 'blue'
		| 'purple'
		| 'pink'
		| 'red';
	dash_style: 'solid' | 'dash';
	id?: string;
};
type In_chartViewConfigRequest = {
	type: 'chart';
	chart_type: 'column' | 'bar' | 'line' | 'donut' | 'number';
	x_axis?: In_groupByConfigRequest | null;
	y_axis?: In_chartAggregationRequest | null;
	x_axis_property_id?: string | null;
	y_axis_property_id?: string | null;
	value?: In_chartAggregationRequest | null;
	sort?:
		| (
				| 'manual'
				| 'x_ascending'
				| 'x_descending'
				| 'y_ascending'
				| 'y_descending'
		  )
		| null;
	color_theme?:
		| (
				| 'gray'
				| 'blue'
				| 'yellow'
				| 'green'
				| 'purple'
				| 'teal'
				| 'orange'
				| 'pink'
				| 'red'
				| 'auto'
				| 'colorful'
		  )
		| null;
	height?: ('small' | 'medium' | 'large' | 'extra_large') | null;
	hide_empty_groups?: boolean | null;
	legend_position?: ('off' | 'bottom' | 'side') | null;
	show_data_labels?: boolean | null;
	axis_labels?: ('none' | 'x_axis' | 'y_axis' | 'both') | null;
	grid_lines?: ('none' | 'horizontal' | 'vertical' | 'both') | null;
	cumulative?: boolean | null;
	smooth_line?: boolean | null;
	hide_line_fill_area?: boolean | null;
	group_style?: ('normal' | 'percent' | 'side_by_side') | null;
	y_axis_min?: number | null;
	y_axis_max?: number | null;
	donut_labels?: ('none' | 'value' | 'name' | 'name_and_value') | null;
	hide_title?: boolean | null;
	stack_by?: In_groupByConfigRequest | null;
	reference_lines?: Array<In_chartReferenceLineRequest> | null;
	caption?: string | null;
	color_by_value?: boolean | null;
};
type In_checkboxGroupByConfigRequest = {
	type: 'checkbox';
	property_id: string;
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_checkboxPropertyConfigurationRequest = {
	type?: 'checkbox';
	checkbox: In_emptyObject;
};
type In_checkboxPropertyFilter =
	| {
			equals: boolean;
	  }
	| {
			does_not_equal: boolean;
	  };
type In_contentWithExpressionRequest = {
	expression: string;
};
type In_contentWithRichTextAndColorRequest = {
	rich_text: Array<In_richTextItemRequest>;
	color?: In_apiColor;
};
type In_contentWithRichTextColorAndIconUpdateRequest = {
	rich_text?: Array<In_richTextItemRequest>;
	icon?: In_pageIconRequest;
	color?: In_apiColor;
};
type In_contentWithRichTextRequest = {
	rich_text: Array<In_richTextItemRequest>;
};
type In_contentWithTableRowRequest = {
	cells: Array<Array<In_richTextItemRequest>>;
};
type In_coverConfigRequest = {
	type: 'page_cover' | 'page_content' | 'property';
	property_id?: string;
};
type In_createDatabaseForViewRequest = {
	parent: {
		type: 'page_id';
		page_id: In_idRequest;
	};
	position?: {
		type: 'after_block';
		block_id: In_idRequest;
	};
	show_data_source_title?: boolean;
};
type In_createdByPropertyConfigurationRequest = {
	type?: 'created_by';
	created_by: In_emptyObject;
};
type In_createdTimePropertyConfigurationRequest = {
	type?: 'created_time';
	created_time: In_emptyObject;
};
type In_customEmojiPageIconRequest = {
	type?: 'custom_emoji';
	custom_emoji: {
		id: In_idRequest;
		name?: string;
		url?: string;
	};
};
type In_dateGroupByConfigRequest = {
	type: 'date' | 'created_time' | 'last_edited_time';
	property_id: string;
	group_by: 'relative' | 'day' | 'week' | 'month' | 'year';
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
	start_day_of_week?: 0 | 1;
};
type In_dateOrRelativeDate = string | In_relativeDateValue;
type In_datePropertyConfigurationRequest = {
	type?: 'date';
	date: In_emptyObject;
};
type In_datePropertyFilter =
	| (
			| {
					equals: In_dateOrRelativeDate;
			  }
			| {
					before: In_dateOrRelativeDate;
			  }
			| {
					after: In_dateOrRelativeDate;
			  }
			| {
					on_or_before: In_dateOrRelativeDate;
			  }
			| {
					on_or_after: In_dateOrRelativeDate;
			  }
			| {
					this_week: In_emptyObject;
			  }
			| {
					past_week: In_emptyObject;
			  }
			| {
					past_month: In_emptyObject;
			  }
			| {
					past_year: In_emptyObject;
			  }
			| {
					next_week: In_emptyObject;
			  }
			| {
					next_month: In_emptyObject;
			  }
			| {
					next_year: In_emptyObject;
			  }
	  )
	| In_existencePropertyFilter;
type In_dateRequest = {
	start: string;
	end?: string | null;
	time_zone?: In_timeZoneRequest | null;
};
type In_emailPropertyConfigurationRequest = {
	type?: 'email';
	email: In_emptyObject;
};
type In_emojiPageIconRequest = {
	type?: 'emoji';
	emoji: In_emojiRequest;
};
type In_emojiRequest = string;
type In_emptyObject = Record<string, never>;
type In_equationRichTextItemRequest = {
	type?: 'equation';
	equation: {
		expression: string;
	};
};
type In_existencePropertyFilter =
	| {
			is_empty: true;
	  }
	| {
			is_not_empty: true;
	  };
type In_externalFileRequest = {
	url: In_textRequest;
};
type In_externalPageCoverRequest = {
	type?: 'external';
	external: {
		url: string;
	};
};
type In_externalPageIconRequest = {
	type?: 'external';
	external: {
		url: string;
	};
};
type In_fileUploadIdRequest = {
	id: In_idRequest;
};
type In_fileUploadPageCoverRequest = {
	type?: 'file_upload';
	file_upload: {
		id: string;
	};
};
type In_fileUploadPageIconRequest = {
	type?: 'file_upload';
	file_upload: {
		id: string;
	};
};
type In_fileUploadWithOptionalNameRequest = {
	file_upload: In_fileUploadIdRequest;
	type?: 'file_upload';
	name?: In_stringRequest;
};
type In_filesPropertyConfigurationRequest = {
	type?: 'files';
	files: In_emptyObject;
};
type In_formViewConfigRequest = {
	type: 'form';
	is_form_closed?: boolean | null;
	anonymous_submissions?: boolean | null;
	submission_permissions?:
		| ('none' | 'comment_only' | 'reader' | 'read_and_write' | 'editor')
		| null;
};
type In_formulaCheckboxSubGroupByRequest = {
	type: 'checkbox';
	sort: In_groupSortRequest;
};
type In_formulaDateSubGroupByRequest = {
	type: 'date';
	group_by: 'relative' | 'day' | 'week' | 'month' | 'year';
	sort: In_groupSortRequest;
	start_day_of_week?: 0 | 1;
};
type In_formulaGroupByConfigRequest = {
	type: 'formula';
	property_id: string;
	group_by:
		| In_formulaDateSubGroupByRequest
		| In_formulaTextSubGroupByRequest
		| In_formulaNumberSubGroupByRequest
		| In_formulaCheckboxSubGroupByRequest;
	hide_empty_groups?: boolean;
};
type In_formulaNumberSubGroupByRequest = {
	type: 'number';
	sort: In_groupSortRequest;
	range_start?: number;
	range_end?: number;
	range_size?: number;
};
type In_formulaPropertyConfigurationRequest = {
	type?: 'formula';
	formula: {
		expression?: string;
	};
};
type In_formulaPropertyFilter =
	| {
			string: In_textPropertyFilter;
	  }
	| {
			checkbox: In_checkboxPropertyFilter;
	  }
	| {
			number: In_numberPropertyFilter;
	  }
	| {
			date: In_datePropertyFilter;
	  };
type In_formulaTextSubGroupByRequest = {
	type: 'text';
	group_by: 'exact' | 'alphabet_prefix';
	sort: In_groupSortRequest;
};
type In_galleryViewConfigRequest = {
	type: 'gallery';
	properties?: Array<In_viewPropertyConfigRequest> | null;
	cover?: In_coverConfigRequest | null;
	cover_size?: ('small' | 'medium' | 'large') | null;
	cover_aspect?: ('contain' | 'cover') | null;
	card_layout?: ('list' | 'compact') | null;
};
type In_groupByConfigRequest =
	| In_selectGroupByConfigRequest
	| In_statusGroupByConfigRequest
	| In_personGroupByConfigRequest
	| In_relationGroupByConfigRequest
	| In_dateGroupByConfigRequest
	| In_textGroupByConfigRequest
	| In_numberGroupByConfigRequest
	| In_checkboxGroupByConfigRequest
	| In_formulaGroupByConfigRequest;
type In_groupFilterOperatorArray = Array<
	| In_propertyOrTimestampFilter
	| (
			| {
					or: In_propertyOrTimestampFilterArray;
			  }
			| {
					and: In_propertyOrTimestampFilterArray;
			  }
	  )
>;
type In_groupObjectRequest = {
	id: In_idRequest;
	name?: string | null;
	object?: 'group';
};
type In_groupSortRequest = {
	type: 'manual' | 'ascending' | 'descending';
};
type In_headerContentWithRichTextAndColorRequest = {
	rich_text: Array<In_richTextItemRequest>;
	color?: In_apiColor;
	is_toggleable?: boolean;
};
type In_iconPageIconRequest = {
	type?: 'icon';
	icon: {
		name: In_noticonName;
		color?: In_noticonColor;
	};
};
type In_idRequest = string;
type In_initialDataSourceRequest = {
	properties?: { [key: string]: In_propertyConfigurationRequest };
};
type In_internalFileRequest = {
	url: string;
	expiry_time?: string;
};
type In_internalOrExternalFileWithNameRequest =
	| {
			file: In_internalFileRequest;
			name: In_stringRequest;
			type?: 'file';
	  }
	| {
			external: In_externalFileRequest;
			name: In_stringRequest;
			type?: 'external';
	  };
type In_languageRequest =
	| 'abap'
	| 'abc'
	| 'agda'
	| 'arduino'
	| 'ascii art'
	| 'assembly'
	| 'bash'
	| 'basic'
	| 'bnf'
	| 'c'
	| 'c#'
	| 'c++'
	| 'clojure'
	| 'coffeescript'
	| 'coq'
	| 'css'
	| 'dart'
	| 'dhall'
	| 'diff'
	| 'docker'
	| 'ebnf'
	| 'elixir'
	| 'elm'
	| 'erlang'
	| 'f#'
	| 'flow'
	| 'fortran'
	| 'gherkin'
	| 'glsl'
	| 'go'
	| 'graphql'
	| 'groovy'
	| 'haskell'
	| 'hcl'
	| 'html'
	| 'idris'
	| 'java'
	| 'javascript'
	| 'json'
	| 'julia'
	| 'kotlin'
	| 'latex'
	| 'less'
	| 'lisp'
	| 'livescript'
	| 'llvm ir'
	| 'lua'
	| 'makefile'
	| 'markdown'
	| 'markup'
	| 'matlab'
	| 'mathematica'
	| 'mermaid'
	| 'nix'
	| 'notion formula'
	| 'objective-c'
	| 'ocaml'
	| 'pascal'
	| 'perl'
	| 'php'
	| 'plain text'
	| 'powershell'
	| 'prolog'
	| 'protobuf'
	| 'purescript'
	| 'python'
	| 'r'
	| 'racket'
	| 'reason'
	| 'ruby'
	| 'rust'
	| 'sass'
	| 'scala'
	| 'scheme'
	| 'scss'
	| 'shell'
	| 'smalltalk'
	| 'solidity'
	| 'sql'
	| 'swift'
	| 'toml'
	| 'typescript'
	| 'vb.net'
	| 'verilog'
	| 'vhdl'
	| 'visual basic'
	| 'webassembly'
	| 'xml'
	| 'yaml'
	| 'java/c/c++/c#';
type In_lastEditedByPropertyConfigurationRequest = {
	type?: 'last_edited_by';
	last_edited_by: In_emptyObject;
};
type In_lastEditedTimePropertyConfigurationRequest = {
	type?: 'last_edited_time';
	last_edited_time: In_emptyObject;
};
type In_lastVisitedTimePropertyConfigurationRequest = {
	type?: 'last_visited_time';
	last_visited_time: In_emptyObject;
};
type In_listViewConfigRequest = {
	type: 'list';
	properties?: Array<In_viewPropertyConfigRequest> | null;
};
type In_locationPropertyConfigurationRequest = {
	type?: 'location';
	location: In_emptyObject;
};
type In_mapViewConfigRequest = {
	type: 'map';
	height?: ('small' | 'medium' | 'large' | 'extra_large') | null;
	map_by?: string | null;
	properties?: Array<In_viewPropertyConfigRequest> | null;
};
type In_meetingNotesPropertyFilter = {
	property:
		| 'title'
		| 'attendees'
		| 'created_time'
		| 'created_by'
		| 'last_edited_time'
		| 'last_edited_by'
		| 'notion://meeting_notes/attendees';
	filter:
		| {
				operator:
					| 'string_is'
					| 'string_is_not'
					| 'string_contains'
					| 'string_does_not_contain'
					| 'string_starts_with'
					| 'string_ends_with';
				value: {
					type: 'exact';
					value: string;
				};
		  }
		| {
				operator: 'person_contains' | 'person_does_not_contain';
				value: Array<
					| {
							type: 'exact';
							value: {
								table: 'notion_user';
								id: string;
							};
					  }
					| {
							type: 'relative';
							value: 'me';
					  }
				>;
		  }
		| {
				operator:
					| 'date_is'
					| 'date_is_before'
					| 'date_is_after'
					| 'date_is_on_or_before'
					| 'date_is_on_or_after';
				value:
					| {
							type: 'relative';
							value:
								| 'today'
								| 'tomorrow'
								| 'yesterday'
								| 'one_week_ago'
								| 'one_week_from_now'
								| 'one_month_ago'
								| 'one_month_from_now';
					  }
					| {
							type: 'exact';
							value:
								| {
										type: 'date';
										start_date: string;
								  }
								| {
										type: 'datetime';
										start_date: string;
										start_time: string;
										time_zone: string;
								  };
					  };
				use_end?: boolean;
		  }
		| {
				operator: 'date_is_within' | 'date_is_relative_to';
				value:
					| {
							type: 'relative';
							value: 'custom';
							direction: 'past' | 'future';
							unit: 'year' | 'month' | 'week' | 'day';
							count: number;
					  }
					| {
							type: 'relative';
							value: 'surrounding';
							unit: 'year' | 'month' | 'week' | 'day';
					  }
					| {
							type: 'relative';
							value:
								| 'this_week'
								| 'the_past_week'
								| 'the_past_month'
								| 'the_past_year'
								| 'the_next_week'
								| 'the_next_month'
								| 'the_next_year';
					  }
					| {
							type: 'exact';
							value: {
								type: 'daterange';
								start_date?: string;
								end_date?: string;
							};
					  };
				use_end?: boolean;
		  }
		| {
				operator: 'is_empty' | 'is_not_empty';
		  };
};
type In_mentionRichTextItemRequest = {
	type?: 'mention';
	mention:
		| {
				type?: 'user';
				user: In_partialUserObjectRequest;
		  }
		| {
				type?: 'date';
				date: In_dateRequest;
		  }
		| {
				type?: 'page';
				page: {
					id: In_idRequest;
				};
		  }
		| {
				type?: 'database';
				database: {
					id: In_idRequest;
				};
		  }
		| {
				type?: 'template_mention';
				template_mention: In_templateMentionRequest;
		  }
		| {
				type?: 'custom_emoji';
				custom_emoji: {
					id: In_idRequest;
					name?: string;
					url?: string;
				};
		  };
};
type In_multiSelectPropertyConfigurationRequest = {
	type?: 'multi_select';
	multi_select: {
		options?: Array<{
			name: string;
			color?: In_selectColor;
			description?: string | null;
		}>;
	};
};
type In_multiSelectPropertyFilter =
	| (
			| {
					contains: In_stringOrStringArray;
			  }
			| {
					does_not_contain: In_stringOrStringArray;
			  }
	  )
	| In_existencePropertyFilter;
type In_noticonColor =
	| 'gray'
	| 'lightgray'
	| 'brown'
	| 'yellow'
	| 'orange'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red';
type In_noticonName = string;
type In_numberFormat = string;
type In_numberGroupByConfigRequest = {
	type: 'number';
	property_id: string;
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
	range_start?: number;
	range_end?: number;
	range_size?: number;
};
type In_numberPropertyConfigurationRequest = {
	type?: 'number';
	number: {
		format?: In_numberFormat;
	};
};
type In_numberPropertyFilter =
	| (
			| {
					equals: number;
			  }
			| {
					does_not_equal: number;
			  }
			| {
					greater_than: number;
			  }
			| {
					less_than: number;
			  }
			| {
					greater_than_or_equal_to: number;
			  }
			| {
					less_than_or_equal_to: number;
			  }
	  )
	| In_existencePropertyFilter;
type In_pageCoverRequest =
	| In_fileUploadPageCoverRequest
	| In_externalPageCoverRequest;
type In_pageIconRequest =
	| In_fileUploadPageIconRequest
	| In_emojiPageIconRequest
	| In_externalPageIconRequest
	| In_customEmojiPageIconRequest
	| In_iconPageIconRequest;
type In_pagePropertiesRequest = {
	[key: string]:
		| {
				title: Array<In_richTextItemRequest>;
				type?: 'title';
		  }
		| {
				rich_text: Array<In_richTextItemRequest>;
				type?: 'rich_text';
		  }
		| {
				number: number | null;
				type?: 'number';
		  }
		| {
				url: In_textRequest | null;
				type?: 'url';
		  }
		| {
				select:
					| {
							id: In_stringRequest;
							name?: In_textRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
					| {
							name: In_textRequest;
							id?: In_stringRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
					| null;
				type?: 'select';
		  }
		| {
				multi_select: Array<
					| {
							id: In_stringRequest;
							name?: In_textRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
					| {
							name: In_textRequest;
							id?: In_stringRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
				>;
				type?: 'multi_select';
		  }
		| {
				people: Array<In_partialUserObjectRequest | In_groupObjectRequest>;
				type?: 'people';
		  }
		| {
				email: In_stringRequest | null;
				type?: 'email';
		  }
		| {
				phone_number: In_stringRequest | null;
				type?: 'phone_number';
		  }
		| {
				date: In_dateRequest | null;
				type?: 'date';
		  }
		| {
				checkbox: boolean;
				type?: 'checkbox';
		  }
		| {
				relation: Array<In_relationItemPropertyValueResponse>;
				type?: 'relation';
		  }
		| {
				files: Array<
					| In_internalOrExternalFileWithNameRequest
					| In_fileUploadWithOptionalNameRequest
				>;
				type?: 'files';
		  }
		| {
				status:
					| {
							id: In_stringRequest;
							name?: In_textRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
					| {
							name: In_textRequest;
							id?: In_stringRequest;
							color?: In_selectColor;
							description?: In_textRequest | null;
					  }
					| null;
				type?: 'status';
		  }
		| {
				place: {
					lat: number;
					lon: number;
					name?: string | null;
					address?: string | null;
					aws_place_id?: string | null;
					google_place_id?: string | null;
				} | null;
				type?: 'place';
		  }
		| {
				verification:
					| {
							state: 'verified';
							date?: In_dateRequest;
					  }
					| {
							state: 'unverified';
					  };
				type?: 'verification';
		  };
};
type In_pageWriteNotificationsSchema = {
	mode: 'default' | 'silent';
};
type In_partialUserObjectRequest = {
	id: In_idRequest;
	object?: 'user';
};
type In_peoplePropertyConfigurationRequest = {
	type?: 'people';
	people: In_emptyObject;
};
type In_peoplePropertyFilter =
	| (
			| {
					contains: In_personIdOrMe;
			  }
			| {
					does_not_contain: In_personIdOrMe;
			  }
	  )
	| In_existencePropertyFilter;
type In_personGroupByConfigRequest = {
	type: 'person' | 'created_by' | 'last_edited_by';
	property_id: string;
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_personIdOrMe = In_idRequest | 'me';
type In_phoneNumberPropertyConfigurationRequest = {
	type?: 'phone_number';
	phone_number: In_emptyObject;
};
type In_placePropertyConfigurationRequest = {
	type?: 'place';
	place: In_emptyObject;
};
type In_propertyConfigurationRequest = In_propertyConfigurationRequestCommon &
	(
		| In_numberPropertyConfigurationRequest
		| In_formulaPropertyConfigurationRequest
		| In_selectPropertyConfigurationRequest
		| In_multiSelectPropertyConfigurationRequest
		| In_statusPropertyConfigurationRequest
		| In_relationPropertyConfigurationRequest
		| In_rollupPropertyConfigurationRequest
		| In_uniqueIdPropertyConfigurationRequest
		| In_titlePropertyConfigurationRequest
		| In_richTextPropertyConfigurationRequest
		| In_urlPropertyConfigurationRequest
		| In_peoplePropertyConfigurationRequest
		| In_filesPropertyConfigurationRequest
		| In_emailPropertyConfigurationRequest
		| In_phoneNumberPropertyConfigurationRequest
		| In_datePropertyConfigurationRequest
		| In_checkboxPropertyConfigurationRequest
		| In_createdByPropertyConfigurationRequest
		| In_createdTimePropertyConfigurationRequest
		| In_lastEditedByPropertyConfigurationRequest
		| In_lastEditedTimePropertyConfigurationRequest
		| In_buttonPropertyConfigurationRequest
		| In_locationPropertyConfigurationRequest
		| In_verificationPropertyConfigurationRequest
		| In_lastVisitedTimePropertyConfigurationRequest
		| In_placePropertyConfigurationRequest
	);
type In_propertyConfigurationRequestCommon = {
	description?: In_propertyDescriptionRequest | null;
};
type In_propertyDescriptionRequest = string;
type In_propertyFilter =
	| {
			title: In_textPropertyFilter;
			property: string;
			type?: 'title';
	  }
	| {
			rich_text: In_textPropertyFilter;
			property: string;
			type?: 'rich_text';
	  }
	| {
			number: In_numberPropertyFilter;
			property: string;
			type?: 'number';
	  }
	| {
			checkbox: In_checkboxPropertyFilter;
			property: string;
			type?: 'checkbox';
	  }
	| {
			select: In_selectPropertyFilter;
			property: string;
			type?: 'select';
	  }
	| {
			multi_select: In_multiSelectPropertyFilter;
			property: string;
			type?: 'multi_select';
	  }
	| {
			status: In_statusPropertyFilter;
			property: string;
			type?: 'status';
	  }
	| {
			date: In_datePropertyFilter;
			property: string;
			type?: 'date';
	  }
	| {
			people: In_peoplePropertyFilter;
			property: string;
			type?: 'people';
	  }
	| {
			files: In_existencePropertyFilter;
			property: string;
			type?: 'files';
	  }
	| {
			url: In_textPropertyFilter;
			property: string;
			type?: 'url';
	  }
	| {
			email: In_textPropertyFilter;
			property: string;
			type?: 'email';
	  }
	| {
			phone_number: In_textPropertyFilter;
			property: string;
			type?: 'phone_number';
	  }
	| {
			relation: In_relationPropertyFilter;
			property: string;
			type?: 'relation';
	  }
	| {
			created_by: In_peoplePropertyFilter;
			property: string;
			type?: 'created_by';
	  }
	| {
			created_time: In_datePropertyFilter;
			property: string;
			type?: 'created_time';
	  }
	| {
			last_edited_by: In_peoplePropertyFilter;
			property: string;
			type?: 'last_edited_by';
	  }
	| {
			last_edited_time: In_datePropertyFilter;
			property: string;
			type?: 'last_edited_time';
	  }
	| {
			formula: In_formulaPropertyFilter;
			property: string;
			type?: 'formula';
	  }
	| {
			unique_id: In_numberPropertyFilter;
			property: string;
			type?: 'unique_id';
	  }
	| {
			rollup: In_rollupPropertyFilter;
			property: string;
			type?: 'rollup';
	  }
	| {
			verification:
				| In_verificationPropertyStatusFilter
				| In_verificationPropertyDoesNotEqualFilter;
			property: string;
			type?: 'verification';
	  };
type In_propertyOrTimestampFilter = In_propertyFilter | In_timestampFilter;
type In_propertyOrTimestampFilterArray = Array<In_propertyOrTimestampFilter>;
type In_quickFilterConditionRequest =
	| In_emptyObject
	| (
			| {
					title: In_textPropertyFilter;
					type?: 'title';
			  }
			| {
					rich_text: In_textPropertyFilter;
					type?: 'rich_text';
			  }
			| {
					number: In_numberPropertyFilter;
					type?: 'number';
			  }
			| {
					checkbox: In_checkboxPropertyFilter;
					type?: 'checkbox';
			  }
			| {
					select: In_selectPropertyFilter;
					type?: 'select';
			  }
			| {
					multi_select: In_multiSelectPropertyFilter;
					type?: 'multi_select';
			  }
			| {
					status: In_statusPropertyFilter;
					type?: 'status';
			  }
			| {
					date: In_datePropertyFilter;
					type?: 'date';
			  }
			| {
					people: In_peoplePropertyFilter;
					type?: 'people';
			  }
			| {
					files: In_existencePropertyFilter;
					type?: 'files';
			  }
			| {
					url: In_textPropertyFilter;
					type?: 'url';
			  }
			| {
					email: In_textPropertyFilter;
					type?: 'email';
			  }
			| {
					phone_number: In_textPropertyFilter;
					type?: 'phone_number';
			  }
			| {
					relation: In_relationPropertyFilter;
					type?: 'relation';
			  }
			| {
					created_by: In_peoplePropertyFilter;
					type?: 'created_by';
			  }
			| {
					created_time: In_datePropertyFilter;
					type?: 'created_time';
			  }
			| {
					last_edited_by: In_peoplePropertyFilter;
					type?: 'last_edited_by';
			  }
			| {
					last_edited_time: In_datePropertyFilter;
					type?: 'last_edited_time';
			  }
			| {
					formula: In_formulaPropertyFilter;
					type?: 'formula';
			  }
			| {
					unique_id: In_numberPropertyFilter;
					type?: 'unique_id';
			  }
			| {
					rollup: In_rollupPropertyFilter;
					type?: 'rollup';
			  }
			| {
					verification:
						| In_verificationPropertyStatusFilter
						| In_verificationPropertyDoesNotEqualFilter;
					type?: 'verification';
			  }
	  );
type In_relationGroupByConfigRequest = {
	type: 'relation';
	property_id: string;
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_relationItemPropertyValueResponse = {
	id: In_idRequest;
};
type In_relationPropertyConfigurationRequest = {
	type?: 'relation';
	relation: {
		data_source_id: In_idRequest;
	} & (
		| {
				type?: 'single_property';
				single_property: In_emptyObject;
		  }
		| {
				type?: 'dual_property';
				dual_property: {
					synced_property_id?: string;
					synced_property_name?: string;
				};
		  }
	);
};
type In_relationPropertyFilter =
	| (
			| {
					contains: In_idRequest;
			  }
			| {
					does_not_contain: In_idRequest;
			  }
	  )
	| In_existencePropertyFilter;
type In_relativeDateValue =
	| 'today'
	| 'tomorrow'
	| 'yesterday'
	| 'one_week_ago'
	| 'one_week_from_now'
	| 'one_month_ago'
	| 'one_month_from_now';
type In_richTextItemRequest = In_richTextItemRequestCommon &
	(
		| In_textRichTextItemRequest
		| In_mentionRichTextItemRequest
		| In_equationRichTextItemRequest
	);
type In_richTextItemRequestCommon = {
	annotations?: In_annotationRequest;
};
type In_richTextPropertyConfigurationRequest = {
	type?: 'rich_text';
	rich_text: In_emptyObject;
};
type In_rollupFunction =
	| 'count'
	| 'count_values'
	| 'empty'
	| 'not_empty'
	| 'unique'
	| 'show_unique'
	| 'percent_empty'
	| 'percent_not_empty'
	| 'sum'
	| 'average'
	| 'median'
	| 'min'
	| 'max'
	| 'range'
	| 'earliest_date'
	| 'latest_date'
	| 'date_range'
	| 'checked'
	| 'unchecked'
	| 'percent_checked'
	| 'percent_unchecked'
	| 'count_per_group'
	| 'percent_per_group'
	| 'show_original';
type In_rollupPropertyConfigurationRequest = {
	type?: 'rollup';
	rollup: {
		function: In_rollupFunction;
	} & (
		| {
				relation_property_name: string;
				rollup_property_name: string;
		  }
		| {
				relation_property_id: string;
				rollup_property_name: string;
		  }
		| {
				relation_property_name: string;
				rollup_property_id: string;
		  }
		| {
				relation_property_id: string;
				rollup_property_id: string;
		  }
	);
};
type In_rollupPropertyFilter =
	| {
			any: In_rollupSubfilterPropertyFilter;
	  }
	| {
			none: In_rollupSubfilterPropertyFilter;
	  }
	| {
			every: In_rollupSubfilterPropertyFilter;
	  }
	| {
			date: In_datePropertyFilter;
	  }
	| {
			number: In_numberPropertyFilter;
	  };
type In_rollupSubfilterPropertyFilter =
	| {
			rich_text: In_textPropertyFilter;
	  }
	| {
			number: In_numberPropertyFilter;
	  }
	| {
			checkbox: In_checkboxPropertyFilter;
	  }
	| {
			select: In_selectPropertyFilter;
	  }
	| {
			multi_select: In_multiSelectPropertyFilter;
	  }
	| {
			relation: In_relationPropertyFilter;
	  }
	| {
			date: In_datePropertyFilter;
	  }
	| {
			people: In_peoplePropertyFilter;
	  }
	| {
			files: In_existencePropertyFilter;
	  }
	| {
			status: In_statusPropertyFilter;
	  };
type In_selectColor =
	| 'default'
	| 'gray'
	| 'brown'
	| 'orange'
	| 'yellow'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red';
type In_selectGroupByConfigRequest = {
	type: 'select' | 'multi_select';
	property_id: string;
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_selectPropertyConfigurationRequest = {
	type?: 'select';
	select: {
		options?: Array<{
			name: string;
			color?: In_selectColor;
			description?: string | null;
		}>;
	};
};
type In_selectPropertyFilter =
	| (
			| {
					equals: In_stringOrStringArray;
			  }
			| {
					does_not_equal: In_stringOrStringArray;
			  }
	  )
	| In_existencePropertyFilter;
type In_sessionAgentIdFilter = {
	property: 'agent_id';
	string: {
		equals: string;
	};
};
type In_sessionIdFilter = {
	property: 'id';
	string: {
		equals: string;
	};
};
type In_sessionNestedFilter =
	| In_sessionIdFilter
	| In_sessionAgentIdFilter
	| In_sessionStatusFilter
	| In_sessionTimestampFilter
	| {
			and: Array<
				| In_sessionIdFilter
				| In_sessionAgentIdFilter
				| In_sessionStatusFilter
				| In_sessionTimestampFilter
			>;
	  }
	| {
			or: Array<
				| In_sessionIdFilter
				| In_sessionAgentIdFilter
				| In_sessionStatusFilter
				| In_sessionTimestampFilter
			>;
	  };
type In_sessionStatusFilter = {
	property: 'status';
	status: {
		equals?:
			| 'queued'
			| 'in_progress'
			| 'requires_action'
			| 'completed'
			| 'failed'
			| 'canceled'
			| 'terminated';
		in?: Array<
			| 'queued'
			| 'in_progress'
			| 'requires_action'
			| 'completed'
			| 'failed'
			| 'canceled'
			| 'terminated'
		>;
	};
};
type In_sessionTimestampFilter = {
	property: 'created_at' | 'updated_at';
	timestamp: {
		before?: string;
		after?: string;
		on_or_before?: string;
		on_or_after?: string;
	};
};
type In_sortDirectionRequest = 'ascending' | 'descending';
type In_statusGroupByConfigRequest = {
	type: 'status';
	property_id: string;
	group_by: 'group' | 'option';
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_statusGroupNames = In_stringRequest | Array<In_stringRequest>;
type In_statusOptionGroup = 'To-do' | 'In progress' | 'Complete';
type In_statusOptionRequest = {
	name: string;
	color?: In_selectColor;
	description?: string | null;
	group?: In_statusOptionGroup;
};
type In_statusOptionRequestArray = Array<In_statusOptionRequest>;
type In_statusPropertyConfigRequest = {
	options?: In_statusOptionRequestArray;
};
type In_statusPropertyConfigurationRequest = {
	type?: 'status';
	status: In_statusPropertyConfigRequest;
};
type In_statusPropertyFilter =
	| In_statusValueFilter
	| In_existencePropertyFilter;
type In_statusValueFilter =
	| {
			equals: In_stringOrStringArray;
	  }
	| {
			does_not_equal: In_stringOrStringArray;
	  }
	| {
			group_equals: In_statusGroupNames;
	  }
	| {
			group_does_not_equal: In_statusGroupNames;
	  };
type In_stringOrStringArray = string | Array<string>;
type In_stringRequest = string;
type In_subtaskConfigRequest = {
	property_id?: string;
	display_mode?: 'show' | 'hidden' | 'flattened' | 'disabled';
	filter_scope?: 'parents' | 'parents_and_subitems' | 'subitems';
	toggle_column_id?: string;
};
type In_tableViewConfigRequest = {
	type: 'table';
	properties?: Array<In_viewPropertyConfigRequest> | null;
	group_by?: In_groupByConfigRequest | null;
	subtasks?: In_subtaskConfigRequest | null;
	wrap_cells?: boolean;
	frozen_column_index?: number;
	show_vertical_lines?: boolean;
};
type In_templateMentionDateTemplateMentionRequest = {
	type?: 'template_mention_date';
	template_mention_date: 'today' | 'now';
};
type In_templateMentionRequest =
	| In_templateMentionDateTemplateMentionRequest
	| In_templateMentionUserTemplateMentionRequest;
type In_templateMentionUserTemplateMentionRequest = {
	type?: 'template_mention_user';
	template_mention_user: 'me';
};
type In_templateTimezone = string;
type In_textGroupByConfigRequest = {
	type: 'text' | 'title' | 'url' | 'email' | 'phone_number';
	property_id: string;
	group_by: 'exact' | 'alphabet_prefix';
	sort: In_groupSortRequest;
	hide_empty_groups?: boolean;
};
type In_textPropertyFilter =
	| (
			| {
					equals: string;
			  }
			| {
					does_not_equal: string;
			  }
			| {
					contains: string;
			  }
			| {
					does_not_contain: string;
			  }
			| {
					starts_with: string;
			  }
			| {
					ends_with: string;
			  }
	  )
	| In_existencePropertyFilter;
type In_textRequest = string;
type In_textRichTextItemRequest = {
	type?: 'text';
	text: {
		content: string;
		link?: {
			url: string;
		} | null;
	};
};
type In_timeZoneRequest = string;
type In_timelineArrowsByRequest = {
	property_id?: string | null;
};
type In_timelinePreferenceRequest = {
	zoom_level:
		| 'hours'
		| 'day'
		| 'week'
		| 'bi_week'
		| 'month'
		| 'quarter'
		| 'year'
		| '5_years';
	center_timestamp?: number;
};
type In_timelineViewConfigRequest = {
	type: 'timeline';
	date_property_id: string;
	end_date_property_id?: string | null;
	properties?: Array<In_viewPropertyConfigRequest> | null;
	show_table?: boolean | null;
	table_properties?: Array<In_viewPropertyConfigRequest> | null;
	preference?: In_timelinePreferenceRequest | null;
	arrows_by?: In_timelineArrowsByRequest | null;
	color_by?: boolean | null;
};
type In_timestampCreatedTimeFilter = {
	created_time: In_datePropertyFilter;
	timestamp: 'created_time';
	type?: 'created_time';
};
type In_timestampFilter =
	| In_timestampCreatedTimeFilter
	| In_timestampLastEditedTimeFilter;
type In_timestampLastEditedTimeFilter = {
	last_edited_time: In_datePropertyFilter;
	timestamp: 'last_edited_time';
	type?: 'last_edited_time';
};
type In_titlePropertyConfigurationRequest = {
	type?: 'title';
	title: In_emptyObject;
};
type In_uniqueIdPropertyConfigurationRequest = {
	type?: 'unique_id';
	unique_id: {
		prefix?: string | null;
	};
};
type In_updateEmbedFileUploadRequest = {
	file_upload: In_fileUploadIdRequest;
	caption?: Array<In_richTextItemRequest>;
};
type In_updateMediaContentWithFileAndCaptionRequest = {
	caption?: Array<In_richTextItemRequest>;
	external?: In_externalFileRequest;
	file_upload?: In_fileUploadIdRequest;
};
type In_updateMediaContentWithFileNameAndCaptionRequest = {
	caption?: Array<In_richTextItemRequest>;
	external?: In_externalFileRequest;
	file_upload?: In_fileUploadIdRequest;
	name?: In_stringRequest;
};
type In_updateMediaContentWithUrlAndCaptionRequest = {
	url?: string;
	caption?: Array<In_richTextItemRequest>;
};
type In_urlPropertyConfigurationRequest = {
	type?: 'url';
	url: In_emptyObject;
};
type In_verificationPropertyConfigurationRequest = {
	type?: 'verification';
	verification: In_emptyObject;
};
type In_verificationPropertyDoesNotEqualFilter = {
	does_not_equal: 'verified' | 'expired' | 'none';
};
type In_verificationPropertyStatusFilter = {
	status: 'verified' | 'expired' | 'none';
};
type In_viewConfigRequest =
	| In_tableViewConfigRequest
	| In_boardViewConfigRequest
	| In_calendarViewConfigRequest
	| In_timelineViewConfigRequest
	| In_galleryViewConfigRequest
	| In_listViewConfigRequest
	| In_mapViewConfigRequest
	| In_formViewConfigRequest
	| In_chartViewConfigRequest;
type In_viewFilterRequest =
	| (
			| {
					or: In_groupFilterOperatorArray;
			  }
			| {
					and: In_groupFilterOperatorArray;
			  }
	  )
	| In_propertyFilter
	| In_timestampFilter;
type In_viewPositionRequest =
	| {
			type: 'start';
	  }
	| {
			type: 'end';
	  }
	| {
			type: 'after_view';
			view_id: In_idRequest;
	  };
type In_viewPropertyConfigRequest = {
	property_id: string;
	visible?: boolean;
	width?: number;
	wrap?: boolean;
	status_show_as?: 'select' | 'checkbox';
	card_property_width_mode?: 'full_line' | 'inline';
	date_format?:
		| 'full'
		| 'short'
		| 'month_day_year'
		| 'day_month_year'
		| 'year_month_day'
		| 'relative';
	time_format?: '12_hour' | '24_hour' | 'hidden';
};
type In_viewPropertySortRequest = {
	property: string;
	direction: In_sortDirectionRequest;
};
type In_viewPropertySortsRequest = Array<In_viewPropertySortRequest>;
type In_viewSortRequest =
	| {
			property: string;
			direction: 'ascending' | 'descending';
	  }
	| {
			timestamp: 'created_time' | 'last_edited_time';
			direction: 'ascending' | 'descending';
	  };
type In_viewSortsRequest = Array<In_viewSortRequest>;
type In_viewTypeRequest =
	| 'table'
	| 'board'
	| 'list'
	| 'calendar'
	| 'timeline'
	| 'gallery'
	| 'form'
	| 'chart'
	| 'map'
	| 'dashboard';
type In_widgetPlacementRequest =
	| {
			type: 'new_row';
			row_index?: number;
	  }
	| {
			type: 'existing_row';
			row_index: number;
	  };
type Out_agentIdParentForBlockBasedObjectResponse = {
	type?: 'agent_id' | (string & {}) | null;
	agent_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_annotationResponse = {
	bold?: boolean | null;
	italic?: boolean | null;
	strikethrough?: boolean | null;
	underline?: boolean | null;
	code?: boolean | null;
	color?: Out_apiColor | null;
} & { [key: string]: unknown };
type Out_apiColor =
	| 'default'
	| 'gray'
	| 'brown'
	| 'orange'
	| 'yellow'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red'
	| 'default_background'
	| 'gray_background'
	| 'brown_background'
	| 'orange_background'
	| 'yellow_background'
	| 'green_background'
	| 'blue_background'
	| 'purple_background'
	| 'pink_background'
	| 'red_background'
	| (string & {});
type Out_apiTranscriptionStatus =
	| 'transcription_not_started'
	| 'transcription_paused'
	| 'transcription_in_progress'
	| 'transcription_failed'
	| 'summary_in_progress'
	| 'notes_ready'
	| (string & {});
type Out_arrayBasedPropertyValueResponse =
	| Out_titleArrayBasedPropertyValueResponse
	| Out_richTextArrayBasedPropertyValueResponse
	| Out_peopleArrayBasedPropertyValueResponse
	| Out_relationArrayBasedPropertyValueResponse;
type Out_arrayPartialRollupValueResponse = {
	type?: 'array' | (string & {}) | null;
	array?: Array<Out_simpleOrArrayPropertyValueResponse> | null;
} & { [key: string]: unknown };
type Out_audioBlockObjectResponse = {
	type?: 'audio' | (string & {}) | null;
	audio?: Out_mediaContentWithFileAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_blockIdParentForBlockBasedObjectResponse = {
	type?: 'block_id' | (string & {}) | null;
	block_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_blockObjectResponse =
	| Out_paragraphBlockObjectResponse
	| Out_heading1BlockObjectResponse
	| Out_heading2BlockObjectResponse
	| Out_heading3BlockObjectResponse
	| Out_heading4BlockObjectResponse
	| Out_bulletedListItemBlockObjectResponse
	| Out_numberedListItemBlockObjectResponse
	| Out_quoteBlockObjectResponse
	| Out_toDoBlockObjectResponse
	| Out_toggleBlockObjectResponse
	| Out_templateBlockObjectResponse
	| Out_syncedBlockBlockObjectResponse
	| Out_childPageBlockObjectResponse
	| Out_childDatabaseBlockObjectResponse
	| Out_equationBlockObjectResponse
	| Out_codeBlockObjectResponse
	| Out_calloutBlockObjectResponse
	| Out_dividerBlockObjectResponse
	| Out_breadcrumbBlockObjectResponse
	| Out_tableOfContentsBlockObjectResponse
	| Out_tabBlockObjectResponse
	| Out_columnListBlockObjectResponse
	| Out_columnBlockObjectResponse
	| Out_linkToPageBlockObjectResponse
	| Out_tableBlockObjectResponse
	| Out_tableRowBlockObjectResponse
	| Out_meetingNotesBlockObjectResponse
	| Out_embedBlockObjectResponse
	| Out_bookmarkBlockObjectResponse
	| Out_imageBlockObjectResponse
	| Out_videoBlockObjectResponse
	| Out_pdfBlockObjectResponse
	| Out_fileBlockObjectResponse
	| Out_audioBlockObjectResponse
	| Out_linkPreviewBlockObjectResponse
	| Out_unsupportedBlockObjectResponse;
type Out_boardViewConfigResponse = {
	type?: 'board' | (string & {}) | null;
	group_by?: Out_groupByConfigResponse | null;
	sub_group_by?: Out_groupByConfigResponse | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	cover?: Out_coverConfigResponse | null;
	cover_size?: 'small' | 'medium' | 'large' | (string & {}) | null;
	cover_aspect?: 'contain' | 'cover' | (string & {}) | null;
	card_layout?: 'list' | 'compact' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_bookmarkBlockObjectResponse = {
	type?: 'bookmark' | (string & {}) | null;
	bookmark?: Out_mediaContentWithUrlAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_booleanFormulaPropertyResponse = {
	type?: 'boolean' | (string & {}) | null;
	boolean?: boolean | null | null;
} & { [key: string]: unknown };
type Out_booleanFormulaPropertyValueResponse = {
	type?: 'boolean' | (string & {}) | null;
	boolean?: boolean | null | null;
} & { [key: string]: unknown };
type Out_botInfoResponse = {
	owner?:
		| ({
				type?: 'user' | (string & {}) | null;
				user?:
					| ({
							id?: Out_idResponse | null;
							object?: 'user' | (string & {}) | null;
							name?: string | null | null;
							avatar_url?: string | null | null;
							type?: 'person' | (string & {}) | null;
							person?:
								| ({
										email?: string | null;
										email_verified?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| Out_partialUserObjectResponse
					| null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'workspace' | (string & {}) | null;
				workspace?: true | null;
		  } & { [key: string]: unknown })
		| null;
	workspace_id?: string | null;
	workspace_limits?:
		| ({
				max_file_upload_size_in_bytes?: number | null;
		  } & { [key: string]: unknown })
		| null;
	workspace_name?: string | null | null;
} & { [key: string]: unknown };
type Out_botUserObjectResponse = {
	type?: 'bot' | (string & {}) | null;
	bot?: Out_emptyObject | Out_botInfoResponse | null;
} & { [key: string]: unknown };
type Out_breadcrumbBlockObjectResponse = {
	type?: 'breadcrumb' | (string & {}) | null;
	breadcrumb?: Out_emptyObject | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_bulletedListItemBlockObjectResponse = {
	type?: 'bulleted_list_item' | (string & {}) | null;
	bulleted_list_item?: Out_contentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_buttonPropertyItemObjectResponse = {
	type?: 'button' | (string & {}) | null;
	button?: Out_emptyObject | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_buttonSimplePropertyValueResponse = {
	type?: 'button' | (string & {}) | null;
	button?: Out_emptyObject | null;
} & { [key: string]: unknown };
type Out_calendarViewConfigResponse = {
	type?: 'calendar' | (string & {}) | null;
	date_property_id?: string | null;
	date_property_name?: string | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	view_range?: 'week' | 'month' | (string & {}) | null;
	show_weekends?: boolean | null;
} & { [key: string]: unknown };
type Out_calloutBlockObjectResponse = {
	type?: 'callout' | (string & {}) | null;
	callout?:
		| ({
				rich_text?: Array<Out_richTextItemResponse> | null;
				color?: Out_apiColor | null;
				icon?: Out_pageIconResponse | null | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_chartAggregationResponse = {
	aggregator?:
		| 'count'
		| 'count_values'
		| 'sum'
		| 'average'
		| 'median'
		| 'min'
		| 'max'
		| 'range'
		| 'unique'
		| 'empty'
		| 'not_empty'
		| 'percent_empty'
		| 'percent_not_empty'
		| 'checked'
		| 'unchecked'
		| 'percent_checked'
		| 'percent_unchecked'
		| 'earliest_date'
		| 'latest_date'
		| 'date_range'
		| (string & {})
		| null;
	property_id?: string | null;
} & { [key: string]: unknown };
type Out_chartReferenceLineResponse = {
	id?: string | null;
	value?: number | null;
	label?: string | null;
	color?:
		| 'gray'
		| 'lightgray'
		| 'brown'
		| 'yellow'
		| 'orange'
		| 'green'
		| 'blue'
		| 'purple'
		| 'pink'
		| 'red'
		| (string & {})
		| null;
	dash_style?: 'solid' | 'dash' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_chartViewConfigResponse = {
	type?: 'chart' | (string & {}) | null;
	chart_type?:
		| 'column'
		| 'bar'
		| 'line'
		| 'donut'
		| 'number'
		| (string & {})
		| null;
	x_axis?: Out_groupByConfigResponse | null | null;
	y_axis?: Out_chartAggregationResponse | null | null;
	x_axis_property_id?: string | null;
	y_axis_property_id?: string | null;
	value?: Out_chartAggregationResponse | null;
	sort?:
		| 'manual'
		| 'x_ascending'
		| 'x_descending'
		| 'y_ascending'
		| 'y_descending'
		| (string & {})
		| null;
	color_theme?:
		| 'gray'
		| 'blue'
		| 'yellow'
		| 'green'
		| 'purple'
		| 'teal'
		| 'orange'
		| 'pink'
		| 'red'
		| 'auto'
		| 'colorful'
		| (string & {})
		| null;
	height?: 'small' | 'medium' | 'large' | 'extra_large' | (string & {}) | null;
	hide_empty_groups?: boolean | null;
	legend_position?: 'off' | 'bottom' | 'side' | (string & {}) | null;
	show_data_labels?: boolean | null;
	axis_labels?: 'none' | 'x_axis' | 'y_axis' | 'both' | (string & {}) | null;
	grid_lines?:
		| 'none'
		| 'horizontal'
		| 'vertical'
		| 'both'
		| (string & {})
		| null;
	cumulative?: boolean | null;
	smooth_line?: boolean | null;
	hide_line_fill_area?: boolean | null;
	group_style?: 'normal' | 'percent' | 'side_by_side' | (string & {}) | null;
	y_axis_min?: number | null | null;
	y_axis_max?: number | null | null;
	donut_labels?:
		| 'none'
		| 'value'
		| 'name'
		| 'name_and_value'
		| (string & {})
		| null;
	hide_title?: boolean | null;
	stack_by?: Out_groupByConfigResponse | null | null;
	reference_lines?: Array<Out_chartReferenceLineResponse> | null | null;
	caption?: string | null | null;
	color_by_value?: boolean | null;
} & { [key: string]: unknown };
type Out_checkboxGroupByConfigResponse = {
	type?: 'checkbox' | (string & {}) | null;
	property_id?: string | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_checkboxPropertyItemObjectResponse = {
	type?: 'checkbox' | (string & {}) | null;
	checkbox?: boolean | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_checkboxSimplePropertyValueResponse = {
	type?: 'checkbox' | (string & {}) | null;
	checkbox?: boolean | null;
} & { [key: string]: unknown };
type Out_childDatabaseBlockObjectResponse = {
	type?: 'child_database' | (string & {}) | null;
	child_database?: Out_titleObjectResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_childPageBlockObjectResponse = {
	type?: 'child_page' | (string & {}) | null;
	child_page?: Out_titleObjectResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_codeBlockObjectResponse = {
	type?: 'code' | (string & {}) | null;
	code?:
		| ({
				rich_text?: Array<Out_richTextItemResponse> | null;
				caption?: Array<Out_richTextItemResponse> | null;
				language?: Out_languageRequest | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_columnBlockObjectResponse = {
	type?: 'column' | (string & {}) | null;
	column?: Out_columnResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_columnListBlockObjectResponse = {
	type?: 'column_list' | (string & {}) | null;
	column_list?: Out_emptyObject | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_columnResponse = {
	width_ratio?: number | null;
} & { [key: string]: unknown };
type Out_contentWithRichTextAndColorAndListResponse = {
	rich_text?: Array<Out_richTextItemResponse> | null;
	color?: Out_apiColor | null;
	list_start_index?: number | null;
	list_format?: Out_numberedListFormat | null;
} & { [key: string]: unknown };
type Out_contentWithRichTextAndColorResponse = {
	rich_text?: Array<Out_richTextItemResponse> | null;
	color?: Out_apiColor | null;
} & { [key: string]: unknown };
type Out_contentWithRichTextColorAndIconResponse = {
	rich_text?: Array<Out_richTextItemResponse> | null;
	color?: Out_apiColor | null;
	icon?: Out_pageIconResponse | null | null;
} & { [key: string]: unknown };
type Out_contentWithTableResponse = {
	has_column_header?: boolean | null;
	has_row_header?: boolean | null;
	table_width?: number | null;
	merged_cells?: Array<Out_tableMergedCellResponse> | null;
} & { [key: string]: unknown };
type Out_contentWithTableRowResponse = {
	cells?: Array<Array<Out_richTextItemResponse>> | null;
} & { [key: string]: unknown };
type Out_coverConfigResponse = {
	type?:
		| 'page_cover'
		| 'page_content'
		| 'page_content_first'
		| 'property'
		| (string & {})
		| null;
	property_id?: string | null;
} & { [key: string]: unknown };
type Out_createdByPropertyItemObjectResponse = {
	type?: 'created_by' | (string & {}) | null;
	created_by?: Out_partialUserObjectResponse | Out_userObjectResponse | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_createdBySimplePropertyValueResponse = {
	type?: 'created_by' | (string & {}) | null;
	created_by?: Out_userValueResponse | null;
} & { [key: string]: unknown };
type Out_createdTimePropertyItemObjectResponse = {
	type?: 'created_time' | (string & {}) | null;
	created_time?: string | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_createdTimeSimplePropertyValueResponse = {
	type?: 'created_time' | (string & {}) | null;
	created_time?: string | null;
} & { [key: string]: unknown };
type Out_customEmojiPageIconResponse = {
	type?: 'custom_emoji' | (string & {}) | null;
	custom_emoji?: Out_customEmojiResponse | null;
} & { [key: string]: unknown };
type Out_customEmojiResponse = {
	id?: Out_idResponse | null;
	name?: string | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_dashboardRowResponse = {
	id?: string | null;
	widgets?: Array<Out_dashboardWidgetResponse> | null;
	height?: number | null;
} & { [key: string]: unknown };
type Out_dashboardViewConfigResponse = {
	type?: 'dashboard' | (string & {}) | null;
	rows?: Array<Out_dashboardRowResponse> | null;
} & { [key: string]: unknown };
type Out_dashboardWidgetResponse = {
	id?: string | null;
	view_id?: string | null;
	width?: number | null;
	row_index?: number | null;
} & { [key: string]: unknown };
type Out_dataSourceParentResponse = {
	type?: 'data_source_id' | (string & {}) | null;
	data_source_id?: Out_idResponse | null;
	database_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_dataSourceReferenceResponse = {
	id?: Out_idResponse | null;
	name?: string | null;
	sync_metadata?:
		| ({
				health?:
					| null
					| ({
							checks?:
								| ({
										sync_version_updated_at?: string | null;
										delta_synced_through_at?: string | null;
										last_execution_succeeded_at?: string | null;
								  } & { [key: string]: unknown })
								| null;
							error?:
								| ({
										code?: string | null;
										severity?:
											| 'action_required'
											| 'degraded'
											| 'failing'
											| (string & {})
											| null;
								  } & { [key: string]: unknown })
								| null;
							ok?: false | null;
							paused?: boolean | null;
							stage?:
								| 'backfilling'
								| 'initializing'
								| 'steady'
								| (string & {})
								| null;
					  } & { [key: string]: unknown })
					| ({
							checks?:
								| ({
										sync_version_updated_at?: string | null;
										delta_synced_through_at?: string | null;
										last_execution_succeeded_at?: string | null;
								  } & { [key: string]: unknown })
								| null;
							ok?: true | null;
							paused?: boolean | null;
							stage?:
								| 'backfilling'
								| 'initializing'
								| 'steady'
								| (string & {})
								| null;
					  } & { [key: string]: unknown })
					| ({
							paused?: true | null;
					  } & { [key: string]: unknown })
					| null;
				owner_user_id?: Out_idResponse | null;
				resource?: string | null;
				external_database_sync?:
					| ({
							sync_id?: Out_idResponse | null;
							provider?:
								| 'github'
								| 'jira'
								| 'salesforce'
								| (string & {})
								| null;
					  } & { [key: string]: unknown })
					| null;
				external_collection_type?: 'Jira' | 'Salesforce' | (string & {}) | null;
				sync_id?: Out_idResponse | null;
				sync_state?:
					| ({
							syncing?: boolean | ('row_limit_exceeded' | (string & {})) | null;
							last_synced_at?: string | null;
							last_sync_checkpoint_at?: string | null;
							last_sync_heartbeat_at?: string | null;
					  } & { [key: string]: unknown })
					| null;
				synced_collection_key?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_dataSourceViewObjectResponse = {
	object?: 'view' | (string & {}) | null;
	id?: Out_idResponse | null;
	parent?: Out_databaseParentResponse | null;
	name?: string | null;
	type?:
		| 'table'
		| 'board'
		| 'list'
		| 'calendar'
		| 'timeline'
		| 'gallery'
		| 'form'
		| 'chart'
		| 'map'
		| 'dashboard'
		| (string & {})
		| null;
	created_time?: string | null;
	last_edited_time?: string | null;
	url?: string | null;
	data_source_id?: string | null | null;
	created_by?: Out_partialUserObjectResponse | null | null;
	last_edited_by?: Out_partialUserObjectResponse | null | null;
	filter?: Out_viewFilterResponse | null | null;
	sorts?: Array<Out_viewSortResponse> | null | null;
	quick_filters?: {
		[key: string]: Out_quickFilterConditionResponse;
	} | null | null;
	configuration?: Out_viewConfigResponse | null | null;
	dashboard_view_id?: string | null;
} & { [key: string]: unknown };
type Out_dataSourceViewReferenceResponse = {
	object?: 'view' | (string & {}) | null;
	id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_databaseObjectResponse = {
	object?: 'database' | (string & {}) | null;
	id?: Out_idResponse | null;
	title?: Array<Out_richTextItemResponse> | null;
	description?: Array<Out_richTextItemResponse> | null;
	parent?: Out_parentOfDatabaseResponse | null;
	is_inline?: boolean | null;
	database_type?:
		| (
				| 'tasks'
				| 'projects'
				| 'sprints'
				| 'docs'
				| 'wiki'
				| 'meetings'
				| 'meeting_notes'
				| 'skills'
				| 'github_prs'
				| (string & {})
		  )
		| null
		| null;
	in_trash?: boolean | null;
	is_locked?: boolean | null;
	show_data_source_title?: boolean | null;
	created_time?: string | null;
	last_edited_time?: string | null;
	data_sources?: Array<Out_dataSourceReferenceResponse> | null;
	icon?: Out_pageIconResponse | null | null;
	cover?: Out_pageCoverResponse | null | null;
	url?: string | null;
	public_url?: string | null | null;
} & { [key: string]: unknown };
type Out_databaseParentResponse = {
	type?: 'database_id' | (string & {}) | null;
	database_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_dateFormulaPropertyResponse = {
	type?: 'date' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
} & { [key: string]: unknown };
type Out_dateFormulaPropertyValueResponse = {
	type?: 'date' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
} & { [key: string]: unknown };
type Out_dateGroupByConfigResponse = {
	type?: 'date' | 'created_time' | 'last_edited_time' | (string & {}) | null;
	property_id?: string | null;
	group_by?:
		| 'relative'
		| 'day'
		| 'week'
		| 'month'
		| 'year'
		| (string & {})
		| null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
	start_day_of_week?: 0 | 1 | null;
} & { [key: string]: unknown };
type Out_datePartialRollupValueResponse = {
	type?: 'date' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
} & { [key: string]: unknown };
type Out_datePropertyItemObjectResponse = {
	type?: 'date' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_dateResponse = {
	start?: string | null;
	end?: string | null | null;
	time_zone?: Out_timeZoneRequest | null | null;
} & { [key: string]: unknown };
type Out_dateSimplePropertyValueResponse = {
	type?: 'date' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
} & { [key: string]: unknown };
type Out_deletedViewQueryResponse = {
	object?: 'view_query' | (string & {}) | null;
	id?: Out_idResponse | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_dividerBlockObjectResponse = {
	type?: 'divider' | (string & {}) | null;
	divider?: Out_emptyObject | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_emailPropertyItemObjectResponse = {
	type?: 'email' | (string & {}) | null;
	email?: string | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_emailSimplePropertyValueResponse = {
	type?: 'email' | (string & {}) | null;
	email?: string | null | null;
} & { [key: string]: unknown };
type Out_embedBlockObjectResponse = {
	type?: 'embed' | (string & {}) | null;
	embed?: Out_mediaContentWithUrlAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_emojiPageIconResponse = {
	type?: 'emoji' | (string & {}) | null;
	emoji?: Out_emojiRequest | null;
} & { [key: string]: unknown };
type Out_emojiRequest = string;
type Out_emptyObject = { [key: string]: unknown };
type Out_equationBlockObjectResponse = {
	type?: 'equation' | (string & {}) | null;
	equation?: Out_expressionObjectResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_equationRichTextItemResponse = {
	type?: 'equation' | (string & {}) | null;
	equation?:
		| ({
				expression?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_expressionObjectResponse = {
	expression?: string | null;
} & { [key: string]: unknown };
type Out_externalInternalOrExternalFileWithNameResponse = {
	type?: 'external' | (string & {}) | null;
	external?:
		| ({
				url?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_externalMediaContentWithFileAndCaptionResponse = {
	type?: 'external' | (string & {}) | null;
	external?:
		| ({
				url?: Out_textRequest | null;
		  } & { [key: string]: unknown })
		| null;
	caption?: Array<Out_richTextItemResponse> | null;
} & { [key: string]: unknown };
type Out_externalMediaContentWithFileNameAndCaptionResponse = {
	type?: 'external' | (string & {}) | null;
	external?:
		| ({
				url?: Out_textRequest | null;
		  } & { [key: string]: unknown })
		| null;
	caption?: Array<Out_richTextItemResponse> | null;
	name?: string | null;
} & { [key: string]: unknown };
type Out_externalPageCoverResponse = {
	type?: 'external' | (string & {}) | null;
	external?:
		| ({
				url?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_externalPageIconResponse = {
	type?: 'external' | (string & {}) | null;
	external?:
		| ({
				url?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_fileBlockObjectResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_mediaContentWithFileNameAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_fileInternalOrExternalFileWithNameResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_internalFileResponse | null;
} & { [key: string]: unknown };
type Out_fileMediaContentWithFileAndCaptionResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_internalFileResponse | null;
	caption?: Array<Out_richTextItemResponse> | null;
} & { [key: string]: unknown };
type Out_fileMediaContentWithFileNameAndCaptionResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_internalFileResponse | null;
	caption?: Array<Out_richTextItemResponse> | null;
	name?: string | null;
} & { [key: string]: unknown };
type Out_filePageCoverResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_internalFileResponse | null;
} & { [key: string]: unknown };
type Out_filePageIconResponse = {
	type?: 'file' | (string & {}) | null;
	file?: Out_internalFileResponse | null;
} & { [key: string]: unknown };
type Out_fileUploadObjectResponse = {
	object?: 'file_upload' | (string & {}) | null;
	id?: Out_idResponse | null;
	created_time?: string | null;
	created_by?:
		| ({
				id?: Out_idResponse | null;
				type?: 'person' | 'bot' | 'agent' | (string & {}) | null;
		  } & { [key: string]: unknown })
		| null;
	last_edited_time?: string | null;
	in_trash?: boolean | null;
	expiry_time?: string | null | null;
	status?: 'pending' | 'uploaded' | 'expired' | 'failed' | (string & {}) | null;
	filename?: string | null | null;
	content_type?: string | null | null;
	content_length?: number | null | null;
	upload_url?: string | null;
	complete_url?: string | null;
	file_import_result?:
		| (({
				imported_time?: string | null;
		  } & { [key: string]: unknown }) &
				(
					| ({
							type?: 'success' | (string & {}) | null;
							success?: Out_emptyObject | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'error' | (string & {}) | null;
							error?:
								| ({
										type?:
											| 'validation_error'
											| 'internal_system_error'
											| 'download_error'
											| 'upload_error'
											| (string & {})
											| null;
										code?: string | null;
										message?: string | null;
										parameter?: string | null | null;
										status_code?: number | null | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
				))
		| null;
	number_of_parts?:
		| ({
				total?: number | null;
				sent?: number | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_filesPropertyItemObjectResponse = {
	type?: 'files' | (string & {}) | null;
	files?: Array<Out_internalOrExternalFileWithNameResponse> | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_filesSimplePropertyValueResponse = {
	type?: 'files' | (string & {}) | null;
	files?: Array<Out_internalOrExternalFileWithNameResponse> | null;
} & { [key: string]: unknown };
type Out_formViewConfigResponse = {
	type?: 'form' | (string & {}) | null;
	is_form_closed?: boolean | null;
	anonymous_submissions?: boolean | null;
	submission_permissions?:
		| 'none'
		| 'comment_only'
		| 'reader'
		| 'read_and_write'
		| 'editor'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_formulaCheckboxSubGroupByResponse = {
	type?: 'checkbox' | (string & {}) | null;
	sort?: Out_groupSortResponse | null;
} & { [key: string]: unknown };
type Out_formulaDateSubGroupByResponse = {
	type?: 'date' | (string & {}) | null;
	group_by?:
		| 'relative'
		| 'day'
		| 'week'
		| 'month'
		| 'year'
		| (string & {})
		| null;
	sort?: Out_groupSortResponse | null;
	start_day_of_week?: 0 | 1 | null;
} & { [key: string]: unknown };
type Out_formulaGroupByConfigResponse = {
	type?: 'formula' | (string & {}) | null;
	property_id?: string | null;
	group_by?: Out_formulaSubGroupByResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_formulaNumberSubGroupByResponse = {
	type?: 'number' | (string & {}) | null;
	sort?: Out_groupSortResponse | null;
	group_by?: 'unique' | 'range' | (string & {}) | null;
	range_start?: number | null;
	range_end?: number | null;
	range_size?: number | null;
} & { [key: string]: unknown };
type Out_formulaPropertyItemObjectResponse = {
	type?: 'formula' | (string & {}) | null;
	formula?: Out_formulaPropertyResponse | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_formulaPropertyResponse =
	| Out_stringFormulaPropertyResponse
	| Out_dateFormulaPropertyResponse
	| Out_numberFormulaPropertyResponse
	| Out_booleanFormulaPropertyResponse
	| Out_unsupportedFormulaPropertyResponse;
type Out_formulaPropertyValueResponse =
	| Out_booleanFormulaPropertyValueResponse
	| Out_dateFormulaPropertyValueResponse
	| Out_numberFormulaPropertyValueResponse
	| Out_stringFormulaPropertyValueResponse
	| Out_unsupportedFormulaPropertyValueResponse;
type Out_formulaSimplePropertyValueResponse = {
	type?: 'formula' | (string & {}) | null;
	formula?: Out_formulaPropertyValueResponse | null;
} & { [key: string]: unknown };
type Out_formulaSubGroupByResponse =
	| Out_formulaDateSubGroupByResponse
	| Out_formulaTextSubGroupByResponse
	| Out_formulaNumberSubGroupByResponse
	| Out_formulaCheckboxSubGroupByResponse;
type Out_formulaTextSubGroupByResponse = {
	type?: 'text' | (string & {}) | null;
	group_by?: 'exact' | 'alphabet_prefix' | (string & {}) | null;
	sort?: Out_groupSortResponse | null;
} & { [key: string]: unknown };
type Out_galleryViewConfigResponse = {
	type?: 'gallery' | (string & {}) | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	group_by?: Out_groupByConfigResponse | null;
	cover?: Out_coverConfigResponse | null;
	cover_size?: 'small' | 'medium' | 'large' | (string & {}) | null;
	cover_aspect?: 'contain' | 'cover' | (string & {}) | null;
	card_layout?: 'list' | 'compact' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_groupByConfigResponse =
	| Out_selectGroupByConfigResponse
	| Out_statusGroupByConfigResponse
	| Out_personGroupByConfigResponse
	| Out_relationGroupByConfigResponse
	| Out_dateGroupByConfigResponse
	| Out_textGroupByConfigResponse
	| Out_numberGroupByConfigResponse
	| Out_checkboxGroupByConfigResponse
	| Out_formulaGroupByConfigResponse;
type Out_groupObjectResponse = {
	id?: Out_idResponse | null;
	object?: 'group' | (string & {}) | null;
	name?: string | null | null;
} & { [key: string]: unknown };
type Out_groupSortResponse = {
	type?: 'manual' | 'ascending' | 'descending' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_headerContentWithRichTextAndColorResponse = {
	rich_text?: Array<Out_richTextItemResponse> | null;
	color?: Out_apiColor | null;
	is_toggleable?: boolean | null;
} & { [key: string]: unknown };
type Out_heading1BlockObjectResponse = {
	type?: 'heading_1' | (string & {}) | null;
	heading_1?: Out_headerContentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_heading2BlockObjectResponse = {
	type?: 'heading_2' | (string & {}) | null;
	heading_2?: Out_headerContentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_heading3BlockObjectResponse = {
	type?: 'heading_3' | (string & {}) | null;
	heading_3?: Out_headerContentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_heading4BlockObjectResponse = {
	type?: 'heading_4' | (string & {}) | null;
	heading_4?: Out_headerContentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_iconPageIconResponse = {
	type?: 'icon' | (string & {}) | null;
	icon?: Out_noticonIconResponse | null;
} & { [key: string]: unknown };
type Out_idObjectResponse = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_idRequest = string;
type Out_idResponse = string;
type Out_imageBlockObjectResponse = {
	type?: 'image' | (string & {}) | null;
	image?: Out_mediaContentWithFileAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_internalFileResponse = {
	url?: string | null;
	expiry_time?: string | null;
} & { [key: string]: unknown };
type Out_internalOrExternalFileWithNameResponse =
	Out_internalOrExternalFileWithNameResponseCommon &
		(
			| Out_fileInternalOrExternalFileWithNameResponse
			| Out_externalInternalOrExternalFileWithNameResponse
		);
type Out_internalOrExternalFileWithNameResponseCommon = {
	name?: string | null;
} & { [key: string]: unknown };
type Out_languageRequest =
	| 'abap'
	| 'abc'
	| 'agda'
	| 'arduino'
	| 'ascii art'
	| 'assembly'
	| 'bash'
	| 'basic'
	| 'bnf'
	| 'c'
	| 'c#'
	| 'c++'
	| 'clojure'
	| 'coffeescript'
	| 'coq'
	| 'css'
	| 'dart'
	| 'dhall'
	| 'diff'
	| 'docker'
	| 'ebnf'
	| 'elixir'
	| 'elm'
	| 'erlang'
	| 'f#'
	| 'flow'
	| 'fortran'
	| 'gherkin'
	| 'glsl'
	| 'go'
	| 'graphql'
	| 'groovy'
	| 'haskell'
	| 'hcl'
	| 'html'
	| 'idris'
	| 'java'
	| 'javascript'
	| 'json'
	| 'julia'
	| 'kotlin'
	| 'latex'
	| 'less'
	| 'lisp'
	| 'livescript'
	| 'llvm ir'
	| 'lua'
	| 'makefile'
	| 'markdown'
	| 'markup'
	| 'matlab'
	| 'mathematica'
	| 'mermaid'
	| 'nix'
	| 'notion formula'
	| 'objective-c'
	| 'ocaml'
	| 'pascal'
	| 'perl'
	| 'php'
	| 'plain text'
	| 'powershell'
	| 'prolog'
	| 'protobuf'
	| 'purescript'
	| 'python'
	| 'r'
	| 'racket'
	| 'reason'
	| 'ruby'
	| 'rust'
	| 'sass'
	| 'scala'
	| 'scheme'
	| 'scss'
	| 'shell'
	| 'smalltalk'
	| 'solidity'
	| 'sql'
	| 'swift'
	| 'toml'
	| 'typescript'
	| 'vb.net'
	| 'verilog'
	| 'vhdl'
	| 'visual basic'
	| 'webassembly'
	| 'xml'
	| 'yaml'
	| 'java/c/c++/c#'
	| (string & {});
type Out_lastEditedByPropertyItemObjectResponse = {
	type?: 'last_edited_by' | (string & {}) | null;
	last_edited_by?:
		| Out_partialUserObjectResponse
		| Out_userObjectResponse
		| null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_lastEditedBySimplePropertyValueResponse = {
	type?: 'last_edited_by' | (string & {}) | null;
	last_edited_by?: Out_userValueResponse | null;
} & { [key: string]: unknown };
type Out_lastEditedTimePropertyItemObjectResponse = {
	type?: 'last_edited_time' | (string & {}) | null;
	last_edited_time?: string | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_lastEditedTimeSimplePropertyValueResponse = {
	type?: 'last_edited_time' | (string & {}) | null;
	last_edited_time?: string | null;
} & { [key: string]: unknown };
type Out_linkMentionResponse = {
	href?: string | null;
	title?: string | null;
	description?: string | null;
	link_author?: string | null;
	link_provider?: string | null;
	thumbnail_url?: string | null;
	icon_url?: string | null;
	iframe_url?: string | null;
	height?: number | null;
	padding?: number | null;
	padding_top?: number | null;
} & { [key: string]: unknown };
type Out_linkPreviewBlockObjectResponse = {
	type?: 'link_preview' | (string & {}) | null;
	link_preview?: Out_mediaContentWithUrlResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_linkPreviewMentionResponse = {
	url?: string | null;
} & { [key: string]: unknown };
type Out_linkToPageBlockObjectResponse = {
	type?: 'link_to_page' | (string & {}) | null;
	link_to_page?:
		| ({
				type?: 'page_id' | (string & {}) | null;
				page_id?: Out_idRequest | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'database_id' | (string & {}) | null;
				database_id?: Out_idRequest | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'comment_id' | (string & {}) | null;
				comment_id?: Out_idRequest | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_listViewConfigResponse = {
	type?: 'list' | (string & {}) | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	group_by?: Out_groupByConfigResponse | null;
} & { [key: string]: unknown };
type Out_mapViewConfigResponse = {
	type?: 'map' | (string & {}) | null;
	height?: 'small' | 'medium' | 'large' | 'extra_large' | (string & {}) | null;
	map_by?: string | null;
	map_by_property_name?: string | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
} & { [key: string]: unknown };
type Out_mediaContentWithFileAndCaptionResponse =
	| Out_externalMediaContentWithFileAndCaptionResponse
	| Out_fileMediaContentWithFileAndCaptionResponse;
type Out_mediaContentWithFileNameAndCaptionResponse =
	| Out_externalMediaContentWithFileNameAndCaptionResponse
	| Out_fileMediaContentWithFileNameAndCaptionResponse;
type Out_mediaContentWithUrlAndCaptionResponse = {
	url?: string | null;
	caption?: Array<Out_richTextItemResponse> | null;
} & { [key: string]: unknown };
type Out_mediaContentWithUrlResponse = {
	url?: Out_textRequest | null;
} & { [key: string]: unknown };
type Out_meetingNotesBlockObjectResponse = {
	type?: 'meeting_notes' | (string & {}) | null;
	meeting_notes?: Out_transcriptionBlockResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_mentionRichTextItemResponse = {
	type?: 'mention' | (string & {}) | null;
	mention?:
		| ({
				type?: 'user' | (string & {}) | null;
				user?: Out_userValueResponse | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'date' | (string & {}) | null;
				date?: Out_dateResponse | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'link_preview' | (string & {}) | null;
				link_preview?: Out_linkPreviewMentionResponse | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'link_mention' | (string & {}) | null;
				link_mention?: Out_linkMentionResponse | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'page' | (string & {}) | null;
				page?:
					| ({
							id?: Out_idResponse | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'database' | (string & {}) | null;
				database?:
					| ({
							id?: Out_idResponse | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'template_mention' | (string & {}) | null;
				template_mention?: Out_templateMentionResponse | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'custom_emoji' | (string & {}) | null;
				custom_emoji?: Out_customEmojiResponse | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_multiSelectPropertyItemObjectResponse = {
	type?: 'multi_select' | (string & {}) | null;
	multi_select?: Array<Out_partialSelectResponse> | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_multiSelectSimplePropertyValueResponse = {
	type?: 'multi_select' | (string & {}) | null;
	multi_select?: Array<Out_partialSelectPropertyValueResponse> | null;
} & { [key: string]: unknown };
type Out_noticonColor =
	| 'gray'
	| 'lightgray'
	| 'brown'
	| 'yellow'
	| 'orange'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red'
	| (string & {});
type Out_noticonIconResponse = {
	name?: Out_noticonName | null;
	color?: Out_noticonColor | null;
} & { [key: string]: unknown };
type Out_noticonName = string;
type Out_numberFormulaPropertyResponse = {
	type?: 'number' | (string & {}) | null;
	number?: number | null | null;
} & { [key: string]: unknown };
type Out_numberFormulaPropertyValueResponse = {
	type?: 'number' | (string & {}) | null;
	number?: number | null | null;
} & { [key: string]: unknown };
type Out_numberGroupByConfigResponse = {
	type?: 'number' | (string & {}) | null;
	property_id?: string | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
	group_by?: 'unique' | 'range' | (string & {}) | null;
	range_start?: number | null;
	range_end?: number | null;
	range_size?: number | null;
} & { [key: string]: unknown };
type Out_numberPartialRollupValueResponse = {
	type?: 'number' | (string & {}) | null;
	number?: number | null | null;
} & { [key: string]: unknown };
type Out_numberPropertyItemObjectResponse = {
	type?: 'number' | (string & {}) | null;
	number?: number | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_numberSimplePropertyValueResponse = {
	type?: 'number' | (string & {}) | null;
	number?: number | null | null;
} & { [key: string]: unknown };
type Out_numberedListFormat = 'numbers' | 'letters' | 'roman' | (string & {});
type Out_numberedListItemBlockObjectResponse = {
	type?: 'numbered_list_item' | (string & {}) | null;
	numbered_list_item?: Out_contentWithRichTextAndColorAndListResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_pageCoverResponse =
	| Out_filePageCoverResponse
	| Out_externalPageCoverResponse;
type Out_pageIconResponse =
	| Out_emojiPageIconResponse
	| Out_filePageIconResponse
	| Out_externalPageIconResponse
	| Out_customEmojiPageIconResponse
	| Out_iconPageIconResponse;
type Out_pageIdParentForBlockBasedObjectResponse = {
	type?: 'page_id' | (string & {}) | null;
	page_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_pageMarkdownResponse = {
	object?: 'page_markdown' | (string & {}) | null;
	id?: Out_idResponse | null;
	markdown?: string | null;
	truncated?: boolean | null;
	unknown_block_ids?: Array<Out_idResponse> | null;
	warnings?: Array<
		{
			code?: string | null;
			message?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_pageObjectResponse = {
	object?: 'page' | (string & {}) | null;
	id?: Out_idResponse | null;
	created_time?: string | null;
	last_edited_time?: string | null;
	in_trash?: boolean | null;
	is_archived?: boolean | null;
	is_locked?: boolean | null;
	url?: string | null;
	public_url?: string | null | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	properties?: { [key: string]: Out_pagePropertyValueWithIdResponse } | null;
	icon?: Out_pageIconResponse | null | null;
	cover?: Out_pageCoverResponse | null | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
} & { [key: string]: unknown };
type Out_pagePropertyValueWithIdResponse = Out_idObjectResponse &
	(Out_simpleOrArrayPropertyValueResponse | Out_partialRollupPropertyResponse);
type Out_pageReferenceResponse = {
	object?: string | null;
	id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_paragraphBlockObjectResponse = {
	type?: 'paragraph' | (string & {}) | null;
	paragraph?: Out_contentWithRichTextColorAndIconResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_parentForBlockBasedObjectResponse =
	| Out_databaseParentResponse
	| Out_dataSourceParentResponse
	| Out_pageIdParentForBlockBasedObjectResponse
	| Out_blockIdParentForBlockBasedObjectResponse
	| Out_agentIdParentForBlockBasedObjectResponse
	| Out_workspaceParentForBlockBasedObjectResponse;
type Out_parentOfDatabaseResponse =
	| Out_pageIdParentForBlockBasedObjectResponse
	| Out_workspaceParentForBlockBasedObjectResponse
	| Out_databaseParentResponse
	| Out_blockIdParentForBlockBasedObjectResponse;
type Out_partialBlockObjectResponse = {
	object?: 'block' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_partialDataSourceViewObjectResponse = {
	object?: 'view' | (string & {}) | null;
	id?: Out_idResponse | null;
	parent?: Out_databaseParentResponse | null;
	type?:
		| 'table'
		| 'board'
		| 'list'
		| 'calendar'
		| 'timeline'
		| 'gallery'
		| 'form'
		| 'chart'
		| 'map'
		| 'dashboard'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_partialDatabaseObjectResponse = {
	object?: 'database' | (string & {}) | null;
	id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_partialPageObjectResponse = {
	object?: 'page' | (string & {}) | null;
	id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_partialRollupPropertyResponse = {
	type?: 'rollup' | (string & {}) | null;
	rollup?: Out_partialRollupValueResponse | null;
} & { [key: string]: unknown };
type Out_partialRollupValueResponse = Out_partialRollupValueResponseCommon &
	(
		| Out_numberPartialRollupValueResponse
		| Out_datePartialRollupValueResponse
		| Out_arrayPartialRollupValueResponse
		| Out_unsupportedPartialRollupValueResponse
	);
type Out_partialRollupValueResponseCommon = {
	function?: Out_rollupFunction | null;
} & { [key: string]: unknown };
type Out_partialSelectPropertyValueResponse = {
	id?: string | null;
	name?: string | null;
	color?:
		| 'default'
		| 'gray'
		| 'brown'
		| 'orange'
		| 'yellow'
		| 'green'
		| 'blue'
		| 'purple'
		| 'pink'
		| 'red'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_partialSelectResponse = {
	id?: string | null;
	name?: string | null;
	color?: Out_selectColor | null;
} & { [key: string]: unknown };
type Out_partialUserObjectResponse = {
	id?: Out_idResponse | null;
	object?: 'user' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_pdfBlockObjectResponse = {
	type?: 'pdf' | (string & {}) | null;
	pdf?: Out_mediaContentWithFileAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_peopleArrayBasedPropertyValueResponse = {
	type?: 'people' | (string & {}) | null;
	people?: Array<Out_userValueResponse | Out_groupObjectResponse> | null;
} & { [key: string]: unknown };
type Out_peoplePropertyItemObjectResponse = {
	type?: 'people' | (string & {}) | null;
	people?: Out_partialUserObjectResponse | Out_userObjectResponse | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_personGroupByConfigResponse = {
	type?: 'person' | 'created_by' | 'last_edited_by' | (string & {}) | null;
	property_id?: string | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_personUserObjectResponse = {
	type?: 'person' | (string & {}) | null;
	person?:
		| ({
				email?: string | null;
				email_verified?: boolean | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_phoneNumberPropertyItemObjectResponse = {
	type?: 'phone_number' | (string & {}) | null;
	phone_number?: string | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_phoneNumberSimplePropertyValueResponse = {
	type?: 'phone_number' | (string & {}) | null;
	phone_number?: string | null | null;
} & { [key: string]: unknown };
type Out_placePropertyItemObjectResponse = {
	type?: 'place' | (string & {}) | null;
	place?:
		| ({
				lat?: number | null;
				lon?: number | null;
				name?: string | null | null;
				address?: string | null | null;
				aws_place_id?: string | null | null;
				google_place_id?: string | null | null;
		  } & { [key: string]: unknown })
		| null
		| null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_placePropertyValueResponse = {
	lat?: number | null;
	lon?: number | null;
	name?: string | null | null;
	address?: string | null | null;
	aws_place_id?: string | null | null;
	google_place_id?: string | null | null;
} & { [key: string]: unknown };
type Out_placeSimplePropertyValueResponse = {
	type?: 'place' | (string & {}) | null;
	place?: Out_placePropertyValueResponse | null | null;
} & { [key: string]: unknown };
type Out_propertyItemListResponse = Out_propertyItemPropertyItemListResponse;
type Out_propertyItemObjectResponse =
	| Out_numberPropertyItemObjectResponse
	| Out_urlPropertyItemObjectResponse
	| Out_selectPropertyItemObjectResponse
	| Out_multiSelectPropertyItemObjectResponse
	| Out_statusPropertyItemObjectResponse
	| Out_datePropertyItemObjectResponse
	| Out_emailPropertyItemObjectResponse
	| Out_phoneNumberPropertyItemObjectResponse
	| Out_checkboxPropertyItemObjectResponse
	| Out_filesPropertyItemObjectResponse
	| Out_createdByPropertyItemObjectResponse
	| Out_createdTimePropertyItemObjectResponse
	| Out_lastEditedByPropertyItemObjectResponse
	| Out_lastEditedTimePropertyItemObjectResponse
	| Out_formulaPropertyItemObjectResponse
	| Out_buttonPropertyItemObjectResponse
	| Out_uniqueIdPropertyItemObjectResponse
	| Out_verificationPropertyItemObjectResponse
	| Out_placePropertyItemObjectResponse
	| Out_titlePropertyItemObjectResponse
	| Out_richTextPropertyItemObjectResponse
	| Out_peoplePropertyItemObjectResponse
	| Out_relationPropertyItemObjectResponse
	| Out_rollupPropertyItemObjectResponse;
type Out_propertyItemPropertyItemListResponse = {
	type?: 'property_item' | (string & {}) | null;
	property_item?:
		| ({
				type?: 'title' | (string & {}) | null;
				title?: Out_emptyObject | null;
				next_url?: string | null | null;
				id?: string | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'rich_text' | (string & {}) | null;
				rich_text?: Out_emptyObject | null;
				next_url?: string | null | null;
				id?: string | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'people' | (string & {}) | null;
				people?: Out_emptyObject | null;
				next_url?: string | null | null;
				id?: string | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'relation' | (string & {}) | null;
				relation?: Out_emptyObject | null;
				next_url?: string | null | null;
				id?: string | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'rollup' | (string & {}) | null;
				rollup?:
					| ({
							type?: 'number' | (string & {}) | null;
							number?: number | null | null;
							function?: Out_rollupFunction | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'date' | (string & {}) | null;
							date?: Out_dateResponse | null | null;
							function?: Out_rollupFunction | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'array' | (string & {}) | null;
							array?: Array<Out_emptyObject> | null;
							function?: Out_rollupFunction | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'unsupported' | (string & {}) | null;
							unsupported?: Out_emptyObject | null;
							function?: Out_rollupFunction | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'incomplete' | (string & {}) | null;
							incomplete?: Out_emptyObject | null;
							function?: Out_rollupFunction | null;
					  } & { [key: string]: unknown })
					| null;
				next_url?: string | null | null;
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
	object?: 'list' | (string & {}) | null;
	next_cursor?: string | null | null;
	has_more?: boolean | null;
	results?: Array<Out_propertyItemObjectResponse> | null;
} & { [key: string]: unknown };
type Out_propertySortResponse = {
	property?: string | null;
	direction?: 'ascending' | 'descending' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_publicApiAsyncTaskStatusResultJsonValue =
	| string
	| number
	| boolean
	| null
	| Array<Out_publicApiAsyncTaskStatusResultJsonValue>
	| { [key: string]: Out_publicApiAsyncTaskStatusResultJsonValue };
type Out_quickFilterConditionResponse = { [key: string]: unknown };
type Out_quoteBlockObjectResponse = {
	type?: 'quote' | (string & {}) | null;
	quote?: Out_contentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_relationArrayBasedPropertyValueResponse = {
	type?: 'relation' | (string & {}) | null;
	relation?: Array<Out_relationItemPropertyValueResponse> | null;
} & { [key: string]: unknown };
type Out_relationGroupByConfigResponse = {
	type?: 'relation' | (string & {}) | null;
	property_id?: string | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_relationItemPropertyValueResponse = {
	id?: Out_idRequest | null;
} & { [key: string]: unknown };
type Out_relationPropertyItemObjectResponse = {
	type?: 'relation' | (string & {}) | null;
	relation?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_requestStatusResponse = {
	type?: 'complete' | 'incomplete' | (string & {}) | null;
	incomplete_reason?: 'query_result_limit_reached' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_richTextArrayBasedPropertyValueResponse = {
	type?: 'rich_text' | (string & {}) | null;
	rich_text?: Array<Out_richTextItemResponse> | null;
} & { [key: string]: unknown };
type Out_richTextItemResponse = Out_richTextItemResponseCommon &
	(
		| Out_textRichTextItemResponse
		| Out_mentionRichTextItemResponse
		| Out_equationRichTextItemResponse
	);
type Out_richTextItemResponseCommon = {
	plain_text?: string | null;
	href?: string | null | null;
	annotations?: Out_annotationResponse | null;
} & { [key: string]: unknown };
type Out_richTextPropertyItemObjectResponse = {
	type?: 'rich_text' | (string & {}) | null;
	rich_text?: Out_richTextItemResponse | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_rollupFunction =
	| 'count'
	| 'count_values'
	| 'empty'
	| 'not_empty'
	| 'unique'
	| 'show_unique'
	| 'percent_empty'
	| 'percent_not_empty'
	| 'sum'
	| 'average'
	| 'median'
	| 'min'
	| 'max'
	| 'range'
	| 'earliest_date'
	| 'latest_date'
	| 'date_range'
	| 'checked'
	| 'unchecked'
	| 'percent_checked'
	| 'percent_unchecked'
	| 'count_per_group'
	| 'percent_per_group'
	| 'show_original'
	| (string & {});
type Out_rollupPropertyItemObjectResponse = {
	type?: 'rollup' | (string & {}) | null;
	rollup?:
		| ({
				type?: 'number' | (string & {}) | null;
				number?: number | null | null;
				function?: Out_rollupFunction | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'date' | (string & {}) | null;
				date?: Out_dateResponse | null | null;
				function?: Out_rollupFunction | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'array' | (string & {}) | null;
				array?: Array<Out_emptyObject> | null;
				function?: Out_rollupFunction | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'unsupported' | (string & {}) | null;
				unsupported?: Out_emptyObject | null;
				function?: Out_rollupFunction | null;
		  } & { [key: string]: unknown })
		| ({
				type?: 'incomplete' | (string & {}) | null;
				incomplete?: Out_emptyObject | null;
				function?: Out_rollupFunction | null;
		  } & { [key: string]: unknown })
		| null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_selectColor =
	| 'default'
	| 'gray'
	| 'brown'
	| 'orange'
	| 'yellow'
	| 'green'
	| 'blue'
	| 'purple'
	| 'pink'
	| 'red'
	| (string & {});
type Out_selectGroupByConfigResponse = {
	type?: 'select' | 'multi_select' | (string & {}) | null;
	property_id?: string | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_selectPropertyItemObjectResponse = {
	type?: 'select' | (string & {}) | null;
	select?: Out_partialSelectResponse | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_selectSimplePropertyValueResponse = {
	type?: 'select' | (string & {}) | null;
	select?: Out_partialSelectPropertyValueResponse | null | null;
} & { [key: string]: unknown };
type Out_simpleOrArrayPropertyValueResponse =
	| Out_simplePropertyValueResponse
	| Out_arrayBasedPropertyValueResponse;
type Out_simplePropertyValueResponse =
	| Out_numberSimplePropertyValueResponse
	| Out_urlSimplePropertyValueResponse
	| Out_selectSimplePropertyValueResponse
	| Out_multiSelectSimplePropertyValueResponse
	| Out_statusSimplePropertyValueResponse
	| Out_dateSimplePropertyValueResponse
	| Out_emailSimplePropertyValueResponse
	| Out_phoneNumberSimplePropertyValueResponse
	| Out_checkboxSimplePropertyValueResponse
	| Out_filesSimplePropertyValueResponse
	| Out_createdBySimplePropertyValueResponse
	| Out_createdTimeSimplePropertyValueResponse
	| Out_lastEditedBySimplePropertyValueResponse
	| Out_lastEditedTimeSimplePropertyValueResponse
	| Out_formulaSimplePropertyValueResponse
	| Out_buttonSimplePropertyValueResponse
	| Out_uniqueIdSimplePropertyValueResponse
	| Out_verificationSimplePropertyValueResponse
	| Out_placeSimplePropertyValueResponse;
type Out_statusGroupByConfigResponse = {
	type?: 'status' | (string & {}) | null;
	property_id?: string | null;
	group_by?: 'group' | 'option' | (string & {}) | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_statusPropertyItemObjectResponse = {
	type?: 'status' | (string & {}) | null;
	status?: Out_partialSelectResponse | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_statusSimplePropertyValueResponse = {
	type?: 'status' | (string & {}) | null;
	status?: Out_partialSelectPropertyValueResponse | null | null;
} & { [key: string]: unknown };
type Out_stringFormulaPropertyResponse = {
	type?: 'string' | (string & {}) | null;
	string?: string | null | null;
} & { [key: string]: unknown };
type Out_stringFormulaPropertyValueResponse = {
	type?: 'string' | (string & {}) | null;
	string?: string | null | null;
} & { [key: string]: unknown };
type Out_subtaskConfigResponse = {
	property_id?: string | null;
	display_mode?:
		| 'show'
		| 'hidden'
		| 'flattened'
		| 'disabled'
		| (string & {})
		| null;
	filter_scope?:
		| 'parents'
		| 'parents_and_subitems'
		| 'subitems'
		| (string & {})
		| null;
	toggle_column_id?: string | null;
} & { [key: string]: unknown };
type Out_syncedBlockBlockObjectResponse = {
	type?: 'synced_block' | (string & {}) | null;
	synced_block?:
		| ({
				synced_from?:
					| ({
							type?: 'block_id' | (string & {}) | null;
							block_id?: Out_idRequest | null;
					  } & { [key: string]: unknown })
					| null
					| null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_tabBlockObjectResponse = {
	type?: 'tab' | (string & {}) | null;
	tab?: Out_emptyObject | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_tableBlockObjectResponse = {
	type?: 'table' | (string & {}) | null;
	table?: Out_contentWithTableResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_tableMergedCellResponse = {
	row_index?: number | null;
	column_index?: number | null;
	row_span?: number | null;
	column_span?: number | null;
} & { [key: string]: unknown };
type Out_tableOfContentsBlockObjectResponse = {
	type?: 'table_of_contents' | (string & {}) | null;
	table_of_contents?:
		| ({
				color?: Out_apiColor | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_tableRowBlockObjectResponse = {
	type?: 'table_row' | (string & {}) | null;
	table_row?: Out_contentWithTableRowResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_tableViewConfigResponse = {
	type?: 'table' | (string & {}) | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	group_by?: Out_groupByConfigResponse | null;
	subtasks?: Out_subtaskConfigResponse | null;
	wrap_cells?: boolean | null;
	frozen_column_index?: number | null;
	show_vertical_lines?: boolean | null;
} & { [key: string]: unknown };
type Out_templateBlockObjectResponse = {
	type?: 'template' | (string & {}) | null;
	template?:
		| ({
				rich_text?: Array<Out_richTextItemResponse> | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_templateMentionDateTemplateMentionResponse = {
	type?: 'template_mention_date' | (string & {}) | null;
	template_mention_date?: 'today' | 'now' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_templateMentionResponse =
	| Out_templateMentionDateTemplateMentionResponse
	| Out_templateMentionUserTemplateMentionResponse;
type Out_templateMentionUserTemplateMentionResponse = {
	type?: 'template_mention_user' | (string & {}) | null;
	template_mention_user?: 'me' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_textGroupByConfigResponse = {
	type?:
		| 'text'
		| 'title'
		| 'url'
		| 'email'
		| 'phone_number'
		| (string & {})
		| null;
	property_id?: string | null;
	group_by?: 'exact' | 'alphabet_prefix' | (string & {}) | null;
	sort?: Out_groupSortResponse | null;
	property_name?: string | null;
	hide_empty_groups?: boolean | null;
} & { [key: string]: unknown };
type Out_textRequest = string;
type Out_textRichTextItemResponse = {
	type?: 'text' | (string & {}) | null;
	text?:
		| ({
				content?: string | null;
				link?:
					| ({
							url?: string | null;
					  } & { [key: string]: unknown })
					| null
					| null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_timeZoneRequest = string;
type Out_timelineArrowsByResponse = {
	property_id?: string | null | null;
} & { [key: string]: unknown };
type Out_timelinePreferenceResponse = {
	zoom_level?:
		| 'hours'
		| 'day'
		| 'week'
		| 'bi_week'
		| 'month'
		| 'quarter'
		| 'year'
		| '5_years'
		| (string & {})
		| null;
	center_timestamp?: number | null;
} & { [key: string]: unknown };
type Out_timelineViewConfigResponse = {
	type?: 'timeline' | (string & {}) | null;
	date_property_id?: string | null;
	date_property_name?: string | null;
	end_date_property_id?: string | null;
	end_date_property_name?: string | null;
	properties?: Array<Out_viewPropertyConfigResponse> | null;
	group_by?: Out_groupByConfigResponse | null;
	show_table?: boolean | null;
	table_properties?: Array<Out_viewPropertyConfigResponse> | null;
	preference?: Out_timelinePreferenceResponse | null;
	arrows_by?: Out_timelineArrowsByResponse | null;
	color_by?: boolean | null;
} & { [key: string]: unknown };
type Out_timestampSortResponse = {
	timestamp?: 'created_time' | 'last_edited_time' | (string & {}) | null;
	direction?: 'ascending' | 'descending' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_titleArrayBasedPropertyValueResponse = {
	type?: 'title' | (string & {}) | null;
	title?: Array<Out_richTextItemResponse> | null;
} & { [key: string]: unknown };
type Out_titleObjectResponse = {
	title?: string | null;
} & { [key: string]: unknown };
type Out_titlePropertyItemObjectResponse = {
	type?: 'title' | (string & {}) | null;
	title?: Out_richTextItemResponse | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_toDoBlockObjectResponse = {
	type?: 'to_do' | (string & {}) | null;
	to_do?:
		| ({
				rich_text?: Array<Out_richTextItemResponse> | null;
				color?: Out_apiColor | null;
				checked?: boolean | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_toggleBlockObjectResponse = {
	type?: 'toggle' | (string & {}) | null;
	toggle?: Out_contentWithRichTextAndColorResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_transcriptionBlockResponse = {
	is_full_page?: boolean | null;
	title?: Array<Out_richTextItemResponse> | null;
	status?: Out_apiTranscriptionStatus | null;
	children?: Out_transcriptionChildrenResponse | null;
	calendar_event?: Out_transcriptionCalendarEventResponse | null;
	recording?: Out_transcriptionRecordingResponse | null;
} & { [key: string]: unknown };
type Out_transcriptionCalendarEventResponse = {
	start_time?: string | null;
	end_time?: string | null;
	event_id?: string | null;
	attendees?: Array<Out_idRequest> | null;
} & { [key: string]: unknown };
type Out_transcriptionChildrenResponse = {
	summary_block_id?: Out_idRequest | null;
	notes_block_id?: Out_idRequest | null;
	transcript_block_id?: Out_idRequest | null;
} & { [key: string]: unknown };
type Out_transcriptionRecordingResponse = {
	start_time?: string | null;
	end_time?: string | null;
} & { [key: string]: unknown };
type Out_uniqueIdPropertyItemObjectResponse = {
	type?: 'unique_id' | (string & {}) | null;
	unique_id?:
		| ({
				prefix?: string | null | null;
				number?: number | null | null;
		  } & { [key: string]: unknown })
		| null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_uniqueIdPropertyValueResponse = {
	prefix?: string | null | null;
	number?: number | null | null;
} & { [key: string]: unknown };
type Out_uniqueIdSimplePropertyValueResponse = {
	type?: 'unique_id' | (string & {}) | null;
	unique_id?: Out_uniqueIdPropertyValueResponse | null;
} & { [key: string]: unknown };
type Out_unsupportedBlockObjectResponse = {
	type?: 'unsupported' | (string & {}) | null;
	unsupported?:
		| ({
				block_type?: string | null;
		  } & { [key: string]: unknown })
		| null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_unsupportedFormulaPropertyResponse = {
	type?: 'unsupported' | (string & {}) | null;
	unsupported?: Out_emptyObject | null;
} & { [key: string]: unknown };
type Out_unsupportedFormulaPropertyValueResponse = {
	type?: 'unsupported' | (string & {}) | null;
	unsupported?: Out_emptyObject | null;
} & { [key: string]: unknown };
type Out_unsupportedPartialRollupValueResponse = {
	type?: 'unsupported' | (string & {}) | null;
	unsupported?: Out_emptyObject | null;
} & { [key: string]: unknown };
type Out_urlPropertyItemObjectResponse = {
	type?: 'url' | (string & {}) | null;
	url?: string | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_urlSimplePropertyValueResponse = {
	type?: 'url' | (string & {}) | null;
	url?: string | null | null;
} & { [key: string]: unknown };
type Out_userObjectResponse = Out_userObjectResponseCommon &
	(Out_personUserObjectResponse | Out_botUserObjectResponse);
type Out_userObjectResponseCommon = {
	id?: Out_idResponse | null;
	object?: 'user' | (string & {}) | null;
	name?: string | null | null;
	avatar_url?: string | null | null;
	agent_id?: Out_idResponse | null;
} & { [key: string]: unknown };
type Out_userValueResponse =
	| Out_partialUserObjectResponse
	| Out_userObjectResponse;
type Out_verificationPropertyItemObjectResponse = {
	type?: 'verification' | (string & {}) | null;
	verification?: Out_verificationPropertyValueResponse | null | null;
	object?: 'property_item' | (string & {}) | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_verificationPropertyResponse = {
	state?: 'verified' | 'expired' | (string & {}) | null;
	date?: Out_dateResponse | null | null;
	verified_by?: Out_userValueResponse | null | null;
} & { [key: string]: unknown };
type Out_verificationPropertyUnverifiedResponse = {
	state?: 'unverified' | (string & {}) | null;
	date?: null | null;
	verified_by?: null | null;
} & { [key: string]: unknown };
type Out_verificationPropertyValueResponse =
	| Out_verificationPropertyUnverifiedResponse
	| Out_verificationPropertyResponse;
type Out_verificationSimplePropertyValueResponse = {
	type?: 'verification' | (string & {}) | null;
	verification?: Out_verificationPropertyValueResponse | null | null;
} & { [key: string]: unknown };
type Out_videoBlockObjectResponse = {
	type?: 'video' | (string & {}) | null;
	video?: Out_mediaContentWithFileAndCaptionResponse | null;
	parent?: Out_parentForBlockBasedObjectResponse | null;
	object?: 'block' | (string & {}) | null;
	id?: string | null;
	created_time?: string | null;
	created_by?: Out_partialUserObjectResponse | null;
	last_edited_time?: string | null;
	last_edited_by?: Out_partialUserObjectResponse | null;
	has_children?: boolean | null;
	in_trash?: boolean | null;
} & { [key: string]: unknown };
type Out_viewConfigResponse =
	| Out_tableViewConfigResponse
	| Out_boardViewConfigResponse
	| Out_calendarViewConfigResponse
	| Out_timelineViewConfigResponse
	| Out_galleryViewConfigResponse
	| Out_listViewConfigResponse
	| Out_mapViewConfigResponse
	| Out_formViewConfigResponse
	| Out_chartViewConfigResponse
	| Out_dashboardViewConfigResponse;
type Out_viewFilterResponse =
	| ({
			property?: string | null;
	  } & { [key: string]: unknown })
	| ({
			timestamp?: 'created_time' | 'last_edited_time' | (string & {}) | null;
	  } & { [key: string]: unknown })
	| ({
			or?: Array<
				| ({
						property?: string | null;
				  } & { [key: string]: unknown })
				| ({
						timestamp?:
							| 'created_time'
							| 'last_edited_time'
							| (string & {})
							| null;
				  } & { [key: string]: unknown })
				| ({
						or?: Array<
							| ({
									property?: string | null;
							  } & { [key: string]: unknown })
							| ({
									timestamp?:
										| 'created_time'
										| 'last_edited_time'
										| (string & {})
										| null;
							  } & { [key: string]: unknown })
						> | null;
						and?: Array<
							| ({
									property?: string | null;
							  } & { [key: string]: unknown })
							| ({
									timestamp?:
										| 'created_time'
										| 'last_edited_time'
										| (string & {})
										| null;
							  } & { [key: string]: unknown })
						> | null;
				  } & { [key: string]: unknown })
			> | null;
			and?: Array<
				| ({
						property?: string | null;
				  } & { [key: string]: unknown })
				| ({
						timestamp?:
							| 'created_time'
							| 'last_edited_time'
							| (string & {})
							| null;
				  } & { [key: string]: unknown })
				| ({
						or?: Array<
							| ({
									property?: string | null;
							  } & { [key: string]: unknown })
							| ({
									timestamp?:
										| 'created_time'
										| 'last_edited_time'
										| (string & {})
										| null;
							  } & { [key: string]: unknown })
						> | null;
						and?: Array<
							| ({
									property?: string | null;
							  } & { [key: string]: unknown })
							| ({
									timestamp?:
										| 'created_time'
										| 'last_edited_time'
										| (string & {})
										| null;
							  } & { [key: string]: unknown })
						> | null;
				  } & { [key: string]: unknown })
			> | null;
	  } & { [key: string]: unknown });
type Out_viewPropertyConfigResponse = {
	property_id?: string | null;
	property_name?: string | null;
	visible?: boolean | null;
	width?: number | null;
	wrap?: boolean | null;
	status_show_as?: 'select' | 'checkbox' | (string & {}) | null;
	card_property_width_mode?: 'full_line' | 'inline' | (string & {}) | null;
	date_format?:
		| 'full'
		| 'short'
		| 'month_day_year'
		| 'day_month_year'
		| 'year_month_day'
		| 'relative'
		| (string & {})
		| null;
	time_format?: '12_hour' | '24_hour' | 'hidden' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_viewQueryResponse = {
	object?: 'view_query' | (string & {}) | null;
	id?: Out_idResponse | null;
	view_id?: Out_idResponse | null;
	expires_at?: string | null;
	total_count?: number | null;
	results?: Array<Out_pageReferenceResponse> | null;
	next_cursor?: Out_idResponse | null | null;
	has_more?: boolean | null;
	request_status?: Out_requestStatusResponse | null;
} & { [key: string]: unknown };
type Out_viewSortResponse =
	| Out_propertySortResponse
	| Out_timestampSortResponse;
type Out_workspaceParentForBlockBasedObjectResponse = {
	type?: 'workspace' | (string & {}) | null;
	workspace?: true | null;
} & { [key: string]: unknown };
export type NotionOperationInputs = {
	'agents.batch': {
		operations: Array<
			| {
					action: 'update_status';
					agent_id: In_idRequest | 'notion_ai';
					fields: {
						status: 'active' | 'disabled';
					};
			  }
			| {
					action: 'update_credit_limit';
					agent_id: In_idRequest | 'notion_ai';
					fields: {
						credit_limit: number | null;
					};
			  }
			| {
					action: 'delete';
					agent_id: In_idRequest | 'notion_ai';
			  }
		>;
	};
	'agents.delete': {
		agent_id: In_idRequest | 'notion_ai';
	};
	'agents.get': {
		agent_id: In_idRequest | 'notion_ai';
		verbose?: boolean;
	};
	'agents.getInsights': {
		agent_id: In_idRequest | 'notion_ai';
		start_time?: number;
		end_time?: number;
	};
	'agents.query': {
		query?: string;
		filter?:
			| (
					| {
							property: 'id';
							id: {
								equals: string;
							};
					  }
					| {
							property: 'agent_type';
							string: {
								equals: 'notion_ai' | 'custom_agent' | 'autofill_custom_agent';
							};
					  }
					| {
							property: 'created_by';
							people: {
								contains: string;
							};
					  }
					| {
							property: 'created_time';
							date: {
								after?: string;
								before?: string;
							};
					  }
					| {
							property: 'favorited';
							checkbox: {
								equals: boolean;
							};
					  }
					| {
							property: 'connections';
							mcp_server: {
								contains: string;
							};
					  }
					| {
							property: 'status';
							status: {
								in: Array<'active' | 'disabled' | 'deleted'>;
							};
					  }
					| {
							property: 'model_mode';
							select: {
								equals: 'auto' | 'pinned';
							};
					  }
					| {
							property: 'agent_version';
							number: {
								equals: number;
							};
					  }
					| {
							property: 'last_run_at';
							date: {
								after?: string;
								before?: string;
							};
					  }
			  )
			| (
					| {
							and: Array<
								| (
										| {
												property: 'id';
												id: {
													equals: string;
												};
										  }
										| {
												property: 'agent_type';
												string: {
													equals:
														| 'notion_ai'
														| 'custom_agent'
														| 'autofill_custom_agent';
												};
										  }
										| {
												property: 'created_by';
												people: {
													contains: string;
												};
										  }
										| {
												property: 'created_time';
												date: {
													after?: string;
													before?: string;
												};
										  }
										| {
												property: 'favorited';
												checkbox: {
													equals: boolean;
												};
										  }
										| {
												property: 'connections';
												mcp_server: {
													contains: string;
												};
										  }
										| {
												property: 'status';
												status: {
													in: Array<'active' | 'disabled' | 'deleted'>;
												};
										  }
										| {
												property: 'model_mode';
												select: {
													equals: 'auto' | 'pinned';
												};
										  }
										| {
												property: 'agent_version';
												number: {
													equals: number;
												};
										  }
										| {
												property: 'last_run_at';
												date: {
													after?: string;
													before?: string;
												};
										  }
								  )
								| (
										| {
												and: Array<
													| {
															property: 'id';
															id: {
																equals: string;
															};
													  }
													| {
															property: 'agent_type';
															string: {
																equals:
																	| 'notion_ai'
																	| 'custom_agent'
																	| 'autofill_custom_agent';
															};
													  }
													| {
															property: 'created_by';
															people: {
																contains: string;
															};
													  }
													| {
															property: 'created_time';
															date: {
																after?: string;
																before?: string;
															};
													  }
													| {
															property: 'favorited';
															checkbox: {
																equals: boolean;
															};
													  }
													| {
															property: 'connections';
															mcp_server: {
																contains: string;
															};
													  }
													| {
															property: 'status';
															status: {
																in: Array<'active' | 'disabled' | 'deleted'>;
															};
													  }
													| {
															property: 'model_mode';
															select: {
																equals: 'auto' | 'pinned';
															};
													  }
													| {
															property: 'agent_version';
															number: {
																equals: number;
															};
													  }
													| {
															property: 'last_run_at';
															date: {
																after?: string;
																before?: string;
															};
													  }
												>;
										  }
										| {
												or: Array<
													| {
															property: 'id';
															id: {
																equals: string;
															};
													  }
													| {
															property: 'agent_type';
															string: {
																equals:
																	| 'notion_ai'
																	| 'custom_agent'
																	| 'autofill_custom_agent';
															};
													  }
													| {
															property: 'created_by';
															people: {
																contains: string;
															};
													  }
													| {
															property: 'created_time';
															date: {
																after?: string;
																before?: string;
															};
													  }
													| {
															property: 'favorited';
															checkbox: {
																equals: boolean;
															};
													  }
													| {
															property: 'connections';
															mcp_server: {
																contains: string;
															};
													  }
													| {
															property: 'status';
															status: {
																in: Array<'active' | 'disabled' | 'deleted'>;
															};
													  }
													| {
															property: 'model_mode';
															select: {
																equals: 'auto' | 'pinned';
															};
													  }
													| {
															property: 'agent_version';
															number: {
																equals: number;
															};
													  }
													| {
															property: 'last_run_at';
															date: {
																after?: string;
																before?: string;
															};
													  }
												>;
										  }
								  )
							>;
					  }
					| {
							or: Array<
								| (
										| {
												property: 'id';
												id: {
													equals: string;
												};
										  }
										| {
												property: 'agent_type';
												string: {
													equals:
														| 'notion_ai'
														| 'custom_agent'
														| 'autofill_custom_agent';
												};
										  }
										| {
												property: 'created_by';
												people: {
													contains: string;
												};
										  }
										| {
												property: 'created_time';
												date: {
													after?: string;
													before?: string;
												};
										  }
										| {
												property: 'favorited';
												checkbox: {
													equals: boolean;
												};
										  }
										| {
												property: 'connections';
												mcp_server: {
													contains: string;
												};
										  }
										| {
												property: 'status';
												status: {
													in: Array<'active' | 'disabled' | 'deleted'>;
												};
										  }
										| {
												property: 'model_mode';
												select: {
													equals: 'auto' | 'pinned';
												};
										  }
										| {
												property: 'agent_version';
												number: {
													equals: number;
												};
										  }
										| {
												property: 'last_run_at';
												date: {
													after?: string;
													before?: string;
												};
										  }
								  )
								| (
										| {
												and: Array<
													| {
															property: 'id';
															id: {
																equals: string;
															};
													  }
													| {
															property: 'agent_type';
															string: {
																equals:
																	| 'notion_ai'
																	| 'custom_agent'
																	| 'autofill_custom_agent';
															};
													  }
													| {
															property: 'created_by';
															people: {
																contains: string;
															};
													  }
													| {
															property: 'created_time';
															date: {
																after?: string;
																before?: string;
															};
													  }
													| {
															property: 'favorited';
															checkbox: {
																equals: boolean;
															};
													  }
													| {
															property: 'connections';
															mcp_server: {
																contains: string;
															};
													  }
													| {
															property: 'status';
															status: {
																in: Array<'active' | 'disabled' | 'deleted'>;
															};
													  }
													| {
															property: 'model_mode';
															select: {
																equals: 'auto' | 'pinned';
															};
													  }
													| {
															property: 'agent_version';
															number: {
																equals: number;
															};
													  }
													| {
															property: 'last_run_at';
															date: {
																after?: string;
																before?: string;
															};
													  }
												>;
										  }
										| {
												or: Array<
													| {
															property: 'id';
															id: {
																equals: string;
															};
													  }
													| {
															property: 'agent_type';
															string: {
																equals:
																	| 'notion_ai'
																	| 'custom_agent'
																	| 'autofill_custom_agent';
															};
													  }
													| {
															property: 'created_by';
															people: {
																contains: string;
															};
													  }
													| {
															property: 'created_time';
															date: {
																after?: string;
																before?: string;
															};
													  }
													| {
															property: 'favorited';
															checkbox: {
																equals: boolean;
															};
													  }
													| {
															property: 'connections';
															mcp_server: {
																contains: string;
															};
													  }
													| {
															property: 'status';
															status: {
																in: Array<'active' | 'disabled' | 'deleted'>;
															};
													  }
													| {
															property: 'model_mode';
															select: {
																equals: 'auto' | 'pinned';
															};
													  }
													| {
															property: 'agent_version';
															number: {
																equals: number;
															};
													  }
													| {
															property: 'last_run_at';
															date: {
																after?: string;
																before?: string;
															};
													  }
												>;
										  }
								  )
							>;
					  }
			  );
		sorts?: Array<{
			property: 'created_time' | 'last_run_at';
			direction: 'ascending' | 'descending';
		}>;
		start_cursor?: string;
		page_size?: number;
		verbose?: boolean;
		include_deleted?: boolean;
	};
	'agents.update': {
		agent_id: In_idRequest | 'notion_ai';
		status?: 'active' | 'disabled';
		name?: string;
		description?: string;
		is_favorited?: boolean;
		model?:
			| {
					mode: 'auto';
			  }
			| {
					mode: 'pinned';
					id: string;
			  };
	};
	'agents.updateCreditLimit': {
		agent_id: In_idRequest | 'notion_ai';
		credit_limit: number | null;
	};
	'asyncTasks.get': {
		task_id: string;
	};
	'blocks.delete': {
		block_id: In_idRequest;
	};
	'blocks.get': {
		block_id: In_idRequest;
	};
	'blocks.update': {
		block_id: In_idRequest;
		embed?:
			| In_updateMediaContentWithUrlAndCaptionRequest
			| In_updateEmbedFileUploadRequest;
		type?:
			| 'embed'
			| 'bookmark'
			| 'image'
			| 'video'
			| 'pdf'
			| 'file'
			| 'audio'
			| 'code'
			| 'equation'
			| 'divider'
			| 'breadcrumb'
			| 'tab'
			| 'table_of_contents'
			| 'link_to_page'
			| 'table_row'
			| 'heading_1'
			| 'heading_2'
			| 'heading_3'
			| 'heading_4'
			| 'paragraph'
			| 'bulleted_list_item'
			| 'numbered_list_item'
			| 'quote'
			| 'to_do'
			| 'toggle'
			| 'template'
			| 'callout'
			| 'synced_block'
			| 'table'
			| 'column';
		in_trash?: boolean;
		bookmark?: In_updateMediaContentWithUrlAndCaptionRequest;
		image?: In_updateMediaContentWithFileAndCaptionRequest;
		video?: In_updateMediaContentWithFileAndCaptionRequest;
		pdf?: In_updateMediaContentWithFileAndCaptionRequest;
		file?: In_updateMediaContentWithFileNameAndCaptionRequest;
		audio?: In_updateMediaContentWithFileAndCaptionRequest;
		code?: {
			rich_text?: Array<In_richTextItemRequest>;
			language?: In_languageRequest;
			caption?: Array<In_richTextItemRequest>;
		};
		equation?: In_contentWithExpressionRequest;
		divider?: In_emptyObject;
		breadcrumb?: In_emptyObject;
		tab?: In_emptyObject;
		table_of_contents?: {
			color?: In_apiColor;
		};
		link_to_page?:
			| {
					page_id: In_idRequest;
					type?: 'page_id';
			  }
			| {
					database_id: In_idRequest;
					type?: 'database_id';
			  }
			| {
					comment_id: In_idRequest;
					type?: 'comment_id';
			  };
		table_row?: In_contentWithTableRowRequest;
		heading_1?: In_headerContentWithRichTextAndColorRequest;
		heading_2?: In_headerContentWithRichTextAndColorRequest;
		heading_3?: In_headerContentWithRichTextAndColorRequest;
		heading_4?: In_headerContentWithRichTextAndColorRequest;
		paragraph?: In_contentWithRichTextColorAndIconUpdateRequest;
		bulleted_list_item?: In_contentWithRichTextAndColorRequest;
		numbered_list_item?: In_contentWithRichTextAndColorRequest;
		quote?: In_contentWithRichTextAndColorRequest;
		to_do?: {
			rich_text?: Array<In_richTextItemRequest>;
			checked?: boolean;
			color?: In_apiColor;
		};
		toggle?: In_contentWithRichTextAndColorRequest;
		template?: In_contentWithRichTextRequest;
		callout?: {
			rich_text?: Array<In_richTextItemRequest>;
			icon?: In_pageIconRequest;
			color?: In_apiColor;
		};
		synced_block?: {
			synced_from: {
				block_id: In_idRequest;
				type?: 'block_id';
			} | null;
		};
		table?: {
			has_column_header?: boolean;
			has_row_header?: boolean;
		};
		column?: {
			width_ratio?: number;
		};
	};
	'customEmojis.list': {
		start_cursor?: string;
		page_size?: number;
		name?: string;
	};
	'databases.create': {
		parent: {
			type: 'page_id' | 'workspace';
		} & (
			| {
					type: 'page_id';
					page_id: In_idRequest;
			  }
			| {
					type: 'workspace';
					workspace: true;
			  }
		);
		title?: Array<In_richTextItemRequest>;
		description?: Array<In_richTextItemRequest>;
		is_inline?: boolean;
		initial_data_source?: In_initialDataSourceRequest;
		database_type?: 'tasks' | 'projects' | 'skills';
		icon?: In_pageIconRequest;
		cover?: In_pageCoverRequest;
		show_data_source_title?: boolean;
	};
	'databases.update': {
		database_id: In_idRequest;
		parent?: {
			type: 'page_id' | 'workspace';
		} & (
			| {
					type: 'page_id';
					page_id: In_idRequest;
			  }
			| {
					type: 'workspace';
					workspace: true;
			  }
		);
		title?: Array<In_richTextItemRequest>;
		description?: Array<In_richTextItemRequest>;
		is_inline?: boolean;
		icon?: In_pageIconRequest;
		cover?: In_pageCoverRequest;
		in_trash?: boolean;
		is_locked?: boolean;
		show_data_source_title?: boolean;
	};
	'fileUploads.complete': {
		file_upload_id: In_idRequest;
	};
	'fileUploads.create': {
		mode?: 'single_part' | 'multi_part' | 'external_url';
		filename?: string;
		content_type?: string;
		number_of_parts?: number;
		external_url?: string;
	};
	'fileUploads.get': {
		file_upload_id: In_idRequest;
	};
	'fileUploads.list': {
		status?: 'pending' | 'uploaded' | 'expired' | 'failed';
		start_cursor?: string;
		page_size?: number;
	};
	'fileUploads.send': {
		file_upload_id: In_idRequest;
		file: FileInput;
		part_number?: number | string;
	};
	'meetingNotes.create': {
		title?: string;
		language?:
			| 'auto'
			| 'en'
			| 'zh-CN'
			| 'zh-TW'
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'ko'
			| 'pt'
			| 'ru'
			| 'th'
			| 'vi'
			| 'id'
			| 'da'
			| 'fi'
			| 'no'
			| 'nl'
			| 'it'
			| 'sv'
			| 'ar'
			| 'he'
			| 'pl';
		options?: {
			kickoff_summary?: boolean;
		};
		source:
			| {
					type: 'file_upload';
					file_upload_id: In_idRequest;
			  }
			| {
					type: 'block';
					block_id: In_idRequest;
			  };
		parent?:
			| {
					type: 'page_id';
					page_id: In_idRequest;
			  }
			| unknown;
	};
	'meetingNotes.createPage': {
		parent?:
			| {
					type: 'page_id';
					page_id: In_idRequest;
			  }
			| {
					type: 'data_source_id';
					data_source_id: In_idRequest;
			  };
		title?: string;
		markdown?: string;
		calendar_event?: {
			calendar: {
				account_id: string;
				calendar_id: string;
			};
			event_id: string;
		};
		markdown_version?: 'v1' | 'v2';
	};
	'meetingNotes.query': {
		filter?: {
			operator: 'and' | 'or';
			filters?: Array<
				| In_meetingNotesPropertyFilter
				| {
						operator: 'and' | 'or';
						filters: Array<In_meetingNotesPropertyFilter>;
				  }
			>;
		};
		sort?: Array<{
			property:
				| 'title'
				| 'attendees'
				| 'created_time'
				| 'created_by'
				| 'last_edited_time'
				| 'last_edited_by';
			direction: 'ascending' | 'descending';
		}>;
		limit?: number;
	};
	'meetingNotes.updatePage': {
		meeting_note_id: In_idRequest;
		calendar_event: {
			calendar: {
				account_id: string;
				calendar_id: string;
			};
			event_id: string;
		};
		allow_other_meeting_notes?: boolean;
	};
	'pages.get': {
		page_id: In_idRequest;
		filter_properties?: Array<string>;
	};
	'pages.getMarkdown': {
		page_id: In_idRequest;
		include_transcript?: boolean;
		markdown_version?: 'v1' | 'v2';
	};
	'pages.getProperty': {
		page_id: In_idRequest;
		property_id: string;
		start_cursor?: string;
		page_size?: number;
	};
	'pages.move': {
		page_id: In_idRequest;
		parent:
			| {
					page_id: In_idRequest;
					type?: 'page_id';
			  }
			| {
					data_source_id: In_idRequest;
					type?: 'data_source_id';
			  };
		missing_properties?: 'add' | 'omit';
	};
	'pages.update': {
		page_id: In_idRequest;
		filter_properties?: Array<string>;
		properties?: In_pagePropertiesRequest;
		icon?: In_pageIconRequest | null;
		cover?: In_pageCoverRequest | null;
		is_locked?: boolean;
		template?:
			| {
					type: 'default';
					timezone?: In_templateTimezone;
			  }
			| {
					type: 'template_id';
					template_id: In_idRequest;
					timezone?: In_templateTimezone;
			  };
		erase_content?: boolean;
		notifications?: In_pageWriteNotificationsSchema;
		in_trash?: boolean;
		is_archived?: boolean;
	};
	'pages.updateMarkdown': {
		page_id: In_idRequest;
		allow_async?: boolean;
		markdown_version?: 'v1' | 'v2';
		type:
			| 'insert_content'
			| 'replace_content_range'
			| 'update_content'
			| 'replace_content';
		insert_content?: {
			content: string;
			after?: string;
			position?:
				| {
						type: 'start';
				  }
				| {
						type: 'end';
				  }
				| {
						type: 'after_content';
						anchor: string;
				  }
				| {
						type: 'before_content';
						anchor: string;
				  };
		};
		replace_content_range?: {
			content: string;
			content_range: string;
			allow_deleting_content?: boolean;
		};
		update_content?: {
			content_updates: Array<{
				old_str: string;
				new_str: string;
				replace_all_matches?: boolean;
			}>;
			allow_deleting_content?: boolean;
		};
		replace_content?: {
			new_str: string;
			allow_deleting_content?: boolean;
		};
	};
	'sessions.cancel': {
		session_id: In_idRequest;
		event_id?: string;
	};
	'sessions.get': {
		session_id: In_idRequest;
	};
	'sessions.query': {
		query?: string;
		filter?:
			| In_sessionIdFilter
			| In_sessionAgentIdFilter
			| In_sessionStatusFilter
			| In_sessionTimestampFilter
			| {
					and: Array<In_sessionNestedFilter>;
			  }
			| {
					or: Array<In_sessionNestedFilter>;
			  };
		sorts?: Array<{
			property: 'created_at' | 'updated_at';
			direction: 'ascending' | 'descending';
		}>;
		start_cursor?: string;
		page_size?: number;
	};
	'sessions.queryEvents': {
		session_id: In_idRequest;
		filter?:
			| {
					property: 'id';
					string: {
						equals: string;
					};
			  }
			| {
					property: 'type';
					event_type: {
						equals?:
							| 'user.message'
							| 'agent.message'
							| 'agent.thinking'
							| 'agent.tool_use'
							| 'agent.tool_result'
							| 'session.status';
						in?: Array<
							| 'user.message'
							| 'agent.message'
							| 'agent.thinking'
							| 'agent.tool_use'
							| 'agent.tool_result'
							| 'session.status'
						>;
					};
			  }
			| {
					property: 'sequence';
					number: {
						greater_than?: number;
						greater_than_or_equal_to?: number;
						less_than?: number;
						less_than_or_equal_to?: number;
					};
			  }
			| {
					property: 'created_at';
					timestamp: {
						equals?: string;
						before?: string;
						after?: string;
						on_or_before?: string;
						on_or_after?: string;
					};
			  }
			| {
					and: Array<
						| {
								property: 'id';
								string: {
									equals: string;
								};
						  }
						| {
								property: 'type';
								event_type: {
									equals?:
										| 'user.message'
										| 'agent.message'
										| 'agent.thinking'
										| 'agent.tool_use'
										| 'agent.tool_result'
										| 'session.status';
									in?: Array<
										| 'user.message'
										| 'agent.message'
										| 'agent.thinking'
										| 'agent.tool_use'
										| 'agent.tool_result'
										| 'session.status'
									>;
								};
						  }
						| {
								property: 'sequence';
								number: {
									greater_than?: number;
									greater_than_or_equal_to?: number;
									less_than?: number;
									less_than_or_equal_to?: number;
								};
						  }
						| {
								property: 'created_at';
								timestamp: {
									equals?: string;
									before?: string;
									after?: string;
									on_or_before?: string;
									on_or_after?: string;
								};
						  }
						| {
								and: Array<
									| {
											property: 'id';
											string: {
												equals: string;
											};
									  }
									| {
											property: 'type';
											event_type: {
												equals?:
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status';
												in?: Array<
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status'
												>;
											};
									  }
									| {
											property: 'sequence';
											number: {
												greater_than?: number;
												greater_than_or_equal_to?: number;
												less_than?: number;
												less_than_or_equal_to?: number;
											};
									  }
									| {
											property: 'created_at';
											timestamp: {
												equals?: string;
												before?: string;
												after?: string;
												on_or_before?: string;
												on_or_after?: string;
											};
									  }
									| {
											and: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
									| {
											or: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
								>;
						  }
						| {
								or: Array<
									| {
											property: 'id';
											string: {
												equals: string;
											};
									  }
									| {
											property: 'type';
											event_type: {
												equals?:
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status';
												in?: Array<
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status'
												>;
											};
									  }
									| {
											property: 'sequence';
											number: {
												greater_than?: number;
												greater_than_or_equal_to?: number;
												less_than?: number;
												less_than_or_equal_to?: number;
											};
									  }
									| {
											property: 'created_at';
											timestamp: {
												equals?: string;
												before?: string;
												after?: string;
												on_or_before?: string;
												on_or_after?: string;
											};
									  }
									| {
											and: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
									| {
											or: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
								>;
						  }
					>;
			  }
			| {
					or: Array<
						| {
								property: 'id';
								string: {
									equals: string;
								};
						  }
						| {
								property: 'type';
								event_type: {
									equals?:
										| 'user.message'
										| 'agent.message'
										| 'agent.thinking'
										| 'agent.tool_use'
										| 'agent.tool_result'
										| 'session.status';
									in?: Array<
										| 'user.message'
										| 'agent.message'
										| 'agent.thinking'
										| 'agent.tool_use'
										| 'agent.tool_result'
										| 'session.status'
									>;
								};
						  }
						| {
								property: 'sequence';
								number: {
									greater_than?: number;
									greater_than_or_equal_to?: number;
									less_than?: number;
									less_than_or_equal_to?: number;
								};
						  }
						| {
								property: 'created_at';
								timestamp: {
									equals?: string;
									before?: string;
									after?: string;
									on_or_before?: string;
									on_or_after?: string;
								};
						  }
						| {
								and: Array<
									| {
											property: 'id';
											string: {
												equals: string;
											};
									  }
									| {
											property: 'type';
											event_type: {
												equals?:
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status';
												in?: Array<
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status'
												>;
											};
									  }
									| {
											property: 'sequence';
											number: {
												greater_than?: number;
												greater_than_or_equal_to?: number;
												less_than?: number;
												less_than_or_equal_to?: number;
											};
									  }
									| {
											property: 'created_at';
											timestamp: {
												equals?: string;
												before?: string;
												after?: string;
												on_or_before?: string;
												on_or_after?: string;
											};
									  }
									| {
											and: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
									| {
											or: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
								>;
						  }
						| {
								or: Array<
									| {
											property: 'id';
											string: {
												equals: string;
											};
									  }
									| {
											property: 'type';
											event_type: {
												equals?:
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status';
												in?: Array<
													| 'user.message'
													| 'agent.message'
													| 'agent.thinking'
													| 'agent.tool_use'
													| 'agent.tool_result'
													| 'session.status'
												>;
											};
									  }
									| {
											property: 'sequence';
											number: {
												greater_than?: number;
												greater_than_or_equal_to?: number;
												less_than?: number;
												less_than_or_equal_to?: number;
											};
									  }
									| {
											property: 'created_at';
											timestamp: {
												equals?: string;
												before?: string;
												after?: string;
												on_or_before?: string;
												on_or_after?: string;
											};
									  }
									| {
											and: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
									| {
											or: Array<
												| {
														property: 'id';
														string: {
															equals: string;
														};
												  }
												| {
														property: 'type';
														event_type: {
															equals?:
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status';
															in?: Array<
																| 'user.message'
																| 'agent.message'
																| 'agent.thinking'
																| 'agent.tool_use'
																| 'agent.tool_result'
																| 'session.status'
															>;
														};
												  }
												| {
														property: 'sequence';
														number: {
															greater_than?: number;
															greater_than_or_equal_to?: number;
															less_than?: number;
															less_than_or_equal_to?: number;
														};
												  }
												| {
														property: 'created_at';
														timestamp: {
															equals?: string;
															before?: string;
															after?: string;
															on_or_before?: string;
															on_or_after?: string;
														};
												  }
											>;
									  }
								>;
						  }
					>;
			  };
		sorts?: Array<{
			property: 'sequence' | 'created_at';
			direction: 'ascending' | 'descending';
		}>;
		start_cursor?: string;
		page_size?: number;
	};
	'sessions.send': {
		message?: string;
		agent_id?: In_idRequest | 'notion_ai';
		session_id?: In_idRequest | In_idRequest;
		attachments?: Array<{
			file_upload: {
				id: string;
			};
			type?: 'file_upload';
			name?: string;
		}>;
		metadata?: { [key: string]: string };
		prompt_context?: string;
		actions?: Array<{
			action_id: In_idRequest;
			option_id: 'approve' | 'reject';
		}>;
		continue_from?: string;
	};
	'skills.get': {
		id: In_idRequest;
	};
	'skills.getPlugin': {
		id: string;
	};
	'skills.listPlugins': {
		page_size?: number;
		start_cursor?: string;
	};
	'skills.upload': {
		id: In_idRequest;
		file: FileInput;
	};
	'users.me': { [key: string]: unknown };
	'views.create': {
		data_source_id: In_idRequest;
		name: string;
		type: In_viewTypeRequest;
		database_id?: In_idRequest;
		view_id?: In_idRequest;
		filter?: In_viewFilterRequest;
		sorts?: In_viewSortsRequest;
		quick_filters?: { [key: string]: In_quickFilterConditionRequest };
		create_database?: In_createDatabaseForViewRequest;
		configuration?: In_viewConfigRequest;
		position?: In_viewPositionRequest;
		placement?: In_widgetPlacementRequest;
	};
	'views.createQuery': {
		view_id: In_idRequest;
		page_size?: number;
	};
	'views.delete': {
		view_id: In_idRequest;
	};
	'views.deleteQuery': {
		view_id: In_idRequest;
		query_id: In_idRequest;
	};
	'views.get': {
		view_id: In_idRequest;
	};
	'views.getQueryResults': {
		view_id: In_idRequest;
		query_id: In_idRequest;
		start_cursor?: string;
		page_size?: number;
	};
	'views.list': {
		database_id?: In_idRequest;
		data_source_id?: In_idRequest;
		start_cursor?: string;
		page_size?: number;
	};
	'views.update': {
		view_id: In_idRequest;
		name?: string;
		filter?: In_viewFilterRequest | null;
		sorts?: In_viewPropertySortsRequest | null;
		quick_filters?: {
			[key: string]: In_quickFilterConditionRequest | null;
		} | null;
		configuration?: In_viewConfigRequest;
	};
};
export type NotionOperationOutputs = {
	'agents.batch': {
		object?: 'async_task' | (string & {}) | null;
		id?: string | null;
		status_url?: string | null;
		created_time?: string | null;
		operation?:
			| ({
					surface?: 'rest' | 'mcp' | (string & {}) | null;
					name?: string | null;
			  } & { [key: string]: unknown })
			| null;
		status?: 'queued' | 'running' | 'retrying' | (string & {}) | null;
		poll_after_seconds?: number | null;
	} & { [key: string]: unknown };
	'agents.delete': {
		agent_id?: Out_idResponse | null;
		status?: 'deleted' | (string & {}) | null;
		deleted_at?: string | null;
	} & { [key: string]: unknown };
	'agents.get': {
		object?: 'agent' | (string & {}) | null;
		id?: Out_idResponse | ('notion_ai' | (string & {})) | null;
		agent_type?:
			| 'notion_ai'
			| 'custom_agent'
			| 'autofill_custom_agent'
			| 'external'
			| (string & {})
			| null;
		name?: string | null;
		description?: string | null | null;
		instructions_page_id?: Out_idResponse | null | null;
		icon?:
			| Out_pageIconResponse
			| ({
					type?: 'custom_agent_avatar' | (string & {}) | null;
					custom_agent_avatar?:
						| ({
								static_url?: string | null;
								animated_url?: string | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| null
			| null;
		model?:
			| ({
					mode?: 'auto' | (string & {}) | null;
			  } & { [key: string]: unknown })
			| ({
					mode?: 'pinned' | (string & {}) | null;
					id?: string | null | null;
			  } & { [key: string]: unknown })
			| null;
		connections?: Array<
			| ({
					type?: 'notion' | (string & {}) | null;
					name?: string | null;
					account?: null | null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'page' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'database_property' | (string & {}) | null;
										data_source_id?: string | null;
										property_id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'agent' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'workspace' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'owner_private_pages' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'web_search' | (string & {}) | null;
										allowed_domains?: Array<string> | null | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'notion_help_docs_search' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'slack' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'slack_workspace' | (string & {}) | null;
								team_id?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'slack_channel' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'slack_all_public_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'slack_all_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'discord' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'discord_server' | (string & {}) | null;
								id?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'discord_channel' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'discord_all_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'mcp_server' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								server_host?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					enabled_tools?:
						| Array<
								{
									name?: string | null;
									title?: string | null | null;
								} & { [key: string]: unknown }
						  >
						| ('hidden' | (string & {}))
						| null
						| null;
					run_tools_automatically?:
						| ({
								read?: boolean | null;
								write?: boolean | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'custom_mcp_server' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								server_host?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					enabled_tools?:
						| Array<
								{
									name?: string | null;
									title?: string | null | null;
								} & { [key: string]: unknown }
						  >
						| ('hidden' | (string & {}))
						| null
						| null;
					run_tools_automatically?:
						| ({
								read?: boolean | null;
								write?: boolean | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| ({
					type?:
						| 'asana'
						| 'box'
						| 'calendar'
						| 'computer'
						| 'confluence'
						| 'cursor'
						| 'feedback'
						| 'files'
						| 'fs'
						| 'github'
						| 'gmail'
						| 'google_calendar'
						| 'google_drive'
						| 'google_drive_oauth'
						| 'gtm'
						| 'helpdocs'
						| 'images'
						| 'jira'
						| 'linear'
						| 'mail'
						| 'marketplace'
						| 'memory'
						| 'microsoft_teams'
						| 'microsoft_teams_oauth'
						| 'outlook'
						| 'salesforce'
						| 'search'
						| 'security'
						| 'sharepoint'
						| 'sharepoint_oauth'
						| 'shopify'
						| 'skills'
						| 'system'
						| 'test'
						| 'web'
						| 'webhooks'
						| 'worker'
						| 'workers'
						| (string & {})
						| null;
					name?: string | null;
					account?: string | null | null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: string | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
		> | null;
		status?: 'active' | 'disabled' | 'deleted' | (string & {}) | null;
		pause_reason?:
			| (
					| 'run_limit'
					| 'credit_limit'
					| 'runaway_credit_usage'
					| 'workspace_credit_limit'
					| 'owner_allowance_limit'
					| 'failure_limit'
					| 'mark_session_failed_autopause'
					| 'disabled_from_workspace_settings'
					| 'disabled_from_workspace_settings_but_resumable'
					| 'disabled_from_api'
					| 'disabled_from_agent_settings'
					| 'disabled_due_to_no_members_with_access'
					| 'disabled_due_to_lack_of_editors'
					| 'disabled_by_notion'
					| 'internal_error'
					| 'needs_user_review'
					| 'tool_unavailable'
					| (string & {})
			  )
			| null
			| null;
		created_by?:
			| ({
					object?: 'user' | (string & {}) | null;
					type?: 'user' | (string & {}) | null;
					id?: Out_idResponse | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		version?:
			| ({
					id?: Out_idResponse | null;
					number?: number | null;
					published_at?: string | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		agent_version?:
			| ({
					id?: Out_idResponse | null;
					number?: number | null;
					published_at?: string | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		has_unpublished_changes?: boolean | ('hidden' | (string & {})) | null;
		last_run_time?: string | ('hidden' | (string & {})) | null | null;
		last_run_at?: string | ('hidden' | (string & {})) | null | null;
		credit_limit?: number | ('hidden' | (string & {})) | null | null;
		triggers?: Array<
			{
				type?: string | null;
				enabled?: boolean | null;
				schedule?:
					| ({
							frequency?: string | null;
							interval?: number | null;
							weekdays?: Array<string> | null;
							monthdays?: Array<number> | null;
							week_numbers?: Array<number> | null;
							hour?: number | null;
							minute?: number | null;
							timezone?: string | null;
							start_date?: string | null;
							end?:
								| ({
										type?: 'date' | (string & {}) | null;
										end_at?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'count' | (string & {}) | null;
										occurrences?: number | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				config?: { [key: string]: unknown } | null;
			} & { [key: string]: unknown }
		> | null;
		is_favorited?: boolean | null | null;
		created_time?: string | null;
		last_edited_time?: string | null;
		instructions?: string | null | null;
	} & { [key: string]: unknown };
	'agents.getInsights': {
		object?: 'agent_insights' | (string & {}) | null;
		id?: Out_idResponse | ('notion_ai' | (string & {})) | null;
		name?: string | null;
		agent_type?:
			| 'notion_ai'
			| 'custom_agent'
			| 'autofill_custom_agent'
			| (string & {})
			| null;
		status?: 'active' | 'disabled' | 'deleted' | (string & {}) | null;
		pause_reason?:
			| (
					| 'run_limit'
					| 'credit_limit'
					| 'runaway_credit_usage'
					| 'workspace_credit_limit'
					| 'owner_allowance_limit'
					| 'failure_limit'
					| 'mark_session_failed_autopause'
					| 'disabled_from_workspace_settings'
					| 'disabled_from_workspace_settings_but_resumable'
					| 'disabled_from_api'
					| 'disabled_from_agent_settings'
					| 'disabled_due_to_no_members_with_access'
					| 'disabled_due_to_lack_of_editors'
					| 'disabled_by_notion'
					| 'internal_error'
					| 'needs_user_review'
					| 'tool_unavailable'
					| (string & {})
			  )
			| null
			| null;
		created_by?:
			| ({
					id?: string | null;
					type?: 'user' | 'bot' | (string & {}) | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		total_credits_used?: number | null;
		credit_limit?: number | ('hidden' | (string & {})) | null | null;
		runs_completed?: number | null;
	} & { [key: string]: unknown };
	'agents.query': {
		object?: 'list' | (string & {}) | null;
		type?: 'agent' | (string & {}) | null;
		results?: Array<
			| ({
					object?: 'agent' | (string & {}) | null;
					id?: Out_idResponse | null;
					agent_type?:
						| 'custom_agent'
						| 'autofill_custom_agent'
						| (string & {})
						| null;
					name?: string | null;
					description?: string | null | null;
					instructions_page_id?: Out_idResponse | null | null;
					icon?:
						| Out_pageIconResponse
						| ({
								type?: 'custom_agent_avatar' | (string & {}) | null;
								custom_agent_avatar?:
									| ({
											static_url?: string | null;
											animated_url?: string | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| null
						| null;
					model?:
						| ({
								mode?: 'auto' | (string & {}) | null;
						  } & { [key: string]: unknown })
						| ({
								mode?: 'pinned' | (string & {}) | null;
								id?: string | null | null;
						  } & { [key: string]: unknown })
						| null;
					connections?: Array<
						| ({
								type?: 'notion' | (string & {}) | null;
								name?: string | null;
								account?: null | null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'page' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'database_property' | (string & {}) | null;
													data_source_id?: string | null;
													property_id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'agent' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'workspace' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'owner_private_pages' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'web_search' | (string & {}) | null;
													allowed_domains?: Array<string> | null | null;
											  } & { [key: string]: unknown })
											| ({
													type?:
														| 'notion_help_docs_search'
														| (string & {})
														| null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'slack' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'slack_workspace' | (string & {}) | null;
											team_id?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'slack_channel' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?:
														| 'slack_all_public_channels'
														| (string & {})
														| null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'slack_all_channels' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'discord' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'discord_server' | (string & {}) | null;
											id?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'discord_channel' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'discord_all_channels' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'mcp_server' | (string & {}) | null;
											server_host?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								enabled_tools?:
									| Array<
											{
												name?: string | null;
												title?: string | null | null;
											} & { [key: string]: unknown }
									  >
									| ('hidden' | (string & {}))
									| null
									| null;
								run_tools_automatically?:
									| ({
											read?: boolean | null;
											write?: boolean | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'custom_mcp_server' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'mcp_server' | (string & {}) | null;
											server_host?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								enabled_tools?:
									| Array<
											{
												name?: string | null;
												title?: string | null | null;
											} & { [key: string]: unknown }
									  >
									| ('hidden' | (string & {}))
									| null
									| null;
								run_tools_automatically?:
									| ({
											read?: boolean | null;
											write?: boolean | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| ({
								type?:
									| 'asana'
									| 'box'
									| 'calendar'
									| 'computer'
									| 'confluence'
									| 'cursor'
									| 'feedback'
									| 'files'
									| 'fs'
									| 'github'
									| 'gmail'
									| 'google_calendar'
									| 'google_drive'
									| 'google_drive_oauth'
									| 'gtm'
									| 'helpdocs'
									| 'images'
									| 'jira'
									| 'linear'
									| 'mail'
									| 'marketplace'
									| 'memory'
									| 'microsoft_teams'
									| 'microsoft_teams_oauth'
									| 'outlook'
									| 'salesforce'
									| 'search'
									| 'security'
									| 'sharepoint'
									| 'sharepoint_oauth'
									| 'shopify'
									| 'skills'
									| 'system'
									| 'test'
									| 'web'
									| 'webhooks'
									| 'worker'
									| 'workers'
									| (string & {})
									| null;
								name?: string | null;
								account?: string | null | null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: string | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
					> | null;
					status?: 'active' | 'disabled' | 'deleted' | (string & {}) | null;
					pause_reason?:
						| (
								| 'run_limit'
								| 'credit_limit'
								| 'runaway_credit_usage'
								| 'workspace_credit_limit'
								| 'owner_allowance_limit'
								| 'failure_limit'
								| 'mark_session_failed_autopause'
								| 'disabled_from_workspace_settings'
								| 'disabled_from_workspace_settings_but_resumable'
								| 'disabled_from_api'
								| 'disabled_from_agent_settings'
								| 'disabled_due_to_no_members_with_access'
								| 'disabled_due_to_lack_of_editors'
								| 'disabled_by_notion'
								| 'internal_error'
								| 'needs_user_review'
								| 'tool_unavailable'
								| (string & {})
						  )
						| null
						| null;
					created_by?:
						| ({
								type?: 'user' | 'bot' | (string & {}) | null;
								id?: Out_idResponse | null;
						  } & { [key: string]: unknown })
						| null
						| null;
					agent_version?:
						| ({
								id?: Out_idResponse | null;
								number?: number | null;
								published_at?: string | null;
						  } & { [key: string]: unknown })
						| null
						| null;
					created_time?: string | null;
					last_edited_time?: string | null;
					last_run_at?: string | ('hidden' | (string & {})) | null | null;
					credit_limit?: number | ('hidden' | (string & {})) | null | null;
					triggers?: Array<
						{
							type?: string | null;
							enabled?: boolean | null;
							schedule?:
								| ({
										frequency?: string | null;
										interval?: number | null;
										weekdays?: Array<string> | null;
										monthdays?: Array<number> | null;
										week_numbers?: Array<number> | null;
										hour?: number | null;
										minute?: number | null;
										timezone?: string | null;
										start_date?: string | null;
										end?:
											| ({
													type?: 'date' | (string & {}) | null;
													end_at?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'count' | (string & {}) | null;
													occurrences?: number | null;
											  } & { [key: string]: unknown })
											| null;
								  } & { [key: string]: unknown })
								| null;
							config?: { [key: string]: unknown } | null;
						} & { [key: string]: unknown }
					> | null;
					instructions?: string | null | null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'agent' | (string & {}) | null;
					id?: 'notion_ai' | (string & {}) | null;
					agent_type?: 'notion_ai' | (string & {}) | null;
					name?: string | null;
					description?: null | null;
					instructions_page_id?: null | null;
					icon?:
						| Out_pageIconResponse
						| ({
								type?: 'custom_agent_avatar' | (string & {}) | null;
								custom_agent_avatar?:
									| ({
											static_url?: string | null;
											animated_url?: string | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| null;
					model?:
						| ({
								mode?: 'auto' | (string & {}) | null;
						  } & { [key: string]: unknown })
						| ({
								mode?: 'pinned' | (string & {}) | null;
								id?: string | null | null;
						  } & { [key: string]: unknown })
						| null;
					connections?: Array<
						| ({
								type?: 'notion' | (string & {}) | null;
								name?: string | null;
								account?: null | null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'page' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'database_property' | (string & {}) | null;
													data_source_id?: string | null;
													property_id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'agent' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'workspace' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'owner_private_pages' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'web_search' | (string & {}) | null;
													allowed_domains?: Array<string> | null | null;
											  } & { [key: string]: unknown })
											| ({
													type?:
														| 'notion_help_docs_search'
														| (string & {})
														| null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'slack' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'slack_workspace' | (string & {}) | null;
											team_id?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'slack_channel' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?:
														| 'slack_all_public_channels'
														| (string & {})
														| null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'slack_all_channels' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'discord' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'discord_server' | (string & {}) | null;
											id?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: 'discord_channel' | (string & {}) | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'discord_all_channels' | (string & {}) | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'mcp_server' | (string & {}) | null;
											server_host?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								enabled_tools?:
									| Array<
											{
												name?: string | null;
												title?: string | null | null;
											} & { [key: string]: unknown }
									  >
									| ('hidden' | (string & {}))
									| null
									| null;
								run_tools_automatically?:
									| ({
											read?: boolean | null;
											write?: boolean | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'custom_mcp_server' | (string & {}) | null;
								name?: string | null;
								account?:
									| ({
											type?: 'mcp_server' | (string & {}) | null;
											server_host?: string | null;
									  } & { [key: string]: unknown })
									| ('hidden' | (string & {}))
									| null
									| null;
								enabled_tools?:
									| Array<
											{
												name?: string | null;
												title?: string | null | null;
											} & { [key: string]: unknown }
									  >
									| ('hidden' | (string & {}))
									| null
									| null;
								run_tools_automatically?:
									| ({
											read?: boolean | null;
											write?: boolean | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| ({
								type?:
									| 'asana'
									| 'box'
									| 'calendar'
									| 'computer'
									| 'confluence'
									| 'cursor'
									| 'feedback'
									| 'files'
									| 'fs'
									| 'github'
									| 'gmail'
									| 'google_calendar'
									| 'google_drive'
									| 'google_drive_oauth'
									| 'gtm'
									| 'helpdocs'
									| 'images'
									| 'jira'
									| 'linear'
									| 'mail'
									| 'marketplace'
									| 'memory'
									| 'microsoft_teams'
									| 'microsoft_teams_oauth'
									| 'outlook'
									| 'salesforce'
									| 'search'
									| 'security'
									| 'sharepoint'
									| 'sharepoint_oauth'
									| 'shopify'
									| 'skills'
									| 'system'
									| 'test'
									| 'web'
									| 'webhooks'
									| 'worker'
									| 'workers'
									| (string & {})
									| null;
								name?: string | null;
								account?: string | null | null;
								permissions?: Array<
									{
										target?:
											| ({
													type?: string | null;
													id?: string | null;
											  } & { [key: string]: unknown })
											| null;
										scopes?: Array<string> | null;
									} & { [key: string]: unknown }
								> | null;
						  } & { [key: string]: unknown })
					> | null;
					status?: 'active' | (string & {}) | null;
					pause_reason?: null | null;
					created_by?: null | null;
					agent_version?: null | null;
					created_time?: null | null;
					last_edited_time?: null | null;
					last_run_at?: null | null;
					credit_limit?: null | null;
					triggers?: Array<
						{
							type?: string | null;
							enabled?: boolean | null;
							schedule?:
								| ({
										frequency?: string | null;
										interval?: number | null;
										weekdays?: Array<string> | null;
										monthdays?: Array<number> | null;
										week_numbers?: Array<number> | null;
										hour?: number | null;
										minute?: number | null;
										timezone?: string | null;
										start_date?: string | null;
										end?:
											| ({
													type?: 'date' | (string & {}) | null;
													end_at?: string | null;
											  } & { [key: string]: unknown })
											| ({
													type?: 'count' | (string & {}) | null;
													occurrences?: number | null;
											  } & { [key: string]: unknown })
											| null;
								  } & { [key: string]: unknown })
								| null;
							config?: { [key: string]: unknown } | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
		> | null;
		has_more?: boolean | null;
		next_cursor?: string | null | null;
	} & { [key: string]: unknown };
	'agents.update': {
		object?: 'agent' | (string & {}) | null;
		id?: Out_idResponse | ('notion_ai' | (string & {})) | null;
		agent_type?:
			| 'notion_ai'
			| 'custom_agent'
			| 'autofill_custom_agent'
			| 'external'
			| (string & {})
			| null;
		name?: string | null;
		description?: string | null | null;
		instructions_page_id?: Out_idResponse | null | null;
		icon?:
			| Out_pageIconResponse
			| ({
					type?: 'custom_agent_avatar' | (string & {}) | null;
					custom_agent_avatar?:
						| ({
								static_url?: string | null;
								animated_url?: string | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| null
			| null;
		model?:
			| ({
					mode?: 'auto' | (string & {}) | null;
			  } & { [key: string]: unknown })
			| ({
					mode?: 'pinned' | (string & {}) | null;
					id?: string | null | null;
			  } & { [key: string]: unknown })
			| null;
		connections?: Array<
			| ({
					type?: 'notion' | (string & {}) | null;
					name?: string | null;
					account?: null | null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'page' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'database_property' | (string & {}) | null;
										data_source_id?: string | null;
										property_id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'agent' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'workspace' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'owner_private_pages' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'web_search' | (string & {}) | null;
										allowed_domains?: Array<string> | null | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'notion_help_docs_search' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'slack' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'slack_workspace' | (string & {}) | null;
								team_id?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'slack_channel' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'slack_all_public_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'slack_all_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'discord' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'discord_server' | (string & {}) | null;
								id?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: 'discord_channel' | (string & {}) | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'discord_all_channels' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'mcp_server' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								server_host?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					enabled_tools?:
						| Array<
								{
									name?: string | null;
									title?: string | null | null;
								} & { [key: string]: unknown }
						  >
						| ('hidden' | (string & {}))
						| null
						| null;
					run_tools_automatically?:
						| ({
								read?: boolean | null;
								write?: boolean | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'custom_mcp_server' | (string & {}) | null;
					name?: string | null;
					account?:
						| ({
								type?: 'mcp_server' | (string & {}) | null;
								server_host?: string | null;
						  } & { [key: string]: unknown })
						| ('hidden' | (string & {}))
						| null
						| null;
					enabled_tools?:
						| Array<
								{
									name?: string | null;
									title?: string | null | null;
								} & { [key: string]: unknown }
						  >
						| ('hidden' | (string & {}))
						| null
						| null;
					run_tools_automatically?:
						| ({
								read?: boolean | null;
								write?: boolean | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
			| ({
					type?:
						| 'asana'
						| 'box'
						| 'calendar'
						| 'computer'
						| 'confluence'
						| 'cursor'
						| 'feedback'
						| 'files'
						| 'fs'
						| 'github'
						| 'gmail'
						| 'google_calendar'
						| 'google_drive'
						| 'google_drive_oauth'
						| 'gtm'
						| 'helpdocs'
						| 'images'
						| 'jira'
						| 'linear'
						| 'mail'
						| 'marketplace'
						| 'memory'
						| 'microsoft_teams'
						| 'microsoft_teams_oauth'
						| 'outlook'
						| 'salesforce'
						| 'search'
						| 'security'
						| 'sharepoint'
						| 'sharepoint_oauth'
						| 'shopify'
						| 'skills'
						| 'system'
						| 'test'
						| 'web'
						| 'webhooks'
						| 'worker'
						| 'workers'
						| (string & {})
						| null;
					name?: string | null;
					account?: string | null | null;
					permissions?: Array<
						{
							target?:
								| ({
										type?: string | null;
										id?: string | null;
								  } & { [key: string]: unknown })
								| null;
							scopes?: Array<string> | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
		> | null;
		status?: 'active' | 'disabled' | 'deleted' | (string & {}) | null;
		pause_reason?:
			| (
					| 'run_limit'
					| 'credit_limit'
					| 'runaway_credit_usage'
					| 'workspace_credit_limit'
					| 'owner_allowance_limit'
					| 'failure_limit'
					| 'mark_session_failed_autopause'
					| 'disabled_from_workspace_settings'
					| 'disabled_from_workspace_settings_but_resumable'
					| 'disabled_from_api'
					| 'disabled_from_agent_settings'
					| 'disabled_due_to_no_members_with_access'
					| 'disabled_due_to_lack_of_editors'
					| 'disabled_by_notion'
					| 'internal_error'
					| 'needs_user_review'
					| 'tool_unavailable'
					| (string & {})
			  )
			| null
			| null;
		created_by?:
			| ({
					object?: 'user' | (string & {}) | null;
					type?: 'user' | (string & {}) | null;
					id?: Out_idResponse | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		version?:
			| ({
					id?: Out_idResponse | null;
					number?: number | null;
					published_at?: string | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		agent_version?:
			| ({
					id?: Out_idResponse | null;
					number?: number | null;
					published_at?: string | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		has_unpublished_changes?: boolean | ('hidden' | (string & {})) | null;
		last_run_time?: string | ('hidden' | (string & {})) | null | null;
		last_run_at?: string | ('hidden' | (string & {})) | null | null;
		credit_limit?: number | ('hidden' | (string & {})) | null | null;
		triggers?: Array<
			{
				type?: string | null;
				enabled?: boolean | null;
				schedule?:
					| ({
							frequency?: string | null;
							interval?: number | null;
							weekdays?: Array<string> | null;
							monthdays?: Array<number> | null;
							week_numbers?: Array<number> | null;
							hour?: number | null;
							minute?: number | null;
							timezone?: string | null;
							start_date?: string | null;
							end?:
								| ({
										type?: 'date' | (string & {}) | null;
										end_at?: string | null;
								  } & { [key: string]: unknown })
								| ({
										type?: 'count' | (string & {}) | null;
										occurrences?: number | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				config?: { [key: string]: unknown } | null;
			} & { [key: string]: unknown }
		> | null;
		is_favorited?: boolean | null | null;
		created_time?: string | null;
		last_edited_time?: string | null;
		instructions?: string | null | null;
	} & { [key: string]: unknown };
	'agents.updateCreditLimit': {
		agent_id?: Out_idResponse | null;
		credit_limit?: number | null | null;
		last_edited_time?: string | null;
	} & { [key: string]: unknown };
	'asyncTasks.get':
		| ({
				object?: 'async_task' | (string & {}) | null;
				id?: string | null;
				status_url?: string | null;
				created_time?: string | null;
				operation?:
					| ({
							surface?: 'rest' | 'mcp' | (string & {}) | null;
							name?: string | null;
					  } & { [key: string]: unknown })
					| null;
				status?: 'queued' | 'running' | 'retrying' | (string & {}) | null;
				poll_after_seconds?: number | null;
		  } & { [key: string]: unknown })
		| ({
				object?: 'async_task' | (string & {}) | null;
				id?: string | null;
				status_url?: string | null;
				created_time?: string | null;
				operation?:
					| ({
							surface?: 'rest' | 'mcp' | (string & {}) | null;
							name?: string | null;
					  } & { [key: string]: unknown })
					| null;
				status?: 'succeeded' | (string & {}) | null;
				result?: {
					[key: string]: Out_publicApiAsyncTaskStatusResultJsonValue;
				} | null;
		  } & { [key: string]: unknown })
		| ({
				object?: 'async_task' | (string & {}) | null;
				id?: string | null;
				status_url?: string | null;
				created_time?: string | null;
				operation?:
					| ({
							surface?: 'rest' | 'mcp' | (string & {}) | null;
							name?: string | null;
					  } & { [key: string]: unknown })
					| null;
				status?: 'failed' | (string & {}) | null;
				error?:
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'invalid_json' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'invalid_request_url' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'invalid_request' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'missing_version' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'invalid_beta' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'validation_error' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 401 | null;
							code?: 'unauthorized' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 403 | null;
							code?: 'restricted_resource' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 404 | null;
							code?: 'object_not_found' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 404 | null;
							code?: 'directory_not_found' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 429 | null;
							code?: 'rate_limited' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 529 | null;
							code?: 'service_overload' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 500 | null;
							code?: 'internal_server_error' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 503 | null;
							code?: 'service_unavailable' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 504 | null;
							code?: 'gateway_timeout' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 409 | null;
							code?: 'conflict_error' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 409 | null;
							code?: 'idempotency_key_reused' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 406 | null;
							code?: 'row_limit_exceeded' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 403 | null;
							code?: 'status_change_not_allowed' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 409 | null;
							code?: 'agent_deleted' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 400 | null;
							code?: 'invalid_credit_limit' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 403 | null;
							code?: 'workspace_credits_exhausted' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| ({
							object?: 'error' | (string & {}) | null;
							status?: 403 | null;
							code?: 'agent_credit_limit_reached' | (string & {}) | null;
							message?: string | null;
							additional_data?: {
								[key: string]: string | Array<string>;
							} | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown });
	'blocks.delete': Out_partialBlockObjectResponse | Out_blockObjectResponse;
	'blocks.get': Out_partialBlockObjectResponse | Out_blockObjectResponse;
	'blocks.update': Out_partialBlockObjectResponse | Out_blockObjectResponse;
	'customEmojis.list': {
		object?: 'list' | (string & {}) | null;
		type?: 'custom_emoji' | (string & {}) | null;
		results?: Array<Out_customEmojiResponse> | null;
		has_more?: boolean | null;
		next_cursor?: Out_idResponse | null | null;
	} & { [key: string]: unknown };
	'databases.create':
		| Out_partialDatabaseObjectResponse
		| Out_databaseObjectResponse;
	'databases.update':
		| Out_partialDatabaseObjectResponse
		| Out_databaseObjectResponse;
	'fileUploads.complete': Out_fileUploadObjectResponse;
	'fileUploads.create': Out_fileUploadObjectResponse;
	'fileUploads.get': Out_fileUploadObjectResponse;
	'fileUploads.list': {
		object?: 'list' | (string & {}) | null;
		next_cursor?: Out_idResponse | null | null;
		has_more?: boolean | null;
		results?: Array<Out_fileUploadObjectResponse> | null;
		type?: 'file_upload' | (string & {}) | null;
		file_upload?: Out_emptyObject | null;
		request_status?: Out_requestStatusResponse | null;
	} & { [key: string]: unknown };
	'fileUploads.send': Out_fileUploadObjectResponse;
	'meetingNotes.create':
		| ({
				object?: 'block' | (string & {}) | null;
				id?: Out_idResponse | null;
		  } & { [key: string]: unknown })
		| ({
				object?: 'block' | (string & {}) | null;
				id?: Out_idResponse | null;
				type?: 'meeting_notes' | (string & {}) | null;
				meeting_notes?:
					| ({
							is_full_page?: boolean | null;
							title?: Array<Out_richTextItemResponse> | null;
							status?:
								| 'transcription_not_started'
								| 'transcription_paused'
								| 'transcription_in_progress'
								| 'transcription_failed'
								| 'summary_in_progress'
								| 'notes_ready'
								| (string & {})
								| null;
							children?:
								| ({
										summary_block_id?: Out_idResponse | null;
										notes_block_id?: Out_idResponse | null;
										transcript_block_id?: Out_idResponse | null;
								  } & { [key: string]: unknown })
								| null;
							calendar_event?:
								| ({
										start_time?: string | null;
										end_time?: string | null;
										event_id?: string | null;
										attendees?: Array<Out_idResponse> | null;
								  } & { [key: string]: unknown })
								| null;
							recording?:
								| ({
										start_time?: string | null;
										end_time?: string | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				created_time?: string | null;
				last_edited_time?: string | null;
				created_by?: Out_partialUserObjectResponse | null;
				last_edited_by?: Out_partialUserObjectResponse | null;
				has_children?: boolean | null;
				in_trash?: boolean | null;
		  } & { [key: string]: unknown });
	'meetingNotes.createPage': {
		object?: 'meeting_note_page_result' | (string & {}) | null;
		meeting_note?:
			| ({
					object?: 'block' | (string & {}) | null;
					id?: Out_idResponse | null;
					type?: 'meeting_notes' | (string & {}) | null;
					meeting_notes?:
						| ({
								is_full_page?: boolean | null;
								title?: Array<Out_richTextItemResponse> | null;
								status?:
									| 'transcription_not_started'
									| 'transcription_paused'
									| 'transcription_in_progress'
									| 'transcription_failed'
									| 'summary_in_progress'
									| 'notes_ready'
									| (string & {})
									| null;
								children?:
									| ({
											summary_block_id?: Out_idResponse | null;
											notes_block_id?: Out_idResponse | null;
											transcript_block_id?: Out_idResponse | null;
									  } & { [key: string]: unknown })
									| null;
								calendar_event?:
									| ({
											start_time?: string | null;
											end_time?: string | null;
											event_id?: string | null;
											attendees?: Array<Out_idResponse> | null;
									  } & { [key: string]: unknown })
									| null;
								recording?:
									| ({
											start_time?: string | null;
											end_time?: string | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| null;
					created_time?: string | null;
					last_edited_time?: string | null;
					created_by?: Out_partialUserObjectResponse | null;
					last_edited_by?: Out_partialUserObjectResponse | null;
					has_children?: boolean | null;
					in_trash?: boolean | null;
			  } & { [key: string]: unknown })
			| null;
		created?: boolean | null;
	} & { [key: string]: unknown };
	'meetingNotes.query': {
		results?: Array<
			{
				object?: 'block' | (string & {}) | null;
				id?: Out_idResponse | null;
				type?: 'meeting_notes' | (string & {}) | null;
				meeting_notes?:
					| ({
							is_full_page?: boolean | null;
							title?: Array<Out_richTextItemResponse> | null;
							status?:
								| 'transcription_not_started'
								| 'transcription_paused'
								| 'transcription_in_progress'
								| 'transcription_failed'
								| 'summary_in_progress'
								| 'notes_ready'
								| (string & {})
								| null;
							children?:
								| ({
										summary_block_id?: Out_idResponse | null;
										notes_block_id?: Out_idResponse | null;
										transcript_block_id?: Out_idResponse | null;
								  } & { [key: string]: unknown })
								| null;
							calendar_event?:
								| ({
										start_time?: string | null;
										end_time?: string | null;
										event_id?: string | null;
										attendees?: Array<Out_idResponse> | null;
								  } & { [key: string]: unknown })
								| null;
							recording?:
								| ({
										start_time?: string | null;
										end_time?: string | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				created_time?: string | null;
				last_edited_time?: string | null;
				created_by?: Out_partialUserObjectResponse | null;
				last_edited_by?: Out_partialUserObjectResponse | null;
				has_children?: boolean | null;
				in_trash?: boolean | null;
			} & { [key: string]: unknown }
		> | null;
		has_more?: boolean | null;
	} & { [key: string]: unknown };
	'meetingNotes.updatePage': {
		object?: 'meeting_note_page_result' | (string & {}) | null;
		meeting_note?:
			| ({
					object?: 'block' | (string & {}) | null;
					id?: Out_idResponse | null;
					type?: 'meeting_notes' | (string & {}) | null;
					meeting_notes?:
						| ({
								is_full_page?: boolean | null;
								title?: Array<Out_richTextItemResponse> | null;
								status?:
									| 'transcription_not_started'
									| 'transcription_paused'
									| 'transcription_in_progress'
									| 'transcription_failed'
									| 'summary_in_progress'
									| 'notes_ready'
									| (string & {})
									| null;
								children?:
									| ({
											summary_block_id?: Out_idResponse | null;
											notes_block_id?: Out_idResponse | null;
											transcript_block_id?: Out_idResponse | null;
									  } & { [key: string]: unknown })
									| null;
								calendar_event?:
									| ({
											start_time?: string | null;
											end_time?: string | null;
											event_id?: string | null;
											attendees?: Array<Out_idResponse> | null;
									  } & { [key: string]: unknown })
									| null;
								recording?:
									| ({
											start_time?: string | null;
											end_time?: string | null;
									  } & { [key: string]: unknown })
									| null;
						  } & { [key: string]: unknown })
						| null;
					created_time?: string | null;
					last_edited_time?: string | null;
					created_by?: Out_partialUserObjectResponse | null;
					last_edited_by?: Out_partialUserObjectResponse | null;
					has_children?: boolean | null;
					in_trash?: boolean | null;
			  } & { [key: string]: unknown })
			| null;
		other_meeting_note_ids?: Array<Out_idResponse> | null;
	} & { [key: string]: unknown };
	'pages.get': Out_partialPageObjectResponse | Out_pageObjectResponse;
	'pages.getMarkdown': Out_pageMarkdownResponse;
	'pages.getProperty':
		| Out_propertyItemObjectResponse
		| Out_propertyItemListResponse;
	'pages.move': Out_partialPageObjectResponse | Out_pageObjectResponse;
	'pages.update': Out_pageObjectResponse | Out_partialPageObjectResponse;
	'pages.updateMarkdown':
		| Out_pageMarkdownResponse
		| ({
				object?: 'async_task' | (string & {}) | null;
				id?: string | null;
				status?: 'queued' | 'running' | 'retrying' | (string & {}) | null;
				status_url?: string | null;
				created_time?: string | null;
				poll_after_seconds?: number | null;
				operation?:
					| ({
							surface?: 'rest' | (string & {}) | null;
							name?: 'PATCH /v1/pages/:page_id/markdown' | (string & {}) | null;
					  } & { [key: string]: unknown })
					| ({
							surface?: 'mcp' | (string & {}) | null;
							name?: 'create_pages' | (string & {}) | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown });
	'sessions.cancel': {
		object?: 'session' | (string & {}) | null;
		id?: string | null;
		agent_id?: string | null;
		title?: string | null;
		status?:
			| 'queued'
			| 'in_progress'
			| 'requires_action'
			| 'completed'
			| 'failed'
			| 'canceled'
			| 'terminated'
			| (string & {})
			| null;
		created_at?: string | null;
		updated_at?: string | null;
		required_actions?: Array<
			{
				action_id?: string | null;
				title?: string | null;
				options?: Array<
					{
						id?: 'approve' | 'reject' | (string & {}) | null;
						label?: string | null;
					} & { [key: string]: unknown }
				> | null;
			} & { [key: string]: unknown }
		> | null;
		error?:
			| ({
					code?: string | null;
					message?: string | null;
					retryable?: boolean | null;
			  } & { [key: string]: unknown })
			| null;
	} & { [key: string]: unknown };
	'sessions.get': {
		object?: 'session' | (string & {}) | null;
		id?: string | null;
		agent_id?: string | null;
		title?: string | null;
		status?:
			| 'queued'
			| 'in_progress'
			| 'requires_action'
			| 'completed'
			| 'failed'
			| 'canceled'
			| 'terminated'
			| (string & {})
			| null;
		created_at?: string | null;
		updated_at?: string | null;
		created_by?:
			| ({
					id?: string | null;
					type?: 'user' | 'bot' | (string & {}) | null;
			  } & { [key: string]: unknown })
			| null;
		agent_version?:
			| ({
					id?: string | null;
					number?: number | null;
					published_at?: string | null;
			  } & { [key: string]: unknown })
			| null
			| null;
		models?:
			| ({
					type?: 'auto' | (string & {}) | null;
			  } & { [key: string]: unknown })
			| ({
					type?: 'pinned' | (string & {}) | null;
					ids?: Array<string | null> | null;
			  } & { [key: string]: unknown })
			| null;
		required_actions?: Array<
			{
				action_id?: string | null;
				title?: string | null;
				options?: Array<
					{
						id?: 'approve' | 'reject' | (string & {}) | null;
						label?: string | null;
					} & { [key: string]: unknown }
				> | null;
			} & { [key: string]: unknown }
		> | null;
		error?:
			| ({
					code?: string | null;
					message?: string | null;
					retryable?: boolean | null;
			  } & { [key: string]: unknown })
			| null;
		trigger_type?: string | null;
		type_labels?: Array<string> | null | null;
		chat_user_emails?: Array<string> | null | null;
		tool_types?: Array<string> | null | null;
		tool_call_count?: number | null | null;
		credits_used?: number | null | null;
		runs_completed?: number | null | null;
		message_count?: number | null | null;
	} & { [key: string]: unknown };
	'sessions.query': {
		object?: 'list' | (string & {}) | null;
		type?: 'session' | (string & {}) | null;
		session?: { [key: string]: unknown } | null;
		results?: Array<
			{
				object?: 'session' | (string & {}) | null;
				id?: string | null;
				agent_id?: string | null;
				title?: string | null;
				status?:
					| 'queued'
					| 'in_progress'
					| 'requires_action'
					| 'completed'
					| 'failed'
					| 'canceled'
					| 'terminated'
					| (string & {})
					| null;
				created_by?:
					| ({
							id?: string | null;
							type?: 'user' | 'bot' | (string & {}) | null;
					  } & { [key: string]: unknown })
					| null;
				agent_version?:
					| ({
							id?: string | null;
							number?: number | null;
							published_at?: string | null;
					  } & { [key: string]: unknown })
					| null
					| null;
				models?:
					| ({
							type?: 'auto' | (string & {}) | null;
					  } & { [key: string]: unknown })
					| ({
							type?: 'pinned' | (string & {}) | null;
							ids?: Array<string | null> | null;
					  } & { [key: string]: unknown })
					| null;
				created_at?: string | null;
				updated_at?: string | null;
				required_actions?: Array<
					{
						action_id?: string | null;
						title?: string | null;
						options?: Array<
							{
								id?: 'approve' | 'reject' | (string & {}) | null;
								label?: string | null;
							} & { [key: string]: unknown }
						> | null;
					} & { [key: string]: unknown }
				> | null;
				error?:
					| ({
							code?: string | null;
							message?: string | null;
							retryable?: boolean | null;
					  } & { [key: string]: unknown })
					| null;
				trigger_type?: string | null;
				type_labels?: Array<string> | null | null;
				chat_user_emails?: Array<string> | null | null;
				tool_types?: Array<string> | null | null;
				tool_call_count?: number | null | null;
				credits_used?: number | null | null;
				runs_completed?: number | null | null;
				message_count?: number | null | null;
			} & { [key: string]: unknown }
		> | null;
		has_more?: boolean | null;
		next_cursor?: string | null | null;
	} & { [key: string]: unknown };
	'sessions.queryEvents': {
		object?: 'list' | (string & {}) | null;
		type?: 'session_event' | (string & {}) | null;
		session_event?: { [key: string]: unknown } | null;
		results?: Array<
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'user.message' | (string & {}) | null;
					content?: Array<
						| ({
								type?: 'text' | (string & {}) | null;
								text?: string | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'file' | (string & {}) | null;
								name?: string | null;
								content_type?: string | null;
								url?: string | null;
								expiry_time?: string | null;
						  } & { [key: string]: unknown })
					> | null;
					created_by?:
						| ({
								id?: string | null;
								type?: 'user' | 'bot' | (string & {}) | null;
						  } & { [key: string]: unknown })
						| null
						| null;
					metadata?: { [key: string]: string } | null | null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'agent.message' | (string & {}) | null;
					content?: Array<
						| ({
								type?: 'text' | (string & {}) | null;
								text?: string | null;
						  } & { [key: string]: unknown })
						| ({
								type?: 'file' | (string & {}) | null;
								name?: string | null;
								content_type?: string | null;
								url?: string | null;
								expiry_time?: string | null;
						  } & { [key: string]: unknown })
					> | null;
					created_by?:
						| ({
								id?: string | null;
								type?: 'user' | 'bot' | (string & {}) | null;
						  } & { [key: string]: unknown })
						| null
						| null;
					metadata?:
						| ({
								model?: string | null;
						  } & { [key: string]: unknown })
						| null
						| null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'agent.thinking' | (string & {}) | null;
					content?: Array<
						{
							type?: 'text' | (string & {}) | null;
							text?: string | null;
						} & { [key: string]: unknown }
					> | null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'agent.tool_use' | (string & {}) | null;
					tool_name?: string | null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'agent.tool_result' | (string & {}) | null;
					tool_use_id?: string | null;
					tool_name?: string | null;
					is_error?: boolean | null;
			  } & { [key: string]: unknown })
			| ({
					object?: 'session_event' | (string & {}) | null;
					id?: string | null;
					session_id?: string | null;
					sequence?: number | null;
					created_at?: string | null;
					type?: 'session.status' | (string & {}) | null;
					status?:
						| 'requires_action'
						| 'completed'
						| 'failed'
						| 'canceled'
						| 'terminated'
						| (string & {})
						| null;
					required_actions?: Array<
						{
							action_id?: string | null;
							title?: string | null;
							options?: Array<
								{
									id?: 'approve' | 'reject' | (string & {}) | null;
									label?: string | null;
								} & { [key: string]: unknown }
							> | null;
						} & { [key: string]: unknown }
					> | null;
					error?:
						| ({
								code?: string | null;
								message?: string | null;
								retryable?: boolean | null;
						  } & { [key: string]: unknown })
						| null;
			  } & { [key: string]: unknown })
		> | null;
		has_more?: boolean | null;
		next_cursor?: string | null | null;
	} & { [key: string]: unknown };
	'sessions.send': {
		object?: 'session' | (string & {}) | null;
		id?: string | null;
		agent_id?: string | null;
		title?: string | null;
		status?:
			| 'queued'
			| 'in_progress'
			| 'requires_action'
			| 'completed'
			| 'failed'
			| 'canceled'
			| 'terminated'
			| (string & {})
			| null;
		created_at?: string | null;
		updated_at?: string | null;
		required_actions?: Array<
			{
				action_id?: string | null;
				title?: string | null;
				options?: Array<
					{
						id?: 'approve' | 'reject' | (string & {}) | null;
						label?: string | null;
					} & { [key: string]: unknown }
				> | null;
			} & { [key: string]: unknown }
		> | null;
		error?:
			| ({
					code?: string | null;
					message?: string | null;
					retryable?: boolean | null;
			  } & { [key: string]: unknown })
			| null;
	} & { [key: string]: unknown };
	'skills.get': {
		id?: string | null;
		version_id?: string | null;
		url?: string | null;
	} & { [key: string]: unknown };
	'skills.getPlugin': {
		id?: string | null;
		version_id?: string | null;
		url?: string | null;
	} & { [key: string]: unknown };
	'skills.listPlugins': {
		object?: 'list' | (string & {}) | null;
		results?: Array<
			{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				version_id?: string | null;
			} & { [key: string]: unknown }
		> | null;
		next_cursor?: string | null | null;
		has_more?: boolean | null;
		type?: 'plugin' | (string & {}) | null;
	} & { [key: string]: unknown };
	'skills.upload': {
		status?: 'completed' | (string & {}) | null;
		page_id?: string | null;
		version_id?: string | null;
	} & { [key: string]: unknown };
	'users.me': Out_userObjectResponse;
	'views.create':
		| Out_partialDataSourceViewObjectResponse
		| Out_dataSourceViewObjectResponse;
	'views.createQuery': Out_viewQueryResponse;
	'views.delete': Out_partialDataSourceViewObjectResponse;
	'views.deleteQuery': Out_deletedViewQueryResponse;
	'views.get':
		| Out_partialDataSourceViewObjectResponse
		| Out_dataSourceViewObjectResponse;
	'views.getQueryResults': {
		object?: 'list' | (string & {}) | null;
		next_cursor?: Out_idResponse | null | null;
		has_more?: boolean | null;
		results?: Array<Out_partialPageObjectResponse> | null;
		type?: 'page' | (string & {}) | null;
		page?: Out_emptyObject | null;
		request_status?: Out_requestStatusResponse | null;
	} & { [key: string]: unknown };
	'views.list': {
		object?: 'list' | (string & {}) | null;
		next_cursor?: Out_idResponse | null | null;
		has_more?: boolean | null;
		results?: Array<Out_dataSourceViewReferenceResponse> | null;
		type?: 'view' | (string & {}) | null;
		view?: Out_emptyObject | null;
		request_status?: Out_requestStatusResponse | null;
	} & { [key: string]: unknown };
	'views.update':
		| Out_partialDataSourceViewObjectResponse
		| Out_dataSourceViewObjectResponse;
};
export type NotionOperationId = keyof NotionOperationInputs;
