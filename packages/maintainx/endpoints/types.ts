import { z } from 'zod';

// File inputs are resolved through Corsair and transmitted as raw bytes.
export const MaintainxFileInputSchema = z.union([
	z.string().min(1),
	z
		.object({
			url: z.string().min(1),
			filename: z.string().optional(),
			contentType: z.string().optional(),
		})
		.strict(),
	z
		.object({
			base64: z.string().min(1),
			filename: z.string().optional(),
			contentType: z.string().optional(),
		})
		.strict(),
]);

const MAINTAINX_CONTENT_TYPES_0 = [
	'application/octet-stream',
	'image/jpeg',
	'image/png',
	'image/gif',
	'image/webp',
	'image/flif',
	'image/x-xcf',
	'image/x-canon-cr2',
	'image/x-canon-cr3',
	'image/tiff',
	'image/bmp',
	'image/vnd.ms-photo',
	'image/vnd.adobe.photoshop',
	'application/x-indesign',
	'application/epub+zip',
	'application/x-xpinstall',
	'application/vnd.ms-powerpoint.slideshow.macroenabled.12',
	'application/vnd.oasis.opendocument.text',
	'application/vnd.oasis.opendocument.spreadsheet',
	'application/vnd.oasis.opendocument.presentation',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'application/vnd.openxmlformats-officedocument.presentationml.presentation',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'application/vnd.openxmlformats-officedocument.presentationml.slideshow',
	'application/zip',
	'application/x-tar',
	'application/x-rar-compressed',
	'application/gzip',
	'application/x-bzip2',
	'application/x-7z-compressed',
	'application/x-apple-diskimage',
	'application/vnd.apache.arrow.file',
	'video/mp4',
	'audio/midi',
	'video/matroska',
	'video/webm',
	'video/quicktime',
	'video/vnd.avi',
	'audio/wav',
	'audio/qcelp',
	'audio/x-ms-asf',
	'video/x-ms-asf',
	'application/vnd.ms-asf',
	'video/mpeg',
	'video/3gpp',
	'audio/mpeg',
	'audio/mp4',
	'video/ogg',
	'audio/ogg',
	'audio/ogg; codecs=opus',
	'application/ogg',
	'audio/flac',
	'audio/ape',
	'audio/wavpack',
	'audio/amr',
	'application/pdf',
	'application/x-elf',
	'application/x-mach-binary',
	'application/x-msdownload',
	'application/x-shockwave-flash',
	'application/rtf',
	'application/wasm',
	'font/woff',
	'font/woff2',
	'application/vnd.ms-fontobject',
	'font/ttf',
	'font/otf',
	'font/collection',
	'image/x-icon',
	'video/x-flv',
	'application/postscript',
	'application/eps',
	'application/x-xz',
	'application/x-sqlite3',
	'application/x-nintendo-nes-rom',
	'application/x-google-chrome-extension',
	'application/vnd.ms-cab-compressed',
	'application/x-deb',
	'application/x-unix-archive',
	'application/x-rpm',
	'application/x-compress',
	'application/lzip',
	'application/x-cfb',
	'application/x-mie',
	'application/mxf',
	'video/mp2t',
	'application/x-blender',
	'image/bpg',
	'image/j2c',
	'image/jp2',
	'image/jpx',
	'image/jpm',
	'image/mj2',
	'audio/aiff',
	'application/xml',
	'application/x-mobipocket-ebook',
	'image/heif',
	'image/heif-sequence',
	'image/heic',
	'image/heic-sequence',
	'image/icns',
	'image/ktx',
	'application/dicom',
	'audio/x-musepack',
	'text/calendar',
	'text/vcard',
	'text/vtt',
	'model/gltf-binary',
	'application/vnd.tcpdump.pcap',
	'audio/x-dsf',
	'application/x-ms-shortcut',
	'application/x-ft-apple.alias',
	'audio/x-voc',
	'audio/vnd.dolby.dd-raw',
	'audio/x-m4a',
	'image/apng',
	'image/x-olympus-orf',
	'image/x-sony-arw',
	'image/x-adobe-dng',
	'image/x-nikon-nef',
	'image/x-panasonic-rw2',
	'image/x-fujifilm-raf',
	'video/x-m4v',
	'video/3gpp2',
	'application/x-esri-shape',
	'audio/aac',
	'audio/x-it',
	'audio/x-s3m',
	'audio/x-xm',
	'video/mp1s',
	'video/mp2p',
	'application/vnd.sketchup.skp',
	'image/avif',
	'application/x-lzh-compressed',
	'application/pgp-encrypted',
	'application/x-asar',
	'model/stl',
	'application/vnd.ms-htmlhelp',
	'model/3mf',
	'image/jxl',
	'application/zstd',
	'image/jls',
	'application/vnd.ms-outlook',
	'image/vnd.dwg',
	'application/vnd.apache.parquet',
	'application/java-vm',
	'application/x-arj',
	'application/x-cpio',
	'application/x-ace-compressed',
	'application/avro',
	'application/vnd.iccprofile',
	'application/x-ft-fbx',
	'application/vnd.visio',
	'application/vnd.android.package-archive',
	'application/x-ft-draco',
	'application/x-lz4',
	'application/vnd.openxmlformats-officedocument.presentationml.template',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.template',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.template',
	'application/vnd.ms-excel.template.macroenabled.12',
	'application/vnd.oasis.opendocument.text-template',
	'application/vnd.oasis.opendocument.spreadsheet-template',
	'application/vnd.oasis.opendocument.presentation-template',
	'application/vnd.oasis.opendocument.graphics',
	'application/vnd.oasis.opendocument.graphics-template',
	'application/vnd.ms-excel.sheet.macroenabled.12',
	'application/vnd.ms-word.document.macroenabled.12',
	'application/vnd.ms-word.template.macroenabled.12',
	'application/vnd.ms-powerpoint.template.macroenabled.12',
	'application/vnd.ms-powerpoint.presentation.macroenabled.12',
	'application/java-archive',
	'application/vnd.rn-realmedia',
	'application/x-spss-sav',
	'application/x-ms-regedit',
	'application/x-ft-windows-registry-hive',
	'application/x-jmp-data',
	'application/vnd.apple.keynote',
	'application/vnd.apple.numbers',
	'application/vnd.apple.pages',
	'application/x-apache-arrow',
	'application/x-lzip',
	'application/x.apple.alias',
	'application/x.ms.shortcut',
	'audio/opus',
	'audio/vnd.wave',
	'audio/x-flac',
	'video/x-matroska',
] as const;
const MAINTAINX_CONTENT_TYPES_1 = [
	'application/octet-stream',
	'image/jpeg',
	'image/png',
	'image/gif',
	'image/webp',
	'image/flif',
	'image/x-xcf',
	'image/x-canon-cr2',
	'image/x-canon-cr3',
	'image/tiff',
	'image/bmp',
	'image/vnd.ms-photo',
	'image/vnd.adobe.photoshop',
	'image/x-icon',
	'image/bpg',
	'image/j2c',
	'image/jp2',
	'image/jpx',
	'image/jpm',
	'image/mj2',
	'image/heif',
	'image/heif-sequence',
	'image/heic',
	'image/heic-sequence',
	'image/icns',
	'image/ktx',
	'image/apng',
	'image/x-olympus-orf',
	'image/x-sony-arw',
	'image/x-adobe-dng',
	'image/x-nikon-nef',
	'image/x-panasonic-rw2',
	'image/x-fujifilm-raf',
	'image/avif',
	'image/jxl',
	'image/jls',
	'image/vnd.dwg',
] as const;

export const MaintainxEndpointInputSchemas = {
	'assets.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					description: z.string().nullable().optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of teams responsible for the asset')
						.optional(),
					assetTypes: z
						.array(z.string())
						.describe('List of asset types')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset')
						.optional(),
					depreciation: z
						.object({
							id: z
								.number()
								.describe('Global ID of the asset depreciation.')
								.optional(),
							accumulatedDepreciation: z
								.number()
								.nullable()
								.describe('Accumulated depreciation of the asset.')
								.optional(),
							annualDepreciation: z
								.number()
								.nullable()
								.describe('Annual depreciation of the asset.')
								.optional(),
							depreciationStartDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset depreciation started.')
								.optional(),
							currentBookValue: z
								.number()
								.nullable()
								.describe('Current book value of the asset.')
								.optional(),
							purchasePrice: z
								.number()
								.nullable()
								.describe('Purchase price of the asset.')
								.optional(),
							purchaseDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date & time at which the asset was purchased.')
								.optional(),
							salvageValue: z
								.number()
								.nullable()
								.describe('Salvage value of the asset.')
								.optional(),
							usefulLifeYears: z
								.number()
								.nullable()
								.describe('Useful life of the asset in years.')
								.optional(),
							yearsDepreciated: z
								.number()
								.nullable()
								.describe('Years depreciated of the asset.')
								.optional(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was created.',
								)
								.optional(),
							archivedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was archived.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Depreciation information of the asset')
						.optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this asset, unique per organization.')
						.optional(),
					manufacturer: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing manufacturer. If provided, the manufacturer must be either global or belong to your organization. If not provided, the manufacturer will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the manufacturer. Required if id is not provided. When searching by name, the manufacturer must be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Manufacturer information for the asset. Set to null to clear manufacturer and model.',
						)
						.optional(),
					model: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing model. If provided, the model must be linked to the specified manufacturer and be either global or belong to your organization. If not provided, the model will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the model. Required if id is not provided. When searching by name, the model must be linked to the specified manufacturer and be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Model information for the asset. Set to null to clear model.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Assets returned')
						.optional(),
					locationId: z
						.number()
						.int()
						.describe('Will only show assets that are related to the location')
						.optional(),
					manufacturer: z
						.array(z.string())
						.describe('Filter assets by their manufacturer name')
						.optional(),
					model: z
						.array(z.string())
						.describe('Filter assets by their manufacturer model name')
						.optional(),
					'updatedAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'updatedAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					customFieldName: z
						.array(z.string())
						.describe(
							'Filter assets by custom field value. Your query parameter should be your custom field name. (ie: To filter by a custom field named "Industry" with the value "Construction", you would do this "/assets?Industry=Construction").\n                    <br><br>Adding multiple instance of the same custom field act as an <code>OR</code> and adding a different custom field act as an <code>AND</code>. (ie: To filter by a custom field named <code>Industry</code> with the value <code>Construction</code> OR <code>Transportation</code> AND the custom field <code>Manufacturer</code> with the value <code>ACME</code>, you would do this <code>/assets?Industry=Construction&Industry=Transportation&Manufacturer=ACME</code>).\n                    <br><br>If your custom field label is the same as a reserved query parameter such as <code>limit</code>, <code>sort</code>, <code>expand</code>, etc, you can add <code>__c</code> to your custom field filtering (ie: To filter by a custom field named <code>limit</code> with the value <code>ten</code>, you would do this <code>/assets?limit__c=ten</code>).\n                    <br><br>Note that your custom field needs to be created beforehand. Only number and single line text custom field types are supported.',
						)
						.optional(),
					sort: z
						.union([
							z.literal('id'),
							z.literal('createdAt'),
							z.literal('updatedAt'),
							z.literal('-id'),
							z.literal('-createdAt'),
							z.literal('-updatedAt'),
						])
						.describe(
							"Attribute on which to sort the list. (for descending order, prefix attribute with '-').",
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('barcode'),
								z.literal('team_ids'),
								z.literal('asset_types'),
								z.literal('extra_fields'),
								z.literal('vendor_ids'),
								z.literal('depreciation'),
								z.literal('status'),
								z.literal('manufacturer'),
								z.literal('model'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=barcode&expand=team_ids`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'assets.getByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.upsertByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of teams responsible for the asset')
						.optional(),
					assetTypes: z
						.array(z.string())
						.describe('List of asset types')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset')
						.optional(),
					depreciation: z
						.object({
							id: z
								.number()
								.describe('Global ID of the asset depreciation.')
								.optional(),
							accumulatedDepreciation: z
								.number()
								.nullable()
								.describe('Accumulated depreciation of the asset.')
								.optional(),
							annualDepreciation: z
								.number()
								.nullable()
								.describe('Annual depreciation of the asset.')
								.optional(),
							depreciationStartDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset depreciation started.')
								.optional(),
							currentBookValue: z
								.number()
								.nullable()
								.describe('Current book value of the asset.')
								.optional(),
							purchasePrice: z
								.number()
								.nullable()
								.describe('Purchase price of the asset.')
								.optional(),
							purchaseDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date & time at which the asset was purchased.')
								.optional(),
							salvageValue: z
								.number()
								.nullable()
								.describe('Salvage value of the asset.')
								.optional(),
							usefulLifeYears: z
								.number()
								.nullable()
								.describe('Useful life of the asset in years.')
								.optional(),
							yearsDepreciated: z
								.number()
								.nullable()
								.describe('Years depreciated of the asset.')
								.optional(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was created.',
								)
								.optional(),
							archivedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was archived.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Depreciation information of the asset')
						.optional(),
					manufacturer: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing manufacturer. If provided, the manufacturer must be either global or belong to your organization. If not provided, the manufacturer will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the manufacturer. Required if id is not provided. When searching by name, the manufacturer must be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Manufacturer information for the asset. Set to null to clear manufacturer and model.',
						)
						.optional(),
					model: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing model. If provided, the model must be linked to the specified manufacturer and be either global or belong to your organization. If not provided, the model will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the model. Required if id is not provided. When searching by name, the model must be linked to the specified manufacturer and be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Model information for the asset. Set to null to clear model.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.deleteByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of teams responsible for the asset')
						.optional(),
					assetTypes: z
						.array(z.string())
						.describe('List of asset types')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset')
						.optional(),
					depreciation: z
						.object({
							id: z
								.number()
								.describe('Global ID of the asset depreciation.')
								.optional(),
							accumulatedDepreciation: z
								.number()
								.nullable()
								.describe('Accumulated depreciation of the asset.')
								.optional(),
							annualDepreciation: z
								.number()
								.nullable()
								.describe('Annual depreciation of the asset.')
								.optional(),
							depreciationStartDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset depreciation started.')
								.optional(),
							currentBookValue: z
								.number()
								.nullable()
								.describe('Current book value of the asset.')
								.optional(),
							purchasePrice: z
								.number()
								.nullable()
								.describe('Purchase price of the asset.')
								.optional(),
							purchaseDate: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date & time at which the asset was purchased.')
								.optional(),
							salvageValue: z
								.number()
								.nullable()
								.describe('Salvage value of the asset.')
								.optional(),
							usefulLifeYears: z
								.number()
								.nullable()
								.describe('Useful life of the asset in years.')
								.optional(),
							yearsDepreciated: z
								.number()
								.nullable()
								.describe('Years depreciated of the asset.')
								.optional(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was created.',
								)
								.optional(),
							archivedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe(
									'Date & time at which the asset depreciation was archived.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Depreciation information of the asset')
						.optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this asset, unique per organization.')
						.optional(),
					manufacturer: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing manufacturer. If provided, the manufacturer must be either global or belong to your organization. If not provided, the manufacturer will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the manufacturer. Required if id is not provided. When searching by name, the manufacturer must be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Manufacturer information for the asset. Set to null to clear manufacturer and model.',
						)
						.optional(),
					model: z
						.object({
							id: z
								.number()
								.int()
								.nullable()
								.describe(
									'ID of an existing model. If provided, the model must be linked to the specified manufacturer and be either global or belong to your organization. If not provided, the model will be looked up by name.',
								)
								.optional(),
							name: z
								.string()
								.nullable()
								.describe(
									'Name of the model. Required if id is not provided. When searching by name, the model must be linked to the specified manufacturer and be either global or belong to your organization.',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Model information for the asset. Set to null to clear model.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assets.createStatus': z
		.object({
			path: z.object({ assetId: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					status: z
						.union([
							z.literal('IGNORE'),
							z.literal('OFFLINE'),
							z.literal('ONLINE'),
						])
						.describe('Asset status value.')
						.optional(),
					customStatusId: z
						.number()
						.nullable()
						.describe('Id of the custom status assigned to asset.')
						.optional(),
					downtimeType: z
						.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
						.nullable()
						.optional(),
					startedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Asset status effective start date.')
						.optional(),
					endedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Asset status effective end date.')
						.optional(),
					description: z.string().nullable().optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetStatuses.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Asset Statuses returned')
						.optional(),
					assetId: z
						.array(z.number().int())
						.describe('To filter by multiple assetId IDs: `assetIds=630`')
						.optional(),
					sort: z
						.union([
							z.literal('createdAt'),
							z.literal('updatedAt'),
							z.literal('startedAt'),
							z.literal('endedAt'),
							z.literal('-createdAt'),
							z.literal('-updatedAt'),
							z.literal('-startedAt'),
							z.literal('-endedAt'),
						])
						.describe(
							"Attribute on which to sort the list. (for descending order, prefix attribute with '-'). The default sorting key is : created_at and direction descending",
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'assetStatuses.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					status: z
						.union([
							z.literal('IGNORE'),
							z.literal('OFFLINE'),
							z.literal('ONLINE'),
						])
						.describe('Asset status value.')
						.optional(),
					customStatusId: z
						.number()
						.nullable()
						.describe('Id of the custom status assigned to asset.')
						.optional(),
					downtimeType: z
						.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
						.nullable()
						.optional(),
					startedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Asset status effective start date.')
						.optional(),
					endedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Asset status effective end date.')
						.optional(),
					description: z.string().nullable().optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetCriticalities.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Asset Criticalities returned')
						.optional(),
					label: z
						.string()
						.describe('Will only show asset importances that match the label')
						.optional(),
					level: z
						.number()
						.int()
						.describe('Will only show asset importances that match the level')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'assetCriticalities.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetCustomStatuses.createAssetCustomStatusType': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					label: z.string(),
					baseAssetStatus: z.union([
						z.literal('IGNORE'),
						z.literal('OFFLINE'),
						z.literal('ONLINE'),
					]),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetCustomStatuses.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Asset Custom Statuses returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'assetCustomStatuses.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetCustomStatuses.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ label: z.string() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'assetCustomStatuses.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'categories.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					label: z
						.string()
						.describe('Label used when displaying the category.'),
					description: z
						.string()
						.describe('Description field for additional information.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'categories.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Categories returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'categories.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'categories.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					label: z
						.string()
						.describe('Label used when displaying the category.')
						.optional(),
					description: z
						.string()
						.describe('Description field for additional information.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'categories.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'conversations.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Conversations returned')
						.optional(),
					type: z
						.array(
							z
								.union([z.literal('GROUP'), z.literal('DM'), z.literal('TEAM')])
								.describe('To filter by multiple type: `type=GROUP&type=TEAM`'),
						)
						.optional(),
					onlyNamed: z
						.boolean()
						.describe(
							'Will only show named group conversations and team conversation',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'conversations.listMembers': z
		.object({
			path: z.object({ id: z.string() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Members returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'conversations.createMessageInConversation': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					content: z.string().describe('Content of the message to post'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'versions.list': z.object({}).strict(),
	'locations.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this location, unique per organization.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Locations returned')
						.optional(),
					name: z
						.string()
						.describe(
							'Will only show locations that have a name starting with this.',
						)
						.optional(),
					customFieldName: z
						.array(z.string())
						.describe(
							'Filter locations by custom field value. Your query parameter should be your custom field name. (ie: To filter by a custom field named "Industry" with the value "Construction", you would do this "/locations?Industry=Construction").\n                    <br><br>Adding multiple instance of the same custom field act as an <code>OR</code> and adding a different custom field act as an <code>AND</code>. (ie: To filter by a custom field named <code>Industry</code> with the value <code>Construction</code> OR <code>Transportation</code> AND the custom field <code>Manufacturer</code> with the value <code>ACME</code>, you would do this <code>/locations?Industry=Construction&Industry=Transportation&Manufacturer=ACME</code>).\n                    <br><br>If your custom field label is the same as a reserved query parameter such as <code>limit</code>, <code>sort</code>, <code>expand</code>, etc, you can add <code>__c</code> to your custom field filtering (ie: To filter by a custom field named <code>limit</code> with the value <code>ten</code>, you would do this <code>/locations?limit__c=ten</code>).\n                    <br><br>Note that your custom field needs to be created beforehand. Only number and single line text custom field types are supported.',
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('extra_fields'),
								z.literal('team_ids'),
								z.literal('vendor_ids'),
								z.literal('barcode'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=extra_fields&expand=team_ids`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'locations.getByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.upsertByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.deleteByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this location, unique per organization.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'locations.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'maintenancePlans.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().describe('Name of the maintenance plan.'),
					recurrence: z
						.union([
							z.object({ type: z.literal('DAILY') }).strict(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of weeks between occurrences'),
									days: z
										.array(
											z.union([
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
												z.literal('SUNDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
								})
								.strict(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of months between occurrences'),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
								})
								.strict(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of years between occurrences'),
								})
								.strict(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe(
											'Number of seconds after the previous due date. Required for plans whose intervalStrategy is FLOATING, and rejected for any other interval strategy.',
										),
								})
								.strict(),
							z
								.object({
									type: z.literal('MONTHLY_BY_WEEKDAY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of months between occurrences'),
									weekOfMonth: z
										.union([
											z.literal('FIRST'),
											z.literal('SECOND'),
											z.literal('THIRD'),
											z.literal('FOURTH'),
											z.literal('LAST'),
										])
										.describe('Which week of the month the event will occur'),
									dayOfWeek: z
										.union([
											z.literal('SUNDAY'),
											z.literal('MONDAY'),
											z.literal('TUESDAY'),
											z.literal('WEDNESDAY'),
											z.literal('THURSDAY'),
											z.literal('FRIDAY'),
											z.literal('SATURDAY'),
										])
										.describe('Day of the week the event will occur'),
								})
								.strict(),
						])
						.describe('The recurrence schedule configuration.'),
					startDate: z
						.string()
						.datetime({ offset: true })
						.describe('The first due date for generated work orders.')
						.optional(),
					workOrderBlueprintId: z
						.number()
						.describe(
							'ID of the maintenance plan work order blueprint used to generate work orders. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
						),
					workOrderStartDatePadding: z
						.number()
						.describe(
							'Hours between the start date and due date of generated work orders. Deprecated: use workOrderStartDateOffset instead.',
						)
						.optional(),
					workOrderStartDateOffset: z
						.object({
							value: z
								.number()
								.describe(
									'The numeric value of the offset between the work order start date and the due date. Must be >= 1. Per-unit caps: HOUR <= 8760, DAY <= 365, WEEK <= 52.',
								),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the work order start date offset.'),
						})
						.strict()
						.describe(
							'Offset between the work order start date and the due date, expressed as a (value, unit) pair.',
						)
						.optional(),
					planningHorizon: z
						.object({
							value: z
								.number()
								.describe('The numeric value of the planning horizon.'),
							unit: z
								.union([
									z.literal('DAY'),
									z.literal('WEEK'),
									z.literal('MONTH'),
									z.literal('YEAR'),
								])
								.describe('The unit of the planning horizon.'),
						})
						.strict()
						.describe('How far ahead to generate work orders.'),
					triggerType: z
						.union([
							z.literal('CALENDAR'),
							z.literal('METER'),
							z.literal('CALENDAR_OR_METER'),
						])
						.describe(
							'What triggers work order generation. METER and CALENDAR_OR_METER require the meter configuration fields.',
						)
						.optional(),
					intervalStrategy: z
						.union([z.literal('FIXED'), z.literal('FLOATING')])
						.describe(
							'The interval strategy for the schedule. FLOATING requires a PERIODICALLY recurrence, and CALENDAR_OR_METER plans must use FLOATING.',
						)
						.optional(),
					meterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'Global ID of the meter driving this plan. Null unless triggerType is METER or CALENDAR_OR_METER.',
						)
						.optional(),
					meterTriggerCondition: z
						.union([z.literal('INCREASED_BY'), z.literal('DECREASED_BY')])
						.nullable()
						.describe(
							'Direction the meter must move to trigger work order generation. INCREASED_BY suits meters that climb (odometer, run hours); DECREASED_BY suits meters that fall (fuel level, coolant).',
						)
						.optional(),
					meterIntervalValue: z
						.number()
						.int()
						.nullable()
						.describe(
							"Usage cycle between work orders, in the meter's own unit.",
						)
						.optional(),
					meterHorizonValue: z
						.number()
						.int()
						.nullable()
						.describe(
							'Lead buffer, in meter units, for generating the work order before the next due value is reached.',
						)
						.optional(),
					meterNextDueValue: z
						.number()
						.int()
						.nullable()
						.describe('Meter reading at which the next work order is due.')
						.optional(),
					meterGenerationStartOffset: z
						.object({
							value: z
								.number()
								.int()
								.describe('The numeric value of the offset.'),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the meter generation start offset.'),
						})
						.strict()
						.nullable()
						.describe(
							'How far before the due date a meter-triggered work order starts, as a (value, unit) pair. Independent from workOrderStartDateOffset, which only applies to calendar triggers.',
						)
						.optional(),
					meterGenerationDueOffset: z
						.object({
							value: z
								.number()
								.int()
								.describe('The numeric value of the offset.'),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the meter generation due offset.'),
						})
						.strict()
						.nullable()
						.describe(
							'How long after the meter threshold is crossed a generated work order is due, as a (value, unit) pair.',
						)
						.optional(),
					planAssets: z
						.array(
							z
								.object({ assetId: z.number().describe('ID of the asset.') })
								.strict(),
						)
						.describe('Assets to associate with this plan.')
						.optional(),
					intervals: z
						.array(
							z
								.object({
									interval: z
										.number()
										.describe(
											"The cycle number at which this interval's blueprint is used.",
										),
									workOrderBlueprintId: z
										.number()
										.describe(
											'ID of the maintenance plan work order blueprint for this cycle. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
										),
								})
								.strict(),
						)
						.describe(
							'Multi-cycle intervals with different blueprints per cycle.',
						)
						.optional(),
					nextCycleOccurrence: z
						.number()
						.describe('Which cycle in the multi-cycle sequence comes next.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'maintenancePlans.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Maintenance Plans returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'maintenancePlans.createWorkOrderBlueprint': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string().describe('Title of the work order blueprint.'),
					description: z
						.string()
						.describe('Description of the work order blueprint.')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.describe('Estimated time in seconds to complete the work order.')
						.optional(),
					procedureBlueprintIds: z
						.array(z.number().int())
						.describe(
							'IDs of procedure blueprints to attach to the work order blueprint.',
						)
						.optional(),
					userIds: z
						.array(z.number().int())
						.describe(
							'IDs of users to assign to work orders generated from this blueprint.',
						)
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe(
							'IDs of teams to assign to work orders generated from this blueprint.',
						)
						.optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.describe('Priority of work orders generated from this blueprint.')
						.optional(),
					partsUsed: z
						.array(
							z
								.object({
									partId: z.number().int().describe('ID of the part used.'),
									quantityUsed: z
										.number()
										.int()
										.describe('Quantity of the part used.'),
								})
								.strict(),
						)
						.describe(
							'Parts used by work orders generated from this blueprint.',
						)
						.optional(),
					tagIds: z
						.array(z.number().int())
						.describe(
							'IDs of tags (categories) to associate with the work order blueprint.',
						)
						.optional(),
					vendorIds: z
						.array(z.number().int())
						.describe(
							'IDs of vendors to associate with the work order blueprint.',
						)
						.optional(),
					customFieldValues: z
						.array(
							z
								.object({
									workOrderFieldId: z
										.number()
										.int()
										.describe('ID of the work order custom field.'),
									value: z.string().describe('Value of the custom field.'),
								})
								.strict(),
						)
						.describe(
							'Custom field values for work orders generated from this blueprint.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'maintenancePlans.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'maintenancePlans.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().describe('Name of the maintenance plan.').optional(),
					recurrence: z
						.union([
							z.object({ type: z.literal('DAILY') }).strict(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of weeks between occurrences'),
									days: z
										.array(
											z.union([
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
												z.literal('SUNDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
								})
								.strict(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of months between occurrences'),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
								})
								.strict(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of years between occurrences'),
								})
								.strict(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe(
											'Number of seconds after the previous due date. Required for plans whose intervalStrategy is FLOATING, and rejected for any other interval strategy.',
										),
								})
								.strict(),
							z
								.object({
									type: z.literal('MONTHLY_BY_WEEKDAY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of months between occurrences'),
									weekOfMonth: z
										.union([
											z.literal('FIRST'),
											z.literal('SECOND'),
											z.literal('THIRD'),
											z.literal('FOURTH'),
											z.literal('LAST'),
										])
										.describe('Which week of the month the event will occur'),
									dayOfWeek: z
										.union([
											z.literal('SUNDAY'),
											z.literal('MONDAY'),
											z.literal('TUESDAY'),
											z.literal('WEDNESDAY'),
											z.literal('THURSDAY'),
											z.literal('FRIDAY'),
											z.literal('SATURDAY'),
										])
										.describe('Day of the week the event will occur'),
								})
								.strict(),
						])
						.describe('The recurrence schedule configuration.')
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.describe('The first due date for generated work orders.')
						.optional(),
					workOrderBlueprintId: z
						.number()
						.describe(
							'ID of the maintenance plan work order blueprint used to generate work orders. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
						)
						.optional(),
					workOrderStartDatePadding: z
						.number()
						.describe(
							'Hours between the start date and due date of generated work orders. Deprecated: use workOrderStartDateOffset instead.',
						)
						.optional(),
					workOrderStartDateOffset: z
						.object({
							value: z
								.number()
								.describe(
									'The numeric value of the offset between the work order start date and the due date. Must be >= 1. Per-unit caps: HOUR <= 8760, DAY <= 365, WEEK <= 52.',
								),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the work order start date offset.'),
						})
						.strict()
						.describe(
							'Offset between the work order start date and the due date, expressed as a (value, unit) pair.',
						)
						.optional(),
					planningHorizon: z
						.object({
							value: z
								.number()
								.describe('The numeric value of the planning horizon.'),
							unit: z
								.union([
									z.literal('DAY'),
									z.literal('WEEK'),
									z.literal('MONTH'),
									z.literal('YEAR'),
								])
								.describe('The unit of the planning horizon.'),
						})
						.strict()
						.describe('How far ahead to generate work orders.')
						.optional(),
					triggerType: z
						.union([
							z.literal('CALENDAR'),
							z.literal('METER'),
							z.literal('CALENDAR_OR_METER'),
						])
						.describe(
							"What triggers work order generation. Immutable after creation - the plan's current value is accepted, a different value is rejected. To use a different schedule type, create a new plan and archive this one.",
						)
						.optional(),
					intervalStrategy: z
						.union([z.literal('FIXED'), z.literal('FLOATING')])
						.describe(
							"The interval strategy for the schedule. Immutable after creation - the plan's current value is accepted, a different value is rejected. To use a different schedule behavior, create a new plan and archive this one.",
						)
						.optional(),
					meterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'Global ID of the meter driving this plan. Null unless triggerType is METER or CALENDAR_OR_METER.',
						)
						.optional(),
					meterTriggerCondition: z
						.union([z.literal('INCREASED_BY'), z.literal('DECREASED_BY')])
						.nullable()
						.describe(
							'Direction the meter must move to trigger work order generation. INCREASED_BY suits meters that climb (odometer, run hours); DECREASED_BY suits meters that fall (fuel level, coolant).',
						)
						.optional(),
					meterIntervalValue: z
						.number()
						.int()
						.nullable()
						.describe(
							"Usage cycle between work orders, in the meter's own unit.",
						)
						.optional(),
					meterHorizonValue: z
						.number()
						.int()
						.nullable()
						.describe(
							'Lead buffer, in meter units, for generating the work order before the next due value is reached.',
						)
						.optional(),
					meterNextDueValue: z
						.number()
						.int()
						.nullable()
						.describe('Meter reading at which the next work order is due.')
						.optional(),
					meterGenerationStartOffset: z
						.object({
							value: z
								.number()
								.int()
								.describe('The numeric value of the offset.'),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the meter generation start offset.'),
						})
						.strict()
						.nullable()
						.describe(
							'How far before the due date a meter-triggered work order starts, as a (value, unit) pair. Independent from workOrderStartDateOffset, which only applies to calendar triggers.',
						)
						.optional(),
					meterGenerationDueOffset: z
						.object({
							value: z
								.number()
								.int()
								.describe('The numeric value of the offset.'),
							unit: z
								.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
								.describe('The unit of the meter generation due offset.'),
						})
						.strict()
						.nullable()
						.describe(
							'How long after the meter threshold is crossed a generated work order is due, as a (value, unit) pair.',
						)
						.optional(),
					nextWorkOrderToGenerateDueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Override the due date of the next work order to be generated.',
						)
						.optional(),
					addedPlanAssets: z
						.array(
							z
								.object({ assetId: z.number().describe('ID of the asset.') })
								.strict(),
						)
						.describe('Assets to add to this plan.')
						.optional(),
					removedPlanAssetIds: z
						.array(z.number())
						.describe('IDs of plan-asset associations to remove.')
						.optional(),
					addedUpdatedIntervals: z
						.array(
							z
								.object({
									id: z
										.number()
										.describe(
											'ID of an existing interval to update. Omit to create a new one.',
										)
										.optional(),
									interval: z
										.number()
										.describe(
											"The cycle number at which this interval's blueprint is used.",
										),
									workOrderBlueprintId: z
										.number()
										.describe(
											'ID of the maintenance plan work order blueprint for this cycle. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
										),
								})
								.strict(),
						)
						.describe('Intervals to add or update.')
						.optional(),
					removedIntervalIds: z
						.array(z.number())
						.describe('IDs of intervals to remove.')
						.optional(),
					nextCycleOccurrence: z
						.number()
						.nullable()
						.describe('Which cycle in the multi-cycle sequence comes next.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'maintenancePlans.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterReadings.batchCreateMeterReadings': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.array(
					z
						.object({
							meterId: z.number().describe('Global ID of the meter.'),
							value: z
								.number()
								.describe('The reading value given by the meter.'),
							readingDate: z
								.string()
								.nullable()
								.describe(
									'Date at which the meter was read. This date can be set in the past, but cannot be further than 3 days for IoT meters.',
								)
								.optional(),
						})
						.strict(),
				)
				.max(100),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterReadings.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meters.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().describe('Name of the meters'),
					description: z
						.string()
						.nullable()
						.describe('Description of the meter')
						.optional(),
					measurementType: z
						.union([
							z.literal('MANUAL'),
							z.literal('IOT_DEVICE'),
							z.literal('AUTOMATED_SENSOR'),
						])
						.describe(
							'Represents the Type of meter. <br><br><code>Manual</code>: They are made to be used in the MaintainX app and to retain manually entered values and are limited to 10 distinct readings creation requests per 24 hours over REST API. Batched readings requests only count as one toward the rate limit. <br><br><code>Automated</code>: (Enterprise Plan) Automated meters store high frequency readings sent from integrations and have normal rate limiting. <br><br>~~<code>IoT Device</code>~~: IoT Device meters are deprecated and should no longer be used in the future. Creating an IoT Device meter will mimic automated meters in terms of behavior to avoid breaking changes.',
						)
						.optional(),
					readingFrequency: z
						.union([
							z
								.object({
									type: z.literal('SECONDLY'),
									interval: z
										.number()
										.int()
										.min(10)
										.describe(
											'Number of seconds between readings. Minimum 10s for IOT_DEVICE, 86400s for MANUAL',
										)
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MINUTLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of minutes between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('HOURLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of hours between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('DAILY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of days between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between readings')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(12)
										.describe('Number of months between readings')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between readings')
										.optional(),
								})
								.strict()
								.nullable(),
						])
						.nullable()
						.describe(
							'Expected reading frequency of the meter. Mostly useful for manual meters.',
						)
						.optional(),
					unit: z
						.string()
						.describe(
							'Measurement unit for the readings. Any string is accepted. However, if applicable, we recommed you to use the following units as it may carry extra functionality: <br><ul> \n            <li>Distance:\n              <ul>\n                <li><code>Miles</code></li><li><code>Feet</code></li><li><code>Inches</code></li><li><code>Kilometers</code></li><li><code>Meters</code></li><li><code>Centimeters</code></li><li><code>Millimeters</code></li>\n              </ul>\n            </li>\n            <li>Volume:\n              <ul>\n                <li><code>Gallons</code></li><li><code>Liters</code></li><li><code>Milliliters</code></li><li><code>Cubic Meters</code></li>\n              </ul>\n            </li>\n            <li>Temperature:\n              <ul>\n                <li><code>Celsius</code></li><li><code>Fahrenheit</code></li><li><code>Kelvin</code></li>\n              </ul>\n            </li>\n            <li>Other:\n              <ul>\n                <li><code>Hours</code></li><li><code>Cycles</code></li><li><code>Kilograms</code></li><li><code>Grams</code></li><li><code>dBm</code></li><li><code>Nm</code></li>\n              </ul>\n            </li>\n            <li>Velocity:\n              <ul>\n                <li><code>MetersPerSecond</code></li><li><code>InchesPerSecond</code></li><li><code>MillimetersPerSecond</code></li>\n              </ul>\n            </li>\n            <li>Acceleration:\n              <ul>\n                <li><code>G-Force</code></li><li><code>MetersPerSecondSquared</code></li><li><code>FeetPerSecondSquared</code></li>\n              </ul>\n            </li>\n            <li>Electrical:\n              <ul>\n                <li><code>Volts</code></li><li><code>Amps</code></li>\n              </ul>\n            </li>\n            <li>Flow:\n              <ul>\n                <li><code>UsGallonPerMinute</code></li><li><code>LiterPerMinute</code></li><li><code>LiterPerSecond</code></li><li><code>CubicMeterPerHour</code></li><li><code>CubicMeterPerSecond</code></li><li><code>MGD</code></li><li><code>BPD</code></li><li><code>CubicFootPerMinute</code></li><li><code>ACFM</code></li><li><code>SCFM</code></li>\n              </ul>\n            </li>\n            <li>Pressure:\n              <ul>\n                <li><code>PSI</code></li><li><code>PoundForcePerSquareInch</code></li><li><code>Bar</code></li><li><code>Kilopascal</code></li><li><code>Megapascal</code></li>\n              </ul>\n            </li>\n      </ul>',
						),
					assetId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the asset tied to the meter')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location tied to the meter')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meters.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Meters returned')
						.optional(),
					measurementType: z
						.union([
							z.literal('MANUAL'),
							z.literal('IOT_DEVICE'),
							z.literal('AUTOMATED_SENSOR'),
						])
						.describe('The measurement type of the meter to filter by')
						.optional(),
					assets: z
						.array(z.number().int())
						.describe(
							'To filter by multiple asset IDs: `assets=123&assets=456`',
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('asset'),
								z.literal('location'),
								z.literal('last_reading'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=asset&expand=location`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'meters.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('asset'),
								z.literal('location'),
								z.literal('last_reading'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=asset&expand=location`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meters.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					assetId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the asset tied to the meter')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location tied to the meter')
						.optional(),
					description: z
						.string()
						.nullable()
						.describe('Description of the meter')
						.optional(),
					name: z.string().describe('Name of the meters').optional(),
					readingFrequency: z
						.union([
							z
								.object({
									type: z.literal('SECONDLY'),
									interval: z
										.number()
										.int()
										.min(10)
										.describe(
											'Number of seconds between readings. Minimum 10s for IOT_DEVICE, 86400s for MANUAL',
										)
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MINUTLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of minutes between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('HOURLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of hours between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('DAILY'),
									interval: z
										.number()
										.int()
										.min(1)
										.describe('Number of days between readings')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between readings')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(12)
										.describe('Number of months between readings')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between readings')
										.optional(),
								})
								.strict()
								.nullable(),
						])
						.nullable()
						.describe(
							'Expected reading frequency of the meter. Mostly useful for manual meters.',
						)
						.optional(),
					unit: z
						.string()
						.describe(
							'Measurement unit for the readings. Any string is accepted. However, if applicable, we recommed you to use the following units as it may carry extra functionality: <br><ul> \n            <li>Distance:\n              <ul>\n                <li><code>Miles</code></li><li><code>Feet</code></li><li><code>Inches</code></li><li><code>Kilometers</code></li><li><code>Meters</code></li><li><code>Centimeters</code></li><li><code>Millimeters</code></li>\n              </ul>\n            </li>\n            <li>Volume:\n              <ul>\n                <li><code>Gallons</code></li><li><code>Liters</code></li><li><code>Milliliters</code></li><li><code>Cubic Meters</code></li>\n              </ul>\n            </li>\n            <li>Temperature:\n              <ul>\n                <li><code>Celsius</code></li><li><code>Fahrenheit</code></li><li><code>Kelvin</code></li>\n              </ul>\n            </li>\n            <li>Other:\n              <ul>\n                <li><code>Hours</code></li><li><code>Cycles</code></li><li><code>Kilograms</code></li><li><code>Grams</code></li><li><code>dBm</code></li><li><code>Nm</code></li>\n              </ul>\n            </li>\n            <li>Velocity:\n              <ul>\n                <li><code>MetersPerSecond</code></li><li><code>InchesPerSecond</code></li><li><code>MillimetersPerSecond</code></li>\n              </ul>\n            </li>\n            <li>Acceleration:\n              <ul>\n                <li><code>G-Force</code></li><li><code>MetersPerSecondSquared</code></li><li><code>FeetPerSecondSquared</code></li>\n              </ul>\n            </li>\n            <li>Electrical:\n              <ul>\n                <li><code>Volts</code></li><li><code>Amps</code></li>\n              </ul>\n            </li>\n            <li>Flow:\n              <ul>\n                <li><code>UsGallonPerMinute</code></li><li><code>LiterPerMinute</code></li><li><code>LiterPerSecond</code></li><li><code>CubicMeterPerHour</code></li><li><code>CubicMeterPerSecond</code></li><li><code>MGD</code></li><li><code>BPD</code></li><li><code>CubicFootPerMinute</code></li><li><code>ACFM</code></li><li><code>SCFM</code></li>\n              </ul>\n            </li>\n            <li>Pressure:\n              <ul>\n                <li><code>PSI</code></li><li><code>PoundForcePerSquareInch</code></li><li><code>Bar</code></li><li><code>Kilopascal</code></li><li><code>Megapascal</code></li>\n              </ul>\n            </li>\n      </ul>',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meters.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					meterTrigger: z
						.object({
							meterId: z.number().int(),
							workOrderTemplateId: z
								.number()
								.int()
								.describe(
									'Id of an existing work order template. Once this is set, the `workOrderTemplate` object will completely be ignored in favour of the work order template associated with the id. NOTE: If this is set, the name of the meter trigger will match the name of the linked work order template.',
								)
								.optional(),
							amount: z.number(),
							condition: z.union([
								z.literal('DECREMENTED_BY'),
								z.literal('INCREMENTED_BY'),
								z.literal('IS_EQUAL'),
								z.literal('IS_GREATER'),
								z.literal('IS_LESS'),
								z.literal('INCREMENTED_BY_BASED_ON_LAST_READING'),
								z.literal('DECREMENTED_BY_BASED_ON_LAST_READING'),
							]),
							dataPoints: z
								.object({
									numerator: z
										.number()
										.int()
										.describe(
											'The number of data points out of "denominator" data points to trigger. E.g: 3 points out of 5 must be in a triggering state',
										),
									denominator: z
										.number()
										.int()
										.describe(
											'The window of points where the condition gets checked',
										),
								})
								.strict()
								.optional(),
							description: z.string().optional(),
							minDateForProcessing: z
								.string()
								.datetime({ offset: true })
								.describe('Date that the trigger will start to be active')
								.optional(),
							name: z.string().describe('Name of the trigger'),
							nextTriggerValue: z
								.number()
								.describe('Can be set to override the first trigger value')
								.optional(),
							period: z
								.number()
								.int()
								.nullable()
								.describe(
									'Window in seconds where the data points can be checked',
								)
								.optional(),
						})
						.strict(),
					workOrderTemplate: z
						.object({
							procedureTemplateId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the procedure template used')
								.optional(),
							saveProcedureAsTemplate: z
								.boolean()
								.nullable()
								.describe(
									'Save the procedure in data as a new procedure template',
								)
								.optional(),
							title: z
								.string()
								.describe(
									"Title of the work order that will be generated. Use the meter trigger's name instead. If both `workOrderTemplate.title` and `meterTrigger.name` are provided, `meterTrigger.name` will be used.",
								)
								.optional(),
							data: z
								.object({
									assetId: z.number().int().nullable().optional(),
									assigneeIds: z
										.array(z.number())
										.describe('Users IDs assigned to the template')
										.optional(),
									description: z.string().nullable().optional(),
									dueDate: z
										.object({
											type: z.literal('OFFSET').optional(),
											offset: z.number().optional(),
										})
										.strict()
										.nullable()
										.optional(),
									locationId: z
										.number()
										.int()
										.nullable()
										.describe(
											'Global ID of the location assigned to the work order',
										)
										.optional(),
									partsUsed: z
										.array(
											z
												.object({
													partId: z
														.number()
														.int()
														.describe('Global ID of the part')
														.optional(),
													quantityUsed: z
														.number()
														.int()
														.describe('Quantity used in the work order.')
														.optional(),
													locationId: z
														.number()
														.int()
														.nullable()
														.describe('Global ID of the location of the part')
														.optional(),
													copyOnRecurring: z
														.union([
															z.literal('NoCopy'),
															z.literal('Copy'),
															z.literal('Default'),
														])
														.describe(
															'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
														)
														.optional(),
												})
												.strict(),
										)
										.nullable()
										.optional(),
									priority: z
										.union([
											z.literal('NONE'),
											z.literal('LOW'),
											z.literal('MEDIUM'),
											z.literal('HIGH'),
										])
										.optional(),
									procedure: z
										.object({
											id: z
												.number()
												.describe(
													"You should favor 'procedureTemplateId' to attach a procedure template.",
												)
												.optional(),
											title: z.string().describe('Title of the procedure'),
											fields: z
												.array(
													z
														.object({
															label: z.string(),
															type: z.union([
																z.literal('NUMBER'),
																z.literal('AMOUNT'),
																z.literal('TEXT'),
																z.literal('UNSUPPORTED'),
																z.literal('HEADING'),
																z.literal('FILE'),
																z.literal('SIGNATURE'),
																z.literal('MULTIPLE_CHOICE'),
																z.literal('INSPECTION_CHECK'),
																z.literal('YES_NO_NA'),
																z.literal('CHECKBOX'),
																z.literal('CHECKLIST'),
																z.literal('METER'),
																z.literal('DATE'),
																z.literal('CYCLE_COUNT'),
															]),
															description: z.string().nullable().optional(),
															choices: z.array(z.string()).optional(),
															urls: z
																.array(
																	z
																		.object({
																			label: z
																				.string()
																				.describe('Label of the url')
																				.optional(),
																			link: z.string().describe('Link'),
																		})
																		.strict(),
																)
																.optional(),
															meterId: z
																.number()
																.nullable()
																.describe('Id of the meter')
																.optional(),
															isDateAndTime: z
																.boolean()
																.describe(
																	'Indicate if a DATE field also contains the time',
																)
																.optional(),
															index: z
																.number()
																.describe('Order which the row is displayed')
																.optional(),
														})
														.strict(),
												)
												.describe('Steps of a procedure'),
										})
										.strict()
										.nullable()
										.optional(),
									tagsIds: z
										.array(z.number())
										.describe('Categories IDs')
										.optional(),
									teamIds: z.array(z.number()).describe('Teams IDs').optional(),
									title: z
										.string()
										.describe(
											'Use the `title` field at the root level. If both `title` and `data.title` are provided, `title` will be used.',
										)
										.optional(),
									vendorIds: z
										.array(z.number())
										.describe('Vendor IDs')
										.optional(),
								})
								.strict()
								.optional(),
						})
						.strict()
						.optional(),
				})
				.strict()
				.describe('The meter triger data'),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Meter Triggers returned')
						.optional(),
					meters: z
						.array(z.number().int())
						.describe(
							'To filter by multiple meter IDs: `meters=630&meters=634`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'meterTriggers.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z.array(z.literal('work_order_template')).optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					meterTrigger: z
						.object({
							meterId: z.number().int().optional(),
							workOrderTemplateId: z
								.number()
								.int()
								.describe(
									'Id of an existing work order template. NOTE: If this changes, the name of the meter trigger will also changed to match the name of the linked work order template.',
								)
								.optional(),
							amount: z.number().optional(),
							condition: z
								.union([
									z.literal('DECREMENTED_BY'),
									z.literal('INCREMENTED_BY'),
									z.literal('IS_EQUAL'),
									z.literal('IS_GREATER'),
									z.literal('IS_LESS'),
									z.literal('INCREMENTED_BY_BASED_ON_LAST_READING'),
									z.literal('DECREMENTED_BY_BASED_ON_LAST_READING'),
								])
								.optional(),
							dataPoints: z
								.object({
									numerator: z
										.number()
										.int()
										.describe(
											'The number of data points out of "denominator" data points to trigger. E.g: 3 points out of 5 must be in a triggering state',
										),
									denominator: z
										.number()
										.int()
										.describe(
											'The window of points where the condition gets checked',
										),
								})
								.strict()
								.optional(),
							description: z.string().optional(),
							minDateForProcessing: z
								.string()
								.datetime({ offset: true })
								.describe('Date that the trigger will start to be active')
								.optional(),
							name: z.string().describe('Name of the trigger').optional(),
							nextTriggerValue: z
								.number()
								.describe('Can be set to override the first trigger value')
								.optional(),
							period: z
								.number()
								.int()
								.nullable()
								.describe(
									'Window in seconds where the data points can be checked',
								)
								.optional(),
						})
						.strict()
						.optional(),
				})
				.strict()
				.describe('The meter trigger update data'),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.updateWorkOrderTemplatesThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.updateWorkOrderTemplate': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					procedureTemplateId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the procedure template used')
						.optional(),
					saveProcedureAsTemplate: z
						.boolean()
						.nullable()
						.describe('Save the procedure in data as a new procedure template')
						.optional(),
					title: z
						.string()
						.describe(
							"Title of the work order that will be generated. Same string for meter trigger's name. Setting this will also set the corresponding meter's trigger name.",
						)
						.optional(),
					data: z
						.object({
							assetId: z.number().int().nullable().optional(),
							assigneeIds: z
								.array(z.number())
								.describe('Users IDs assigned to the template')
								.optional(),
							description: z.string().nullable().optional(),
							dueDate: z
								.object({
									type: z.literal('OFFSET').optional(),
									offset: z.number().optional(),
								})
								.strict()
								.nullable()
								.optional(),
							locationId: z
								.number()
								.int()
								.nullable()
								.describe(
									'Global ID of the location assigned to the work order',
								)
								.optional(),
							partsUsed: z
								.array(
									z
										.object({
											partId: z
												.number()
												.int()
												.describe('Global ID of the part')
												.optional(),
											quantityUsed: z
												.number()
												.int()
												.describe('Quantity used in the work order.')
												.optional(),
											locationId: z
												.number()
												.int()
												.nullable()
												.describe('Global ID of the location of the part')
												.optional(),
											copyOnRecurring: z
												.union([
													z.literal('NoCopy'),
													z.literal('Copy'),
													z.literal('Default'),
												])
												.describe(
													'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
												)
												.optional(),
										})
										.strict(),
								)
								.nullable()
								.optional(),
							priority: z
								.union([
									z.literal('NONE'),
									z.literal('LOW'),
									z.literal('MEDIUM'),
									z.literal('HIGH'),
								])
								.optional(),
							procedure: z
								.object({
									id: z
										.number()
										.describe(
											"You should favor 'procedureTemplateId' to attach a procedure template.",
										)
										.optional(),
									title: z.string().describe('Title of the procedure'),
									fields: z
										.array(
											z
												.object({
													label: z.string(),
													type: z.union([
														z.literal('NUMBER'),
														z.literal('AMOUNT'),
														z.literal('TEXT'),
														z.literal('UNSUPPORTED'),
														z.literal('HEADING'),
														z.literal('FILE'),
														z.literal('SIGNATURE'),
														z.literal('MULTIPLE_CHOICE'),
														z.literal('INSPECTION_CHECK'),
														z.literal('YES_NO_NA'),
														z.literal('CHECKBOX'),
														z.literal('CHECKLIST'),
														z.literal('METER'),
														z.literal('DATE'),
														z.literal('CYCLE_COUNT'),
													]),
													description: z.string().nullable().optional(),
													choices: z.array(z.string()).optional(),
													urls: z
														.array(
															z
																.object({
																	label: z
																		.string()
																		.describe('Label of the url')
																		.optional(),
																	link: z.string().describe('Link'),
																})
																.strict(),
														)
														.optional(),
													meterId: z
														.number()
														.nullable()
														.describe('Id of the meter')
														.optional(),
													isDateAndTime: z
														.boolean()
														.describe(
															'Indicate if a DATE field also contains the time',
														)
														.optional(),
													index: z
														.number()
														.describe('Order which the row is displayed')
														.optional(),
												})
												.strict(),
										)
										.describe('Steps of a procedure'),
								})
								.strict()
								.nullable()
								.optional(),
							tagsIds: z
								.array(z.number())
								.describe('Categories IDs')
								.optional(),
							teamIds: z.array(z.number()).describe('Teams IDs').optional(),
							title: z
								.string()
								.describe(
									'Use the `title` field at the root level. If both `title` and `data.title` are provided, `title` will be used.',
								)
								.optional(),
							vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
						})
						.strict()
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.updateWorkOrderTemplateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'meterTriggers.removeWorkOrderTemplateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'manufacturers.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Manufacturers returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'manufacturers.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({ name: z.string().describe('Manufacturer name.') })
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'manufacturers.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'manufacturers.listModels': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Models returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'manufacturers.createModel': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().describe('Model name.'),
					manufacturerId: z
						.number()
						.int()
						.describe('Manufacturer ID the model belongs to.'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'manufacturers.getModel': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'organizations.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Organizations returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					description: z.string().nullable().optional(),
					area: z
						.string()
						.nullable()
						.describe(
							'Area of the part. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent.',
						)
						.optional(),
					unitCost: z
						.number()
						.int()
						.nullable()
						.describe('Cost in cents. For example, for $1.20, put 120.')
						.optional(),
					availableQuantity: z
						.number()
						.int()
						.describe(
							'Total quantity currently in stock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent.',
						)
						.optional(),
					minimumQuantity: z
						.number()
						.int()
						.describe(
							'Total minimum quantity before you should restock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent.',
						)
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the location where the part is located. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent.',
						)
						.optional(),
					locations: z
						.array(
							z
								.object({
									locationId: z
										.number()
										.int()
										.describe('ID of the location where the part is located'),
									availableQuantity: z
										.number()
										.int()
										.describe('Quantity currently in stock')
										.optional(),
									minimumQuantity: z
										.number()
										.int()
										.nullable()
										.describe('Minimum quantity before you should restock')
										.optional(),
									maximumQuantity: z
										.number()
										.int()
										.nullable()
										.describe(
											'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
										)
										.optional(),
									area: z.string().nullable().optional(),
								})
								.strict(),
						)
						.describe(
							'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, and area within each location.',
						)
						.optional(),
					partTypes: z
						.array(z.string())
						.describe('List of part types')
						.optional(),
					assetIds: z
						.array(z.number().int())
						.describe('List of asset IDs')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team IDs in charge of the part')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
						)
						.optional(),
					vendors: z
						.array(
							z
								.object({
									vendorId: z
										.number()
										.int()
										.describe('Id of the vendor')
										.optional(),
									partNumber: z
										.string()
										.describe('Part number given to the part by this vendor')
										.optional(),
								})
								.strict(),
						)
						.describe('List of vendors of the part')
						.optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this part, unique per organization.')
						.optional(),
					vendorIds: z
						.array(z.number().int())
						.describe(
							'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Parts returned')
						.optional(),
					partNumber: z
						.array(z.string())
						.describe(
							'Will only show parts that have a vendor with this part number associated to them.',
						)
						.optional(),
					'updatedAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'updatedAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					customFieldName: z
						.array(z.string())
						.describe(
							'Filter parts by custom field value. Your query parameter should be your custom field name. (ie: To filter by a custom field named "Industry" with the value "Construction", you would do this "/parts?Industry=Construction").\n                    <br><br>Adding multiple instance of the same custom field act as an <code>OR</code> and adding a different custom field act as an <code>AND</code>. (ie: To filter by a custom field named <code>Industry</code> with the value <code>Construction</code> OR <code>Transportation</code> AND the custom field <code>Manufacturer</code> with the value <code>ACME</code>, you would do this <code>/parts?Industry=Construction&Industry=Transportation&Manufacturer=ACME</code>).\n                    <br><br>If your custom field label is the same as a reserved query parameter such as <code>limit</code>, <code>sort</code>, <code>expand</code>, etc, you can add <code>__c</code> to your custom field filtering (ie: To filter by a custom field named <code>limit</code> with the value <code>ten</code>, you would do this <code>/parts?limit__c=ten</code>).\n                    <br><br>Note that your custom field needs to be created beforehand. Only number and single line text custom field types are supported.',
						)
						.optional(),
					sort: z
						.union([
							z.literal('id'),
							z.literal('createdAt'),
							z.literal('updatedAt'),
							z.literal('-id'),
							z.literal('-createdAt'),
							z.literal('-updatedAt'),
						])
						.describe(
							"Attribute on which to sort the list. (for descending order, prefix attribute with '-').",
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('extra_fields'),
								z.literal('vendors'),
								z.literal('asset_ids'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=extra_fields&expand=vendors`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'parts.getByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.upsertByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					area: z
						.string()
						.nullable()
						.describe(
							'Area of the part. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					unitCost: z
						.number()
						.int()
						.nullable()
						.describe('Cost in cents. For example, for $1.20, put 120.')
						.optional(),
					availableQuantity: z
						.number()
						.int()
						.describe(
							'Total quantity currently in stock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					minimumQuantity: z
						.number()
						.int()
						.describe(
							'Total minimum quantity before you should restock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the location where the part is located. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					partTypes: z
						.array(z.string())
						.describe('List of part types')
						.optional(),
					assetIds: z
						.array(z.number().int())
						.describe('List of asset IDs')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team IDs in charge of the part')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
						)
						.optional(),
					vendors: z
						.array(
							z
								.object({
									vendorId: z
										.number()
										.int()
										.describe('Id of the vendor')
										.optional(),
									partNumber: z
										.string()
										.describe('Part number given to the part by this vendor')
										.optional(),
								})
								.strict(),
						)
						.describe('List of vendors of the part')
						.optional(),
					vendorIds: z
						.array(z.number().int())
						.describe(
							'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
						)
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the part was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the part was last updated. This doesn't include comments",
						)
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the part was deleted')
						.optional(),
					locations: z
						.object({
							addedUpdated: z
								.array(
									z
										.object({
											locationId: z
												.number()
												.int()
												.describe(
													'ID of the location where the part is located',
												),
											availableQuantity: z
												.number()
												.int()
												.describe('Quantity currently in stock')
												.optional(),
											minimumQuantity: z
												.number()
												.int()
												.nullable()
												.describe('Minimum quantity before you should restock')
												.optional(),
											maximumQuantity: z
												.number()
												.int()
												.nullable()
												.describe(
													'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
												)
												.optional(),
											area: z.string().nullable().optional(),
										})
										.strict(),
								)
								.describe('List of locations to add or update')
								.optional(),
							removedLocationIds: z
								.array(z.number().int())
								.describe('List of location IDs to remove from the part')
								.optional(),
						})
						.strict()
						.describe('List of locations to add, update or remove.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.deleteByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					area: z
						.string()
						.nullable()
						.describe(
							'Area of the part. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					unitCost: z
						.number()
						.int()
						.nullable()
						.describe('Cost in cents. For example, for $1.20, put 120.')
						.optional(),
					availableQuantity: z
						.number()
						.int()
						.describe(
							'Total quantity currently in stock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					minimumQuantity: z
						.number()
						.int()
						.describe(
							'Total minimum quantity before you should restock. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					barcode: z
						.string()
						.nullable()
						.describe('String encoded barcode')
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the location where the part is located. Deprecated: Use new field inside `locations`. Will cause error if both fields are sent. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
						)
						.optional(),
					partTypes: z
						.array(z.string())
						.describe('List of part types')
						.optional(),
					assetIds: z
						.array(z.number().int())
						.describe('List of asset IDs')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team IDs in charge of the part')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
						)
						.optional(),
					vendors: z
						.array(
							z
								.object({
									vendorId: z
										.number()
										.int()
										.describe('Id of the vendor')
										.optional(),
									partNumber: z
										.string()
										.describe('Part number given to the part by this vendor')
										.optional(),
								})
								.strict(),
						)
						.describe('List of vendors of the part')
						.optional(),
					externalId: z
						.string()
						.nullable()
						.describe('External ID for this part, unique per organization.')
						.optional(),
					vendorIds: z
						.array(z.number().int())
						.describe(
							'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
						)
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the part was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the part was last updated. This doesn't include comments",
						)
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the part was deleted')
						.optional(),
					locations: z
						.object({
							addedUpdated: z
								.array(
									z
										.object({
											locationId: z
												.number()
												.int()
												.describe(
													'ID of the location where the part is located',
												),
											availableQuantity: z
												.number()
												.int()
												.describe('Quantity currently in stock')
												.optional(),
											minimumQuantity: z
												.number()
												.int()
												.nullable()
												.describe('Minimum quantity before you should restock')
												.optional(),
											maximumQuantity: z
												.number()
												.int()
												.nullable()
												.describe(
													'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
												)
												.optional(),
											area: z.string().nullable().optional(),
										})
										.strict(),
								)
								.describe('List of locations to add or update')
								.optional(),
							removedLocationIds: z
								.array(z.number().int())
								.describe('List of location IDs to remove from the part')
								.optional(),
						})
						.strict()
						.describe('List of locations to add, update or remove.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'parts.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'partTransferRequests.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					quantityRequested: z
						.number()
						.int()
						.describe('Quantity of parts requested for transfer.'),
					sourcePartId: z
						.number()
						.int()
						.describe(
							'ID of the part that belongs to the organization receiving the request. (Sending stocks)',
						),
					destinationPartId: z
						.number()
						.int()
						.describe(
							'ID of the part that belongs to the organization performing the request. (Receiving stocks)',
						),
					requestMessage: z
						.string()
						.nullable()
						.describe(
							'Message to give context surrounding the part transfer request.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'partTransferRequests.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Part Transfer Requests returned')
						.optional(),
					statuses: z
						.array(
							z.union([
								z.literal('APPROVED'),
								z.literal('CANCELED'),
								z.literal('COMPLETED'),
								z.literal('DECLINED'),
								z.literal('PENDING'),
							]),
						)
						.describe(
							'To filter by multiple status: `status=APPROVED&status=DECLINED`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'partTransferRequests.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'partTransferRequests.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					status: z
						.union([
							z.literal('APPROVED'),
							z.literal('CANCELED'),
							z.literal('COMPLETED'),
							z.literal('DECLINED'),
							z.literal('PENDING'),
						])
						.describe('Status of the part transfer request.'),
					responseMessage: z
						.string()
						.nullable()
						.describe(
							'Message to give context surrounding the transfer of the part transfer request.',
						)
						.optional(),
					sourceLocationId: z
						.number()
						.int()
						.describe(
							'ID of the location in the organization from which parts were transferred. (Sending stocks)',
						)
						.optional(),
					destinationLocations: z
						.array(
							z
								.object({
									locationId: z
										.number()
										.int()
										.describe(
											'ID of the location in the organization where the part is being received. (Receiving stocks)',
										)
										.optional(),
									quantity: z
										.number()
										.int()
										.describe('Quantity of parts received.'),
								})
								.strict(),
						)
						.describe(
							'Locations into which the transferred parts were received. (Receiving stocks)',
						)
						.optional(),
					quantity: z
						.number()
						.int()
						.nullable()
						.describe('Quantity to update for the relevant status.')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					note: z
						.string()
						.nullable()
						.describe('Notes left for Purchase Orders')
						.optional(),
					dueDate: z
						.string()
						.nullable()
						.describe('Due date of Purchase Order')
						.optional(),
					vendorId: z
						.number()
						.nullable()
						.describe(
							'ID of vendor that this Purchase Order is associated with',
						),
					overrideNumber: z
						.string()
						.nullable()
						.describe('Custom number/identifier for Purchase Order')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the Purchase Order was deleted')
						.optional(),
					vendorContactIds: z
						.array(z.number())
						.describe('List of vendor contact IDs in the Purchase Order')
						.optional(),
					shippingAddress: z
						.object({
							city: z.string(),
							country: z.string(),
							postalCode: z.string(),
							state: z.string(),
							street: z.string(),
							label: z
								.string()
								.nullable()
								.describe(
									'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Shipping address in the Purchase Order')
						.optional(),
					shippingAddressId: z
						.number()
						.nullable()
						.describe('Shipping address Id in the Purchase Order')
						.optional(),
					billingAddress: z
						.object({
							city: z.string(),
							country: z.string(),
							postalCode: z.string(),
							state: z.string(),
							street: z.string(),
							label: z
								.string()
								.nullable()
								.describe(
									'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Billing address in the Purchase Order')
						.optional(),
					billingAddressId: z
						.number()
						.nullable()
						.describe('Billing address Id in the Purchase Order')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
						)
						.optional(),
					items: z
						.array(
							z
								.object({
									partId: z
										.number()
										.nullable()
										.describe('ID of the part this item is related to')
										.optional(),
									name: z.string().nullable().optional(),
									partNumber: z.string().nullable().optional(),
									price: z
										.number()
										.nullable()
										.describe('Total price of items in cents')
										.optional(),
									quantityOrdered: z
										.number()
										.describe(
											'Represent the amount of units for this item that were ordered in the purchase order.',
										),
									quantityReceived: z
										.number()
										.nullable()
										.describe(
											'Represents the total amount of this specific item that has been received to date.',
										)
										.optional(),
									unitCost: z
										.number()
										.nullable()
										.describe('Price of a single item in cents')
										.optional(),
									extraFields: z
										.record(z.string(), z.string())
										.describe(
											'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
										)
										.optional(),
									lineExtraFields: z
										.record(z.string(), z.string())
										.describe(
											'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
										)
										.optional(),
								})
								.strict(),
						)
						.describe('List of items in the Purchase Order'),
					costs: z
						.array(
							z
								.object({
									name: z.string().describe('Description of the cost'),
									type: z
										.union([
											z.literal('AMOUNT_NON_TAXABLE'),
											z.literal('AMOUNT_TAXABLE'),
											z.literal('PERCENT_TAXABLE'),
										])
										.describe(
											'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
										),
									amount: z.number(),
								})
								.strict(),
						)
						.describe('List of costs in the Purchase Order')
						.optional(),
					title: z
						.string()
						.nullable()
						.describe(
							'Title of the Purchase Order. Will be ignored if organization setting for custom purchase order titles is disabled.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Purchase Orders returned')
						.optional(),
					'updatedAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'updatedAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					customFieldName: z
						.array(z.string())
						.describe(
							'Filter purchase orders by custom field value. Your query parameter should be your custom field name. (ie: To filter by a custom field named "Industry" with the value "Construction", you would do this "/purchaseorders?Industry=Construction").\n                    <br><br>Adding multiple instance of the same custom field act as an <code>OR</code> and adding a different custom field act as an <code>AND</code>. (ie: To filter by a custom field named <code>Industry</code> with the value <code>Construction</code> OR <code>Transportation</code> AND the custom field <code>Manufacturer</code> with the value <code>ACME</code>, you would do this <code>/purchaseorders?Industry=Construction&Industry=Transportation&Manufacturer=ACME</code>).\n                    <br><br>If your custom field label is the same as a reserved query parameter such as <code>limit</code>, <code>sort</code>, <code>expand</code>, etc, you can add <code>__c</code> to your custom field filtering (ie: To filter by a custom field named <code>limit</code> with the value <code>ten</code>, you would do this <code>/purchaseorders?limit__c=ten</code>).\n                    <br><br>Note that your custom field needs to be created beforehand. Only number and single line text custom field types are supported.',
						)
						.optional(),
					statuses: z
						.array(
							z
								.union([
									z.literal('APPROVED'),
									z.literal('CANCELED'),
									z.literal('COMPLETED'),
									z.literal('DECLINED'),
									z.literal('PARTIALLY_FULFILLED'),
									z.literal('PENDING'),
									z.literal('REQUESTED'),
								])
								.describe('Status of the Purchase Order.'),
						)
						.describe(
							'To filter by multiple statuses: `statuses=APPROVED&statuses=COMPLETED`',
						)
						.optional(),
					statusesV2: z
						.array(
							z
								.union([
									z.literal('APPROVED'),
									z.literal('CANCELED'),
									z.literal('COMPLETED'),
									z.literal('DECLINED'),
									z.literal('FULFILLED'),
									z.literal('PARTIALLY_FULFILLED'),
									z.literal('PENDING'),
									z.literal('REQUESTED'),
								])
								.describe('Status of the Purchase Order.'),
						)
						.describe(
							'To filter by multiple statusesV2: `statusesV2=APPROVED&statusesV2=COMPLETED`',
						)
						.optional(),
					sort: z
						.union([
							z.literal('id'),
							z.literal('createdAt'),
							z.literal('updatedAt'),
							z.literal('-id'),
							z.literal('-createdAt'),
							z.literal('-updatedAt'),
						])
						.describe(
							"Attribute on which to sort the list. (for descending order, prefix attribute with '-').",
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'purchaseOrders.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.update': z
		.object({
			path: z.object({ id: z.number() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					note: z
						.string()
						.nullable()
						.describe('Notes left for Purchase Orders')
						.optional(),
					reviewNote: z
						.string()
						.nullable()
						.describe(
							'Notes to be left for changes to be made when sending a Purchase Order for revision',
						)
						.optional(),
					status: z
						.string()
						.nullable()
						.describe(
							'Please use the [PATCH /purchaseorders/{id}/status](#tag/Purchase-Orders/paths/~1purchaseorders~1{id}~1status/patch) endpoint instead.',
						)
						.optional(),
					dueDate: z
						.string()
						.nullable()
						.describe('Due date of Purchase Order')
						.optional(),
					vendorId: z
						.number()
						.nullable()
						.describe(
							'ID of vendor that this Purchase Order is associated with',
						)
						.optional(),
					overrideNumber: z
						.string()
						.nullable()
						.describe('Custom number/identifier for Purchase Order')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the Purchase Order was deleted')
						.optional(),
					costs: z
						.array(
							z
								.object({
									id: z.number().describe('ID of the cost').optional(),
									name: z.string().describe('Description of the cost'),
									type: z
										.union([
											z.literal('AMOUNT_NON_TAXABLE'),
											z.literal('AMOUNT_TAXABLE'),
											z.literal('PERCENT_TAXABLE'),
										])
										.describe(
											'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
										),
									amount: z.number(),
								})
								.strict(),
						)
						.describe('List of costs in the Purchase Order')
						.optional(),
					vendorContactIds: z
						.array(z.number())
						.describe('List of vendor contact IDs in the Purchase Order')
						.optional(),
					shippingAddress: z
						.object({
							city: z.string(),
							country: z.string(),
							postalCode: z.string(),
							state: z.string(),
							street: z.string(),
							label: z
								.string()
								.nullable()
								.describe(
									'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Shipping address in the Purchase Order')
						.optional(),
					shippingAddressId: z
						.number()
						.nullable()
						.describe('Shipping address Id in the Purchase Order')
						.optional(),
					billingAddress: z
						.object({
							city: z.string(),
							country: z.string(),
							postalCode: z.string(),
							state: z.string(),
							street: z.string(),
							label: z
								.string()
								.nullable()
								.describe(
									'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
								)
								.optional(),
						})
						.strict()
						.nullable()
						.describe('Billing address in the Purchase Order')
						.optional(),
					billingAddressId: z
						.number()
						.nullable()
						.describe('Billing address Id in the Purchase Order')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
						)
						.optional(),
					items: z
						.array(
							z
								.object({
									id: z.number().describe('ID of the item').optional(),
									partId: z
										.number()
										.nullable()
										.describe('ID of the part this item is related to')
										.optional(),
									name: z.string().nullable().optional(),
									partNumber: z.string().nullable().optional(),
									price: z
										.number()
										.nullable()
										.describe('Total price of items in cents')
										.optional(),
									quantityOrdered: z
										.number()
										.describe(
											'Represent the amount of units for this item that were ordered in the purchase order.',
										),
									unitCost: z
										.number()
										.nullable()
										.describe('Price of a single item in cents')
										.optional(),
									extraFields: z
										.record(z.string(), z.string())
										.describe(
											'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
										)
										.optional(),
									lineExtraFields: z
										.record(z.string(), z.string())
										.describe(
											'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
										)
										.optional(),
									quantityReceived: z
										.number()
										.nullable()
										.describe(
											'Represents the total amount of this specific item that has been received to date.',
										)
										.optional(),
								})
								.strict(),
						)
						.describe('List of items in the Purchase Order')
						.optional(),
					title: z
						.string()
						.nullable()
						.describe(
							'Title of the Purchase Order. Will be ignored if organization setting for custom purchase order titles is disabled.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.createCommentOnPurchaseOrder': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					content: z.string().describe('Content of the comment to post'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.listComments': z
		.object({
			path: z.object({ id: z.string() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Comments returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.sendAsEmail': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					emails: z
						.array(z.string())
						.nullable()
						.describe('Emails to send the Purchase Order to')
						.optional(),
					emailsCC: z
						.array(z.string())
						.nullable()
						.describe(
							'Emails to send the Purchase Order to as a carbon copy (CC)',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.fulfillFulfillment': z
		.object({
			path: z.object({ id: z.number() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					items: z
						.array(
							z.union([
								z
									.object({
										id: z.number().describe('ID of the item'),
										unitCost: z
											.number()
											.describe('Price of a single item in cents')
											.optional(),
										fulfillments: z.array(
											z
												.object({
													id: z
														.number()
														.describe('ID of the item fulfillment')
														.optional(),
													locationId: z
														.number()
														.describe('ID of the location')
														.optional(),
													quantityReceived: z
														.number()
														.describe('Quantity of the item in this location'),
													isLegacy: z
														.boolean()
														.describe(
															'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
														)
														.optional(),
												})
												.strict(),
										),
									})
									.strict(),
								z
									.object({
										quantityReceived: z
											.number()
											.describe(
												'Quantity received for this specific item that has been received to date. Using this field will disable multi-location part on your organization. See https://help.getmaintainx.com/multi-location-parts#integration-issues-with-multi-location-parts for more information.',
											),
										id: z.number().describe('ID of the item'),
										unitCost: z
											.number()
											.describe('Price of a single item in cents')
											.optional(),
									})
									.strict(),
							]),
						)
						.describe('List of items in the Purchase Order'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.updateStatus': z
		.object({
			path: z.object({ id: z.number() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					status: z
						.union([
							z.literal('APPROVED'),
							z.literal('CANCELED'),
							z.literal('COMPLETED'),
							z.literal('DECLINED'),
							z.literal('FULFILLED'),
							z.literal('PARTIALLY_FULFILLED'),
							z.literal('PENDING'),
						])
						.describe(
							"Here is a list of valid status transitions:\n| Current Status       | Allowed Transitions                       | Description                                           |\n|---------------------|------------------------------------------|-------------------------------------------------------|\n| `REQUESTED`         | `CANCELED` `DECLINED` `PENDING`          | Initial state when PO is first created                |\n| `PENDING`           | `APPROVED` `CANCELED` `DECLINED`         | PO is awaiting approval                               |\n| `DECLINED`          | `CANCELED` `PENDING`                     | PO was rejected and needs revision                    |\n| `APPROVED`          | `CANCELED` or start receiving items      | PO is approved and items can be received              |\n| `PARTIALLY_FULFILLED`| `COMPLETED`                             | Some items have been received                         |\n| `CANCELED`          | None                                     | PO has been canceled and cannot be modified           |\n| `COMPLETED`         | `PARTIALLY_FULFILLED`                    | All items have been received                          |\n\n*Notes*:\n- Status changes trigger notifications to relevant users and vendors\n- You can subscribe to status changes using [webhooks](#tag/Subscriptions-and-Webhooks)\n- The `DECLINED` status is displayed as 'Rejected' in the application interface\n- Moving to `PARTIALLY_FULFILLED` happens automatically when items are received\n- Use the optional `reviewNote` field to provide feedback when declining a purchase order",
						),
					reviewNote: z
						.string()
						.nullable()
						.describe(
							'Notes to be left for changes to be made when sending a Purchase Order for revision',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'purchaseOrders.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplates.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string(),
					fields: z.array(
						z
							.object({
								label: z.string(),
								type: z.union([
									z.literal('NUMBER'),
									z.literal('AMOUNT'),
									z.literal('TEXT'),
									z.literal('UNSUPPORTED'),
									z.literal('HEADING'),
									z.literal('FILE'),
									z.literal('SIGNATURE'),
									z.literal('MULTIPLE_CHOICE'),
									z.literal('INSPECTION_CHECK'),
									z.literal('YES_NO_NA'),
									z.literal('CHECKBOX'),
									z.literal('CHECKLIST'),
									z.literal('METER'),
									z.literal('DATE'),
									z.literal('CYCLE_COUNT'),
								]),
								description: z.string().nullable().optional(),
								choices: z.array(z.string()).optional(),
								urls: z
									.array(
										z
											.object({
												label: z
													.string()
													.describe('Label of the url')
													.optional(),
												link: z.string().describe('Link'),
											})
											.strict(),
									)
									.optional(),
								meterId: z
									.number()
									.nullable()
									.describe('Id of the meter')
									.optional(),
								isDateAndTime: z
									.boolean()
									.describe('Indicate if a DATE field also contains the time')
									.optional(),
								index: z
									.number()
									.describe('Order which the row is displayed')
									.optional(),
							})
							.strict(),
					),
				})
				.strict()
				.describe('The procedure template data'),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplates.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Procedure Templates returned')
						.optional(),
					expand: z.array(z.literal('rows')).optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'procedureTemplates.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ expand: z.array(z.literal('rows')).optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplates.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z
						.string()
						.describe('Title of the procedure template')
						.optional(),
					description: z
						.string()
						.nullable()
						.describe('Description of the procedure template')
						.optional(),
					fields: z
						.array(
							z.union([
								z
									.object({
										label: z.string(),
										type: z.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										]),
										description: z.string().nullable().optional(),
										choices: z.array(z.string()).optional(),
										urls: z
											.array(
												z
													.object({
														label: z
															.string()
															.describe('Label of the url')
															.optional(),
														link: z.string().describe('Link'),
													})
													.strict(),
											)
											.optional(),
										meterId: z
											.number()
											.nullable()
											.describe('Id of the meter')
											.optional(),
										isDateAndTime: z
											.boolean()
											.describe(
												'Indicate if a DATE field also contains the time',
											)
											.optional(),
										index: z
											.number()
											.describe('Order which the row is displayed')
											.optional(),
									})
									.strict()
									.describe('Adds a new row to the template'),
								z
									.object({
										id: z.number().describe('Id of an existing row'),
										label: z.string().optional(),
										type: z
											.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											])
											.optional(),
										description: z.string().nullable().optional(),
										choices: z.array(z.string()).optional(),
										urls: z
											.array(
												z
													.object({
														label: z
															.string()
															.describe('Label of the url')
															.optional(),
														link: z.string().describe('Link'),
													})
													.strict(),
											)
											.optional(),
										meterId: z
											.number()
											.nullable()
											.describe('Id of the meter')
											.optional(),
										isDateAndTime: z
											.boolean()
											.describe(
												'Indicate if a DATE field also contains the time',
											)
											.optional(),
										index: z
											.number()
											.describe('Order which the row is displayed')
											.optional(),
									})
									.strict()
									.describe('Modify existing rows of the template'),
							]),
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplates.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplateRows.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					label: z.string().optional(),
					type: z
						.union([
							z.literal('NUMBER'),
							z.literal('AMOUNT'),
							z.literal('TEXT'),
							z.literal('UNSUPPORTED'),
							z.literal('HEADING'),
							z.literal('FILE'),
							z.literal('SIGNATURE'),
							z.literal('MULTIPLE_CHOICE'),
							z.literal('INSPECTION_CHECK'),
							z.literal('YES_NO_NA'),
							z.literal('CHECKBOX'),
							z.literal('CHECKLIST'),
							z.literal('METER'),
							z.literal('DATE'),
							z.literal('CYCLE_COUNT'),
						])
						.optional(),
					description: z.string().nullable().optional(),
					choices: z.array(z.string()).optional(),
					urls: z
						.array(
							z
								.object({
									label: z.string().describe('Label of the url').optional(),
									link: z.string().describe('Link'),
								})
								.strict(),
						)
						.optional(),
					meterId: z.number().nullable().describe('Id of the meter').optional(),
					isDateAndTime: z
						.boolean()
						.describe('Indicate if a DATE field also contains the time')
						.optional(),
					index: z
						.number()
						.describe('Order which the row is displayed')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplateRows.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplateRows.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'procedureTemplateRows.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'subscriptionsWebhooks.createSubscription': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.union([
				z
					.object({
						type: z
							.literal('API_TOKEN_CREATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('API_TOKEN_REVOKED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('ASSET_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe('If true, the webhook will receive the Asset data')
									.optional(),
								onlySerializeFilteredProperties: z
									.boolean()
									.describe(
										'If true and serializeEntity is also set to true, only the filtered properties will be returned on update.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfAssetProperties: z
									.array(
										z.union([
											z.literal('ASSET_TYPES'),
											z.literal('BARCODE'),
											z.literal('DESCRIPTION'),
											z.literal('EXTRA_FIELDS'),
											z.literal('LOCATION'),
											z.literal('NAME'),
											z.literal('PARENT'),
											z.literal('TEAMS'),
											z.literal('VENDORS'),
										]),
									)
									.describe(
										'Properties that will trigger the webhook. <br>*If no properties are selected, the webhook will be triggered for every change',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('ASSET_STATUS_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						filters: z
							.object({
								oneOfAssetStatusTypes: z
									.array(
										z.union([
											z.literal('IGNORE'),
											z.literal('OFFLINE'),
											z.literal('ONLINE'),
										]),
									)
									.describe('Asset status types that will trigger the webhook')
									.optional(),
								oneOfCustomAssetStatusesIds: z
									.array(z.number())
									.describe('Custom status ids that will trigger the webhook')
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('CONNECTOR_TOKEN_REVOKED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('CUSTOMER_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('DATA_EXPORT_INITIATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('INVITE_LINK_ARCHIVED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('INVITE_LINK_CREATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('INVITE_LINK_UPDATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('LOCATION_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('METER_TRIGGER_STATE_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						filters: z
							.object({
								oneOfStates: z
									.array(
										z.union([
											z.literal('INACTIVE'),
											z.literal('INSUFFICIENT_DATA'),
											z.literal('PENDING'),
											z.literal('STABLE'),
											z.literal('TRIGGERED'),
										]),
									)
									.describe('States that will trigger the webhook.')
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_ASSET')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe('If true, the webhook will receive the Asset data')
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_CATEGORY_ON_WORK_ORDER')
							.describe('Type of event subscribed to'),
						url: z.string(),
						filters: z
							.object({
								oneOfCategories: z
									.array(
										z.union([
											z.string().describe('Category name'),
											z.number().int().describe('Global ID of a category'),
										]),
									)
									.describe(
										'At least one of those categories should be on the work order to trigger the webhook.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_COMMENT_ON_WORK_ORDER')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_CUSTOMER')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_LOCATION')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z.literal('NEW_PART').describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe('If true, the webhook will receive the Part data')
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_PURCHASE_ORDER')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the Purchase Order data',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_WORK_REQUEST')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_SLASH_COMMAND')
							.describe('Type of event subscribed to'),
						url: z.string(),
						filters: z
							.object({
								command: z
									.string()
									.describe(
										'Specify the required keyword to trigger the Webhook.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_VENDOR')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('NEW_WORK_ORDER')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the Work Order data',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PART_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe('If true, the webhook will receive the part data')
									.optional(),
								onlySerializeFilteredProperties: z
									.boolean()
									.describe(
										'If true and serializeEntity is also set to true, only the filtered properties will be returned on update.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfPartProperties: z
									.array(
										z.union([
											z.literal('AREA'),
											z.literal('ASSETS'),
											z.literal('AVAILABLE_QUANTITY'),
											z.literal('BARCODE'),
											z.literal('DESCRIPTION'),
											z.literal('EXTRA_FIELDS'),
											z.literal('LOCATION'),
											z.literal('LOCATIONS'),
											z.literal('MAXIMUM_QUANTITY'),
											z.literal('MINIMUM_QUANTITY'),
											z.literal('NAME'),
											z.literal('PART_TYPES'),
											z.literal('TEAMS'),
											z.literal('UNIT_COST'),
											z.literal('VENDORS'),
										]),
									)
									.describe(
										'Properties that will trigger the webhook. <br>*If no properties are selected, the webhook will be triggered on every change',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PART_DELETE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe('If true, the webhook will receive the part data')
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PART_QUANTITY_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PART_TRANSFER')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PURCHASE_ORDER_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the purchase order data',
									)
									.optional(),
								onlySerializeFilteredProperties: z
									.boolean()
									.describe(
										'If true and serializeEntity is also set to true, only the filtered properties will be returned on update.',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfPurchaseOrderProperties: z
									.array(
										z.union([
											z.literal('ATTACHMENTS'),
											z.literal('BILLING_ADDRESS'),
											z.literal('COSTS'),
											z.literal('DUE_DATE'),
											z.literal('EXTRA_FIELDS'),
											z.literal('ITEMS'),
											z.literal('NOTE'),
											z.literal('OVERRIDE_NUMBER'),
											z.literal('SHIPPING_ADDRESS'),
											z.literal('STATUS'),
											z.literal('TITLE'),
											z.literal('VENDOR'),
											z.literal('VENDOR_CONTACTS'),
										]),
									)
									.describe(
										'Properties that will trigger the webhook. <br>*If no properties are selected, the webhook will be triggered on every changes',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('PURCHASE_ORDER_STATUS_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializePurchaseOrder: z
									.boolean()
									.describe(
										'If true, the webhook will receive the purchase order data',
									)
									.optional(),
								omitSendToVendorPopup: z
									.boolean()
									.describe(
										'If true, if the state change was done from the UI, the UI will not prompt the user to send the purchase order to the vendor. It will be assumed that the webhook took care of it.',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfStatuses: z
									.array(
										z.union([
											z.literal('APPROVED'),
											z.literal('CANCELED'),
											z.literal('COMPLETED'),
											z.literal('DECLINED'),
											z.literal('FULFILLED'),
											z.literal('PARTIALLY_FULFILLED'),
											z.literal('PENDING'),
											z.literal('REQUESTED'),
										]),
									)
									.describe('Statuses that will trigger the webhook')
									.optional(),
								vendors: z
									.array(z.number())
									.describe('Vendors id that will trigger the webhook')
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('ROLE_ARCHIVED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('ROLE_CREATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('ROLE_UPDATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('SSO_CONFIG_CHANGED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_ACTIVATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_INVITED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_LOGIN_FAILURE')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_LOGIN_SUCCESS')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_LOGOUT')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_PERMISSIONS_CHANGED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_REMOVED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_ROLE_CHANGED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('USER_SESSION_REVOKED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WEBHOOK_ARCHIVED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WEBHOOK_CREATED')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_ORDER_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the work order data',
									)
									.optional(),
								onlySerializeFilteredProperties: z
									.boolean()
									.describe(
										'If true and serializeEntity is also set to true, only the filtered properties will be returned on update.',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfProperties: z
									.array(
										z.union([
											z.literal('ASSET'),
											z.literal('ASSIGNEES'),
											z.literal('CATEGORIES'),
											z.literal('COSTS'),
											z.literal('CUSTOMER'),
											z.literal('DESCRIPTION'),
											z.literal('DUE_DATE'),
											z.literal('ESTIMATED_TIME'),
											z.literal('EXTRA_FIELDS'),
											z.literal('LOCATION'),
											z.literal('PARTS'),
											z.literal('PRIORITY'),
											z.literal('START_DATE'),
											z.literal('TEAMS'),
											z.literal('TITLE'),
											z.literal('VENDORS'),
										]),
									)
									.describe(
										'Properties that will trigger the webhook. <br>*If no properties are selected, the webhook will be triggered on every changes',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_ORDER_DELETE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the work order data',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_ORDER_OVERDUE')
							.describe('Type of event subscribed to'),
						url: z.string(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_ORDER_PART_STATUS_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the work order data',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfPartStatuses: z
									.array(
										z.union([
											z.literal('no_parts'),
											z.literal('assigned'),
											z.literal('reserved'),
											z.literal('kitted'),
											z.literal('staged'),
											z.literal('issued'),
										]),
									)
									.describe(
										'Part status that will trigger the webhook. If empty or omitted, triggers for all part status changes.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_ORDER_STATUS_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						options: z
							.object({
								serializeEntity: z
									.boolean()
									.describe(
										'If true, the webhook will receive the work order data',
									)
									.optional(),
								includeOAuthTokensInPayload: z
									.boolean()
									.describe(
										'If true, the webhook request will carry the OAuth access token of the user whose action triggered the webhook in an `Authorization: Bearer <token>` header, so the delivery can be forwarded to an endpoint that expects that token. The token is never included in the body. Warning: this token can be sensitive and should only be sent to a trusted destination. Only available when OIDC login is enabled for the organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible options')
							.optional(),
						filters: z
							.object({
								oneOfStatuses: z
									.array(
										z.union([
											z.literal('OPEN'),
											z.literal('IN_PROGRESS'),
											z.literal('ON_HOLD'),
											z.literal('DONE'),
											z.literal('CANCELED'),
											z.literal('SKIPPED'),
										]),
									)
									.describe(
										'Statuses that will trigger the webhook.<br> Note, that `"CANCELED"` and `"SKIPPED"` statuses are only available if this feature is enabled in your organization.',
									)
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z
							.literal('WORK_REQUEST_STATUS_CHANGE')
							.describe('Type of event subscribed to'),
						url: z.string(),
						filters: z
							.object({
								oneOfStatuses: z
									.array(
										z.union([
											z.literal('APPROVED'),
											z.literal('DONE'),
											z.literal('REJECTED'),
										]),
									)
									.describe('Statuses that will trigger the webhook.')
									.optional(),
							})
							.strict()
							.describe('Possible filters.')
							.optional(),
					})
					.strict(),
			]),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'subscriptionsWebhooks.getSubscription': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'subscriptionsWebhooks.updateSubscription': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					type: z
						.union([
							z.literal('API_TOKEN_CREATED'),
							z.literal('API_TOKEN_REVOKED'),
							z.literal('ASSET_CHANGE'),
							z.literal('ASSET_STATUS_CHANGE'),
							z.literal('CONNECTOR_TOKEN_REVOKED'),
							z.literal('CUSTOMER_CHANGE'),
							z.literal('DATA_EXPORT_INITIATED'),
							z.literal('INVITE_LINK_ARCHIVED'),
							z.literal('INVITE_LINK_CREATED'),
							z.literal('INVITE_LINK_UPDATED'),
							z.literal('LOCATION_CHANGE'),
							z.literal('METER_TRIGGER_STATE_CHANGE'),
							z.literal('NEW_ASSET'),
							z.literal('NEW_CATEGORY_ON_WORK_ORDER'),
							z.literal('NEW_COMMENT_ON_WORK_ORDER'),
							z.literal('NEW_CUSTOMER'),
							z.literal('NEW_LOCATION'),
							z.literal('NEW_PART'),
							z.literal('NEW_PURCHASE_ORDER'),
							z.literal('NEW_SLASH_COMMAND'),
							z.literal('NEW_VENDOR'),
							z.literal('NEW_WORK_ORDER'),
							z.literal('NEW_WORK_REQUEST'),
							z.literal('PART_CHANGE'),
							z.literal('PART_DELETE'),
							z.literal('PART_QUANTITY_CHANGE'),
							z.literal('PART_TRANSFER'),
							z.literal('PURCHASE_ORDER_CHANGE'),
							z.literal('PURCHASE_ORDER_STATUS_CHANGE'),
							z.literal('ROLE_ARCHIVED'),
							z.literal('ROLE_CREATED'),
							z.literal('ROLE_UPDATED'),
							z.literal('SSO_CONFIG_CHANGED'),
							z.literal('USER_ACTIVATED'),
							z.literal('USER_INVITED'),
							z.literal('USER_LOGIN_FAILURE'),
							z.literal('USER_LOGIN_SUCCESS'),
							z.literal('USER_LOGOUT'),
							z.literal('USER_PERMISSIONS_CHANGED'),
							z.literal('USER_REMOVED'),
							z.literal('USER_ROLE_CHANGED'),
							z.literal('USER_SESSION_REVOKED'),
							z.literal('WEBHOOK_ARCHIVED'),
							z.literal('WEBHOOK_CREATED'),
							z.literal('WORK_ORDER_CHANGE'),
							z.literal('WORK_ORDER_DELETE'),
							z.literal('WORK_ORDER_OVERDUE'),
							z.literal('WORK_ORDER_PART_STATUS_CHANGE'),
							z.literal('WORK_ORDER_STATUS_CHANGE'),
							z.literal('WORK_REQUEST_STATUS_CHANGE'),
						])
						.describe('Type of event subscribed to')
						.optional(),
					url: z.string().optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'subscriptionsWebhooks.removeSubscription': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'subscriptionsWebhooks.getSecretInformation': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					description: z.string().optional(),
					assetIds: z
						.array(z.number().int())
						.describe('List of asset IDs that the team is responsible for')
						.optional(),
					locationIds: z
						.array(z.number().int())
						.describe('List of location where the team is operating')
						.optional(),
					memberIds: z
						.array(z.number().int())
						.describe('List of user IDs that are part of the team')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Teams returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'teams.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().optional(),
					locationIds: z
						.array(z.number().int())
						.describe('List of location where the team is operating')
						.optional(),
					assetIds: z
						.array(z.number().int())
						.describe('List of asset IDs that the team is responsible for')
						.optional(),
					membersCount: z
						.number()
						.int()
						.describe('Number of team members')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.addUserToTeam': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					id: z.number().int().describe('Global ID of the user'),
					teamRole: z
						.union([z.literal('ADMIN'), z.literal('MEMBER')])
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.listMembers': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Members returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.updateMember': z
		.object({
			path: z
				.object({ teamId: z.number().int(), userId: z.number().int() })
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					teamRole: z
						.union([z.literal('ADMIN'), z.literal('MEMBER')])
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'teams.removeUserFromTeam': z
		.object({
			path: z
				.object({ teamId: z.number().int(), userId: z.number().int() })
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					firstName: z.string(),
					lastName: z.string(),
					role: z
						.union([
							z.literal('ADMIN'),
							z.literal('MEMBER'),
							z.literal('OPERATOR'),
							z.literal('VIEW_ONLY'),
							z.literal('REQUESTER'),
							z.literal('SERVICE_ACCOUNT'),
						])
						.nullable()
						.optional(),
					customRole: z
						.string()
						.nullable()
						.describe('Custom role name if the user has a custom role assigned')
						.optional(),
					email: z.string().nullable().optional(),
					phoneNumber: z.string().nullable().optional(),
					externalData: z
						.union([z.object({}).strict(), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the user, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
						)
						.optional(),
					authType: z
						.union([z.literal('NORMAL'), z.literal('SAML'), z.literal('OIDC')])
						.nullable()
						.optional(),
					inviteType: z
						.union([
							z.literal('ALL'),
							z.literal('EMAIL'),
							z.literal('SMS'),
							z.literal('NONE'),
						])
						.nullable()
						.optional(),
					hourlyRate: z
						.number()
						.int()
						.nullable()
						.describe(
							"Cost in cents. For example, for $1.20, put 120. Set to `null` to set the user's rate to organization default hourly rate if defined, otherwise it would set the rate to the user's hourly rate defined in any work order. If none is defined, setting `null` will set the user's hourly rate to `null`",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Users returned')
						.optional(),
					onlyAssignable: z
						.boolean()
						.describe(
							'Will only show users that can be assigned to a work order',
						)
						.optional(),
					email: z
						.array(z.string())
						.describe(
							'Filter users by email. You can filter for multiple users by specifying multiple emails like so: `/users?email=user1@example.com&email=user2@example.com`. Note that if you are using special characters in a url, you will need to URI encode them in order for us to interprete them correctly. For example, `+` should be encoded as `%2B` and though we accept `@`, they should still be encoded as `%40`. So filtering for email `user1+test@example.com`, you would use `/users?email=user1%2Btest%example.com` in your URI',
						)
						.optional(),
					expand: z
						.array(z.union([z.literal('role'), z.literal('extra_fields')]))
						.describe(
							'To expand multiple fields: `expand=role&expand=extra_fields`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'users.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					email: z.string().nullable().optional(),
					phoneNumber: z.string().nullable().optional(),
					role: z
						.union([
							z.literal('ADMIN'),
							z.literal('MEMBER'),
							z.literal('OPERATOR'),
							z.literal('VIEW_ONLY'),
							z.literal('REQUESTER'),
							z.literal('SERVICE_ACCOUNT'),
						])
						.nullable()
						.optional(),
					customRole: z
						.string()
						.nullable()
						.describe('Custom role name if the user has a custom role assigned')
						.optional(),
					authType: z
						.union([z.literal('NORMAL'), z.literal('SAML'), z.literal('OIDC')])
						.nullable()
						.optional(),
					externalData: z
						.union([z.object({}).strict(), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the user, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
						)
						.optional(),
					hourlyRate: z
						.number()
						.int()
						.nullable()
						.describe(
							"Cost in cents. For example, for $1.20, put 120. Set to `null` to set the user's rate to organization default hourly rate if defined, otherwise it would set the rate to the user's hourly rate defined in any work order. If none is defined, setting `null` will set the user's hourly rate to `null`",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.createDirectMessageToUser': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					content: z.string().describe('Content of the message to post'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					description: z.string().nullable().optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Qualifications")',
						)
						.optional(),
					emails: z
						.array(z.string())
						.describe('List of email address')
						.optional(),
					phoneNumbers: z
						.array(z.string())
						.describe('List of phone number')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Vendors returned')
						.optional(),
					customFieldName: z
						.array(z.string())
						.describe(
							'Filter vendors by custom field value. Your query parameter should be your custom field name. (ie: To filter by a custom field named "Industry" with the value "Construction", you would do this "/vendors?Industry=Construction").\n                    <br><br>Adding multiple instance of the same custom field act as an <code>OR</code> and adding a different custom field act as an <code>AND</code>. (ie: To filter by a custom field named <code>Industry</code> with the value <code>Construction</code> OR <code>Transportation</code> AND the custom field <code>Manufacturer</code> with the value <code>ACME</code>, you would do this <code>/vendors?Industry=Construction&Industry=Transportation&Manufacturer=ACME</code>).\n                    <br><br>If your custom field label is the same as a reserved query parameter such as <code>limit</code>, <code>sort</code>, <code>expand</code>, etc, you can add <code>__c</code> to your custom field filtering (ie: To filter by a custom field named <code>limit</code> with the value <code>ten</code>, you would do this <code>/vendors?limit__c=ten</code>).\n                    <br><br>Note that your custom field needs to be created beforehand. Only number and single line text custom field types are supported.',
						)
						.optional(),
					expand: z.array(z.literal('extra_fields')).optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'vendors.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					description: z.string().nullable().optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Qualifications")',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.createContact': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string(),
					role: z
						.string()
						.nullable()
						.describe('Role/Label of the contact.')
						.optional(),
					email: z
						.string()
						.nullable()
						.describe('Email address of contact.')
						.optional(),
					phoneNumber: z
						.string()
						.nullable()
						.describe('Phone number of contact')
						.optional(),
					extension: z
						.string()
						.nullable()
						.describe('Phone number extension')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.listContacts': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Contacts returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.getContact': z
		.object({
			path: z
				.object({ id: z.number().int(), contactId: z.number().int() })
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.updateContact': z
		.object({
			path: z
				.object({ id: z.number().int(), contactId: z.number().int() })
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().optional(),
					role: z
						.string()
						.nullable()
						.describe('Role/Label of the contact.')
						.optional(),
					email: z
						.string()
						.nullable()
						.describe('Email address of contact.')
						.optional(),
					phoneNumber: z
						.string()
						.nullable()
						.describe('Phone number of contact')
						.optional(),
					extension: z
						.string()
						.nullable()
						.describe('Phone number extension')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.deleteContact': z
		.object({
			path: z
				.object({ id: z.number().int(), contactId: z.number().int() })
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'vendors.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					assetId: z.number().int().nullable().optional(),
					assignees: z
						.array(
							z
								.object({
									type: z.union([z.literal('USER'), z.literal('TEAM')]),
									id: z.union([z.number().int(), z.string()]),
								})
								.strict(),
						)
						.describe('Either the teamId, the userId or the user email address')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					requesterId: z
						.union([z.number().int().nullable(), z.string()])
						.describe('ID or email of the user who requested the work order')
						.optional(),
					workRequestId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the Work Request that will be approved by the creation of this work order',
						)
						.optional(),
					workOrderTemplateId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the Work Order Template that will be used to create this work order. Note that data from the payload will overwrite the Template data. Also, restrictions defined by the Template (EG: Required/Hidden/Read-Only fields) will apply.',
						)
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					description: z.string().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					externalData: z
						.union([z.object({}).strict(), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe(
							"Whether the work order is a parent work order. A parent work order has only a subset of the standard work order fields. It also has fields that aren't included in a standard work order. <a href='https://help.getmaintainx.com/multi-asset-work-orders?utm_source=mx-api-docs&utm_medium=web&utm_campaign=multi-asset-work-orders&utm_id=maintainx' target='_blank'>Learn more</a><br />Mutually exclusive with **parentId**",
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					procedure: z
						.object({
							id: z
								.number()
								.describe(
									"You should favor 'procedureTemplateId' to attach a procedure template.",
								)
								.optional(),
							title: z.string().describe('Title of the procedure'),
							fields: z
								.array(
									z
										.object({
											label: z.string(),
											type: z.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											]),
											description: z.string().nullable().optional(),
											choices: z.array(z.string()).optional(),
											urls: z
												.array(
													z
														.object({
															label: z
																.string()
																.describe('Label of the url')
																.optional(),
															link: z.string().describe('Link'),
														})
														.strict(),
												)
												.optional(),
											meterId: z
												.number()
												.nullable()
												.describe('Id of the meter')
												.optional(),
											isDateAndTime: z
												.boolean()
												.describe(
													'Indicate if a DATE field also contains the time',
												)
												.optional(),
											index: z
												.number()
												.describe('Order which the row is displayed')
												.optional(),
										})
										.strict(),
								)
								.describe('Steps of a procedure'),
						})
						.strict()
						.nullable()
						.optional(),
					procedureTemplateId: z
						.number()
						.nullable()
						.describe('ID of the procedure template to attach')
						.optional(),
					repeatability: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
						])
						.nullable()
						.optional(),
					skipRestHook: z
						.boolean()
						.describe(
							'When work order is created, will not trigger any rest hook that is subscribed',
						)
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('OTHER'),
							z.literal('REACTIVE'),
							z.literal('PREVENTIVE'),
						])
						.describe('Valid types of Work Orders.')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					partsUsed: z
						.array(
							z
								.object({
									partId: z.number().int().describe('Global ID of the part'),
									quantityUsed: z
										.number()
										.int()
										.describe('Quantity used in the work order.'),
									locationId: z
										.number()
										.int()
										.nullable()
										.describe('Global ID of the location of the part')
										.optional(),
									copyOnRecurring: z
										.union([
											z.literal('NoCopy'),
											z.literal('Copy'),
											z.literal('Default'),
										])
										.describe(
											'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
										)
										.optional(),
								})
								.strict(),
						)
						.describe('Parts IDs and quantities used in this work order')
						.optional(),
					parentId: z
						.number()
						.nullable()
						.describe(
							"ID of the parent work order. If provided, the work order will be created as a sub-work order under this parent work order. Sub-work orders inherit most of their fields from the parent work order. <a href='https://help.getmaintainx.com/create-and-manage-sub-work-orders?utm_source=mx-api-docs&utm_medium=web&utm_campaign=create-and-manage-sub-work-orders&utm_id=maintainx' target='_blank'>Learn more</a><br />Mutually exclusive with **isParent**",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Work Orders returned')
						.optional(),
					title: z
						.string()
						.describe('To filter work orders by title')
						.optional(),
					assets: z
						.array(z.number().int())
						.describe(
							'To filter by multiple asset IDs: `assets=630&assets=634`',
						)
						.optional(),
					notAssets: z
						.array(z.number().int())
						.describe(
							'Filter work orders that have none of the provided assets.\nTo filter by multiple asset IDs: `notAssets=630&notAssets=634`',
						)
						.optional(),
					locations: z
						.array(z.number().int())
						.describe(
							'To filter by multiple location IDs: `locations=193&locations=194&locations=195`',
						)
						.optional(),
					notLocations: z
						.array(z.number().int())
						.describe(
							'Filter work orders that have none of the provided locations.\nTo filter by multiple location IDs: `notLocations=193&notLocations=194&notLocations=195`',
						)
						.optional(),
					parts: z
						.array(z.number().int())
						.describe(
							'To filter by multiple part IDs: `parts=14677&parts=14687`',
						)
						.optional(),
					notParts: z
						.array(z.number().int())
						.describe(
							'Filter work orders that have none of the provided parts.\nTo filter by multiple part IDs: `notParts=14677&notParts=14687`',
						)
						.optional(),
					vendors: z
						.array(z.number().int())
						.describe(
							'To filter by multiple vendor IDs: `vendors=7123&vendors=2234`',
						)
						.optional(),
					notVendors: z
						.array(z.number().int())
						.describe(
							'Filter work orders that have none of the provided vendors.\nTo filter by multiple vendor IDs: `notVendors=7123&notVendors=2234`',
						)
						.optional(),
					assignees: z
						.array(z.number().int())
						.describe(
							'To filter by multiple assignee IDs: `assignees=23494&assignees=79808`',
						)
						.optional(),
					teams: z
						.array(z.number().int())
						.describe('To filter by multiple team IDs: `teams=112&teams=243`')
						.optional(),
					categories: z
						.array(
							z.union([
								z.string().describe('Label of the category'),
								z.number().int().describe('Global ID of the category'),
							]),
						)
						.describe(
							'To filter by multiple categories: `categories=123456&categories=Damage`',
						)
						.optional(),
					notCategories: z
						.array(
							z.union([
								z.string().describe('Label of the category'),
								z.number().int().describe('Global ID of the category'),
							]),
						)
						.describe(
							'Filter work orders that have none of the provided categories.\nTo filter by multiple categories: `notCategories=123456&notCategories=Damage`',
						)
						.optional(),
					priorities: z
						.array(
							z.union([
								z.literal('NONE'),
								z.literal('LOW'),
								z.literal('MEDIUM'),
								z.literal('HIGH'),
							]),
						)
						.describe(
							'To filter by multiple priorities: `priorities=LOW&priorities=MEDIUM`',
						)
						.optional(),
					statuses: z
						.array(
							z
								.union([
									z.literal('OPEN'),
									z.literal('IN_PROGRESS'),
									z.literal('ON_HOLD'),
									z.literal('DONE'),
									z.literal('CANCELED'),
									z.literal('SKIPPED'),
								])
								.describe(
									'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
								),
						)
						.describe(
							'To filter by multiple statuses: `statuses=IN_PROGRESS&statuses=DONE`',
						)
						.optional(),
					partStatuses: z
						.array(
							z
								.union([
									z.literal('NO_PARTS'),
									z.literal('ASSIGNED'),
									z.literal('RESERVED'),
									z.literal('KITTED'),
									z.literal('STAGED'),
									z.literal('ISSUED'),
								])
								.describe(
									'Part stage indicates the current readiness state of parts for this work order.',
								),
						)
						.describe(
							'To filter by multiple partStatuses: `partStatuses=ASSIGNED&partStatuses=ISSUED`',
						)
						.optional(),
					parentSubWorkOrderTypes: z
						.array(
							z
								.union([
									z.literal('PARENT'),
									z.literal('SUB_WORK_ORDER'),
									z.literal('STANDALONE'),
								])
								.describe(
									'Hierarchical role of the work order: PARENT (has sub-work orders), SUB_WORK_ORDER (child of a parent), or STANDALONE (neither parent nor sub-work order).',
								),
						)
						.describe(
							'To filter by multiple parentSubWorkOrderTypes: `parentSubWorkOrderTypes=PARENT&parentSubWorkOrderTypes=SUB_WORK_ORDER`',
						)
						.optional(),
					show_upcoming: z
						.boolean()
						.describe('Include work orders with a future start date')
						.optional(),
					'updatedAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'updatedAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose updatedAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[gte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					'createdAt[lte]': z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return records whose createdAt is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					sortField: z
						.union([z.literal('updatedAt'), z.literal('lastMessageSentAt')])
						.describe(
							"Use with `sort=updatedAt` or `sort=-updatedAt` to control how they order the list.\n\nWith `sortField=updatedAt`, work orders are ordered by the `updatedAt` field only, so new comments (`lastMessageSentAt`) don't affect a work order's position in the sorted list. For example, `sort=-updatedAt&sortField=updatedAt` lists work orders with the most recent update first. Without `sortField`, a comment added to a work order changes where it sorts.\n\nWith `sortField=lastMessageSentAt`, work orders are ordered by `lastMessageSentAt`. Work orders without comments come last, ordered by `updatedAt`.",
						)
						.optional(),
					sort: z
						.union([
							z.literal('updatedAt'),
							z.literal('createdAt'),
							z.literal('dueDate'),
							z.literal('startedAt'),
							z.literal('completedAt'),
							z.literal('-updatedAt'),
							z.literal('-createdAt'),
							z.literal('-dueDate'),
							z.literal('-startedAt'),
							z.literal('-completedAt'),
						])
						.describe(
							"Attribute on which to sort the list. (for descending order, prefix attribute with '-'). On this endpoint, `updatedAt` sorts work orders by whichever is later: the work order's `updatedAt` or its `lastMessageSentAt` (latest comment). To sort by the `updatedAt` field only, add the `sortField` parameter: `sort=updatedAt&sortField=updatedAt` (ascending) or `sort=-updatedAt&sortField=updatedAt` (descending).",
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('thumbnail'),
								z.literal('assignees'),
								z.literal('categories'),
								z.literal('parts'),
								z.literal('asset'),
								z.literal('location'),
								z.literal('procedure'),
								z.literal('team_ids'),
								z.literal('vendor_ids'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
								z.literal('part_extra_fields'),
								z.literal('asset_extra_fields'),
								z.literal('location_extra_fields'),
								z.literal('estimated_time'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=thumbnail&expand=assignees`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'workOrders.getByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('assignees'),
								z.literal('asset'),
								z.literal('estimated_time'),
								z.literal('location'),
								z.literal('parts'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
								z.literal('part_extra_fields'),
								z.literal('asset_extra_fields'),
								z.literal('location_extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=assignees&expand=asset`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.upsertByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('assignees'),
								z.literal('asset'),
								z.literal('estimated_time'),
								z.literal('location'),
								z.literal('parts'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=assignees&expand=asset`',
						)
						.optional(),
					skipWebhook: z.boolean().optional(),
				})
				.strict()
				.optional(),
			body: z
				.object({
					assetId: z.number().int().nullable().optional(),
					assignees: z
						.array(
							z
								.object({
									type: z.union([z.literal('USER'), z.literal('TEAM')]),
									id: z.union([z.number().int(), z.string()]),
								})
								.strict(),
						)
						.describe('Either the teamId, the userId or the user email address')
						.optional(),
					requesterId: z
						.union([z.number().int().nullable(), z.string()])
						.describe('ID or email of the user who requested the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					description: z.string().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}).strict(), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					procedure: z
						.object({
							id: z
								.number()
								.describe(
									"You should favor 'procedureTemplateId' to attach a procedure template.",
								)
								.optional(),
							title: z.string().describe('Title of the procedure'),
							fields: z
								.array(
									z
										.object({
											label: z.string(),
											type: z.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											]),
											description: z.string().nullable().optional(),
											choices: z.array(z.string()).optional(),
											urls: z
												.array(
													z
														.object({
															label: z
																.string()
																.describe('Label of the url')
																.optional(),
															link: z.string().describe('Link'),
														})
														.strict(),
												)
												.optional(),
											meterId: z
												.number()
												.nullable()
												.describe('Id of the meter')
												.optional(),
											isDateAndTime: z
												.boolean()
												.describe(
													'Indicate if a DATE field also contains the time',
												)
												.optional(),
											index: z
												.number()
												.describe('Order which the row is displayed')
												.optional(),
										})
										.strict(),
								)
								.describe('Steps of a procedure'),
						})
						.strict()
						.nullable()
						.optional(),
					procedureTemplateId: z
						.number()
						.nullable()
						.describe('ID of the procedure template to attach')
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
						])
						.nullable()
						.optional(),
					title: z.string().optional(),
					type: z
						.union([
							z.literal('OTHER'),
							z.literal('REACTIVE'),
							z.literal('PREVENTIVE'),
						])
						.describe('Valid types of Work Orders.')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					partsUsed: z
						.array(
							z
								.object({
									partId: z.number().int().describe('Global ID of the part'),
									quantityUsed: z
										.number()
										.int()
										.describe('Quantity used in the work order.')
										.optional(),
									locationId: z
										.number()
										.int()
										.nullable()
										.describe('Global ID of the location of the part')
										.optional(),
									copyOnRecurring: z
										.union([
											z.literal('NoCopy'),
											z.literal('Copy'),
											z.literal('Default'),
										])
										.describe(
											'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
										)
										.optional(),
								})
								.strict(),
						)
						.describe('Parts IDs and quantities used in this work order')
						.optional(),
					isParent: z
						.boolean()
						.describe(
							"Whether the work order is a parent work order. A parent work order has only a subset of the standard work order fields. It also has fields that aren't included in a standard work order. <a href='https://help.getmaintainx.com/multi-asset-work-orders?utm_source=mx-api-docs&utm_medium=web&utm_campaign=multi-asset-work-orders&utm_id=maintainx' target='_blank'>Learn more</a><br />Mutually exclusive with **parentId**<br />Only applied when the work order is created. When updating an existing work order, the value must match the work order's current value.",
						)
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe(
							"ID of the parent work order. If provided, the work order will be created as a sub-work order under this parent work order. Sub-work orders inherit most of their fields from the parent work order. <a href='https://help.getmaintainx.com/create-and-manage-sub-work-orders?utm_source=mx-api-docs&utm_medium=web&utm_campaign=create-and-manage-sub-work-orders&utm_id=maintainx' target='_blank'>Learn more</a><br />Mutually exclusive with **isParent**<br />Only applied when the work order is created. When updating an existing work order, the value must match the work order's current value.",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.deleteByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('assignees'),
								z.literal('asset'),
								z.literal('estimated_time'),
								z.literal('location'),
								z.literal('parts'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
								z.literal('part_extra_fields'),
								z.literal('asset_extra_fields'),
								z.literal('location_extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=assignees&expand=asset`',
						)
						.optional(),
					useSequentialId: z
						.boolean()
						.describe(
							'Whether to use the sequential ID instead of the global ID',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('assignees'),
								z.literal('asset'),
								z.literal('estimated_time'),
								z.literal('location'),
								z.literal('parts'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=assignees&expand=asset`',
						)
						.optional(),
					skipWebhook: z.boolean().optional(),
				})
				.strict()
				.optional(),
			body: z
				.object({
					assetId: z.number().int().nullable().optional(),
					assignees: z
						.array(
							z
								.object({
									type: z.union([z.literal('USER'), z.literal('TEAM')]),
									id: z.union([z.number().int(), z.string()]),
								})
								.strict(),
						)
						.describe('Either the teamId, the userId or the user email address')
						.optional(),
					requesterId: z
						.union([z.number().int().nullable(), z.string()])
						.describe('ID or email of the user who requested the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					description: z.string().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}).strict(), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					procedure: z
						.object({
							id: z
								.number()
								.describe(
									"You should favor 'procedureTemplateId' to attach a procedure template.",
								)
								.optional(),
							title: z.string().describe('Title of the procedure'),
							fields: z
								.array(
									z
										.object({
											label: z.string(),
											type: z.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											]),
											description: z.string().nullable().optional(),
											choices: z.array(z.string()).optional(),
											urls: z
												.array(
													z
														.object({
															label: z
																.string()
																.describe('Label of the url')
																.optional(),
															link: z.string().describe('Link'),
														})
														.strict(),
												)
												.optional(),
											meterId: z
												.number()
												.nullable()
												.describe('Id of the meter')
												.optional(),
											isDateAndTime: z
												.boolean()
												.describe(
													'Indicate if a DATE field also contains the time',
												)
												.optional(),
											index: z
												.number()
												.describe('Order which the row is displayed')
												.optional(),
										})
										.strict(),
								)
								.describe('Steps of a procedure'),
						})
						.strict()
						.nullable()
						.optional(),
					procedureTemplateId: z
						.number()
						.nullable()
						.describe('ID of the procedure template to attach')
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z
																.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																})
																.strict(),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.strict()
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.strict()
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.strict()
								.nullable(),
						])
						.nullable()
						.optional(),
					title: z.string().optional(),
					type: z
						.union([
							z.literal('OTHER'),
							z.literal('REACTIVE'),
							z.literal('PREVENTIVE'),
						])
						.describe('Valid types of Work Orders.')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					partsUsed: z
						.array(
							z
								.object({
									partId: z.number().int().describe('Global ID of the part'),
									quantityUsed: z
										.number()
										.int()
										.describe('Quantity used in the work order.')
										.optional(),
									locationId: z
										.number()
										.int()
										.nullable()
										.describe('Global ID of the location of the part')
										.optional(),
									copyOnRecurring: z
										.union([
											z.literal('NoCopy'),
											z.literal('Copy'),
											z.literal('Default'),
										])
										.describe(
											'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
										)
										.optional(),
								})
								.strict(),
						)
						.describe('Parts IDs and quantities used in this work order')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.createCommentOnWorkOrder': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					content: z.string().describe('Content of the comment to post'),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.listComments': z
		.object({
			path: z.object({ id: z.string() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Comments returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.createCostOnWorkOrder': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.union([
				z
					.object({
						type: z.literal('EXPENSE').describe('Type of the entry'),
						costType: z
							.union([
								z.literal('LABOR'),
								z.literal('OTHER'),
								z.literal('TRAVEL'),
							])
							.describe('Cost type'),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per unit in cents.'),
						userId: z
							.number()
							.int()
							.nullable()
							.describe(
								'ID of the user the expense is attributed to. Defaults to the API key owner. Attributing an expense to another user requires permission to create expenses for other users.',
							)
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or the time cost')
							.optional(),
					})
					.strict(),
				z
					.object({
						type: z.literal('TIME').describe('Type of the entry'),
						costType: z
							.union([
								z.literal('INSPECTION'),
								z.literal('OTHER'),
								z.literal('WORK'),
							])
							.describe('Cost type.'),
						durationTotal: z
							.number()
							.nullable()
							.describe('Total duration, in seconds.'),
						hourlyRate: z
							.number()
							.nullable()
							.describe('Hourly rate, in cents')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe(
								'ID of the user who performed the work. Defaults to the API key owner. Attributing time to another user requires permission to create time entries for other users.',
							)
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or the time cost')
							.optional(),
					})
					.strict(),
			]),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.getCostsInformation': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.sendAsEmail': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					emails: z
						.array(z.string())
						.describe('Emails to send the Work Order to')
						.optional(),
					customMessage: z
						.string()
						.nullable()
						.describe('Custom message to send with the Work Order')
						.optional(),
					exportOptions: z
						.object({
							attachments: z
								.boolean()
								.nullable()
								.describe('Include attachments')
								.optional(),
							comments: z
								.boolean()
								.nullable()
								.describe('Include comments')
								.optional(),
							costs: z
								.union([
									z.literal('DETAILED'),
									z.literal('NONE'),
									z.literal('SUMMARY'),
								])
								.nullable()
								.describe('Include cost-related information')
								.optional(),
							history: z
								.boolean()
								.nullable()
								.describe('Include work order history')
								.optional(),
							procedureFormat: z
								.union([
									z.literal('DETAILED'),
									z.literal('FLAGS_FAILS'),
									z.literal('NONE'),
									z.literal('SUMMARY'),
								])
								.nullable()
								.describe('Include procedure format')
								.optional(),
							images: z
								.union([
									z.literal('FULL_SIZE'),
									z.literal('ORIGINAL_SIZE'),
									z.literal('REGULAR_SIZE'),
									z.literal('SHOW_AS_FILE'),
									z.literal('THUMBNAIL_SIZE'),
								])
								.nullable()
								.describe('Include images')
								.optional(),
							includeBasicInformation: z
								.boolean()
								.nullable()
								.describe('Include basic information')
								.optional(),
							includeExportInformation: z
								.boolean()
								.nullable()
								.describe('Include export information')
								.optional(),
							includeLocationAddress: z
								.boolean()
								.nullable()
								.describe('Include location address')
								.optional(),
							includedCustomFields: z
								.array(z.string())
								.nullable()
								.describe('Include custom fields')
								.optional(),
							priority: z
								.boolean()
								.nullable()
								.describe('Include priority information')
								.optional(),
							qrCode: z
								.boolean()
								.nullable()
								.describe('Include QR code')
								.optional(),
							signatureBox: z
								.boolean()
								.nullable()
								.describe('Include signature box')
								.optional(),
							vendorInformation: z
								.boolean()
								.nullable()
								.describe('Include vendor information')
								.optional(),
							vendors: z
								.boolean()
								.nullable()
								.describe('Include vendors')
								.optional(),
							workOrderInfo: z
								.boolean()
								.nullable()
								.describe('Include work order information')
								.optional(),
						})
						.strict()
						.nullable()
						.describe(
							'Type of export options for the work order attached to the email',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.updatePartStatus': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.detachProcedureFromWorkOrder': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.deleteProcedureFieldAttachment': z
		.object({
			path: z
				.object({ id: z.number().int(), index: z.number().int() })
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.updateProcedureFieldAttachment': z
		.object({
			path: z
				.object({
					id: z.number().int(),
					index: z.number().int(),
					filename: z.string(),
				})
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.updateStatus': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.listSubWorkOrders': z
		.object({
			path: z.object({ id: z.string() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Subworkorders returned')
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('assignees'),
								z.literal('asset'),
								z.literal('categories'),
								z.literal('estimated_time'),
								z.literal('location'),
								z.literal('parts'),
								z.literal('procedure'),
								z.literal('times'),
								z.literal('time_items'),
								z.literal('expenditures'),
								z.literal('extra_fields'),
								z.literal('part_extra_fields'),
								z.literal('asset_extra_fields'),
								z.literal('location_extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=assignees&expand=asset`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workOrders.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workPermits.sign': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					externalLinkUuid: z
						.string()
						.describe(
							'Global UUID of the External Link used to sign the Work Permit',
						),
					signerName: z
						.string()
						.describe('Name of the signer when using an External Link'),
				})
				.strict(),
		})
		.strict(),
	'workRequests.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					description: z.string().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					title: z.string(),
					assetId: z.number().nullable().optional(),
					locationId: z.number().nullable().optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type")',
						)
						.optional(),
					approverTeamId: z
						.number()
						.nullable()
						.describe(
							'ID of the team that is reponsible for approving the request.',
						)
						.optional(),
					creatorContactInfo: z
						.string()
						.nullable()
						.describe(
							"The creator's contact information associated with this work order request. Possible types are `EMAIL`, `PHONE`, and `OTHER`, which will be inferred from the string provided",
						)
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work request, unique per organization.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Work Requests returned')
						.optional(),
					title: z
						.string()
						.describe('To filter work orders by title or sequential ID')
						.optional(),
					assets: z
						.array(z.number().int())
						.describe(
							'To filter by multiple asset IDs: `assets=630&assets=634`',
						)
						.optional(),
					locations: z
						.array(z.number().int())
						.describe(
							'To filter by multiple location IDs: `locations=193&locations=194&locations=195`',
						)
						.optional(),
					priorities: z
						.array(
							z.union([
								z.literal('NONE'),
								z.literal('LOW'),
								z.literal('MEDIUM'),
								z.literal('HIGH'),
							]),
						)
						.describe(
							'To filter by multiple priorities: `priorities=LOW&priorities=MEDIUM`',
						)
						.optional(),
					statuses: z
						.array(
							z.union([
								z.literal('PENDING'),
								z.literal('REJECTED'),
								z.literal('APPROVED'),
								z.literal('DONE'),
							]),
						)
						.describe(
							'To filter by multiple statuses: `statuses=APPROVED&statuses=DONE`',
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('asset'),
								z.literal('location'),
								z.literal('work_order'),
								z.literal('extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=asset&expand=location`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'workRequests.getByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('asset'),
								z.literal('location'),
								z.literal('work_order'),
								z.literal('extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=asset&expand=location`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.upsertByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string().optional(),
					description: z.string().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					assetId: z.number().nullable().optional(),
					locationId: z.number().nullable().optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type")',
						)
						.optional(),
					approverTeamId: z
						.number()
						.nullable()
						.describe(
							'ID of the team that is reponsible for approving the request.',
						)
						.optional(),
					creatorContactInfo: z
						.string()
						.nullable()
						.describe(
							"The creator's contact information associated with this work order request. Possible types are `EMAIL`, `PHONE`, and `OTHER`, which will be inferred from the string provided",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.deleteByExternalId': z
		.object({
			path: z.object({ externalId: z.string().max(255) }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('asset'),
								z.literal('location'),
								z.literal('work_order'),
								z.literal('extra_fields'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=asset&expand=location`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string().optional(),
					description: z.string().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					assetId: z.number().nullable().optional(),
					locationId: z.number().nullable().optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type")',
						)
						.optional(),
					approverTeamId: z
						.number()
						.nullable()
						.describe(
							'ID of the team that is reponsible for approving the request.',
						)
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work request, unique per organization.',
						)
						.optional(),
					creatorContactInfo: z
						.string()
						.nullable()
						.describe(
							"The creator's contact information associated with this work order request. Possible types are `EMAIL`, `PHONE`, and `OTHER`, which will be inferred from the string provided",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.updateAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.removeAttachment': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequests.updateThumbnail': z
		.object({
			path: z.object({ id: z.number().int(), filename: z.string() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z.object({ file: MaintainxFileInputSchema }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'users.setWorkShifts': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					workShifts: z
						.array(
							z
								.object({
									userId: z
										.number()
										.describe(
											'Global ID of the user whose daily capacity is being set.',
										),
									date: z
										.string()
										.datetime({ offset: true })
										.describe(
											"The specific day being overridden (ISO 8601 UTC datetime, RFC 3339 date-time format). Clients must convert from the organization's timezone to UTC before sending. For example, 2024-06-17 in America/Chicago (UTC-5) becomes 2024-06-17T05:00:00Z. Date-only values such as 2024-06-17 are rejected.",
										),
									seconds: z
										.number()
										.min(0)
										.max(86400)
										.describe(
											'Capacity in seconds for that day. Must be between 0 and 86400.',
										),
									status: z
										.union([
											z.literal('NON_WORKING'),
											z.literal('TIME_OFF'),
											z.literal('WORKING'),
										])
										.nullable()
										.describe(
											'Work shift status. If omitted or null, it is derived from seconds: WORKING when seconds > 0, otherwise NON_WORKING. Note that omitting status on a day that already has an override will overwrite the existing status with the new derived value. TIME_OFF requires the Custom Work Rotations feature. TIME_OFF and NON_WORKING must have seconds set to 0.',
										)
										.optional(),
								})
								.strict(),
						)
						.max(250),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customFields.create': z
		.object({
			path: z
				.object({
					entity: z.union([
						z.literal('assets'),
						z.literal('locations'),
						z.literal('parts'),
						z.literal('workOrders'),
						z.literal('vendors'),
						z.literal('purchaseOrders'),
						z.literal('lineItemPurchaseOrders'),
					]),
				})
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					fields: z.array(
						z
							.object({
								label: z.string(),
								type: z.union([
									z.literal('oneline'),
									z.literal('multiline'),
									z.literal('number'),
									z.literal('singleSelect'),
									z.literal('date'),
									z.literal('datetime'),
									z.literal('link'),
								]),
								options: z.array(z.string()).nullable().optional(),
								includeInRecurrence: z
									.boolean()
									.nullable()
									.describe('Only relevent in the context of Work Orders')
									.optional(),
								includeInWorkRequest: z
									.boolean()
									.nullable()
									.describe(
										'Whether this field is included on Request forms. Only applies to Work Orders custom fields. Omitted means not included.',
									)
									.optional(),
								required: z
									.boolean()
									.nullable()
									.describe(
										'Mark this field as required. This only affect the frontend.',
									)
									.optional(),
								unlisted: z
									.boolean()
									.nullable()
									.describe(
										'Mark this custom field as unlisted. Once unlisted it will only be editable through the Rest API. When the custom field contains data, it will be displayed in the frontend; otherwise, it will remain hidden.',
									)
									.optional(),
							})
							.strict(),
					),
				})
				.strict()
				.describe('The custom field data'),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customFields.get': z
		.object({
			path: z
				.object({
					entity: z.union([
						z.literal('assets'),
						z.literal('locations'),
						z.literal('parts'),
						z.literal('workOrders'),
						z.literal('vendors'),
						z.literal('purchaseOrders'),
						z.literal('lineItemPurchaseOrders'),
					]),
				})
				.strict(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'customFields.updateEditCustomField': z
		.object({
			path: z
				.object({
					id: z.number().int(),
					entity: z.union([
						z.literal('assets'),
						z.literal('locations'),
						z.literal('parts'),
						z.literal('workOrders'),
						z.literal('vendors'),
						z.literal('purchaseOrders'),
						z.literal('lineItemPurchaseOrders'),
					]),
				})
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					field: z
						.object({
							label: z.string().optional(),
							type: z
								.union([
									z.literal('oneline'),
									z.literal('multiline'),
									z.literal('number'),
									z.literal('singleSelect'),
									z.literal('date'),
									z.literal('datetime'),
									z.literal('link'),
								])
								.optional(),
							options: z.array(z.string()).nullable().optional(),
							includeInRecurrence: z
								.boolean()
								.nullable()
								.describe('Only relevent in the context of Work Orders')
								.optional(),
							includeInWorkRequest: z
								.boolean()
								.nullable()
								.describe(
									'Whether this field is included on Request forms. Only applies to Work Orders custom fields. Omit to leave the stored value unchanged.',
								)
								.optional(),
							sortIndex: z
								.number()
								.int()
								.describe(
									'Represents the actual index (zero based) that you wish the element to be set at. For example, if you have 6 custom fields, and would like to set the field as the second element, you would pass sortIndex: 1. This would in turn affect the sortOrder weight.',
								)
								.optional(),
							required: z
								.boolean()
								.nullable()
								.describe('Mark this custom field as required')
								.optional(),
							unlisted: z
								.boolean()
								.nullable()
								.describe('Mark this custom field as unlisted')
								.optional(),
						})
						.strict(),
				})
				.strict()
				.describe('The custom field data'),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customFields.delete': z
		.object({
			path: z
				.object({
					id: z.number().int(),
					entity: z.union([
						z.literal('assets'),
						z.literal('locations'),
						z.literal('parts'),
						z.literal('workOrders'),
						z.literal('vendors'),
						z.literal('purchaseOrders'),
						z.literal('lineItemPurchaseOrders'),
					]),
				})
				.strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rootCauseAnalysisReports.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Root Cause Analysis Reports returned')
						.optional(),
					assets: z
						.array(z.number().int())
						.describe(
							'To filter by multiple asset IDs: `assets=630&assets=634`',
						)
						.optional(),
					statuses: z
						.array(
							z
								.union([z.literal('DONE'), z.literal('DRAFT')])
								.describe('Status of the Root Cause Analysis report'),
						)
						.describe(
							'To filter by multiple statuses: `statuses=DRAFT&statuses=DONE`',
						)
						.optional(),
					creators: z
						.array(z.number().int())
						.describe(
							'To filter by multiple creator IDs: `creators=23494&creators=79808`',
						)
						.optional(),
					archived: z
						.boolean()
						.describe(
							'When true, return only archived reports. Defaults to false.',
						)
						.optional(),
					createdAfter: z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return reports whose `createdAt` is at or after this ISO 8601 date-time (UTC).',
						)
						.optional(),
					createdBefore: z
						.string()
						.datetime({ offset: true })
						.describe(
							'Return reports whose `createdAt` is at or before this ISO 8601 date-time (UTC).',
						)
						.optional(),
					expand: z
						.array(
							z.union([
								z.literal('main_asset'),
								z.literal('main_asset_status'),
								z.literal('problems'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=main_asset&expand=main_asset_status`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'rootCauseAnalysisReports.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					expand: z
						.array(
							z.union([
								z.literal('main_asset'),
								z.literal('main_asset_status'),
								z.literal('problems'),
								z.literal('work_orders'),
							]),
						)
						.describe(
							'To expand multiple fields: `expand=main_asset&expand=main_asset_status`',
						)
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rotationSchedules.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Rotation Schedules returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'rotationSchedules.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().min(1).max(255),
					startDate: z
						.string()
						.datetime({ offset: true })
						.describe(
							'First day of the rotation (ISO 8601 UTC datetime, RFC 3339 date-time format). The pattern in `days` repeats from this date. The value is converted to UTC before storage, send in UTC `T00:00:00.000Z` to pin an exact day.',
						),
					days: z
						.array(
							z
								.object({
									dayIndex: z
										.number()
										.int()
										.min(0)
										.describe(
											'Position of the day in the rotation, starting at 0 on `startDate`',
										),
									dayType: z.union([
										z.literal('WORKING'),
										z.literal('NON_WORKING'),
									]),
									seconds: z
										.number()
										.int()
										.min(0)
										.max(86400)
										.describe(
											'Seconds worked on that day. Always 0 for a `NON_WORKING` day.',
										),
								})
								.strict(),
						)
						.min(1)
						.max(30)
						.describe(
							'The repeating pattern, one entry per day of the cycle, ordered by `dayIndex`.',
						),
					userIds: z
						.array(z.number().int())
						.max(100)
						.describe(
							'Users to assign to this rotation. Each user is removed from whatever rotation they are currently on.',
						),
					isDefault: z
						.boolean()
						.describe(
							"Whether this is the organization's default rotation, applied to every user without a rotation of their own. This can only be true when the organization has no saved default and is using its virtual default.",
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rotationSchedules.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rotationSchedules.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rotationSchedules.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					name: z.string().min(1).max(255).optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.describe(
							'First day of the rotation (ISO 8601 UTC datetime, RFC 3339 date-time format). The pattern in `days` repeats from this date. The value is converted to UTC before storage, send in UTC `T00:00:00.000Z` to pin an exact day. Moving this re-bases the cycle for every user currently assigned to the rotation.',
						)
						.optional(),
					days: z
						.array(
							z
								.object({
									dayIndex: z
										.number()
										.int()
										.min(0)
										.describe(
											'Position of the day in the rotation, starting at 0 on `startDate`',
										),
									dayType: z.union([
										z.literal('WORKING'),
										z.literal('NON_WORKING'),
									]),
									seconds: z
										.number()
										.int()
										.min(0)
										.max(86400)
										.describe(
											'Seconds worked on that day. Always 0 for a `NON_WORKING` day.',
										),
								})
								.strict(),
						)
						.min(1)
						.max(30)
						.describe(
							'The repeating pattern, one entry per day of the cycle, ordered by `dayIndex`. Replaces the cycle in full rather than merging per entry, so send every day you want to keep. Changing it re-bases the cycle for every user currently assigned to the rotation.',
						)
						.optional(),
					users: z
						.object({
							addedIds: z
								.array(z.number().int())
								.max(100)
								.describe(
									'Users to assign to this rotation. Each user is removed from whatever rotation they are currently on. A user already on this rotation is a no-op.',
								)
								.optional(),
							removedIds: z
								.array(z.number().int())
								.max(100)
								.describe(
									'Users to unassign from this rotation, returning them to the organization default rotation. Ids that are not currently assigned to this rotation are ignored, so this can never unassign a user from a different rotation.',
								)
								.optional(),
						})
						.strict()
						.describe(
							'Assignment changes to apply alongside the field updates. Each list is de-duplicated, capped at 100 entries per request, and sending the same user id in both is rejected.',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'rotationSchedules.listAssignedUsers': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Assigned Users returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequestPortals.create': z
		.object({
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string().describe('Title of the portal'),
					welcomeText: z
						.string()
						.nullable()
						.describe('Description text describing the portal')
						.optional(),
					descriptionPlaceholder: z
						.string()
						.nullable()
						.describe('Placeholder text for the description field')
						.optional(),
					contactInformation: z
						.string()
						.nullable()
						.describe(
							'Contact of the person creating the portal (email or phone number)',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the portal is located')
						.optional(),
					assetId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset related to the portal')
						.optional(),
					emailOnly: z
						.boolean()
						.nullable()
						.describe(
							'Allow request creation with email only to contact the requester',
						)
						.optional(),
					sendEmailNotification: z
						.boolean()
						.nullable()
						.describe(
							'Send email notifications to the portal requesters with status updates on their requests',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequestPortals.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('max number of Work Request Portals returned')
						.optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'workRequestPortals.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequestPortals.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			body: z
				.object({
					title: z.string().describe('Title of the portal').optional(),
					welcomeText: z
						.string()
						.nullable()
						.describe('Description text describing the portal')
						.optional(),
					descriptionPlaceholder: z
						.string()
						.nullable()
						.describe('Placeholder text for the description field')
						.optional(),
					contactInformation: z
						.string()
						.nullable()
						.describe(
							'Contact of the person creating the portal (email or phone number)',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the portal is located')
						.optional(),
					assetId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset related to the portal')
						.optional(),
					emailOnly: z
						.boolean()
						.nullable()
						.describe(
							'Allow request creation with email only to contact the requester',
						)
						.optional(),
					sendEmailNotification: z
						.boolean()
						.nullable()
						.describe(
							'Send email notifications to the portal requesters with status updates on their requests',
						)
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'workRequestPortals.delete': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			query: z
				.object({ skipWebhook: z.boolean().optional() })
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customers.list': z
		.object({
			query: z
				.object({
					cursor: z.string().describe('Last pagination reference').optional(),
					limit: z
						.number()
						.int()
						.min(1)
						.max(200)
						.describe('Maximum number of Customers returned')
						.optional(),
					expand: z.array(z.literal('extra_fields')).optional(),
				})
				.strict()
				.optional(),
			organizationId: z.number().int().optional(),
			organizationIds: z.string().min(1).optional(),
		})
		.strict()
		.refine(
			(value) =>
				!(
					value.organizationId !== undefined &&
					value.organizationIds !== undefined
				),
			{ message: 'Pass organizationId or organizationIds, not both.' },
		),
	'customers.create': z
		.object({
			body: z
				.object({
					name: z.string().describe('Name of the customer'),
					description: z
						.string()
						.nullable()
						.describe('Description of the customer')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe('Customer custom fields, keyed by field label')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customers.get': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
	'customers.update': z
		.object({
			path: z.object({ id: z.number().int() }).strict(),
			body: z
				.object({
					name: z.string().describe('Name of the customer').optional(),
					description: z
						.string()
						.nullable()
						.describe('Description of the customer')
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe('Customer custom fields, keyed by field label')
						.optional(),
				})
				.strict(),
			organizationId: z.number().int().optional(),
		})
		.strict(),
} as const;

export const MaintainxEndpointOutputSchemas = {
	'assets.create': z.object({
		id: z.number().int().describe('Global ID of the asset'),
	}),
	'assets.list': z.object({
		assets: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the asset'),
				name: z.string(),
				description: z.string().nullable(),
				parentId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the parent asset'),
				criticalityId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the criticality of the asset'),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the location where the asset is located'),
				serialNumber: z
					.string()
					.nullable()
					.describe('Serial number of the asset'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the asset was created'),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the asset was last updated. This doesn't include comments",
					),
				creatorId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the asset creator'),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
				externalId: z
					.string()
					.nullable()
					.describe('External ID for this asset, unique per organization.')
					.optional(),
				barcode: z
					.string()
					.describe('String encoded barcode (expand with query parameter)')
					.optional(),
				teamIds: z
					.array(z.number().int())
					.describe(
						'List of teams responsible for the asset (expand with query parameter)',
					)
					.optional(),
				assetTypes: z
					.array(z.string())
					.describe('List of asset types (expand with query parameter)')
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field") (expand with query parameter)',
					)
					.optional(),
				vendorIds: z
					.array(z.number())
					.describe('Vendor IDs (expand with query parameter)')
					.optional(),
				depreciation: z
					.object({
						id: z
							.number()
							.describe('Global ID of the asset depreciation.')
							.optional(),
						accumulatedDepreciation: z
							.number()
							.nullable()
							.describe('Accumulated depreciation of the asset.')
							.optional(),
						annualDepreciation: z
							.number()
							.nullable()
							.describe('Annual depreciation of the asset.')
							.optional(),
						depreciationStartDate: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date at which the asset depreciation started.')
							.optional(),
						currentBookValue: z
							.number()
							.nullable()
							.describe('Current book value of the asset.')
							.optional(),
						purchasePrice: z
							.number()
							.nullable()
							.describe('Purchase price of the asset.')
							.optional(),
						purchaseDate: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date & time at which the asset was purchased.')
							.optional(),
						salvageValue: z
							.number()
							.nullable()
							.describe('Salvage value of the asset.')
							.optional(),
						usefulLifeYears: z
							.number()
							.nullable()
							.describe('Useful life of the asset in years.')
							.optional(),
						yearsDepreciated: z
							.number()
							.nullable()
							.describe('Years depreciated of the asset.')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe(
								'Date & time at which the asset depreciation was created.',
							)
							.optional(),
						archivedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe(
								'Date & time at which the asset depreciation was archived.',
							)
							.optional(),
					})
					.describe(
						'Depreciation information of the asset (expand with query parameter)',
					)
					.optional(),
				status: z
					.object({
						id: z
							.number()
							.describe('Global ID of the asset status.')
							.optional(),
						status: z
							.union([
								z.literal('IGNORE'),
								z.literal('OFFLINE'),
								z.literal('ONLINE'),
							])
							.describe('Asset status value.')
							.optional(),
						downtimeType: z
							.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
							.nullable()
							.optional(),
						startedAt: z
							.string()
							.datetime({ offset: true })
							.describe('Asset status effective start date.')
							.optional(),
						endedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Asset status effective end date.')
							.optional(),
						description: z.string().nullable().optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset status was created.')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								'Date & time at which the asset status was last updated.',
							)
							.optional(),
						deletedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date & time at which the asset status was deleted.')
							.optional(),
						customStatus: z
							.object({
								id: z.number().optional(),
								label: z.string(),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe(
										'Date & time at which the asset custom status was created.',
									)
									.optional(),
								updatedAt: z
									.string()
									.datetime({ offset: true })
									.describe(
										'Date & time at which the asset custom status was last updated.',
									)
									.optional(),
								deletedAt: z
									.string()
									.datetime({ offset: true })
									.nullable()
									.describe(
										'Date at which the asset custom status was deleted.',
									)
									.optional(),
							})
							.nullable()
							.describe('Custom status assigned to asset.')
							.optional(),
					})
					.describe(
						'Status information of the asset (expand with query parameter)',
					)
					.optional(),
				manufacturer: z
					.string()
					.describe(
						'Name of the manufacturer of the asset (expand with query parameter)',
					)
					.optional(),
				model: z
					.string()
					.describe(
						'Name of the model of the asset (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Assets.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Assets.',
			),
	}),
	'assets.getByExternalId': z.object({
		asset: z.object({
			id: z.number().int().describe('Global ID of the asset'),
			name: z.string(),
			globalUuid: z
				.string()
				.nullable()
				.describe(
					'Global unique identifier of the asset used to identify assets as they are being transferred',
				)
				.optional(),
			currentOwnerId: z
				.number()
				.describe(
					'Organization id that currently has the active version of this asset',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			description: z.string().nullable().optional(),
			criticalityId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the criticality of the asset')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of teams responsible for the asset')
				.optional(),
			assetTypes: z
				.array(z.string())
				.describe('List of asset types')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent asset')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the asset's children")
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the asset is located')
				.optional(),
			serialNumber: z
				.string()
				.nullable()
				.describe('Serial number of the asset')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the asset')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the asset was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the asset was deleted')
				.optional(),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset creator')
				.optional(),
			depreciation: z
				.object({
					id: z
						.number()
						.describe('Global ID of the asset depreciation.')
						.optional(),
					accumulatedDepreciation: z
						.number()
						.nullable()
						.describe('Accumulated depreciation of the asset.')
						.optional(),
					annualDepreciation: z
						.number()
						.nullable()
						.describe('Annual depreciation of the asset.')
						.optional(),
					depreciationStartDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the asset depreciation started.')
						.optional(),
					currentBookValue: z
						.number()
						.nullable()
						.describe('Current book value of the asset.')
						.optional(),
					purchasePrice: z
						.number()
						.nullable()
						.describe('Purchase price of the asset.')
						.optional(),
					purchaseDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset was purchased.')
						.optional(),
					salvageValue: z
						.number()
						.nullable()
						.describe('Salvage value of the asset.')
						.optional(),
					usefulLifeYears: z
						.number()
						.nullable()
						.describe('Useful life of the asset in years.')
						.optional(),
					yearsDepreciated: z
						.number()
						.nullable()
						.describe('Years depreciated of the asset.')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was created.',
						)
						.optional(),
					archivedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was archived.',
						)
						.optional(),
				})
				.nullable()
				.describe('Depreciation information of the asset')
				.optional(),
			manufacturer: z
				.string()
				.nullable()
				.describe('Name of the manufacturer of the asset')
				.optional(),
			model: z
				.string()
				.nullable()
				.describe('Name of the model of the asset')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this asset, unique per organization.')
				.optional(),
			status: z
				.object({
					id: z.number().describe('Global ID of the asset status.').optional(),
					status: z
						.union([
							z.literal('IGNORE'),
							z.literal('OFFLINE'),
							z.literal('ONLINE'),
						])
						.describe('Asset status value.')
						.optional(),
					downtimeType: z
						.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
						.nullable()
						.optional(),
					startedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Asset status effective start date.')
						.optional(),
					endedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Asset status effective end date.')
						.optional(),
					description: z.string().nullable().optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was created.')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was last updated.')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset status was deleted.')
						.optional(),
					customStatus: z
						.object({
							id: z.number().optional(),
							label: z.string(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was created.',
								)
								.optional(),
							updatedAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was last updated.',
								)
								.optional(),
							deletedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset custom status was deleted.')
								.optional(),
							downtimeType: z
								.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
								.nullable()
								.describe(
									'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
								)
								.optional(),
						})
						.nullable()
						.describe('Custom status assigned to asset.')
						.optional(),
					customStatusId: z
						.number()
						.nullable()
						.describe('Please use customStatus instead.')
						.optional(),
				})
				.nullable()
				.describe('Status information of the asset')
				.optional(),
		}),
	}),
	'assets.upsertByExternalId': z.object({
		asset: z.object({
			id: z.number().int().describe('Global ID of the asset'),
			name: z.string(),
			globalUuid: z
				.string()
				.nullable()
				.describe(
					'Global unique identifier of the asset used to identify assets as they are being transferred',
				)
				.optional(),
			currentOwnerId: z
				.number()
				.describe(
					'Organization id that currently has the active version of this asset',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			description: z.string().nullable().optional(),
			criticalityId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the criticality of the asset')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of teams responsible for the asset')
				.optional(),
			assetTypes: z
				.array(z.string())
				.describe('List of asset types')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent asset')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the asset's children")
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the asset is located')
				.optional(),
			serialNumber: z
				.string()
				.nullable()
				.describe('Serial number of the asset')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the asset')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the asset was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the asset was deleted')
				.optional(),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset creator')
				.optional(),
			depreciation: z
				.object({
					id: z
						.number()
						.describe('Global ID of the asset depreciation.')
						.optional(),
					accumulatedDepreciation: z
						.number()
						.nullable()
						.describe('Accumulated depreciation of the asset.')
						.optional(),
					annualDepreciation: z
						.number()
						.nullable()
						.describe('Annual depreciation of the asset.')
						.optional(),
					depreciationStartDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the asset depreciation started.')
						.optional(),
					currentBookValue: z
						.number()
						.nullable()
						.describe('Current book value of the asset.')
						.optional(),
					purchasePrice: z
						.number()
						.nullable()
						.describe('Purchase price of the asset.')
						.optional(),
					purchaseDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset was purchased.')
						.optional(),
					salvageValue: z
						.number()
						.nullable()
						.describe('Salvage value of the asset.')
						.optional(),
					usefulLifeYears: z
						.number()
						.nullable()
						.describe('Useful life of the asset in years.')
						.optional(),
					yearsDepreciated: z
						.number()
						.nullable()
						.describe('Years depreciated of the asset.')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was created.',
						)
						.optional(),
					archivedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was archived.',
						)
						.optional(),
				})
				.nullable()
				.describe('Depreciation information of the asset')
				.optional(),
			manufacturer: z
				.string()
				.nullable()
				.describe('Name of the manufacturer of the asset')
				.optional(),
			model: z
				.string()
				.nullable()
				.describe('Name of the model of the asset')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this asset, unique per organization.')
				.optional(),
		}),
	}),
	'assets.deleteByExternalId': z.undefined(),
	'assets.get': z.object({
		asset: z.object({
			id: z.number().int().describe('Global ID of the asset'),
			name: z.string(),
			globalUuid: z
				.string()
				.nullable()
				.describe(
					'Global unique identifier of the asset used to identify assets as they are being transferred',
				)
				.optional(),
			currentOwnerId: z
				.number()
				.describe(
					'Organization id that currently has the active version of this asset',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			description: z.string().nullable().optional(),
			criticalityId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the criticality of the asset')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of teams responsible for the asset')
				.optional(),
			assetTypes: z
				.array(z.string())
				.describe('List of asset types')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent asset')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the asset's children")
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the asset is located')
				.optional(),
			serialNumber: z
				.string()
				.nullable()
				.describe('Serial number of the asset')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the asset')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the asset was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the asset was deleted')
				.optional(),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset creator')
				.optional(),
			depreciation: z
				.object({
					id: z
						.number()
						.describe('Global ID of the asset depreciation.')
						.optional(),
					accumulatedDepreciation: z
						.number()
						.nullable()
						.describe('Accumulated depreciation of the asset.')
						.optional(),
					annualDepreciation: z
						.number()
						.nullable()
						.describe('Annual depreciation of the asset.')
						.optional(),
					depreciationStartDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the asset depreciation started.')
						.optional(),
					currentBookValue: z
						.number()
						.nullable()
						.describe('Current book value of the asset.')
						.optional(),
					purchasePrice: z
						.number()
						.nullable()
						.describe('Purchase price of the asset.')
						.optional(),
					purchaseDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset was purchased.')
						.optional(),
					salvageValue: z
						.number()
						.nullable()
						.describe('Salvage value of the asset.')
						.optional(),
					usefulLifeYears: z
						.number()
						.nullable()
						.describe('Useful life of the asset in years.')
						.optional(),
					yearsDepreciated: z
						.number()
						.nullable()
						.describe('Years depreciated of the asset.')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was created.',
						)
						.optional(),
					archivedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was archived.',
						)
						.optional(),
				})
				.nullable()
				.describe('Depreciation information of the asset')
				.optional(),
			manufacturer: z
				.string()
				.nullable()
				.describe('Name of the manufacturer of the asset')
				.optional(),
			model: z
				.string()
				.nullable()
				.describe('Name of the model of the asset')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this asset, unique per organization.')
				.optional(),
			status: z
				.object({
					id: z.number().describe('Global ID of the asset status.').optional(),
					status: z
						.union([
							z.literal('IGNORE'),
							z.literal('OFFLINE'),
							z.literal('ONLINE'),
						])
						.describe('Asset status value.')
						.optional(),
					downtimeType: z
						.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
						.nullable()
						.optional(),
					startedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Asset status effective start date.')
						.optional(),
					endedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Asset status effective end date.')
						.optional(),
					description: z.string().nullable().optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was created.')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was last updated.')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset status was deleted.')
						.optional(),
					customStatus: z
						.object({
							id: z.number().optional(),
							label: z.string(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was created.',
								)
								.optional(),
							updatedAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was last updated.',
								)
								.optional(),
							deletedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset custom status was deleted.')
								.optional(),
							downtimeType: z
								.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
								.nullable()
								.describe(
									'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
								)
								.optional(),
						})
						.nullable()
						.describe('Custom status assigned to asset.')
						.optional(),
					customStatusId: z
						.number()
						.nullable()
						.describe('Please use customStatus instead.')
						.optional(),
				})
				.nullable()
				.describe('Status information of the asset')
				.optional(),
		}),
	}),
	'assets.update': z.object({
		asset: z.object({
			id: z.number().int().describe('Global ID of the asset'),
			name: z.string(),
			globalUuid: z
				.string()
				.nullable()
				.describe(
					'Global unique identifier of the asset used to identify assets as they are being transferred',
				)
				.optional(),
			currentOwnerId: z
				.number()
				.describe(
					'Organization id that currently has the active version of this asset',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			description: z.string().nullable().optional(),
			criticalityId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the criticality of the asset')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of teams responsible for the asset')
				.optional(),
			assetTypes: z
				.array(z.string())
				.describe('List of asset types')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent asset')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the asset's children")
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the asset is located')
				.optional(),
			serialNumber: z
				.string()
				.nullable()
				.describe('Serial number of the asset')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the asset')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "My Custom Field")',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the asset was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the asset was deleted')
				.optional(),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset creator')
				.optional(),
			depreciation: z
				.object({
					id: z
						.number()
						.describe('Global ID of the asset depreciation.')
						.optional(),
					accumulatedDepreciation: z
						.number()
						.nullable()
						.describe('Accumulated depreciation of the asset.')
						.optional(),
					annualDepreciation: z
						.number()
						.nullable()
						.describe('Annual depreciation of the asset.')
						.optional(),
					depreciationStartDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date at which the asset depreciation started.')
						.optional(),
					currentBookValue: z
						.number()
						.nullable()
						.describe('Current book value of the asset.')
						.optional(),
					purchasePrice: z
						.number()
						.nullable()
						.describe('Purchase price of the asset.')
						.optional(),
					purchaseDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset was purchased.')
						.optional(),
					salvageValue: z
						.number()
						.nullable()
						.describe('Salvage value of the asset.')
						.optional(),
					usefulLifeYears: z
						.number()
						.nullable()
						.describe('Useful life of the asset in years.')
						.optional(),
					yearsDepreciated: z
						.number()
						.nullable()
						.describe('Years depreciated of the asset.')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was created.',
						)
						.optional(),
					archivedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the asset depreciation was archived.',
						)
						.optional(),
				})
				.nullable()
				.describe('Depreciation information of the asset')
				.optional(),
			manufacturer: z
				.string()
				.nullable()
				.describe('Name of the manufacturer of the asset')
				.optional(),
			model: z
				.string()
				.nullable()
				.describe('Name of the model of the asset')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this asset, unique per organization.')
				.optional(),
		}),
	}),
	'assets.delete': z.undefined(),
	'assets.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'assets.removeAttachment': z.undefined(),
	'assets.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'assets.createStatus': z.object({
		assetStatus: z.object({
			id: z.number().describe('Global ID of the asset status.'),
			downtimeType: z
				.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
				.nullable()
				.optional(),
			status: z
				.union([z.literal('IGNORE'), z.literal('OFFLINE'), z.literal('ONLINE')])
				.describe('Asset status value.'),
			startedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Asset status effective start date.'),
			customStatusId: z
				.number()
				.nullable()
				.describe('Id of the custom status assigned to asset.')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset status was last updated.')
				.optional(),
		}),
	}),
	'assetStatuses.list': z.object({
		assetStatuses: z.array(
			z.object({
				id: z.number().describe('Global ID of the asset status.').optional(),
				customStatusId: z
					.number()
					.nullable()
					.describe('Id of the custom status assigned to asset.')
					.optional(),
				assetId: z
					.number()
					.describe('Global Parent asset ID of the asset status.')
					.optional(),
				status: z
					.union([
						z.literal('IGNORE'),
						z.literal('OFFLINE'),
						z.literal('ONLINE'),
					])
					.describe('Asset status value.')
					.optional(),
				downtimeType: z
					.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
					.nullable()
					.describe('Downtime type of the asset status.')
					.optional(),
				startedAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the asset status was started at.')
					.optional(),
				endedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the asset status ended at. Null means this status is still active, and is the current one.',
					)
					.optional(),
				organizationId: z
					.number()
					.describe('The Organization ID of the asset status.')
					.optional(),
				creatorId: z
					.number()
					.describe('The Creator ID of the asset status.')
					.optional(),
				updaterId: z
					.number()
					.nullable()
					.describe('The Updater ID of the asset status.')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						'Date & time at which the asset status was created. This is the default sort by field, by descending (newest firsts)',
					)
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the asset status was last updated.')
					.optional(),
				deletedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the asset status was deleted.')
					.optional(),
				description: z
					.string()
					.nullable()
					.describe('Description of the asset status.')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Asset Statuses.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Asset Statuses.',
			),
	}),
	'assetStatuses.update': z.object({
		assetStatus: z.object({
			id: z.number().describe('Global ID of the asset status.'),
			customStatusId: z
				.number()
				.nullable()
				.describe('Id of the custom status assigned to asset.')
				.optional(),
			status: z
				.union([z.literal('IGNORE'), z.literal('OFFLINE'), z.literal('ONLINE')])
				.describe('Asset status value.')
				.optional(),
			downtimeType: z
				.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
				.nullable()
				.optional(),
			startedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Asset status effective start date.'),
			endedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Asset status effective end date.')
				.optional(),
			description: z.string().nullable().optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset status was created.')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset status was last updated.')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the asset status was deleted.')
				.optional(),
		}),
	}),
	'assetCriticalities.list': z.object({
		assetCriticalities: z.array(
			z.object({
				id: z
					.number()
					.int()
					.describe(
						"Global ID of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
					),
				label: z
					.string()
					.describe(
						"The label of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
					),
				level: z
					.number()
					.int()
					.describe(
						"The level of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
					),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Asset Criticalities.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Asset Criticalities.',
			),
	}),
	'assetCriticalities.get': z.object({
		assetCriticality: z.object({
			id: z
				.number()
				.int()
				.describe(
					"Global ID of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
				),
			label: z
				.string()
				.describe(
					"The label of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
				),
			level: z
				.number()
				.int()
				.describe(
					"The level of the criticality. <a href='https://help.getmaintainx.com/about-assets#criticality' target='_blank'>Learn more</a>",
				),
		}),
	}),
	'assetCustomStatuses.createAssetCustomStatusType': z.object({
		id: z.number(),
	}),
	'assetCustomStatuses.list': z.object({
		assetCustomStatuses: z.array(
			z.object({
				id: z.number(),
				label: z.string(),
				baseAssetStatus: z.union([
					z.literal('IGNORE'),
					z.literal('OFFLINE'),
					z.literal('ONLINE'),
				]),
				downtimeType: z
					.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
					.nullable()
					.describe(
						'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
					)
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the asset custom status was created.')
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						'Date & time at which the asset custom status was last updated.',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe(
				'The cursor to retrieve the next page of Asset Custom Statuses.',
			),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Asset Custom Statuses.',
			),
	}),
	'assetCustomStatuses.get': z.object({
		assetCustomStatus: z.object({
			id: z.number().optional(),
			baseAssetStatus: z.union([
				z.literal('IGNORE'),
				z.literal('OFFLINE'),
				z.literal('ONLINE'),
			]),
			label: z.string(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the asset custom status was created.')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					'Date & time at which the asset custom status was last updated.',
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the asset custom status was deleted.')
				.optional(),
			downtimeType: z
				.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
				.nullable()
				.describe(
					'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
				)
				.optional(),
		}),
	}),
	'assetCustomStatuses.update': z.object({
		assetcustomstatus: z
			.object({
				id: z.number(),
				baseAssetStatus: z
					.union([
						z.literal('IGNORE'),
						z.literal('OFFLINE'),
						z.literal('ONLINE'),
					])
					.optional(),
				label: z.string().optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the asset custom status was created.')
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						'Date & time at which the asset custom status was last updated.',
					)
					.optional(),
				deletedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date at which the asset custom status was deleted.')
					.optional(),
			})
			.optional(),
	}),
	'assetCustomStatuses.delete': z.undefined(),
	'categories.create': z.object({
		id: z.number().int().describe('Global ID of the category.'),
	}),
	'categories.list': z.object({
		categories: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the category.'),
				label: z.string().describe('Label used when displaying the category.'),
				description: z
					.string()
					.describe('Description field for additional information.')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Categories.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Categories.',
			),
	}),
	'categories.get': z.object({
		category: z.object({
			id: z.number().int().describe('Global ID of the category.'),
			label: z.string().describe('Label used when displaying the category.'),
			description: z
				.string()
				.describe('Description field for additional information.')
				.optional(),
			workOrderCount: z
				.number()
				.int()
				.describe(
					'The amount of work order using that category in your organization.',
				)
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the category was last updated.')
				.optional(),
		}),
	}),
	'categories.update': z.object({
		category: z.object({
			id: z.number().int().describe('Global ID of the category.').optional(),
			label: z.string().describe('Label used when displaying the category.'),
			description: z
				.string()
				.describe('Description field for additional information.')
				.optional(),
			workOrderCount: z
				.number()
				.int()
				.describe(
					'The amount of work order using that category in your organization.',
				)
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the category was last updated.')
				.optional(),
		}),
	}),
	'categories.delete': z.undefined(),
	'conversations.list': z.object({
		conversations: z.array(
			z.object({
				id: z.number().describe('Global ID of the conversation'),
				type: z
					.union([z.literal('GROUP'), z.literal('DM'), z.literal('TEAM')])
					.describe('Type of conversation'),
				name: z
					.string()
					.nullable()
					.describe('Display name of the conversation')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Conversations.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Conversations.',
			),
	}),
	'conversations.listMembers': z.object({
		members: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the user'),
				firstName: z.string(),
				lastName: z.string(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Members.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Members.',
			),
	}),
	'conversations.createMessageInConversation': z.object({
		id: z.number().describe('Global ID of the message'),
	}),
	'versions.list': z.array(z.object({ version: z.string() })),
	'locations.create': z.object({
		id: z.number().int().describe('Global ID of the location'),
	}),
	'locations.list': z.object({
		locations: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the location'),
				name: z.string(),
				description: z.string().nullable().optional(),
				address: z
					.string()
					.nullable()
					.describe('Postal address of the location')
					.optional(),
				parentId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the parent location')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the location was created')
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the location was last updated. This doesn't include comments",
					)
					.optional(),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
				externalId: z
					.string()
					.nullable()
					.describe('External ID for this location, unique per organization.')
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department") (expand with query parameter)',
					)
					.optional(),
				teamIds: z
					.array(z.number())
					.describe('Team IDs (expand with query parameter)')
					.optional(),
				vendorIds: z
					.array(z.number())
					.describe('Vendor IDs (expand with query parameter)')
					.optional(),
				barcode: z
					.string()
					.describe('String encoded barcode (expand with query parameter)')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Locations.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Locations.',
			),
	}),
	'locations.getByExternalId': z.object({
		location: z.object({
			id: z.number().int().describe('Global ID of the location'),
			name: z.string(),
			description: z.string().nullable().optional(),
			address: z
				.string()
				.nullable()
				.describe('Postal address of the location')
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent location')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the location's children")
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the location')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			teamIds: z.array(z.number()).describe('Team IDs').optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the location was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the location was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the location was deleted')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this location, unique per organization.')
				.optional(),
		}),
	}),
	'locations.upsertByExternalId': z.object({
		location: z.object({
			id: z.number().int().describe('Global ID of the location'),
			name: z.string(),
			description: z.string().nullable().optional(),
			address: z
				.string()
				.nullable()
				.describe('Postal address of the location')
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent location')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the location's children")
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the location')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			teamIds: z.array(z.number()).describe('Team IDs').optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the location was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the location was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the location was deleted')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this location, unique per organization.')
				.optional(),
		}),
	}),
	'locations.deleteByExternalId': z.undefined(),
	'locations.get': z.object({
		location: z.object({
			id: z.number().int().describe('Global ID of the location'),
			name: z.string(),
			description: z.string().nullable().optional(),
			address: z
				.string()
				.nullable()
				.describe('Postal address of the location')
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent location')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the location's children")
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the location')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			teamIds: z.array(z.number()).describe('Team IDs').optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the location was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the location was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the location was deleted')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this location, unique per organization.')
				.optional(),
		}),
	}),
	'locations.update': z.object({
		location: z.object({
			id: z.number().int().describe('Global ID of the location'),
			name: z.string(),
			description: z.string().nullable().optional(),
			address: z
				.string()
				.nullable()
				.describe('Postal address of the location')
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the parent location')
				.optional(),
			childrenIds: z
				.array(z.number())
				.nullable()
				.describe("IDs of the location's children")
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the location')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			teamIds: z.array(z.number()).describe('Team IDs').optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the location was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the location was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the location was deleted')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this location, unique per organization.')
				.optional(),
		}),
	}),
	'locations.delete': z.undefined(),
	'locations.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'locations.removeAttachment': z.undefined(),
	'locations.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'maintenancePlans.create': z.object({
		id: z.number().describe('ID of the created maintenance plan.'),
	}),
	'maintenancePlans.list': z.object({
		maintenancePlans: z.array(
			z.object({
				id: z.number().describe('Unique ID of the maintenance plan.'),
				name: z.string().describe('Name of the maintenance plan.'),
				organizationId: z
					.number()
					.describe('ID of the organization this plan belongs to.'),
				startDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('The first due date for generated work orders.'),
				workOrderStartDatePadding: z
					.number()
					.nullable()
					.describe(
						'Hours between the start date and due date of generated work orders. Deprecated: use workOrderStartDateOffset instead.',
					),
				workOrderStartDateOffset: z
					.object({
						value: z
							.number()
							.describe(
								'The numeric value of the offset between the work order start date and the due date. Must be >= 1. Per-unit caps: HOUR <= 8760, DAY <= 365, WEEK <= 52.',
							),
						unit: z
							.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
							.describe('The unit of the work order start date offset.'),
					})
					.nullable()
					.describe(
						'Offset between the work order start date and the due date, expressed as a (value, unit) pair.',
					),
				workOrderStartDateFixedDay: z
					.number()
					.nullable()
					.describe(
						'Day of month for fixed-day work order start dates. Null means the plan uses relative offset behavior.',
					),
				blueprintEstimatedTime: z
					.number()
					.nullable()
					.describe(
						'Estimated time (in minutes) from the work order blueprint.',
					),
				triggerType: z
					.union([
						z.literal('CALENDAR'),
						z.literal('METER'),
						z.literal('CALENDAR_OR_METER'),
					])
					.describe(
						'What triggers work order generation. METER and CALENDAR_OR_METER require the meter configuration fields.',
					),
				intervalStrategy: z
					.union([z.literal('FIXED'), z.literal('FLOATING')])
					.describe(
						'The interval strategy for the schedule. FLOATING requires a PERIODICALLY recurrence, and CALENDAR_OR_METER plans must use FLOATING.',
					),
				recurrence: z
					.union([
						z.object({ type: z.literal('DAILY') }),
						z.object({
							type: z.literal('WEEKLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of weeks between occurrences'),
							days: z
								.array(
									z.union([
										z.literal('MONDAY'),
										z.literal('TUESDAY'),
										z.literal('WEDNESDAY'),
										z.literal('THURSDAY'),
										z.literal('FRIDAY'),
										z.literal('SATURDAY'),
										z.literal('SUNDAY'),
									]),
								)
								.describe('Days of the week the event will occur'),
						}),
						z.object({
							type: z.literal('MONTHLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of months between occurrences'),
							day: z
								.number()
								.int()
								.min(1)
								.max(31)
								.describe('Day of the month the event will occur'),
						}),
						z.object({
							type: z.literal('YEARLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of years between occurrences'),
						}),
						z.object({
							type: z.literal('PERIODICALLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe(
									'Number of seconds after the previous due date. Required for plans whose intervalStrategy is FLOATING, and rejected for any other interval strategy.',
								),
						}),
						z.object({
							type: z.literal('MONTHLY_BY_WEEKDAY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of months between occurrences'),
							weekOfMonth: z
								.union([
									z.literal('FIRST'),
									z.literal('SECOND'),
									z.literal('THIRD'),
									z.literal('FOURTH'),
									z.literal('LAST'),
								])
								.describe('Which week of the month the event will occur'),
							dayOfWeek: z
								.union([
									z.literal('SUNDAY'),
									z.literal('MONDAY'),
									z.literal('TUESDAY'),
									z.literal('WEDNESDAY'),
									z.literal('THURSDAY'),
									z.literal('FRIDAY'),
									z.literal('SATURDAY'),
								])
								.describe('Day of the week the event will occur'),
						}),
					])
					.describe('The recurrence schedule configuration.'),
				planningHorizon: z
					.object({
						value: z
							.number()
							.describe('The numeric value of the planning horizon.'),
						unit: z
							.union([
								z.literal('DAY'),
								z.literal('WEEK'),
								z.literal('MONTH'),
								z.literal('YEAR'),
							])
							.describe('The unit of the planning horizon.'),
					})
					.describe('How far ahead to generate work orders.'),
				meterId: z
					.number()
					.int()
					.nullable()
					.describe(
						'Global ID of the meter driving this plan. Null unless triggerType is METER or CALENDAR_OR_METER.',
					)
					.optional(),
				meterTriggerCondition: z
					.union([z.literal('INCREASED_BY'), z.literal('DECREASED_BY')])
					.nullable()
					.describe(
						'Direction the meter must move to trigger work order generation. INCREASED_BY suits meters that climb (odometer, run hours); DECREASED_BY suits meters that fall (fuel level, coolant).',
					)
					.optional(),
				meterIntervalValue: z
					.number()
					.int()
					.nullable()
					.describe("Usage cycle between work orders, in the meter's own unit.")
					.optional(),
				meterHorizonValue: z
					.number()
					.int()
					.nullable()
					.describe(
						'Lead buffer, in meter units, for generating the work order before the next due value is reached.',
					)
					.optional(),
				meterNextDueValue: z
					.number()
					.int()
					.nullable()
					.describe('Meter reading at which the next work order is due.')
					.optional(),
				meterGenerationStartOffset: z
					.object({
						value: z
							.number()
							.int()
							.describe('The numeric value of the offset.'),
						unit: z
							.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
							.describe('The unit of the meter generation start offset.'),
					})
					.nullable()
					.describe(
						'How far before the due date a meter-triggered work order starts, as a (value, unit) pair. Independent from workOrderStartDateOffset, which only applies to calendar triggers.',
					)
					.optional(),
				meterGenerationDueOffset: z
					.object({
						value: z
							.number()
							.int()
							.describe('The numeric value of the offset.'),
						unit: z
							.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
							.describe('The unit of the meter generation due offset.'),
					})
					.nullable()
					.describe(
						'How long after the meter threshold is crossed a generated work order is due, as a (value, unit) pair.',
					)
					.optional(),
				workOrderBlueprintId: z
					.number()
					.describe(
						'ID of the maintenance plan work order blueprint used to generate work orders. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
					),
				assets: z
					.array(
						z.object({
							id: z
								.number()
								.describe(
									'ID of the plan-asset association. For plans whose assets are set on their work order blueprints, this is the asset ID.',
								),
							assetId: z.number().describe('ID of the asset.'),
						}),
					)
					.describe(
						"Assets associated with this maintenance plan. For plans whose assets are set on their work order blueprints, this is every asset across the plan's blueprints, including multi-cycle overrides.",
					),
				intervals: z
					.array(
						z.object({
							id: z.number().describe('ID of the interval.'),
							interval: z
								.number()
								.describe(
									"The cycle number at which this interval's blueprint is used.",
								),
							workOrderBlueprintId: z
								.number()
								.describe(
									'ID of the maintenance plan work order blueprint for this cycle. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
								),
						}),
					)
					.describe(
						'Multi-cycle intervals. Each interval specifies a cycle number and a different work order blueprint.',
					),
				nextCycleOccurrence: z
					.number()
					.nullable()
					.describe('Which cycle in the multi-cycle sequence comes next.'),
				nextScheduledWorkOrderDueDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'The computed due date for the next work order to be generated.',
					),
				lastPlannedDueDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('The due date of the most recently planned work order.'),
				nextWorkOrderGenerationAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('When the next batch of work orders will be generated.'),
				lastWorkOrderGeneratedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('When work orders were last generated for this plan.'),
				creatorId: z.number().describe('ID of the user who created this plan.'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('When this plan was created.'),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('When this plan was last updated.'),
				archivedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('When this plan was archived, or null if active.'),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Maintenance Plans.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Maintenance Plans.',
			),
	}),
	'maintenancePlans.createWorkOrderBlueprint': z.object({
		id: z.number().describe('ID of the created work order blueprint.'),
	}),
	'maintenancePlans.get': z.object({
		maintenancePlan: z.object({
			id: z.number().describe('Unique ID of the maintenance plan.'),
			name: z.string().describe('Name of the maintenance plan.'),
			organizationId: z
				.number()
				.describe('ID of the organization this plan belongs to.'),
			startDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('The first due date for generated work orders.'),
			workOrderStartDatePadding: z
				.number()
				.nullable()
				.describe(
					'Hours between the start date and due date of generated work orders. Deprecated: use workOrderStartDateOffset instead.',
				),
			workOrderStartDateOffset: z
				.object({
					value: z
						.number()
						.describe(
							'The numeric value of the offset between the work order start date and the due date. Must be >= 1. Per-unit caps: HOUR <= 8760, DAY <= 365, WEEK <= 52.',
						),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the work order start date offset.'),
				})
				.nullable()
				.describe(
					'Offset between the work order start date and the due date, expressed as a (value, unit) pair.',
				),
			workOrderStartDateFixedDay: z
				.number()
				.nullable()
				.describe(
					'Day of month for fixed-day work order start dates. Null means the plan uses relative offset behavior.',
				),
			blueprintEstimatedTime: z
				.number()
				.nullable()
				.describe('Estimated time (in minutes) from the work order blueprint.'),
			triggerType: z
				.union([
					z.literal('CALENDAR'),
					z.literal('METER'),
					z.literal('CALENDAR_OR_METER'),
				])
				.describe(
					'What triggers work order generation. METER and CALENDAR_OR_METER require the meter configuration fields.',
				),
			intervalStrategy: z
				.union([z.literal('FIXED'), z.literal('FLOATING')])
				.describe(
					'The interval strategy for the schedule. FLOATING requires a PERIODICALLY recurrence, and CALENDAR_OR_METER plans must use FLOATING.',
				),
			recurrence: z
				.union([
					z.object({ type: z.literal('DAILY') }),
					z.object({
						type: z.literal('WEEKLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of weeks between occurrences'),
						days: z
							.array(
								z.union([
									z.literal('MONDAY'),
									z.literal('TUESDAY'),
									z.literal('WEDNESDAY'),
									z.literal('THURSDAY'),
									z.literal('FRIDAY'),
									z.literal('SATURDAY'),
									z.literal('SUNDAY'),
								]),
							)
							.describe('Days of the week the event will occur'),
					}),
					z.object({
						type: z.literal('MONTHLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of months between occurrences'),
						day: z
							.number()
							.int()
							.min(1)
							.max(31)
							.describe('Day of the month the event will occur'),
					}),
					z.object({
						type: z.literal('YEARLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of years between occurrences'),
					}),
					z.object({
						type: z.literal('PERIODICALLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe(
								'Number of seconds after the previous due date. Required for plans whose intervalStrategy is FLOATING, and rejected for any other interval strategy.',
							),
					}),
					z.object({
						type: z.literal('MONTHLY_BY_WEEKDAY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of months between occurrences'),
						weekOfMonth: z
							.union([
								z.literal('FIRST'),
								z.literal('SECOND'),
								z.literal('THIRD'),
								z.literal('FOURTH'),
								z.literal('LAST'),
							])
							.describe('Which week of the month the event will occur'),
						dayOfWeek: z
							.union([
								z.literal('SUNDAY'),
								z.literal('MONDAY'),
								z.literal('TUESDAY'),
								z.literal('WEDNESDAY'),
								z.literal('THURSDAY'),
								z.literal('FRIDAY'),
								z.literal('SATURDAY'),
							])
							.describe('Day of the week the event will occur'),
					}),
				])
				.describe('The recurrence schedule configuration.'),
			planningHorizon: z
				.object({
					value: z
						.number()
						.describe('The numeric value of the planning horizon.'),
					unit: z
						.union([
							z.literal('DAY'),
							z.literal('WEEK'),
							z.literal('MONTH'),
							z.literal('YEAR'),
						])
						.describe('The unit of the planning horizon.'),
				})
				.describe('How far ahead to generate work orders.'),
			meterId: z
				.number()
				.int()
				.nullable()
				.describe(
					'Global ID of the meter driving this plan. Null unless triggerType is METER or CALENDAR_OR_METER.',
				)
				.optional(),
			meterTriggerCondition: z
				.union([z.literal('INCREASED_BY'), z.literal('DECREASED_BY')])
				.nullable()
				.describe(
					'Direction the meter must move to trigger work order generation. INCREASED_BY suits meters that climb (odometer, run hours); DECREASED_BY suits meters that fall (fuel level, coolant).',
				)
				.optional(),
			meterIntervalValue: z
				.number()
				.int()
				.nullable()
				.describe("Usage cycle between work orders, in the meter's own unit.")
				.optional(),
			meterHorizonValue: z
				.number()
				.int()
				.nullable()
				.describe(
					'Lead buffer, in meter units, for generating the work order before the next due value is reached.',
				)
				.optional(),
			meterNextDueValue: z
				.number()
				.int()
				.nullable()
				.describe('Meter reading at which the next work order is due.')
				.optional(),
			meterGenerationStartOffset: z
				.object({
					value: z.number().int().describe('The numeric value of the offset.'),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the meter generation start offset.'),
				})
				.nullable()
				.describe(
					'How far before the due date a meter-triggered work order starts, as a (value, unit) pair. Independent from workOrderStartDateOffset, which only applies to calendar triggers.',
				)
				.optional(),
			meterGenerationDueOffset: z
				.object({
					value: z.number().int().describe('The numeric value of the offset.'),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the meter generation due offset.'),
				})
				.nullable()
				.describe(
					'How long after the meter threshold is crossed a generated work order is due, as a (value, unit) pair.',
				)
				.optional(),
			workOrderBlueprintId: z
				.number()
				.describe(
					'ID of the maintenance plan work order blueprint used to generate work orders. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
				),
			assets: z
				.array(
					z.object({
						id: z
							.number()
							.describe(
								'ID of the plan-asset association. For plans whose assets are set on their work order blueprints, this is the asset ID.',
							),
						assetId: z.number().describe('ID of the asset.'),
					}),
				)
				.describe(
					"Assets associated with this maintenance plan. For plans whose assets are set on their work order blueprints, this is every asset across the plan's blueprints, including multi-cycle overrides.",
				),
			intervals: z
				.array(
					z.object({
						id: z.number().describe('ID of the interval.'),
						interval: z
							.number()
							.describe(
								"The cycle number at which this interval's blueprint is used.",
							),
						workOrderBlueprintId: z
							.number()
							.describe(
								'ID of the maintenance plan work order blueprint for this cycle. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
							),
					}),
				)
				.describe(
					'Multi-cycle intervals. Each interval specifies a cycle number and a different work order blueprint.',
				),
			nextCycleOccurrence: z
				.number()
				.nullable()
				.describe('Which cycle in the multi-cycle sequence comes next.'),
			nextScheduledWorkOrderDueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'The computed due date for the next work order to be generated.',
				),
			lastPlannedDueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('The due date of the most recently planned work order.'),
			nextWorkOrderGenerationAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When the next batch of work orders will be generated.'),
			lastWorkOrderGeneratedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When work orders were last generated for this plan.'),
			creatorId: z.number().describe('ID of the user who created this plan.'),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('When this plan was created.'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When this plan was last updated.'),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When this plan was archived, or null if active.'),
		}),
	}),
	'maintenancePlans.update': z.object({
		maintenancePlan: z.object({
			id: z.number().describe('Unique ID of the maintenance plan.'),
			name: z.string().describe('Name of the maintenance plan.'),
			organizationId: z
				.number()
				.describe('ID of the organization this plan belongs to.'),
			startDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('The first due date for generated work orders.'),
			workOrderStartDatePadding: z
				.number()
				.nullable()
				.describe(
					'Hours between the start date and due date of generated work orders. Deprecated: use workOrderStartDateOffset instead.',
				),
			workOrderStartDateOffset: z
				.object({
					value: z
						.number()
						.describe(
							'The numeric value of the offset between the work order start date and the due date. Must be >= 1. Per-unit caps: HOUR <= 8760, DAY <= 365, WEEK <= 52.',
						),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the work order start date offset.'),
				})
				.nullable()
				.describe(
					'Offset between the work order start date and the due date, expressed as a (value, unit) pair.',
				),
			workOrderStartDateFixedDay: z
				.number()
				.nullable()
				.describe(
					'Day of month for fixed-day work order start dates. Null means the plan uses relative offset behavior.',
				),
			blueprintEstimatedTime: z
				.number()
				.nullable()
				.describe('Estimated time (in minutes) from the work order blueprint.'),
			triggerType: z
				.union([
					z.literal('CALENDAR'),
					z.literal('METER'),
					z.literal('CALENDAR_OR_METER'),
				])
				.describe(
					'What triggers work order generation. METER and CALENDAR_OR_METER require the meter configuration fields.',
				),
			intervalStrategy: z
				.union([z.literal('FIXED'), z.literal('FLOATING')])
				.describe(
					'The interval strategy for the schedule. FLOATING requires a PERIODICALLY recurrence, and CALENDAR_OR_METER plans must use FLOATING.',
				),
			recurrence: z
				.union([
					z.object({ type: z.literal('DAILY') }),
					z.object({
						type: z.literal('WEEKLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of weeks between occurrences'),
						days: z
							.array(
								z.union([
									z.literal('MONDAY'),
									z.literal('TUESDAY'),
									z.literal('WEDNESDAY'),
									z.literal('THURSDAY'),
									z.literal('FRIDAY'),
									z.literal('SATURDAY'),
									z.literal('SUNDAY'),
								]),
							)
							.describe('Days of the week the event will occur'),
					}),
					z.object({
						type: z.literal('MONTHLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of months between occurrences'),
						day: z
							.number()
							.int()
							.min(1)
							.max(31)
							.describe('Day of the month the event will occur'),
					}),
					z.object({
						type: z.literal('YEARLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of years between occurrences'),
					}),
					z.object({
						type: z.literal('PERIODICALLY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe(
								'Number of seconds after the previous due date. Required for plans whose intervalStrategy is FLOATING, and rejected for any other interval strategy.',
							),
					}),
					z.object({
						type: z.literal('MONTHLY_BY_WEEKDAY'),
						interval: z
							.number()
							.int()
							.min(1)
							.describe('Number of months between occurrences'),
						weekOfMonth: z
							.union([
								z.literal('FIRST'),
								z.literal('SECOND'),
								z.literal('THIRD'),
								z.literal('FOURTH'),
								z.literal('LAST'),
							])
							.describe('Which week of the month the event will occur'),
						dayOfWeek: z
							.union([
								z.literal('SUNDAY'),
								z.literal('MONDAY'),
								z.literal('TUESDAY'),
								z.literal('WEDNESDAY'),
								z.literal('THURSDAY'),
								z.literal('FRIDAY'),
								z.literal('SATURDAY'),
							])
							.describe('Day of the week the event will occur'),
					}),
				])
				.describe('The recurrence schedule configuration.'),
			planningHorizon: z
				.object({
					value: z
						.number()
						.describe('The numeric value of the planning horizon.'),
					unit: z
						.union([
							z.literal('DAY'),
							z.literal('WEEK'),
							z.literal('MONTH'),
							z.literal('YEAR'),
						])
						.describe('The unit of the planning horizon.'),
				})
				.describe('How far ahead to generate work orders.'),
			meterId: z
				.number()
				.int()
				.nullable()
				.describe(
					'Global ID of the meter driving this plan. Null unless triggerType is METER or CALENDAR_OR_METER.',
				)
				.optional(),
			meterTriggerCondition: z
				.union([z.literal('INCREASED_BY'), z.literal('DECREASED_BY')])
				.nullable()
				.describe(
					'Direction the meter must move to trigger work order generation. INCREASED_BY suits meters that climb (odometer, run hours); DECREASED_BY suits meters that fall (fuel level, coolant).',
				)
				.optional(),
			meterIntervalValue: z
				.number()
				.int()
				.nullable()
				.describe("Usage cycle between work orders, in the meter's own unit.")
				.optional(),
			meterHorizonValue: z
				.number()
				.int()
				.nullable()
				.describe(
					'Lead buffer, in meter units, for generating the work order before the next due value is reached.',
				)
				.optional(),
			meterNextDueValue: z
				.number()
				.int()
				.nullable()
				.describe('Meter reading at which the next work order is due.')
				.optional(),
			meterGenerationStartOffset: z
				.object({
					value: z.number().int().describe('The numeric value of the offset.'),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the meter generation start offset.'),
				})
				.nullable()
				.describe(
					'How far before the due date a meter-triggered work order starts, as a (value, unit) pair. Independent from workOrderStartDateOffset, which only applies to calendar triggers.',
				)
				.optional(),
			meterGenerationDueOffset: z
				.object({
					value: z.number().int().describe('The numeric value of the offset.'),
					unit: z
						.union([z.literal('HOUR'), z.literal('DAY'), z.literal('WEEK')])
						.describe('The unit of the meter generation due offset.'),
				})
				.nullable()
				.describe(
					'How long after the meter threshold is crossed a generated work order is due, as a (value, unit) pair.',
				)
				.optional(),
			workOrderBlueprintId: z
				.number()
				.describe(
					'ID of the maintenance plan work order blueprint used to generate work orders. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
				),
			assets: z
				.array(
					z.object({
						id: z
							.number()
							.describe(
								'ID of the plan-asset association. For plans whose assets are set on their work order blueprints, this is the asset ID.',
							),
						assetId: z.number().describe('ID of the asset.'),
					}),
				)
				.describe(
					"Assets associated with this maintenance plan. For plans whose assets are set on their work order blueprints, this is every asset across the plan's blueprints, including multi-cycle overrides.",
				),
			intervals: z
				.array(
					z.object({
						id: z.number().describe('ID of the interval.'),
						interval: z
							.number()
							.describe(
								"The cycle number at which this interval's blueprint is used.",
							),
						workOrderBlueprintId: z
							.number()
							.describe(
								'ID of the maintenance plan work order blueprint for this cycle. These can be created through the /maintenanceplans/workorderblueprints endpoint.',
							),
					}),
				)
				.describe(
					'Multi-cycle intervals. Each interval specifies a cycle number and a different work order blueprint.',
				),
			nextCycleOccurrence: z
				.number()
				.nullable()
				.describe('Which cycle in the multi-cycle sequence comes next.'),
			nextScheduledWorkOrderDueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'The computed due date for the next work order to be generated.',
				),
			lastPlannedDueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('The due date of the most recently planned work order.'),
			nextWorkOrderGenerationAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When the next batch of work orders will be generated.'),
			lastWorkOrderGeneratedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When work orders were last generated for this plan.'),
			creatorId: z.number().describe('ID of the user who created this plan.'),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('When this plan was created.'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When this plan was last updated.'),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('When this plan was archived, or null if active.'),
		}),
	}),
	'maintenancePlans.delete': z.undefined(),
	'meterReadings.batchCreateMeterReadings': z.array(
		z.object({
			meterId: z.number().describe('Global ID of the meter.'),
			value: z.number().describe('The reading value given by the meter.'),
			createdAt: z.string().describe('Meter Reading creation/processing date.'),
			readingDate: z
				.string()
				.nullable()
				.describe(
					'Date at which the meter was read. This date can be set in the past, but cannot be further than 3 days for IoT meters.',
				)
				.optional(),
		}),
	),
	'meterReadings.get': z.object({
		meterReading: z.object({
			id: z
				.string()
				.describe(
					"Global ID of the reading.\nIoT meters will produce IDs with the format '{meterId}-{uuid}', while manual meters will produce numbered IDs.",
				)
				.optional(),
			value: z.number().describe('The reading value given by the meter.'),
			meterId: z.number().describe('Global ID of the meter.'),
			createdAt: z.string().describe('Meter Reading creation/processing date.'),
			readingDate: z
				.string()
				.nullable()
				.describe(
					'Date at which the meter was read. This date can be set in the past, but cannot be further than 3 days for IoT meters.',
				)
				.optional(),
		}),
	}),
	'meters.create': z.object({
		id: z.number().describe('Global ID of the meter.'),
	}),
	'meters.list': z.object({
		meters: z.array(
			z.object({
				id: z.number().describe('Global ID of the meter.'),
				name: z.string().describe('Name of the meters'),
				unit: z
					.string()
					.describe(
						'Measurement unit for the readings. Any string is accepted. However, if applicable, we recommed you to use the following units as it may carry extra functionality: <br><ul> \n            <li>Distance:\n              <ul>\n                <li><code>Miles</code></li><li><code>Feet</code></li><li><code>Inches</code></li><li><code>Kilometers</code></li><li><code>Meters</code></li><li><code>Centimeters</code></li><li><code>Millimeters</code></li>\n              </ul>\n            </li>\n            <li>Volume:\n              <ul>\n                <li><code>Gallons</code></li><li><code>Liters</code></li><li><code>Milliliters</code></li><li><code>Cubic Meters</code></li>\n              </ul>\n            </li>\n            <li>Temperature:\n              <ul>\n                <li><code>Celsius</code></li><li><code>Fahrenheit</code></li><li><code>Kelvin</code></li>\n              </ul>\n            </li>\n            <li>Other:\n              <ul>\n                <li><code>Hours</code></li><li><code>Cycles</code></li><li><code>Kilograms</code></li><li><code>Grams</code></li><li><code>dBm</code></li><li><code>Nm</code></li>\n              </ul>\n            </li>\n            <li>Velocity:\n              <ul>\n                <li><code>MetersPerSecond</code></li><li><code>InchesPerSecond</code></li><li><code>MillimetersPerSecond</code></li>\n              </ul>\n            </li>\n            <li>Acceleration:\n              <ul>\n                <li><code>G-Force</code></li><li><code>MetersPerSecondSquared</code></li><li><code>FeetPerSecondSquared</code></li>\n              </ul>\n            </li>\n            <li>Electrical:\n              <ul>\n                <li><code>Volts</code></li><li><code>Amps</code></li>\n              </ul>\n            </li>\n            <li>Flow:\n              <ul>\n                <li><code>UsGallonPerMinute</code></li><li><code>LiterPerMinute</code></li><li><code>LiterPerSecond</code></li><li><code>CubicMeterPerHour</code></li><li><code>CubicMeterPerSecond</code></li><li><code>MGD</code></li><li><code>BPD</code></li><li><code>CubicFootPerMinute</code></li><li><code>ACFM</code></li><li><code>SCFM</code></li>\n              </ul>\n            </li>\n            <li>Pressure:\n              <ul>\n                <li><code>PSI</code></li><li><code>PoundForcePerSquareInch</code></li><li><code>Bar</code></li><li><code>Kilopascal</code></li><li><code>Megapascal</code></li>\n              </ul>\n            </li>\n      </ul>',
					),
				measurementType: z
					.union([
						z.literal('MANUAL'),
						z.literal('IOT_DEVICE'),
						z.literal('AUTOMATED_SENSOR'),
					])
					.describe(
						'Represents the Type of meter. <br><br><code>Manual</code>: They are made to be used in the MaintainX app and to retain manually entered values and are limited to 10 distinct readings creation requests per 24 hours over REST API. Batched readings requests only count as one toward the rate limit. <br><br><code>Automated</code>: (Enterprise Plan) Automated meters store high frequency readings sent from integrations and have normal rate limiting. <br><br>~~<code>IoT Device</code>~~: IoT Device meters are deprecated and should no longer be used in the future. Creating an IoT Device meter will mimic automated meters in terms of behavior to avoid breaking changes.',
					),
				asset: z
					.object({
						id: z.number().int().describe('Global ID of the asset'),
						name: z.string(),
						description: z.string().nullable(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent asset'),
						criticalityId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the criticality of the asset'),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the location where the asset is located'),
						serialNumber: z
							.string()
							.nullable()
							.describe('Serial number of the asset'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset was created'),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the asset was last updated. This doesn't include comments",
							),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the asset creator'),
					})
					.nullable()
					.describe('Asset linked to the element (expand with query parameter)')
					.optional(),
				location: z
					.object({
						id: z.number().int().describe('Global ID of the location'),
						name: z.string(),
						description: z.string().nullable().optional(),
						address: z
							.string()
							.nullable()
							.describe('Postal address of the location')
							.optional(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent location')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the location was created')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the location was last updated. This doesn't include comments",
							)
							.optional(),
					})
					.nullable()
					.describe(
						'Location linked to the element (expand with query parameter)',
					)
					.optional(),
				lastReading: z
					.object({
						id: z
							.string()
							.describe(
								"Global ID of the reading.\nIoT meters will produce IDs with the format '{meterId}-{uuid}', while manual meters will produce numbered IDs.",
							),
						meterId: z.number().describe('Global ID of the meter.'),
						createdAt: z
							.string()
							.describe('Meter Reading creation/processing date.'),
						readingDate: z
							.string()
							.nullable()
							.describe(
								'Date at which the meter was read. This date can be set in the past, but cannot be further than 3 days for IoT meters.',
							),
						value: z.number().describe('The reading value given by the meter.'),
					})
					.nullable()
					.describe('Last reading of a meter (expand with query parameter)')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Meters.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Meters.',
			),
	}),
	'meters.get': z.object({
		meter: z.object({
			id: z.number().describe('Global ID of the meter.'),
			assetId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the asset tied to the meter'),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the location tied to the meter'),
			creatorId: z
				.number()
				.int()
				.describe('Global ID of the user who created the meter'),
			updaterId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the last user who updated the meter'),
			name: z.string().describe('Name of the meters'),
			uuid: z
				.string()
				.describe(
					'Universally unique identifier of the meter in the UUID format',
				),
			description: z.string().nullable().describe('Description of the meter'),
			measurementType: z
				.union([
					z.literal('MANUAL'),
					z.literal('IOT_DEVICE'),
					z.literal('AUTOMATED_SENSOR'),
				])
				.describe(
					'Represents the Type of meter. <br><br><code>Manual</code>: They are made to be used in the MaintainX app and to retain manually entered values and are limited to 10 distinct readings creation requests per 24 hours over REST API. Batched readings requests only count as one toward the rate limit. <br><br><code>Automated</code>: (Enterprise Plan) Automated meters store high frequency readings sent from integrations and have normal rate limiting. <br><br>~~<code>IoT Device</code>~~: IoT Device meters are deprecated and should no longer be used in the future. Creating an IoT Device meter will mimic automated meters in terms of behavior to avoid breaking changes.',
				),
			readingFrequency: z
				.union([
					z
						.object({
							type: z.literal('SECONDLY'),
							interval: z
								.number()
								.int()
								.min(10)
								.describe(
									'Number of seconds between readings. Minimum 10s for IOT_DEVICE, 86400s for MANUAL',
								)
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MINUTLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of minutes between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('HOURLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of hours between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('DAILY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of days between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('WEEKLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(52)
								.describe('Number of weeks between readings')
								.optional(),
							days: z
								.array(
									z.union([
										z.literal('SUNDAY'),
										z.literal('MONDAY'),
										z.literal('TUESDAY'),
										z.literal('WEDNESDAY'),
										z.literal('THURSDAY'),
										z.literal('FRIDAY'),
										z.literal('SATURDAY'),
									]),
								)
								.describe('Days of the week the event will occur')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MONTHLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(12)
								.describe('Number of months between readings')
								.optional(),
							day: z
								.number()
								.int()
								.min(1)
								.max(31)
								.describe('Day of the month the event will occur')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('YEARLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(1000)
								.describe('Number of years between readings')
								.optional(),
						})
						.nullable(),
				])
				.nullable()
				.describe(
					'Expected reading frequency of the meter. Mostly useful for manual meters.',
				),
			unit: z
				.string()
				.describe(
					'Measurement unit for the readings. Any string is accepted. However, if applicable, we recommed you to use the following units as it may carry extra functionality: <br><ul> \n            <li>Distance:\n              <ul>\n                <li><code>Miles</code></li><li><code>Feet</code></li><li><code>Inches</code></li><li><code>Kilometers</code></li><li><code>Meters</code></li><li><code>Centimeters</code></li><li><code>Millimeters</code></li>\n              </ul>\n            </li>\n            <li>Volume:\n              <ul>\n                <li><code>Gallons</code></li><li><code>Liters</code></li><li><code>Milliliters</code></li><li><code>Cubic Meters</code></li>\n              </ul>\n            </li>\n            <li>Temperature:\n              <ul>\n                <li><code>Celsius</code></li><li><code>Fahrenheit</code></li><li><code>Kelvin</code></li>\n              </ul>\n            </li>\n            <li>Other:\n              <ul>\n                <li><code>Hours</code></li><li><code>Cycles</code></li><li><code>Kilograms</code></li><li><code>Grams</code></li><li><code>dBm</code></li><li><code>Nm</code></li>\n              </ul>\n            </li>\n            <li>Velocity:\n              <ul>\n                <li><code>MetersPerSecond</code></li><li><code>InchesPerSecond</code></li><li><code>MillimetersPerSecond</code></li>\n              </ul>\n            </li>\n            <li>Acceleration:\n              <ul>\n                <li><code>G-Force</code></li><li><code>MetersPerSecondSquared</code></li><li><code>FeetPerSecondSquared</code></li>\n              </ul>\n            </li>\n            <li>Electrical:\n              <ul>\n                <li><code>Volts</code></li><li><code>Amps</code></li>\n              </ul>\n            </li>\n            <li>Flow:\n              <ul>\n                <li><code>UsGallonPerMinute</code></li><li><code>LiterPerMinute</code></li><li><code>LiterPerSecond</code></li><li><code>CubicMeterPerHour</code></li><li><code>CubicMeterPerSecond</code></li><li><code>MGD</code></li><li><code>BPD</code></li><li><code>CubicFootPerMinute</code></li><li><code>ACFM</code></li><li><code>SCFM</code></li>\n              </ul>\n            </li>\n            <li>Pressure:\n              <ul>\n                <li><code>PSI</code></li><li><code>PoundForcePerSquareInch</code></li><li><code>Bar</code></li><li><code>Kilopascal</code></li><li><code>Megapascal</code></li>\n              </ul>\n            </li>\n      </ul>',
				),
			createdAt: z.string().describe('Meter creation date.'),
			updatedAt: z.string().describe('Date that Meter was last modified.'),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the meter was deleted.'),
			asset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
				})
				.nullable()
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			location: z
				.object({
					id: z.number().int().describe('Global ID of the location'),
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the location was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the location was last updated. This doesn't include comments",
						)
						.optional(),
				})
				.nullable()
				.describe(
					'Location linked to the element (expand with query parameter)',
				)
				.optional(),
			lastReading: z
				.object({
					id: z
						.string()
						.describe(
							"Global ID of the reading.\nIoT meters will produce IDs with the format '{meterId}-{uuid}', while manual meters will produce numbered IDs.",
						),
					meterId: z.number().describe('Global ID of the meter.'),
					createdAt: z
						.string()
						.describe('Meter Reading creation/processing date.'),
					readingDate: z
						.string()
						.nullable()
						.describe(
							'Date at which the meter was read. This date can be set in the past, but cannot be further than 3 days for IoT meters.',
						),
					value: z.number().describe('The reading value given by the meter.'),
				})
				.nullable()
				.describe('Last reading of a meter (expand with query parameter)')
				.optional(),
		}),
	}),
	'meters.update': z.object({
		meter: z.object({
			id: z.number().describe('Global ID of the meter.'),
			assetId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the asset tied to the meter')
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the location tied to the meter')
				.optional(),
			creatorId: z
				.number()
				.int()
				.describe('Global ID of the user who created the meter')
				.optional(),
			updaterId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the last user who updated the meter')
				.optional(),
			name: z.string().describe('Name of the meters'),
			uuid: z
				.string()
				.describe(
					'Universally unique identifier of the meter in the UUID format',
				)
				.optional(),
			description: z
				.string()
				.nullable()
				.describe('Description of the meter')
				.optional(),
			measurementType: z
				.union([
					z.literal('MANUAL'),
					z.literal('IOT_DEVICE'),
					z.literal('AUTOMATED_SENSOR'),
				])
				.describe(
					'Represents the Type of meter. <br><br><code>Manual</code>: They are made to be used in the MaintainX app and to retain manually entered values and are limited to 10 distinct readings creation requests per 24 hours over REST API. Batched readings requests only count as one toward the rate limit. <br><br><code>Automated</code>: (Enterprise Plan) Automated meters store high frequency readings sent from integrations and have normal rate limiting. <br><br>~~<code>IoT Device</code>~~: IoT Device meters are deprecated and should no longer be used in the future. Creating an IoT Device meter will mimic automated meters in terms of behavior to avoid breaking changes.',
				)
				.optional(),
			readingFrequency: z
				.union([
					z
						.object({
							type: z.literal('SECONDLY'),
							interval: z
								.number()
								.int()
								.min(10)
								.describe(
									'Number of seconds between readings. Minimum 10s for IOT_DEVICE, 86400s for MANUAL',
								)
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MINUTLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of minutes between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('HOURLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of hours between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('DAILY'),
							interval: z
								.number()
								.int()
								.min(1)
								.describe('Number of days between readings')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('WEEKLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(52)
								.describe('Number of weeks between readings')
								.optional(),
							days: z
								.array(
									z.union([
										z.literal('SUNDAY'),
										z.literal('MONDAY'),
										z.literal('TUESDAY'),
										z.literal('WEDNESDAY'),
										z.literal('THURSDAY'),
										z.literal('FRIDAY'),
										z.literal('SATURDAY'),
									]),
								)
								.describe('Days of the week the event will occur')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MONTHLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(12)
								.describe('Number of months between readings')
								.optional(),
							day: z
								.number()
								.int()
								.min(1)
								.max(31)
								.describe('Day of the month the event will occur')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('YEARLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(1000)
								.describe('Number of years between readings')
								.optional(),
						})
						.nullable(),
				])
				.nullable()
				.describe(
					'Expected reading frequency of the meter. Mostly useful for manual meters.',
				)
				.optional(),
			unit: z
				.string()
				.describe(
					'Measurement unit for the readings. Any string is accepted. However, if applicable, we recommed you to use the following units as it may carry extra functionality: <br><ul> \n            <li>Distance:\n              <ul>\n                <li><code>Miles</code></li><li><code>Feet</code></li><li><code>Inches</code></li><li><code>Kilometers</code></li><li><code>Meters</code></li><li><code>Centimeters</code></li><li><code>Millimeters</code></li>\n              </ul>\n            </li>\n            <li>Volume:\n              <ul>\n                <li><code>Gallons</code></li><li><code>Liters</code></li><li><code>Milliliters</code></li><li><code>Cubic Meters</code></li>\n              </ul>\n            </li>\n            <li>Temperature:\n              <ul>\n                <li><code>Celsius</code></li><li><code>Fahrenheit</code></li><li><code>Kelvin</code></li>\n              </ul>\n            </li>\n            <li>Other:\n              <ul>\n                <li><code>Hours</code></li><li><code>Cycles</code></li><li><code>Kilograms</code></li><li><code>Grams</code></li><li><code>dBm</code></li><li><code>Nm</code></li>\n              </ul>\n            </li>\n            <li>Velocity:\n              <ul>\n                <li><code>MetersPerSecond</code></li><li><code>InchesPerSecond</code></li><li><code>MillimetersPerSecond</code></li>\n              </ul>\n            </li>\n            <li>Acceleration:\n              <ul>\n                <li><code>G-Force</code></li><li><code>MetersPerSecondSquared</code></li><li><code>FeetPerSecondSquared</code></li>\n              </ul>\n            </li>\n            <li>Electrical:\n              <ul>\n                <li><code>Volts</code></li><li><code>Amps</code></li>\n              </ul>\n            </li>\n            <li>Flow:\n              <ul>\n                <li><code>UsGallonPerMinute</code></li><li><code>LiterPerMinute</code></li><li><code>LiterPerSecond</code></li><li><code>CubicMeterPerHour</code></li><li><code>CubicMeterPerSecond</code></li><li><code>MGD</code></li><li><code>BPD</code></li><li><code>CubicFootPerMinute</code></li><li><code>ACFM</code></li><li><code>SCFM</code></li>\n              </ul>\n            </li>\n            <li>Pressure:\n              <ul>\n                <li><code>PSI</code></li><li><code>PoundForcePerSquareInch</code></li><li><code>Bar</code></li><li><code>Kilopascal</code></li><li><code>Megapascal</code></li>\n              </ul>\n            </li>\n      </ul>',
				)
				.optional(),
			createdAt: z.string().describe('Meter creation date.').optional(),
			updatedAt: z
				.string()
				.describe('Date that Meter was last modified.')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the meter was deleted.')
				.optional(),
		}),
	}),
	'meters.delete': z.undefined(),
	'meterTriggers.create': z.object({
		id: z.number().describe('Id of the meter trigger'),
	}),
	'meterTriggers.list': z.object({
		meterTriggers: z.array(
			z.object({
				id: z.number().describe('Global ID of the trigger.'),
				name: z.string(),
				meterId: z.number().describe('Global ID of the meter.'),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Meter Triggers.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Meter Triggers.',
			),
	}),
	'meterTriggers.get': z.object({
		meterTrigger: z.object({
			id: z.number().int().describe('Global ID of the meter trigger'),
			meterId: z.number().int().describe('Global ID of the meter'),
			organizationId: z
				.number()
				.int()
				.describe('Global ID of the organization'),
			amount: z.number().describe('Value used to trigger the condition'),
			condition: z
				.union([
					z.literal('DECREMENTED_BY'),
					z.literal('INCREMENTED_BY'),
					z.literal('IS_EQUAL'),
					z.literal('IS_GREATER'),
					z.literal('IS_LESS'),
					z.literal('INCREMENTED_BY_BASED_ON_LAST_READING'),
					z.literal('DECREMENTED_BY_BASED_ON_LAST_READING'),
				])
				.describe('Condition of the trigger'),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date at which the meter was created'),
			creatorId: z
				.number()
				.int()
				.describe("Global ID of the meter trigger's creator"),
			dataPoints: z
				.object({
					numerator: z
						.number()
						.int()
						.describe(
							'The number of data points out of "denominator" data points to trigger. E.g: 3 points out of 5 must be in a triggering state',
						)
						.optional(),
					denominator: z
						.number()
						.int()
						.describe('The window of points where the condition gets checked')
						.optional(),
				})
				.nullable(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Data at which the meter was delated'),
			description: z.string().nullable(),
			minDateForProcessing: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date that the trigger will start to be active'),
			name: z.string().describe('Name of the trigger'),
			nextTriggerValue: z
				.number()
				.nullable()
				.describe('Can be set to override the first trigger value'),
			period: z
				.number()
				.int()
				.nullable()
				.describe('Window in seconds where the data points can be checked'),
			state: z
				.union([
					z.literal('INACTIVE'),
					z.literal('INSUFFICIENT_DATA'),
					z.literal('PENDING'),
					z.literal('STABLE'),
					z.literal('TRIGGERED'),
				])
				.describe('State of the trigger'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date at which the meter was updated'),
			workOrderTemplateId: z
				.number()
				.int()
				.nullable()
				.describe(
					'Global ID of the work order template used by the meter trigger',
				),
			workOrderTemplate: z
				.object({
					id: z
						.number()
						.int()
						.describe('Global ID of the work order template')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							'Date & time at which the work order template was created',
						)
						.optional(),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Time at which the template was deleted')
						.optional(),
					organizationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the organization')
						.optional(),
					procedureTemplateId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the procedure template used if in the library')
						.optional(),
					title: z
						.string()
						.describe(
							"Title of the work order that will be generated. Use the meter trigger's name instead",
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Time at which the template was updated')
						.optional(),
					data: z
						.object({
							assetId: z
								.number()
								.int()
								.nullable()
								.describe('Global ID of the asset assigned to the work order')
								.optional(),
							assigneeIds: z
								.array(z.number())
								.describe('Users IDs assigned to the template')
								.optional(),
							attachmentIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the attachments on the template')
								.optional(),
							description: z.string().nullable().optional(),
							dueDate: z
								.object({
									type: z.literal('OFFSET').optional(),
									offset: z.number().optional(),
								})
								.nullable()
								.optional(),
							locationId: z
								.number()
								.int()
								.nullable()
								.describe(
									'Global ID of the location assigned to the work order',
								)
								.optional(),
							partsUsed: z
								.array(
									z.object({
										id: z
											.number()
											.int()
											.describe('Global ID of the part')
											.optional(),
										name: z.string().optional(),
										description: z.string().nullable().optional(),
										area: z.string().nullable().optional(),
										unitCost: z
											.number()
											.int()
											.nullable()
											.describe(
												'Cost in cents. For example, for $1.20, put 120.',
											)
											.optional(),
										availableQuantity: z
											.number()
											.int()
											.describe('Quantity currently in stock')
											.optional(),
										minimumQuantity: z
											.number()
											.int()
											.describe('Minimum quantity before you should restock')
											.optional(),
										barcode: z
											.string()
											.nullable()
											.describe('String encoded barcode')
											.optional(),
										quantityUsed: z
											.number()
											.int()
											.describe('Quantity used in the work order.')
											.optional(),
										copyOnRecurring: z
											.union([
												z.literal('NoCopy'),
												z.literal('Copy'),
												z.literal('Default'),
											])
											.describe(
												'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
											)
											.optional(),
										locationId: z
											.number()
											.nullable()
											.describe('Global ID of the location of the part')
											.optional(),
										extraFields: z
											.record(z.string(), z.string())
											.describe(
												'Work Order-scoped custom fields for this Part on this specific Work Order. These are distinct from Part-level custom fields (see `partExtraFields`).',
											)
											.optional(),
									}),
								)
								.nullable()
								.optional(),
							priority: z
								.union([
									z.literal('NONE'),
									z.literal('LOW'),
									z.literal('MEDIUM'),
									z.literal('HIGH'),
								])
								.optional(),
							procedure: z
								.object({
									title: z.string(),
									fields: z.array(
										z.object({
											id: z.number(),
											label: z.string(),
											type: z.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											]),
											description: z.string().nullable().optional(),
											choices: z.array(z.string()).nullable().optional(),
											meterId: z.array(z.number()).nullable().optional(),
											isDateAndTime: z
												.boolean()
												.nullable()
												.describe(
													'Indicate if a DATE field also contains the time',
												)
												.optional(),
											attachmentId: z.number().nullable().optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.describe(
													'List of attachments linked to the procedure row',
												)
												.optional(),
											urls: z
												.array(
													z.object({
														label: z
															.string()
															.describe('Label of the url')
															.optional(),
														link: z.string().describe('Link'),
													}),
												)
												.optional(),
										}),
									),
								})
								.nullable()
								.optional(),
							tagsIds: z
								.array(z.number())
								.describe('Categories IDs')
								.optional(),
							teamIds: z.array(z.number()).describe('Teams IDs').optional(),
							thumbnailId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the attachment used as thumbnail')
								.optional(),
							title: z
								.string()
								.describe(
									'Use the `title` field outside of the data object instead',
								)
								.optional(),
							vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
						})
						.optional(),
				})
				.nullable()
				.describe(
					'Work Order template used by the meter trigger (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'meterTriggers.update': z.undefined(),
	'meterTriggers.delete': z.undefined(),
	'meterTriggers.updateWorkOrderTemplatesThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'meterTriggers.updateWorkOrderTemplate': z.undefined(),
	'meterTriggers.updateWorkOrderTemplateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'meterTriggers.removeWorkOrderTemplateAttachment': z.undefined(),
	'manufacturers.list': z.object({
		manufacturers: z.array(
			z.object({
				id: z.number().int().describe('Unique ID of the manufacturer.'),
				name: z.string().describe('Manufacturer name.'),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Manufacturers.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Manufacturers.',
			),
	}),
	'manufacturers.create': z.object({
		id: z.number().int().describe('Unique ID of the manufacturer.'),
	}),
	'manufacturers.get': z.object({
		manufacturer: z.object({
			id: z.number().int().describe('Unique ID of the manufacturer.'),
			name: z.string().describe('Manufacturer name.'),
		}),
	}),
	'manufacturers.listModels': z.object({
		models: z.array(
			z.object({
				id: z.number().int().describe('Unique ID of the manufacturer model.'),
				name: z.string().describe('Model name.'),
				manufacturerId: z
					.number()
					.int()
					.nullable()
					.describe('Manufacturer ID the model belongs to.')
					.optional(),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Models.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Models.',
			),
	}),
	'manufacturers.createModel': z.object({
		id: z.number().int().describe('Unique ID of the manufacturer model.'),
	}),
	'manufacturers.getModel': z.object({
		model: z.object({
			id: z.number().int().describe('Unique ID of the manufacturer model.'),
			name: z.string().describe('Model name.'),
			manufacturerId: z
				.number()
				.int()
				.nullable()
				.describe('Manufacturer ID the model belongs to.')
				.optional(),
		}),
	}),
	'organizations.list': z.object({
		organizations: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the organization'),
				name: z.string().describe('Name of the organization'),
				timeZone: z
					.string()
					.describe('Time zone of the organization. default: Etc/UTC')
					.optional(),
				imageUrl: z
					.string()
					.nullable()
					.describe('URL of the organization image')
					.optional(),
				currency: z
					.string()
					.nullable()
					.describe('Currency of the organization')
					.optional(),
				dateFormatLocale: z
					.string()
					.nullable()
					.describe('Date format locale of the organization')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Organizations.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Organizations.',
			),
	}),
	'parts.create': z.object({
		id: z.number().int().describe('Global ID of the part'),
	}),
	'parts.list': z.object({
		parts: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the part'),
				name: z.string(),
				description: z.string().nullable(),
				barcode: z.string().nullable().describe('String encoded barcode'),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the location where the part is located. Deprecated: for Parts with multiple locations, use the new field in `locations`',
					),
				locations: z
					.array(
						z.object({
							locationId: z
								.number()
								.int()
								.describe('ID of the location where the part is located'),
							availableQuantity: z
								.number()
								.int()
								.describe('Quantity currently in stock')
								.optional(),
							minimumQuantity: z
								.number()
								.int()
								.nullable()
								.describe('Minimum quantity before you should restock')
								.optional(),
							maximumQuantity: z
								.number()
								.int()
								.nullable()
								.describe(
									'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
								)
								.optional(),
							area: z.string().nullable().optional(),
							name: z
								.string()
								.nullable()
								.describe('Name of the location where the part is stored')
								.optional(),
							reservedQuantity: z
								.number()
								.int()
								.nullable()
								.describe(
									'Quantity currently reserved for work orders. Deprecated: Use `committedQuantities.reserved` instead.',
								)
								.optional(),
							committedQuantities: z
								.object({
									kitted: z
										.number()
										.int()
										.describe(
											'Quantity of parts that have been kitted for work orders',
										)
										.optional(),
									reserved: z
										.number()
										.int()
										.describe('Quantity of parts reserved for work orders')
										.optional(),
									staged: z
										.number()
										.int()
										.describe(
											'Quantity of parts that have been staged for work orders',
										)
										.optional(),
								})
								.describe(
									'Quantities of the part currently committed to work orders, broken down by stage.',
								)
								.optional(),
							assignedQuantity: z
								.number()
								.int()
								.describe(
									'Quantity currently assigned to work orders at this location',
								)
								.optional(),
						}),
					)
					.describe(
						'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, area, and name of each location.',
					),
				area: z
					.string()
					.nullable()
					.describe(
						'Area of the part. Deprecated: for Parts with multiple locations, use the new field in `locations`',
					),
				unitCost: z
					.number()
					.int()
					.nullable()
					.describe('Cost in cents. For example, for $1.20, put 120.'),
				availableQuantity: z
					.number()
					.int()
					.describe(
						'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `inStockQuantity` instead.',
					),
				minimumQuantity: z
					.number()
					.int()
					.describe(
						'Total minimum quantity before you should restock. If your plan includes multi-location parts, this is the quantity across all part locations.',
					),
				orderedQuantity: z
					.number()
					.int()
					.describe(
						'Total quantity currently on order from purchase orders. If your plan includes multi-location parts, this is the quantity across all part locations.',
					),
				reservedQuantity: z
					.number()
					.int()
					.describe(
						'Total quantity currently reserved for work orders. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `committedQuantities.reserved` instead.',
					),
				partTypes: z.array(z.string()).describe('List of part types'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the part was created'),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the part was last updated. This doesn't include comments",
					),
				inStockQuantity: z
					.number()
					.int()
					.describe(
						'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations.',
					)
					.optional(),
				committedQuantities: z
					.object({
						kitted: z
							.number()
							.int()
							.describe(
								'Quantity of parts that have been kitted for work orders',
							)
							.optional(),
						reserved: z
							.number()
							.int()
							.describe('Quantity of parts reserved for work orders')
							.optional(),
						staged: z
							.number()
							.int()
							.describe(
								'Quantity of parts that have been staged for work orders',
							)
							.optional(),
					})
					.describe(
						'Quantities of the part currently committed to work orders, broken down by stage.',
					)
					.optional(),
				assignedQuantity: z
					.number()
					.int()
					.describe(
						'Total quantity currently assigned to work orders across all stages.',
					)
					.optional(),
				maximumQuantity: z
					.number()
					.int()
					.nullable()
					.describe(
						'Total maximum quantity to keep in stock. Null when no part location has a max set. If your plan includes multi-location parts, this is the quantity across all part locations.',
					)
					.optional(),
				externalId: z
					.string()
					.nullable()
					.describe('External ID for this part, unique per organization.')
					.optional(),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number") (expand with query parameter)',
					)
					.optional(),
				vendors: z
					.array(
						z.object({
							vendorId: z
								.number()
								.int()
								.describe('Id of the vendor')
								.optional(),
							partNumber: z
								.string()
								.describe('Part number given to the part by this vendor')
								.optional(),
						}),
					)
					.describe('List of vendors of the part (expand with query parameter)')
					.optional(),
				assetIds: z
					.array(z.number().int())
					.describe('List of asset IDs (expand with query parameter)')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Parts.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Parts.',
			),
	}),
	'parts.getByExternalId': z.object({
		part: z.object({
			id: z.number().int().describe('Global ID of the part'),
			name: z.string(),
			description: z.string().nullable().optional(),
			area: z
				.string()
				.nullable()
				.describe(
					'Area of the part. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			unitCost: z
				.number()
				.int()
				.nullable()
				.describe('Cost in cents. For example, for $1.20, put 120.')
				.optional(),
			availableQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `inStockQuantity` instead.',
				)
				.optional(),
			inStockQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			minimumQuantity: z
				.number()
				.int()
				.describe(
					'Total minimum quantity before you should restock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the location where the part is located. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			locations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe('ID of the location where the part is located'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock')
							.optional(),
						minimumQuantity: z
							.number()
							.int()
							.nullable()
							.describe('Minimum quantity before you should restock')
							.optional(),
						maximumQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
							)
							.optional(),
						area: z.string().nullable().optional(),
						name: z
							.string()
							.nullable()
							.describe('Name of the location where the part is stored')
							.optional(),
						reservedQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Quantity currently reserved for work orders. Deprecated: Use `committedQuantities.reserved` instead.',
							)
							.optional(),
						committedQuantities: z
							.object({
								kitted: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been kitted for work orders',
									)
									.optional(),
								reserved: z
									.number()
									.int()
									.describe('Quantity of parts reserved for work orders')
									.optional(),
								staged: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been staged for work orders',
									)
									.optional(),
							})
							.describe(
								'Quantities of the part currently committed to work orders, broken down by stage.',
							)
							.optional(),
						assignedQuantity: z
							.number()
							.int()
							.describe(
								'Quantity currently assigned to work orders at this location',
							)
							.optional(),
					}),
				)
				.describe(
					'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, area, and name of each location.',
				)
				.optional(),
			partTypes: z.array(z.string()).describe('List of part types').optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team IDs in charge of the part')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
				)
				.optional(),
			vendors: z
				.array(
					z.object({
						vendorId: z.number().int().describe('Id of the vendor').optional(),
						partNumber: z
							.string()
							.describe('Part number given to the part by this vendor')
							.optional(),
					}),
				)
				.describe('List of vendors of the part')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this part, unique per organization.')
				.optional(),
			orderedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently on order from purchase orders. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			reservedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently reserved for work orders. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `committedQuantities.reserved` instead.',
				)
				.optional(),
			committedQuantities: z
				.object({
					kitted: z
						.number()
						.int()
						.describe('Quantity of parts that have been kitted for work orders')
						.optional(),
					reserved: z
						.number()
						.int()
						.describe('Quantity of parts reserved for work orders')
						.optional(),
					staged: z
						.number()
						.int()
						.describe('Quantity of parts that have been staged for work orders')
						.optional(),
				})
				.describe(
					'Quantities of the part currently committed to work orders, broken down by stage.',
				)
				.optional(),
			assignedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently assigned to work orders across all stages.',
				)
				.optional(),
			maximumQuantity: z
				.number()
				.int()
				.nullable()
				.describe(
					'Total maximum quantity to keep in stock. Null when no part location has a max set. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			vendorIds: z
				.array(z.number().int())
				.describe(
					'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
				)
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the part')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the part was created'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the part was last updated. This doesn't include comments",
				),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the part was deleted')
				.optional(),
		}),
	}),
	'parts.upsertByExternalId': z.object({
		part: z.object({
			id: z.number().int().describe('Global ID of the part'),
			name: z.string(),
			description: z.string().nullable().optional(),
			area: z
				.string()
				.nullable()
				.describe(
					'Area of the part. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			unitCost: z
				.number()
				.int()
				.nullable()
				.describe('Cost in cents. For example, for $1.20, put 120.')
				.optional(),
			availableQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `inStockQuantity` instead.',
				)
				.optional(),
			inStockQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			minimumQuantity: z
				.number()
				.int()
				.describe(
					'Total minimum quantity before you should restock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the location where the part is located. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			locations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe('ID of the location where the part is located'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock')
							.optional(),
						minimumQuantity: z
							.number()
							.int()
							.nullable()
							.describe('Minimum quantity before you should restock')
							.optional(),
						maximumQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
							)
							.optional(),
						area: z.string().nullable().optional(),
						name: z
							.string()
							.nullable()
							.describe('Name of the location where the part is stored')
							.optional(),
						reservedQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Quantity currently reserved for work orders. Deprecated: Use `committedQuantities.reserved` instead.',
							)
							.optional(),
						committedQuantities: z
							.object({
								kitted: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been kitted for work orders',
									)
									.optional(),
								reserved: z
									.number()
									.int()
									.describe('Quantity of parts reserved for work orders')
									.optional(),
								staged: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been staged for work orders',
									)
									.optional(),
							})
							.describe(
								'Quantities of the part currently committed to work orders, broken down by stage.',
							)
							.optional(),
						assignedQuantity: z
							.number()
							.int()
							.describe(
								'Quantity currently assigned to work orders at this location',
							)
							.optional(),
					}),
				)
				.describe(
					'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, area, and name of each location.',
				)
				.optional(),
			partTypes: z.array(z.string()).describe('List of part types').optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team IDs in charge of the part')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
				)
				.optional(),
			vendors: z
				.array(
					z.object({
						vendorId: z.number().int().describe('Id of the vendor').optional(),
						partNumber: z
							.string()
							.describe('Part number given to the part by this vendor')
							.optional(),
					}),
				)
				.describe('List of vendors of the part')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this part, unique per organization.')
				.optional(),
			orderedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently on order from purchase orders. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			reservedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently reserved for work orders. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `committedQuantities.reserved` instead.',
				)
				.optional(),
			committedQuantities: z
				.object({
					kitted: z
						.number()
						.int()
						.describe('Quantity of parts that have been kitted for work orders')
						.optional(),
					reserved: z
						.number()
						.int()
						.describe('Quantity of parts reserved for work orders')
						.optional(),
					staged: z
						.number()
						.int()
						.describe('Quantity of parts that have been staged for work orders')
						.optional(),
				})
				.describe(
					'Quantities of the part currently committed to work orders, broken down by stage.',
				)
				.optional(),
			assignedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently assigned to work orders across all stages.',
				)
				.optional(),
			maximumQuantity: z
				.number()
				.int()
				.nullable()
				.describe(
					'Total maximum quantity to keep in stock. Null when no part location has a max set. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			vendorIds: z
				.array(z.number().int())
				.describe(
					'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
				)
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the part')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the part was created'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the part was last updated. This doesn't include comments",
				),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the part was deleted')
				.optional(),
		}),
	}),
	'parts.deleteByExternalId': z.undefined(),
	'parts.get': z.object({
		part: z.object({
			id: z.number().int().describe('Global ID of the part'),
			name: z.string(),
			description: z.string().nullable().optional(),
			area: z
				.string()
				.nullable()
				.describe(
					'Area of the part. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			unitCost: z
				.number()
				.int()
				.nullable()
				.describe('Cost in cents. For example, for $1.20, put 120.')
				.optional(),
			availableQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `inStockQuantity` instead.',
				)
				.optional(),
			inStockQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			minimumQuantity: z
				.number()
				.int()
				.describe(
					'Total minimum quantity before you should restock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the location where the part is located. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			locations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe('ID of the location where the part is located'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock')
							.optional(),
						minimumQuantity: z
							.number()
							.int()
							.nullable()
							.describe('Minimum quantity before you should restock')
							.optional(),
						maximumQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
							)
							.optional(),
						area: z.string().nullable().optional(),
						name: z
							.string()
							.nullable()
							.describe('Name of the location where the part is stored')
							.optional(),
						reservedQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Quantity currently reserved for work orders. Deprecated: Use `committedQuantities.reserved` instead.',
							)
							.optional(),
						committedQuantities: z
							.object({
								kitted: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been kitted for work orders',
									)
									.optional(),
								reserved: z
									.number()
									.int()
									.describe('Quantity of parts reserved for work orders')
									.optional(),
								staged: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been staged for work orders',
									)
									.optional(),
							})
							.describe(
								'Quantities of the part currently committed to work orders, broken down by stage.',
							)
							.optional(),
						assignedQuantity: z
							.number()
							.int()
							.describe(
								'Quantity currently assigned to work orders at this location',
							)
							.optional(),
					}),
				)
				.describe(
					'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, area, and name of each location.',
				)
				.optional(),
			partTypes: z.array(z.string()).describe('List of part types').optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team IDs in charge of the part')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
				)
				.optional(),
			vendors: z
				.array(
					z.object({
						vendorId: z.number().int().describe('Id of the vendor').optional(),
						partNumber: z
							.string()
							.describe('Part number given to the part by this vendor')
							.optional(),
					}),
				)
				.describe('List of vendors of the part')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this part, unique per organization.')
				.optional(),
			orderedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently on order from purchase orders. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			reservedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently reserved for work orders. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `committedQuantities.reserved` instead.',
				)
				.optional(),
			committedQuantities: z
				.object({
					kitted: z
						.number()
						.int()
						.describe('Quantity of parts that have been kitted for work orders')
						.optional(),
					reserved: z
						.number()
						.int()
						.describe('Quantity of parts reserved for work orders')
						.optional(),
					staged: z
						.number()
						.int()
						.describe('Quantity of parts that have been staged for work orders')
						.optional(),
				})
				.describe(
					'Quantities of the part currently committed to work orders, broken down by stage.',
				)
				.optional(),
			assignedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently assigned to work orders across all stages.',
				)
				.optional(),
			maximumQuantity: z
				.number()
				.int()
				.nullable()
				.describe(
					'Total maximum quantity to keep in stock. Null when no part location has a max set. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			vendorIds: z
				.array(z.number().int())
				.describe(
					'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
				)
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the part')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the part was created'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the part was last updated. This doesn't include comments",
				),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the part was deleted')
				.optional(),
		}),
	}),
	'parts.update': z.object({
		part: z.object({
			id: z.number().int().describe('Global ID of the part'),
			name: z.string(),
			description: z.string().nullable().optional(),
			area: z
				.string()
				.nullable()
				.describe(
					'Area of the part. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			unitCost: z
				.number()
				.int()
				.nullable()
				.describe('Cost in cents. For example, for $1.20, put 120.')
				.optional(),
			availableQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `inStockQuantity` instead.',
				)
				.optional(),
			inStockQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently in stock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			minimumQuantity: z
				.number()
				.int()
				.describe(
					'Total minimum quantity before you should restock. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			barcode: z
				.string()
				.nullable()
				.describe('String encoded barcode')
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the location where the part is located. Deprecated: for Parts with multiple locations, use the new field in `locations`',
				)
				.optional(),
			locations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe('ID of the location where the part is located'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock')
							.optional(),
						minimumQuantity: z
							.number()
							.int()
							.nullable()
							.describe('Minimum quantity before you should restock')
							.optional(),
						maximumQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Maximum quantity you want to stock. Must be greater than or equal to minimumQuantity.',
							)
							.optional(),
						area: z.string().nullable().optional(),
						name: z
							.string()
							.nullable()
							.describe('Name of the location where the part is stored')
							.optional(),
						reservedQuantity: z
							.number()
							.int()
							.nullable()
							.describe(
								'Quantity currently reserved for work orders. Deprecated: Use `committedQuantities.reserved` instead.',
							)
							.optional(),
						committedQuantities: z
							.object({
								kitted: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been kitted for work orders',
									)
									.optional(),
								reserved: z
									.number()
									.int()
									.describe('Quantity of parts reserved for work orders')
									.optional(),
								staged: z
									.number()
									.int()
									.describe(
										'Quantity of parts that have been staged for work orders',
									)
									.optional(),
							})
							.describe(
								'Quantities of the part currently committed to work orders, broken down by stage.',
							)
							.optional(),
						assignedQuantity: z
							.number()
							.int()
							.describe(
								'Quantity currently assigned to work orders at this location',
							)
							.optional(),
					}),
				)
				.describe(
					'Detailed list of locations where the part is stored, including properties such as available quantity, minimum quantity, reserved quantity, area, and name of each location.',
				)
				.optional(),
			partTypes: z.array(z.string()).describe('List of part types').optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team IDs in charge of the part')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
				)
				.optional(),
			vendors: z
				.array(
					z.object({
						vendorId: z.number().int().describe('Id of the vendor').optional(),
						partNumber: z
							.string()
							.describe('Part number given to the part by this vendor')
							.optional(),
					}),
				)
				.describe('List of vendors of the part')
				.optional(),
			externalId: z
				.string()
				.nullable()
				.describe('External ID for this part, unique per organization.')
				.optional(),
			orderedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently on order from purchase orders. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			reservedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently reserved for work orders. If your plan includes multi-location parts, this is the quantity across all part locations. Deprecated: Use `committedQuantities.reserved` instead.',
				)
				.optional(),
			committedQuantities: z
				.object({
					kitted: z
						.number()
						.int()
						.describe('Quantity of parts that have been kitted for work orders')
						.optional(),
					reserved: z
						.number()
						.int()
						.describe('Quantity of parts reserved for work orders')
						.optional(),
					staged: z
						.number()
						.int()
						.describe('Quantity of parts that have been staged for work orders')
						.optional(),
				})
				.describe(
					'Quantities of the part currently committed to work orders, broken down by stage.',
				)
				.optional(),
			assignedQuantity: z
				.number()
				.int()
				.describe(
					'Total quantity currently assigned to work orders across all stages.',
				)
				.optional(),
			maximumQuantity: z
				.number()
				.int()
				.nullable()
				.describe(
					'Total maximum quantity to keep in stock. Null when no part location has a max set. If your plan includes multi-location parts, this is the quantity across all part locations.',
				)
				.optional(),
			vendorIds: z
				.array(z.number().int())
				.describe(
					'List of vendor IDs. Deprecated: Use the `vendorId` field inside `vendors`.',
				)
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the part')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the part was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the part was last updated. This doesn't include comments",
				)
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the part was deleted')
				.optional(),
		}),
	}),
	'parts.delete': z.undefined(),
	'parts.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'parts.removeAttachment': z.undefined(),
	'parts.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'partTransferRequests.create': z.object({
		id: z.number().int().describe('Global ID of the part transfer request.'),
	}),
	'partTransferRequests.list': z.object({
		partTransferRequests: z.array(
			z.object({
				id: z
					.number()
					.int()
					.describe('Global ID of the part transfer request.'),
				quantityReceived: z
					.number()
					.int()
					.nullable()
					.describe('Quantity of parts received.')
					.optional(),
				quantityRequested: z
					.number()
					.int()
					.describe('Quantity of parts requested for transfer.'),
				quantityTransferred: z
					.number()
					.int()
					.nullable()
					.describe('Quantity of parts transferred.')
					.optional(),
				requestMessage: z
					.string()
					.nullable()
					.describe(
						'Message to give context surrounding the part transfer request.',
					)
					.optional(),
				responseMessage: z
					.string()
					.nullable()
					.describe(
						'Message to give context surrounding the transfer of the part transfer request.',
					)
					.optional(),
				status: z
					.union([
						z.literal('APPROVED'),
						z.literal('CANCELED'),
						z.literal('COMPLETED'),
						z.literal('DECLINED'),
						z.literal('PENDING'),
					])
					.describe('Status of the part transfer request.')
					.optional(),
				sourcePartId: z
					.number()
					.int()
					.describe(
						'ID of the part that belongs to the organization receiving the request. (Sending stocks)',
					),
				destinationPartId: z
					.number()
					.int()
					.describe(
						'ID of the part that belongs to the organization performing the request. (Receiving stocks)',
					),
				transferrerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user performing the transfer. (Sending stocks)')
					.optional(),
				requesterId: z
					.number()
					.int()
					.describe(
						'ID of the user performing the request. (Requesting/receiving stocks)',
					)
					.optional(),
				destinationOrganizationId: z
					.number()
					.int()
					.describe(
						'ID of the organization performing the request. (Requesting/receiving stocks)',
					),
				sourceOrganizationId: z
					.number()
					.int()
					.describe(
						'ID of the organization receiving the request. (Sending stocks)',
					),
				sourceLocationId: z
					.number()
					.int()
					.describe(
						'ID of the location in the organization from which parts were transferred. (Sending stocks)',
					)
					.optional(),
				destinationLocations: z
					.array(
						z.object({
							locationId: z
								.number()
								.int()
								.describe(
									'ID of the location in the organization where the part is being received. (Receiving stocks)',
								)
								.optional(),
							quantity: z
								.number()
								.int()
								.describe('Quantity of parts received.'),
						}),
					)
					.describe(
						'Locations into which the transferred parts were received. (Receiving stocks)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe(
				'The cursor to retrieve the next page of Part Transfer Requests.',
			),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Part Transfer Requests.',
			),
	}),
	'partTransferRequests.get': z.object({
		partTransferRequest: z.object({
			id: z.number().int().describe('Global ID of the part transfer request.'),
			quantityReceived: z
				.number()
				.int()
				.nullable()
				.describe('Quantity of parts received.')
				.optional(),
			quantityRequested: z
				.number()
				.int()
				.describe('Quantity of parts requested for transfer.'),
			quantityTransferred: z
				.number()
				.int()
				.nullable()
				.describe('Quantity of parts transferred.')
				.optional(),
			requestMessage: z
				.string()
				.nullable()
				.describe(
					'Message to give context surrounding the part transfer request.',
				)
				.optional(),
			responseMessage: z
				.string()
				.nullable()
				.describe(
					'Message to give context surrounding the transfer of the part transfer request.',
				)
				.optional(),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PENDING'),
				])
				.describe('Status of the part transfer request.')
				.optional(),
			sourcePartId: z
				.number()
				.int()
				.describe(
					'ID of the part that belongs to the organization receiving the request. (Sending stocks)',
				),
			destinationPartId: z
				.number()
				.int()
				.describe(
					'ID of the part that belongs to the organization performing the request. (Receiving stocks)',
				),
			transferrerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user performing the transfer. (Sending stocks)')
				.optional(),
			requesterId: z
				.number()
				.int()
				.describe(
					'ID of the user performing the request. (Requesting/receiving stocks)',
				)
				.optional(),
			destinationOrganizationId: z
				.number()
				.int()
				.describe(
					'ID of the organization performing the request. (Requesting/receiving stocks)',
				),
			sourceOrganizationId: z
				.number()
				.int()
				.describe(
					'ID of the organization receiving the request. (Sending stocks)',
				),
			sourceLocationId: z
				.number()
				.int()
				.describe(
					'ID of the location in the organization from which parts were transferred. (Sending stocks)',
				)
				.optional(),
			destinationLocations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe(
								'ID of the location in the organization where the part is being received. (Receiving stocks)',
							)
							.optional(),
						quantity: z.number().int().describe('Quantity of parts received.'),
					}),
				)
				.describe(
					'Locations into which the transferred parts were received. (Receiving stocks)',
				)
				.optional(),
		}),
	}),
	'partTransferRequests.update': z.object({
		partTransferRequest: z.object({
			id: z.number().int().describe('Global ID of the part transfer request.'),
			quantityReceived: z
				.number()
				.int()
				.nullable()
				.describe('Quantity of parts received.')
				.optional(),
			quantityRequested: z
				.number()
				.int()
				.describe('Quantity of parts requested for transfer.'),
			quantityTransferred: z
				.number()
				.int()
				.nullable()
				.describe('Quantity of parts transferred.')
				.optional(),
			requestMessage: z
				.string()
				.nullable()
				.describe(
					'Message to give context surrounding the part transfer request.',
				)
				.optional(),
			responseMessage: z
				.string()
				.nullable()
				.describe(
					'Message to give context surrounding the transfer of the part transfer request.',
				)
				.optional(),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PENDING'),
				])
				.describe('Status of the part transfer request.')
				.optional(),
			sourcePartId: z
				.number()
				.int()
				.describe(
					'ID of the part that belongs to the organization receiving the request. (Sending stocks)',
				),
			destinationPartId: z
				.number()
				.int()
				.describe(
					'ID of the part that belongs to the organization performing the request. (Receiving stocks)',
				),
			transferrerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user performing the transfer. (Sending stocks)')
				.optional(),
			requesterId: z
				.number()
				.int()
				.describe(
					'ID of the user performing the request. (Requesting/receiving stocks)',
				)
				.optional(),
			destinationOrganizationId: z
				.number()
				.int()
				.describe(
					'ID of the organization performing the request. (Requesting/receiving stocks)',
				),
			sourceOrganizationId: z
				.number()
				.int()
				.describe(
					'ID of the organization receiving the request. (Sending stocks)',
				),
			sourceLocationId: z
				.number()
				.int()
				.describe(
					'ID of the location in the organization from which parts were transferred. (Sending stocks)',
				)
				.optional(),
			destinationLocations: z
				.array(
					z.object({
						locationId: z
							.number()
							.int()
							.describe(
								'ID of the location in the organization where the part is being received. (Receiving stocks)',
							)
							.optional(),
						quantity: z.number().int().describe('Quantity of parts received.'),
					}),
				)
				.describe(
					'Locations into which the transferred parts were received. (Receiving stocks)',
				)
				.optional(),
		}),
	}),
	'purchaseOrders.create': z.object({
		id: z.number().describe('Global ID of the Purchase Order'),
		note: z
			.string()
			.nullable()
			.describe('Notes left for Purchase Orders')
			.optional(),
		title: z
			.string()
			.nullable()
			.describe('Title of the Purchase Order.')
			.optional(),
		reviewNote: z
			.string()
			.nullable()
			.describe(
				'Notes to be left for changes to be made when sending a Purchase Order for revision',
			)
			.optional(),
		dueDate: z
			.string()
			.nullable()
			.describe('Due date of Purchase Order')
			.optional(),
		creatorId: z
			.number()
			.describe('ID of the user that created this Purchase Order')
			.optional(),
		vendorId: z
			.number()
			.nullable()
			.describe('ID of vendor that this Purchase Order is associated with')
			.optional(),
		autoGeneratedNumber: z
			.number()
			.nullable()
			.describe('Autogenerated Purchase Order number')
			.optional(),
		overrideNumber: z
			.string()
			.nullable()
			.describe('Custom number/identifier for Purchase Order')
			.optional(),
		approverId: z
			.number()
			.nullable()
			.describe('ID of the user who approved the Purchase Order')
			.optional(),
		approvalDate: z
			.string()
			.nullable()
			.describe('Date the Purchase Order was approved')
			.optional(),
		createdAt: z
			.string()
			.datetime({ offset: true })
			.nullable()
			.describe('Date the Purchase Order was created')
			.optional(),
		updatedAt: z
			.string()
			.nullable()
			.describe('Date the Purchase Order was last updated')
			.optional(),
		deletedAt: z
			.string()
			.datetime({ offset: true })
			.nullable()
			.describe('Date at which the Purchase Order was deleted')
			.optional(),
		items: z
			.array(
				z.object({
					id: z.number().describe('ID of the item'),
					partId: z
						.number()
						.nullable()
						.describe('ID of the part this item is related to')
						.optional(),
					name: z.string().nullable().optional(),
					partNumber: z.string().nullable().optional(),
					price: z
						.number()
						.nullable()
						.describe('Total price of items in cents')
						.optional(),
					priceDecimal: z
						.string()
						.nullable()
						.describe('Total price of items as a decimal value')
						.optional(),
					quantityOrdered: z
						.number()
						.describe(
							'Represent the amount of units for this item that were ordered in the purchase order.',
						),
					quantityReceived: z
						.number()
						.nullable()
						.describe(
							'Represents the total amount of this specific item that has been received to date.',
						)
						.optional(),
					unitCost: z
						.number()
						.nullable()
						.describe('Price of a single item in cents')
						.optional(),
					unitCostDecimal: z
						.string()
						.nullable()
						.describe('Price of a single item as a decimal value')
						.optional(),
					fulfillments: z
						.array(
							z.object({
								id: z
									.number()
									.describe('ID of the item fulfillment')
									.optional(),
								locationId: z
									.number()
									.nullable()
									.describe('ID of the location where the item was fulfilled')
									.optional(),
								quantityReceived: z
									.string()
									.describe('Quantity of the item fulfilled to this location')
									.optional(),
								isLegacy: z
									.boolean()
									.describe(
										'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
									)
									.optional(),
							}),
						)
						.describe(
							"Fulfillment information for the item's fulfillment locations.",
						)
						.optional(),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
						)
						.optional(),
					lineExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
						)
						.optional(),
					partExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
						)
						.optional(),
				}),
			)
			.describe('List of items in the Purchase Order'),
		costs: z
			.array(
				z.object({
					id: z.number().describe('ID of the cost').optional(),
					name: z.string().describe('Description of the cost'),
					type: z
						.union([
							z.literal('AMOUNT_NON_TAXABLE'),
							z.literal('AMOUNT_TAXABLE'),
							z.literal('PERCENT_TAXABLE'),
						])
						.describe(
							'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
						),
					amount: z.number(),
				}),
			)
			.describe('List of costs in the Purchase Order')
			.optional(),
		thumbnail: z
			.object({
				id: z.number().describe('Global ID of the attachment'),
				mimeType: z.string().describe('MIME type of the file'),
				fileName: z.string().describe("Attachment's file name"),
				url: z.string().describe('Url of the file. Valid for 60 minutes.'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the attachment was uploaded'),
				width: z
					.number()
					.nullable()
					.describe('Width if the file is an image')
					.optional(),
				height: z
					.number()
					.nullable()
					.describe('Height if the file is an image')
					.optional(),
			})
			.nullable()
			.optional(),
		attachments: z
			.array(
				z.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				}),
			)
			.describe('List of attachments linked to the Purchase Order')
			.optional(),
		vendorContactIds: z
			.array(z.number())
			.describe('List of vendor contact IDs in the Purchase Order')
			.optional(),
		shippingAddress: z
			.object({
				city: z.string(),
				country: z.string(),
				postalCode: z.string(),
				state: z.string(),
				street: z.string(),
				label: z
					.string()
					.nullable()
					.describe(
						'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
					)
					.optional(),
			})
			.nullable()
			.describe('Shipping address in the Purchase Order')
			.optional(),
		billingAddress: z
			.object({
				city: z.string(),
				country: z.string(),
				postalCode: z.string(),
				state: z.string(),
				street: z.string(),
				label: z
					.string()
					.nullable()
					.describe(
						'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
					)
					.optional(),
			})
			.nullable()
			.describe('Billing address in the Purchase Order')
			.optional(),
		extraFields: z
			.record(z.string(), z.string())
			.describe(
				'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
			)
			.optional(),
		status: z
			.union([
				z.literal('APPROVED'),
				z.literal('CANCELED'),
				z.literal('COMPLETED'),
				z.literal('DECLINED'),
				z.literal('PARTIALLY_FULFILLED'),
				z.literal('PENDING'),
				z.literal('REQUESTED'),
			])
			.nullable()
			.describe('Status of the Purchase Order.'),
		statusV2: z
			.union([
				z.literal('APPROVED'),
				z.literal('CANCELED'),
				z.literal('COMPLETED'),
				z.literal('DECLINED'),
				z.literal('FULFILLED'),
				z.literal('PARTIALLY_FULFILLED'),
				z.literal('PENDING'),
				z.literal('REQUESTED'),
			])
			.nullable()
			.describe(
				'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
			)
			.optional(),
	}),
	'purchaseOrders.list': z.object({
		purchaseOrders: z.array(
			z.object({
				id: z.number().describe('Global ID of the Purchase Order'),
				status: z
					.union([
						z.literal('APPROVED'),
						z.literal('CANCELED'),
						z.literal('COMPLETED'),
						z.literal('DECLINED'),
						z.literal('PARTIALLY_FULFILLED'),
						z.literal('PENDING'),
						z.literal('REQUESTED'),
					])
					.nullable()
					.describe('Status of the Purchase Order.'),
				statusV2: z
					.union([
						z.literal('APPROVED'),
						z.literal('CANCELED'),
						z.literal('COMPLETED'),
						z.literal('DECLINED'),
						z.literal('FULFILLED'),
						z.literal('PARTIALLY_FULFILLED'),
						z.literal('PENDING'),
						z.literal('REQUESTED'),
					])
					.nullable()
					.describe(
						'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
					)
					.optional(),
				updatedAt: z
					.string()
					.nullable()
					.describe('Date the Purchase Order was last updated')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date the Purchase Order was created')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Purchase Orders.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Purchase Orders.',
			),
	}),
	'purchaseOrders.get': z.object({
		purchaseOrder: z.object({
			id: z.number().describe('Global ID of the Purchase Order'),
			note: z.string().nullable().describe('Notes left for Purchase Orders'),
			title: z.string().nullable().describe('Title of the Purchase Order.'),
			reviewNote: z
				.string()
				.nullable()
				.describe(
					'Notes to be left for changes to be made when sending a Purchase Order for revision',
				),
			dueDate: z.string().nullable().describe('Due date of Purchase Order'),
			creatorId: z
				.number()
				.describe('ID of the user that created this Purchase Order'),
			vendorId: z
				.number()
				.nullable()
				.describe('ID of vendor that this Purchase Order is associated with'),
			autoGeneratedNumber: z
				.number()
				.nullable()
				.describe('Autogenerated Purchase Order number'),
			overrideNumber: z
				.string()
				.nullable()
				.describe('Custom number/identifier for Purchase Order'),
			approverId: z
				.number()
				.nullable()
				.describe('ID of the user who approved the Purchase Order'),
			approvalDate: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was approved'),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date the Purchase Order was created'),
			updatedAt: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was last updated'),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the Purchase Order was deleted'),
			items: z
				.array(
					z.object({
						id: z.number().describe('ID of the item'),
						partId: z
							.number()
							.nullable()
							.describe('ID of the part this item is related to')
							.optional(),
						name: z.string().nullable().optional(),
						partNumber: z.string().nullable().optional(),
						price: z
							.number()
							.nullable()
							.describe('Total price of items in cents')
							.optional(),
						priceDecimal: z
							.string()
							.nullable()
							.describe('Total price of items as a decimal value')
							.optional(),
						quantityOrdered: z
							.number()
							.describe(
								'Represent the amount of units for this item that were ordered in the purchase order.',
							),
						quantityReceived: z
							.number()
							.nullable()
							.describe(
								'Represents the total amount of this specific item that has been received to date.',
							)
							.optional(),
						unitCost: z
							.number()
							.nullable()
							.describe('Price of a single item in cents')
							.optional(),
						unitCostDecimal: z
							.string()
							.nullable()
							.describe('Price of a single item as a decimal value')
							.optional(),
						fulfillments: z
							.array(
								z.object({
									id: z
										.number()
										.describe('ID of the item fulfillment')
										.optional(),
									locationId: z
										.number()
										.nullable()
										.describe('ID of the location where the item was fulfilled')
										.optional(),
									quantityReceived: z
										.string()
										.describe('Quantity of the item fulfilled to this location')
										.optional(),
									isLegacy: z
										.boolean()
										.describe(
											'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
										)
										.optional(),
								}),
							)
							.describe(
								"Fulfillment information for the item's fulfillment locations.",
							)
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
							)
							.optional(),
						lineExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
							)
							.optional(),
					}),
				)
				.describe('List of items in the Purchase Order'),
			costs: z
				.array(
					z.object({
						id: z.number().describe('ID of the cost').optional(),
						name: z.string().describe('Description of the cost'),
						type: z
							.union([
								z.literal('AMOUNT_NON_TAXABLE'),
								z.literal('AMOUNT_TAXABLE'),
								z.literal('PERCENT_TAXABLE'),
							])
							.describe(
								'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
							),
						amount: z.number(),
					}),
				)
				.describe('List of costs in the Purchase Order'),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Purchase Order'),
			vendorContactIds: z
				.array(z.number())
				.describe('List of vendor contact IDs in the Purchase Order'),
			shippingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Shipping address in the Purchase Order'),
			billingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Billing address in the Purchase Order'),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
				),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe('Status of the Purchase Order.'),
			statusV2: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('FULFILLED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe(
					'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
				)
				.optional(),
		}),
	}),
	'purchaseOrders.update': z.object({
		purchaseOrder: z.object({
			id: z.number().describe('Global ID of the Purchase Order'),
			note: z
				.string()
				.nullable()
				.describe('Notes left for Purchase Orders')
				.optional(),
			title: z
				.string()
				.nullable()
				.describe('Title of the Purchase Order.')
				.optional(),
			reviewNote: z
				.string()
				.nullable()
				.describe(
					'Notes to be left for changes to be made when sending a Purchase Order for revision',
				)
				.optional(),
			dueDate: z
				.string()
				.nullable()
				.describe('Due date of Purchase Order')
				.optional(),
			creatorId: z
				.number()
				.describe('ID of the user that created this Purchase Order')
				.optional(),
			vendorId: z
				.number()
				.nullable()
				.describe('ID of vendor that this Purchase Order is associated with')
				.optional(),
			autoGeneratedNumber: z
				.number()
				.nullable()
				.describe('Autogenerated Purchase Order number')
				.optional(),
			overrideNumber: z
				.string()
				.nullable()
				.describe('Custom number/identifier for Purchase Order')
				.optional(),
			approverId: z
				.number()
				.nullable()
				.describe('ID of the user who approved the Purchase Order')
				.optional(),
			approvalDate: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was approved')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date the Purchase Order was created')
				.optional(),
			updatedAt: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was last updated')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the Purchase Order was deleted')
				.optional(),
			items: z
				.array(
					z.object({
						id: z.number().describe('ID of the item'),
						partId: z
							.number()
							.nullable()
							.describe('ID of the part this item is related to')
							.optional(),
						name: z.string().nullable().optional(),
						partNumber: z.string().nullable().optional(),
						price: z
							.number()
							.nullable()
							.describe('Total price of items in cents')
							.optional(),
						priceDecimal: z
							.string()
							.nullable()
							.describe('Total price of items as a decimal value')
							.optional(),
						quantityOrdered: z
							.number()
							.describe(
								'Represent the amount of units for this item that were ordered in the purchase order.',
							),
						quantityReceived: z
							.number()
							.nullable()
							.describe(
								'Represents the total amount of this specific item that has been received to date.',
							)
							.optional(),
						unitCost: z
							.number()
							.nullable()
							.describe('Price of a single item in cents')
							.optional(),
						unitCostDecimal: z
							.string()
							.nullable()
							.describe('Price of a single item as a decimal value')
							.optional(),
						fulfillments: z
							.array(
								z.object({
									id: z
										.number()
										.describe('ID of the item fulfillment')
										.optional(),
									locationId: z
										.number()
										.nullable()
										.describe('ID of the location where the item was fulfilled')
										.optional(),
									quantityReceived: z
										.string()
										.describe('Quantity of the item fulfilled to this location')
										.optional(),
									isLegacy: z
										.boolean()
										.describe(
											'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
										)
										.optional(),
								}),
							)
							.describe(
								"Fulfillment information for the item's fulfillment locations.",
							)
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
							)
							.optional(),
						lineExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
							)
							.optional(),
					}),
				)
				.describe('List of items in the Purchase Order'),
			costs: z
				.array(
					z.object({
						id: z.number().describe('ID of the cost').optional(),
						name: z.string().describe('Description of the cost'),
						type: z
							.union([
								z.literal('AMOUNT_NON_TAXABLE'),
								z.literal('AMOUNT_TAXABLE'),
								z.literal('PERCENT_TAXABLE'),
							])
							.describe(
								'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
							),
						amount: z.number(),
					}),
				)
				.describe('List of costs in the Purchase Order')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Purchase Order')
				.optional(),
			vendorContactIds: z
				.array(z.number())
				.describe('List of vendor contact IDs in the Purchase Order')
				.optional(),
			shippingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Shipping address in the Purchase Order')
				.optional(),
			billingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Billing address in the Purchase Order')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
				)
				.optional(),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe('Status of the Purchase Order.'),
			statusV2: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('FULFILLED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe(
					'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
				)
				.optional(),
		}),
	}),
	'purchaseOrders.delete': z.undefined(),
	'purchaseOrders.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'purchaseOrders.removeAttachment': z.undefined(),
	'purchaseOrders.createCommentOnPurchaseOrder': z.object({
		id: z.number().describe('Global ID of the comment'),
	}),
	'purchaseOrders.listComments': z.object({
		comments: z.array(
			z.object({
				id: z.number().describe('Global ID of the comment'),
				authorId: z.number().describe('ID of the user who created the comment'),
				content: z.string().describe('Content of the comment to post'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the comment was created'),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Comments.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Comments.',
			),
	}),
	'purchaseOrders.sendAsEmail': z.object({
		id: z.number().int().describe('Global ID of the Purchase Order').optional(),
	}),
	'purchaseOrders.fulfillFulfillment': z.object({
		purchaseOrder: z.object({
			id: z.number().describe('Global ID of the Purchase Order'),
			note: z
				.string()
				.nullable()
				.describe('Notes left for Purchase Orders')
				.optional(),
			title: z
				.string()
				.nullable()
				.describe('Title of the Purchase Order.')
				.optional(),
			reviewNote: z
				.string()
				.nullable()
				.describe(
					'Notes to be left for changes to be made when sending a Purchase Order for revision',
				)
				.optional(),
			dueDate: z
				.string()
				.nullable()
				.describe('Due date of Purchase Order')
				.optional(),
			creatorId: z
				.number()
				.describe('ID of the user that created this Purchase Order')
				.optional(),
			vendorId: z
				.number()
				.nullable()
				.describe('ID of vendor that this Purchase Order is associated with')
				.optional(),
			autoGeneratedNumber: z
				.number()
				.nullable()
				.describe('Autogenerated Purchase Order number')
				.optional(),
			overrideNumber: z
				.string()
				.nullable()
				.describe('Custom number/identifier for Purchase Order')
				.optional(),
			approverId: z
				.number()
				.nullable()
				.describe('ID of the user who approved the Purchase Order')
				.optional(),
			approvalDate: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was approved')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date the Purchase Order was created')
				.optional(),
			updatedAt: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was last updated')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the Purchase Order was deleted')
				.optional(),
			items: z
				.array(
					z.object({
						id: z.number().describe('ID of the item'),
						partId: z
							.number()
							.nullable()
							.describe('ID of the part this item is related to')
							.optional(),
						name: z.string().nullable().optional(),
						partNumber: z.string().nullable().optional(),
						price: z
							.number()
							.nullable()
							.describe('Total price of items in cents')
							.optional(),
						priceDecimal: z
							.string()
							.nullable()
							.describe('Total price of items as a decimal value')
							.optional(),
						quantityOrdered: z
							.number()
							.describe(
								'Represent the amount of units for this item that were ordered in the purchase order.',
							),
						quantityReceived: z
							.number()
							.nullable()
							.describe(
								'Represents the total amount of this specific item that has been received to date.',
							)
							.optional(),
						unitCost: z
							.number()
							.nullable()
							.describe('Price of a single item in cents')
							.optional(),
						unitCostDecimal: z
							.string()
							.nullable()
							.describe('Price of a single item as a decimal value')
							.optional(),
						fulfillments: z
							.array(
								z.object({
									id: z
										.number()
										.describe('ID of the item fulfillment')
										.optional(),
									locationId: z
										.number()
										.nullable()
										.describe('ID of the location where the item was fulfilled')
										.optional(),
									quantityReceived: z
										.string()
										.describe('Quantity of the item fulfilled to this location')
										.optional(),
									isLegacy: z
										.boolean()
										.describe(
											'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
										)
										.optional(),
								}),
							)
							.describe(
								"Fulfillment information for the item's fulfillment locations.",
							)
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
							)
							.optional(),
						lineExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
							)
							.optional(),
					}),
				)
				.describe('List of items in the Purchase Order'),
			costs: z
				.array(
					z.object({
						id: z.number().describe('ID of the cost').optional(),
						name: z.string().describe('Description of the cost'),
						type: z
							.union([
								z.literal('AMOUNT_NON_TAXABLE'),
								z.literal('AMOUNT_TAXABLE'),
								z.literal('PERCENT_TAXABLE'),
							])
							.describe(
								'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
							),
						amount: z.number(),
					}),
				)
				.describe('List of costs in the Purchase Order')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Purchase Order')
				.optional(),
			vendorContactIds: z
				.array(z.number())
				.describe('List of vendor contact IDs in the Purchase Order')
				.optional(),
			shippingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Shipping address in the Purchase Order')
				.optional(),
			billingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Billing address in the Purchase Order')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
				)
				.optional(),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe('Status of the Purchase Order.'),
			statusV2: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('FULFILLED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe(
					'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
				)
				.optional(),
		}),
	}),
	'purchaseOrders.updateStatus': z.object({
		purchaseOrder: z.object({
			id: z.number().describe('Global ID of the Purchase Order'),
			note: z
				.string()
				.nullable()
				.describe('Notes left for Purchase Orders')
				.optional(),
			title: z
				.string()
				.nullable()
				.describe('Title of the Purchase Order.')
				.optional(),
			reviewNote: z
				.string()
				.nullable()
				.describe(
					'Notes to be left for changes to be made when sending a Purchase Order for revision',
				)
				.optional(),
			dueDate: z
				.string()
				.nullable()
				.describe('Due date of Purchase Order')
				.optional(),
			creatorId: z
				.number()
				.describe('ID of the user that created this Purchase Order')
				.optional(),
			vendorId: z
				.number()
				.nullable()
				.describe('ID of vendor that this Purchase Order is associated with')
				.optional(),
			autoGeneratedNumber: z
				.number()
				.nullable()
				.describe('Autogenerated Purchase Order number')
				.optional(),
			overrideNumber: z
				.string()
				.nullable()
				.describe('Custom number/identifier for Purchase Order')
				.optional(),
			approverId: z
				.number()
				.nullable()
				.describe('ID of the user who approved the Purchase Order')
				.optional(),
			approvalDate: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was approved')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date the Purchase Order was created')
				.optional(),
			updatedAt: z
				.string()
				.nullable()
				.describe('Date the Purchase Order was last updated')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date at which the Purchase Order was deleted')
				.optional(),
			items: z
				.array(
					z.object({
						id: z.number().describe('ID of the item'),
						partId: z
							.number()
							.nullable()
							.describe('ID of the part this item is related to')
							.optional(),
						name: z.string().nullable().optional(),
						partNumber: z.string().nullable().optional(),
						price: z
							.number()
							.nullable()
							.describe('Total price of items in cents')
							.optional(),
						priceDecimal: z
							.string()
							.nullable()
							.describe('Total price of items as a decimal value')
							.optional(),
						quantityOrdered: z
							.number()
							.describe(
								'Represent the amount of units for this item that were ordered in the purchase order.',
							),
						quantityReceived: z
							.number()
							.nullable()
							.describe(
								'Represents the total amount of this specific item that has been received to date.',
							)
							.optional(),
						unitCost: z
							.number()
							.nullable()
							.describe('Price of a single item in cents')
							.optional(),
						unitCostDecimal: z
							.string()
							.nullable()
							.describe('Price of a single item as a decimal value')
							.optional(),
						fulfillments: z
							.array(
								z.object({
									id: z
										.number()
										.describe('ID of the item fulfillment')
										.optional(),
									locationId: z
										.number()
										.nullable()
										.describe('ID of the location where the item was fulfilled')
										.optional(),
									quantityReceived: z
										.string()
										.describe('Quantity of the item fulfilled to this location')
										.optional(),
									isLegacy: z
										.boolean()
										.describe(
											'Indicates the location is a legacy location. This is used to determine if this fulfillment was done before enablement of the multi-location parts feature.',
										)
										.optional(),
								}),
							)
							.describe(
								"Fulfillment information for the item's fulfillment locations.",
							)
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. Deprecated: Use `lineExtraFields` instead.',
							)
							.optional(),
						lineExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Part Number")',
							)
							.optional(),
					}),
				)
				.describe('List of items in the Purchase Order'),
			costs: z
				.array(
					z.object({
						id: z.number().describe('ID of the cost').optional(),
						name: z.string().describe('Description of the cost'),
						type: z
							.union([
								z.literal('AMOUNT_NON_TAXABLE'),
								z.literal('AMOUNT_TAXABLE'),
								z.literal('PERCENT_TAXABLE'),
							])
							.describe(
								'Type of cost in either cents or percent. Accepted types in cents are AMOUNT_TAXABLE and AMOUNT_NON_TAXABLE. For percentage use PERCENT_TAXABLE',
							),
						amount: z.number(),
					}),
				)
				.describe('List of costs in the Purchase Order')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Purchase Order')
				.optional(),
			vendorContactIds: z
				.array(z.number())
				.describe('List of vendor contact IDs in the Purchase Order')
				.optional(),
			shippingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Shipping address in the Purchase Order')
				.optional(),
			billingAddress: z
				.object({
					city: z.string(),
					country: z.string(),
					postalCode: z.string(),
					state: z.string(),
					street: z.string(),
					label: z
						.string()
						.nullable()
						.describe(
							'A string to specify how the address will be displayed - Defaults to Street, City, Province/State, Postal Code, Country',
						)
						.optional(),
				})
				.nullable()
				.describe('Billing address in the Purchase Order')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Ordered Date")',
				)
				.optional(),
			status: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe('Status of the Purchase Order.'),
			statusV2: z
				.union([
					z.literal('APPROVED'),
					z.literal('CANCELED'),
					z.literal('COMPLETED'),
					z.literal('DECLINED'),
					z.literal('FULFILLED'),
					z.literal('PARTIALLY_FULFILLED'),
					z.literal('PENDING'),
					z.literal('REQUESTED'),
				])
				.nullable()
				.describe(
					'Stored status of the Purchase Order. New integrations should read this field instead of `status`.',
				)
				.optional(),
		}),
	}),
	'purchaseOrders.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'procedureTemplates.create': z.object({
		id: z.number().describe('Id of the procedure template'),
		fields: z.array(
			z.object({
				id: z.number(),
				label: z.string(),
				type: z.union([
					z.literal('NUMBER'),
					z.literal('AMOUNT'),
					z.literal('TEXT'),
					z.literal('UNSUPPORTED'),
					z.literal('HEADING'),
					z.literal('FILE'),
					z.literal('SIGNATURE'),
					z.literal('MULTIPLE_CHOICE'),
					z.literal('INSPECTION_CHECK'),
					z.literal('YES_NO_NA'),
					z.literal('CHECKBOX'),
					z.literal('CHECKLIST'),
					z.literal('METER'),
					z.literal('DATE'),
					z.literal('CYCLE_COUNT'),
				]),
				description: z.string().nullable().optional(),
				choices: z.array(z.string()).nullable().optional(),
				meterId: z.array(z.number()).nullable().optional(),
				isDateAndTime: z
					.boolean()
					.nullable()
					.describe('Indicate if a DATE field also contains the time')
					.optional(),
				attachmentId: z.number().nullable().optional(),
				attachments: z
					.array(
						z.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						}),
					)
					.describe('List of attachments linked to the procedure row')
					.optional(),
				urls: z
					.array(
						z.object({
							label: z.string().describe('Label of the url').optional(),
							link: z.string().describe('Link'),
						}),
					)
					.optional(),
			}),
		),
	}),
	'procedureTemplates.list': z.object({
		procedureTemplates: z.array(
			z.object({
				id: z.number().describe('Global ID of the procedure template'),
				title: z.string().describe('Title of the procedure template'),
				rows: z
					.array(
						z.object({
							id: z.number(),
							label: z.string(),
							type: z.union([
								z.literal('NUMBER'),
								z.literal('AMOUNT'),
								z.literal('TEXT'),
								z.literal('UNSUPPORTED'),
								z.literal('HEADING'),
								z.literal('FILE'),
								z.literal('SIGNATURE'),
								z.literal('MULTIPLE_CHOICE'),
								z.literal('INSPECTION_CHECK'),
								z.literal('YES_NO_NA'),
								z.literal('CHECKBOX'),
								z.literal('CHECKLIST'),
								z.literal('METER'),
								z.literal('DATE'),
								z.literal('CYCLE_COUNT'),
							]),
							description: z.string().nullable().optional(),
							choices: z.array(z.string()).nullable().optional(),
							meterId: z.array(z.number()).nullable().optional(),
							isDateAndTime: z
								.boolean()
								.nullable()
								.describe('Indicate if a DATE field also contains the time')
								.optional(),
							attachmentId: z.number().nullable().optional(),
							attachments: z
								.array(
									z.object({
										id: z.number().describe('Global ID of the attachment'),
										mimeType: z.string().describe('MIME type of the file'),
										fileName: z.string().describe("Attachment's file name"),
										url: z
											.string()
											.describe('Url of the file. Valid for 60 minutes.'),
										createdAt: z
											.string()
											.datetime({ offset: true })
											.describe(
												'Date & time at which the attachment was uploaded',
											),
										width: z
											.number()
											.nullable()
											.describe('Width if the file is an image')
											.optional(),
										height: z
											.number()
											.nullable()
											.describe('Height if the file is an image')
											.optional(),
									}),
								)
								.describe('List of attachments linked to the procedure row')
								.optional(),
							urls: z
								.array(
									z.object({
										label: z.string().describe('Label of the url').optional(),
										link: z.string().describe('Link'),
									}),
								)
								.optional(),
						}),
					)
					.nullable()
					.describe('(expand with query parameter)')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Procedure Templates.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Procedure Templates.',
			),
	}),
	'procedureTemplates.get': z.object({
		procedureTemplate: z.object({
			id: z.number().describe('Global ID of the procedure template'),
			title: z.string().describe('Title of the procedure template'),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the procedure template was created'),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the procedure template was deleted'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					'Date & time at which the procedure template was last updated',
				),
			rows: z
				.array(
					z.object({
						id: z.number(),
						label: z.string(),
						type: z.union([
							z.literal('NUMBER'),
							z.literal('AMOUNT'),
							z.literal('TEXT'),
							z.literal('UNSUPPORTED'),
							z.literal('HEADING'),
							z.literal('FILE'),
							z.literal('SIGNATURE'),
							z.literal('MULTIPLE_CHOICE'),
							z.literal('INSPECTION_CHECK'),
							z.literal('YES_NO_NA'),
							z.literal('CHECKBOX'),
							z.literal('CHECKLIST'),
							z.literal('METER'),
							z.literal('DATE'),
							z.literal('CYCLE_COUNT'),
						]),
						description: z.string().nullable().optional(),
						choices: z.array(z.string()).nullable().optional(),
						meterId: z.array(z.number()).nullable().optional(),
						isDateAndTime: z
							.boolean()
							.nullable()
							.describe('Indicate if a DATE field also contains the time')
							.optional(),
						attachmentId: z.number().nullable().optional(),
						attachments: z
							.array(
								z.object({
									id: z.number().describe('Global ID of the attachment'),
									mimeType: z.string().describe('MIME type of the file'),
									fileName: z.string().describe("Attachment's file name"),
									url: z
										.string()
										.describe('Url of the file. Valid for 60 minutes.'),
									createdAt: z
										.string()
										.datetime({ offset: true })
										.describe(
											'Date & time at which the attachment was uploaded',
										),
									width: z
										.number()
										.nullable()
										.describe('Width if the file is an image')
										.optional(),
									height: z
										.number()
										.nullable()
										.describe('Height if the file is an image')
										.optional(),
								}),
							)
							.describe('List of attachments linked to the procedure row')
							.optional(),
						urls: z
							.array(
								z.object({
									label: z.string().describe('Label of the url').optional(),
									link: z.string().describe('Link'),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.describe('(expand with query parameter)')
				.optional(),
		}),
	}),
	'procedureTemplates.update': z.undefined(),
	'procedureTemplates.delete': z.undefined(),
	'procedureTemplateRows.update': z.object({
		row: z.object({
			id: z.number(),
			label: z.string(),
			type: z.union([
				z.literal('NUMBER'),
				z.literal('AMOUNT'),
				z.literal('TEXT'),
				z.literal('UNSUPPORTED'),
				z.literal('HEADING'),
				z.literal('FILE'),
				z.literal('SIGNATURE'),
				z.literal('MULTIPLE_CHOICE'),
				z.literal('INSPECTION_CHECK'),
				z.literal('YES_NO_NA'),
				z.literal('CHECKBOX'),
				z.literal('CHECKLIST'),
				z.literal('METER'),
				z.literal('DATE'),
				z.literal('CYCLE_COUNT'),
			]),
			description: z.string().nullable().optional(),
			choices: z.array(z.string()).nullable().optional(),
			meterId: z.array(z.number()).nullable().optional(),
			isDateAndTime: z
				.boolean()
				.nullable()
				.describe('Indicate if a DATE field also contains the time')
				.optional(),
			attachmentId: z.number().nullable().optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the procedure row')
				.optional(),
			urls: z
				.array(
					z.object({
						label: z.string().describe('Label of the url').optional(),
						link: z.string().describe('Link'),
					}),
				)
				.optional(),
		}),
	}),
	'procedureTemplateRows.delete': z.undefined(),
	'procedureTemplateRows.removeAttachment': z.undefined(),
	'procedureTemplateRows.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'subscriptionsWebhooks.createSubscription': z.object({
		id: z.number().int().describe('Global ID of the subscription'),
		status: z
			.union([z.literal('VALID'), z.literal('PENDING_APPROVAL')])
			.describe(
				'Validation status of the subscription. Contact support if your subscription returns PENDING_APPROVAL before using the subscription.',
			),
		secret: z.string().describe('Secret to hash the Hmac signature').optional(),
	}),
	'subscriptionsWebhooks.getSubscription': z.object({
		subscription: z.object({
			id: z.number().int().describe('Global ID of the subscription'),
			type: z
				.union([
					z.literal('API_TOKEN_CREATED'),
					z.literal('API_TOKEN_REVOKED'),
					z.literal('ASSET_CHANGE'),
					z.literal('ASSET_STATUS_CHANGE'),
					z.literal('CONNECTOR_TOKEN_REVOKED'),
					z.literal('CUSTOMER_CHANGE'),
					z.literal('DATA_EXPORT_INITIATED'),
					z.literal('INVITE_LINK_ARCHIVED'),
					z.literal('INVITE_LINK_CREATED'),
					z.literal('INVITE_LINK_UPDATED'),
					z.literal('LOCATION_CHANGE'),
					z.literal('METER_TRIGGER_STATE_CHANGE'),
					z.literal('NEW_ASSET'),
					z.literal('NEW_CATEGORY_ON_WORK_ORDER'),
					z.literal('NEW_COMMENT_ON_WORK_ORDER'),
					z.literal('NEW_CUSTOMER'),
					z.literal('NEW_LOCATION'),
					z.literal('NEW_PART'),
					z.literal('NEW_PURCHASE_ORDER'),
					z.literal('NEW_SLASH_COMMAND'),
					z.literal('NEW_VENDOR'),
					z.literal('NEW_WORK_ORDER'),
					z.literal('NEW_WORK_REQUEST'),
					z.literal('PART_CHANGE'),
					z.literal('PART_DELETE'),
					z.literal('PART_QUANTITY_CHANGE'),
					z.literal('PART_TRANSFER'),
					z.literal('PURCHASE_ORDER_CHANGE'),
					z.literal('PURCHASE_ORDER_STATUS_CHANGE'),
					z.literal('ROLE_ARCHIVED'),
					z.literal('ROLE_CREATED'),
					z.literal('ROLE_UPDATED'),
					z.literal('SSO_CONFIG_CHANGED'),
					z.literal('USER_ACTIVATED'),
					z.literal('USER_INVITED'),
					z.literal('USER_LOGIN_FAILURE'),
					z.literal('USER_LOGIN_SUCCESS'),
					z.literal('USER_LOGOUT'),
					z.literal('USER_PERMISSIONS_CHANGED'),
					z.literal('USER_REMOVED'),
					z.literal('USER_ROLE_CHANGED'),
					z.literal('USER_SESSION_REVOKED'),
					z.literal('WEBHOOK_ARCHIVED'),
					z.literal('WEBHOOK_CREATED'),
					z.literal('WORK_ORDER_CHANGE'),
					z.literal('WORK_ORDER_DELETE'),
					z.literal('WORK_ORDER_OVERDUE'),
					z.literal('WORK_ORDER_PART_STATUS_CHANGE'),
					z.literal('WORK_ORDER_STATUS_CHANGE'),
					z.literal('WORK_REQUEST_STATUS_CHANGE'),
				])
				.describe('Type of event subscribed to'),
			url: z.string(),
			status: z
				.union([z.literal('VALID'), z.literal('PENDING_APPROVAL')])
				.describe(
					'Validation status of the subscription. Contact support if your subscription returns PENDING_APPROVAL before using the subscription.',
				),
		}),
	}),
	'subscriptionsWebhooks.updateSubscription': z.object({
		subscription: z.object({
			id: z.number().int().describe('Global ID of the subscription'),
			type: z
				.union([
					z.literal('API_TOKEN_CREATED'),
					z.literal('API_TOKEN_REVOKED'),
					z.literal('ASSET_CHANGE'),
					z.literal('ASSET_STATUS_CHANGE'),
					z.literal('CONNECTOR_TOKEN_REVOKED'),
					z.literal('CUSTOMER_CHANGE'),
					z.literal('DATA_EXPORT_INITIATED'),
					z.literal('INVITE_LINK_ARCHIVED'),
					z.literal('INVITE_LINK_CREATED'),
					z.literal('INVITE_LINK_UPDATED'),
					z.literal('LOCATION_CHANGE'),
					z.literal('METER_TRIGGER_STATE_CHANGE'),
					z.literal('NEW_ASSET'),
					z.literal('NEW_CATEGORY_ON_WORK_ORDER'),
					z.literal('NEW_COMMENT_ON_WORK_ORDER'),
					z.literal('NEW_CUSTOMER'),
					z.literal('NEW_LOCATION'),
					z.literal('NEW_PART'),
					z.literal('NEW_PURCHASE_ORDER'),
					z.literal('NEW_SLASH_COMMAND'),
					z.literal('NEW_VENDOR'),
					z.literal('NEW_WORK_ORDER'),
					z.literal('NEW_WORK_REQUEST'),
					z.literal('PART_CHANGE'),
					z.literal('PART_DELETE'),
					z.literal('PART_QUANTITY_CHANGE'),
					z.literal('PART_TRANSFER'),
					z.literal('PURCHASE_ORDER_CHANGE'),
					z.literal('PURCHASE_ORDER_STATUS_CHANGE'),
					z.literal('ROLE_ARCHIVED'),
					z.literal('ROLE_CREATED'),
					z.literal('ROLE_UPDATED'),
					z.literal('SSO_CONFIG_CHANGED'),
					z.literal('USER_ACTIVATED'),
					z.literal('USER_INVITED'),
					z.literal('USER_LOGIN_FAILURE'),
					z.literal('USER_LOGIN_SUCCESS'),
					z.literal('USER_LOGOUT'),
					z.literal('USER_PERMISSIONS_CHANGED'),
					z.literal('USER_REMOVED'),
					z.literal('USER_ROLE_CHANGED'),
					z.literal('USER_SESSION_REVOKED'),
					z.literal('WEBHOOK_ARCHIVED'),
					z.literal('WEBHOOK_CREATED'),
					z.literal('WORK_ORDER_CHANGE'),
					z.literal('WORK_ORDER_DELETE'),
					z.literal('WORK_ORDER_OVERDUE'),
					z.literal('WORK_ORDER_PART_STATUS_CHANGE'),
					z.literal('WORK_ORDER_STATUS_CHANGE'),
					z.literal('WORK_REQUEST_STATUS_CHANGE'),
				])
				.describe('Type of event subscribed to'),
			url: z.string(),
			status: z
				.union([z.literal('VALID'), z.literal('PENDING_APPROVAL')])
				.describe(
					'Validation status of the subscription. Contact support if your subscription returns PENDING_APPROVAL before using the subscription.',
				),
		}),
	}),
	'subscriptionsWebhooks.removeSubscription': z.undefined(),
	'subscriptionsWebhooks.getSecretInformation': z.object({
		secret: z.string(),
	}),
	'teams.create': z.object({
		id: z.number().int().describe('Global ID of the team'),
	}),
	'teams.list': z.object({
		teams: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the team'),
				name: z.string(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Teams.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Teams.',
			),
	}),
	'teams.get': z.object({
		team: z.object({
			id: z.number().int().describe('Global ID of the team'),
			name: z.string(),
			description: z.string().optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs that the team is responsible for')
				.optional(),
			membersCount: z.number().int().describe('Number of team members'),
			locationIds: z
				.array(z.number().int())
				.describe('List of location where the team is operating')
				.optional(),
		}),
	}),
	'teams.update': z.object({
		team: z.object({
			id: z.number().int().describe('Global ID of the team'),
			name: z.string(),
			description: z.string().optional(),
			assetIds: z
				.array(z.number().int())
				.describe('List of asset IDs that the team is responsible for')
				.optional(),
			membersCount: z.number().int().describe('Number of team members'),
			locationIds: z
				.array(z.number().int())
				.describe('List of location where the team is operating')
				.optional(),
		}),
	}),
	'teams.delete': z.undefined(),
	'teams.addUserToTeam': z.object({
		id: z.number().int().describe('Global ID of the user'),
	}),
	'teams.listMembers': z.object({
		members: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the user'),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				teamRole: z.union([z.literal('ADMIN'), z.literal('MEMBER')]),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Members.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Members.',
			),
	}),
	'teams.updateMember': z.object({
		member: z.object({
			id: z.number().int().describe('Global ID of the user'),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			teamRole: z.union([z.literal('ADMIN'), z.literal('MEMBER')]),
		}),
	}),
	'teams.removeUserFromTeam': z.undefined(),
	'users.create': z.object({
		id: z.number().int().describe('Global ID of the user'),
	}),
	'users.list': z.object({
		users: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the user'),
				firstName: z.string(),
				lastName: z.string(),
				email: z.string().nullable().optional(),
				phoneNumber: z.string().nullable().optional(),
				authType: z
					.union([z.literal('NORMAL'), z.literal('SAML'), z.literal('OIDC')])
					.nullable()
					.optional(),
				hourlyRate: z
					.number()
					.int()
					.nullable()
					.describe(
						'Cost in cents. For example, for $1.20, the value will be 120. If the hourly rate is not set specifically for the user, the API will return the default organization hourly rate, if that is also not set, it will return the hourly rate that is specifically set for the user in any work order. Otherwise, it would be `undefined`',
					)
					.optional(),
				lastVisitedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Last time the user visited this organization. Scoped to the organization the request is made against. `null` if the user has never visited (e.g. an invited user who has not yet accepted). For service accounts, returns the organization-user creation date.',
					)
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'When the user was added to this organization. Scoped to the organization the request is made against. `null` if the user is no longer part of the organization.',
					)
					.optional(),
				role: z
					.union([
						z.literal('ADMIN'),
						z.literal('MEMBER'),
						z.literal('OPERATOR'),
						z.literal('VIEW_ONLY'),
						z.literal('REQUESTER'),
						z.literal('SERVICE_ACCOUNT'),
					])
					.describe('(expand with query parameter)')
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department") (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Users.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Users.',
			),
	}),
	'users.get': z.object({
		user: z.object({
			id: z.number().int().describe('Global ID of the user'),
			firstName: z.string(),
			lastName: z.string(),
			role: z
				.union([
					z.literal('ADMIN'),
					z.literal('MEMBER'),
					z.literal('OPERATOR'),
					z.literal('VIEW_ONLY'),
					z.literal('REQUESTER'),
					z.literal('SERVICE_ACCOUNT'),
				])
				.nullable()
				.optional(),
			customRole: z
				.string()
				.nullable()
				.describe('Custom role name if the user has a custom role assigned')
				.optional(),
			email: z.string().nullable().optional(),
			phoneNumber: z.string().nullable().optional(),
			removedFromOrganization: z.boolean().optional(),
			authType: z
				.union([z.literal('NORMAL'), z.literal('SAML'), z.literal('OIDC')])
				.nullable()
				.optional(),
			hourlyRate: z
				.number()
				.int()
				.nullable()
				.describe(
					'Cost in cents. For example, for $1.20, the value will be 120. If the hourly rate is not set specifically for the user, the API will return the default organization hourly rate, if that is also not set, it will return the hourly rate that is specifically set for the user in any work order. Otherwise, it would be `undefined`',
				)
				.optional(),
			externalData: z
				.union([z.object({}), z.number(), z.string()])
				.nullable()
				.describe(
					'Extra data that can be attached to the user, for example to help reference to a matching record in an external system.',
				)
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			lastVisitedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Last time the user visited this organization. Scoped to the organization the request is made against. `null` if the user has never visited (e.g. an invited user who has not yet accepted). For service accounts, returns the organization-user creation date.',
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'When the user was added to this organization. Scoped to the organization the request is made against. `null` if the user is no longer part of the organization.',
				)
				.optional(),
		}),
	}),
	'users.update': z.object({
		user: z.object({
			id: z.number().int().describe('Global ID of the user'),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			role: z
				.union([
					z.literal('ADMIN'),
					z.literal('MEMBER'),
					z.literal('OPERATOR'),
					z.literal('VIEW_ONLY'),
					z.literal('REQUESTER'),
					z.literal('SERVICE_ACCOUNT'),
				])
				.nullable()
				.optional(),
			customRole: z
				.string()
				.nullable()
				.describe('Custom role name if the user has a custom role assigned')
				.optional(),
			email: z.string().nullable().optional(),
			phoneNumber: z.string().nullable().optional(),
			removedFromOrganization: z.boolean().optional(),
			authType: z
				.union([z.literal('NORMAL'), z.literal('SAML'), z.literal('OIDC')])
				.nullable()
				.optional(),
			hourlyRate: z
				.number()
				.int()
				.nullable()
				.describe(
					'Cost in cents. For example, for $1.20, the value will be 120. If the hourly rate is not set specifically for the user, the API will return the default organization hourly rate, if that is also not set, it will return the hourly rate that is specifically set for the user in any work order. Otherwise, it would be `undefined`',
				)
				.optional(),
			externalData: z
				.union([z.object({}), z.number(), z.string()])
				.nullable()
				.describe(
					'Extra data that can be attached to the user, for example to help reference to a matching record in an external system.',
				)
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Department")',
				)
				.optional(),
			lastVisitedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Last time the user visited this organization. Scoped to the organization the request is made against. `null` if the user has never visited (e.g. an invited user who has not yet accepted). For service accounts, returns the organization-user creation date.',
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'When the user was added to this organization. Scoped to the organization the request is made against. `null` if the user is no longer part of the organization.',
				)
				.optional(),
		}),
	}),
	'users.delete': z.undefined(),
	'users.createDirectMessageToUser': z.object({
		conversationId: z.number().describe('ID of the conversation'),
	}),
	'vendors.create': z.object({
		id: z.number().int().describe('Global ID of the vendor'),
	}),
	'vendors.list': z.object({
		vendors: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the vendor'),
				name: z.string(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Qualifications") (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Vendors.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Vendors.',
			),
	}),
	'vendors.get': z.object({
		vendor: z.object({
			id: z.number().int().describe('Global ID of the vendor'),
			name: z.string(),
			emails: z.array(z.string()).describe('List of email address').optional(),
			phoneNumbers: z
				.array(z.string())
				.describe('List of phone number')
				.optional(),
			description: z.string().nullable().optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the vendor')
				.optional(),
			contactIds: z
				.array(z.number().int())
				.describe('List of contact IDs')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date that the vendor was deleted')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Qualifications")',
				)
				.optional(),
		}),
	}),
	'vendors.update': z.object({
		vendor: z.object({
			id: z.number().int().describe('Global ID of the vendor'),
			name: z.string(),
			emails: z.array(z.string()).describe('List of email address').optional(),
			phoneNumbers: z
				.array(z.string())
				.describe('List of phone number')
				.optional(),
			description: z.string().nullable().optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the vendor')
				.optional(),
			contactIds: z
				.array(z.number().int())
				.describe('List of contact IDs')
				.optional(),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date that the vendor was deleted')
				.optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Qualifications")',
				)
				.optional(),
		}),
	}),
	'vendors.delete': z.undefined(),
	'vendors.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'vendors.removeAttachment': z.undefined(),
	'vendors.createContact': z.object({
		id: z.number().describe('Global ID of the contact'),
		name: z.string(),
		role: z.string().nullable().describe('Role/Label of the contact.'),
		email: z.string().nullable().describe('Email address of contact.'),
		phoneNumber: z.string().nullable().describe('Phone number of contact'),
		extension: z.string().nullable().describe('Phone number extension'),
		vendorId: z
			.number()
			.describe('ID of vendor that contact will be associated to'),
	}),
	'vendors.listContacts': z.object({
		contacts: z.array(
			z.object({
				id: z.number().describe('Global ID of the contact'),
				name: z.string(),
				role: z.string().nullable().describe('Role/Label of the contact.'),
				email: z.string().nullable().describe('Email address of contact.'),
				phoneNumber: z.string().nullable().describe('Phone number of contact'),
				extension: z.string().nullable().describe('Phone number extension'),
				vendorId: z
					.number()
					.describe('ID of vendor that contact will be associated to'),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Contacts.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Contacts.',
			),
	}),
	'vendors.getContact': z.object({
		vendorContact: z.object({
			id: z.number().describe('Global ID of the contact'),
			name: z.string(),
			role: z.string().nullable().describe('Role/Label of the contact.'),
			email: z.string().nullable().describe('Email address of contact.'),
			phoneNumber: z.string().nullable().describe('Phone number of contact'),
			extension: z.string().nullable().describe('Phone number extension'),
			vendorId: z
				.number()
				.describe('ID of vendor that contact will be associated to'),
		}),
	}),
	'vendors.updateContact': z.object({
		contact: z.object({
			id: z.number().describe('Global ID of the contact'),
			name: z.string(),
			role: z.string().nullable().describe('Role/Label of the contact.'),
			email: z.string().nullable().describe('Email address of contact.'),
			phoneNumber: z.string().nullable().describe('Phone number of contact'),
			extension: z.string().nullable().describe('Phone number extension'),
			vendorId: z
				.number()
				.describe('ID of vendor that contact will be associated to'),
		}),
	}),
	'vendors.deleteContact': z.undefined(),
	'vendors.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'workOrders.create': z.object({ id: z.number() }),
	'workOrders.list': z.object({
		workOrders: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the work order'),
				sequentialId: z
					.number()
					.int()
					.describe('Organization specific ID of the work order'),
				title: z.string(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the work order was last updated. This doesn't include comments",
					),
				status: z
					.union([
						z.literal('OPEN'),
						z.literal('IN_PROGRESS'),
						z.literal('ON_HOLD'),
						z.literal('DONE'),
						z.literal('CANCELED'),
						z.literal('SKIPPED'),
					])
					.describe(
						'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
					),
				completedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order was last marked as DONE',
					)
					.optional(),
				completerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who completed the work order')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the work order was created')
					.optional(),
				creatorId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who created the work order')
					.optional(),
				customerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the customer linked to the work order')
					.optional(),
				deletedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order was deleted')
					.optional(),
				description: z.string().nullable().optional(),
				dueDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order is due')
					.optional(),
				dueDateIsFullDay: z.boolean().nullable().optional(),
				externalId: z
					.string()
					.max(255)
					.nullable()
					.describe('External ID for this work order, unique per organization.')
					.optional(),
				lastMessageSentAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the last comment was added to the work order',
					)
					.optional(),
				startDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
					)
					.optional(),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe('Global ID of the location assigned to the work order')
					.optional(),
				nextId: z.number().int().nullable().optional(),
				organizationId: z.number().optional(),
				partsAvailability: z
					.union([
						z.literal('PARTS_AVAILABLE'),
						z.literal('PARTS_UNAVAILABLE'),
						z.literal('PARTIAL_PARTS'),
						z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
					])
					.describe(
						'Computed parts availability for this work order based on current inventory levels.',
					)
					.optional(),
				partStatus: z
					.union([
						z.literal('NO_PARTS'),
						z.literal('ASSIGNED'),
						z.literal('RESERVED'),
						z.literal('KITTED'),
						z.literal('STAGED'),
						z.literal('ISSUED'),
					])
					.describe(
						'Part stage indicates the current readiness state of parts for this work order.',
					)
					.optional(),
				previousId: z.number().int().nullable().optional(),
				priority: z
					.union([
						z.literal('NONE'),
						z.literal('LOW'),
						z.literal('MEDIUM'),
						z.literal('HIGH'),
					])
					.optional(),
				recurrenceInfo: z
					.union([
						z
							.object({
								type: z.literal('DAILY'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('WEEKLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(52)
									.describe('Number of weeks between events')
									.optional(),
								days: z
									.array(
										z.union([
											z.literal('SUNDAY'),
											z.literal('MONDAY'),
											z.literal('TUESDAY'),
											z.literal('WEDNESDAY'),
											z.literal('THURSDAY'),
											z.literal('FRIDAY'),
											z.literal('SATURDAY'),
										]),
									)
									.describe('Days of the week the event will occur'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('MONTHLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(24)
									.describe('Number of months between events')
									.optional(),
								day: z
									.number()
									.int()
									.min(1)
									.max(31)
									.describe('Day of the month the event will occur'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('YEARLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(1000)
									.describe('Number of years between events')
									.optional(),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('PERIODICALLY'),
								interval: z
									.number()
									.int()
									.min(0)
									.describe('Number of seconds between events')
									.optional(),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
					])
					.nullable()
					.optional(),
				requesterId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the user who requested the work order through the Work Request feature',
					)
					.optional(),
				type: z
					.union([
						z.literal('CYCLE_COUNT'),
						z.literal('OTHER'),
						z.literal('PREVENTIVE'),
						z.literal('REACTIVE'),
					])
					.nullable()
					.describe(
						'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
					)
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Budget") (expand with query parameter)',
					)
					.optional(),
				vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
				workOrderSummary: z
					.object({
						content: z
							.string()
							.describe('The original completion note content')
							.optional(),
						summary: z
							.string()
							.nullable()
							.describe('AI-generated summary of the content')
							.optional(),
						authorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who authored the completion note')
							.optional(),
					})
					.nullable()
					.describe('Work Order Summary. Null when no summary is available.')
					.optional(),
				assignees: z
					.array(
						z.object({
							type: z.union([z.literal('USER'), z.literal('TEAM')]),
							id: z.union([z.number().int(), z.string()]),
						}),
					)
					.describe(
						'Either the teamId, the userId or the user email address (expand with query parameter)',
					)
					.optional(),
				categories: z
					.array(z.string())
					.describe(
						'List of categories that identify the work order (expand with query parameter)',
					)
					.optional(),
				thumbnail: z
					.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					})
					.describe('(expand with query parameter)')
					.optional(),
				asset: z
					.object({
						id: z.number().int().describe('Global ID of the asset'),
						name: z.string(),
						description: z.string().nullable(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent asset'),
						criticalityId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the criticality of the asset'),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the location where the asset is located'),
						serialNumber: z
							.string()
							.nullable()
							.describe('Serial number of the asset'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset was created'),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the asset was last updated. This doesn't include comments",
							),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the asset creator'),
						assetExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Asset-level custom field values. Present (possibly an empty object) when `asset_extra_fields` is requested and the parent Asset is present. Requesting this implicitly enables `asset` if not already requested.',
							)
							.optional(),
					})
					.nullable()
					.describe('Asset linked to the element (expand with query parameter)')
					.optional(),
				location: z
					.object({
						id: z.number().int().describe('Global ID of the location'),
						name: z.string(),
						description: z.string().nullable().optional(),
						address: z
							.string()
							.nullable()
							.describe('Postal address of the location')
							.optional(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent location')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the location was created')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the location was last updated. This doesn't include comments",
							)
							.optional(),
						locationExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Location-level custom field values. Present (possibly an empty object) when `location_extra_fields` is requested and the parent Location is present. Requesting this implicitly enables `location` if not already requested.',
							)
							.optional(),
					})
					.nullable()
					.describe(
						'Location linked to the element (expand with query parameter)',
					)
					.optional(),
				parts: z
					.array(
						z.object({
							id: z.number().int().describe('Global ID of the part'),
							name: z.string(),
							description: z.string().nullable(),
							area: z.string().nullable(),
							unitCost: z
								.number()
								.int()
								.nullable()
								.describe('Cost in cents. For example, for $1.20, put 120.'),
							availableQuantity: z
								.number()
								.int()
								.describe('Quantity currently in stock'),
							minimumQuantity: z
								.number()
								.int()
								.describe('Minimum quantity before you should restock'),
							barcode: z.string().nullable().describe('String encoded barcode'),
							quantityUsed: z
								.number()
								.int()
								.describe('Quantity used in the work order.'),
							copyOnRecurring: z
								.union([
									z.literal('NoCopy'),
									z.literal('Copy'),
									z.literal('Default'),
								])
								.describe(
									'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
								),
							locationId: z
								.number()
								.nullable()
								.describe('Global ID of the location of the part')
								.optional(),
							extraFields: z
								.record(z.string(), z.string())
								.describe(
									'Work Order-scoped custom fields for this Part on this specific Work Order. These are distinct from Part-level custom fields (see `partExtraFields`).',
								)
								.optional(),
							partExtraFields: z
								.record(z.string(), z.string())
								.describe(
									'Part-level custom fields defined on the Part itself (not specific to this Work Order). Present (possibly an empty object) when `part_extra_fields` is requested and Parts are present. Requesting this implicitly enables `parts` if not already requested.',
								)
								.optional(),
						}),
					)
					.describe(
						'Parts attached to the Work Order (expand with query parameter)',
					)
					.optional(),
				procedure: z
					.object({
						id: z.number().describe('ID representing a procedure').optional(),
						templateIds: z
							.array(z.number())
							.nullable()
							.describe('IDs of the procedure template of the procedure')
							.optional(),
						title: z.string().describe('Title of the procedure'),
						maxScore: z
							.number()
							.describe('Maximum score of a procedure')
							.optional(),
						score: z.number().describe('Score of a procedure').optional(),
						fields: z.array(
							z.object({
								id: z.number().describe('ID of the procedure field'),
								parentId: z
									.number()
									.nullable()
									.describe('ID of the parent of the current procedure field')
									.optional(),
								procedureTemplateId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template this field originated from.',
									)
									.optional(),
								procedureTemplateFieldId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template field this field originated from.',
									)
									.optional(),
								required: z
									.boolean()
									.describe('Indicate if field is required to be filled.'),
								description: z
									.string()
									.nullable()
									.describe('Description of the procedure field')
									.optional(),
								type: z
									.union([
										z.literal('NUMBER'),
										z.literal('AMOUNT'),
										z.literal('TEXT'),
										z.literal('UNSUPPORTED'),
										z.literal('HEADING'),
										z.literal('FILE'),
										z.literal('SIGNATURE'),
										z.literal('MULTIPLE_CHOICE'),
										z.literal('INSPECTION_CHECK'),
										z.literal('YES_NO_NA'),
										z.literal('CHECKBOX'),
										z.literal('CHECKLIST'),
										z.literal('METER'),
										z.literal('DATE'),
										z.literal('CYCLE_COUNT'),
									])
									.describe('Type of procedure field'),
								label: z.string().describe('Label of a procedure field'),
								maxScore: z
									.number()
									.describe('Maximum score of a procedure field')
									.optional(),
								score: z
									.number()
									.describe('Score of a procedure field')
									.optional(),
								value: z
									.object({
										text: z.string().nullable().optional(),
										attachment: z
											.object({
												id: z.number().describe('Global ID of the attachment'),
												mimeType: z.string().describe('MIME type of the file'),
												fileName: z.string().describe("Attachment's file name"),
												url: z
													.string()
													.describe('Url of the file. Valid for 60 minutes.'),
												createdAt: z
													.string()
													.datetime({ offset: true })
													.describe(
														'Date & time at which the attachment was uploaded',
													),
												width: z
													.number()
													.nullable()
													.describe('Width if the file is an image')
													.optional(),
												height: z
													.number()
													.nullable()
													.describe('Height if the file is an image')
													.optional(),
											})
											.optional(),
										attachments: z
											.array(
												z.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												}),
											)
											.optional(),
										notes: z
											.object({ text: z.string().optional() })
											.nullable()
											.describe('Note added to a procedure field')
											.optional(),
										hasAttachments: z.boolean().nullable().optional(),
									})
									.describe('Current value of a procedure field'),
								meter: z
									.object({
										id: z
											.number()
											.describe('Global ID of the meter.')
											.optional(),
										name: z.string().describe('Name of the meters').optional(),
									})
									.nullable()
									.describe(
										'Meter of a procedure field. Will be filled if the type of the field is meter',
									)
									.optional(),
								assignees: z
									.object({
										userIds: z.array(z.number()).optional(),
										teamIds: z.array(z.number()).optional(),
									})
									.nullable()
									.optional(),
								isDateAndTime: z
									.boolean()
									.nullable()
									.describe('Indicate if a DATE field also contains the time')
									.optional(),
							}),
						),
					})
					.describe(
						'Procedure attached to the work order (expand with query parameter)',
					)
					.optional(),
				teamIds: z
					.array(z.number().int())
					.describe(
						'List of team ids assigned to the work order (expand with query parameter)',
					)
					.optional(),
				times: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.describe(
						'Time entries on the Work Order. Grouped by users (expand with query parameter)',
					)
					.optional(),
				timeItems: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.describe(
						'Time entries on the Work Order. (expand with query parameter)',
					)
					.optional(),
				expenditures: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Work Orders.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Work Orders.',
			),
	}),
	'workOrders.getByExternalId': z.object({
		workOrder: z.object({
			id: z.number().int().describe('Global ID of the work order'),
			sequentialId: z
				.number()
				.int()
				.describe('Organization specific ID of the work order'),
			assetId: z.number().int().nullable().optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the work order')
				.optional(),
			categories: z
				.array(z.string())
				.describe('List of categories that identify the work order')
				.optional(),
			completedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order was last marked as DONE')
				.optional(),
			completerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user who completed the work order')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work order was created'),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user who created the work order'),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order was deleted')
				.optional(),
			description: z.string().nullable().optional(),
			dueDateIsFullDay: z.boolean().nullable().optional(),
			dueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order is due')
				.optional(),
			estimatedTime: z
				.number()
				.int()
				.nullable()
				.describe(
					'The estimated time taken in seconds to complete the work order (expand with query parameter)',
				)
				.optional(),
			externalData: z
				.union([z.object({}), z.number(), z.string()])
				.nullable()
				.describe(
					'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
				)
				.optional(),
			isParent: z
				.boolean()
				.nullable()
				.describe('If this is a parent work order')
				.optional(),
			lastMessageSentAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date & time at which the last comment was added to the work order',
				)
				.optional(),
			startDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
				)
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the location assigned to the work order')
				.optional(),
			nextId: z.number().int().nullable().optional(),
			organizationId: z.number(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('The ID of the parent work order')
				.optional(),
			partsAvailability: z
				.union([
					z.literal('PARTS_AVAILABLE'),
					z.literal('PARTS_UNAVAILABLE'),
					z.literal('PARTIAL_PARTS'),
					z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
				])
				.describe(
					'Computed parts availability for this work order based on current inventory levels.',
				)
				.optional(),
			partStatus: z
				.union([
					z.literal('NO_PARTS'),
					z.literal('ASSIGNED'),
					z.literal('RESERVED'),
					z.literal('KITTED'),
					z.literal('STAGED'),
					z.literal('ISSUED'),
				])
				.describe(
					'Part stage indicates the current readiness state of parts for this work order.',
				)
				.optional(),
			previousId: z.number().int().nullable().optional(),
			priority: z
				.union([
					z.literal('NONE'),
					z.literal('LOW'),
					z.literal('MEDIUM'),
					z.literal('HIGH'),
				])
				.optional(),
			recurrenceInfo: z
				.union([
					z
						.object({
							type: z.literal('DAILY'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('WEEKLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(52)
								.describe('Number of weeks between events')
								.optional(),
							days: z
								.array(
									z.union([
										z.literal('SUNDAY'),
										z.literal('MONDAY'),
										z.literal('TUESDAY'),
										z.literal('WEDNESDAY'),
										z.literal('THURSDAY'),
										z.literal('FRIDAY'),
										z.literal('SATURDAY'),
									]),
								)
								.describe('Days of the week the event will occur'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MONTHLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(24)
								.describe('Number of months between events')
								.optional(),
							day: z
								.number()
								.int()
								.min(1)
								.max(31)
								.describe('Day of the month the event will occur'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('YEARLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(1000)
								.describe('Number of years between events')
								.optional(),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('PERIODICALLY'),
							interval: z
								.number()
								.int()
								.min(0)
								.describe('Number of seconds between events')
								.optional(),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
				])
				.nullable()
				.optional(),
			requesterId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the user who requested the work order through the Work Request feature',
				)
				.optional(),
			status: z
				.union([
					z.literal('OPEN'),
					z.literal('IN_PROGRESS'),
					z.literal('ON_HOLD'),
					z.literal('DONE'),
					z.literal('CANCELED'),
					z.literal('SKIPPED'),
				])
				.describe(
					'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
				),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			title: z.string(),
			type: z
				.union([
					z.literal('CYCLE_COUNT'),
					z.literal('OTHER'),
					z.literal('PREVENTIVE'),
					z.literal('REACTIVE'),
				])
				.nullable()
				.describe(
					'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
				)
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the work order was last updated. This doesn't include comments",
				),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Budget") (expand with query parameter)',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			assigneeIds: z
				.array(z.number().int())
				.describe('List of user ids assigned to the work order')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team ids assigned to the work order')
				.optional(),
			customerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the customer linked to the work order')
				.optional(),
			procedure: z
				.object({
					id: z.number().describe('ID representing a procedure').optional(),
					templateIds: z
						.array(z.number())
						.nullable()
						.describe('IDs of the procedure template of the procedure')
						.optional(),
					title: z.string().describe('Title of the procedure'),
					maxScore: z
						.number()
						.describe('Maximum score of a procedure')
						.optional(),
					score: z.number().describe('Score of a procedure').optional(),
					fields: z.array(
						z.object({
							id: z.number().describe('ID of the procedure field'),
							parentId: z
								.number()
								.nullable()
								.describe('ID of the parent of the current procedure field')
								.optional(),
							procedureTemplateId: z
								.number()
								.nullable()
								.describe(
									'ID of the procedure template this field originated from.',
								)
								.optional(),
							procedureTemplateFieldId: z
								.number()
								.nullable()
								.describe(
									'ID of the procedure template field this field originated from.',
								)
								.optional(),
							required: z
								.boolean()
								.describe('Indicate if field is required to be filled.'),
							description: z
								.string()
								.nullable()
								.describe('Description of the procedure field')
								.optional(),
							type: z
								.union([
									z.literal('NUMBER'),
									z.literal('AMOUNT'),
									z.literal('TEXT'),
									z.literal('UNSUPPORTED'),
									z.literal('HEADING'),
									z.literal('FILE'),
									z.literal('SIGNATURE'),
									z.literal('MULTIPLE_CHOICE'),
									z.literal('INSPECTION_CHECK'),
									z.literal('YES_NO_NA'),
									z.literal('CHECKBOX'),
									z.literal('CHECKLIST'),
									z.literal('METER'),
									z.literal('DATE'),
									z.literal('CYCLE_COUNT'),
								])
								.describe('Type of procedure field'),
							label: z.string().describe('Label of a procedure field'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure field')
								.optional(),
							score: z
								.number()
								.describe('Score of a procedure field')
								.optional(),
							value: z
								.object({
									text: z.string().nullable().optional(),
									attachment: z
										.object({
											id: z.number().describe('Global ID of the attachment'),
											mimeType: z.string().describe('MIME type of the file'),
											fileName: z.string().describe("Attachment's file name"),
											url: z
												.string()
												.describe('Url of the file. Valid for 60 minutes.'),
											createdAt: z
												.string()
												.datetime({ offset: true })
												.describe(
													'Date & time at which the attachment was uploaded',
												),
											width: z
												.number()
												.nullable()
												.describe('Width if the file is an image')
												.optional(),
											height: z
												.number()
												.nullable()
												.describe('Height if the file is an image')
												.optional(),
										})
										.optional(),
									attachments: z
										.array(
											z.object({
												id: z.number().describe('Global ID of the attachment'),
												mimeType: z.string().describe('MIME type of the file'),
												fileName: z.string().describe("Attachment's file name"),
												url: z
													.string()
													.describe('Url of the file. Valid for 60 minutes.'),
												createdAt: z
													.string()
													.datetime({ offset: true })
													.describe(
														'Date & time at which the attachment was uploaded',
													),
												width: z
													.number()
													.nullable()
													.describe('Width if the file is an image')
													.optional(),
												height: z
													.number()
													.nullable()
													.describe('Height if the file is an image')
													.optional(),
											}),
										)
										.optional(),
									notes: z
										.object({ text: z.string().optional() })
										.nullable()
										.describe('Note added to a procedure field')
										.optional(),
									hasAttachments: z.boolean().nullable().optional(),
								})
								.describe('Current value of a procedure field'),
							meter: z
								.object({
									id: z.number().describe('Global ID of the meter.').optional(),
									name: z.string().describe('Name of the meters').optional(),
								})
								.nullable()
								.describe(
									'Meter of a procedure field. Will be filled if the type of the field is meter',
								)
								.optional(),
							assignees: z
								.object({
									userIds: z.array(z.number()).optional(),
									teamIds: z.array(z.number()).optional(),
								})
								.nullable()
								.optional(),
							isDateAndTime: z
								.boolean()
								.nullable()
								.describe('Indicate if a DATE field also contains the time')
								.optional(),
						}),
					),
				})
				.nullable()
				.describe('Procedure attached to the work order')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work order, unique per organization.')
				.optional(),
			progress: z
				.object({
					openCount: z.number().optional(),
					inProgressCount: z.number().optional(),
					onHoldCount: z.number().optional(),
					doneCount: z.number().optional(),
				})
				.nullable()
				.describe('Progress information on the work order')
				.optional(),
			workOrderSummary: z
				.object({
					content: z
						.string()
						.describe('The original completion note content')
						.optional(),
					summary: z
						.string()
						.nullable()
						.describe('AI-generated summary of the content')
						.optional(),
					authorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who authored the completion note')
						.optional(),
				})
				.nullable()
				.describe('Work Order Summary. Null when no summary is available.')
				.optional(),
			assignees: z
				.array(
					z.object({
						type: z.union([z.literal('USER'), z.literal('TEAM')]),
						id: z.union([z.number().int(), z.string()]),
					}),
				)
				.describe(
					'Either the teamId, the userId or the user email address (expand with query parameter)',
				)
				.optional(),
			asset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
					assetExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Asset-level custom field values. Present (possibly an empty object) when `asset_extra_fields` is requested and the parent Asset is present. Requesting this implicitly enables `asset` if not already requested.',
						)
						.optional(),
				})
				.nullable()
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			location: z
				.object({
					id: z.number().int().describe('Global ID of the location'),
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the location was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the location was last updated. This doesn't include comments",
						)
						.optional(),
					locationExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Location-level custom field values. Present (possibly an empty object) when `location_extra_fields` is requested and the parent Location is present. Requesting this implicitly enables `location` if not already requested.',
						)
						.optional(),
				})
				.nullable()
				.describe(
					'Location linked to the element (expand with query parameter)',
				)
				.optional(),
			parts: z
				.array(
					z.object({
						id: z.number().int().describe('Global ID of the part'),
						name: z.string(),
						description: z.string().nullable(),
						area: z.string().nullable(),
						unitCost: z
							.number()
							.int()
							.nullable()
							.describe('Cost in cents. For example, for $1.20, put 120.'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock'),
						minimumQuantity: z
							.number()
							.int()
							.describe('Minimum quantity before you should restock'),
						barcode: z.string().nullable().describe('String encoded barcode'),
						quantityUsed: z
							.number()
							.int()
							.describe('Quantity used in the work order.'),
						copyOnRecurring: z
							.union([
								z.literal('NoCopy'),
								z.literal('Copy'),
								z.literal('Default'),
							])
							.describe(
								'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
							),
						locationId: z
							.number()
							.nullable()
							.describe('Global ID of the location of the part')
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Work Order-scoped custom fields for this Part on this specific Work Order. These are distinct from Part-level custom fields (see `partExtraFields`).',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Part-level custom fields defined on the Part itself (not specific to this Work Order). Present (possibly an empty object) when `part_extra_fields` is requested and Parts are present. Requesting this implicitly enables `parts` if not already requested.',
							)
							.optional(),
					}),
				)
				.describe(
					'Parts attached to the Work Order (expand with query parameter)',
				)
				.optional(),
			times: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Time entries on the Work Order. Grouped by users (expand with query parameter)',
				)
				.optional(),
			timeItems: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Time entries on the Work Order. (expand with query parameter)',
				)
				.optional(),
			expenditures: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Other cost entries on the Work Order. Grouped by users (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'workOrders.upsertByExternalId': z
		.object({
			workOrder: z
				.object({
					id: z.number().int().describe('Global ID of the work order'),
					sequentialId: z
						.number()
						.int()
						.describe('Organization specific ID of the work order'),
					assetId: z.number().int().nullable().optional(),
					attachments: z
						.array(
							z.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							}),
						)
						.describe('List of attachments linked to the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					completedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order was last marked as DONE',
						)
						.optional(),
					completerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who completed the work order')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the work order was created'),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order'),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order was deleted')
						.optional(),
					description: z.string().nullable().optional(),
					dueDateIsFullDay: z.boolean().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe('If this is a parent work order')
						.optional(),
					lastMessageSentAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the last comment was added to the work order',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					nextId: z.number().int().nullable().optional(),
					organizationId: z.number(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('The ID of the parent work order')
						.optional(),
					partsAvailability: z
						.union([
							z.literal('PARTS_AVAILABLE'),
							z.literal('PARTS_UNAVAILABLE'),
							z.literal('PARTIAL_PARTS'),
							z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
						])
						.describe(
							'Computed parts availability for this work order based on current inventory levels.',
						)
						.optional(),
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						)
						.optional(),
					previousId: z.number().int().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
						])
						.nullable()
						.optional(),
					requesterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the user who requested the work order through the Work Request feature',
						)
						.optional(),
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
							z.literal('SKIPPED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
					thumbnail: z
						.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						})
						.nullable()
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('CYCLE_COUNT'),
							z.literal('OTHER'),
							z.literal('PREVENTIVE'),
							z.literal('REACTIVE'),
						])
						.nullable()
						.describe(
							'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the work order was last updated. This doesn't include comments",
						),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					assigneeIds: z
						.array(z.number().int())
						.describe('List of user ids assigned to the work order')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team ids assigned to the work order')
						.optional(),
					customerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the customer linked to the work order')
						.optional(),
					procedure: z
						.object({
							id: z.number().describe('ID representing a procedure').optional(),
							templateIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the procedure template of the procedure')
								.optional(),
							title: z.string().describe('Title of the procedure'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure')
								.optional(),
							score: z.number().describe('Score of a procedure').optional(),
							fields: z.array(
								z.object({
									id: z.number().describe('ID of the procedure field'),
									parentId: z
										.number()
										.nullable()
										.describe('ID of the parent of the current procedure field')
										.optional(),
									procedureTemplateId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template this field originated from.',
										)
										.optional(),
									procedureTemplateFieldId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template field this field originated from.',
										)
										.optional(),
									required: z
										.boolean()
										.describe('Indicate if field is required to be filled.'),
									description: z
										.string()
										.nullable()
										.describe('Description of the procedure field')
										.optional(),
									type: z
										.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										])
										.describe('Type of procedure field'),
									label: z.string().describe('Label of a procedure field'),
									maxScore: z
										.number()
										.describe('Maximum score of a procedure field')
										.optional(),
									score: z
										.number()
										.describe('Score of a procedure field')
										.optional(),
									value: z
										.object({
											text: z.string().nullable().optional(),
											attachment: z
												.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												})
												.optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.optional(),
											notes: z
												.object({ text: z.string().optional() })
												.nullable()
												.describe('Note added to a procedure field')
												.optional(),
											hasAttachments: z.boolean().nullable().optional(),
										})
										.describe('Current value of a procedure field'),
									meter: z
										.object({
											id: z
												.number()
												.describe('Global ID of the meter.')
												.optional(),
											name: z
												.string()
												.describe('Name of the meters')
												.optional(),
										})
										.nullable()
										.describe(
											'Meter of a procedure field. Will be filled if the type of the field is meter',
										)
										.optional(),
									assignees: z
										.object({
											userIds: z.array(z.number()).optional(),
											teamIds: z.array(z.number()).optional(),
										})
										.nullable()
										.optional(),
									isDateAndTime: z
										.boolean()
										.nullable()
										.describe('Indicate if a DATE field also contains the time')
										.optional(),
								}),
							),
						})
						.nullable()
						.describe('Procedure attached to the work order')
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					progress: z
						.object({
							openCount: z.number().optional(),
							inProgressCount: z.number().optional(),
							onHoldCount: z.number().optional(),
							doneCount: z.number().optional(),
						})
						.nullable()
						.describe('Progress information on the work order')
						.optional(),
					workOrderSummary: z
						.object({
							content: z
								.string()
								.describe('The original completion note content')
								.optional(),
							summary: z
								.string()
								.nullable()
								.describe('AI-generated summary of the content')
								.optional(),
							authorId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who authored the completion note')
								.optional(),
						})
						.nullable()
						.describe('Work Order Summary. Null when no summary is available.')
						.optional(),
				})
				.optional(),
		})
		.describe('Work order information'),
	'workOrders.deleteByExternalId': z.undefined(),
	'workOrders.get': z.object({
		workOrder: z.object({
			id: z.number().int().describe('Global ID of the work order'),
			sequentialId: z
				.number()
				.int()
				.describe('Organization specific ID of the work order'),
			assetId: z.number().int().nullable().optional(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the work order')
				.optional(),
			categories: z
				.array(z.string())
				.describe('List of categories that identify the work order')
				.optional(),
			completedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order was last marked as DONE')
				.optional(),
			completerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user who completed the work order')
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work order was created'),
			creatorId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the user who created the work order'),
			deletedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order was deleted')
				.optional(),
			description: z.string().nullable().optional(),
			dueDateIsFullDay: z.boolean().nullable().optional(),
			dueDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date & time at which the work order is due')
				.optional(),
			estimatedTime: z
				.number()
				.int()
				.nullable()
				.describe(
					'The estimated time taken in seconds to complete the work order (expand with query parameter)',
				)
				.optional(),
			externalData: z
				.union([z.object({}), z.number(), z.string()])
				.nullable()
				.describe(
					'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
				)
				.optional(),
			isParent: z
				.boolean()
				.nullable()
				.describe('If this is a parent work order')
				.optional(),
			lastMessageSentAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date & time at which the last comment was added to the work order',
				)
				.optional(),
			startDate: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
				)
				.optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('Global ID of the location assigned to the work order')
				.optional(),
			nextId: z.number().int().nullable().optional(),
			organizationId: z.number(),
			parentId: z
				.number()
				.int()
				.nullable()
				.describe('The ID of the parent work order')
				.optional(),
			partsAvailability: z
				.union([
					z.literal('PARTS_AVAILABLE'),
					z.literal('PARTS_UNAVAILABLE'),
					z.literal('PARTIAL_PARTS'),
					z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
				])
				.describe(
					'Computed parts availability for this work order based on current inventory levels.',
				)
				.optional(),
			partStatus: z
				.union([
					z.literal('NO_PARTS'),
					z.literal('ASSIGNED'),
					z.literal('RESERVED'),
					z.literal('KITTED'),
					z.literal('STAGED'),
					z.literal('ISSUED'),
				])
				.describe(
					'Part stage indicates the current readiness state of parts for this work order.',
				)
				.optional(),
			previousId: z.number().int().nullable().optional(),
			priority: z
				.union([
					z.literal('NONE'),
					z.literal('LOW'),
					z.literal('MEDIUM'),
					z.literal('HIGH'),
				])
				.optional(),
			recurrenceInfo: z
				.union([
					z
						.object({
							type: z.literal('DAILY'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('WEEKLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(52)
								.describe('Number of weeks between events')
								.optional(),
							days: z
								.array(
									z.union([
										z.literal('SUNDAY'),
										z.literal('MONDAY'),
										z.literal('TUESDAY'),
										z.literal('WEDNESDAY'),
										z.literal('THURSDAY'),
										z.literal('FRIDAY'),
										z.literal('SATURDAY'),
									]),
								)
								.describe('Days of the week the event will occur'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('MONTHLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(24)
								.describe('Number of months between events')
								.optional(),
							day: z
								.number()
								.int()
								.min(1)
								.max(31)
								.describe('Day of the month the event will occur'),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('YEARLY'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(1000)
								.describe('Number of years between events')
								.optional(),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
					z
						.object({
							type: z.literal('PERIODICALLY'),
							interval: z
								.number()
								.int()
								.min(0)
								.describe('Number of seconds between events')
								.optional(),
							automationMeterTrigger: z
								.object({
									automationTriggerInput: z
										.object({
											conditions: z
												.array(
													z.object({
														operator: z
															.union([
																z.literal('increasedBy'),
																z.literal('decreasedBy'),
															])
															.describe('Operator for the condition'),
														value: z
															.number()
															.describe('Value for the condition'),
													}),
												)
												.describe('Conditions to trigger automation'),
											meterId: z
												.number()
												.int()
												.describe('ID of the meter to trigger the automation'),
										})
										.optional(),
									lastTriggerValue: z
										.number()
										.describe('Last trigger value for the meter')
										.optional(),
									newDueDateOffsetSeconds: z
										.number()
										.int()
										.describe(
											'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
										)
										.optional(),
								})
								.nullable()
								.describe('Automation meter trigger configuration')
								.optional(),
						})
						.nullable(),
				])
				.nullable()
				.optional(),
			requesterId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the user who requested the work order through the Work Request feature',
				)
				.optional(),
			status: z
				.union([
					z.literal('OPEN'),
					z.literal('IN_PROGRESS'),
					z.literal('ON_HOLD'),
					z.literal('DONE'),
					z.literal('CANCELED'),
					z.literal('SKIPPED'),
				])
				.describe(
					'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
				),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			title: z.string(),
			type: z
				.union([
					z.literal('CYCLE_COUNT'),
					z.literal('OTHER'),
					z.literal('PREVENTIVE'),
					z.literal('REACTIVE'),
				])
				.nullable()
				.describe(
					'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
				)
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe(
					"Date & time at which the work order was last updated. This doesn't include comments",
				),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Budget") (expand with query parameter)',
				)
				.optional(),
			vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
			assigneeIds: z
				.array(z.number().int())
				.describe('List of user ids assigned to the work order')
				.optional(),
			teamIds: z
				.array(z.number().int())
				.describe('List of team ids assigned to the work order')
				.optional(),
			customerId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the customer linked to the work order')
				.optional(),
			procedure: z
				.object({
					id: z.number().describe('ID representing a procedure').optional(),
					templateIds: z
						.array(z.number())
						.nullable()
						.describe('IDs of the procedure template of the procedure')
						.optional(),
					title: z.string().describe('Title of the procedure'),
					maxScore: z
						.number()
						.describe('Maximum score of a procedure')
						.optional(),
					score: z.number().describe('Score of a procedure').optional(),
					fields: z.array(
						z.object({
							id: z.number().describe('ID of the procedure field'),
							parentId: z
								.number()
								.nullable()
								.describe('ID of the parent of the current procedure field')
								.optional(),
							procedureTemplateId: z
								.number()
								.nullable()
								.describe(
									'ID of the procedure template this field originated from.',
								)
								.optional(),
							procedureTemplateFieldId: z
								.number()
								.nullable()
								.describe(
									'ID of the procedure template field this field originated from.',
								)
								.optional(),
							required: z
								.boolean()
								.describe('Indicate if field is required to be filled.'),
							description: z
								.string()
								.nullable()
								.describe('Description of the procedure field')
								.optional(),
							type: z
								.union([
									z.literal('NUMBER'),
									z.literal('AMOUNT'),
									z.literal('TEXT'),
									z.literal('UNSUPPORTED'),
									z.literal('HEADING'),
									z.literal('FILE'),
									z.literal('SIGNATURE'),
									z.literal('MULTIPLE_CHOICE'),
									z.literal('INSPECTION_CHECK'),
									z.literal('YES_NO_NA'),
									z.literal('CHECKBOX'),
									z.literal('CHECKLIST'),
									z.literal('METER'),
									z.literal('DATE'),
									z.literal('CYCLE_COUNT'),
								])
								.describe('Type of procedure field'),
							label: z.string().describe('Label of a procedure field'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure field')
								.optional(),
							score: z
								.number()
								.describe('Score of a procedure field')
								.optional(),
							value: z
								.object({
									text: z.string().nullable().optional(),
									attachment: z
										.object({
											id: z.number().describe('Global ID of the attachment'),
											mimeType: z.string().describe('MIME type of the file'),
											fileName: z.string().describe("Attachment's file name"),
											url: z
												.string()
												.describe('Url of the file. Valid for 60 minutes.'),
											createdAt: z
												.string()
												.datetime({ offset: true })
												.describe(
													'Date & time at which the attachment was uploaded',
												),
											width: z
												.number()
												.nullable()
												.describe('Width if the file is an image')
												.optional(),
											height: z
												.number()
												.nullable()
												.describe('Height if the file is an image')
												.optional(),
										})
										.optional(),
									attachments: z
										.array(
											z.object({
												id: z.number().describe('Global ID of the attachment'),
												mimeType: z.string().describe('MIME type of the file'),
												fileName: z.string().describe("Attachment's file name"),
												url: z
													.string()
													.describe('Url of the file. Valid for 60 minutes.'),
												createdAt: z
													.string()
													.datetime({ offset: true })
													.describe(
														'Date & time at which the attachment was uploaded',
													),
												width: z
													.number()
													.nullable()
													.describe('Width if the file is an image')
													.optional(),
												height: z
													.number()
													.nullable()
													.describe('Height if the file is an image')
													.optional(),
											}),
										)
										.optional(),
									notes: z
										.object({ text: z.string().optional() })
										.nullable()
										.describe('Note added to a procedure field')
										.optional(),
									hasAttachments: z.boolean().nullable().optional(),
								})
								.describe('Current value of a procedure field'),
							meter: z
								.object({
									id: z.number().describe('Global ID of the meter.').optional(),
									name: z.string().describe('Name of the meters').optional(),
								})
								.nullable()
								.describe(
									'Meter of a procedure field. Will be filled if the type of the field is meter',
								)
								.optional(),
							assignees: z
								.object({
									userIds: z.array(z.number()).optional(),
									teamIds: z.array(z.number()).optional(),
								})
								.nullable()
								.optional(),
							isDateAndTime: z
								.boolean()
								.nullable()
								.describe('Indicate if a DATE field also contains the time')
								.optional(),
						}),
					),
				})
				.nullable()
				.describe('Procedure attached to the work order')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work order, unique per organization.')
				.optional(),
			progress: z
				.object({
					openCount: z.number().optional(),
					inProgressCount: z.number().optional(),
					onHoldCount: z.number().optional(),
					doneCount: z.number().optional(),
				})
				.nullable()
				.describe('Progress information on the work order')
				.optional(),
			workOrderSummary: z
				.object({
					content: z
						.string()
						.describe('The original completion note content')
						.optional(),
					summary: z
						.string()
						.nullable()
						.describe('AI-generated summary of the content')
						.optional(),
					authorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who authored the completion note')
						.optional(),
				})
				.nullable()
				.describe('Work Order Summary. Null when no summary is available.')
				.optional(),
			assignees: z
				.array(
					z.object({
						type: z.union([z.literal('USER'), z.literal('TEAM')]),
						id: z.union([z.number().int(), z.string()]),
					}),
				)
				.describe(
					'Either the teamId, the userId or the user email address (expand with query parameter)',
				)
				.optional(),
			asset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
					assetExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Asset-level custom field values. Present (possibly an empty object) when `asset_extra_fields` is requested and the parent Asset is present. Requesting this implicitly enables `asset` if not already requested.',
						)
						.optional(),
				})
				.nullable()
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			location: z
				.object({
					id: z.number().int().describe('Global ID of the location'),
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the location was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the location was last updated. This doesn't include comments",
						)
						.optional(),
					locationExtraFields: z
						.record(z.string(), z.string())
						.describe(
							'Location-level custom field values. Present (possibly an empty object) when `location_extra_fields` is requested and the parent Location is present. Requesting this implicitly enables `location` if not already requested.',
						)
						.optional(),
				})
				.nullable()
				.describe(
					'Location linked to the element (expand with query parameter)',
				)
				.optional(),
			parts: z
				.array(
					z.object({
						id: z.number().int().describe('Global ID of the part'),
						name: z.string(),
						description: z.string().nullable(),
						area: z.string().nullable(),
						unitCost: z
							.number()
							.int()
							.nullable()
							.describe('Cost in cents. For example, for $1.20, put 120.'),
						availableQuantity: z
							.number()
							.int()
							.describe('Quantity currently in stock'),
						minimumQuantity: z
							.number()
							.int()
							.describe('Minimum quantity before you should restock'),
						barcode: z.string().nullable().describe('String encoded barcode'),
						quantityUsed: z
							.number()
							.int()
							.describe('Quantity used in the work order.'),
						copyOnRecurring: z
							.union([
								z.literal('NoCopy'),
								z.literal('Copy'),
								z.literal('Default'),
							])
							.describe(
								'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
							),
						locationId: z
							.number()
							.nullable()
							.describe('Global ID of the location of the part')
							.optional(),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Work Order-scoped custom fields for this Part on this specific Work Order. These are distinct from Part-level custom fields (see `partExtraFields`).',
							)
							.optional(),
						partExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Part-level custom fields defined on the Part itself (not specific to this Work Order). Present (possibly an empty object) when `part_extra_fields` is requested and Parts are present. Requesting this implicitly enables `parts` if not already requested.',
							)
							.optional(),
					}),
				)
				.describe(
					'Parts attached to the Work Order (expand with query parameter)',
				)
				.optional(),
			times: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Time entries on the Work Order. Grouped by users (expand with query parameter)',
				)
				.optional(),
			timeItems: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Time entries on the Work Order. (expand with query parameter)',
				)
				.optional(),
			expenditures: z
				.array(
					z.object({
						type: z
							.union([
								z.literal('EXPENSE'),
								z.literal('PART'),
								z.literal('TIME'),
							])
							.describe('Type of the entry')
							.optional(),
						costPerUnit: z
							.number()
							.nullable()
							.describe('Cost per part in cents or cents per hour')
							.optional(),
						description: z
							.string()
							.nullable()
							.describe('Description of the expense or part description')
							.optional(),
						quantity: z
							.number()
							.describe('Number of parts or number of hours')
							.optional(),
						rowTotal: z.number().describe('Total cost in cents').optional(),
						durationTotal: z
							.number()
							.describe('Total duration in seconds')
							.optional(),
						userId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who logged the time entry')
							.optional(),
						partId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the part used in this cost entry')
							.optional(),
					}),
				)
				.describe(
					'Other cost entries on the Work Order. Grouped by users (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'workOrders.update': z
		.object({
			workOrder: z
				.object({
					id: z.number().int().describe('Global ID of the work order'),
					sequentialId: z
						.number()
						.int()
						.describe('Organization specific ID of the work order'),
					assetId: z.number().int().nullable().optional(),
					attachments: z
						.array(
							z.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							}),
						)
						.describe('List of attachments linked to the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					completedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order was last marked as DONE',
						)
						.optional(),
					completerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who completed the work order')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the work order was created'),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order'),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order was deleted')
						.optional(),
					description: z.string().nullable().optional(),
					dueDateIsFullDay: z.boolean().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe('If this is a parent work order')
						.optional(),
					lastMessageSentAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the last comment was added to the work order',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					nextId: z.number().int().nullable().optional(),
					organizationId: z.number(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('The ID of the parent work order')
						.optional(),
					partsAvailability: z
						.union([
							z.literal('PARTS_AVAILABLE'),
							z.literal('PARTS_UNAVAILABLE'),
							z.literal('PARTIAL_PARTS'),
							z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
						])
						.describe(
							'Computed parts availability for this work order based on current inventory levels.',
						)
						.optional(),
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						)
						.optional(),
					previousId: z.number().int().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
						])
						.nullable()
						.optional(),
					requesterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the user who requested the work order through the Work Request feature',
						)
						.optional(),
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
							z.literal('SKIPPED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
					thumbnail: z
						.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						})
						.nullable()
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('CYCLE_COUNT'),
							z.literal('OTHER'),
							z.literal('PREVENTIVE'),
							z.literal('REACTIVE'),
						])
						.nullable()
						.describe(
							'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the work order was last updated. This doesn't include comments",
						),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					assigneeIds: z
						.array(z.number().int())
						.describe('List of user ids assigned to the work order')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team ids assigned to the work order')
						.optional(),
					customerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the customer linked to the work order')
						.optional(),
					procedure: z
						.object({
							id: z.number().describe('ID representing a procedure').optional(),
							templateIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the procedure template of the procedure')
								.optional(),
							title: z.string().describe('Title of the procedure'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure')
								.optional(),
							score: z.number().describe('Score of a procedure').optional(),
							fields: z.array(
								z.object({
									id: z.number().describe('ID of the procedure field'),
									parentId: z
										.number()
										.nullable()
										.describe('ID of the parent of the current procedure field')
										.optional(),
									procedureTemplateId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template this field originated from.',
										)
										.optional(),
									procedureTemplateFieldId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template field this field originated from.',
										)
										.optional(),
									required: z
										.boolean()
										.describe('Indicate if field is required to be filled.'),
									description: z
										.string()
										.nullable()
										.describe('Description of the procedure field')
										.optional(),
									type: z
										.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										])
										.describe('Type of procedure field'),
									label: z.string().describe('Label of a procedure field'),
									maxScore: z
										.number()
										.describe('Maximum score of a procedure field')
										.optional(),
									score: z
										.number()
										.describe('Score of a procedure field')
										.optional(),
									value: z
										.object({
											text: z.string().nullable().optional(),
											attachment: z
												.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												})
												.optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.optional(),
											notes: z
												.object({ text: z.string().optional() })
												.nullable()
												.describe('Note added to a procedure field')
												.optional(),
											hasAttachments: z.boolean().nullable().optional(),
										})
										.describe('Current value of a procedure field'),
									meter: z
										.object({
											id: z
												.number()
												.describe('Global ID of the meter.')
												.optional(),
											name: z
												.string()
												.describe('Name of the meters')
												.optional(),
										})
										.nullable()
										.describe(
											'Meter of a procedure field. Will be filled if the type of the field is meter',
										)
										.optional(),
									assignees: z
										.object({
											userIds: z.array(z.number()).optional(),
											teamIds: z.array(z.number()).optional(),
										})
										.nullable()
										.optional(),
									isDateAndTime: z
										.boolean()
										.nullable()
										.describe('Indicate if a DATE field also contains the time')
										.optional(),
								}),
							),
						})
						.nullable()
						.describe('Procedure attached to the work order')
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					progress: z
						.object({
							openCount: z.number().optional(),
							inProgressCount: z.number().optional(),
							onHoldCount: z.number().optional(),
							doneCount: z.number().optional(),
						})
						.nullable()
						.describe('Progress information on the work order')
						.optional(),
					workOrderSummary: z
						.object({
							content: z
								.string()
								.describe('The original completion note content')
								.optional(),
							summary: z
								.string()
								.nullable()
								.describe('AI-generated summary of the content')
								.optional(),
							authorId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who authored the completion note')
								.optional(),
						})
						.nullable()
						.describe('Work Order Summary. Null when no summary is available.')
						.optional(),
				})
				.optional(),
		})
		.describe('Work order information'),
	'workOrders.delete': z.undefined(),
	'workOrders.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'workOrders.removeAttachment': z.undefined(),
	'workOrders.createCommentOnWorkOrder': z.object({
		id: z.number().describe('Global ID of the comment'),
	}),
	'workOrders.listComments': z.object({
		comments: z.array(
			z.object({
				id: z.number().describe('Global ID of the comment'),
				authorId: z.number().describe('ID of the user who created the comment'),
				content: z.string().describe('Content of the comment to post'),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the comment was created'),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Comments.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Comments.',
			),
	}),
	'workOrders.createCostOnWorkOrder': z.object({
		type: z
			.union([z.literal('EXPENSE'), z.literal('PART'), z.literal('TIME')])
			.describe('Type of the entry')
			.optional(),
		costPerUnit: z
			.number()
			.nullable()
			.describe('Cost per part in cents or cents per hour')
			.optional(),
		description: z
			.string()
			.nullable()
			.describe('Description of the expense or part description')
			.optional(),
		quantity: z
			.number()
			.describe('Number of parts or number of hours')
			.optional(),
		rowTotal: z.number().describe('Total cost in cents').optional(),
		durationTotal: z.number().describe('Total duration in seconds').optional(),
		userId: z
			.number()
			.int()
			.nullable()
			.describe('ID of the user who logged the time entry')
			.optional(),
		partId: z
			.number()
			.int()
			.nullable()
			.describe('ID of the part used in this cost entry')
			.optional(),
		total: z.number().describe('Total cost in cents of the Work order'),
		id: z.number().describe('Created cost Id'),
	}),
	'workOrders.getCostsInformation': z.object({
		costs: z.object({
			total: z.number().describe('Total cost in cents of the Work order'),
			rows: z.array(
				z.object({
					type: z
						.union([z.literal('EXPENSE'), z.literal('PART'), z.literal('TIME')])
						.describe('Type of the entry')
						.optional(),
					costPerUnit: z
						.number()
						.nullable()
						.describe('Cost per part in cents or cents per hour')
						.optional(),
					description: z
						.string()
						.nullable()
						.describe('Description of the expense or part description')
						.optional(),
					quantity: z
						.number()
						.describe('Number of parts or number of hours')
						.optional(),
					rowTotal: z.number().describe('Total cost in cents').optional(),
					durationTotal: z
						.number()
						.describe('Total duration in seconds')
						.optional(),
					userId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who logged the time entry')
						.optional(),
					partId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the part used in this cost entry')
						.optional(),
				}),
			),
		}),
	}),
	'workOrders.sendAsEmail': z.object({
		id: z.number().int().describe('Global ID of the work order').optional(),
	}),
	'workOrders.updatePartStatus': z
		.object({
			workOrder: z.object({
				id: z.number().int().describe('Global ID of the work order'),
				sequentialId: z
					.number()
					.int()
					.describe('Organization specific ID of the work order'),
				assetId: z.number().int().nullable().optional(),
				attachments: z
					.array(
						z.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						}),
					)
					.describe('List of attachments linked to the work order')
					.optional(),
				categories: z
					.array(z.string())
					.describe('List of categories that identify the work order')
					.optional(),
				completedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order was last marked as DONE',
					)
					.optional(),
				completerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who completed the work order')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the work order was created'),
				creatorId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who created the work order'),
				deletedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order was deleted')
					.optional(),
				description: z.string().nullable().optional(),
				dueDateIsFullDay: z.boolean().nullable().optional(),
				dueDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order is due')
					.optional(),
				estimatedTime: z
					.number()
					.int()
					.nullable()
					.describe(
						'The estimated time taken in seconds to complete the work order',
					)
					.optional(),
				externalData: z
					.union([z.object({}), z.number(), z.string()])
					.nullable()
					.describe(
						'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
					)
					.optional(),
				isParent: z
					.boolean()
					.nullable()
					.describe('If this is a parent work order')
					.optional(),
				lastMessageSentAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the last comment was added to the work order',
					)
					.optional(),
				startDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
					)
					.optional(),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe('Global ID of the location assigned to the work order')
					.optional(),
				nextId: z.number().int().nullable().optional(),
				organizationId: z.number(),
				parentId: z
					.number()
					.int()
					.nullable()
					.describe('The ID of the parent work order')
					.optional(),
				partsAvailability: z
					.union([
						z.literal('PARTS_AVAILABLE'),
						z.literal('PARTS_UNAVAILABLE'),
						z.literal('PARTIAL_PARTS'),
						z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
					])
					.describe(
						'Computed parts availability for this work order based on current inventory levels.',
					)
					.optional(),
				partStatus: z
					.union([
						z.literal('NO_PARTS'),
						z.literal('ASSIGNED'),
						z.literal('RESERVED'),
						z.literal('KITTED'),
						z.literal('STAGED'),
						z.literal('ISSUED'),
					])
					.describe(
						'Part stage indicates the current readiness state of parts for this work order.',
					)
					.optional(),
				previousId: z.number().int().nullable().optional(),
				priority: z
					.union([
						z.literal('NONE'),
						z.literal('LOW'),
						z.literal('MEDIUM'),
						z.literal('HIGH'),
					])
					.optional(),
				recurrenceInfo: z
					.union([
						z
							.object({
								type: z.literal('DAILY'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('WEEKLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(52)
									.describe('Number of weeks between events')
									.optional(),
								days: z
									.array(
										z.union([
											z.literal('SUNDAY'),
											z.literal('MONDAY'),
											z.literal('TUESDAY'),
											z.literal('WEDNESDAY'),
											z.literal('THURSDAY'),
											z.literal('FRIDAY'),
											z.literal('SATURDAY'),
										]),
									)
									.describe('Days of the week the event will occur'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('MONTHLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(24)
									.describe('Number of months between events')
									.optional(),
								day: z
									.number()
									.int()
									.min(1)
									.max(31)
									.describe('Day of the month the event will occur'),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('YEARLY'),
								interval: z
									.number()
									.int()
									.min(1)
									.max(1000)
									.describe('Number of years between events')
									.optional(),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
						z
							.object({
								type: z.literal('PERIODICALLY'),
								interval: z
									.number()
									.int()
									.min(0)
									.describe('Number of seconds between events')
									.optional(),
								automationMeterTrigger: z
									.object({
										automationTriggerInput: z
											.object({
												conditions: z
													.array(
														z.object({
															operator: z
																.union([
																	z.literal('increasedBy'),
																	z.literal('decreasedBy'),
																])
																.describe('Operator for the condition'),
															value: z
																.number()
																.describe('Value for the condition'),
														}),
													)
													.describe('Conditions to trigger automation'),
												meterId: z
													.number()
													.int()
													.describe(
														'ID of the meter to trigger the automation',
													),
											})
											.optional(),
										lastTriggerValue: z
											.number()
											.describe('Last trigger value for the meter')
											.optional(),
										newDueDateOffsetSeconds: z
											.number()
											.int()
											.describe(
												'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
											)
											.optional(),
									})
									.nullable()
									.describe('Automation meter trigger configuration')
									.optional(),
							})
							.nullable(),
					])
					.nullable()
					.optional(),
				requesterId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the user who requested the work order through the Work Request feature',
					)
					.optional(),
				status: z
					.union([
						z.literal('OPEN'),
						z.literal('IN_PROGRESS'),
						z.literal('ON_HOLD'),
						z.literal('DONE'),
						z.literal('CANCELED'),
						z.literal('SKIPPED'),
					])
					.describe(
						'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
					),
				thumbnail: z
					.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					})
					.nullable()
					.optional(),
				title: z.string(),
				type: z
					.union([
						z.literal('CYCLE_COUNT'),
						z.literal('OTHER'),
						z.literal('PREVENTIVE'),
						z.literal('REACTIVE'),
					])
					.nullable()
					.describe(
						'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
					)
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the work order was last updated. This doesn't include comments",
					),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
					)
					.optional(),
				vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
				assigneeIds: z
					.array(z.number().int())
					.describe('List of user ids assigned to the work order')
					.optional(),
				teamIds: z
					.array(z.number().int())
					.describe('List of team ids assigned to the work order')
					.optional(),
				customerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the customer linked to the work order')
					.optional(),
				procedure: z
					.object({
						id: z.number().describe('ID representing a procedure').optional(),
						templateIds: z
							.array(z.number())
							.nullable()
							.describe('IDs of the procedure template of the procedure')
							.optional(),
						title: z.string().describe('Title of the procedure'),
						maxScore: z
							.number()
							.describe('Maximum score of a procedure')
							.optional(),
						score: z.number().describe('Score of a procedure').optional(),
						fields: z.array(
							z.object({
								id: z.number().describe('ID of the procedure field'),
								parentId: z
									.number()
									.nullable()
									.describe('ID of the parent of the current procedure field')
									.optional(),
								procedureTemplateId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template this field originated from.',
									)
									.optional(),
								procedureTemplateFieldId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template field this field originated from.',
									)
									.optional(),
								required: z
									.boolean()
									.describe('Indicate if field is required to be filled.'),
								description: z
									.string()
									.nullable()
									.describe('Description of the procedure field')
									.optional(),
								type: z
									.union([
										z.literal('NUMBER'),
										z.literal('AMOUNT'),
										z.literal('TEXT'),
										z.literal('UNSUPPORTED'),
										z.literal('HEADING'),
										z.literal('FILE'),
										z.literal('SIGNATURE'),
										z.literal('MULTIPLE_CHOICE'),
										z.literal('INSPECTION_CHECK'),
										z.literal('YES_NO_NA'),
										z.literal('CHECKBOX'),
										z.literal('CHECKLIST'),
										z.literal('METER'),
										z.literal('DATE'),
										z.literal('CYCLE_COUNT'),
									])
									.describe('Type of procedure field'),
								label: z.string().describe('Label of a procedure field'),
								maxScore: z
									.number()
									.describe('Maximum score of a procedure field')
									.optional(),
								score: z
									.number()
									.describe('Score of a procedure field')
									.optional(),
								value: z
									.object({
										text: z.string().nullable().optional(),
										attachment: z
											.object({
												id: z.number().describe('Global ID of the attachment'),
												mimeType: z.string().describe('MIME type of the file'),
												fileName: z.string().describe("Attachment's file name"),
												url: z
													.string()
													.describe('Url of the file. Valid for 60 minutes.'),
												createdAt: z
													.string()
													.datetime({ offset: true })
													.describe(
														'Date & time at which the attachment was uploaded',
													),
												width: z
													.number()
													.nullable()
													.describe('Width if the file is an image')
													.optional(),
												height: z
													.number()
													.nullable()
													.describe('Height if the file is an image')
													.optional(),
											})
											.optional(),
										attachments: z
											.array(
												z.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												}),
											)
											.optional(),
										notes: z
											.object({ text: z.string().optional() })
											.nullable()
											.describe('Note added to a procedure field')
											.optional(),
										hasAttachments: z.boolean().nullable().optional(),
									})
									.describe('Current value of a procedure field'),
								meter: z
									.object({
										id: z
											.number()
											.describe('Global ID of the meter.')
											.optional(),
										name: z.string().describe('Name of the meters').optional(),
									})
									.nullable()
									.describe(
										'Meter of a procedure field. Will be filled if the type of the field is meter',
									)
									.optional(),
								assignees: z
									.object({
										userIds: z.array(z.number()).optional(),
										teamIds: z.array(z.number()).optional(),
									})
									.nullable()
									.optional(),
								isDateAndTime: z
									.boolean()
									.nullable()
									.describe('Indicate if a DATE field also contains the time')
									.optional(),
							}),
						),
					})
					.nullable()
					.describe('Procedure attached to the work order')
					.optional(),
				externalId: z
					.string()
					.max(255)
					.nullable()
					.describe('External ID for this work order, unique per organization.')
					.optional(),
				progress: z
					.object({
						openCount: z.number().optional(),
						inProgressCount: z.number().optional(),
						onHoldCount: z.number().optional(),
						doneCount: z.number().optional(),
					})
					.nullable()
					.describe('Progress information on the work order')
					.optional(),
				workOrderSummary: z
					.object({
						content: z
							.string()
							.describe('The original completion note content')
							.optional(),
						summary: z
							.string()
							.nullable()
							.describe('AI-generated summary of the content')
							.optional(),
						authorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who authored the completion note')
							.optional(),
					})
					.nullable()
					.describe('Work Order Summary. Null when no summary is available.')
					.optional(),
			}),
		})
		.describe('Work order information'),
	'workOrders.detachProcedureFromWorkOrder': z.undefined(),
	'workOrders.deleteProcedureFieldAttachment': z.undefined(),
	'workOrders.updateProcedureFieldAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'workOrders.updateStatus': z
		.object({
			workOrder: z
				.object({
					id: z.number().int().describe('Global ID of the work order'),
					sequentialId: z
						.number()
						.int()
						.describe('Organization specific ID of the work order'),
					assetId: z.number().int().nullable().optional(),
					attachments: z
						.array(
							z.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							}),
						)
						.describe('List of attachments linked to the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					completedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order was last marked as DONE',
						)
						.optional(),
					completerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who completed the work order')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the work order was created'),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order'),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order was deleted')
						.optional(),
					description: z.string().nullable().optional(),
					dueDateIsFullDay: z.boolean().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe('If this is a parent work order')
						.optional(),
					lastMessageSentAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the last comment was added to the work order',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					nextId: z.number().int().nullable().optional(),
					organizationId: z.number(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('The ID of the parent work order')
						.optional(),
					partsAvailability: z
						.union([
							z.literal('PARTS_AVAILABLE'),
							z.literal('PARTS_UNAVAILABLE'),
							z.literal('PARTIAL_PARTS'),
							z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
						])
						.describe(
							'Computed parts availability for this work order based on current inventory levels.',
						)
						.optional(),
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						)
						.optional(),
					previousId: z.number().int().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
						])
						.nullable()
						.optional(),
					requesterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the user who requested the work order through the Work Request feature',
						)
						.optional(),
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
							z.literal('SKIPPED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
					thumbnail: z
						.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						})
						.nullable()
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('CYCLE_COUNT'),
							z.literal('OTHER'),
							z.literal('PREVENTIVE'),
							z.literal('REACTIVE'),
						])
						.nullable()
						.describe(
							'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the work order was last updated. This doesn't include comments",
						),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					assigneeIds: z
						.array(z.number().int())
						.describe('List of user ids assigned to the work order')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team ids assigned to the work order')
						.optional(),
					customerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the customer linked to the work order')
						.optional(),
					procedure: z
						.object({
							id: z.number().describe('ID representing a procedure').optional(),
							templateIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the procedure template of the procedure')
								.optional(),
							title: z.string().describe('Title of the procedure'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure')
								.optional(),
							score: z.number().describe('Score of a procedure').optional(),
							fields: z.array(
								z.object({
									id: z.number().describe('ID of the procedure field'),
									parentId: z
										.number()
										.nullable()
										.describe('ID of the parent of the current procedure field')
										.optional(),
									procedureTemplateId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template this field originated from.',
										)
										.optional(),
									procedureTemplateFieldId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template field this field originated from.',
										)
										.optional(),
									required: z
										.boolean()
										.describe('Indicate if field is required to be filled.'),
									description: z
										.string()
										.nullable()
										.describe('Description of the procedure field')
										.optional(),
									type: z
										.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										])
										.describe('Type of procedure field'),
									label: z.string().describe('Label of a procedure field'),
									maxScore: z
										.number()
										.describe('Maximum score of a procedure field')
										.optional(),
									score: z
										.number()
										.describe('Score of a procedure field')
										.optional(),
									value: z
										.object({
											text: z.string().nullable().optional(),
											attachment: z
												.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												})
												.optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.optional(),
											notes: z
												.object({ text: z.string().optional() })
												.nullable()
												.describe('Note added to a procedure field')
												.optional(),
											hasAttachments: z.boolean().nullable().optional(),
										})
										.describe('Current value of a procedure field'),
									meter: z
										.object({
											id: z
												.number()
												.describe('Global ID of the meter.')
												.optional(),
											name: z
												.string()
												.describe('Name of the meters')
												.optional(),
										})
										.nullable()
										.describe(
											'Meter of a procedure field. Will be filled if the type of the field is meter',
										)
										.optional(),
									assignees: z
										.object({
											userIds: z.array(z.number()).optional(),
											teamIds: z.array(z.number()).optional(),
										})
										.nullable()
										.optional(),
									isDateAndTime: z
										.boolean()
										.nullable()
										.describe('Indicate if a DATE field also contains the time')
										.optional(),
								}),
							),
						})
						.nullable()
						.describe('Procedure attached to the work order')
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					progress: z
						.object({
							openCount: z.number().optional(),
							inProgressCount: z.number().optional(),
							onHoldCount: z.number().optional(),
							doneCount: z.number().optional(),
						})
						.nullable()
						.describe('Progress information on the work order')
						.optional(),
					workOrderSummary: z
						.object({
							content: z
								.string()
								.describe('The original completion note content')
								.optional(),
							summary: z
								.string()
								.nullable()
								.describe('AI-generated summary of the content')
								.optional(),
							authorId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who authored the completion note')
								.optional(),
						})
						.nullable()
						.describe('Work Order Summary. Null when no summary is available.')
						.optional(),
				})
				.optional(),
		})
		.describe('Work order information'),
	'workOrders.listSubWorkOrders': z.object({
		subworkorders: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the work order'),
				sequentialId: z
					.number()
					.int()
					.describe('Organization specific ID of the work order'),
				assetId: z.number().int().nullable().optional(),
				completedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order was last marked as DONE',
					)
					.optional(),
				completerId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who completed the work order')
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the work order was created')
					.optional(),
				creatorId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the user who created the work order')
					.optional(),
				deletedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order was deleted')
					.optional(),
				description: z.string().nullable().optional(),
				dueDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date & time at which the work order is due')
					.optional(),
				externalId: z
					.string()
					.max(255)
					.nullable()
					.describe('External ID for this work order, unique per organization.')
					.optional(),
				lastMessageSentAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the last comment was added to the work order',
					)
					.optional(),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe('Global ID of the location assigned to the work order')
					.optional(),
				nextId: z.number().int().nullable().optional(),
				organizationId: z.number().optional(),
				partsAvailability: z
					.union([
						z.literal('PARTS_AVAILABLE'),
						z.literal('PARTS_UNAVAILABLE'),
						z.literal('PARTIAL_PARTS'),
						z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
					])
					.describe(
						'Computed parts availability for this work order based on current inventory levels.',
					)
					.optional(),
				partStatus: z
					.union([
						z.literal('NO_PARTS'),
						z.literal('ASSIGNED'),
						z.literal('RESERVED'),
						z.literal('KITTED'),
						z.literal('STAGED'),
						z.literal('ISSUED'),
					])
					.describe(
						'Part stage indicates the current readiness state of parts for this work order.',
					)
					.optional(),
				previousId: z.number().int().nullable().optional(),
				priority: z
					.union([
						z.literal('NONE'),
						z.literal('LOW'),
						z.literal('MEDIUM'),
						z.literal('HIGH'),
					])
					.optional(),
				requesterId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the user who requested the work order through the Work Request feature',
					)
					.optional(),
				startDate: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
					)
					.optional(),
				status: z
					.union([
						z.literal('OPEN'),
						z.literal('IN_PROGRESS'),
						z.literal('ON_HOLD'),
						z.literal('DONE'),
						z.literal('CANCELED'),
						z.literal('SKIPPED'),
					])
					.describe(
						'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
					),
				title: z.string(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe(
						"Date & time at which the work order was last updated. This doesn't include comments",
					),
				assignees: z
					.array(
						z.object({
							type: z.union([z.literal('USER'), z.literal('TEAM')]),
							id: z.union([z.number().int(), z.string()]),
						}),
					)
					.describe(
						'Either the teamId, the userId or the user email address (expand with query parameter)',
					)
					.optional(),
				asset: z
					.object({
						id: z.number().int().describe('Global ID of the asset'),
						name: z.string(),
						description: z.string().nullable(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent asset'),
						criticalityId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the criticality of the asset'),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the location where the asset is located'),
						serialNumber: z
							.string()
							.nullable()
							.describe('Serial number of the asset'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset was created'),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the asset was last updated. This doesn't include comments",
							),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the asset creator'),
						assetExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Asset-level custom field values. Present (possibly an empty object) when `asset_extra_fields` is requested and the parent Asset is present. Requesting this implicitly enables `asset` if not already requested.',
							)
							.optional(),
					})
					.nullable()
					.describe('Asset linked to the element (expand with query parameter)')
					.optional(),
				location: z
					.object({
						id: z.number().int().describe('Global ID of the location'),
						name: z.string(),
						description: z.string().nullable().optional(),
						address: z
							.string()
							.nullable()
							.describe('Postal address of the location')
							.optional(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent location')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the location was created')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the location was last updated. This doesn't include comments",
							)
							.optional(),
						locationExtraFields: z
							.record(z.string(), z.string())
							.describe(
								'Location-level custom field values. Present (possibly an empty object) when `location_extra_fields` is requested and the parent Location is present. Requesting this implicitly enables `location` if not already requested.',
							)
							.optional(),
					})
					.nullable()
					.describe(
						'Location linked to the element (expand with query parameter)',
					)
					.optional(),
				parts: z
					.array(
						z.object({
							id: z.number().int().describe('Global ID of the part'),
							name: z.string(),
							description: z.string().nullable(),
							area: z.string().nullable(),
							unitCost: z
								.number()
								.int()
								.nullable()
								.describe('Cost in cents. For example, for $1.20, put 120.'),
							availableQuantity: z
								.number()
								.int()
								.describe('Quantity currently in stock'),
							minimumQuantity: z
								.number()
								.int()
								.describe('Minimum quantity before you should restock'),
							barcode: z.string().nullable().describe('String encoded barcode'),
							quantityUsed: z
								.number()
								.int()
								.describe('Quantity used in the work order.'),
							copyOnRecurring: z
								.union([
									z.literal('NoCopy'),
									z.literal('Copy'),
									z.literal('Default'),
								])
								.describe(
									'Indicates if the parts will be copied to the next work order in the chain (if applicable).',
								),
							locationId: z
								.number()
								.nullable()
								.describe('Global ID of the location of the part')
								.optional(),
							extraFields: z
								.record(z.string(), z.string())
								.describe(
									'Work Order-scoped custom fields for this Part on this specific Work Order. These are distinct from Part-level custom fields (see `partExtraFields`).',
								)
								.optional(),
							partExtraFields: z
								.record(z.string(), z.string())
								.describe(
									'Part-level custom fields defined on the Part itself (not specific to this Work Order). Present (possibly an empty object) when `part_extra_fields` is requested and Parts are present. Requesting this implicitly enables `parts` if not already requested.',
								)
								.optional(),
						}),
					)
					.describe(
						'Parts attached to the Work Order (expand with query parameter)',
					)
					.optional(),
				times: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.describe(
						'Time entries on the Work Order. Grouped by users (expand with query parameter)',
					)
					.optional(),
				timeItems: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.describe(
						'Time entries on the Work Order. (expand with query parameter)',
					)
					.optional(),
				expenditures: z
					.array(
						z.object({
							type: z
								.union([
									z.literal('EXPENSE'),
									z.literal('PART'),
									z.literal('TIME'),
								])
								.describe('Type of the entry')
								.optional(),
							costPerUnit: z
								.number()
								.nullable()
								.describe('Cost per part in cents or cents per hour')
								.optional(),
							description: z
								.string()
								.nullable()
								.describe('Description of the expense or part description')
								.optional(),
							quantity: z
								.number()
								.describe('Number of parts or number of hours')
								.optional(),
							rowTotal: z.number().describe('Total cost in cents').optional(),
							durationTotal: z
								.number()
								.describe('Total duration in seconds')
								.optional(),
							userId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who logged the time entry')
								.optional(),
							partId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the part used in this cost entry')
								.optional(),
						}),
					)
					.describe(
						'Other cost entries on the Work Order. Grouped by users (expand with query parameter)',
					)
					.optional(),
				categories: z
					.array(z.string())
					.describe(
						'List of categories that identify the work order (expand with query parameter)',
					)
					.optional(),
				estimatedTime: z
					.number()
					.int()
					.nullable()
					.describe(
						'The estimated time taken in seconds to complete the work order (expand with query parameter)',
					)
					.optional(),
				extraFields: z
					.record(z.string(), z.string())
					.nullable()
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Budget") (expand with query parameter)',
					)
					.optional(),
				procedure: z
					.object({
						id: z.number().describe('ID representing a procedure').optional(),
						templateIds: z
							.array(z.number())
							.nullable()
							.describe('IDs of the procedure template of the procedure')
							.optional(),
						title: z.string().describe('Title of the procedure'),
						maxScore: z
							.number()
							.describe('Maximum score of a procedure')
							.optional(),
						score: z.number().describe('Score of a procedure').optional(),
						fields: z.array(
							z.object({
								id: z.number().describe('ID of the procedure field'),
								parentId: z
									.number()
									.nullable()
									.describe('ID of the parent of the current procedure field')
									.optional(),
								procedureTemplateId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template this field originated from.',
									)
									.optional(),
								procedureTemplateFieldId: z
									.number()
									.nullable()
									.describe(
										'ID of the procedure template field this field originated from.',
									)
									.optional(),
								required: z
									.boolean()
									.describe('Indicate if field is required to be filled.'),
								description: z
									.string()
									.nullable()
									.describe('Description of the procedure field')
									.optional(),
								type: z
									.union([
										z.literal('NUMBER'),
										z.literal('AMOUNT'),
										z.literal('TEXT'),
										z.literal('UNSUPPORTED'),
										z.literal('HEADING'),
										z.literal('FILE'),
										z.literal('SIGNATURE'),
										z.literal('MULTIPLE_CHOICE'),
										z.literal('INSPECTION_CHECK'),
										z.literal('YES_NO_NA'),
										z.literal('CHECKBOX'),
										z.literal('CHECKLIST'),
										z.literal('METER'),
										z.literal('DATE'),
										z.literal('CYCLE_COUNT'),
									])
									.describe('Type of procedure field'),
								label: z.string().describe('Label of a procedure field'),
								maxScore: z
									.number()
									.describe('Maximum score of a procedure field')
									.optional(),
								score: z
									.number()
									.describe('Score of a procedure field')
									.optional(),
								value: z
									.object({
										text: z.string().nullable().optional(),
										attachment: z
											.object({
												id: z.number().describe('Global ID of the attachment'),
												mimeType: z.string().describe('MIME type of the file'),
												fileName: z.string().describe("Attachment's file name"),
												url: z
													.string()
													.describe('Url of the file. Valid for 60 minutes.'),
												createdAt: z
													.string()
													.datetime({ offset: true })
													.describe(
														'Date & time at which the attachment was uploaded',
													),
												width: z
													.number()
													.nullable()
													.describe('Width if the file is an image')
													.optional(),
												height: z
													.number()
													.nullable()
													.describe('Height if the file is an image')
													.optional(),
											})
											.optional(),
										attachments: z
											.array(
												z.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												}),
											)
											.optional(),
										notes: z
											.object({ text: z.string().optional() })
											.nullable()
											.describe('Note added to a procedure field')
											.optional(),
										hasAttachments: z.boolean().nullable().optional(),
									})
									.describe('Current value of a procedure field'),
								meter: z
									.object({
										id: z
											.number()
											.describe('Global ID of the meter.')
											.optional(),
										name: z.string().describe('Name of the meters').optional(),
									})
									.nullable()
									.describe(
										'Meter of a procedure field. Will be filled if the type of the field is meter',
									)
									.optional(),
								assignees: z
									.object({
										userIds: z.array(z.number()).optional(),
										teamIds: z.array(z.number()).optional(),
									})
									.nullable()
									.optional(),
								isDateAndTime: z
									.boolean()
									.nullable()
									.describe('Indicate if a DATE field also contains the time')
									.optional(),
							}),
						),
					})
					.nullable()
					.describe(
						'Procedure attached to the work order (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Subworkorders.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Subworkorders.',
			),
	}),
	'workOrders.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'workPermits.sign': z.object({
		success: z.boolean(),
		workPermit: z.object({ id: z.number().int(), status: z.string() }),
		workOrder: z.object({
			id: z.number().int(),
			blockedByWorkPermitReason: z.string().nullable(),
		}),
	}),
	'workRequests.create': z.object({
		id: z.number().describe('Global ID of the work request'),
	}),
	'workRequests.list': z.object({
		workRequests: z.array(
			z.object({
				id: z.number().describe('Global ID of the work request'),
				title: z.string(),
				attachments: z
					.array(
						z.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						}),
					)
					.describe('List of attachments linked to the Work Request')
					.optional(),
				thumbnail: z
					.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					})
					.nullable()
					.optional(),
				priority: z.union([
					z.literal('NONE'),
					z.literal('LOW'),
					z.literal('MEDIUM'),
					z.literal('HIGH'),
				]),
				description: z.string().nullable().optional(),
				requestStatus: z.union([
					z.literal('PENDING'),
					z.literal('REJECTED'),
					z.literal('APPROVED'),
					z.literal('DONE'),
				]),
				assetId: z.number().nullable().optional(),
				locationId: z.number().nullable().optional(),
				workOrderId: z
					.number()
					.nullable()
					.describe(
						'Global ID of the work order attached to the work request. A work order is created once a work request is approved.',
					)
					.optional(),
				sendEmailNotification: z.boolean().optional(),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type") (expand with query parameter)',
					)
					.optional(),
				approverTeamId: z
					.number()
					.nullable()
					.describe(
						'ID of the team that is reponsible for approving the request.',
					)
					.optional(),
				creatorContactInfo: z
					.object({
						type: z
							.union([
								z.literal('PHONE'),
								z.literal('EMAIL'),
								z.literal('OTHER'),
							])
							.optional(),
						value: z.string().optional(),
					})
					.nullable()
					.describe(
						"The creator's contact information associated with this work order request",
					)
					.optional(),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the work request was created')
					.optional(),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date & time at which the work request was last updated')
					.optional(),
				externalId: z
					.string()
					.max(255)
					.nullable()
					.describe(
						'External ID for this work request, unique per organization.',
					)
					.optional(),
				asset: z
					.object({
						id: z.number().int().describe('Global ID of the asset'),
						name: z.string(),
						description: z.string().nullable(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent asset'),
						criticalityId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the criticality of the asset'),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the location where the asset is located'),
						serialNumber: z
							.string()
							.nullable()
							.describe('Serial number of the asset'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset was created'),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the asset was last updated. This doesn't include comments",
							),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the asset creator'),
					})
					.describe('Asset linked to the element (expand with query parameter)')
					.optional(),
				location: z
					.object({
						id: z.number().int().describe('Global ID of the location'),
						name: z.string(),
						description: z.string().nullable().optional(),
						address: z
							.string()
							.nullable()
							.describe('Postal address of the location')
							.optional(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent location')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the location was created')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the location was last updated. This doesn't include comments",
							)
							.optional(),
					})
					.describe(
						'Location linked to the element (expand with query parameter)',
					)
					.optional(),
				workOrder: z
					.object({
						id: z.number().int().describe('Global ID of the work order'),
						sequentialId: z
							.number()
							.int()
							.describe('Organization specific ID of the work order'),
						assetId: z.number().int().nullable().optional(),
						attachments: z
							.array(
								z.object({
									id: z.number().describe('Global ID of the attachment'),
									mimeType: z.string().describe('MIME type of the file'),
									fileName: z.string().describe("Attachment's file name"),
									url: z
										.string()
										.describe('Url of the file. Valid for 60 minutes.'),
									createdAt: z
										.string()
										.datetime({ offset: true })
										.describe(
											'Date & time at which the attachment was uploaded',
										),
									width: z
										.number()
										.nullable()
										.describe('Width if the file is an image')
										.optional(),
									height: z
										.number()
										.nullable()
										.describe('Height if the file is an image')
										.optional(),
								}),
							)
							.describe('List of attachments linked to the work order')
							.optional(),
						categories: z
							.array(z.string())
							.describe('List of categories that identify the work order')
							.optional(),
						completedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe(
								'Date & time at which the work order was last marked as DONE',
							)
							.optional(),
						completerId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who completed the work order')
							.optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the work order was created'),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the user who created the work order'),
						deletedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date & time at which the work order was deleted')
							.optional(),
						description: z.string().nullable().optional(),
						dueDateIsFullDay: z.boolean().nullable().optional(),
						dueDate: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date & time at which the work order is due')
							.optional(),
						estimatedTime: z
							.number()
							.int()
							.nullable()
							.describe(
								'The estimated time taken in seconds to complete the work order',
							)
							.optional(),
						externalData: z
							.union([z.object({}), z.number(), z.string()])
							.nullable()
							.describe(
								'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
							)
							.optional(),
						isParent: z
							.boolean()
							.nullable()
							.describe('If this is a parent work order')
							.optional(),
						lastMessageSentAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe(
								'Date & time at which the last comment was added to the work order',
							)
							.optional(),
						startDate: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe(
								'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
							)
							.optional(),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('Global ID of the location assigned to the work order')
							.optional(),
						nextId: z.number().int().nullable().optional(),
						organizationId: z.number(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('The ID of the parent work order')
							.optional(),
						partsAvailability: z
							.union([
								z.literal('PARTS_AVAILABLE'),
								z.literal('PARTS_UNAVAILABLE'),
								z.literal('PARTIAL_PARTS'),
								z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
							])
							.describe(
								'Computed parts availability for this work order based on current inventory levels.',
							)
							.optional(),
						partStatus: z
							.union([
								z.literal('NO_PARTS'),
								z.literal('ASSIGNED'),
								z.literal('RESERVED'),
								z.literal('KITTED'),
								z.literal('STAGED'),
								z.literal('ISSUED'),
							])
							.describe(
								'Part stage indicates the current readiness state of parts for this work order.',
							)
							.optional(),
						previousId: z.number().int().nullable().optional(),
						priority: z
							.union([
								z.literal('NONE'),
								z.literal('LOW'),
								z.literal('MEDIUM'),
								z.literal('HIGH'),
							])
							.optional(),
						recurrenceInfo: z
							.union([
								z
									.object({
										type: z.literal('DAILY'),
										automationMeterTrigger: z
											.object({
												automationTriggerInput: z
													.object({
														conditions: z
															.array(
																z.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																}),
															)
															.describe('Conditions to trigger automation'),
														meterId: z
															.number()
															.int()
															.describe(
																'ID of the meter to trigger the automation',
															),
													})
													.optional(),
												lastTriggerValue: z
													.number()
													.describe('Last trigger value for the meter')
													.optional(),
												newDueDateOffsetSeconds: z
													.number()
													.int()
													.describe(
														'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
													)
													.optional(),
											})
											.nullable()
											.describe('Automation meter trigger configuration')
											.optional(),
									})
									.nullable(),
								z
									.object({
										type: z.literal('WEEKLY'),
										interval: z
											.number()
											.int()
											.min(1)
											.max(52)
											.describe('Number of weeks between events')
											.optional(),
										days: z
											.array(
												z.union([
													z.literal('SUNDAY'),
													z.literal('MONDAY'),
													z.literal('TUESDAY'),
													z.literal('WEDNESDAY'),
													z.literal('THURSDAY'),
													z.literal('FRIDAY'),
													z.literal('SATURDAY'),
												]),
											)
											.describe('Days of the week the event will occur'),
										automationMeterTrigger: z
											.object({
												automationTriggerInput: z
													.object({
														conditions: z
															.array(
																z.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																}),
															)
															.describe('Conditions to trigger automation'),
														meterId: z
															.number()
															.int()
															.describe(
																'ID of the meter to trigger the automation',
															),
													})
													.optional(),
												lastTriggerValue: z
													.number()
													.describe('Last trigger value for the meter')
													.optional(),
												newDueDateOffsetSeconds: z
													.number()
													.int()
													.describe(
														'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
													)
													.optional(),
											})
											.nullable()
											.describe('Automation meter trigger configuration')
											.optional(),
									})
									.nullable(),
								z
									.object({
										type: z.literal('MONTHLY'),
										interval: z
											.number()
											.int()
											.min(1)
											.max(24)
											.describe('Number of months between events')
											.optional(),
										day: z
											.number()
											.int()
											.min(1)
											.max(31)
											.describe('Day of the month the event will occur'),
										automationMeterTrigger: z
											.object({
												automationTriggerInput: z
													.object({
														conditions: z
															.array(
																z.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																}),
															)
															.describe('Conditions to trigger automation'),
														meterId: z
															.number()
															.int()
															.describe(
																'ID of the meter to trigger the automation',
															),
													})
													.optional(),
												lastTriggerValue: z
													.number()
													.describe('Last trigger value for the meter')
													.optional(),
												newDueDateOffsetSeconds: z
													.number()
													.int()
													.describe(
														'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
													)
													.optional(),
											})
											.nullable()
											.describe('Automation meter trigger configuration')
											.optional(),
									})
									.nullable(),
								z
									.object({
										type: z.literal('YEARLY'),
										interval: z
											.number()
											.int()
											.min(1)
											.max(1000)
											.describe('Number of years between events')
											.optional(),
										automationMeterTrigger: z
											.object({
												automationTriggerInput: z
													.object({
														conditions: z
															.array(
																z.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																}),
															)
															.describe('Conditions to trigger automation'),
														meterId: z
															.number()
															.int()
															.describe(
																'ID of the meter to trigger the automation',
															),
													})
													.optional(),
												lastTriggerValue: z
													.number()
													.describe('Last trigger value for the meter')
													.optional(),
												newDueDateOffsetSeconds: z
													.number()
													.int()
													.describe(
														'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
													)
													.optional(),
											})
											.nullable()
											.describe('Automation meter trigger configuration')
											.optional(),
									})
									.nullable(),
								z
									.object({
										type: z.literal('PERIODICALLY'),
										interval: z
											.number()
											.int()
											.min(0)
											.describe('Number of seconds between events')
											.optional(),
										automationMeterTrigger: z
											.object({
												automationTriggerInput: z
													.object({
														conditions: z
															.array(
																z.object({
																	operator: z
																		.union([
																			z.literal('increasedBy'),
																			z.literal('decreasedBy'),
																		])
																		.describe('Operator for the condition'),
																	value: z
																		.number()
																		.describe('Value for the condition'),
																}),
															)
															.describe('Conditions to trigger automation'),
														meterId: z
															.number()
															.int()
															.describe(
																'ID of the meter to trigger the automation',
															),
													})
													.optional(),
												lastTriggerValue: z
													.number()
													.describe('Last trigger value for the meter')
													.optional(),
												newDueDateOffsetSeconds: z
													.number()
													.int()
													.describe(
														'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
													)
													.optional(),
											})
											.nullable()
											.describe('Automation meter trigger configuration')
											.optional(),
									})
									.nullable(),
							])
							.nullable()
							.optional(),
						requesterId: z
							.number()
							.int()
							.nullable()
							.describe(
								'ID of the user who requested the work order through the Work Request feature',
							)
							.optional(),
						status: z
							.union([
								z.literal('OPEN'),
								z.literal('IN_PROGRESS'),
								z.literal('ON_HOLD'),
								z.literal('DONE'),
								z.literal('CANCELED'),
								z.literal('SKIPPED'),
							])
							.describe(
								'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
							),
						thumbnail: z
							.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							})
							.nullable()
							.optional(),
						title: z.string(),
						type: z
							.union([
								z.literal('CYCLE_COUNT'),
								z.literal('OTHER'),
								z.literal('PREVENTIVE'),
								z.literal('REACTIVE'),
							])
							.nullable()
							.describe(
								'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
							)
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the work order was last updated. This doesn't include comments",
							),
						extraFields: z
							.record(z.string(), z.string())
							.describe(
								'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
							)
							.optional(),
						vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
						assigneeIds: z
							.array(z.number().int())
							.describe('List of user ids assigned to the work order')
							.optional(),
						teamIds: z
							.array(z.number().int())
							.describe('List of team ids assigned to the work order')
							.optional(),
						customerId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the customer linked to the work order')
							.optional(),
						procedure: z
							.object({
								id: z
									.number()
									.describe('ID representing a procedure')
									.optional(),
								templateIds: z
									.array(z.number())
									.nullable()
									.describe('IDs of the procedure template of the procedure')
									.optional(),
								title: z.string().describe('Title of the procedure'),
								maxScore: z
									.number()
									.describe('Maximum score of a procedure')
									.optional(),
								score: z.number().describe('Score of a procedure').optional(),
								fields: z.array(
									z.object({
										id: z.number().describe('ID of the procedure field'),
										parentId: z
											.number()
											.nullable()
											.describe(
												'ID of the parent of the current procedure field',
											)
											.optional(),
										procedureTemplateId: z
											.number()
											.nullable()
											.describe(
												'ID of the procedure template this field originated from.',
											)
											.optional(),
										procedureTemplateFieldId: z
											.number()
											.nullable()
											.describe(
												'ID of the procedure template field this field originated from.',
											)
											.optional(),
										required: z
											.boolean()
											.describe('Indicate if field is required to be filled.'),
										description: z
											.string()
											.nullable()
											.describe('Description of the procedure field')
											.optional(),
										type: z
											.union([
												z.literal('NUMBER'),
												z.literal('AMOUNT'),
												z.literal('TEXT'),
												z.literal('UNSUPPORTED'),
												z.literal('HEADING'),
												z.literal('FILE'),
												z.literal('SIGNATURE'),
												z.literal('MULTIPLE_CHOICE'),
												z.literal('INSPECTION_CHECK'),
												z.literal('YES_NO_NA'),
												z.literal('CHECKBOX'),
												z.literal('CHECKLIST'),
												z.literal('METER'),
												z.literal('DATE'),
												z.literal('CYCLE_COUNT'),
											])
											.describe('Type of procedure field'),
										label: z.string().describe('Label of a procedure field'),
										maxScore: z
											.number()
											.describe('Maximum score of a procedure field')
											.optional(),
										score: z
											.number()
											.describe('Score of a procedure field')
											.optional(),
										value: z
											.object({
												text: z.string().nullable().optional(),
												attachment: z
													.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													})
													.optional(),
												attachments: z
													.array(
														z.object({
															id: z
																.number()
																.describe('Global ID of the attachment'),
															mimeType: z
																.string()
																.describe('MIME type of the file'),
															fileName: z
																.string()
																.describe("Attachment's file name"),
															url: z
																.string()
																.describe(
																	'Url of the file. Valid for 60 minutes.',
																),
															createdAt: z
																.string()
																.datetime({ offset: true })
																.describe(
																	'Date & time at which the attachment was uploaded',
																),
															width: z
																.number()
																.nullable()
																.describe('Width if the file is an image')
																.optional(),
															height: z
																.number()
																.nullable()
																.describe('Height if the file is an image')
																.optional(),
														}),
													)
													.optional(),
												notes: z
													.object({ text: z.string().optional() })
													.nullable()
													.describe('Note added to a procedure field')
													.optional(),
												hasAttachments: z.boolean().nullable().optional(),
											})
											.describe('Current value of a procedure field'),
										meter: z
											.object({
												id: z
													.number()
													.describe('Global ID of the meter.')
													.optional(),
												name: z
													.string()
													.describe('Name of the meters')
													.optional(),
											})
											.nullable()
											.describe(
												'Meter of a procedure field. Will be filled if the type of the field is meter',
											)
											.optional(),
										assignees: z
											.object({
												userIds: z.array(z.number()).optional(),
												teamIds: z.array(z.number()).optional(),
											})
											.nullable()
											.optional(),
										isDateAndTime: z
											.boolean()
											.nullable()
											.describe(
												'Indicate if a DATE field also contains the time',
											)
											.optional(),
									}),
								),
							})
							.nullable()
							.describe('Procedure attached to the work order')
							.optional(),
						externalId: z
							.string()
							.max(255)
							.nullable()
							.describe(
								'External ID for this work order, unique per organization.',
							)
							.optional(),
						progress: z
							.object({
								openCount: z.number().optional(),
								inProgressCount: z.number().optional(),
								onHoldCount: z.number().optional(),
								doneCount: z.number().optional(),
							})
							.nullable()
							.describe('Progress information on the work order')
							.optional(),
						workOrderSummary: z
							.object({
								content: z
									.string()
									.describe('The original completion note content')
									.optional(),
								summary: z
									.string()
									.nullable()
									.describe('AI-generated summary of the content')
									.optional(),
								authorId: z
									.number()
									.int()
									.nullable()
									.describe('ID of the user who authored the completion note')
									.optional(),
							})
							.nullable()
							.describe(
								'Work Order Summary. Null when no summary is available.',
							)
							.optional(),
					})
					.describe(
						'Work Order linked to the element (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Work Requests.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Work Requests.',
			),
	}),
	'workRequests.getByExternalId': z.object({
		workRequest: z.object({
			id: z.number().describe('Global ID of the work request'),
			title: z.string(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Work Request')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			priority: z.union([
				z.literal('NONE'),
				z.literal('LOW'),
				z.literal('MEDIUM'),
				z.literal('HIGH'),
			]),
			description: z.string().nullable().optional(),
			requestStatus: z.union([
				z.literal('PENDING'),
				z.literal('REJECTED'),
				z.literal('APPROVED'),
				z.literal('DONE'),
			]),
			assetId: z.number().nullable().optional(),
			locationId: z.number().nullable().optional(),
			workOrderId: z
				.number()
				.nullable()
				.describe(
					'Global ID of the work order attached to the work request. A work order is created once a work request is approved.',
				)
				.optional(),
			sendEmailNotification: z.boolean().optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type") (expand with query parameter)',
				)
				.optional(),
			approverTeamId: z
				.number()
				.nullable()
				.describe(
					'ID of the team that is reponsible for approving the request.',
				)
				.optional(),
			creatorContactInfo: z
				.object({
					type: z
						.union([z.literal('PHONE'), z.literal('EMAIL'), z.literal('OTHER')])
						.optional(),
					value: z.string().optional(),
				})
				.nullable()
				.describe(
					"The creator's contact information associated with this work order request",
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was last updated')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work request, unique per organization.')
				.optional(),
			asset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
				})
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			location: z
				.object({
					id: z.number().int().describe('Global ID of the location'),
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the location was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the location was last updated. This doesn't include comments",
						)
						.optional(),
				})
				.describe(
					'Location linked to the element (expand with query parameter)',
				)
				.optional(),
			workOrder: z
				.object({
					id: z.number().int().describe('Global ID of the work order'),
					sequentialId: z
						.number()
						.int()
						.describe('Organization specific ID of the work order'),
					assetId: z.number().int().nullable().optional(),
					attachments: z
						.array(
							z.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							}),
						)
						.describe('List of attachments linked to the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					completedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order was last marked as DONE',
						)
						.optional(),
					completerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who completed the work order')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the work order was created'),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order'),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order was deleted')
						.optional(),
					description: z.string().nullable().optional(),
					dueDateIsFullDay: z.boolean().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe('If this is a parent work order')
						.optional(),
					lastMessageSentAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the last comment was added to the work order',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					nextId: z.number().int().nullable().optional(),
					organizationId: z.number(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('The ID of the parent work order')
						.optional(),
					partsAvailability: z
						.union([
							z.literal('PARTS_AVAILABLE'),
							z.literal('PARTS_UNAVAILABLE'),
							z.literal('PARTIAL_PARTS'),
							z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
						])
						.describe(
							'Computed parts availability for this work order based on current inventory levels.',
						)
						.optional(),
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						)
						.optional(),
					previousId: z.number().int().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
						])
						.nullable()
						.optional(),
					requesterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the user who requested the work order through the Work Request feature',
						)
						.optional(),
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
							z.literal('SKIPPED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
					thumbnail: z
						.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						})
						.nullable()
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('CYCLE_COUNT'),
							z.literal('OTHER'),
							z.literal('PREVENTIVE'),
							z.literal('REACTIVE'),
						])
						.nullable()
						.describe(
							'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the work order was last updated. This doesn't include comments",
						),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					assigneeIds: z
						.array(z.number().int())
						.describe('List of user ids assigned to the work order')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team ids assigned to the work order')
						.optional(),
					customerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the customer linked to the work order')
						.optional(),
					procedure: z
						.object({
							id: z.number().describe('ID representing a procedure').optional(),
							templateIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the procedure template of the procedure')
								.optional(),
							title: z.string().describe('Title of the procedure'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure')
								.optional(),
							score: z.number().describe('Score of a procedure').optional(),
							fields: z.array(
								z.object({
									id: z.number().describe('ID of the procedure field'),
									parentId: z
										.number()
										.nullable()
										.describe('ID of the parent of the current procedure field')
										.optional(),
									procedureTemplateId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template this field originated from.',
										)
										.optional(),
									procedureTemplateFieldId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template field this field originated from.',
										)
										.optional(),
									required: z
										.boolean()
										.describe('Indicate if field is required to be filled.'),
									description: z
										.string()
										.nullable()
										.describe('Description of the procedure field')
										.optional(),
									type: z
										.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										])
										.describe('Type of procedure field'),
									label: z.string().describe('Label of a procedure field'),
									maxScore: z
										.number()
										.describe('Maximum score of a procedure field')
										.optional(),
									score: z
										.number()
										.describe('Score of a procedure field')
										.optional(),
									value: z
										.object({
											text: z.string().nullable().optional(),
											attachment: z
												.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												})
												.optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.optional(),
											notes: z
												.object({ text: z.string().optional() })
												.nullable()
												.describe('Note added to a procedure field')
												.optional(),
											hasAttachments: z.boolean().nullable().optional(),
										})
										.describe('Current value of a procedure field'),
									meter: z
										.object({
											id: z
												.number()
												.describe('Global ID of the meter.')
												.optional(),
											name: z
												.string()
												.describe('Name of the meters')
												.optional(),
										})
										.nullable()
										.describe(
											'Meter of a procedure field. Will be filled if the type of the field is meter',
										)
										.optional(),
									assignees: z
										.object({
											userIds: z.array(z.number()).optional(),
											teamIds: z.array(z.number()).optional(),
										})
										.nullable()
										.optional(),
									isDateAndTime: z
										.boolean()
										.nullable()
										.describe('Indicate if a DATE field also contains the time')
										.optional(),
								}),
							),
						})
						.nullable()
						.describe('Procedure attached to the work order')
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					progress: z
						.object({
							openCount: z.number().optional(),
							inProgressCount: z.number().optional(),
							onHoldCount: z.number().optional(),
							doneCount: z.number().optional(),
						})
						.nullable()
						.describe('Progress information on the work order')
						.optional(),
					workOrderSummary: z
						.object({
							content: z
								.string()
								.describe('The original completion note content')
								.optional(),
							summary: z
								.string()
								.nullable()
								.describe('AI-generated summary of the content')
								.optional(),
							authorId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who authored the completion note')
								.optional(),
						})
						.nullable()
						.describe('Work Order Summary. Null when no summary is available.')
						.optional(),
				})
				.describe(
					'Work Order linked to the element (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'workRequests.upsertByExternalId': z.object({
		workRequest: z.object({
			id: z.number().describe('Global ID of the work request'),
			title: z.string(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Work Request')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			priority: z.union([
				z.literal('NONE'),
				z.literal('LOW'),
				z.literal('MEDIUM'),
				z.literal('HIGH'),
			]),
			description: z.string().nullable().optional(),
			requestStatus: z.union([
				z.literal('PENDING'),
				z.literal('REJECTED'),
				z.literal('APPROVED'),
				z.literal('DONE'),
			]),
			assetId: z.number().nullable().optional(),
			locationId: z.number().nullable().optional(),
			workOrderId: z
				.number()
				.nullable()
				.describe(
					'Global ID of the work order attached to the work request. A work order is created once a work request is approved.',
				)
				.optional(),
			sendEmailNotification: z.boolean().optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type")',
				)
				.optional(),
			approverTeamId: z
				.number()
				.nullable()
				.describe(
					'ID of the team that is reponsible for approving the request.',
				)
				.optional(),
			creatorContactInfo: z
				.object({
					type: z
						.union([z.literal('PHONE'), z.literal('EMAIL'), z.literal('OTHER')])
						.optional(),
					value: z.string().optional(),
				})
				.nullable()
				.describe(
					"The creator's contact information associated with this work order request",
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was last updated')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work request, unique per organization.')
				.optional(),
		}),
	}),
	'workRequests.deleteByExternalId': z.undefined(),
	'workRequests.get': z.object({
		workRequest: z.object({
			id: z.number().describe('Global ID of the work request'),
			title: z.string(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Work Request')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			priority: z.union([
				z.literal('NONE'),
				z.literal('LOW'),
				z.literal('MEDIUM'),
				z.literal('HIGH'),
			]),
			description: z.string().nullable().optional(),
			requestStatus: z.union([
				z.literal('PENDING'),
				z.literal('REJECTED'),
				z.literal('APPROVED'),
				z.literal('DONE'),
			]),
			assetId: z.number().nullable().optional(),
			locationId: z.number().nullable().optional(),
			workOrderId: z
				.number()
				.nullable()
				.describe(
					'Global ID of the work order attached to the work request. A work order is created once a work request is approved.',
				)
				.optional(),
			sendEmailNotification: z.boolean().optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type") (expand with query parameter)',
				)
				.optional(),
			approverTeamId: z
				.number()
				.nullable()
				.describe(
					'ID of the team that is reponsible for approving the request.',
				)
				.optional(),
			creatorContactInfo: z
				.object({
					type: z
						.union([z.literal('PHONE'), z.literal('EMAIL'), z.literal('OTHER')])
						.optional(),
					value: z.string().optional(),
				})
				.nullable()
				.describe(
					"The creator's contact information associated with this work order request",
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was last updated')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work request, unique per organization.')
				.optional(),
			asset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
				})
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			location: z
				.object({
					id: z.number().int().describe('Global ID of the location'),
					name: z.string(),
					description: z.string().nullable().optional(),
					address: z
						.string()
						.nullable()
						.describe('Postal address of the location')
						.optional(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent location')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the location was created')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the location was last updated. This doesn't include comments",
						)
						.optional(),
				})
				.describe(
					'Location linked to the element (expand with query parameter)',
				)
				.optional(),
			workOrder: z
				.object({
					id: z.number().int().describe('Global ID of the work order'),
					sequentialId: z
						.number()
						.int()
						.describe('Organization specific ID of the work order'),
					assetId: z.number().int().nullable().optional(),
					attachments: z
						.array(
							z.object({
								id: z.number().describe('Global ID of the attachment'),
								mimeType: z.string().describe('MIME type of the file'),
								fileName: z.string().describe("Attachment's file name"),
								url: z
									.string()
									.describe('Url of the file. Valid for 60 minutes.'),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe('Date & time at which the attachment was uploaded'),
								width: z
									.number()
									.nullable()
									.describe('Width if the file is an image')
									.optional(),
								height: z
									.number()
									.nullable()
									.describe('Height if the file is an image')
									.optional(),
							}),
						)
						.describe('List of attachments linked to the work order')
						.optional(),
					categories: z
						.array(z.string())
						.describe('List of categories that identify the work order')
						.optional(),
					completedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order was last marked as DONE',
						)
						.optional(),
					completerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who completed the work order')
						.optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the work order was created'),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the user who created the work order'),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order was deleted')
						.optional(),
					description: z.string().nullable().optional(),
					dueDateIsFullDay: z.boolean().nullable().optional(),
					dueDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the work order is due')
						.optional(),
					estimatedTime: z
						.number()
						.int()
						.nullable()
						.describe(
							'The estimated time taken in seconds to complete the work order',
						)
						.optional(),
					externalData: z
						.union([z.object({}), z.number(), z.string()])
						.nullable()
						.describe(
							'Extra data that can be attached to the work order, for example to help reference to a matching record in an external system.',
						)
						.optional(),
					isParent: z
						.boolean()
						.nullable()
						.describe('If this is a parent work order')
						.optional(),
					lastMessageSentAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the last comment was added to the work order',
						)
						.optional(),
					startDate: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe(
							'Date & time at which the work order will show up in the inbox<br />Only valid when <b>dueDate</b> is set',
						)
						.optional(),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('Global ID of the location assigned to the work order')
						.optional(),
					nextId: z.number().int().nullable().optional(),
					organizationId: z.number(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('The ID of the parent work order')
						.optional(),
					partsAvailability: z
						.union([
							z.literal('PARTS_AVAILABLE'),
							z.literal('PARTS_UNAVAILABLE'),
							z.literal('PARTIAL_PARTS'),
							z.literal('PARTS_AVAILABLE_BUT_OVERCOMMITTED'),
						])
						.describe(
							'Computed parts availability for this work order based on current inventory levels.',
						)
						.optional(),
					partStatus: z
						.union([
							z.literal('NO_PARTS'),
							z.literal('ASSIGNED'),
							z.literal('RESERVED'),
							z.literal('KITTED'),
							z.literal('STAGED'),
							z.literal('ISSUED'),
						])
						.describe(
							'Part stage indicates the current readiness state of parts for this work order.',
						)
						.optional(),
					previousId: z.number().int().nullable().optional(),
					priority: z
						.union([
							z.literal('NONE'),
							z.literal('LOW'),
							z.literal('MEDIUM'),
							z.literal('HIGH'),
						])
						.optional(),
					recurrenceInfo: z
						.union([
							z
								.object({
									type: z.literal('DAILY'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('WEEKLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(52)
										.describe('Number of weeks between events')
										.optional(),
									days: z
										.array(
											z.union([
												z.literal('SUNDAY'),
												z.literal('MONDAY'),
												z.literal('TUESDAY'),
												z.literal('WEDNESDAY'),
												z.literal('THURSDAY'),
												z.literal('FRIDAY'),
												z.literal('SATURDAY'),
											]),
										)
										.describe('Days of the week the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('MONTHLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(24)
										.describe('Number of months between events')
										.optional(),
									day: z
										.number()
										.int()
										.min(1)
										.max(31)
										.describe('Day of the month the event will occur'),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('YEARLY'),
									interval: z
										.number()
										.int()
										.min(1)
										.max(1000)
										.describe('Number of years between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
							z
								.object({
									type: z.literal('PERIODICALLY'),
									interval: z
										.number()
										.int()
										.min(0)
										.describe('Number of seconds between events')
										.optional(),
									automationMeterTrigger: z
										.object({
											automationTriggerInput: z
												.object({
													conditions: z
														.array(
															z.object({
																operator: z
																	.union([
																		z.literal('increasedBy'),
																		z.literal('decreasedBy'),
																	])
																	.describe('Operator for the condition'),
																value: z
																	.number()
																	.describe('Value for the condition'),
															}),
														)
														.describe('Conditions to trigger automation'),
													meterId: z
														.number()
														.int()
														.describe(
															'ID of the meter to trigger the automation',
														),
												})
												.optional(),
											lastTriggerValue: z
												.number()
												.describe('Last trigger value for the meter')
												.optional(),
											newDueDateOffsetSeconds: z
												.number()
												.int()
												.describe(
													'Offset in seconds for new due date. If you want to set the due date to 2 days from now set this to 172800 - (24 * 60 * 60 * 2)',
												)
												.optional(),
										})
										.nullable()
										.describe('Automation meter trigger configuration')
										.optional(),
								})
								.nullable(),
						])
						.nullable()
						.optional(),
					requesterId: z
						.number()
						.int()
						.nullable()
						.describe(
							'ID of the user who requested the work order through the Work Request feature',
						)
						.optional(),
					status: z
						.union([
							z.literal('OPEN'),
							z.literal('IN_PROGRESS'),
							z.literal('ON_HOLD'),
							z.literal('DONE'),
							z.literal('CANCELED'),
							z.literal('SKIPPED'),
						])
						.describe(
							'<br /><em>Note:</em> It is also possible to register a webhook to get notified when the status of any work order changes. Please see the <a href="#tag/Subscriptions">Subscriptions</a> section for more information.',
						),
					thumbnail: z
						.object({
							id: z.number().describe('Global ID of the attachment'),
							mimeType: z.string().describe('MIME type of the file'),
							fileName: z.string().describe("Attachment's file name"),
							url: z
								.string()
								.describe('Url of the file. Valid for 60 minutes.'),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe('Date & time at which the attachment was uploaded'),
							width: z
								.number()
								.nullable()
								.describe('Width if the file is an image')
								.optional(),
							height: z
								.number()
								.nullable()
								.describe('Height if the file is an image')
								.optional(),
						})
						.nullable()
						.optional(),
					title: z.string(),
					type: z
						.union([
							z.literal('CYCLE_COUNT'),
							z.literal('OTHER'),
							z.literal('PREVENTIVE'),
							z.literal('REACTIVE'),
						])
						.nullable()
						.describe(
							'Valid types of Work Orders, including options that are not available for creation/update. Historical Work Orders may have a null type.',
						)
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the work order was last updated. This doesn't include comments",
						),
					extraFields: z
						.record(z.string(), z.string())
						.describe(
							'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Estimated Time Allotted")',
						)
						.optional(),
					vendorIds: z.array(z.number()).describe('Vendor IDs').optional(),
					assigneeIds: z
						.array(z.number().int())
						.describe('List of user ids assigned to the work order')
						.optional(),
					teamIds: z
						.array(z.number().int())
						.describe('List of team ids assigned to the work order')
						.optional(),
					customerId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the customer linked to the work order')
						.optional(),
					procedure: z
						.object({
							id: z.number().describe('ID representing a procedure').optional(),
							templateIds: z
								.array(z.number())
								.nullable()
								.describe('IDs of the procedure template of the procedure')
								.optional(),
							title: z.string().describe('Title of the procedure'),
							maxScore: z
								.number()
								.describe('Maximum score of a procedure')
								.optional(),
							score: z.number().describe('Score of a procedure').optional(),
							fields: z.array(
								z.object({
									id: z.number().describe('ID of the procedure field'),
									parentId: z
										.number()
										.nullable()
										.describe('ID of the parent of the current procedure field')
										.optional(),
									procedureTemplateId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template this field originated from.',
										)
										.optional(),
									procedureTemplateFieldId: z
										.number()
										.nullable()
										.describe(
											'ID of the procedure template field this field originated from.',
										)
										.optional(),
									required: z
										.boolean()
										.describe('Indicate if field is required to be filled.'),
									description: z
										.string()
										.nullable()
										.describe('Description of the procedure field')
										.optional(),
									type: z
										.union([
											z.literal('NUMBER'),
											z.literal('AMOUNT'),
											z.literal('TEXT'),
											z.literal('UNSUPPORTED'),
											z.literal('HEADING'),
											z.literal('FILE'),
											z.literal('SIGNATURE'),
											z.literal('MULTIPLE_CHOICE'),
											z.literal('INSPECTION_CHECK'),
											z.literal('YES_NO_NA'),
											z.literal('CHECKBOX'),
											z.literal('CHECKLIST'),
											z.literal('METER'),
											z.literal('DATE'),
											z.literal('CYCLE_COUNT'),
										])
										.describe('Type of procedure field'),
									label: z.string().describe('Label of a procedure field'),
									maxScore: z
										.number()
										.describe('Maximum score of a procedure field')
										.optional(),
									score: z
										.number()
										.describe('Score of a procedure field')
										.optional(),
									value: z
										.object({
											text: z.string().nullable().optional(),
											attachment: z
												.object({
													id: z
														.number()
														.describe('Global ID of the attachment'),
													mimeType: z
														.string()
														.describe('MIME type of the file'),
													fileName: z
														.string()
														.describe("Attachment's file name"),
													url: z
														.string()
														.describe('Url of the file. Valid for 60 minutes.'),
													createdAt: z
														.string()
														.datetime({ offset: true })
														.describe(
															'Date & time at which the attachment was uploaded',
														),
													width: z
														.number()
														.nullable()
														.describe('Width if the file is an image')
														.optional(),
													height: z
														.number()
														.nullable()
														.describe('Height if the file is an image')
														.optional(),
												})
												.optional(),
											attachments: z
												.array(
													z.object({
														id: z
															.number()
															.describe('Global ID of the attachment'),
														mimeType: z
															.string()
															.describe('MIME type of the file'),
														fileName: z
															.string()
															.describe("Attachment's file name"),
														url: z
															.string()
															.describe(
																'Url of the file. Valid for 60 minutes.',
															),
														createdAt: z
															.string()
															.datetime({ offset: true })
															.describe(
																'Date & time at which the attachment was uploaded',
															),
														width: z
															.number()
															.nullable()
															.describe('Width if the file is an image')
															.optional(),
														height: z
															.number()
															.nullable()
															.describe('Height if the file is an image')
															.optional(),
													}),
												)
												.optional(),
											notes: z
												.object({ text: z.string().optional() })
												.nullable()
												.describe('Note added to a procedure field')
												.optional(),
											hasAttachments: z.boolean().nullable().optional(),
										})
										.describe('Current value of a procedure field'),
									meter: z
										.object({
											id: z
												.number()
												.describe('Global ID of the meter.')
												.optional(),
											name: z
												.string()
												.describe('Name of the meters')
												.optional(),
										})
										.nullable()
										.describe(
											'Meter of a procedure field. Will be filled if the type of the field is meter',
										)
										.optional(),
									assignees: z
										.object({
											userIds: z.array(z.number()).optional(),
											teamIds: z.array(z.number()).optional(),
										})
										.nullable()
										.optional(),
									isDateAndTime: z
										.boolean()
										.nullable()
										.describe('Indicate if a DATE field also contains the time')
										.optional(),
								}),
							),
						})
						.nullable()
						.describe('Procedure attached to the work order')
						.optional(),
					externalId: z
						.string()
						.max(255)
						.nullable()
						.describe(
							'External ID for this work order, unique per organization.',
						)
						.optional(),
					progress: z
						.object({
							openCount: z.number().optional(),
							inProgressCount: z.number().optional(),
							onHoldCount: z.number().optional(),
							doneCount: z.number().optional(),
						})
						.nullable()
						.describe('Progress information on the work order')
						.optional(),
					workOrderSummary: z
						.object({
							content: z
								.string()
								.describe('The original completion note content')
								.optional(),
							summary: z
								.string()
								.nullable()
								.describe('AI-generated summary of the content')
								.optional(),
							authorId: z
								.number()
								.int()
								.nullable()
								.describe('ID of the user who authored the completion note')
								.optional(),
						})
						.nullable()
						.describe('Work Order Summary. Null when no summary is available.')
						.optional(),
				})
				.describe(
					'Work Order linked to the element (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'workRequests.delete': z.undefined(),
	'workRequests.update': z.object({
		workRequest: z.object({
			id: z.number().describe('Global ID of the work request'),
			title: z.string(),
			attachments: z
				.array(
					z.object({
						id: z.number().describe('Global ID of the attachment'),
						mimeType: z.string().describe('MIME type of the file'),
						fileName: z.string().describe("Attachment's file name"),
						url: z.string().describe('Url of the file. Valid for 60 minutes.'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the attachment was uploaded'),
						width: z
							.number()
							.nullable()
							.describe('Width if the file is an image')
							.optional(),
						height: z
							.number()
							.nullable()
							.describe('Height if the file is an image')
							.optional(),
					}),
				)
				.describe('List of attachments linked to the Work Request')
				.optional(),
			thumbnail: z
				.object({
					id: z.number().describe('Global ID of the attachment'),
					mimeType: z.string().describe('MIME type of the file'),
					fileName: z.string().describe("Attachment's file name"),
					url: z.string().describe('Url of the file. Valid for 60 minutes.'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the attachment was uploaded'),
					width: z
						.number()
						.nullable()
						.describe('Width if the file is an image')
						.optional(),
					height: z
						.number()
						.nullable()
						.describe('Height if the file is an image')
						.optional(),
				})
				.nullable()
				.optional(),
			priority: z.union([
				z.literal('NONE'),
				z.literal('LOW'),
				z.literal('MEDIUM'),
				z.literal('HIGH'),
			]),
			description: z.string().nullable().optional(),
			requestStatus: z.union([
				z.literal('PENDING'),
				z.literal('REJECTED'),
				z.literal('APPROVED'),
				z.literal('DONE'),
			]),
			assetId: z.number().nullable().optional(),
			locationId: z.number().nullable().optional(),
			workOrderId: z
				.number()
				.nullable()
				.describe(
					'Global ID of the work order attached to the work request. A work order is created once a work request is approved.',
				)
				.optional(),
			sendEmailNotification: z.boolean().optional(),
			extraFields: z
				.record(z.string(), z.string())
				.describe(
					'Custom Fields on the entity. The object keys are the exact Custom Field labels, including spaces or special characters. (ie: "Request Type")',
				)
				.optional(),
			approverTeamId: z
				.number()
				.nullable()
				.describe(
					'ID of the team that is reponsible for approving the request.',
				)
				.optional(),
			creatorContactInfo: z
				.object({
					type: z
						.union([z.literal('PHONE'), z.literal('EMAIL'), z.literal('OTHER')])
						.optional(),
					value: z.string().optional(),
				})
				.nullable()
				.describe(
					"The creator's contact information associated with this work order request",
				)
				.optional(),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was created')
				.optional(),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date & time at which the work request was last updated')
				.optional(),
			externalId: z
				.string()
				.max(255)
				.nullable()
				.describe('External ID for this work request, unique per organization.')
				.optional(),
		}),
	}),
	'workRequests.updateAttachment': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'workRequests.removeAttachment': z.undefined(),
	'workRequests.updateThumbnail': z.object({
		publicUrl: z.string().optional(),
		filename: z.string().optional(),
		fileKey: z.string().optional(),
	}),
	'users.setWorkShifts': z.undefined(),
	'customFields.create': z.array(
		z.object({
			id: z.number().describe('ID of the custom field'),
			label: z.string().describe('The label of the custom field'),
			sortOrder: z
				.number()
				.int()
				.describe('The order which the field will be displayed in the UI'),
			type: z.union([
				z.literal('oneline'),
				z.literal('multiline'),
				z.literal('number'),
				z.literal('singleSelect'),
				z.literal('date'),
				z.literal('datetime'),
				z.literal('link'),
			]),
			options: z
				.array(z.string())
				.describe('The possible choices to the field (if applicable).')
				.optional(),
			includeInWorkRequest: z
				.boolean()
				.describe(
					'Whether this field is included on Request forms. Returned only for Work Orders custom fields.',
				)
				.optional(),
		}),
	),
	'customFields.get': z.array(
		z.object({
			id: z.number().describe('ID of the custom field'),
			label: z.string().describe('The label of the custom field'),
			sortOrder: z
				.number()
				.int()
				.describe(
					'A weighted value used to sort the custom fields. Fields are sorted lowest to highest. This is different from sortIndex.',
				),
			type: z.union([
				z.literal('oneline'),
				z.literal('multiline'),
				z.literal('number'),
				z.literal('singleSelect'),
				z.literal('date'),
				z.literal('datetime'),
				z.literal('link'),
			]),
			required: z
				.boolean()
				.nullable()
				.describe(
					'This field is marked as required. This only affect the frontend.',
				)
				.optional(),
			unlisted: z
				.boolean()
				.nullable()
				.describe(
					'This field is marked as unlisted. Once unlisted it will only be editable through the Rest API. When the custom field contains data, it will be displayed in the frontend; otherwise, it will remain hidden.',
				)
				.optional(),
			options: z
				.array(z.string())
				.describe('The possible choices to the field (if applicable).')
				.optional(),
			includeInWorkRequest: z
				.boolean()
				.describe(
					'Whether this field is included on Request forms. Returned only for Work Orders custom fields.',
				)
				.optional(),
		}),
	),
	'customFields.updateEditCustomField': z.undefined(),
	'customFields.delete': z.undefined(),
	'rootCauseAnalysisReports.list': z.object({
		rootCauseAnalysisReports: z.array(
			z.object({
				id: z
					.number()
					.int()
					.describe('Global ID of the Root Cause Analysis report.'),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource')
					.optional(),
				status: z
					.union([z.literal('DONE'), z.literal('DRAFT')])
					.describe('Status of the Root Cause Analysis report'),
				mainAssetId: z
					.number()
					.int()
					.describe(
						'ID of the asset the Root Cause Analysis report is primarily about.',
					),
				mainAssetStatusId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the asset status that was active on the main asset when the report was created. Null when no status was captured or the status has since been deleted.',
					),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Creation date of the report.'),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Last update date of the report. Null for reports that have not been edited.',
					),
				completedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date the report was marked as completed (status transitioned to DONE).',
					),
				incidentStartedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date and time the incident the report covers started.'),
				incidentEndedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe('Date and time the incident the report covers ended.'),
				incidentDuration: z
					.number()
					.int()
					.nullable()
					.describe(
						'Duration of the incident in seconds. Null when either incident date is missing.',
					),
				repairTime: z
					.number()
					.int()
					.nullable()
					.describe('Repair time in seconds.'),
				notes: z
					.object({
						text: z
							.string()
							.describe('Plain-text representation of the notes.'),
					})
					.nullable()
					.describe('Optional free-text notes for the report.'),
				creatorId: z
					.number()
					.int()
					.describe('ID of the user that created the report.'),
				updaterId: z
					.number()
					.int()
					.nullable()
					.describe(
						'ID of the user that last updated the report. Null for reports that have not been edited.',
					),
				archivedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date the report was archived. Null when the report is active.',
					),
				relatedAssetIds: z
					.array(z.number().int())
					.describe(
						'IDs of additional assets linked to this report. Excludes the main asset (see `mainAssetId`).',
					),
				workOrderIds: z
					.array(z.number().int())
					.describe('IDs of work orders linked to this report.'),
				mainAsset: z
					.object({
						id: z.number().int().describe('Global ID of the asset'),
						name: z.string(),
						description: z.string().nullable(),
						parentId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the parent asset'),
						criticalityId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the criticality of the asset'),
						locationId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the location where the asset is located'),
						serialNumber: z
							.string()
							.nullable()
							.describe('Serial number of the asset'),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset was created'),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								"Date & time at which the asset was last updated. This doesn't include comments",
							),
						creatorId: z
							.number()
							.int()
							.nullable()
							.describe('ID of the asset creator'),
					})
					.nullable()
					.describe('Asset linked to the element (expand with query parameter)')
					.optional(),
				mainAssetStatus: z
					.object({
						id: z
							.number()
							.describe('Global ID of the asset status.')
							.optional(),
						customStatus: z
							.object({
								id: z.number().optional(),
								label: z.string(),
								createdAt: z
									.string()
									.datetime({ offset: true })
									.describe(
										'Date & time at which the asset custom status was created.',
									)
									.optional(),
								updatedAt: z
									.string()
									.datetime({ offset: true })
									.describe(
										'Date & time at which the asset custom status was last updated.',
									)
									.optional(),
								deletedAt: z
									.string()
									.datetime({ offset: true })
									.nullable()
									.describe(
										'Date at which the asset custom status was deleted.',
									)
									.optional(),
								downtimeType: z
									.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
									.nullable()
									.describe(
										'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
									)
									.optional(),
							})
							.nullable()
							.describe('Custom status assigned to asset.')
							.optional(),
						customStatusId: z
							.number()
							.nullable()
							.describe('Id of the custom status assigned to asset.')
							.optional(),
						status: z
							.union([
								z.literal('IGNORE'),
								z.literal('OFFLINE'),
								z.literal('ONLINE'),
							])
							.describe('Asset status value.')
							.optional(),
						downtimeType: z
							.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
							.nullable()
							.optional(),
						startedAt: z
							.string()
							.datetime({ offset: true })
							.describe('Asset status effective start date.')
							.optional(),
						endedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Asset status effective end date.')
							.optional(),
						description: z.string().nullable().optional(),
						createdAt: z
							.string()
							.datetime({ offset: true })
							.describe('Date & time at which the asset status was created.')
							.optional(),
						updatedAt: z
							.string()
							.datetime({ offset: true })
							.describe(
								'Date & time at which the asset status was last updated.',
							)
							.optional(),
						deletedAt: z
							.string()
							.datetime({ offset: true })
							.nullable()
							.describe('Date & time at which the asset status was deleted.')
							.optional(),
					})
					.nullable()
					.describe(
						'Asset status that was active on the main asset when the report was created. (expand with query parameter)',
					)
					.optional(),
				problems: z
					.array(
						z.object({
							id: z
								.number()
								.int()
								.describe('Global ID of the Root Cause Analysis problem.'),
							category: z
								.object({
									id: z
										.number()
										.int()
										.describe('Global ID of the Root Cause Analysis category.'),
									label: z.string().describe('Label of the category.'),
								})
								.nullable(),
							stepOptions: z
								.array(
									z.object({
										id: z
											.number()
											.int()
											.describe(
												'Global ID of the Root Cause Analysis step option.',
											),
										label: z.string().describe('Label of the step option.'),
										stepType: z
											.union([
												z.literal('ACTION'),
												z.literal('CAUSE'),
												z.literal('FAILURE'),
												z.literal('PROBLEM_TYPE'),
											])
											.describe(
												'Step type of the Root Cause Analysis step option',
											),
									}),
								)
								.describe('Step options selected for this problem.'),
							notes: z
								.object({
									text: z
										.string()
										.describe('Plain-text representation of the notes.'),
								})
								.nullable()
								.describe('Optional free-text notes for the problem.'),
						}),
					)
					.describe(
						'Problems documented in this report. (expand with query parameter)',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe(
				'The cursor to retrieve the next page of Root Cause Analysis Reports.',
			),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Root Cause Analysis Reports.',
			),
	}),
	'rootCauseAnalysisReports.get': z.object({
		rootCauseAnalysisReport: z.object({
			id: z
				.number()
				.int()
				.describe('Global ID of the Root Cause Analysis report.'),
			organizationId: z
				.number()
				.int()
				.describe('ID of the organization that owns this resource')
				.optional(),
			status: z
				.union([z.literal('DONE'), z.literal('DRAFT')])
				.describe('Status of the Root Cause Analysis report'),
			mainAssetId: z
				.number()
				.int()
				.describe(
					'ID of the asset the Root Cause Analysis report is primarily about.',
				),
			mainAssetStatusId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the asset status that was active on the main asset when the report was created. Null when no status was captured or the status has since been deleted.',
				),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Creation date of the report.'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Last update date of the report. Null for reports that have not been edited.',
				),
			completedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date the report was marked as completed (status transitioned to DONE).',
				),
			incidentStartedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date and time the incident the report covers started.'),
			incidentEndedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe('Date and time the incident the report covers ended.'),
			incidentDuration: z
				.number()
				.int()
				.nullable()
				.describe(
					'Duration of the incident in seconds. Null when either incident date is missing.',
				),
			repairTime: z
				.number()
				.int()
				.nullable()
				.describe('Repair time in seconds.'),
			notes: z
				.object({
					text: z.string().describe('Plain-text representation of the notes.'),
				})
				.nullable()
				.describe('Optional free-text notes for the report.'),
			creatorId: z
				.number()
				.int()
				.describe('ID of the user that created the report.'),
			updaterId: z
				.number()
				.int()
				.nullable()
				.describe(
					'ID of the user that last updated the report. Null for reports that have not been edited.',
				),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date the report was archived. Null when the report is active.',
				),
			relatedAssetIds: z
				.array(z.number().int())
				.describe(
					'IDs of additional assets linked to this report. Excludes the main asset (see `mainAssetId`).',
				),
			workOrderIds: z
				.array(z.number().int())
				.describe('IDs of work orders linked to this report.'),
			mainAsset: z
				.object({
					id: z.number().int().describe('Global ID of the asset'),
					name: z.string(),
					description: z.string().nullable(),
					parentId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the parent asset'),
					criticalityId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the criticality of the asset'),
					locationId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the location where the asset is located'),
					serialNumber: z
						.string()
						.nullable()
						.describe('Serial number of the asset'),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset was created'),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe(
							"Date & time at which the asset was last updated. This doesn't include comments",
						),
					creatorId: z
						.number()
						.int()
						.nullable()
						.describe('ID of the asset creator'),
				})
				.nullable()
				.describe('Asset linked to the element (expand with query parameter)')
				.optional(),
			mainAssetStatus: z
				.object({
					id: z.number().describe('Global ID of the asset status.').optional(),
					customStatus: z
						.object({
							id: z.number().optional(),
							label: z.string(),
							createdAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was created.',
								)
								.optional(),
							updatedAt: z
								.string()
								.datetime({ offset: true })
								.describe(
									'Date & time at which the asset custom status was last updated.',
								)
								.optional(),
							deletedAt: z
								.string()
								.datetime({ offset: true })
								.nullable()
								.describe('Date at which the asset custom status was deleted.')
								.optional(),
							downtimeType: z
								.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
								.nullable()
								.describe(
									'Downtime type on asset custom statuses will always return null. Use downtime type on asset status instead.',
								)
								.optional(),
						})
						.nullable()
						.describe('Custom status assigned to asset.')
						.optional(),
					customStatusId: z
						.number()
						.nullable()
						.describe('Id of the custom status assigned to asset.')
						.optional(),
					status: z
						.union([
							z.literal('IGNORE'),
							z.literal('OFFLINE'),
							z.literal('ONLINE'),
						])
						.describe('Asset status value.')
						.optional(),
					downtimeType: z
						.union([z.literal('PLANNED'), z.literal('UNPLANNED')])
						.nullable()
						.optional(),
					startedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Asset status effective start date.')
						.optional(),
					endedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Asset status effective end date.')
						.optional(),
					description: z.string().nullable().optional(),
					createdAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was created.')
						.optional(),
					updatedAt: z
						.string()
						.datetime({ offset: true })
						.describe('Date & time at which the asset status was last updated.')
						.optional(),
					deletedAt: z
						.string()
						.datetime({ offset: true })
						.nullable()
						.describe('Date & time at which the asset status was deleted.')
						.optional(),
				})
				.nullable()
				.describe(
					'Asset status that was active on the main asset when the report was created. (expand with query parameter)',
				)
				.optional(),
			problems: z
				.array(
					z.object({
						id: z
							.number()
							.int()
							.describe('Global ID of the Root Cause Analysis problem.'),
						category: z
							.object({
								id: z
									.number()
									.int()
									.describe('Global ID of the Root Cause Analysis category.'),
								label: z.string().describe('Label of the category.'),
							})
							.nullable(),
						stepOptions: z
							.array(
								z.object({
									id: z
										.number()
										.int()
										.describe(
											'Global ID of the Root Cause Analysis step option.',
										),
									label: z.string().describe('Label of the step option.'),
									stepType: z
										.union([
											z.literal('ACTION'),
											z.literal('CAUSE'),
											z.literal('FAILURE'),
											z.literal('PROBLEM_TYPE'),
										])
										.describe(
											'Step type of the Root Cause Analysis step option',
										),
								}),
							)
							.describe('Step options selected for this problem.'),
						notes: z
							.object({
								text: z
									.string()
									.describe('Plain-text representation of the notes.'),
							})
							.nullable()
							.describe('Optional free-text notes for the problem.'),
					}),
				)
				.describe(
					'Problems documented in this report. (expand with query parameter)',
				)
				.optional(),
			workOrders: z
				.array(
					z.record(
						z.string(),
						/* `unknown` because OpenAPI permits arbitrary property values. */ z.unknown(),
					),
				)
				.describe(
					'Full work order objects linked to this report. Only available on the single-report endpoint. (expand with query parameter)',
				)
				.optional(),
		}),
	}),
	'rotationSchedules.list': z.object({
		rotationSchedules: z.array(
			z.object({
				id: z
					.number()
					.int()
					.describe(
						"Global ID of the rotation schedule. `0` is an alias addressing the organization's current default rotation: its saved default when it has one, otherwise the virtual default it gets until it saves one of its own. Responses always carry the canonical id, so a request against `0` can come back with a different `id`.",
					),
				organizationId: z
					.number()
					.int()
					.describe('ID of the organization that owns this resource'),
				name: z.string().min(1).max(255),
				startDate: z
					.string()
					.datetime({ offset: true })
					.describe(
						'First day of the rotation (ISO 8601 UTC datetime, RFC 3339 date-time format). The pattern in `days` repeats from this date.',
					),
				days: z
					.array(
						z.object({
							dayIndex: z
								.number()
								.int()
								.min(0)
								.describe(
									'Position of the day in the rotation, starting at 0 on `startDate`',
								),
							dayType: z.union([
								z.literal('WORKING'),
								z.literal('NON_WORKING'),
							]),
							seconds: z
								.number()
								.int()
								.min(0)
								.max(86400)
								.describe(
									'Seconds worked on that day. Always 0 for a `NON_WORKING` day.',
								),
						}),
					)
					.min(1)
					.max(30)
					.describe(
						'The repeating pattern, one entry per day of the cycle, ordered by `dayIndex`.',
					),
				isDefault: z
					.boolean()
					.describe(
						"Whether this is the organization's default rotation, applied to every user without a rotation of their own.",
					),
				sourceTemplatePattern: z
					.string()
					.nullable()
					.describe(
						'Template pattern used to create this rotation in the UI, if one was selected',
					)
					.optional(),
				assignedUsersCount: z
					.number()
					.int()
					.describe(
						'Number of users on this rotation. For the default rotation, every schedulable user not on a rotation of their own. The users themselves are at `GET /rotationschedules/{id}/assignedusers`.',
					),
				createdAt: z.string().datetime({ offset: true }).optional(),
				updatedAt: z.string().datetime({ offset: true }).nullable().optional(),
				archivedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'When the rotation schedule was archived, or `null` while it is active',
					)
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Rotation Schedules.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Rotation Schedules.',
			),
	}),
	'rotationSchedules.create': z.object({
		id: z
			.number()
			.int()
			.describe(
				"Global ID of the rotation schedule. `0` is an alias addressing the organization's current default rotation: its saved default when it has one, otherwise the virtual default it gets until it saves one of its own. Responses always carry the canonical id, so a request against `0` can come back with a different `id`.",
			),
	}),
	'rotationSchedules.get': z.object({
		rotationSchedule: z.object({
			id: z
				.number()
				.int()
				.describe(
					"Global ID of the rotation schedule. `0` is an alias addressing the organization's current default rotation: its saved default when it has one, otherwise the virtual default it gets until it saves one of its own. Responses always carry the canonical id, so a request against `0` can come back with a different `id`.",
				),
			organizationId: z
				.number()
				.int()
				.describe('ID of the organization that owns this resource'),
			name: z.string().min(1).max(255),
			startDate: z
				.string()
				.datetime({ offset: true })
				.describe(
					'First day of the rotation (ISO 8601 UTC datetime, RFC 3339 date-time format). The pattern in `days` repeats from this date.',
				),
			days: z
				.array(
					z.object({
						dayIndex: z
							.number()
							.int()
							.min(0)
							.describe(
								'Position of the day in the rotation, starting at 0 on `startDate`',
							),
						dayType: z.union([z.literal('WORKING'), z.literal('NON_WORKING')]),
						seconds: z
							.number()
							.int()
							.min(0)
							.max(86400)
							.describe(
								'Seconds worked on that day. Always 0 for a `NON_WORKING` day.',
							),
					}),
				)
				.min(1)
				.max(30)
				.describe(
					'The repeating pattern, one entry per day of the cycle, ordered by `dayIndex`.',
				),
			isDefault: z
				.boolean()
				.describe(
					"Whether this is the organization's default rotation, applied to every user without a rotation of their own.",
				),
			sourceTemplatePattern: z
				.string()
				.nullable()
				.describe(
					'Template pattern used to create this rotation in the UI, if one was selected',
				)
				.optional(),
			assignedUsersCount: z
				.number()
				.int()
				.describe(
					'Number of users on this rotation. For the default rotation, every schedulable user not on a rotation of their own. The users themselves are at `GET /rotationschedules/{id}/assignedusers`.',
				),
			createdAt: z.string().datetime({ offset: true }).optional(),
			updatedAt: z.string().datetime({ offset: true }).nullable().optional(),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'When the rotation schedule was archived, or `null` while it is active',
				)
				.optional(),
		}),
	}),
	'rotationSchedules.delete': z.undefined(),
	'rotationSchedules.update': z.object({
		rotationSchedule: z.object({
			id: z
				.number()
				.int()
				.describe(
					"Global ID of the rotation schedule. `0` is an alias addressing the organization's current default rotation: its saved default when it has one, otherwise the virtual default it gets until it saves one of its own. Responses always carry the canonical id, so a request against `0` can come back with a different `id`.",
				),
			organizationId: z
				.number()
				.int()
				.describe('ID of the organization that owns this resource'),
			name: z.string().min(1).max(255),
			startDate: z
				.string()
				.datetime({ offset: true })
				.describe(
					'First day of the rotation (ISO 8601 UTC datetime, RFC 3339 date-time format). The pattern in `days` repeats from this date.',
				),
			days: z
				.array(
					z.object({
						dayIndex: z
							.number()
							.int()
							.min(0)
							.describe(
								'Position of the day in the rotation, starting at 0 on `startDate`',
							),
						dayType: z.union([z.literal('WORKING'), z.literal('NON_WORKING')]),
						seconds: z
							.number()
							.int()
							.min(0)
							.max(86400)
							.describe(
								'Seconds worked on that day. Always 0 for a `NON_WORKING` day.',
							),
					}),
				)
				.min(1)
				.max(30)
				.describe(
					'The repeating pattern, one entry per day of the cycle, ordered by `dayIndex`.',
				),
			isDefault: z
				.boolean()
				.describe(
					"Whether this is the organization's default rotation, applied to every user without a rotation of their own.",
				),
			sourceTemplatePattern: z
				.string()
				.nullable()
				.describe(
					'Template pattern used to create this rotation in the UI, if one was selected',
				)
				.optional(),
			assignedUsersCount: z
				.number()
				.int()
				.describe(
					'Number of users on this rotation. For the default rotation, every schedulable user not on a rotation of their own. The users themselves are at `GET /rotationschedules/{id}/assignedusers`.',
				),
			createdAt: z.string().datetime({ offset: true }).optional(),
			updatedAt: z.string().datetime({ offset: true }).nullable().optional(),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'When the rotation schedule was archived, or `null` while it is active',
				)
				.optional(),
		}),
	}),
	'rotationSchedules.listAssignedUsers': z.object({
		assignedusers: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the user'),
				firstName: z.string(),
				lastName: z.string(),
				email: z.string().nullable().optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Assigned Users.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Assigned Users.',
			),
	}),
	'workRequestPortals.create': z.object({
		id: z.number().int().describe('Global ID of the portal'),
	}),
	'workRequestPortals.list': z.object({
		workRequestPortals: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the portal'),
				title: z.string().describe('Title of the portal'),
				portalUrl: z.string().describe('Url to access the portal'),
				welcomeText: z
					.string()
					.nullable()
					.describe('Description text describing the portal'),
				descriptionPlaceholder: z
					.string()
					.nullable()
					.describe('Placeholder text for the description field'),
				contactInformation: z
					.string()
					.nullable()
					.describe(
						'Contact of the person creating the portal (email or phone number)',
					),
				assetId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the asset related to the portal'),
				locationId: z
					.number()
					.int()
					.nullable()
					.describe('ID of the location where the portal is located'),
				emailOnly: z
					.boolean()
					.nullable()
					.describe(
						'Allow request creation with email only to contact the requester',
					),
				sendEmailNotification: z
					.boolean()
					.nullable()
					.describe(
						'Send email notifications to the portal requesters with status updates on their requests',
					),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe(
				'The cursor to retrieve the next page of Work Request Portals.',
			),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Work Request Portals.',
			),
	}),
	'workRequestPortals.get': z.object({
		workRequestPortal: z.object({
			id: z.number().int().describe('Global ID of the portal'),
			title: z.string().describe('Title of the portal').optional(),
			welcomeText: z
				.string()
				.nullable()
				.describe('Description text describing the portal')
				.optional(),
			descriptionPlaceholder: z
				.string()
				.nullable()
				.describe('Placeholder text for the description field')
				.optional(),
			contactInformation: z
				.string()
				.nullable()
				.describe(
					'Contact of the person creating the portal (email or phone number)',
				)
				.optional(),
			portalUrl: z.string().describe('Url to access the portal').optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the portal is located')
				.optional(),
			assetId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset related to the portal')
				.optional(),
			emailOnly: z
				.boolean()
				.nullable()
				.describe(
					'Allow request creation with email only to contact the requester',
				)
				.optional(),
			sendEmailNotification: z
				.boolean()
				.nullable()
				.describe(
					'Send email notifications to the portal requesters with status updates on their requests',
				)
				.optional(),
		}),
	}),
	'workRequestPortals.update': z.object({
		workRequestPortal: z.object({
			id: z.number().int().describe('Global ID of the portal'),
			title: z.string().describe('Title of the portal'),
			welcomeText: z
				.string()
				.nullable()
				.describe('Description text describing the portal')
				.optional(),
			descriptionPlaceholder: z
				.string()
				.nullable()
				.describe('Placeholder text for the description field')
				.optional(),
			contactInformation: z
				.string()
				.nullable()
				.describe(
					'Contact of the person creating the portal (email or phone number)',
				)
				.optional(),
			portalUrl: z.string().describe('Url to access the portal').optional(),
			locationId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the location where the portal is located')
				.optional(),
			assetId: z
				.number()
				.int()
				.nullable()
				.describe('ID of the asset related to the portal')
				.optional(),
			emailOnly: z
				.boolean()
				.nullable()
				.describe(
					'Allow request creation with email only to contact the requester',
				)
				.optional(),
			sendEmailNotification: z
				.boolean()
				.nullable()
				.describe(
					'Send email notifications to the portal requesters with status updates on their requests',
				)
				.optional(),
		}),
	}),
	'workRequestPortals.delete': z.undefined(),
	'customers.list': z.object({
		customers: z.array(
			z.object({
				id: z.number().int().describe('Global ID of the customer'),
				name: z.string().describe('Name of the customer'),
				description: z
					.string()
					.nullable()
					.describe('Description of the customer'),
				archivedAt: z
					.string()
					.datetime({ offset: true })
					.nullable()
					.describe(
						'Date the customer was archived. Null if the customer is active.',
					),
				createdAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date the customer was created'),
				updatedAt: z
					.string()
					.datetime({ offset: true })
					.describe('Date the customer was last updated'),
				extraFields: z
					.record(z.string(), z.string())
					.describe(
						'Customer custom fields, keyed by field label (expand with query parameter)',
					)
					.optional(),
				organizationId: z
					.number()
					.int()
					.describe('Organization ID when using a multi-organization token')
					.optional(),
			}),
		),
		nextCursor: z
			.string()
			.nullable()
			.describe('The cursor to retrieve the next page of Customers.'),
		nextPageUrl: z
			.string()
			.nullable()
			.describe(
				'Path with query parameters that can be used to retrieve the next page of Customers.',
			),
	}),
	'customers.create': z.object({
		id: z.number().int().describe('Global ID of the customer'),
	}),
	'customers.get': z.object({
		customer: z.object({
			id: z.number().int().describe('Global ID of the customer'),
			name: z.string().describe('Name of the customer'),
			description: z
				.string()
				.nullable()
				.describe('Description of the customer'),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date the customer was archived. Null if the customer is active.',
				),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date the customer was created'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date the customer was last updated'),
			extraFields: z
				.record(z.string(), z.string())
				.describe('Customer custom fields, keyed by field label'),
		}),
	}),
	'customers.update': z.object({
		customer: z.object({
			id: z.number().int().describe('Global ID of the customer'),
			name: z.string().describe('Name of the customer'),
			description: z
				.string()
				.nullable()
				.describe('Description of the customer'),
			archivedAt: z
				.string()
				.datetime({ offset: true })
				.nullable()
				.describe(
					'Date the customer was archived. Null if the customer is active.',
				),
			createdAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date the customer was created'),
			updatedAt: z
				.string()
				.datetime({ offset: true })
				.describe('Date the customer was last updated'),
			extraFields: z
				.record(z.string(), z.string())
				.describe('Customer custom fields, keyed by field label'),
		}),
	}),
} as const;

export type MaintainxEndpointInputs = {
	[K in keyof typeof MaintainxEndpointInputSchemas]: z.infer<
		(typeof MaintainxEndpointInputSchemas)[K]
	>;
};

export type MaintainxEndpointOutputs = {
	[K in keyof typeof MaintainxEndpointOutputSchemas]: z.infer<
		(typeof MaintainxEndpointOutputSchemas)[K]
	>;
};

export type MaintainxRouteKey = keyof typeof MaintainxEndpointInputSchemas;
