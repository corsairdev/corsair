// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define, id } from './define';

const operations = {
	'images.getMany': define(
		'GET',
		'/v3/images',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			ids: z.array(z.string()).optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'alternative_ids',
						'artist',
						'artist_title',
						'asset_family',
						'call_for_image',
						'caption',
						'city',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'country',
						'credit_line',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_sizes',
						'download_product',
						'downloads',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'is_ai_editable',
						'istock_collection',
						'istock_exclusive',
						'istock_licenses',
						'keywords',
						'largest_downloads',
						'license_model',
						'links',
						'max_dimensions',
						'object_name',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'series_id',
						'state_province',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
		},
		z.looseObject({
			images: z
				.array(
					z.looseObject({
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						artist_title: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						city: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						credit_line: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									height: z.unknown().nullish(),
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							})
							.nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						is_ai_editable: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						links: z
							.array(
								z.looseObject({
									rel: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						state_province: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			images_not_found: z.array(z.string()).nullable().nullish(),
		}),
		{ query: ['ids', 'fields'], headers: ['Accept-Language'] },
	),
	'images.get': define(
		'GET',
		'/v3/images/{id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'alternative_ids',
						'artist',
						'artist_title',
						'asset_family',
						'call_for_image',
						'caption',
						'city',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'country',
						'credit_line',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_sizes',
						'download_product',
						'downloads',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'is_ai_editable',
						'istock_collection',
						'istock_exclusive',
						'istock_licenses',
						'keywords',
						'largest_downloads',
						'license_model',
						'links',
						'max_dimensions',
						'object_name',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'series_id',
						'state_province',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
		},
		z.looseObject({
			images: z
				.array(
					z.looseObject({
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						artist_title: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						city: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						credit_line: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									height: z.unknown().nullish(),
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							})
							.nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						is_ai_editable: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						links: z
							.array(
								z.looseObject({
									rel: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						state_province: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			images_not_found: z.array(z.string()).nullable().nullish(),
		}),
		{ query: ['fields'], headers: ['Accept-Language'] },
	),
	'images.listSameSeries': define(
		'GET',
		'/v3/images/{id}/same-series',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'accessrestriction',
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ query: ['fields', 'page', 'page_size'], headers: ['Accept-Language'] },
	),
	'images.listSimilar': define(
		'GET',
		'/v3/images/{id}/similar',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'accessrestriction',
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({ id: z.number().nullish() })
							.nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						era: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ query: ['fields', 'page', 'page_size'], headers: ['Accept-Language'] },
	),
	'images.listDownloadHistory': define(
		'GET',
		'/v3/images/{id}/downloadhistory',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			company_downloads: z.boolean().optional(),
		},
		z.looseObject({
			id: z.string().nullable().nullish(),
			downloads: z
				.array(
					z.looseObject({
						agreement_name: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						date_downloaded: z.string().nullish(),
						download_notes: z.string().nullable().nullish(),
						download_source: z.string().nullable().nullish(),
						product_id: z.number().nullish(),
						product_type: z.string().nullable().nullish(),
						project_code: z.string().nullable().nullish(),
						thumb_uri: z.string().nullable().nullish(),
						user: z
							.looseObject({
								username: z.string().nullable().nullish(),
								first_name: z.string().nullable().nullish(),
								middle_name: z.string().nullable().nullish(),
								last_name: z.string().nullable().nullish(),
							})
							.nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ query: ['company_downloads'], headers: ['Accept-Language'], oauth: true },
	),
	'artists.listImages': define(
		'GET',
		'/v3/artists/images',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			artist_name: z.string().optional(),
			fields: z
				.array(
					z.enum([
						'id',
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'asset_type',
						'call_for_image',
						'caption',
						'collection_id',
						'collection_code',
						'collection_name',
						'comp',
						'comp_webp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'editorial_segments',
						'event_ids',
						'graphical_style',
						'high_res_comp_webp',
						'keywords',
						'license_model',
						'max_dimensions',
						'mid_res_comp_webp',
						'orientation',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
		}),
		{
			query: ['artist_name', 'fields', 'page', 'page_size'],
			headers: ['Accept-Language'],
		},
	),
	'images.searchCreative': define(
		'GET',
		'/v3/search/images/creative',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			age_of_people: z
				.array(
					z.enum([
						'newborn',
						'baby',
						'child',
						'teenager',
						'young_adult',
						'adult',
						'adults_only',
						'mature_adult',
						'senior_adult',
						'0-1_months',
						'2-5_months',
						'6-11_months',
						'12-17_months',
						'18-23_months',
						'2-3_years',
						'4-5_years',
						'6-7_years',
						'8-9_years',
						'10-11_years',
						'12-13_years',
						'14-15_years',
						'16-17_years',
						'18-19_years',
						'20-24_years',
						'20-29_years',
						'25-29_years',
						'30-34_years',
						'30-39_years',
						'35-39_years',
						'40-44_years',
						'40-49_years',
						'45-49_years',
						'50-54_years',
						'50-59_years',
						'55-59_years',
						'60-64_years',
						'60-69_years',
						'65-69_years',
						'70-79_years',
						'80-89_years',
						'90_plus_years',
						'100_over',
					]),
				)
				.optional(),
			artists: z.string().optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			color: z.string().optional(),
			compositions: z
				.array(
					z.enum([
						'abstract',
						'candid',
						'close_up',
						'copy_space',
						'cut_out',
						'full_frame',
						'full_length',
						'headshot',
						'looking_at_camera',
						'macro',
						'medium_shot',
						'part_of_a_series',
						'portrait',
						'sparse',
						'still_life',
						'three_quarter_length',
						'waist_up',
						'wide_shot',
					]),
				)
				.optional(),
			download_product: z.string().optional(),
			embed_content_only: z.boolean().optional(),
			enhanced_search: z.boolean().optional(),
			ethnicity: z
				.array(
					z.enum([
						'black',
						'white',
						'east_asian',
						'hispanic_latinx',
						'japanese',
						'middle_eastern',
						'multiracial_person',
						'multiethnic_group',
						'native_american_first_nations',
						'pacific_islander',
						'south_asian',
						'southeast_asian',
					]),
				)
				.optional(),
			exclude_editorial_use_only: z.boolean().optional(),
			exclude_keyword_ids: z.array(z.int()).optional(),
			exclude_nudity: z.boolean().optional(),
			facet_fields: z.array(z.enum(['artists', 'locations'])).optional(),
			facet_max_count: z.int().optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'graphical_style',
						'id',
						'istock_collection',
						'istock_exclusive',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			file_types: z.array(z.enum(['eps'])).optional(),
			graphical_styles: z
				.array(z.enum(['fine_art', 'illustration', 'photography', 'vector']))
				.optional(),
			graphical_styles_filter_type: z.enum(['include', 'exclude']).optional(),
			include_facets: z.boolean().optional(),
			include_related_searches: z.boolean().optional(),
			istock_exclusive: z.boolean().optional(),
			keyword_ids: z.array(z.int()).optional(),
			minimum_size: z
				.enum([
					'x_small',
					'small',
					'medium',
					'large',
					'x_large',
					'xx_large',
					'vector',
				])
				.optional(),
			moods: z
				.array(
					z.enum([
						'black_and_white',
						'bold',
						'cool',
						'dramatic',
						'natural',
						'vivid',
						'warm',
					]),
				)
				.optional(),
			number_of_people: z
				.array(z.enum(['none', 'one', 'two', 'group']))
				.optional(),
			orientations: z
				.array(
					z.enum([
						'horizontal',
						'vertical',
						'square',
						'panoramic_horizontal',
						'panoramic_vertical',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			safe_search: z.boolean().optional(),
			sort_order: z
				.enum(['best_match', 'most_popular', 'newest', 'random'])
				.optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{
			query: [
				'age_of_people',
				'artists',
				'collection_codes',
				'collections_filter_type',
				'color',
				'compositions',
				'download_product',
				'embed_content_only',
				'enhanced_search',
				'ethnicity',
				'exclude_editorial_use_only',
				'exclude_keyword_ids',
				'exclude_nudity',
				'facet_fields',
				'facet_max_count',
				'fields',
				'file_types',
				'graphical_styles',
				'graphical_styles_filter_type',
				'include_facets',
				'include_related_searches',
				'istock_exclusive',
				'keyword_ids',
				'minimum_size',
				'moods',
				'number_of_people',
				'orientations',
				'page',
				'page_size',
				'phrase',
				'safe_search',
				'sort_order',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'images.searchEditorial': define(
		'GET',
		'/v3/search/images/editorial',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			age_of_people: z
				.array(
					z.enum([
						'newborn',
						'baby',
						'child',
						'teenager',
						'young_adult',
						'adult',
						'adults_only',
						'mature_adult',
						'senior_adult',
						'0-1_months',
						'2-5_months',
						'6-11_months',
						'12-17_months',
						'18-23_months',
						'2-3_years',
						'4-5_years',
						'6-7_years',
						'8-9_years',
						'10-11_years',
						'12-13_years',
						'14-15_years',
						'16-17_years',
						'18-19_years',
						'20-24_years',
						'20-29_years',
						'25-29_years',
						'30-34_years',
						'30-39_years',
						'35-39_years',
						'40-44_years',
						'40-49_years',
						'45-49_years',
						'50-54_years',
						'50-59_years',
						'55-59_years',
						'60-64_years',
						'60-69_years',
						'65-69_years',
						'70-79_years',
						'80-89_years',
						'90_plus_years',
						'100_over',
					]),
				)
				.optional(),
			artists: z.string().optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			compositions: z
				.array(
					z.enum([
						'abstract',
						'candid',
						'close_up',
						'copy_space',
						'cut_out',
						'full_frame',
						'full_length',
						'headshot',
						'looking_at_camera',
						'macro',
						'medium_shot',
						'part_of_a_series',
						'portrait',
						'sparse',
						'still_life',
						'three_quarter_length',
						'waist_up',
						'wide_shot',
					]),
				)
				.optional(),
			date_from: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			date_to: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			download_product: z.string().optional(),
			editorial_segments: z
				.array(
					z.enum([
						'archival',
						'entertainment',
						'news',
						'publicity',
						'royalty',
						'sport',
					]),
				)
				.optional(),
			embed_content_only: z.boolean().optional(),
			enhanced_search: z.boolean().optional(),
			ethnicity: z
				.array(
					z.enum([
						'black',
						'white',
						'east_asian',
						'hispanic_latinx',
						'japanese',
						'middle_eastern',
						'multiracial_person',
						'multiethnic_group',
						'native_american_first_nations',
						'pacific_islander',
						'south_asian',
						'southeast_asian',
					]),
				)
				.optional(),
			event_ids: z.array(z.int()).optional(),
			exclude_keyword_ids: z.array(z.int()).optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			file_types: z.array(z.enum(['eps'])).optional(),
			graphical_styles: z
				.array(z.enum(['photography', 'illustration', 'vector']))
				.optional(),
			graphical_styles_filter_type: z.enum(['include', 'exclude']).optional(),
			include_related_searches: z.boolean().optional(),
			keyword_ids: z.array(z.int()).optional(),
			minimum_size: z
				.enum([
					'x_small',
					'small',
					'medium',
					'large',
					'x_large',
					'xx_large',
					'vector',
				])
				.optional(),
			number_of_people: z
				.array(z.enum(['none', 'one', 'two', 'group']))
				.optional(),
			orientations: z
				.array(
					z.enum([
						'horizontal',
						'vertical',
						'square',
						'panoramic_horizontal',
						'panoramic_vertical',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			sort_order: z
				.enum(['best_match', 'most_popular', 'newest', 'oldest', 'random'])
				.optional(),
			specific_people: z.array(z.string()).optional(),
			minimum_quality_rank: z.int().optional(),
			facet_fields: z
				.array(z.enum(['artists', 'events', 'locations', 'specific_people']))
				.optional(),
			include_facets: z.boolean().optional(),
			facet_max_count: z.int().optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({ id: z.number().nullish() })
							.nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						era: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{
			query: [
				'age_of_people',
				'artists',
				'collection_codes',
				'collections_filter_type',
				'compositions',
				'date_from',
				'date_to',
				'download_product',
				'editorial_segments',
				'embed_content_only',
				'enhanced_search',
				'ethnicity',
				'event_ids',
				'exclude_keyword_ids',
				'fields',
				'file_types',
				'graphical_styles',
				'graphical_styles_filter_type',
				'include_related_searches',
				'keyword_ids',
				'minimum_size',
				'number_of_people',
				'orientations',
				'page',
				'page_size',
				'phrase',
				'sort_order',
				'specific_people',
				'minimum_quality_rank',
				'facet_fields',
				'include_facets',
				'facet_max_count',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'images.searchByImage': define(
		'GET',
		'/v3/search/images/creative/by-image',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			asset_id: z.string().optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			exclude_editorial_use_only: z.boolean().optional(),
			facet_fields: z.array(z.enum(['artists', 'locations'])).optional(),
			facet_max_count: z.int().optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'graphical_style',
						'id',
						'istock_collection',
						'istock_exclusive',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			image_url: z.url({ protocol: /^https$/ }).optional(),
			include_facets: z.boolean().optional(),
			istock_exclusive: z.boolean().optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			product_types: z.array(z.string()).optional(),
		},
		z.looseObject({
			image_fingerprint: z.string().nullable().nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{
			query: [
				'asset_id',
				'collection_codes',
				'collections_filter_type',
				'exclude_editorial_use_only',
				'facet_fields',
				'facet_max_count',
				'fields',
				'image_url',
				'include_facets',
				'istock_exclusive',
				'page',
				'page_size',
				'phrase',
				'product_types',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'images.download': define(
		'POST',
		'/v3/downloads/images/{id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			auto_download: z.boolean().optional(),
			file_type: z.enum(['eps', 'jpg']).optional(),
			height: z.string().optional(),
			product_id: z.int().optional(),
			product_type: z
				.enum([
					'easyaccess',
					'editorialsubscription',
					'imagepack',
					'premiumaccess',
					'royaltyfreesubscription',
					'creditpack',
					'aigen',
				])
				.optional(),
			use_team_credits: z.boolean().optional(),
			body: z
				.strictObject({
					download_notes: z.string().nullable().optional(),
					project_code: z.string().nullable().optional(),
				})
				.optional(),
		},
		z.union([FileOutputSchema, z.strictObject({ downloadError: z.string() })]),
		{
			query: [
				'auto_download',
				'file_type',
				'height',
				'product_id',
				'product_type',
				'use_team_credits',
			],
			headers: ['Accept-Language'],
			oauth: true,
			download: true,
			bodyField: 'body',
		},
	),
	'videos.getMany': define(
		'GET',
		'/v3/videos',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			ids: z.array(z.string()).optional(),
			fields: z
				.array(
					z.enum([
						'id',
						'allowed_use',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'city',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'country',
						'date_created',
						'date_submitted',
						'display_set',
						'download_sizes',
						'download_product',
						'downloads',
						'editorial_segments',
						'era',
						'event_ids',
						'is_ai_editable',
						'istock_collection',
						'istock_exclusive',
						'istock_licenses',
						'key_frames',
						'keywords',
						'license_model',
						'mastered_to',
						'max_dimensions',
						'object_name',
						'orientation',
						'originally_shot_on',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'series_id',
						'shot_speed',
						'source',
						'state_province',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						city: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						download_product: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						era: z.string().nullable().nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						is_ai_editable: z.boolean().nullable().nullish(),
						key_frames: z
							.array(z.looseObject({ uri: z.unknown().nullish() }))
							.nullable()
							.nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						source: z.string().nullable().nullish(),
						state_province: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						istock_sub_collection: z.string().nullable().nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						object_name: z.string().nullable().nullish(),
						orientation: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			videos_not_found: z.array(z.string()).nullable().nullish(),
		}),
		{ query: ['ids', 'fields'], headers: ['Accept-Language'] },
	),
	'videos.get': define(
		'GET',
		'/v3/videos/{id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'id',
						'allowed_use',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'city',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'country',
						'date_created',
						'date_submitted',
						'display_set',
						'download_sizes',
						'download_product',
						'downloads',
						'editorial_segments',
						'era',
						'event_ids',
						'is_ai_editable',
						'istock_collection',
						'istock_exclusive',
						'istock_licenses',
						'key_frames',
						'keywords',
						'license_model',
						'mastered_to',
						'max_dimensions',
						'object_name',
						'orientation',
						'originally_shot_on',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'series_id',
						'shot_speed',
						'source',
						'state_province',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
		},
		z.looseObject({
			id: z.string().nullable().nullish(),
			allowed_use: z
				.looseObject({
					how_can_i_use_it: z.string().nullable().nullish(),
					release_info: z.string().nullable().nullish(),
					usage_restrictions: z.array(z.string()).nullable().nullish(),
					editorial_use_only: z.boolean().nullish(),
				})
				.nullish(),
			artist: z.string().nullable().nullish(),
			asset_family: z.string().nullable().nullish(),
			caption: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			clip_length: z.string().nullable().nullish(),
			collection_id: z.number().nullable().nullish(),
			collection_code: z.string().nullable().nullish(),
			collection_name: z.string().nullable().nullish(),
			color_type: z.string().nullable().nullish(),
			copyright: z.string().nullable().nullish(),
			country: z.string().nullable().nullish(),
			date_created: z.string().nullable().nullish(),
			date_submitted: z.string().nullable().nullish(),
			download_product: z.string().nullable().nullish(),
			display_sizes: z
				.array(
					z.looseObject({
						is_watermarked: z.boolean().nullish(),
						name: z.string().nullable().nullish(),
						uri: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			download_sizes: z
				.array(
					z.looseObject({
						bit_depth: z.string().nullable().nullish(),
						broadcast_video_standard: z.string().nullable().nullish(),
						compression: z.string().nullable().nullish(),
						content_type: z.string().nullable().nullish(),
						description: z.string().nullable().nullish(),
						downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						format: z.string().nullable().nullish(),
						frame_rate: z.number().nullable().nullish(),
						frame_size: z.string().nullable().nullish(),
						height: z.number().nullable().nullish(),
						interlaced: z.boolean().nullish(),
						bytes: z.number().nullish(),
						name: z.string().nullable().nullish(),
						width: z.number().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			editorial_segments: z.array(z.string()).nullable().nullish(),
			era: z.string().nullable().nullish(),
			event_ids: z.array(z.number()).nullable().nullish(),
			is_ai_editable: z.boolean().nullable().nullish(),
			key_frames: z
				.array(z.looseObject({ uri: z.string().nullable().nullish() }))
				.nullable()
				.nullish(),
			keywords: z
				.array(
					z.looseObject({
						keyword_id: z.string().nullable().nullish(),
						text: z.string().nullable().nullish(),
						type: z.string().nullable().nullish(),
						relevance: z.number().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			license_model: z.string().nullable().nullish(),
			mastered_to: z.string().nullable().nullish(),
			originally_shot_on: z.string().nullable().nullish(),
			product_types: z.array(z.string()).nullable().nullish(),
			quality_rank: z.number().nullable().nullish(),
			referral_destinations: z
				.array(
					z.looseObject({
						site_name: z.string().nullable().nullish(),
						uri: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			shot_speed: z.string().nullable().nullish(),
			source: z.string().nullable().nullish(),
			state_province: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			istock_licenses: z
				.array(
					z.looseObject({
						license_type: z.string().nullish(),
						credits: z.number().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			alternative_ids: z
				.record(z.string(), z.string().nullable())
				.nullable()
				.nullish(),
			call_for_image: z.boolean().nullable().nullish(),
			istock_sub_collection: z.string().nullable().nullish(),
			istock_collection: z.string().nullable().nullish(),
			istock_exclusive: z.boolean().nullable().nullish(),
			max_dimensions: z
				.looseObject({
					height: z.number().nullish(),
					width: z.number().nullish(),
				})
				.nullish(),
			object_name: z.string().nullable().nullish(),
			orientation: z.string().nullable().nullish(),
			people: z.array(z.string()).nullable().nullish(),
		}),
		{ query: ['fields'], headers: ['Accept-Language'] },
	),
	'videos.listSameSeries': define(
		'GET',
		'/v3/videos/{id}/same-series',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'artist',
						'aspect_ratio',
						'asset_family',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'era',
						'event_ids',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'mastered_to',
						'orientation',
						'originally_shot_on',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'shot_speed',
						'source',
						'summary_set',
						'thumb',
						'title',
						'istock_licenses',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{ query: ['fields', 'page', 'page_size'], headers: ['Accept-Language'] },
	),
	'videos.listSimilar': define(
		'GET',
		'/v3/videos/{id}/similar',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'artist',
						'aspect_ratio',
						'asset_family',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'era',
						'event_ids',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'mastered_to',
						'orientation',
						'originally_shot_on',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'shot_speed',
						'source',
						'summary_set',
						'thumb',
						'title',
						'istock_licenses',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({ id: z.number().nullish() })
							.nullish(),
						era: z.string().nullable().nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						source: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{ query: ['fields', 'page', 'page_size'], headers: ['Accept-Language'] },
	),
	'videos.listDownloadHistory': define(
		'GET',
		'/v3/videos/{id}/downloadhistory',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			company_downloads: z.boolean().optional(),
		},
		z.looseObject({
			id: z.string().nullable().nullish(),
			downloads: z
				.array(
					z.looseObject({
						agreement_name: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						date_downloaded: z.string().nullish(),
						download_notes: z.string().nullable().nullish(),
						download_source: z.string().nullable().nullish(),
						product_id: z.number().nullish(),
						product_type: z.string().nullable().nullish(),
						project_code: z.string().nullable().nullish(),
						thumb_uri: z.string().nullable().nullish(),
						user: z
							.looseObject({
								username: z.string().nullable().nullish(),
								first_name: z.string().nullable().nullish(),
								middle_name: z.string().nullable().nullish(),
								last_name: z.string().nullable().nullish(),
							})
							.nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ query: ['company_downloads'], headers: ['Accept-Language'], oauth: true },
	),
	'artists.listVideos': define(
		'GET',
		'/v3/artists/videos',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			artist_name: z.string().optional(),
			fields: z
				.array(
					z.enum([
						'id',
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'asset_type',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_id',
						'collection_code',
						'collection_name',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'editorial_segments',
						'event_ids',
						'graphical_style',
						'keywords',
						'license_model',
						'max_dimensions',
						'orientation',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
		}),
		{
			query: ['artist_name', 'fields', 'page', 'page_size'],
			headers: ['Accept-Language'],
		},
	),
	'videos.searchCreative': define(
		'GET',
		'/v3/search/videos/creative',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			age_of_people: z
				.array(
					z.enum([
						'newborn',
						'baby',
						'child',
						'teenager',
						'young_adult',
						'adult',
						'adults_only',
						'mature_adult',
						'senior_adult',
						'0-1_months',
						'2-5_months',
						'6-11_months',
						'12-17_months',
						'18-23_months',
						'2-3_years',
						'4-5_years',
						'6-7_years',
						'8-9_years',
						'10-11_years',
						'12-13_years',
						'14-15_years',
						'16-17_years',
						'18-19_years',
						'20-24_years',
						'20-29_years',
						'25-29_years',
						'30-34_years',
						'30-39_years',
						'35-39_years',
						'40-44_years',
						'40-49_years',
						'45-49_years',
						'50-54_years',
						'50-59_years',
						'55-59_years',
						'60-64_years',
						'60-69_years',
						'65-69_years',
						'70-79_years',
						'80-89_years',
						'90_plus_years',
						'100_over',
					]),
				)
				.optional(),
			artists: z.string().optional(),
			aspect_ratios: z
				.array(
					z.enum(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17']),
				)
				.optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			compositions: z
				.array(
					z.enum([
						'abstract',
						'candid',
						'close_up',
						'copy_space',
						'cut_out',
						'full_frame',
						'full_length',
						'headshot',
						'looking_at_camera',
						'macro',
						'medium_shot',
						'part_of_a_series',
						'portrait',
						'sparse',
						'still_life',
						'three_quarter_length',
						'waist_up',
						'wide_shot',
					]),
				)
				.optional(),
			download_product: z.string().optional(),
			enhanced_search: z.boolean().optional(),
			ethnicity: z
				.array(
					z.enum([
						'black',
						'white',
						'east_asian',
						'hispanic_latinx',
						'japanese',
						'middle_eastern',
						'multiracial_person',
						'multiethnic_group',
						'native_american_first_nations',
						'pacific_islander',
						'south_asian',
						'southeast_asian',
					]),
				)
				.optional(),
			exclude_editorial_use_only: z.boolean().optional(),
			exclude_keyword_ids: z.array(z.int()).optional(),
			exclude_nudity: z.boolean().optional(),
			facet_fields: z.array(z.enum(['artists', 'locations'])).optional(),
			facet_max_count: z.int().optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'artist',
						'aspect_ratio',
						'asset_family',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'era',
						'id',
						'istock_collection',
						'istock_exclusive',
						'keywords',
						'largest_downloads',
						'license_model',
						'mastered_to',
						'object_name',
						'orientation',
						'originally_shot_on',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'shot_speed',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
			format_available: z.enum(['sd', 'hd', '4k', 'hd_web']).optional(),
			frame_rates: z
				.array(
					z.enum(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60']),
				)
				.optional(),
			image_techniques: z
				.array(
					z.enum([
						'realtime',
						'time_lapse',
						'slow_motion',
						'color',
						'black_and_white',
						'animation',
						'selective_focus',
					]),
				)
				.optional(),
			include_facets: z.boolean().optional(),
			include_related_searches: z.boolean().optional(),
			istock_exclusive: z.boolean().optional(),
			keyword_ids: z.array(z.int()).optional(),
			license_models: z
				.array(z.enum(['rightsready', 'royaltyfree']))
				.optional(),
			min_clip_length: z.int().optional(),
			max_clip_length: z.int().optional(),
			number_of_people: z
				.array(z.enum(['none', 'one', 'two', 'group']))
				.optional(),
			orientations: z.array(z.enum(['horizontal', 'vertical'])).optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			safe_search: z.boolean().optional(),
			sort_order: z
				.enum(['best_match', 'most_popular', 'newest', 'random'])
				.optional(),
			release_status: z
				.enum(['release_not_important', 'fully_released'])
				.optional(),
			viewpoints: z
				.array(
					z.enum([
						'lockdown',
						'panning',
						'tracking_shot',
						'aerial_view',
						'high_angle_view',
						'low_angle_view',
						'tilt',
						'point_of_view',
					]),
				)
				.optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{
			query: [
				'age_of_people',
				'artists',
				'aspect_ratios',
				'collection_codes',
				'collections_filter_type',
				'compositions',
				'download_product',
				'enhanced_search',
				'ethnicity',
				'exclude_editorial_use_only',
				'exclude_keyword_ids',
				'exclude_nudity',
				'facet_fields',
				'facet_max_count',
				'fields',
				'format_available',
				'frame_rates',
				'image_techniques',
				'include_facets',
				'include_related_searches',
				'istock_exclusive',
				'keyword_ids',
				'license_models',
				'min_clip_length',
				'max_clip_length',
				'number_of_people',
				'orientations',
				'page',
				'page_size',
				'phrase',
				'safe_search',
				'sort_order',
				'release_status',
				'viewpoints',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'videos.searchEditorial': define(
		'GET',
		'/v3/search/videos/editorial',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			age_of_people: z
				.array(
					z.enum([
						'newborn',
						'baby',
						'child',
						'teenager',
						'young_adult',
						'adult',
						'adults_only',
						'mature_adult',
						'senior_adult',
						'0-1_months',
						'2-5_months',
						'6-11_months',
						'12-17_months',
						'18-23_months',
						'2-3_years',
						'4-5_years',
						'6-7_years',
						'8-9_years',
						'10-11_years',
						'12-13_years',
						'14-15_years',
						'16-17_years',
						'18-19_years',
						'20-24_years',
						'20-29_years',
						'25-29_years',
						'30-34_years',
						'30-39_years',
						'35-39_years',
						'40-44_years',
						'40-49_years',
						'45-49_years',
						'50-54_years',
						'50-59_years',
						'55-59_years',
						'60-64_years',
						'60-69_years',
						'65-69_years',
						'70-79_years',
						'80-89_years',
						'90_plus_years',
						'100_over',
					]),
				)
				.optional(),
			artists: z.string().optional(),
			aspect_ratios: z
				.array(
					z.enum(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17']),
				)
				.optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			compositions: z
				.array(
					z.enum([
						'abstract',
						'candid',
						'close_up',
						'copy_space',
						'cut_out',
						'full_frame',
						'full_length',
						'headshot',
						'looking_at_camera',
						'macro',
						'medium_shot',
						'part_of_a_series',
						'portrait',
						'sparse',
						'still_life',
						'three_quarter_length',
						'waist_up',
						'wide_shot',
					]),
				)
				.optional(),
			date_from: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			date_to: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			download_product: z.string().optional(),
			editorial_video_types: z.array(z.enum(['raw', 'produced'])).optional(),
			event_ids: z.array(z.int()).optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'artist',
						'aspect_ratio',
						'asset_family',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'era',
						'event_ids',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'mastered_to',
						'object_name',
						'orientation',
						'originally_shot_on',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'shot_speed',
						'source',
						'summary_set',
						'thumb',
						'title',
						'istock_licenses',
					]),
				)
				.optional(),
			format_available: z.enum(['sd', 'hd', '4k', 'hd_web']).optional(),
			frame_rates: z
				.array(
					z.enum(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60']),
				)
				.optional(),
			image_techniques: z
				.array(
					z.enum([
						'realtime',
						'time_lapse',
						'slow_motion',
						'color',
						'black_and_white',
						'animation',
						'selective_focus',
					]),
				)
				.optional(),
			include_related_searches: z.boolean().optional(),
			keyword_ids: z.array(z.int()).optional(),
			min_clip_length: z.int().optional(),
			max_clip_length: z.int().optional(),
			orientations: z.array(z.enum(['horizontal', 'vertical'])).optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			sort_order: z
				.enum(['best_match', 'most_popular', 'newest', 'oldest', 'random'])
				.optional(),
			specific_people: z.array(z.string()).optional(),
			release_status: z
				.enum(['release_not_important', 'fully_released'])
				.optional(),
			facet_fields: z
				.array(z.enum(['artists', 'events', 'locations', 'specific_people']))
				.optional(),
			include_facets: z.boolean().optional(),
			facet_max_count: z.int().optional(),
			viewpoints: z
				.array(
					z.enum([
						'lockdown',
						'panning',
						'tracking_shot',
						'aerial_view',
						'high_angle_view',
						'low_angle_view',
						'tilt',
						'point_of_view',
					]),
				)
				.optional(),
		},
		z.looseObject({
			videos: z
				.array(
					z.looseObject({
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({ id: z.number().nullish() })
							.nullish(),
						era: z.string().nullable().nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						source: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{
			query: [
				'age_of_people',
				'artists',
				'aspect_ratios',
				'collection_codes',
				'collections_filter_type',
				'compositions',
				'date_from',
				'date_to',
				'download_product',
				'editorial_video_types',
				'event_ids',
				'fields',
				'format_available',
				'frame_rates',
				'image_techniques',
				'include_related_searches',
				'keyword_ids',
				'min_clip_length',
				'max_clip_length',
				'orientations',
				'page',
				'page_size',
				'phrase',
				'sort_order',
				'specific_people',
				'release_status',
				'facet_fields',
				'include_facets',
				'facet_max_count',
				'viewpoints',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'videos.searchByImage': define(
		'GET',
		'/v3/search/videos/creative/by-image',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			asset_id: z.string().optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			exclude_editorial_use_only: z.boolean().optional(),
			facet_fields: z.array(z.enum(['artists', 'locations'])).optional(),
			facet_max_count: z.int().optional(),
			fields: z
				.array(
					z.enum([
						'allowed_use',
						'artist',
						'aspect_ratio',
						'asset_family',
						'call_for_image',
						'caption',
						'clip_length',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'copyright',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'era',
						'id',
						'istock_collection',
						'istock_exclusive',
						'keywords',
						'largest_downloads',
						'license_model',
						'mastered_to',
						'object_name',
						'orientation',
						'originally_shot_on',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'shot_speed',
						'summary_set',
						'thumb',
						'title',
					]),
				)
				.optional(),
			image_url: z.url({ protocol: /^https$/ }).optional(),
			include_facets: z.boolean().optional(),
			istock_exclusive: z.boolean().optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			product_types: z.array(z.string()).optional(),
		},
		z.looseObject({
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			videos: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						aspect_ratio: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						clip_length: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									aspect_ratio: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bit_depth: z.unknown().nullish(),
									broadcast_video_standard: z.unknown().nullish(),
									compression: z.unknown().nullish(),
									content_type: z.unknown().nullish(),
									description: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									format: z.unknown().nullish(),
									frame_rate: z.unknown().nullish(),
									frame_size: z.unknown().nullish(),
									height: z.unknown().nullish(),
									interlaced: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						istock_collection: z.string().nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						mastered_to: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						originally_shot_on: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						shot_speed: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						istock_licenses: z
							.array(
								z.looseObject({
									license_type: z.unknown().nullish(),
									credits: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						object_name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			result_count: z.number().nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
		}),
		{
			query: [
				'asset_id',
				'collection_codes',
				'collections_filter_type',
				'exclude_editorial_use_only',
				'facet_fields',
				'facet_max_count',
				'fields',
				'image_url',
				'include_facets',
				'istock_exclusive',
				'page',
				'page_size',
				'phrase',
				'product_types',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'videos.download': define(
		'POST',
		'/v3/downloads/videos/{id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: id,
			auto_download: z.boolean().optional(),
			size: z.string().optional(),
			product_id: z.int().optional(),
			product_type: z
				.enum([
					'easyaccess',
					'editorialsubscription',
					'imagepack',
					'premiumaccess',
					'royaltyfreesubscription',
					'creditpack',
					'aigen',
				])
				.optional(),
			use_team_credits: z.boolean().optional(),
			body: z
				.strictObject({
					download_notes: z.string().nullable().optional(),
					project_code: z.string().nullable().optional(),
				})
				.optional(),
		},
		z.union([FileOutputSchema, z.strictObject({ downloadError: z.string() })]),
		{
			query: [
				'auto_download',
				'size',
				'product_id',
				'product_type',
				'use_team_credits',
			],
			headers: ['Accept-Language'],
			oauth: true,
			download: true,
			bodyField: 'body',
		},
	),
	'images.search': define(
		'GET',
		'/v3/search/images',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			age_of_people: z
				.array(
					z.enum([
						'newborn',
						'baby',
						'child',
						'teenager',
						'young_adult',
						'adult',
						'adults_only',
						'mature_adult',
						'senior_adult',
						'0-1_months',
						'2-5_months',
						'6-11_months',
						'12-17_months',
						'18-23_months',
						'2-3_years',
						'4-5_years',
						'6-7_years',
						'8-9_years',
						'10-11_years',
						'12-13_years',
						'14-15_years',
						'16-17_years',
						'18-19_years',
						'20-24_years',
						'20-29_years',
						'25-29_years',
						'30-34_years',
						'30-39_years',
						'35-39_years',
						'40-44_years',
						'40-49_years',
						'45-49_years',
						'50-54_years',
						'50-59_years',
						'55-59_years',
						'60-64_years',
						'60-69_years',
						'65-69_years',
						'70-79_years',
						'80-89_years',
						'90_plus_years',
						'100_over',
					]),
				)
				.optional(),
			artists: z.string().optional(),
			collection_codes: z.array(z.string()).optional(),
			collections_filter_type: z.enum(['include', 'exclude']).optional(),
			color: z.string().optional(),
			compositions: z
				.array(
					z.enum([
						'abstract',
						'candid',
						'close_up',
						'copy_space',
						'cut_out',
						'full_frame',
						'full_length',
						'headshot',
						'looking_at_camera',
						'macro',
						'medium_shot',
						'part_of_a_series',
						'portrait',
						'sparse',
						'still_life',
						'three_quarter_length',
						'waist_up',
						'wide_shot',
					]),
				)
				.optional(),
			download_product: z.string().optional(),
			embed_content_only: z.boolean().optional(),
			event_ids: z.array(z.int()).optional(),
			ethnicity: z
				.array(
					z.enum([
						'black',
						'white',
						'east_asian',
						'hispanic_latinx',
						'japanese',
						'middle_eastern',
						'multiracial_person',
						'multiethnic_group',
						'native_american_first_nations',
						'pacific_islander',
						'south_asian',
						'southeast_asian',
					]),
				)
				.optional(),
			fields: z
				.array(
					z.enum([
						'accessrestriction',
						'allowed_use',
						'alternative_ids',
						'artist',
						'asset_family',
						'call_for_image',
						'caption',
						'collection_code',
						'collection_id',
						'collection_name',
						'color_type',
						'comp',
						'comp_webp',
						'copyright',
						'date_camera_shot',
						'date_created',
						'date_submitted',
						'display_set',
						'download_product',
						'download_sizes',
						'editorial_segments',
						'editorial_source',
						'event_ids',
						'graphical_style',
						'id',
						'istock_collection',
						'keywords',
						'largest_downloads',
						'license_model',
						'max_dimensions',
						'orientation',
						'people',
						'preview',
						'product_types',
						'quality_rank',
						'referral_destinations',
						'summary_set',
						'thumb',
						'title',
						'uri_oembed',
					]),
				)
				.optional(),
			file_types: z.array(z.enum(['eps'])).optional(),
			graphical_styles: z
				.array(z.enum(['fine_art', 'illustration', 'photography', 'vector']))
				.optional(),
			graphical_styles_filter_type: z.enum(['include', 'exclude']).optional(),
			include_related_searches: z.boolean().optional(),
			keyword_ids: z.array(z.int()).optional(),
			minimum_size: z
				.enum([
					'x_small',
					'small',
					'medium',
					'large',
					'x_large',
					'xx_large',
					'vector',
				])
				.optional(),
			number_of_people: z
				.array(z.enum(['none', 'one', 'two', 'group']))
				.optional(),
			orientations: z
				.array(
					z.enum([
						'horizontal',
						'vertical',
						'square',
						'panoramic_horizontal',
						'panoramic_vertical',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			sort_order: z
				.enum(['best_match', 'most_popular', 'newest', 'random'])
				.optional(),
			specific_people: z.array(z.string()).optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			images: z
				.array(
					z.looseObject({
						istock_collection: z.string().nullable().nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						editorial_source: z
							.looseObject({ id: z.number().nullish() })
							.nullish(),
						event_ids: z.array(z.number()).nullable().nullish(),
						era: z.string().nullable().nullish(),
						people: z.array(z.string()).nullable().nullish(),
						istock_exclusive: z.boolean().nullable().nullish(),
						allowed_use: z
							.looseObject({
								how_can_i_use_it: z.string().nullable().nullish(),
								release_info: z.string().nullable().nullish(),
								usage_restrictions: z.array(z.unknown()).nullable().nullish(),
								editorial_use_only: z.boolean().nullish(),
							})
							.nullish(),
						alternative_ids: z
							.record(z.string(), z.string().nullable())
							.nullable()
							.nullish(),
						artist: z.string().nullable().nullish(),
						asset_family: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						call_for_image: z.boolean().nullable().nullish(),
						caption: z.string().nullable().nullish(),
						collection_code: z.string().nullable().nullish(),
						collection_id: z.number().nullable().nullish(),
						collection_name: z.string().nullable().nullish(),
						color_type: z.string().nullable().nullish(),
						contributor: z
							.looseObject({
								member_name: z.string().nullable().nullish(),
								display_name: z.string().nullable().nullish(),
							})
							.nullish(),
						copyright: z.string().nullable().nullish(),
						date_camera_shot: z.string().nullable().nullish(),
						date_created: z.string().nullable().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									is_watermarked: z.unknown().nullish(),
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						download_product: z.string().nullable().nullish(),
						download_sizes: z
							.array(
								z.looseObject({
									bytes: z.unknown().nullish(),
									downloads: z.unknown().nullish(),
									height: z.unknown().nullish(),
									media_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									width: z.unknown().nullish(),
									dpi: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						graphical_style: z.string().nullable().nullish(),
						id: z.string().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						largest_downloads: z
							.array(
								z.looseObject({
									product_id: z.unknown().nullish(),
									product_type: z.unknown().nullish(),
									uri: z.unknown().nullish(),
									agreement_name: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						license_model: z.string().nullable().nullish(),
						max_dimensions: z
							.looseObject({
								height: z.number().nullish(),
								width: z.number().nullish(),
							})
							.nullish(),
						orientation: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
						quality_rank: z.number().nullable().nullish(),
						referral_destinations: z
							.array(
								z.looseObject({
									site_name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						territory_restrictions: z
							.array(
								z.looseObject({
									country_code: z.unknown().nullish(),
									type: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						title: z.string().nullable().nullish(),
						uri_oembed: z.string().nullable().nullish(),
						date_submitted: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			facets: z
				.looseObject({
					specific_people: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					events: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
								date: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					locations: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					artists: z
						.array(z.looseObject({ name: z.string().nullable().nullish() }))
						.nullable()
						.nullish(),
					entertainment: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			auto_corrections: z
				.looseObject({ phrase: z.string().nullable().nullish() })
				.nullish(),
			related_searches: z
				.array(
					z.looseObject({
						phrase: z.string().nullable().nullish(),
						url: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{
			query: [
				'age_of_people',
				'artists',
				'collection_codes',
				'collections_filter_type',
				'color',
				'compositions',
				'download_product',
				'embed_content_only',
				'event_ids',
				'ethnicity',
				'fields',
				'file_types',
				'graphical_styles',
				'graphical_styles_filter_type',
				'include_related_searches',
				'keyword_ids',
				'minimum_size',
				'number_of_people',
				'orientations',
				'page',
				'page_size',
				'phrase',
				'sort_order',
				'specific_people',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'events.search': define(
		'GET',
		'/v3/search/events',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			'GI-Country-Code': z
				.string()
				.regex(/^[A-Za-z]{2,3}$/)
				.optional(),
			editorial_segment: z
				.enum([
					'archival',
					'entertainment',
					'news',
					'publicity',
					'royalty',
					'sport',
				])
				.optional(),
			date_from: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			date_to: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			fields: z
				.array(
					z.enum([
						'id',
						'child_event_count',
						'editorial_segments',
						'hero_image',
						'image_count',
						'keywords',
						'location',
						'name',
						'start_date',
						'type',
					]),
				)
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			phrase: z.string().optional(),
			sort_order: z.enum(['newest', 'oldest']).optional(),
		},
		z.looseObject({
			events: z
				.array(
					z.looseObject({
						child_event_count: z.number().nullable().nullish(),
						child_events: z
							.array(
								z.looseObject({
									editorial_segments: z.unknown().nullish(),
									hero_image: z.unknown().nullish(),
									id: z.unknown().nullish(),
									image_count: z.unknown().nullish(),
									keywords: z.unknown().nullish(),
									location: z.unknown().nullish(),
									name: z.unknown().nullish(),
									start_date: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						hero_image: z
							.looseObject({
								id: z.string().nullable().nullish(),
								display_sizes: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						id: z.number().nullish(),
						image_count: z.number().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						location: z
							.looseObject({
								city: z.string().nullable().nullish(),
								country: z.string().nullable().nullish(),
								state_province: z.string().nullable().nullish(),
								venue: z.string().nullable().nullish(),
							})
							.nullish(),
						name: z.string().nullable().nullish(),
						start_date: z.string().nullable().nullish(),
						type: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
		}),
		{
			query: [
				'editorial_segment',
				'date_from',
				'date_to',
				'fields',
				'page',
				'page_size',
				'phrase',
				'sort_order',
			],
			headers: ['Accept-Language', 'GI-Country-Code'],
		},
	),
	'events.getMany': define(
		'GET',
		'/v3/events',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			ids: z.array(z.int()).optional(),
			fields: z
				.array(
					z.enum([
						'id',
						'child_event_count',
						'editorial_segments',
						'hero_image',
						'image_count',
						'keywords',
						'location',
						'name',
						'start_date',
						'type',
					]),
				)
				.optional(),
		},
		z.looseObject({
			events: z
				.array(
					z.looseObject({
						child_event_count: z.number().nullable().nullish(),
						child_events: z
							.array(
								z.looseObject({
									editorial_segments: z.unknown().nullish(),
									hero_image: z.unknown().nullish(),
									id: z.unknown().nullish(),
									image_count: z.unknown().nullish(),
									keywords: z.unknown().nullish(),
									location: z.unknown().nullish(),
									name: z.unknown().nullish(),
									start_date: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						editorial_segments: z.array(z.string()).nullable().nullish(),
						hero_image: z
							.looseObject({
								id: z.string().nullable().nullish(),
								display_sizes: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						id: z.number().nullish(),
						image_count: z.number().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						location: z
							.looseObject({
								city: z.string().nullable().nullish(),
								country: z.string().nullable().nullish(),
								state_province: z.string().nullable().nullish(),
								venue: z.string().nullable().nullish(),
							})
							.nullish(),
						name: z.string().nullable().nullish(),
						start_date: z.string().nullable().nullish(),
						type: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			events_not_found: z.array(z.number()).nullable().nullish(),
		}),
		{ query: ['ids', 'fields'], headers: ['Accept-Language'] },
	),
	'events.get': define(
		'GET',
		'/v3/events/{id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			id: z.int(),
			fields: z
				.array(
					z.enum([
						'id',
						'child_event_count',
						'child_events',
						'editorial_segments',
						'hero_image',
						'image_count',
						'keywords',
						'location',
						'name',
						'start_date',
						'type',
					]),
				)
				.optional(),
		},
		z.looseObject({
			child_event_count: z.number().nullable().nullish(),
			child_events: z
				.array(
					z.looseObject({
						editorial_segments: z.array(z.string()).nullable().nullish(),
						hero_image: z
							.looseObject({
								id: z.string().nullable().nullish(),
								display_sizes: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						id: z.number().nullish(),
						image_count: z.number().nullable().nullish(),
						keywords: z
							.array(
								z.looseObject({
									keyword_id: z.unknown().nullish(),
									text: z.unknown().nullish(),
									type: z.unknown().nullish(),
									relevance: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						location: z
							.looseObject({
								city: z.string().nullable().nullish(),
								country: z.string().nullable().nullish(),
								state_province: z.string().nullable().nullish(),
								venue: z.string().nullable().nullish(),
							})
							.nullish(),
						name: z.string().nullable().nullish(),
						start_date: z.string().nullable().nullish(),
						type: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			editorial_segments: z.array(z.string()).nullable().nullish(),
			hero_image: z
				.looseObject({
					id: z.string().nullable().nullish(),
					display_sizes: z
						.array(
							z.looseObject({
								name: z.string().nullable().nullish(),
								is_watermarked: z.boolean().nullish(),
								uri: z.string().nullable().nullish(),
							}),
						)
						.nullable()
						.nullish(),
				})
				.nullish(),
			id: z.number().nullish(),
			image_count: z.number().nullable().nullish(),
			keywords: z
				.array(
					z.looseObject({
						keyword_id: z.string().nullable().nullish(),
						text: z.string().nullable().nullish(),
						type: z.string().nullable().nullish(),
						relevance: z.number().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			location: z
				.looseObject({
					city: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
					state_province: z.string().nullable().nullish(),
					venue: z.string().nullable().nullish(),
				})
				.nullish(),
			name: z.string().nullable().nullish(),
			start_date: z.string().nullable().nullish(),
			type: z.string().nullable().nullish(),
		}),
		{ query: ['fields'], headers: ['Accept-Language'] },
	),
	'collections.list': define(
		'GET',
		'/v3/collections',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
		},
		z.looseObject({
			collections: z
				.array(
					z.looseObject({
						asset_family: z.string().nullable().nullish(),
						code: z.string().nullable().nullish(),
						id: z.number().nullish(),
						license_model: z.string().nullable().nullish(),
						name: z.string().nullable().nullish(),
						product_types: z.array(z.string()).nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ headers: ['Accept-Language'] },
	),
	'countries.list': define(
		'GET',
		'/v3/countries',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
		},
		z.looseObject({
			countries: z
				.array(
					z.looseObject({
						iso_alpha_2: z.string().nullable().nullish(),
						iso_alpha_3: z.string().nullable().nullish(),
						name: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ headers: ['Accept-Language'] },
	),
	'customers.getCurrent': define(
		'GET',
		'/v3/customers/current',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
		},
		z.looseObject({
			first_name: z.string().nullable().nullish(),
			middle_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
		}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'downloads.list': define(
		'GET',
		'/v3/downloads',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			date_from: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			date_to: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			use_time: z.boolean().optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			product_type: z
				.enum([
					'easyaccess',
					'editorialsubscription',
					'imagepack',
					'premiumaccess',
					'royaltyfreesubscription',
					'creditpack',
					'aigen',
				])
				.optional(),
			company_downloads: z.boolean().optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			downloads: z
				.array(
					z.looseObject({
						date_downloaded: z.string().nullish(),
						id: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						product_type: z.string().nullable().nullish(),
						thumb_uri: z.string().nullable().nullish(),
						agreement_name: z.string().nullable().nullish(),
						product_id: z.number().nullish(),
						download_details: z
							.looseObject({
								download_notes: z.string().nullable().nullish(),
								project_code: z.string().nullable().nullish(),
							})
							.nullish(),
						download_source: z.string().nullable().nullish(),
						user: z
							.looseObject({
								username: z.string().nullable().nullish(),
								first_name: z.string().nullable().nullish(),
								middle_name: z.string().nullable().nullish(),
								last_name: z.string().nullable().nullish(),
							})
							.nullish(),
						size_name: z.string().nullable().nullish(),
						dimensions: z
							.looseObject({
								width: z.number().nullable().nullish(),
								height: z.number().nullable().nullish(),
								dpi: z.number().nullable().nullish(),
							})
							.nullish(),
						license_model: z.string().nullable().nullish(),
						generated_asset_id: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{
			query: [
				'date_from',
				'date_to',
				'use_time',
				'page',
				'page_size',
				'product_type',
				'company_downloads',
			],
			headers: ['Accept-Language'],
			oauth: true,
		},
	),
	'products.list': define(
		'GET',
		'/v3/products',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			fields: z.array(z.enum(['download_requirements'])).optional(),
		},
		z.looseObject({
			products: z
				.array(
					z.looseObject({
						application_website: z.string().nullable().nullish(),
						credits_remaining: z.number().nullable().nullish(),
						download_limit: z.number().nullable().nullish(),
						download_limit_duration: z.string().nullable().nullish(),
						download_limit_reset_utc_date: z.string().nullable().nullish(),
						downloads_remaining: z.number().nullable().nullish(),
						expiration_utc_date: z.string().nullable().nullish(),
						id: z.number().nullish(),
						name: z.string().nullable().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						ai_gen_requirements: z
							.looseObject({
								is_note_required: z.boolean().nullish(),
								is_project_code_required: z.boolean().nullish(),
								project_codes: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						download_requirements: z
							.looseObject({
								is_note_required: z.boolean().nullish(),
								is_project_code_required: z.boolean().nullish(),
								project_codes: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						overage: z
							.looseObject({
								limit: z.number().nullable().nullish(),
								remaining: z.number().nullable().nullish(),
								count: z.number().nullable().nullish(),
								overages_reached: z.boolean().nullable().nullish(),
							})
							.nullish(),
						agreement_name: z.string().nullable().nullish(),
						imagepack_resolution: z.string().nullable().nullish(),
						team_credits: z.number().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{ query: ['fields'], headers: ['Accept-Language'], oauth: true },
	),
	'purchasedAssets.list': define(
		'GET',
		'/v3/purchased-assets',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			date_to: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			page: z.int().optional(),
			page_size: z.int().optional(),
			date_from: z
				.union([z.iso.date(), z.iso.datetime({ offset: true })])
				.optional(),
			company_purchases: z.boolean().optional(),
		},
		z.looseObject({
			result_count: z.number().nullish(),
			previous_purchases: z
				.array(
					z.looseObject({
						date_purchased: z.string().nullish(),
						purchased_by: z.string().nullable().nullish(),
						asset_id: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						license_model: z.string().nullable().nullish(),
						order_id: z.string().nullable().nullish(),
						thumb_uri: z.string().nullable().nullish(),
						size_name: z.string().nullable().nullish(),
						file_size_in_bytes: z.string().nullable().nullish(),
						download_uri: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{
			query: ['date_to', 'page', 'page_size', 'date_from', 'company_purchases'],
			headers: ['Accept-Language'],
			oauth: true,
		},
	),
	'images.match': define(
		'GET',
		'/v3/image-match/search',
		{ url: z.url({ protocol: /^https$/ }) },
		z.looseObject({ id: z.string().nullable().nullish() }),
		{ query: ['url'] },
	),
	'boards.list': define(
		'GET',
		'/v3/boards',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			page: z.int().optional(),
			board_relationship: z.enum(['owned', 'invited']).optional(),
			sort_order: z
				.enum([
					'date_last_updated_descending',
					'date_last_updated_ascending',
					'name_ascending',
					'name_decending',
				])
				.optional(),
			pageSize: z.int().optional(),
		},
		z.looseObject({
			boards: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						asset_count: z.number().nullish(),
						date_created: z.string().nullish(),
						date_last_updated: z.string().nullish(),
						description: z.string().nullable().nullish(),
						hero_asset: z
							.looseObject({
								id: z.string().nullable().nullish(),
								asset_type: z.string().nullable().nullish(),
								date_added: z.string().nullish(),
								display_sizes: z.array(z.unknown()).nullable().nullish(),
								comments: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						name: z.string().nullable().nullish(),
						board_relationship: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			board_count: z.number().nullish(),
		}),
		{
			query: ['page', 'board_relationship', 'sort_order', 'pageSize'],
			headers: ['Accept-Language'],
			oauth: true,
		},
	),
	'boards.create': define(
		'POST',
		'/v3/boards',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullable().optional(),
			}),
		},
		z.looseObject({ id: z.string().nullable().nullish() }),
		{ headers: ['Accept-Language'], oauth: true, bodyField: 'body' },
	),
	'boards.get': define(
		'GET',
		'/v3/boards/{board_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
		},
		z.looseObject({
			id: z.string().nullable().nullish(),
			asset_count: z.number().nullish(),
			assets: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						asset_type: z.string().nullable().nullish(),
						date_added: z.string().nullish(),
						display_sizes: z
							.array(
								z.looseObject({
									name: z.unknown().nullish(),
									uri: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						comments: z
							.array(
								z.looseObject({
									created_by: z.unknown().nullish(),
									date_created: z.unknown().nullish(),
									id: z.unknown().nullish(),
									text: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
					}),
				)
				.nullable()
				.nullish(),
			date_created: z.string().nullish(),
			date_last_updated: z.string().nullish(),
			description: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			comment_count: z.number().nullish(),
			permissions: z
				.looseObject({
					can_delete_board: z.boolean().nullish(),
					can_invite_to_board: z.boolean().nullish(),
					can_update_name: z.boolean().nullish(),
					can_update_description: z.boolean().nullish(),
					can_add_assets: z.boolean().nullish(),
					can_remove_assets: z.boolean().nullish(),
				})
				.nullish(),
			links: z
				.looseObject({
					invitation: z.string().nullable().nullish(),
					share: z.string().nullable().nullish(),
				})
				.nullish(),
		}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boards.update': define(
		'PUT',
		'/v3/boards/{board_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullable().optional(),
			}),
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true, bodyField: 'body' },
	),
	'boards.delete': define(
		'DELETE',
		'/v3/boards/{board_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boardAssets.addMany': define(
		'PUT',
		'/v3/boards/{board_id}/assets',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			body: z.array(z.strictObject({ asset_id: z.string().min(1) })).min(1),
		},
		z.looseObject({
			assets_added: z
				.array(z.looseObject({ asset_id: z.string().nullish() }))
				.nullable()
				.nullish(),
			assets_not_added: z.array(z.string()).nullable().nullish(),
		}),
		{ headers: ['Accept-Language'], oauth: true, bodyField: 'body' },
	),
	'boardAssets.removeMany': define(
		'DELETE',
		'/v3/boards/{board_id}/assets',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			asset_ids: z.array(id).min(1),
		},
		z.looseObject({}),
		{ query: ['asset_ids'], headers: ['Accept-Language'], oauth: true },
	),
	'boardAssets.add': define(
		'PUT',
		'/v3/boards/{board_id}/assets/{asset_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			asset_id: id,
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boardAssets.remove': define(
		'DELETE',
		'/v3/boards/{board_id}/assets/{asset_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			asset_id: id,
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boardComments.create': define(
		'POST',
		'/v3/boards/{board_id}/comments',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			body: z.strictObject({ text: z.string().nullable() }),
		},
		z.looseObject({ id: z.string().nullable().nullish() }),
		{ headers: ['Accept-Language'], oauth: true, bodyField: 'body' },
	),
	'boardComments.delete': define(
		'DELETE',
		'/v3/boards/{board_id}/comments/{comment_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			comment_id: id,
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boardAssetComments.create': define(
		'POST',
		'/v3/boards/{board_id}/assets/{asset_id}/comments',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			asset_id: id,
			body: z.strictObject({ Text: z.string().nullable() }),
		},
		z.looseObject({ Id: z.string().nullable().nullish() }),
		{ headers: ['Accept-Language'], oauth: true, bodyField: 'body' },
	),
	'boardAssetComments.delete': define(
		'DELETE',
		'/v3/boards/{board_id}/assets/{asset_id}/comments/{comment_id}',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
			asset_id: id,
			comment_id: id,
		},
		z.looseObject({}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'boardComments.list': define(
		'GET',
		'/v3/boards/{board_id}/comments',
		{
			'Accept-Language': z
				.string()
				.regex(/^[A-Za-z0-9,;= .*-]+$/)
				.optional(),
			board_id: id,
		},
		z.looseObject({
			comments: z
				.array(
					z.looseObject({
						created_by: z
							.looseObject({
								first_name: z.string().nullable().nullish(),
								last_name: z.string().nullable().nullish(),
							})
							.nullish(),
						date_created: z.string().nullish(),
						id: z.string().nullable().nullish(),
						permissions: z
							.looseObject({ can_delete_comment: z.boolean().nullish() })
							.nullish(),
						text: z.string().nullable().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			permissions: z
				.looseObject({ can_add_comment: z.boolean().nullish() })
				.nullish(),
		}),
		{ headers: ['Accept-Language'], oauth: true },
	),
	'generations.create': define(
		'POST',
		'/v3/ai/image-generations',
		{
			body: z.strictObject({
				prompt: z.string().min(1),
				aspect_ratio: z.enum(['1:1', '3:4', '4:3', '9:16', '16:9']).optional(),
				media_type: z.enum(['photography', 'illustration']).optional(),
				mood: z
					.enum([
						'black_and_white',
						'warm',
						'cool',
						'natural',
						'vivid',
						'dramatic',
						'bold',
					])
					.optional(),
				product_id: z.int().nullable().optional(),
				project_code: z.string().nullable().optional(),
				notes: z.string().nullable().optional(),
			}),
		},
		z.looseObject({ generation_request_id: z.string().nullable().nullish() }),
		{ bodyField: 'body' },
	),
	'generations.get': define(
		'GET',
		'/v3/ai/image-generations/{generationRequestId}',
		{ generationRequestId: id },
		z.union([
			z.looseObject({ generation_request_id: z.string().nullable().nullish() }),
			z.looseObject({
				generation_request_id: z.string().nullable().nullish(),
				seed: z.number().nullable().nullish(),
				results: z
					.array(
						z.looseObject({
							index: z.number().nullish(),
							is_blocked: z.boolean().nullish(),
							preview_urls: z
								.array(
									z.looseObject({
										preview_size: z.unknown().nullish(),
										image_url: z.unknown().nullish(),
										width: z.unknown().nullish(),
										height: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							url: z.string().nullable().nullish(),
						}),
					)
					.nullable()
					.nullish(),
				original_asset: z
					.looseObject({ id: z.string().nullable().nullish() })
					.nullish(),
			}),
		]),
		{},
	),
	'generations.listHistory': define(
		'GET',
		'/v3/ai/generation-history',
		{
			date_start: z.iso.datetime({ offset: true }).optional(),
			date_end: z.iso.datetime({ offset: true }).optional(),
			media_type: z.enum(['photography', 'illustration']).optional(),
			page_size: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).max(2147483647).optional(),
			product_ids: z.array(z.int()).optional(),
			company_generations: z.boolean().optional(),
		},
		z.looseObject({
			generations: z
				.array(
					z.looseObject({
						generation_request_id: z.string().nullable().nullish(),
						seed: z.number().nullable().nullish(),
						generation_date: z.string().nullish(),
						product_revoked_date: z.string().nullable().nullish(),
						prompt: z.string().nullable().nullish(),
						negative_prompt: z.string().nullable().nullish(),
						product_id: z.number().nullish(),
						notes: z.string().nullable().nullish(),
						project_code: z.string().nullable().nullish(),
						generation_type: z.string().nullish(),
						generation_options: z
							.looseObject({
								media_type: z.string().nullish(),
								aspect_ratio: z.string().nullable().nullish(),
								mood: z.string().nullish(),
							})
							.nullish(),
						source_generation_request: z
							.looseObject({
								source_generation_request_id: z.string().nullable().nullish(),
								source_generation_result_index: z.number().nullish(),
							})
							.nullish(),
						original_asset: z
							.looseObject({ id: z.string().nullable().nullish() })
							.nullish(),
						results: z
							.array(
								z.looseObject({
									index: z.unknown().nullish(),
									is_blocked: z.unknown().nullish(),
									preview_urls: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
						user: z
							.looseObject({
								username: z.string().nullable().nullish(),
								first_name: z.string().nullable().nullish(),
								middle_name: z.string().nullable().nullish(),
								last_name: z.string().nullable().nullish(),
							})
							.nullish(),
					}),
				)
				.nullable()
				.nullish(),
			result_count: z.number().nullish(),
		}),
		{
			query: [
				'date_start',
				'date_end',
				'media_type',
				'page_size',
				'page',
				'product_ids',
				'company_generations',
			],
		},
	),
	'generations.getHistory': define(
		'GET',
		'/v3/ai/generation-history/{generationRequestId}',
		{ generationRequestId: id },
		z.looseObject({
			generation_request_id: z.string().nullable().nullish(),
			seed: z.number().nullable().nullish(),
			generation_date: z.string().nullish(),
			product_revoked_date: z.string().nullable().nullish(),
			prompt: z.string().nullable().nullish(),
			negative_prompt: z.string().nullable().nullish(),
			product_id: z.number().nullish(),
			notes: z.string().nullable().nullish(),
			project_code: z.string().nullable().nullish(),
			generation_type: z.string().nullish(),
			generation_options: z
				.looseObject({
					media_type: z.string().nullish(),
					aspect_ratio: z.string().nullable().nullish(),
					mood: z.string().nullish(),
				})
				.nullish(),
			source_generation_request: z
				.looseObject({
					source_generation_request_id: z.string().nullable().nullish(),
					source_generation_result_index: z.number().nullish(),
				})
				.nullish(),
			original_asset: z
				.looseObject({ id: z.string().nullable().nullish() })
				.nullish(),
			results: z
				.array(
					z.looseObject({
						index: z.number().nullish(),
						is_blocked: z.boolean().nullish(),
						preview_urls: z
							.array(
								z.looseObject({
									preview_size: z.unknown().nullish(),
									image_url: z.unknown().nullish(),
									width: z.unknown().nullish(),
									height: z.unknown().nullish(),
								}),
							)
							.nullable()
							.nullish(),
					}),
				)
				.nullable()
				.nullish(),
			user: z
				.looseObject({
					username: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					middle_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'generations.listSizes': define(
		'GET',
		'/v3/ai/image-generations/{generationRequestId}/images/{index}/download-sizes',
		{ generationRequestId: id, index: z.int() },
		z.looseObject({
			download_sizes: z
				.array(
					z.looseObject({
						size_name: z.string().nullable().nullish(),
						height: z.number().nullish(),
						width: z.number().nullish(),
					}),
				)
				.nullable()
				.nullish(),
		}),
		{},
	),
} as const;
export const endpoints = {
	images: {
		getMany: operations['images.getMany'].endpoint,
		get: operations['images.get'].endpoint,
		listSameSeries: operations['images.listSameSeries'].endpoint,
		listSimilar: operations['images.listSimilar'].endpoint,
		listDownloadHistory: operations['images.listDownloadHistory'].endpoint,
		searchCreative: operations['images.searchCreative'].endpoint,
		searchEditorial: operations['images.searchEditorial'].endpoint,
		searchByImage: operations['images.searchByImage'].endpoint,
		download: operations['images.download'].endpoint,
		search: operations['images.search'].endpoint,
		match: operations['images.match'].endpoint,
	},
	artists: {
		listImages: operations['artists.listImages'].endpoint,
		listVideos: operations['artists.listVideos'].endpoint,
	},
	videos: {
		getMany: operations['videos.getMany'].endpoint,
		get: operations['videos.get'].endpoint,
		listSameSeries: operations['videos.listSameSeries'].endpoint,
		listSimilar: operations['videos.listSimilar'].endpoint,
		listDownloadHistory: operations['videos.listDownloadHistory'].endpoint,
		searchCreative: operations['videos.searchCreative'].endpoint,
		searchEditorial: operations['videos.searchEditorial'].endpoint,
		searchByImage: operations['videos.searchByImage'].endpoint,
		download: operations['videos.download'].endpoint,
	},
	events: {
		search: operations['events.search'].endpoint,
		getMany: operations['events.getMany'].endpoint,
		get: operations['events.get'].endpoint,
	},
	collections: {
		list: operations['collections.list'].endpoint,
	},
	countries: {
		list: operations['countries.list'].endpoint,
	},
	customers: {
		getCurrent: operations['customers.getCurrent'].endpoint,
	},
	downloads: {
		list: operations['downloads.list'].endpoint,
	},
	products: {
		list: operations['products.list'].endpoint,
	},
	purchasedAssets: {
		list: operations['purchasedAssets.list'].endpoint,
	},
	boards: {
		list: operations['boards.list'].endpoint,
		create: operations['boards.create'].endpoint,
		get: operations['boards.get'].endpoint,
		update: operations['boards.update'].endpoint,
		delete: operations['boards.delete'].endpoint,
	},
	boardAssets: {
		addMany: operations['boardAssets.addMany'].endpoint,
		removeMany: operations['boardAssets.removeMany'].endpoint,
		add: operations['boardAssets.add'].endpoint,
		remove: operations['boardAssets.remove'].endpoint,
	},
	boardComments: {
		create: operations['boardComments.create'].endpoint,
		delete: operations['boardComments.delete'].endpoint,
		list: operations['boardComments.list'].endpoint,
	},
	boardAssetComments: {
		create: operations['boardAssetComments.create'].endpoint,
		delete: operations['boardAssetComments.delete'].endpoint,
	},
	generations: {
		create: operations['generations.create'].endpoint,
		get: operations['generations.get'].endpoint,
		listHistory: operations['generations.listHistory'].endpoint,
		getHistory: operations['generations.getHistory'].endpoint,
		listSizes: operations['generations.listSizes'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'images.getMany': {
		input: operations['images.getMany'].input,
		output: operations['images.getMany'].output,
	},
	'images.get': {
		input: operations['images.get'].input,
		output: operations['images.get'].output,
	},
	'images.listSameSeries': {
		input: operations['images.listSameSeries'].input,
		output: operations['images.listSameSeries'].output,
	},
	'images.listSimilar': {
		input: operations['images.listSimilar'].input,
		output: operations['images.listSimilar'].output,
	},
	'images.listDownloadHistory': {
		input: operations['images.listDownloadHistory'].input,
		output: operations['images.listDownloadHistory'].output,
	},
	'artists.listImages': {
		input: operations['artists.listImages'].input,
		output: operations['artists.listImages'].output,
	},
	'images.searchCreative': {
		input: operations['images.searchCreative'].input,
		output: operations['images.searchCreative'].output,
	},
	'images.searchEditorial': {
		input: operations['images.searchEditorial'].input,
		output: operations['images.searchEditorial'].output,
	},
	'images.searchByImage': {
		input: operations['images.searchByImage'].input,
		output: operations['images.searchByImage'].output,
	},
	'images.download': {
		input: operations['images.download'].input,
		output: operations['images.download'].output,
	},
	'videos.getMany': {
		input: operations['videos.getMany'].input,
		output: operations['videos.getMany'].output,
	},
	'videos.get': {
		input: operations['videos.get'].input,
		output: operations['videos.get'].output,
	},
	'videos.listSameSeries': {
		input: operations['videos.listSameSeries'].input,
		output: operations['videos.listSameSeries'].output,
	},
	'videos.listSimilar': {
		input: operations['videos.listSimilar'].input,
		output: operations['videos.listSimilar'].output,
	},
	'videos.listDownloadHistory': {
		input: operations['videos.listDownloadHistory'].input,
		output: operations['videos.listDownloadHistory'].output,
	},
	'artists.listVideos': {
		input: operations['artists.listVideos'].input,
		output: operations['artists.listVideos'].output,
	},
	'videos.searchCreative': {
		input: operations['videos.searchCreative'].input,
		output: operations['videos.searchCreative'].output,
	},
	'videos.searchEditorial': {
		input: operations['videos.searchEditorial'].input,
		output: operations['videos.searchEditorial'].output,
	},
	'videos.searchByImage': {
		input: operations['videos.searchByImage'].input,
		output: operations['videos.searchByImage'].output,
	},
	'videos.download': {
		input: operations['videos.download'].input,
		output: operations['videos.download'].output,
	},
	'images.search': {
		input: operations['images.search'].input,
		output: operations['images.search'].output,
	},
	'events.search': {
		input: operations['events.search'].input,
		output: operations['events.search'].output,
	},
	'events.getMany': {
		input: operations['events.getMany'].input,
		output: operations['events.getMany'].output,
	},
	'events.get': {
		input: operations['events.get'].input,
		output: operations['events.get'].output,
	},
	'collections.list': {
		input: operations['collections.list'].input,
		output: operations['collections.list'].output,
	},
	'countries.list': {
		input: operations['countries.list'].input,
		output: operations['countries.list'].output,
	},
	'customers.getCurrent': {
		input: operations['customers.getCurrent'].input,
		output: operations['customers.getCurrent'].output,
	},
	'downloads.list': {
		input: operations['downloads.list'].input,
		output: operations['downloads.list'].output,
	},
	'products.list': {
		input: operations['products.list'].input,
		output: operations['products.list'].output,
	},
	'purchasedAssets.list': {
		input: operations['purchasedAssets.list'].input,
		output: operations['purchasedAssets.list'].output,
	},
	'images.match': {
		input: operations['images.match'].input,
		output: operations['images.match'].output,
	},
	'boards.list': {
		input: operations['boards.list'].input,
		output: operations['boards.list'].output,
	},
	'boards.create': {
		input: operations['boards.create'].input,
		output: operations['boards.create'].output,
	},
	'boards.get': {
		input: operations['boards.get'].input,
		output: operations['boards.get'].output,
	},
	'boards.update': {
		input: operations['boards.update'].input,
		output: operations['boards.update'].output,
	},
	'boards.delete': {
		input: operations['boards.delete'].input,
		output: operations['boards.delete'].output,
	},
	'boardAssets.addMany': {
		input: operations['boardAssets.addMany'].input,
		output: operations['boardAssets.addMany'].output,
	},
	'boardAssets.removeMany': {
		input: operations['boardAssets.removeMany'].input,
		output: operations['boardAssets.removeMany'].output,
	},
	'boardAssets.add': {
		input: operations['boardAssets.add'].input,
		output: operations['boardAssets.add'].output,
	},
	'boardAssets.remove': {
		input: operations['boardAssets.remove'].input,
		output: operations['boardAssets.remove'].output,
	},
	'boardComments.create': {
		input: operations['boardComments.create'].input,
		output: operations['boardComments.create'].output,
	},
	'boardComments.delete': {
		input: operations['boardComments.delete'].input,
		output: operations['boardComments.delete'].output,
	},
	'boardAssetComments.create': {
		input: operations['boardAssetComments.create'].input,
		output: operations['boardAssetComments.create'].output,
	},
	'boardAssetComments.delete': {
		input: operations['boardAssetComments.delete'].input,
		output: operations['boardAssetComments.delete'].output,
	},
	'boardComments.list': {
		input: operations['boardComments.list'].input,
		output: operations['boardComments.list'].output,
	},
	'generations.create': {
		input: operations['generations.create'].input,
		output: operations['generations.create'].output,
	},
	'generations.get': {
		input: operations['generations.get'].input,
		output: operations['generations.get'].output,
	},
	'generations.listHistory': {
		input: operations['generations.listHistory'].input,
		output: operations['generations.listHistory'].output,
	},
	'generations.getHistory': {
		input: operations['generations.getHistory'].input,
		output: operations['generations.getHistory'].output,
	},
	'generations.listSizes': {
		input: operations['generations.listSizes'].input,
		output: operations['generations.listSizes'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'images.getMany': {
		riskLevel: 'read',
		description:
			'Get detailed metadata for several Getty Images images by asset ID.',
	},
	'images.get': {
		riskLevel: 'read',
		description: 'Get detailed metadata for one Getty Images asset.',
	},
	'images.listSameSeries': {
		riskLevel: 'read',
		description: 'List images from the same creative series.',
	},
	'images.listSimilar': {
		riskLevel: 'read',
		description: 'List images similar to the selected asset.',
	},
	'images.listDownloadHistory': {
		riskLevel: 'read',
		description: 'List downloads for this asset by the authenticated customer.',
	},
	'artists.listImages': {
		riskLevel: 'read',
		description: 'Search for images by artist name.',
	},
	'images.searchCreative': {
		riskLevel: 'read',
		description:
			'Search Getty Images creative images. Refine results with phrase, paging, and the endpoint’s filters.',
	},
	'images.searchEditorial': {
		riskLevel: 'read',
		description:
			'Search Getty Images editorial images. Refine results with phrase, paging, and the endpoint’s filters.',
	},
	'images.searchByImage': {
		riskLevel: 'read',
		description:
			'Find creative images similar to an existing asset or a public image URL.',
	},
	'images.download': {
		riskLevel: 'destructive',
		description:
			'License and download a image using the authenticated account. This can consume a download or team credit. The plugin follows the download link internally up to 25 MiB.',
	},
	'videos.getMany': {
		riskLevel: 'read',
		description:
			'Get detailed metadata for several Getty Images videos by asset ID.',
	},
	'videos.get': {
		riskLevel: 'read',
		description: 'Get detailed metadata for one Getty Images asset.',
	},
	'videos.listSameSeries': {
		riskLevel: 'read',
		description: 'List videos from the same creative series.',
	},
	'videos.listSimilar': {
		riskLevel: 'read',
		description: 'List videos similar to the selected asset.',
	},
	'videos.listDownloadHistory': {
		riskLevel: 'read',
		description: 'List downloads for this asset by the authenticated customer.',
	},
	'artists.listVideos': {
		riskLevel: 'read',
		description: 'Search for videos by artist name.',
	},
	'videos.searchCreative': {
		riskLevel: 'read',
		description:
			'Search Getty Images creative videos. Refine results with phrase, paging, and the endpoint’s filters.',
	},
	'videos.searchEditorial': {
		riskLevel: 'read',
		description:
			'Search Getty Images editorial videos. Refine results with phrase, paging, and the endpoint’s filters.',
	},
	'videos.searchByImage': {
		riskLevel: 'read',
		description:
			'Find creative videos similar to an existing asset or a public image URL.',
	},
	'videos.download': {
		riskLevel: 'destructive',
		description:
			'License and download a video using the authenticated account. This can consume a download or team credit. The plugin follows the download link internally up to 25 MiB.',
	},
	'images.search': {
		riskLevel: 'read',
		description: 'Search both creative and editorial image libraries.',
	},
	'events.search': {
		riskLevel: 'read',
		description:
			'Search Getty Images editorial events by phrase or event filters.',
	},
	'events.getMany': {
		riskLevel: 'read',
		description:
			'Read metadata for multiple news, sports, or entertainment events.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Read an editorial event and its metadata by ID.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'List Getty Images collections available to the authenticated account.',
	},
	'countries.list': {
		riskLevel: 'read',
		description:
			'List supported countries with ISO two-letter and three-letter codes.',
	},
	'customers.getCurrent': {
		riskLevel: 'read',
		description: 'Read account information for the authenticated customer.',
	},
	'downloads.list': {
		riskLevel: 'read',
		description:
			'List previously downloaded Getty Images assets for the current customer.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List licensing products accessible to the authenticated user.',
	},
	'purchasedAssets.list': {
		riskLevel: 'read',
		description:
			'List previously purchased images and videos for the current user.',
	},
	'images.match': {
		riskLevel: 'read',
		description:
			'Find the Getty Images asset matching an externally hosted image.',
	},
	'boards.list': {
		riskLevel: 'read',
		description: 'List boards the Getty Images user participates in.',
	},
	'boards.create': {
		riskLevel: 'write',
		description: 'Create a board to organize Getty Images assets.',
	},
	'boards.get': {
		riskLevel: 'read',
		description: 'Fetch one board with its assets and metadata.',
	},
	'boards.update': {
		riskLevel: 'write',
		description: 'Update a board name and description.',
	},
	'boards.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the board and remove its contents from the collaboration view.',
	},
	'boardAssets.addMany': {
		riskLevel: 'write',
		description: 'Add one or more assets to a board.',
	},
	'boardAssets.removeMany': {
		riskLevel: 'destructive',
		description: 'Remove the specified assets from a board.',
	},
	'boardAssets.add': {
		riskLevel: 'write',
		description: 'Add a single asset to a board.',
	},
	'boardAssets.remove': {
		riskLevel: 'destructive',
		description: 'Remove a single asset from a board.',
	},
	'boardComments.create': {
		riskLevel: 'destructive',
		description: 'Post a comment visible to board collaborators.',
	},
	'boardComments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing comment from the board.',
	},
	'boardAssetComments.create': {
		riskLevel: 'destructive',
		description: 'Post a comment visible to board collaborators.',
	},
	'boardAssetComments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing comment from the board.',
	},
	'boardComments.list': {
		riskLevel: 'read',
		description: 'List comments on the specified board.',
	},
	'generations.create': {
		riskLevel: 'destructive',
		description:
			'Start generating images from a prompt. Requires an AI Generation product and can consume paid generation quota. Poll generations.get.',
	},
	'generations.get': {
		riskLevel: 'read',
		description: 'Get a pending or completed image generation by request ID.',
	},
	'generations.listHistory': {
		riskLevel: 'read',
		description:
			'Page through AI generation history for the authenticated account.',
	},
	'generations.getHistory': {
		riskLevel: 'read',
		description: 'Get the recorded history of a single image generation.',
	},
	'generations.listSizes': {
		riskLevel: 'read',
		description:
			'Read download size options for an image in a completed generation.',
	},
} as const;
