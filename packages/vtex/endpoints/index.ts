import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { VTEXContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		VTEXContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid VTEX input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected VTEX response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => v !== '.' && v !== '..' && !/[\x00-\x1f\x7f]/.test(v));

const operations = {
	'catalog.getBrandList': operation(
		'Get brand list',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					isActive: z.boolean().nullish(),
					title: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					imageUrl: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/catalog_system/pvt/brand/list` }),
	),
	'bulkPricing.getBatchErrors': operation(
		'Get batch errors',
		'read',
		z.strictObject({ batchId: segment }),
		z.looseObject({ url: z.string() }),
		(a) => ({
			path: `/api/price-importer/pvt/batches/${encodeURIComponent(a['batchId'])}/errors`,
		}),
	),
	'bulkPricing.getBatchStatus': operation(
		'Get batch status',
		'read',
		z.strictObject({ batchId: segment }),
		z.looseObject({
			batchId: z.string(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			stages: z.array(z.json()).nullish(),
			outputs: z.array(z.string()).nullish(),
			bytesProcessed: z.int().nullish(),
			bytesTotal: z.int().nullish(),
			errorCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/price-importer/pvt/batches/${encodeURIComponent(a['batchId'])}`,
		}),
	),
	'capacity.configureLocationCapacity': operation(
		'Configure location capacity',
		'write',
		z.strictObject({
			locationId: segment,
			code: segment,
			body: z.strictObject({
				capacityType: z.enum(['FIXED', 'UNLIMITED']).optional(),
				capacityUnit: z.enum(['ORDERS', 'ORDER_ITEMS']).optional(),
				fullCapacityAction: z.enum(['PAUSE', 'MOVE_TO_NEXT_SHIFT']).optional(),
				maxIncreasePromise: z
					.strictObject({ amount: z.int().optional() })
					.optional(),
				dayCapacity: z
					.strictObject({
						MONDAY: z.int().optional(),
						TUESDAY: z.int().optional(),
						WEDNESDAY: z.int().optional(),
						THURSDAY: z.int().optional(),
						FRIDAY: z.int().optional(),
						SATURDAY: z.int().optional(),
						SUNDAY: z.int().optional(),
						HOLIDAYS_AND_EXCEPTIONS: z.int().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.int(),
			capacityType: z.string().nullish(),
			capacityUnit: z.string().nullish(),
			fullCapacityAction: z.string().nullish(),
			taskId: z.int().nullish(),
			locationTask: z.json().nullish(),
			capacityShifts: z.array(z.json()).nullish(),
			additionalInfo: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/fulfillment-locations/location/${encodeURIComponent(a['locationId'])}/capacities/${encodeURIComponent(a['code'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'capacity.getLocationsCapacitiesByAccount': operation(
		'Get locations capacities by account',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					locationId: z.string(),
					accountName: z.string().nullish(),
					accountId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/fulfillment-locations/capacity/by-parent-account-name`,
		}),
	),
	'capacity.listLocationCapacities': operation(
		'List location capacities',
		'read',
		z.strictObject({ daysRequested: z.int().optional(), locationId: segment }),
		z.array(
			z
				.looseObject({
					amountPercentage: z.number(),
					capacityLimitAmount: z.int().nullish(),
					capacityUsageAmount: z.int().nullish(),
					startAt: z.string().nullish(),
					endAt: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/fulfillment-locations/locations/${encodeURIComponent(a['locationId'])}/capacities`,
			query: { daysRequested: a['daysRequested'] },
		}),
	),
	'capacity.listLocations': operation(
		'List locations',
		'read',
		z.strictObject({
			page: z.int().optional(),
			pageSize: z.int().optional(),
			status: z.enum(['ACTIVE', 'MANUALLY_PAUSED', 'PAUSED']).optional(),
			search: z.string().optional(),
		}),
		z.looseObject({
			hasNextPage: z.boolean().nullish(),
			data: z.array(z.json()),
		}),
		(a) => ({
			path: `/api/fulfillment-locations/location`,
			query: {
				page: a['page'],
				pageSize: a['pageSize'],
				status: a['status'],
				search: a['search'],
			},
		}),
	),
	'capacity.updateLocationStatus': operation(
		'Update location status',
		'write',
		z.strictObject({
			locationId: segment,
			body: z.strictObject({ status: z.enum(['ACTIVE', 'MANUALLY_PAUSED']) }),
		}),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			timeZone: z.string().nullish(),
			vtexAccountName: z.string().nullish(),
			vtexAccount: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					companyName: z.string().nullish(),
					ownerAccountName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			locationTasks: z.array(z.json()).nullish(),
			address: z
				.looseObject({
					formattedAddress: z.string(),
					country: z.string().nullish(),
					administrativeAreaLevel1: z.string().nullish(),
					administrativeAreaLevel2: z.string().nullish(),
					postalCode: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/fulfillment-locations/locations/${encodeURIComponent(a['locationId'])}/status`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.addExcludedCollectionToProductAssortment': operation(
		'Add excluded collection to product assortment',
		'write',
		z.strictObject({ productAssortmentID: segment, collectionID: segment }),
		z.looseObject({ assortmentId: z.int(), collectionId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/assortment/${encodeURIComponent(a['productAssortmentID'])}/excluded-collections/${encodeURIComponent(a['collectionID'])}`,
			method: 'POST',
		}),
	),
	'catalog.addIncludedCollectionToProductAssortment': operation(
		'Add included collection to product assortment',
		'write',
		z.strictObject({ productAssortmentID: segment, collectionID: segment }),
		z.looseObject({ assortmentId: z.int(), collectionId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/assortment/${encodeURIComponent(a['productAssortmentID'])}/included-collections/${encodeURIComponent(a['collectionID'])}`,
			method: 'POST',
		}),
	),
	'catalog.addSKUToSubcollection': operation(
		'Add SKU to subcollection',
		'write',
		z.strictObject({
			subCollectionId: segment,
			body: z.strictObject({ SkuId: z.int() }),
		}),
		z.looseObject({ SubCollectionId: z.int(), SkuId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}/stockkeepingunit`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.addSimilarCategory': operation(
		'Add similar category',
		'write',
		z.strictObject({ productId: segment, categoryId: segment }),
		z.looseObject({ ProductId: z.int(), StoreId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/similarcategory/${encodeURIComponent(a['categoryId'])}`,
			method: 'POST',
		}),
	),
	'catalog.associateBrandToSubcollection': operation(
		'Associate brand to subcollection',
		'write',
		z.strictObject({
			subCollectionId: segment,
			body: z.strictObject({ BrandId: z.int() }),
		}),
		z.looseObject({ SubCollectionId: z.int(), BrandId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}/brand`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateCategoryToSubcollection': operation(
		'Associate category to subcollection',
		'write',
		z.strictObject({
			subCollectionId: segment,
			body: z.strictObject({ CategoryId: z.int() }),
		}),
		z.looseObject({ SubCollectionId: z.int(), CategoryId: z.int().nullish() }),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}/category`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateProductSpecification': operation(
		'Associate product specification',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				FieldId: z.int(),
				FieldValueId: z.int().optional(),
				Text: z.string().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			FieldId: z.int().nullish(),
			FieldValueId: z.int().nullish(),
			Text: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/specification`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateProductSpecificationUsingSpecificationNameAndGroupName':
		operation(
			'Associate product specification using specification name and group name',
			'write',
			z.strictObject({
				productId: segment,
				body: z.strictObject({
					FieldName: z.string(),
					GroupName: z.string(),
					RootLevelSpecification: z.boolean(),
					FieldValues: z.array(z.string()),
				}),
			}),
			z.array(
				z
					.looseObject({
						Id: z.int(),
						ProductId: z.int().nullish(),
						FieldId: z.int().nullish(),
						FieldValueId: z.int().nullish(),
						Text: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			(a) => ({
				path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/specificationvalue`,
				method: 'PUT',
				body: a.body,
			}),
		),
	'catalog.associateSKUAttachment': operation(
		'Associate SKU attachment',
		'write',
		z.strictObject({
			body: z.strictObject({ AttachmentId: z.int(), SkuId: z.int() }),
		}),
		z.looseObject({
			Id: z.int(),
			AttachmentId: z.int().nullish(),
			SkuId: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuattachment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateSKUService': operation(
		'Associate SKU service',
		'write',
		z.strictObject({
			body: z.strictObject({
				SkuServiceTypeId: z.int(),
				SkuServiceValueId: z.int(),
				SkuId: z.int(),
				Name: z.string(),
				Text: z.string(),
				IsActive: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			SkuServiceValueId: z.int().nullish(),
			SkuId: z.int().nullish(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservice`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateSKUServiceAttachment': operation(
		'Associate SKU service attachment',
		'write',
		z.strictObject({
			body: z.strictObject({
				AttachmentId: z.int(),
				SkuServiceTypeId: z.int(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			AttachmentId: z.int().nullish(),
			SkuServiceTypeId: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicetypeattachment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateSKUSpecification': operation(
		'Associate SKU specification',
		'write',
		z.strictObject({
			skuId: segment,
			body: z.strictObject({
				FieldId: z.int(),
				FieldValueId: z.int().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuId: z.int().nullish(),
			FieldId: z.int().nullish(),
			FieldValueId: z.int().nullish(),
			Text: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/specification`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.associateSKUSpecificationUsingSpecificationNameAndGroupName':
		operation(
			'Associate SKU specification using specification name and group name',
			'write',
			z.strictObject({
				skuId: segment,
				body: z.strictObject({
					FieldName: z.string(),
					GroupName: z.string(),
					RootLevelSpecification: z.boolean(),
					FieldValues: z.array(z.string()),
				}),
			}),
			z.array(
				z
					.looseObject({
						Id: z.int(),
						SkuId: z.int().nullish(),
						FieldId: z.int().nullish(),
						FieldValueId: z.int().nullish(),
						Text: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			(a) => ({
				path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/specificationvalue`,
				method: 'PUT',
				body: a.body,
			}),
		),
	'catalog.copyFilesFromAnSKUToAnotherSKU': operation(
		'Copy files from an SKU to another SKU',
		'write',
		z.strictObject({ skuIdfrom: segment, skuIdto: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ArchiveId: z.int().nullish(),
					SkuId: z.int().nullish(),
					IsMain: z.boolean().nullish(),
					Label: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/copy/${encodeURIComponent(a['skuIdfrom'])}/${encodeURIComponent(a['skuIdto'])}/file`,
			method: 'PUT',
		}),
	),
	'catalog.createAttachment': operation(
		'Create attachment',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				IsRequired: z.boolean(),
				IsActive: z.boolean(),
				Domains: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsRequired: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			Domains: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/attachment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createBrand': operation(
		'Create brand',
		'write',
		z.strictObject({
			body: z.strictObject({
				Id: z.int(),
				Name: z.string(),
				Text: z.string().optional(),
				Keywords: z.string().optional(),
				SiteTitle: z.string().optional(),
				AdWordsRemarketingCode: z.string().optional(),
				LomadeeCampaignCode: z.string().optional(),
				Score: z.int().optional(),
				MenuHome: z.boolean().optional(),
				Active: z.boolean().optional(),
				LinkId: z.string().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			Keywords: z.string().nullish(),
			SiteTitle: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
			MenuHome: z.boolean().nullish(),
			Active: z.boolean().nullish(),
			LinkId: z.string().nullish(),
		}),
		(a) => ({ path: `/api/catalog/pvt/brand`, method: 'POST', body: a.body }),
	),
	'catalog.createCategory': operation(
		'Create category',
		'write',
		z.strictObject({
			body: z.strictObject({
				Id: z.int().optional(),
				Name: z.string(),
				Keywords: z.string(),
				Title: z.string(),
				Description: z.string(),
				AdWordsRemarketingCode: z.string(),
				LomadeeCampaignCode: z.string(),
				FatherCategoryId: z.int(),
				GlobalCategoryId: z.int(),
				ShowInStoreFront: z.boolean(),
				IsActive: z.boolean(),
				ActiveStoreFrontLink: z.boolean(),
				ShowBrandFilter: z.boolean(),
				Score: z.int(),
				StockKeepingUnitSelectionMode: z.enum(['SPECIFICATION', 'LIST']),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			FatherCategoryId: z.int().nullish(),
			Title: z.string().nullish(),
			Description: z.string().nullish(),
			Keywords: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			ShowInStoreFront: z.boolean().nullish(),
			ShowBrandFilter: z.boolean().nullish(),
			ActiveStoreFrontLink: z.boolean().nullish(),
			GlobalCategoryId: z.int().nullish(),
			StockKeepingUnitSelectionMode: z.string().nullish(),
			Score: z.int().nullish(),
			LinkId: z.string().nullish(),
			HasChildren: z.boolean().nullish(),
			TreePath: z.array(z.string()).nullish(),
			TreePathIds: z.array(z.int()).nullish(),
			TreePathLinkIds: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/category`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createCollection': operation(
		'Create collection',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				Description: z.string(),
				Searchable: z.boolean(),
				Highlight: z.boolean(),
				DateFrom: z.string(),
				DateTo: z.string(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Searchable: z.boolean().nullish(),
			Highlight: z.boolean().nullish(),
			DateFrom: z.string().nullish(),
			DateTo: z.string().nullish(),
			TotalProducts: z.int().nullish(),
			Type: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/collection`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createProductAssortment': operation(
		'Create product assortment',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string() }) }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			CreatedAt: z.string().nullish(),
			UpdatedAt: z.string().nullish(),
			IncludedCollections: z.array(z.int()).nullish(),
			ExcludedCollections: z.array(z.int()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/assortment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createProductWithCategoryAndBrand': operation(
		'Create product with category and brand',
		'write',
		z.strictObject({ body: z.record(z.string(), z.json()) }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			DepartmentId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			BrandId: z.int().nullish(),
			LinkId: z.string().nullish(),
			RefId: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
			Description: z.string().nullish(),
			DescriptionShort: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			KeyWords: z.string().nullish(),
			Title: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			TaxCode: z.string().nullish(),
			MetaTagDescription: z.string().nullish(),
			SupplierId: z.int().nullish(),
			ShowWithoutStock: z.boolean().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
		}),
		(a) => ({ path: `/api/catalog/pvt/product`, method: 'POST', body: a.body }),
	),
	'catalog.createSKU': operation(
		'Create SKU',
		'write',
		z.strictObject({
			body: z.strictObject({
				Id: z.int().optional(),
				ProductId: z.int(),
				IsActive: z.boolean().optional(),
				ActivateIfPossible: z.boolean().optional(),
				Name: z.string(),
				RefId: z.string().optional(),
				PackagedHeight: z.number(),
				PackagedLength: z.number(),
				PackagedWidth: z.number(),
				PackagedWeightKg: z.int(),
				Height: z.number().optional(),
				Length: z.number().optional(),
				Width: z.number().optional(),
				WeightKg: z.number().optional(),
				CubicWeight: z.number().optional(),
				IsKit: z.boolean().optional(),
				CreationDate: z.string().optional(),
				RewardValue: z.number().optional(),
				EstimatedDateArrival: z.string().optional(),
				ManufacturerCode: z.string().optional(),
				CommercialConditionId: z.int().optional(),
				MeasurementUnit: z
					.enum([
						'un',
						'kg',
						'g',
						'mg',
						'm',
						'm\u00b2',
						'm\u00b3',
						'cm',
						'cm\u00b2',
						'cm\u00b3',
						'mm',
						'mm\u00b2',
						'mm\u00b3',
						'oz',
						'lb',
						'ft',
						'ft\u00b2',
						'ft\u00b3',
						'in',
						'in\u00b2',
						'in\u00b3',
					])
					.optional(),
				UnitMultiplier: z.number().optional(),
				ModalType: z.string().optional(),
				KitItensSellApart: z.boolean().optional(),
				Videos: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
			ActivateIfPossible: z.boolean().nullish(),
			Name: z.string().nullish(),
			RefId: z.string().nullish(),
			PackagedHeight: z.number().nullish(),
			PackagedLength: z.number().nullish(),
			PackagedWidth: z.number().nullish(),
			PackagedWeightKg: z.int().nullish(),
			Height: z.number().nullish(),
			Length: z.number().nullish(),
			Width: z.number().nullish(),
			WeightKg: z.number().nullish(),
			CubicWeight: z.number().nullish(),
			IsKit: z.boolean().nullish(),
			CreationDate: z.string().nullish(),
			RewardValue: z.number().nullish(),
			EstimatedDateArrival: z.string().nullish(),
			ManufacturerCode: z.string().nullish(),
			CommercialConditionId: z.int().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			ModalType: z.string().nullish(),
			KitItensSellApart: z.boolean().nullish(),
			Videos: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUAttribute': operation(
		'Create SKU attribute',
		'write',
		z.strictObject({
			skuId: segment,
			body: z.strictObject({
				SpecificationName: z.string(),
				SpecificationValue: z.string(),
				IsVisible: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuId: z.int().nullish(),
			SpecificationName: z.string().nullish(),
			SpecificationValue: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attribute`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUComplement': operation(
		'Create SKU complement',
		'write',
		z.strictObject({
			body: z.strictObject({
				ParentSkuId: z.int(),
				SkuId: z.int(),
				ComplementTypeId: z.int(),
			}),
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					ParentSkuId: z.int().nullish(),
					ComplementTypeId: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/skucomplement`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUFile': operation(
		'Create SKU file',
		'write',
		z.strictObject({
			skuId: segment,
			body: z.strictObject({
				IsMain: z.boolean().optional(),
				Label: z.string().optional(),
				Name: z.string(),
				Text: z.string().optional(),
				Url: z.string(),
				Position: z.int().optional(),
			}),
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ArchiveId: z.int().nullish(),
					SkuId: z.int().nullish(),
					Name: z.string().nullish(),
					IsMain: z.boolean().nullish(),
					Text: z.string().nullish(),
					Label: z.string().nullish(),
					Url: z.string().nullish(),
					FileLocation: z.string().nullish(),
					Position: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/file`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUKit': operation(
		'Create SKU kit',
		'write',
		z.strictObject({
			body: z.strictObject({
				StockKeepingUnitParent: z.int(),
				StockKeepingUnitId: z.int(),
				Quantity: z.int(),
				UnitPrice: z.number(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			StockKeepingUnitParent: z.int().nullish(),
			StockKeepingUnitId: z.int().nullish(),
			Quantity: z.int().nullish(),
			UnitPrice: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunitkit`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUServiceType': operation(
		'Create SKU service type',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				IsActive: z.boolean(),
				ShowOnProductFront: z.boolean(),
				ShowOnCartFront: z.boolean(),
				ShowOnAttachmentFront: z.boolean(),
				ShowOnFileUpload: z.boolean(),
				IsGiftCard: z.boolean(),
				IsRequired: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			ShowOnProductFront: z.boolean().nullish(),
			ShowOnCartFront: z.boolean().nullish(),
			ShowOnAttachmentFront: z.boolean().nullish(),
			ShowOnFileUpload: z.boolean().nullish(),
			IsGiftCard: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicetype`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSKUServiceValue': operation(
		'Create SKU service value',
		'write',
		z.strictObject({
			body: z.strictObject({
				SkuServiceTypeId: z.int(),
				Name: z.string(),
				Value: z.number(),
				Cost: z.number(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			Name: z.string().nullish(),
			Value: z.number().nullish(),
			Cost: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicevalue`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSeller': operation(
		'Create seller',
		'write',
		z.strictObject({
			body: z.strictObject({
				SellerId: z.string(),
				Name: z.string(),
				Email: z.string(),
				Description: z.string(),
				ExchangeReturnPolicy: z.string(),
				DeliveryPolicy: z.string(),
				UseHybridPaymentOptions: z.boolean(),
				UserName: z.string(),
				Password: z.string(),
				SecutityPrivacyPolicy: z.string(),
				CNPJ: z.string(),
				CSCIdentification: z.string(),
				ArchiveId: z.int(),
				UrlLogo: z.string(),
				ProductCommissionPercentage: z.number(),
				FreightCommissionPercentage: z.number(),
				CategoryCommissionPercentage: z.string().optional(),
				FulfillmentEndpoint: z.string(),
				CatalogSystemEndpoint: z.string(),
				IsActive: z.boolean(),
				MerchantName: z.string().optional(),
				FulfillmentSellerId: z.int(),
				SellerType: z.int(),
				IsBetterScope: z.boolean(),
				TrustPolicy: z.string().optional(),
			}),
		}),
		z.looseObject({
			SellerId: z.string().nullish(),
			Name: z.string(),
			Email: z.string().nullish(),
			Description: z.string().nullish(),
			ExchangeReturnPolicy: z.string().nullish(),
			DeliveryPolicy: z.string().nullish(),
			UseHybridPaymentOptions: z.boolean().nullish(),
			UserName: z.string().nullish(),
			Password: z.string().nullish(),
			SecutityPrivacyPolicy: z.string().nullish(),
			CNPJ: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			ArchiveId: z.int().nullish(),
			UrlLogo: z.string().nullish(),
			ProductCommissionPercentage: z.number().nullish(),
			FreightCommissionPercentage: z.number().nullish(),
			CategoryCommissionPercentage: z.string().nullish(),
			FulfillmentEndpoint: z.string().nullish(),
			CatalogSystemEndpoint: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			MerchantName: z.string().nullish(),
			FulfillmentSellerId: z.int().nullish(),
			SellerType: z.int().nullish(),
			IsBetterScope: z.boolean().nullish(),
			TrustPolicy: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/seller`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSpecification': operation(
		'Create specification',
		'write',
		z.strictObject({
			body: z.strictObject({
				FieldTypeId: z.int(),
				CategoryId: z.int().optional(),
				FieldGroupId: z.int(),
				Name: z.string(),
				Description: z.string().optional(),
				Position: z.int().optional(),
				IsFilter: z.boolean().optional(),
				IsRequired: z.boolean().optional(),
				IsOnProductDetails: z.boolean().optional(),
				IsStockKeepingUnit: z.boolean().optional(),
				IsWizard: z.boolean().optional(),
				IsActive: z.boolean().optional(),
				IsTopMenuLinkActive: z.boolean().optional(),
				IsSideMenuLinkActive: z.boolean().optional(),
				DefaultValue: z.string().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			FieldTypeId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			FieldGroupId: z.int().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Position: z.int().nullish(),
			IsFilter: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
			IsOnProductDetails: z.boolean().nullish(),
			IsStockKeepingUnit: z.boolean().nullish(),
			IsWizard: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			IsTopMenuLinkActive: z.boolean().nullish(),
			IsSideMenuLinkActive: z.boolean().nullish(),
			DefaultValue: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specification`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSpecificationField': operation(
		'Create specification field',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				CategoryId: z.int(),
				FieldId: z.int(),
				IsActive: z.boolean(),
				IsRequired: z.boolean(),
				FieldTypeId: z.int(),
				FieldValueId: z.int(),
				Description: z.string(),
				IsStockKeepingUnit: z.boolean(),
				IsFilter: z.boolean(),
				IsOnProductDetails: z.boolean(),
				Position: z.int(),
				IsWizard: z.boolean(),
				IsTopMenuLinkActive: z.boolean(),
				IsSideMenuLinkActive: z.boolean(),
				DefaultValue: z.string(),
				FieldGroupId: z.int(),
				FieldGroupName: z.string(),
			}),
		}),
		z.int(),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/field`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSpecificationFieldValue': operation(
		'Create specification field value',
		'write',
		z.strictObject({
			body: z.strictObject({
				FieldId: z.int(),
				Name: z.string(),
				Text: z.string(),
				IsActive: z.boolean(),
				Position: z.int(),
			}),
		}),
		z.looseObject({
			FieldValueId: z.int().nullish(),
			FieldId: z.int().nullish(),
			Name: z.string(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/fieldValue`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSpecificationGroup': operation(
		'Create specification group',
		'write',
		z.strictObject({
			body: z.strictObject({ CategoryId: z.int(), Name: z.string() }),
		}),
		z.looseObject({
			Id: z.int(),
			CategoryId: z.int().nullish(),
			Name: z.string().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specificationgroup`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSpecificationValue': operation(
		'Create specification value',
		'write',
		z.strictObject({
			body: z.strictObject({
				FieldId: z.int(),
				Name: z.string(),
				Text: z.string().optional(),
				IsActive: z.boolean().optional(),
				Position: z.int().optional(),
			}),
		}),
		z.looseObject({
			FieldValueId: z.int().nullish(),
			FieldId: z.int().nullish(),
			Name: z.string(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specificationvalue`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSubcollection': operation(
		'Create subcollection',
		'write',
		z.strictObject({
			body: z.strictObject({
				CollectionId: z.int(),
				Name: z.string(),
				Type: z.string(),
				PreSale: z.boolean(),
				Release: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			CollectionId: z.int().nullish(),
			Name: z.string().nullish(),
			Type: z.string().nullish(),
			PreSale: z.boolean().nullish(),
			Release: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/subcollection`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.createSupplier': operation(
		'Create supplier',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				CorporateName: z.string(),
				StateInscription: z.string(),
				Cnpj: z.string(),
				Phone: z.string(),
				CellPhone: z.string(),
				CorportePhone: z.string(),
				Email: z.string(),
				IsActive: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			CorporateName: z.string().nullish(),
			StateInscription: z.string().nullish(),
			Cnpj: z.string().nullish(),
			Phone: z.string().nullish(),
			CellPhone: z.string().nullish(),
			CorportePhone: z.string().nullish(),
			Email: z.string().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/supplier`,
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.getAllAttachments': operation(
		'Get all attachments',
		'read',
		z.strictObject({}),
		z.looseObject({
			Page: z.int(),
			Size: z.int().nullish(),
			TotalRows: z.int().nullish(),
			TotalPage: z.int().nullish(),
			Data: z.array(z.json()).nullish(),
		}),
		(a) => ({ path: `/api/catalog/pvt/attachments` }),
	),
	'catalog.getAllCommercialConditions': operation(
		'Get all commercial conditions',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Name: z.string().nullish(),
					IsDefault: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/catalog_system/pvt/commercialcondition/list` }),
	),
	'catalog.getAllInactiveCollections': operation(
		'Get all inactive collections',
		'read',
		z.strictObject({}),
		z.array(z.int()),
		(a) => ({ path: `/api/catalog/pvt/collection/inactive` }),
	),
	'catalog.getAllProductAssortments': operation(
		'Get all product assortments',
		'read',
		z.strictObject({
			name: z.string().optional(),
			after: z.int().optional(),
			size: z.int().optional(),
			collectionId: z.int().optional(),
		}),
		z.looseObject({
			TotalRows: z.int(),
			Data: z.array(z.json()).nullish(),
			Size: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/assortment`,
			query: {
				name: a['name'],
				after: a['after'],
				size: a['size'],
				collectionId: a['collectionId'],
			},
		}),
	),
	'catalog.getAllSKUAttributes': operation(
		'Get all SKU attributes',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					SpecificationName: z.string().nullish(),
					SpecificationValue: z.string().nullish(),
					IsVisible: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attribute`,
		}),
	),
	'catalog.getAttachmentByID': operation(
		'Get attachment by ID',
		'read',
		z.strictObject({ attachmentid: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsRequired: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			Domains: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/attachment/${encodeURIComponent(a['attachmentid'])}`,
		}),
	),
	'catalog.getAttachmentTranslation': operation(
		'Get attachment translation',
		'read',
		z.strictObject({ attachmentId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/attachment/${encodeURIComponent(a['attachmentId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getBrandAndContext': operation(
		'Get brand and context',
		'read',
		z.strictObject({ brandId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			Keywords: z.string().nullish(),
			SiteTitle: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
			MenuHome: z.boolean().nullish(),
			Active: z.boolean().nullish(),
			LinkId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/brand/${encodeURIComponent(a['brandId'])}`,
		}),
	),
	'catalog.getBrandByID': operation(
		'Get brand by ID',
		'read',
		z.strictObject({ brandId: segment }),
		z.looseObject({
			id: z.int(),
			name: z.string().nullish(),
			isActive: z.boolean().nullish(),
			title: z.string().nullish(),
			metaTagDescription: z.string().nullish(),
			imageUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/brand/${encodeURIComponent(a['brandId'])}`,
		}),
	),
	'catalog.getBrandTranslation': operation(
		'Get brand translation',
		'read',
		z.strictObject({ brandId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					Text: z.string().nullish(),
					Keywords: z.string().nullish(),
					SiteTitle: z.string().nullish(),
					LinkId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/brand/${encodeURIComponent(a['brandId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getCategoryByID': operation(
		'Get category by ID',
		'read',
		z.strictObject({
			includeTreePath: z.boolean().optional(),
			categoryId: segment,
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			FatherCategoryId: z.int().nullish(),
			Title: z.string().nullish(),
			Description: z.string().nullish(),
			Keywords: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			ShowInStoreFront: z.boolean().nullish(),
			ShowBrandFilter: z.boolean().nullish(),
			ActiveStoreFrontLink: z.boolean().nullish(),
			GlobalCategoryId: z.int().nullish(),
			StockKeepingUnitSelectionMode: z.string().nullish(),
			Score: z.int().nullish(),
			LinkId: z.string().nullish(),
			HasChildren: z.boolean().nullish(),
			TreePath: z.array(z.string()).nullish(),
			TreePathIds: z.array(z.int()).nullish(),
			TreePathLinkIds: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/category/${encodeURIComponent(a['categoryId'])}`,
			query: { includeTreePath: a['includeTreePath'] },
		}),
	),
	'catalog.getCategoryTranslation': operation(
		'Get category translation',
		'read',
		z.strictObject({ categoryId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					Title: z.string().nullish(),
					Description: z.string().nullish(),
					Keywords: z.string().nullish(),
					LinkId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/category/${encodeURIComponent(a['categoryId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getCategoryTree': operation(
		'Get category tree',
		'read',
		z.strictObject({ categoryLevels: segment }),
		z.array(
			z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					hasChildren: z.boolean().nullish(),
					url: z.string().nullish(),
					Title: z.string().nullish(),
					MetaTagDescription: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/category/tree/${encodeURIComponent(a['categoryLevels'])}`,
		}),
	),
	'catalog.getCollectionByID': operation(
		'Get collection by ID',
		'read',
		z.strictObject({ collectionId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Searchable: z.boolean().nullish(),
			Highlight: z.boolean().nullish(),
			DateFrom: z.string().nullish(),
			DateTo: z.string().nullish(),
			TotalProducts: z.int().nullish(),
			Type: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/collection/${encodeURIComponent(a['collectionId'])}`,
		}),
	),
	'catalog.getCollectionTranslation': operation(
		'Get collection translation',
		'read',
		z.strictObject({ collectionId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					Description: z.string().nullish(),
					LinkId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/collection/${encodeURIComponent(a['collectionId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getCommercialCondition': operation(
		'Get commercial condition',
		'read',
		z.strictObject({ commercialConditionId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/commercialcondition/${encodeURIComponent(a['commercialConditionId'])}`,
		}),
	),
	'catalog.getDetailsOfASellerSSKU': operation(
		"Get details of a seller's SKU",
		'read',
		z.strictObject({ sellerId: segment, sellerSkuId: segment }),
		z.looseObject({
			IsPersisted: z.boolean(),
			IsRemoved: z.boolean().nullish(),
			SkuSellerId: z.int().nullish(),
			SellerId: z.string().nullish(),
			StockKeepingUnitId: z.int().nullish(),
			SellerStockKeepingUnitId: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			UpdateDate: z.string().nullish(),
			RequestedUpdateDate: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/skuseller/${encodeURIComponent(a['sellerId'])}/${encodeURIComponent(a['sellerSkuId'])}`,
		}),
	),
	'catalog.getEANBySKUID': operation(
		'Get EAN by SKU ID',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(z.string()),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/ean`,
		}),
	),
	'catalog.getGiftList': operation(
		'Get gift list',
		'read',
		z.strictObject({ listId: segment }),
		z.looseObject({
			giftListId: z.int().nullish(),
			name: z.string(),
			userId: z.string().nullish(),
			fileId: z.int().nullish(),
			giftListTypeId: z.int().nullish(),
			giftListTypeName: z.string().nullish(),
			giftCardId: z.int().nullish(),
			message: z.string().nullish(),
			urlFolder: z.string().nullish(),
			dateCreated: z.string().nullish(),
			profileSystemUserAddressName: z.string().nullish(),
			profileSystemUserId: z.string().nullish(),
			eventDate: z.string().nullish(),
			eventLocation: z.string().nullish(),
			eventCity: z.string().nullish(),
			eventState: z.string().nullish(),
			telemarketingId: z.int().nullish(),
			telemarketingObservation: z.string().nullish(),
			IsPublic: z.boolean().nullish(),
			isActive: z.boolean().nullish(),
			shipsToOwner: z.boolean().nullish(),
			isAddressOk: z.boolean().nullish(),
			version: z.int().nullish(),
			giftCardRechargeSkuId: z.int().nullish(),
			memberNames: z.string().nullish(),
			giftListMembers: z.array(z.json()).nullish(),
			giftListSkuIds: z.array(z.string()).nullish(),
			address: z.string().nullish(),
			fileUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/addon/pvt/giftlist/get/${encodeURIComponent(a['listId'])}`,
		}),
	),
	'catalog.getNonStructuredSpecificationByID': operation(
		'Get non-structured specification by ID',
		'read',
		z.strictObject({ Id: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					SpecificationName: z.string().nullish(),
					SpecificationValue: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/specification/nonstructured/${encodeURIComponent(a['Id'])}`,
		}),
	),
	'catalog.getNonStructuredSpecificationBySKUID': operation(
		'Get non-structured specification by SKU ID',
		'read',
		z.strictObject({ skuId: z.int() }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					SpecificationName: z.string().nullish(),
					SpecificationValue: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/specification/nonstructured`,
			query: { skuId: a['skuId'] },
		}),
	),
	'catalog.getPaginatedBrandList': operation(
		'Get paginated brand list',
		'read',
		z.strictObject({ pageSize: z.int(), page: z.int() }),
		z.looseObject({
			items: z.array(z.json()),
			paging: z
				.looseObject({
					page: z.int(),
					perPage: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/brand/pagedlist`,
			query: { pageSize: a['pageSize'], page: a['page'] },
		}),
	),
	'catalog.getProductAndItsGeneralContext': operation(
		'Get product and its general context',
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			DepartmentId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			BrandId: z.int().nullish(),
			LinkId: z.string().nullish(),
			RefId: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
			Description: z.string().nullish(),
			DescriptionShort: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			KeyWords: z.string().nullish(),
			Title: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			TaxCode: z.string().nullish(),
			MetaTagDescription: z.string().nullish(),
			SupplierId: z.int().nullish(),
			ShowWithoutStock: z.boolean().nullish(),
			ListStoreId: z.array(z.int()).nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/products/productget/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'catalog.getProductAndSKUIDs': operation(
		'Get product and SKU IDs',
		'read',
		z.strictObject({
			categoryId: z.int().optional(),
			_from: z.int().optional(),
			_to: z.int().optional(),
		}),
		z.looseObject({
			data: z.looseObject({}).refine((v) => Object.keys(v).length > 0),
			range: z
				.looseObject({
					total: z.int(),
					from: z.int().nullish(),
					to: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/products/GetProductAndSkuIds`,
			query: { categoryId: a['categoryId'], _from: a['_from'], _to: a['_to'] },
		}),
	),
	'catalog.getProductAssortmentByID': operation(
		'Get product assortment by ID',
		'read',
		z.strictObject({ productAssortmentID: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			CreatedAt: z.string().nullish(),
			UpdatedAt: z.string().nullish(),
			IncludedCollections: z.array(z.int()).nullish(),
			ExcludedCollections: z.array(z.int()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/assortment/${encodeURIComponent(a['productAssortmentID'])}`,
		}),
	),
	'catalog.getProductByID': operation(
		'Get product by ID',
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			DepartmentId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			BrandId: z.int().nullish(),
			LinkId: z.string().nullish(),
			RefId: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
			Description: z.string().nullish(),
			DescriptionShort: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			KeyWords: z.string().nullish(),
			Title: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			TaxCode: z.string().nullish(),
			MetaTagDescription: z.string().nullish(),
			SupplierId: z.int().nullish(),
			ShowWithoutStock: z.boolean().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'catalog.getProductByReferenceID': operation(
		'Get product by reference ID',
		'read',
		z.strictObject({ refId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			DepartmentId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			BrandId: z.int().nullish(),
			LinkId: z.string().nullish(),
			RefId: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
			Description: z.string().nullish(),
			DescriptionShort: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			KeyWords: z.string().nullish(),
			Title: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			TaxCode: z.string().nullish(),
			MetaTagDescription: z.string().nullish(),
			SupplierId: z.int().nullish(),
			ShowWithoutStock: z.boolean().nullish(),
			ListStoreId: z.array(z.int()).nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/products/productgetbyrefid/${encodeURIComponent(a['refId'])}`,
		}),
	),
	'catalog.getProductReviewRateByProductID': operation(
		'Get product review rate by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.number(),
		(a) => ({
			path: `/api/addon/pvt/review/GetProductRate/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'catalog.getProductSSKUsByProductID': operation(
		"Get product's SKUs by product ID",
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({
			productId: z.int().nullish(),
			name: z.string(),
			salesChannel: z.string().nullish(),
			available: z.boolean().nullish(),
			displayMode: z.string().nullish(),
			dimensions: z.array(z.string()).nullish(),
			dimensionsInputType: z.json().nullish(),
			dimensionsMap: z.json().nullish(),
			skus: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pub/products/variations/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'catalog.getProductSpecificationTranslationByProductID': operation(
		'Get product specification translation by product ID',
		'read',
		z.strictObject({
			productId: segment,
			specificationId: segment,
			locale: segment,
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ProductId: z.int().nullish(),
					SpecificationId: z.int().nullish(),
					Locale: z.string().nullish(),
					Value: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/products/${encodeURIComponent(a['productId'])}/specification/${encodeURIComponent(a['specificationId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getProductSpecificationsAndTheirInformationByProductID': operation(
		'Get product specifications and their information by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ProductId: z.int().nullish(),
					FieldId: z.int().nullish(),
					FieldValueId: z.int().nullish(),
					Text: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/specification`,
		}),
	),
	'catalog.getProductSpecificationsByProductID': operation(
		'Get product specifications by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({ Id: z.int(), Name: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pvt/products/${encodeURIComponent(a['productId'])}/specification`,
		}),
	),
	'catalog.getProductTranslationByProductID': operation(
		'Get product translation by product ID',
		'read',
		z.strictObject({ productId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					Description: z.string().nullish(),
					Title: z.string().nullish(),
					MetaTagDescription: z.string().nullish(),
					DescriptionShort: z.string().nullish(),
					Keywords: z.string().nullish(),
					LinkId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getProductsFromACollection': operation(
		'Get products from a collection',
		'read',
		z.strictObject({
			page: z.int().optional(),
			pageSize: z.int().optional(),
			Filter: z.string().optional(),
			Active: z.boolean().optional(),
			Visible: z.boolean().optional(),
			CategoryId: z.int().optional(),
			BrandId: z.int().optional(),
			SupplierId: z.int().optional(),
			SalesChannelId: z.int().optional(),
			ReleaseFrom: z.string().optional(),
			ReleaseTo: z.string().optional(),
			SpecificationProduct: z.string().optional(),
			SpecificationFieldId: z.int().optional(),
			collectionId: segment,
		}),
		z.looseObject({
			Page: z.int(),
			Size: z.int().nullish(),
			TotalRows: z.int().nullish(),
			TotalPage: z.int().nullish(),
			Data: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/collection/${encodeURIComponent(a['collectionId'])}/products`,
			query: {
				page: a['page'],
				pageSize: a['pageSize'],
				Filter: a['Filter'],
				Active: a['Active'],
				Visible: a['Visible'],
				CategoryId: a['CategoryId'],
				BrandId: a['BrandId'],
				SupplierId: a['SupplierId'],
				SalesChannelId: a['SalesChannelId'],
				ReleaseFrom: a['ReleaseFrom'],
				ReleaseTo: a['ReleaseTo'],
				SpecificationProduct: a['SpecificationProduct'],
				SpecificationFieldId: a['SpecificationFieldId'],
			},
		}),
	),
	'catalog.getSKU': operation(
		'Get SKU',
		'read',
		z.strictObject({ skuId: segment }),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
			ActivateIfPossible: z.boolean().nullish(),
			Name: z.string().nullish(),
			RefId: z.string().nullish(),
			PackagedHeight: z.number().nullish(),
			PackagedLength: z.number().nullish(),
			PackagedWidth: z.number().nullish(),
			PackagedWeightKg: z.int().nullish(),
			Height: z.number().nullish(),
			Length: z.number().nullish(),
			Width: z.number().nullish(),
			WeightKg: z.number().nullish(),
			CubicWeight: z.number().nullish(),
			IsKit: z.boolean().nullish(),
			CreationDate: z.string().nullish(),
			RewardValue: z.number().nullish(),
			EstimatedDateArrival: z.string().nullish(),
			ManufacturerCode: z.string().nullish(),
			CommercialConditionId: z.int().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			ModalType: z.string().nullish(),
			KitItensSellApart: z.boolean().nullish(),
			Videos: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}`,
		}),
	),
	'catalog.getSKUAndContext': operation(
		'Get SKU and context',
		'read',
		z.strictObject({ sc: z.int().optional(), skuId: segment }),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			NameComplete: z.string().nullish(),
			ComplementName: z.string().nullish(),
			ProductName: z.string().nullish(),
			ProductDescription: z.string().nullish(),
			ProductRefId: z.string().nullish(),
			TaxCode: z.string().nullish(),
			SkuName: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			IsTransported: z.boolean().nullish(),
			IsInventoried: z.boolean().nullish(),
			IsGiftCardRecharge: z.boolean().nullish(),
			ImageUrl: z.string().nullish(),
			DetailUrl: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			BrandId: z.string().nullish(),
			BrandName: z.string().nullish(),
			Dimension: z
				.looseObject({
					cubicweight: z.number(),
					height: z.number().nullish(),
					length: z.number().nullish(),
					weight: z.number().nullish(),
					width: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			RealDimension: z
				.looseObject({
					realCubicWeight: z.number(),
					realHeight: z.number().nullish(),
					realLength: z.number().nullish(),
					realWeight: z.number().nullish(),
					realWidth: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			ManufacturerCode: z.string().nullish(),
			IsKit: z.boolean().nullish(),
			KitItems: z.array(z.string()).nullish(),
			Services: z.array(z.string()).nullish(),
			Categories: z.array(z.string()).nullish(),
			Attachments: z.array(z.json()).nullish(),
			Collections: z.array(z.string()).nullish(),
			SkuSellers: z.array(z.json()).nullish(),
			SalesChannels: z.array(z.int()).nullish(),
			Images: z.array(z.json()).nullish(),
			SkuSpecifications: z.array(z.json()).nullish(),
			ProductSpecifications: z.array(z.json()).nullish(),
			ProductClustersIds: z.string().nullish(),
			ProductCategoryIds: z.string().nullish(),
			ProductGlobalCategoryId: z.int().nullish(),
			ProductCategories: z.json().nullish(),
			CommercialConditionId: z.int().nullish(),
			RewardValue: z.number().nullish(),
			AlternateIds: z
				.looseObject({ Ean: z.string(), RefId: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			AlternateIdValues: z.array(z.string()).nullish(),
			EstimatedDateArrival: z.string().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			InformationSource: z.string().nullish(),
			ModalType: z.string().nullish(),
			KeyWords: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			ProductIsVisible: z.boolean().nullish(),
			ShowIfNotAvailable: z.boolean().nullish(),
			IsProductActive: z.boolean().nullish(),
			ProductFinalScore: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitbyid/${encodeURIComponent(a['skuId'])}`,
			query: { sc: a['sc'] },
		}),
	),
	'catalog.getSKUAttachmentsBySKUID': operation(
		'Get SKU attachments by SKU ID',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					AttachmentId: z.int().nullish(),
					SkuId: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attachment`,
		}),
	),
	'catalog.getSKUAttributeByID': operation(
		'Get SKU attribute by ID',
		'read',
		z.strictObject({ skuId: segment, skuAttributeId: segment }),
		z.looseObject({
			Id: z.int(),
			SkuId: z.int().nullish(),
			SpecificationName: z.string().nullish(),
			SpecificationValue: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attribute/${encodeURIComponent(a['skuAttributeId'])}`,
		}),
	),
	'catalog.getSKUAttributeTranslationBySKUID': operation(
		'Get SKU attribute translation by SKU ID',
		'read',
		z.strictObject({
			skuId: segment,
			skuAttributeId: segment,
			locale: segment,
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					AttributeName: z.string().nullish(),
					AttributeValue: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attribute/${encodeURIComponent(a['skuAttributeId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSKUByAlternateID': operation(
		'Get SKU by alternate ID',
		'read',
		z.strictObject({ alternateId: segment }),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			NameComplete: z.string().nullish(),
			ComplementName: z.string().nullish(),
			ProductName: z.string().nullish(),
			ProductDescription: z.string().nullish(),
			ProductRefId: z.string().nullish(),
			TaxCode: z.string().nullish(),
			SkuName: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			IsTransported: z.boolean().nullish(),
			IsInventoried: z.boolean().nullish(),
			IsGiftCardRecharge: z.boolean().nullish(),
			ImageUrl: z.string().nullish(),
			DetailUrl: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			BrandId: z.string().nullish(),
			BrandName: z.string().nullish(),
			Dimension: z
				.looseObject({
					cubicweight: z.number(),
					height: z.number().nullish(),
					length: z.number().nullish(),
					weight: z.number().nullish(),
					width: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			RealDimension: z
				.looseObject({
					realCubicWeight: z.number(),
					realHeight: z.number().nullish(),
					realLength: z.number().nullish(),
					realWeight: z.number().nullish(),
					realWidth: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			ManufacturerCode: z.string().nullish(),
			IsKit: z.boolean().nullish(),
			KitItems: z.array(z.string()).nullish(),
			Services: z.array(z.string()).nullish(),
			Categories: z.array(z.string()).nullish(),
			CategoriesFullPath: z.array(z.string()).nullish(),
			Attachments: z.array(z.json()).nullish(),
			Collections: z.array(z.string()).nullish(),
			SkuSellers: z.array(z.json()).nullish(),
			SalesChannels: z.array(z.int()).nullish(),
			Images: z.array(z.json()).nullish(),
			SkuSpecifications: z.array(z.json()).nullish(),
			ProductSpecifications: z.array(z.json()).nullish(),
			ProductClustersIds: z.string().nullish(),
			PositionsInClusters: z.json().nullish(),
			ProductClusterNames: z.json().nullish(),
			ProductClusterHighlights: z.json().nullish(),
			ProductCategoryIds: z.string().nullish(),
			IsDirectCategoryActive: z.boolean().nullish(),
			ProductGlobalCategoryId: z.int().nullish(),
			ProductCategories: z.json().nullish(),
			CommercialConditionId: z.int().nullish(),
			RewardValue: z.number().nullish(),
			AlternateIds: z
				.looseObject({ Ean: z.string(), RefId: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			AlternateIdValues: z.array(z.string()).nullish(),
			EstimatedDateArrival: z.string().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			InformationSource: z.string().nullish(),
			ModalType: z.string().nullish(),
			KeyWords: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			ProductIsVisible: z.boolean().nullish(),
			ShowIfNotAvailable: z.boolean().nullish(),
			IsProductActive: z.boolean().nullish(),
			ProductFinalScore: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/${encodeURIComponent(a['alternateId'])}`,
		}),
	),
	'catalog.getSKUByEAN': operation(
		'Get SKU by EAN',
		'read',
		z.strictObject({ ean: segment }),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			NameComplete: z.string().nullish(),
			ComplementName: z.string().nullish(),
			ProductName: z.string().nullish(),
			ProductDescription: z.string().nullish(),
			ProductRefId: z.string().nullish(),
			TaxCode: z.string().nullish(),
			SkuName: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			IsTransported: z.boolean().nullish(),
			IsInventoried: z.boolean().nullish(),
			IsGiftCardRecharge: z.boolean().nullish(),
			ImageUrl: z.string().nullish(),
			DetailUrl: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			BrandId: z.string().nullish(),
			BrandName: z.string().nullish(),
			Dimension: z
				.looseObject({
					cubicweight: z.number(),
					height: z.number().nullish(),
					length: z.number().nullish(),
					weight: z.number().nullish(),
					width: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			RealDimension: z
				.looseObject({
					realCubicWeight: z.number(),
					realHeight: z.number().nullish(),
					realLength: z.number().nullish(),
					realWeight: z.number().nullish(),
					realWidth: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			ManufacturerCode: z.string().nullish(),
			IsKit: z.boolean().nullish(),
			KitItems: z.array(z.string()).nullish(),
			Services: z.array(z.string()).nullish(),
			Categories: z.array(z.string()).nullish(),
			CategoriesFullPath: z.array(z.string()).nullish(),
			Attachments: z.array(z.json()).nullish(),
			Collections: z.array(z.string()).nullish(),
			SkuSellers: z.array(z.json()).nullish(),
			SalesChannels: z.array(z.int()).nullish(),
			Images: z.array(z.json()).nullish(),
			SkuSpecifications: z.array(z.json()).nullish(),
			ProductSpecifications: z.array(z.json()).nullish(),
			ProductClustersIds: z.string().nullish(),
			PositionsInClusters: z.json().nullish(),
			ProductClusterNames: z.json().nullish(),
			ProductClusterHighlights: z.json().nullish(),
			ProductCategoryIds: z.string().nullish(),
			IsDirectCategoryActive: z.boolean().nullish(),
			ProductGlobalCategoryId: z.int().nullish(),
			ProductCategories: z.json().nullish(),
			CommercialConditionId: z.int().nullish(),
			RewardValue: z.number().nullish(),
			AlternateIds: z
				.looseObject({ Ean: z.string(), RefId: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			AlternateIdValues: z.array(z.string()).nullish(),
			EstimatedDateArrival: z.string().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			InformationSource: z.string().nullish(),
			ModalType: z.string().nullish(),
			KeyWords: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			ProductIsVisible: z.boolean().nullish(),
			ShowIfNotAvailable: z.boolean().nullish(),
			IsProductActive: z.boolean().nullish(),
			ProductFinalScore: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitbyean/${encodeURIComponent(a['ean'])}`,
		}),
	),
	'catalog.getSKUByReferenceID': operation(
		'Get SKU by reference ID',
		'read',
		z.strictObject({ RefId: z.string() }),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
			ActivateIfPossible: z.boolean().nullish(),
			Name: z.string().nullish(),
			RefId: z.string().nullish(),
			Ean: z.string().nullish(),
			PackagedHeight: z.number().nullish(),
			PackagedLength: z.number().nullish(),
			PackagedWidth: z.number().nullish(),
			PackagedWeightKg: z.int().nullish(),
			Height: z.number().nullish(),
			Length: z.number().nullish(),
			Width: z.number().nullish(),
			WeightKg: z.number().nullish(),
			CubicWeight: z.number().nullish(),
			IsKit: z.boolean().nullish(),
			CreationDate: z.string().nullish(),
			RewardValue: z.number().nullish(),
			EstimatedDateArrival: z.string().nullish(),
			ManufacturerCode: z.string().nullish(),
			CommercialConditionId: z.int().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			ModalType: z.string().nullish(),
			KitItensSellApart: z.boolean().nullish(),
			Videos: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit`,
			query: { RefId: a['RefId'] },
		}),
	),
	'catalog.getSKUComplementBySKUComplementID': operation(
		'Get SKU complement by SKU complement ID',
		'read',
		z.strictObject({ skuComplementId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					ParentSkuId: z.int().nullish(),
					ComplementTypeId: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/skucomplement/${encodeURIComponent(a['skuComplementId'])}`,
		}),
	),
	'catalog.getSKUComplementBySKUID': operation(
		'Get SKU complement by SKU ID',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					ParentSkuId: z.int().nullish(),
					ComplementTypeId: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/complement`,
		}),
	),
	'catalog.getSKUComplementsByComplementTypeID': operation(
		'Get SKU complements by complement type ID',
		'read',
		z.strictObject({ skuId: segment, complementTypeId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					ParentSkuId: z.int().nullish(),
					ComplementTypeId: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/complement/${encodeURIComponent(a['complementTypeId'])}`,
		}),
	),
	'catalog.getSKUComplementsByType': operation(
		'Get SKU complements by type',
		'read',
		z.strictObject({ parentSkuId: segment, type: segment }),
		z.looseObject({
			ParentSkuId: z.int(),
			ComplementSkuIds: z.array(z.int()).nullish(),
			Type: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/complements/${encodeURIComponent(a['parentSkuId'])}/${encodeURIComponent(a['type'])}`,
		}),
	),
	'catalog.getSKUFileTranslationBySKUID': operation(
		'Get SKU file translation by SKU ID',
		'read',
		z.strictObject({ skuId: segment, skuFileId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					FileId: z.int().nullish(),
					Locale: z.string().nullish(),
					Label: z.string().nullish(),
					Text: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/file/${encodeURIComponent(a['skuFileId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSKUFiles': operation(
		'Get SKU files',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ArchiveId: z.int().nullish(),
					SkuId: z.int().nullish(),
					Name: z.string().nullish(),
					IsMain: z.boolean().nullish(),
					Text: z.string().nullish(),
					Label: z.string().nullish(),
					Url: z.string().nullish(),
					FileLocation: z.string().nullish(),
					Position: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/file`,
		}),
	),
	'catalog.getSKUIDByReferenceID': operation(
		'Get SKU ID by reference ID',
		'read',
		z.strictObject({ refId: segment }),
		z.string(),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/${encodeURIComponent(a['refId'])}`,
		}),
	),
	'catalog.getSKUKit': operation(
		'Get SKU kit',
		'read',
		z.strictObject({ kitId: segment }),
		z.looseObject({
			Id: z.int(),
			StockKeepingUnitParent: z.int().nullish(),
			StockKeepingUnitId: z.int().nullish(),
			Quantity: z.int().nullish(),
			UnitPrice: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunitkit/${encodeURIComponent(a['kitId'])}`,
		}),
	),
	'catalog.getSKUKitBySKUIDOrParentSKUID': operation(
		'Get SKU kit by SKU ID or parent SKU ID',
		'read',
		z.strictObject({
			skuId: z.int().optional(),
			parentSkuId: z.int().optional(),
		}),
		z.looseObject({
			Id: z.int(),
			StockKeepingUnitParent: z.int().nullish(),
			StockKeepingUnitId: z.int().nullish(),
			Quantity: z.int().nullish(),
			UnitPrice: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunitkit`,
			query: { skuId: a['skuId'], parentSkuId: a['parentSkuId'] },
		}),
	),
	'catalog.getSKUListByProductID': operation(
		'Get SKU list by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					IsPersisted: z.boolean(),
					IsRemoved: z.boolean().nullish(),
					Id: z.int().nullish(),
					ProductId: z.int().nullish(),
					IsActive: z.boolean().nullish(),
					Name: z.string().nullish(),
					Height: z.number().nullish(),
					RealHeight: z.number().nullish(),
					Width: z.number().nullish(),
					RealWidth: z.number().nullish(),
					Length: z.number().nullish(),
					RealLength: z.number().nullish(),
					WeightKg: z.number().nullish(),
					RealWeightKg: z.number().nullish(),
					ModalId: z.int().nullish(),
					RefId: z.string().nullish(),
					CubicWeight: z.number().nullish(),
					IsKit: z.boolean().nullish(),
					IsDynamicKit: z.string().nullish(),
					InternalNote: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitByProductId/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'catalog.getSKUService': operation(
		'Get SKU service',
		'read',
		z.strictObject({ skuServiceId: segment }),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			SkuServiceValueId: z.int().nullish(),
			SkuId: z.int().nullish(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservice/${encodeURIComponent(a['skuServiceId'])}`,
		}),
	),
	'catalog.getSKUServiceTranslation': operation(
		'Get SKU service translation',
		'read',
		z.strictObject({ skuserviceId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					Text: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/skuservice/${encodeURIComponent(a['skuserviceId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSKUServiceType': operation(
		'Get SKU service type',
		'read',
		z.strictObject({ skuServiceTypeId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			ShowOnProductFront: z.boolean().nullish(),
			ShowOnCartFront: z.boolean().nullish(),
			ShowOnAttachmentFront: z.boolean().nullish(),
			ShowOnFileUpload: z.boolean().nullish(),
			IsGiftCard: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicetype/${encodeURIComponent(a['skuServiceTypeId'])}`,
		}),
	),
	'catalog.getSKUServiceTypeTranslation': operation(
		'Get SKU service type translation',
		'read',
		z.strictObject({ skuServiceTypeId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/skuservicetype/${encodeURIComponent(a['skuServiceTypeId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSKUServiceValue': operation(
		'Get SKU service value',
		'read',
		z.strictObject({ skuServiceValueId: segment }),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			Name: z.string().nullish(),
			Value: z.number().nullish(),
			Cost: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicevalue/${encodeURIComponent(a['skuServiceValueId'])}`,
		}),
	),
	'catalog.getSKUServiceValueTranslation': operation(
		'Get SKU service value translation',
		'read',
		z.strictObject({ skuServiceValueId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/skuservicevalue/${encodeURIComponent(a['skuServiceValueId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSKUSpecifications': operation(
		'Get SKU specifications',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					FieldId: z.int().nullish(),
					FieldValueId: z.int().nullish(),
					Text: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/specification`,
		}),
	),
	'catalog.getSKUTranslationBySKUID': operation(
		'Get SKU translation by SKU ID',
		'read',
		z.strictObject({ skuId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					MeasurementUnit: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSalesChannelByID': operation(
		'Get sales channel by ID',
		'read',
		z.strictObject({ salesChannelId: segment }),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			ProductClusterId: z.int().nullish(),
			CountryCode: z.string().nullish(),
			CultureInfo: z.string().nullish(),
			TimeZone: z.string().nullish(),
			CurrencyCode: z.string().nullish(),
			CurrencySymbol: z.string().nullish(),
			CurrencyLocale: z.int().nullish(),
			CurrencyFormatInfo: z
				.looseObject({
					CurrencyDecimalDigits: z.int(),
					CurrencyDecimalSeparator: z.string().nullish(),
					CurrencyGroupSeparator: z.string().nullish(),
					CurrencyGroupSize: z.int().nullish(),
					StartsWithCurrencySymbol: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			Origin: z.string().nullish(),
			Position: z.int().nullish(),
			ConditionRule: z.string().nullish(),
			CurrencyDecimalDigits: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pub/saleschannel/${encodeURIComponent(a['salesChannelId'])}`,
		}),
	),
	'catalog.getSalesChannelByProductID': operation(
		'Get sales channel by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({ ProductId: z.int(), StoreId: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/salespolicy`,
		}),
	),
	'catalog.getSalesChannelList': operation(
		'Get sales channel list',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Name: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					ProductClusterId: z.int().nullish(),
					CountryCode: z.string().nullish(),
					CultureInfo: z.string().nullish(),
					TimeZone: z.string().nullish(),
					CurrencyCode: z.string().nullish(),
					CurrencySymbol: z.string().nullish(),
					CurrencyLocale: z.int().nullish(),
					Origin: z.string().nullish(),
					Position: z.int().nullish(),
					ConditionRule: z.string().nullish(),
					CurrencyDecimalDigits: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/catalog_system/pvt/saleschannel/list` }),
	),
	'catalog.getSellerByID': operation(
		'Get seller by ID',
		'read',
		z.strictObject({ sellerId: segment }),
		z.looseObject({
			SellerId: z.string().nullish(),
			Name: z.string(),
			Email: z.string().nullish(),
			Description: z.string().nullish(),
			ExchangeReturnPolicy: z.string().nullish(),
			DeliveryPolicy: z.string().nullish(),
			UseHybridPaymentOptions: z.boolean().nullish(),
			UserName: z.string().nullish(),
			Password: z.string().nullish(),
			SecutityPrivacyPolicy: z.string().nullish(),
			CNPJ: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			ArchiveId: z.int().nullish(),
			UrlLogo: z.string().nullish(),
			ProductCommissionPercentage: z.number().nullish(),
			FreightCommissionPercentage: z.number().nullish(),
			CategoryCommissionPercentage: z.string().nullish(),
			FulfillmentEndpoint: z.string().nullish(),
			CatalogSystemEndpoint: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			MerchantName: z.string().nullish(),
			FulfillmentSellerId: z.int().nullish(),
			SellerType: z.int().nullish(),
			IsBetterScope: z.boolean().nullish(),
			TrustPolicy: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/seller/${encodeURIComponent(a['sellerId'])}`,
		}),
	),
	'catalog.getSellerByIDGet': operation(
		'Get seller by ID',
		'read',
		z.strictObject({ sellerId: segment }),
		z.looseObject({
			SellerId: z.string().nullish(),
			Name: z.string(),
			Email: z.string().nullish(),
			Description: z.string().nullish(),
			ExchangeReturnPolicy: z.string().nullish(),
			DeliveryPolicy: z.string().nullish(),
			UseHybridPaymentOptions: z.boolean().nullish(),
			UserName: z.string().nullish(),
			Password: z.string().nullish(),
			SecutityPrivacyPolicy: z.string().nullish(),
			CNPJ: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			ArchiveId: z.int().nullish(),
			UrlLogo: z.string().nullish(),
			ProductCommissionPercentage: z.number().nullish(),
			FreightCommissionPercentage: z.number().nullish(),
			CategoryCommissionPercentage: z.string().nullish(),
			FulfillmentEndpoint: z.string().nullish(),
			CatalogSystemEndpoint: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			MerchantName: z.string().nullish(),
			FulfillmentSellerId: z.int().nullish(),
			SellerType: z.int().nullish(),
			IsBetterScope: z.boolean().nullish(),
			TrustPolicy: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/sellers/${encodeURIComponent(a['sellerId'])}`,
		}),
	),
	'catalog.getSellerList': operation(
		'Get seller list',
		'read',
		z.strictObject({
			sc: z.int().optional(),
			sellerType: z.int().optional(),
			isBetterScope: z.boolean().optional(),
		}),
		z.array(
			z
				.looseObject({
					SellerId: z.string(),
					Name: z.string().nullish(),
					Email: z.string().nullish(),
					Description: z.string().nullish(),
					ExchangeReturnPolicy: z.string().nullish(),
					DeliveryPolicy: z.string().nullish(),
					UseHybridPaymentOptions: z.boolean().nullish(),
					UserName: z.string().nullish(),
					Password: z.string().nullish(),
					SecutityPrivacyPolicy: z.string().nullish(),
					CNPJ: z.string().nullish(),
					CSCIdentification: z.string().nullish(),
					ArchiveId: z.int().nullish(),
					UrlLogo: z.string().nullish(),
					ProductCommissionPercentage: z.number().nullish(),
					FreightCommissionPercentage: z.number().nullish(),
					CategoryCommissionPercentage: z.string().nullish(),
					FulfillmentEndpoint: z.string().nullish(),
					CatalogSystemEndpoint: z.string().nullish(),
					IsActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pvt/seller/list`,
			query: {
				sc: a['sc'],
				sellerType: a['sellerType'],
				isBetterScope: a['isBetterScope'],
			},
		}),
	),
	'catalog.getSimilarCategories': operation(
		'Get similar categories',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({ ProductId: z.int(), CategoryId: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}/similarcategory`,
		}),
	),
	'catalog.getSpecificationBySpecificationID': operation(
		'Get specification by specification ID',
		'read',
		z.strictObject({ specificationId: segment }),
		z.looseObject({
			Id: z.int(),
			FieldTypeId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			FieldGroupId: z.int().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Position: z.int().nullish(),
			IsFilter: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
			IsOnProductDetails: z.boolean().nullish(),
			IsStockKeepingUnit: z.boolean().nullish(),
			IsWizard: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			IsTopMenuLinkActive: z.boolean().nullish(),
			IsSideMenuLinkActive: z.boolean().nullish(),
			DefaultValue: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specification/${encodeURIComponent(a['specificationId'])}`,
		}),
	),
	'catalog.getSpecificationField': operation(
		'Get specification field',
		'read',
		z.strictObject({ fieldId: segment }),
		z.looseObject({
			Name: z.string(),
			FieldId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
			FieldTypeId: z.int().nullish(),
			FieldTypeName: z.string().nullish(),
			FieldValueId: z.int().nullish(),
			Description: z.string().nullish(),
			IsStockKeepingUnit: z.boolean().nullish(),
			IsFilter: z.boolean().nullish(),
			IsOnProductDetails: z.boolean().nullish(),
			Position: z.int().nullish(),
			IsWizard: z.boolean().nullish(),
			IsTopMenuLinkActive: z.boolean().nullish(),
			IsSideMenuLinkActive: z.boolean().nullish(),
			DefaultValue: z.string().nullish(),
			FieldGroupId: z.int().nullish(),
			FieldGroupName: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pub/specification/fieldGet/${encodeURIComponent(a['fieldId'])}`,
		}),
	),
	'catalog.getSpecificationFieldValue': operation(
		'Get specification field value',
		'read',
		z.strictObject({ fieldValueId: segment }),
		z.looseObject({
			FieldValueId: z.int().nullish(),
			FieldId: z.int().nullish(),
			Name: z.string(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/fieldValue/${encodeURIComponent(a['fieldValueId'])}`,
		}),
	),
	'catalog.getSpecificationGroup': operation(
		'Get specification group',
		'read',
		z.strictObject({ groupId: segment }),
		z.looseObject({
			CategoryId: z.int().nullish(),
			Id: z.int(),
			Name: z.string().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pub/specification/groupGet/${encodeURIComponent(a['groupId'])}`,
		}),
	),
	'catalog.getSpecificationGroupTranslation': operation(
		'Get specification group translation',
		'read',
		z.strictObject({ specificationGroupId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/specificationgroup/${encodeURIComponent(a['specificationGroupId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSpecificationTranslation': operation(
		'Get specification translation',
		'read',
		z.strictObject({ specificationId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/specification/${encodeURIComponent(a['specificationId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSpecificationValue': operation(
		'Get specification value',
		'read',
		z.strictObject({ specificationValueId: segment }),
		z.looseObject({
			FieldValueId: z.int().nullish(),
			FieldId: z.int().nullish(),
			Name: z.string(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specificationvalue/${encodeURIComponent(a['specificationValueId'])}`,
		}),
	),
	'catalog.getSpecificationValueTranslation': operation(
		'Get specification value translation',
		'read',
		z.strictObject({ valueId: segment, locale: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					Locale: z.string().nullish(),
					Name: z.string().nullish(),
					IsCustomValue: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/specificationvalue/${encodeURIComponent(a['valueId'])}/language/${encodeURIComponent(a['locale'])}`,
		}),
	),
	'catalog.getSpecificationValuesBySpecificationFieldID': operation(
		'Get specification values by specification field ID',
		'read',
		z.strictObject({ fieldId: segment }),
		z.array(
			z
				.looseObject({
					FieldValueId: z.int(),
					Value: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					Position: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/specification/fieldvalue/${encodeURIComponent(a['fieldId'])}`,
		}),
	),
	'catalog.getSpecificationValuesBySubcollectionID': operation(
		'Get specification values by subcollection ID',
		'read',
		z.strictObject({ subCollectionId: segment }),
		z.looseObject({
			Page: z.int(),
			Size: z.int().nullish(),
			TotalRows: z.int().nullish(),
			TotalPage: z.int().nullish(),
			Data: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}/specificationvalue`,
		}),
	),
	'catalog.getSpecificationsByCategoryID': operation(
		'Get specifications by category ID',
		'read',
		z.strictObject({ categoryId: segment }),
		z.array(
			z
				.looseObject({
					Name: z.string(),
					CategoryId: z.int().nullish(),
					FieldId: z.int().nullish(),
					IsActive: z.boolean().nullish(),
					IsStockKeepingUnit: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/specification/field/listByCategoryId/${encodeURIComponent(a['categoryId'])}`,
		}),
	),
	'catalog.getSpecificationsTreeByCategoryID': operation(
		'Get specifications tree by category ID',
		'read',
		z.strictObject({ categoryId: segment }),
		z.array(
			z
				.looseObject({
					Name: z.string(),
					CategoryId: z.int().nullish(),
					FieldId: z.int().nullish(),
					IsActive: z.boolean().nullish(),
					IsStockKeepingUnit: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/specification/field/listTreeByCategoryId/${encodeURIComponent(a['categoryId'])}`,
		}),
	),
	'catalog.getSubcollectionByCollectionID': operation(
		'Get subcollection by collection ID',
		'read',
		z.strictObject({ collectionId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					CollectionId: z.int().nullish(),
					Name: z.string().nullish(),
					Type: z.string().nullish(),
					PreSale: z.boolean().nullish(),
					Release: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/collection/${encodeURIComponent(a['collectionId'])}/subcollection`,
		}),
	),
	'catalog.getSubcollectionBySubcollectionID': operation(
		'Get subcollection by subcollection ID',
		'read',
		z.strictObject({ subCollectionId: segment }),
		z.looseObject({
			Id: z.int(),
			CollectionId: z.int().nullish(),
			Name: z.string().nullish(),
			Type: z.string().nullish(),
			PreSale: z.boolean().nullish(),
			Release: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}`,
		}),
	),
	'catalog.listAllSKUIDs': operation(
		'List all SKU IDs',
		'read',
		z.strictObject({ page: z.int(), pagesize: z.int() }),
		z.array(z.int()),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitids`,
			query: { page: a['page'], pagesize: a['pagesize'] },
		}),
	),
	'catalog.listAllSKUsInASalesChannel': operation(
		'List all SKUs in a sales channel',
		'read',
		z.strictObject({
			sc: z.int(),
			page: z.int().optional(),
			pageSize: z.int().optional(),
			onlyAssigned: z.boolean().optional(),
		}),
		z.array(z.int()),
		(a) => ({
			path: `/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel`,
			query: {
				sc: a['sc'],
				page: a['page'],
				pageSize: a['pageSize'],
				onlyAssigned: a['onlyAssigned'],
			},
		}),
	),
	'catalog.listSpecificationGroupByCategory': operation(
		'List specification group by category',
		'read',
		z.strictObject({ categoryId: segment }),
		z.array(
			z
				.looseObject({
					CategoryId: z.int(),
					Id: z.int().nullish(),
					Name: z.string().nullish(),
					Position: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/groupbycategory/${encodeURIComponent(a['categoryId'])}`,
		}),
	),
	'catalog.updateAttachment': operation(
		'Update attachment',
		'write',
		z.strictObject({
			attachmentid: segment,
			body: z.strictObject({
				Name: z.string(),
				IsRequired: z.boolean(),
				IsActive: z.boolean(),
				Domains: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsRequired: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			Domains: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/attachment/${encodeURIComponent(a['attachmentid'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateBrand': operation(
		'Update brand',
		'write',
		z.strictObject({
			brandId: segment,
			body: z.strictObject({
				Id: z.int(),
				Name: z.string(),
				Text: z.string().optional(),
				Keywords: z.string().optional(),
				SiteTitle: z.string().optional(),
				AdWordsRemarketingCode: z.string().optional(),
				LomadeeCampaignCode: z.string().optional(),
				Score: z.int().optional(),
				MenuHome: z.boolean().optional(),
				Active: z.boolean().optional(),
				LinkId: z.string().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			Keywords: z.string().nullish(),
			SiteTitle: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
			MenuHome: z.boolean().nullish(),
			Active: z.boolean().nullish(),
			LinkId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/brand/${encodeURIComponent(a['brandId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateCategory': operation(
		'Update category',
		'write',
		z.strictObject({
			categoryId: segment,
			body: z.strictObject({
				Name: z.string(),
				Keywords: z.string(),
				Title: z.string(),
				Description: z.string(),
				AdWordsRemarketingCode: z.string(),
				LomadeeCampaignCode: z.string(),
				FatherCategoryId: z.int(),
				GlobalCategoryId: z.int(),
				ShowInStoreFront: z.boolean(),
				IsActive: z.boolean(),
				ActiveStoreFrontLink: z.boolean(),
				ShowBrandFilter: z.boolean(),
				Score: z.int(),
				StockKeepingUnitSelectionMode: z.string(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			FatherCategoryId: z.int().nullish(),
			Title: z.string().nullish(),
			Description: z.string().nullish(),
			Keywords: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			ShowInStoreFront: z.boolean().nullish(),
			ShowBrandFilter: z.boolean().nullish(),
			ActiveStoreFrontLink: z.boolean().nullish(),
			GlobalCategoryId: z.int().nullish(),
			StockKeepingUnitSelectionMode: z.string().nullish(),
			Score: z.int().nullish(),
			LinkId: z.string().nullish(),
			HasChildren: z.boolean().nullish(),
			TreePath: z.array(z.string()).nullish(),
			TreePathIds: z.array(z.int()).nullish(),
			TreePathLinkIds: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/category/${encodeURIComponent(a['categoryId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateCollection': operation(
		'Update collection',
		'write',
		z.strictObject({
			collectionId: segment,
			body: z.strictObject({
				Name: z.string(),
				Searchable: z.boolean(),
				Highlight: z.boolean(),
				DateFrom: z.string(),
				DateTo: z.string(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Searchable: z.boolean().nullish(),
			Highlight: z.boolean().nullish(),
			DateFrom: z.string().nullish(),
			DateTo: z.string().nullish(),
			TotalProducts: z.int().nullish(),
			Type: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/collection/${encodeURIComponent(a['collectionId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateProduct': operation(
		'Update product',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				Name: z.string(),
				DepartmentId: z.int().optional(),
				CategoryId: z.int(),
				BrandId: z.int(),
				LinkId: z.string().optional(),
				RefId: z.string().optional(),
				IsVisible: z.boolean().optional(),
				Description: z.string().optional(),
				DescriptionShort: z.string().optional(),
				ReleaseDate: z.string().optional(),
				KeyWords: z.string().optional(),
				Title: z.string().optional(),
				IsActive: z.boolean().optional(),
				TaxCode: z.string().optional(),
				MetaTagDescription: z.string().optional(),
				SupplierId: z.int().optional(),
				ShowWithoutStock: z.boolean().optional(),
				AdWordsRemarketingCode: z.string().optional(),
				LomadeeCampaignCode: z.string().optional(),
				Score: z.int().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			DepartmentId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			BrandId: z.int().nullish(),
			LinkId: z.string().nullish(),
			RefId: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
			Description: z.string().nullish(),
			DescriptionShort: z.string().nullish(),
			ReleaseDate: z.string().nullish(),
			KeyWords: z.string().nullish(),
			Title: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			TaxCode: z.string().nullish(),
			MetaTagDescription: z.string().nullish(),
			SupplierId: z.int().nullish(),
			ShowWithoutStock: z.boolean().nullish(),
			AdWordsRemarketingCode: z.string().nullish(),
			LomadeeCampaignCode: z.string().nullish(),
			Score: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/product/${encodeURIComponent(a['productId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateProductAssortment': operation(
		'Update product assortment',
		'write',
		z.strictObject({
			productAssortmentID: segment,
			body: z.strictObject({ name: z.string() }),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			CreatedAt: z.string().nullish(),
			UpdatedAt: z.string().nullish(),
			IncludedCollections: z.array(z.int()).nullish(),
			ExcludedCollections: z.array(z.int()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/assortment/${encodeURIComponent(a['productAssortmentID'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKU': operation(
		'Update SKU',
		'write',
		z.strictObject({
			skuId: segment,
			body: z.strictObject({
				ProductId: z.int(),
				IsActive: z.boolean(),
				ActivateIfPossible: z.boolean().optional(),
				Name: z.string(),
				RefId: z.string().optional(),
				PackagedHeight: z.number(),
				PackagedLength: z.number(),
				PackagedWidth: z.number(),
				PackagedWeightKg: z.int(),
				Height: z.number().optional(),
				Length: z.number().optional(),
				Width: z.number().optional(),
				WeightKg: z.number().optional(),
				CubicWeight: z.number().optional(),
				IsKit: z.boolean().optional(),
				CreationDate: z.string().optional(),
				RewardValue: z.number().optional(),
				EstimatedDateArrival: z.string().optional(),
				ManufacturerCode: z.string().optional(),
				CommercialConditionId: z.int().optional(),
				MeasurementUnit: z
					.enum([
						'un',
						'kg',
						'g',
						'mg',
						'm',
						'm\u00b2',
						'm\u00b3',
						'cm',
						'cm\u00b2',
						'cm\u00b3',
						'mm',
						'mm\u00b2',
						'mm\u00b3',
						'oz',
						'lb',
						'ft',
						'ft\u00b2',
						'ft\u00b3',
						'in',
						'in\u00b2',
						'in\u00b3',
					])
					.optional(),
				UnitMultiplier: z.number().optional(),
				ModalType: z.string().optional(),
				KitItensSellApart: z.boolean().optional(),
				Videos: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			ProductId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
			ActivateIfPossible: z.boolean().nullish(),
			Name: z.string().nullish(),
			RefId: z.string().nullish(),
			PackagedHeight: z.number().nullish(),
			PackagedLength: z.number().nullish(),
			PackagedWidth: z.number().nullish(),
			PackagedWeightKg: z.int().nullish(),
			Height: z.number().nullish(),
			Length: z.number().nullish(),
			Width: z.number().nullish(),
			WeightKg: z.number().nullish(),
			CubicWeight: z.number().nullish(),
			IsKit: z.boolean().nullish(),
			CreationDate: z.string().nullish(),
			RewardValue: z.number().nullish(),
			EstimatedDateArrival: z.string().nullish(),
			ManufacturerCode: z.string().nullish(),
			CommercialConditionId: z.int().nullish(),
			MeasurementUnit: z.string().nullish(),
			UnitMultiplier: z.number().nullish(),
			ModalType: z.string().nullish(),
			KitItensSellApart: z.boolean().nullish(),
			Videos: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUAttribute': operation(
		'Update SKU attribute',
		'write',
		z.strictObject({
			skuId: segment,
			skuAttributeId: segment,
			body: z.strictObject({
				SpecificationName: z.string(),
				SpecificationValue: z.string(),
				IsVisible: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuId: z.int().nullish(),
			SpecificationName: z.string().nullish(),
			SpecificationValue: z.string().nullish(),
			IsVisible: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/attribute/${encodeURIComponent(a['skuAttributeId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUFile': operation(
		'Update SKU file',
		'write',
		z.strictObject({
			skuId: segment,
			skuFileId: segment,
			body: z.strictObject({
				IsMain: z.boolean().optional(),
				Label: z.string().optional(),
				Name: z.string(),
				Text: z.string().optional(),
				Url: z.string(),
				Position: z.int().optional(),
			}),
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					ArchiveId: z.int().nullish(),
					SkuId: z.int().nullish(),
					Name: z.string().nullish(),
					IsMain: z.boolean().nullish(),
					Text: z.string().nullish(),
					Label: z.string().nullish(),
					Url: z.string().nullish(),
					FileLocation: z.string().nullish(),
					Position: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/file/${encodeURIComponent(a['skuFileId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUService': operation(
		'Update SKU service',
		'write',
		z.strictObject({
			skuServiceId: segment,
			body: z.strictObject({
				SkuServiceTypeId: z.int(),
				SkuServiceValueId: z.int(),
				SkuId: z.int(),
				Name: z.string(),
				Text: z.string(),
				IsActive: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			SkuServiceValueId: z.int().nullish(),
			SkuId: z.int().nullish(),
			Name: z.string().nullish(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservice/${encodeURIComponent(a['skuServiceId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUServiceType': operation(
		'Update SKU service type',
		'write',
		z.strictObject({
			skuServiceTypeId: segment,
			body: z.strictObject({
				Name: z.string(),
				IsActive: z.boolean(),
				ShowOnProductFront: z.boolean(),
				ShowOnCartFront: z.boolean(),
				ShowOnAttachmentFront: z.boolean(),
				ShowOnFileUpload: z.boolean(),
				IsGiftCard: z.boolean(),
				IsRequired: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			ShowOnProductFront: z.boolean().nullish(),
			ShowOnCartFront: z.boolean().nullish(),
			ShowOnAttachmentFront: z.boolean().nullish(),
			ShowOnFileUpload: z.boolean().nullish(),
			IsGiftCard: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicetype/${encodeURIComponent(a['skuServiceTypeId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUServiceValue': operation(
		'Update SKU service value',
		'write',
		z.strictObject({
			skuServiceValueId: segment,
			body: z.strictObject({
				SkuServiceTypeId: z.int(),
				Name: z.string(),
				Value: z.number(),
				Cost: z.number(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			SkuServiceTypeId: z.int().nullish(),
			Name: z.string().nullish(),
			Value: z.number().nullish(),
			Cost: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/skuservicevalue/${encodeURIComponent(a['skuServiceValueId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSKUSpecification': operation(
		'Update SKU specification',
		'write',
		z.strictObject({
			skuId: segment,
			body: z.strictObject({
				Id: z.int(),
				SkuId: z.int().optional(),
				FieldId: z.int(),
				FieldValueId: z.int(),
				Text: z.string().optional(),
			}),
		}),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SkuId: z.int().nullish(),
					FieldId: z.int().nullish(),
					FieldValueId: z.int().nullish(),
					Text: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog/pvt/stockkeepingunit/${encodeURIComponent(a['skuId'])}/specification`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSeller': operation(
		'Update seller',
		'write',
		z.strictObject({
			body: z.strictObject({
				SellerId: z.string(),
				Name: z.string(),
				Email: z.string(),
				Description: z.string(),
				ExchangeReturnPolicy: z.string(),
				DeliveryPolicy: z.string(),
				UseHybridPaymentOptions: z.boolean(),
				UserName: z.string(),
				Password: z.string(),
				SecutityPrivacyPolicy: z.string(),
				CNPJ: z.string(),
				CSCIdentification: z.string(),
				ArchiveId: z.int(),
				UrlLogo: z.string(),
				ProductCommissionPercentage: z.number(),
				FreightCommissionPercentage: z.number(),
				CategoryCommissionPercentage: z.string().optional(),
				FulfillmentEndpoint: z.string(),
				CatalogSystemEndpoint: z.string(),
				IsActive: z.boolean(),
				MerchantName: z.string().optional(),
				FulfillmentSellerId: z.int(),
				SellerType: z.int(),
				IsBetterScope: z.boolean(),
				TrustPolicy: z.string().optional(),
			}),
		}),
		z.looseObject({
			SellerId: z.string().nullish(),
			Name: z.string(),
			Email: z.string().nullish(),
			Description: z.string().nullish(),
			ExchangeReturnPolicy: z.string().nullish(),
			DeliveryPolicy: z.string().nullish(),
			UseHybridPaymentOptions: z.boolean().nullish(),
			UserName: z.string().nullish(),
			Password: z.string().nullish(),
			SecutityPrivacyPolicy: z.string().nullish(),
			CNPJ: z.string().nullish(),
			CSCIdentification: z.string().nullish(),
			ArchiveId: z.int().nullish(),
			UrlLogo: z.string().nullish(),
			ProductCommissionPercentage: z.number().nullish(),
			FreightCommissionPercentage: z.number().nullish(),
			CategoryCommissionPercentage: z.string().nullish(),
			FulfillmentEndpoint: z.string().nullish(),
			CatalogSystemEndpoint: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			MerchantName: z.string().nullish(),
			FulfillmentSellerId: z.int().nullish(),
			SellerType: z.int().nullish(),
			IsBetterScope: z.boolean().nullish(),
			TrustPolicy: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pvt/seller`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSpecification': operation(
		'Update specification',
		'write',
		z.strictObject({
			specificationId: segment,
			body: z.strictObject({
				FieldTypeId: z.int(),
				CategoryId: z.int(),
				FieldGroupId: z.int(),
				Name: z.string(),
				Description: z.string(),
				Position: z.int(),
				IsFilter: z.boolean(),
				IsRequired: z.boolean(),
				IsOnProductDetails: z.boolean(),
				IsStockKeepingUnit: z.boolean(),
				IsWizard: z.boolean(),
				IsActive: z.boolean(),
				IsTopMenuLinkActive: z.boolean(),
				IsSideMenuLinkActive: z.boolean(),
				DefaultValue: z.string(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			FieldTypeId: z.int().nullish(),
			CategoryId: z.int().nullish(),
			FieldGroupId: z.int().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Position: z.int().nullish(),
			IsFilter: z.boolean().nullish(),
			IsRequired: z.boolean().nullish(),
			IsOnProductDetails: z.boolean().nullish(),
			IsStockKeepingUnit: z.boolean().nullish(),
			IsWizard: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
			IsTopMenuLinkActive: z.boolean().nullish(),
			IsSideMenuLinkActive: z.boolean().nullish(),
			DefaultValue: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specification/${encodeURIComponent(a['specificationId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSpecificationField': operation(
		'Update specification field',
		'write',
		z.strictObject({
			body: z.strictObject({
				Name: z.string(),
				CategoryId: z.int(),
				FieldId: z.int(),
				IsActive: z.boolean(),
				IsRequired: z.boolean(),
				FieldTypeId: z.int(),
				FieldValueId: z.int().optional(),
				Description: z.string(),
				IsStockKeepingUnit: z.boolean(),
				IsFilter: z.boolean(),
				IsOnProductDetails: z.boolean(),
				Position: z.int(),
				IsWizard: z.boolean(),
				IsTopMenuLinkActive: z.boolean(),
				IsSideMenuLinkActive: z.boolean(),
				DefaultValue: z.string(),
				FieldGroupId: z.int(),
				FieldGroupName: z.string(),
			}),
		}),
		z.int(),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/field`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSpecificationFieldValue': operation(
		'Update specification field value',
		'write',
		z.strictObject({
			body: z.strictObject({
				FieldId: z.int(),
				Name: z.string(),
				Text: z.string(),
				IsActive: z.boolean(),
				Position: z.int(),
			}),
		}),
		z.string(),
		(a) => ({
			path: `/api/catalog_system/pvt/specification/fieldValue`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSpecificationGroup': operation(
		'Update specification group',
		'write',
		z.strictObject({
			groupId: segment,
			body: z.strictObject({
				CategoryId: z.int(),
				Id: z.int(),
				Name: z.string(),
				Position: z.int(),
			}),
		}),
		z.looseObject({
			CategoryId: z.int().nullish(),
			Id: z.int(),
			Name: z.string().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specificationgroup/${encodeURIComponent(a['groupId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSpecificationValue': operation(
		'Update specification value',
		'write',
		z.strictObject({
			specificationValueId: segment,
			body: z.strictObject({
				FieldId: z.int(),
				Name: z.string(),
				Text: z.string().optional(),
				IsActive: z.boolean().optional(),
				Position: z.int().optional(),
			}),
		}),
		z.looseObject({
			FieldValueId: z.int().nullish(),
			FieldId: z.int().nullish(),
			Name: z.string(),
			Text: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Position: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/specificationvalue/${encodeURIComponent(a['specificationValueId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSubcollection': operation(
		'Update subcollection',
		'write',
		z.strictObject({
			subCollectionId: segment,
			body: z.strictObject({
				CollectionId: z.int(),
				Name: z.string(),
				Type: z.string(),
				PreSale: z.boolean(),
				Release: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			CollectionId: z.int().nullish(),
			Name: z.string().nullish(),
			Type: z.string().nullish(),
			PreSale: z.boolean().nullish(),
			Release: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.updateSupplier': operation(
		'Update supplier',
		'write',
		z.strictObject({
			supplierId: segment,
			body: z.strictObject({
				Name: z.string(),
				CorporateName: z.string(),
				StateInscription: z.string(),
				Cnpj: z.string(),
				Phone: z.string(),
				CellPhone: z.string(),
				CorportePhone: z.string(),
				Email: z.string(),
				IsActive: z.boolean(),
			}),
		}),
		z.looseObject({
			Id: z.int(),
			Name: z.string().nullish(),
			CorporateName: z.string().nullish(),
			StateInscription: z.string().nullish(),
			Cnpj: z.string().nullish(),
			Phone: z.string().nullish(),
			CellPhone: z.string().nullish(),
			CorportePhone: z.string().nullish(),
			Email: z.string().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/supplier/${encodeURIComponent(a['supplierId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'catalog.useSpecificationValueInSubcollectionByID': operation(
		'Use specification value in subcollection by ID',
		'write',
		z.strictObject({
			subCollectionId: segment,
			body: z.strictObject({
				SubCollectionId: z.int(),
				SpecificationValueId: z.int(),
			}),
		}),
		z.looseObject({
			SubCollectionId: z.int(),
			SpecificationValueId: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/catalog/pvt/subcollection/${encodeURIComponent(a['subCollectionId'])}/specificationvalue`,
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.cartInstallments': operation(
		'Cart installments',
		'read',
		z.strictObject({
			paymentSystem: z.int(),
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
		}),
		z.looseObject({
			bin: z.string(),
			installments: z.array(z.json()).nullish(),
			paymentSystem: z.int().nullish(),
			value: z.int().nullish(),
			paymentName: z.string().nullish(),
			paymentGroupName: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/installments`,
			query: {
				paymentSystem: a['paymentSystem'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'checkout.getAddressByPostalCode': operation(
		'Get address by postal code',
		'read',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			countryCode: segment,
			postalCode: segment,
		}),
		z.looseObject({
			postalCode: z.string(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			country: z.string().nullish(),
			street: z.string().nullish(),
			number: z.string().nullish(),
			neighborhood: z.string().nullish(),
			complement: z.string().nullish(),
			reference: z.string().nullish(),
			geoCoordinates: z.array(z.int()).nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/postal-code/${encodeURIComponent(a['countryCode'])}/${encodeURIComponent(a['postalCode'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
		}),
	),
	'checkout.getCartInformationByID': operation(
		'Get cart information by ID',
		'read',
		z.strictObject({
			refreshOutdatedData: z.boolean().optional(),
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}`,
			query: {
				refreshOutdatedData: a['refreshOutdatedData'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'checkout.getClientProfileByEmail': operation(
		'Get client profile by email',
		'read',
		z.strictObject({
			email: z.string(),
			ensureComplete: z.boolean().optional(),
			individualShippingEstimates: z.boolean().optional(),
		}),
		z.looseObject({
			userProfileId: z.string(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userProfile: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					document: z.string().nullish(),
					documentType: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			isComplete: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/profiles`,
			query: {
				email: a['email'],
				ensureComplete: a['ensureComplete'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'checkout.getCurrentOrCreateANewCart': operation(
		'Get current or create a new cart',
		'read',
		z.strictObject({
			forceNewCart: z.boolean().optional(),
			individualShippingEstimates: z.boolean().optional(),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm`,
			query: {
				forceNewCart: a['forceNewCart'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'checkout.getOrderFormConfiguration': operation(
		'Get order form configuration',
		'read',
		z.strictObject({ individualShippingEstimates: z.boolean().optional() }),
		z.looseObject({
			paymentConfiguration: z
				.looseObject({
					requiresAuthenticationForPreAuthorizedPaymentOption: z.boolean(),
					allowInstallmentsMerge: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			taxConfiguration: z
				.looseObject({
					url: z.string(),
					authorizationHeader: z.string().nullish(),
					appId: z.string().nullish(),
					isMarketplaceResponsibleForTaxes: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			minimumQuantityAccumulatedForItems: z.int().nullish(),
			decimalDigitsPrecision: z.int().nullish(),
			minimumValueAccumulated: z.int().nullish(),
			apps: z.array(z.json()).nullish(),
			allowMultipleDeliveries: z.boolean().nullish(),
			allowManualPrice: z.boolean().nullish(),
			savePersonalDataAsOptIn: z.boolean().nullish(),
			maxNumberOfWhiteLabelSellers: z.int().nullish(),
			maskFirstPurchaseData: z.boolean().nullish(),
			recaptchaValidation: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pvt/configuration/orderForm`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
		}),
	),
	'checkout.getSellersByRegionOrAddress': operation(
		'Get sellers by region or address',
		'read',
		z.strictObject({
			country: z.string(),
			postalCode: z.string().optional(),
			geoCoordinates: z.array(z.number()).optional(),
			individualShippingEstimates: z.boolean().optional(),
			regionId: segment,
		}),
		z.looseObject({ id: z.string(), sellers: z.array(z.json()).nullish() }),
		(a) => ({
			path: `/api/checkout/pub/regions/${encodeURIComponent(a['regionId'])}`,
			query: {
				country: a['country'],
				postalCode: a['postalCode'],
				geoCoordinates: a['geoCoordinates'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'checkout.listPickupPointsByLocation': operation(
		'List pickup points by location',
		'read',
		z.strictObject({
			geoCoordinates: z.string().optional(),
			postalCode: z.string().optional(),
			countryCode: z.string().optional(),
			individualShippingEstimates: z.boolean().optional(),
		}),
		z.looseObject({
			paging: z
				.looseObject({
					page: z.int(),
					pageSize: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			items: z.array(z.json()),
		}),
		(a) => ({
			path: `/api/checkout/pub/pickup-points`,
			query: {
				geoCoordinates: a['geoCoordinates'],
				postalCode: a['postalCode'],
				countryCode: a['countryCode'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
		}),
	),
	'credit.getAccountStatements': operation(
		'Get account statements',
		'read',
		z.strictObject({ creditAccountId: segment }),
		z.looseObject({
			statements: z.array(z.json()),
			currentBalance: z.number().nullish(),
			intervalBalance: z.number().nullish(),
			previousBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/statements`,
		}),
	),
	'credit.retrieveAnAccountByID': operation(
		'Retrieve an account by ID',
		'read',
		z.strictObject({ creditAccountId: segment }),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			document: z.string().nullish(),
			status: z.string().nullish(),
			documentType: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}`,
		}),
	),
	'credit.retrieveInvoiceByID': operation(
		'Retrieve invoice by ID',
		'read',
		z.strictObject({ creditAccountId: segment, invoiceId: segment }),
		z.looseObject({
			id: z.string(),
			friendlyId: z.string().nullish(),
			status: z.string().nullish(),
			value: z.number().nullish(),
			accountId: z.string().nullish(),
			creditValue: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			originalDueDate: z.string().nullish(),
			dueDate: z.string().nullish(),
			installment: z.number().nullish(),
			orderId: z.string().nullish(),
			transactionId: z.string().nullish(),
			numberOfInstallments: z.number().nullish(),
			creditAccountId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/invoices/${encodeURIComponent(a['invoiceId'])}`,
		}),
	),
	'credit.retrieveInvoicesByCustomerCreditAccountID': operation(
		'Retrieve invoices by Customer Credit account ID',
		'read',
		z.strictObject({ creditAccountId: segment }),
		z.looseObject({
			data: z.array(z.json()),
			summary: z
				.looseObject({
					total: z.number(),
					count: z.int().nullish(),
					totalPaid: z.int().nullish(),
					totalCancelled: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/invoices`,
		}),
	),
	'credit.retrieveStoreConfiguration': operation(
		'Retrieve store configuration',
		'read',
		z.strictObject({}),
		z.looseObject({
			dailyInterestRate: z.number(),
			invoicePostponementLimit: z.number().nullish(),
			taxRate: z.number().nullish(),
			maxPostponementDays: z.number().nullish(),
			defaultCreditValue: z.number().nullish(),
			postponementEnabled: z.boolean().nullish(),
			automaticCheckingAccountCreationEnabled: z.boolean().nullish(),
			toleranceEnabled: z.boolean().nullish(),
			myCreditsEnabled: z.boolean().nullish(),
			maxPreAuthorizationGrowthRate: z.number().nullish(),
			notificationsSettings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/api/creditcontrol/storeconfig` }),
	),
	'credit.searchAllAccounts': operation(
		'Search all accounts',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			status: z.enum(['Opened', 'Paid', 'Cancelled']).optional(),
			email: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(z.json()),
			summary: z
				.looseObject({ count: z.int() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts`,
			query: {
				from: a['from'],
				to: a['to'],
				status: a['status'],
				email: a['email'],
			},
		}),
	),
	'credit.searchAllInvoices': operation(
		'Search all invoices',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			createdDateFrom: z.string().optional(),
			createdDateTo: z.string().optional(),
			dueDateFrom: z.string().optional(),
			dueDateTo: z.string().optional(),
			value: z.number().optional(),
			status: z.enum(['Opened', 'Paid', 'Cancelled']).optional(),
			friendlyId: z.string().optional(),
			observation: z.string().optional(),
			creditAccountId: z.string(),
		}),
		z.looseObject({
			data: z.array(z.json()),
			summary: z
				.looseObject({
					total: z.number(),
					count: z.int().nullish(),
					totalPaid: z.number().nullish(),
					totalCancelled: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/invoices`,
			query: {
				from: a['from'],
				to: a['to'],
				createdDateFrom: a['createdDateFrom'],
				createdDateTo: a['createdDateTo'],
				dueDateFrom: a['dueDateFrom'],
				dueDateTo: a['dueDateTo'],
				value: a['value'],
				status: a['status'],
				friendlyId: a['friendlyId'],
				observation: a['observation'],
				creditAccountId: a['creditAccountId'],
			},
		}),
	),
	'delivery.getDeliverySuggestions': operation(
		'Get delivery suggestions',
		'read',
		z.strictObject({
			'products[0].productId': z.string(),
			'products[0].itemId': z.string().optional(),
			deliveryZonesHash: z.string(),
			pickupsHash: z.string().optional(),
		}),
		z.looseObject({ suggestions: z.array(z.json()) }),
		(a) => ({
			path: `/api/delivery-promise-suggestions`,
			query: {
				'products[0].productId': a['products[0].productId'],
				'products[0].itemId': a['products[0].itemId'],
				deliveryZonesHash: a['deliveryZonesHash'],
				pickupsHash: a['pickupsHash'],
			},
		}),
	),
	'delivery.getDeliveryZonesAndPickupPointsHashes': operation(
		'Get delivery zones and pickup points hashes',
		'read',
		z.strictObject({
			body: z.strictObject({
				zipCode: z.string(),
				coordinate: z.strictObject({
					latitude: z.number().optional(),
					longitude: z.number().optional(),
				}),
				country: z.string(),
			}),
		}),
		z.looseObject({
			deliveryZoneIds: z.array(z.string()),
			deliveryZonesHash: z.string().nullish(),
			pickupPointsHash: z.string().nullish(),
			pickupDistances: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/logistics-shipping/zones/_search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'delivery.searchDeliverySuggestions': operation(
		'Search delivery suggestions',
		'read',
		z.strictObject({
			body: z.strictObject({
				products: z.array(z.record(z.string(), z.json())),
				deliveryZonesHash: z.string(),
				pickupsHash: z.string().optional(),
			}),
		}),
		z.looseObject({ suggestions: z.array(z.json()) }),
		(a) => ({
			path: `/api/delivery-promise-suggestions/_search`,
			method: 'POST',
			body: a.body,
		}),
	),
	'delivery.searchDeliveryZones': operation(
		'Search delivery zones',
		'read',
		z.strictObject({
			body: z.strictObject({
				zipCode: z.string(),
				coordinate: z
					.strictObject({
						latitude: z.number().optional(),
						longitude: z.number().optional(),
					})
					.optional(),
				country: z.string(),
			}),
		}),
		z.looseObject({
			deliveryZonesIds: z.array(z.string()),
			deliveryZonesHash: z.string().nullish(),
			countryCode: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/logistics-shipping/delivery-zones/_search/v2`,
			method: 'POST',
			body: a.body,
		}),
	),
	'delivery.searchPickupPoints': operation(
		'Search pickup points',
		'read',
		z.strictObject({
			maxDistance: z.number().optional(),
			body: z.strictObject({
				zipCode: z.string(),
				coordinate: z.strictObject({
					latitude: z.number().optional(),
					longitude: z.number().optional(),
				}),
				country: z.string(),
			}),
		}),
		z.looseObject({
			pickupPointDistances: z.array(z.json()),
			pickupPointsHash: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/logistics-shipping/pickuppoints/_search`,
			query: { maxDistance: a['maxDistance'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'intelligentSearch.getAttemptOfCorrectionOfAMisspelledTerm': operation(
		'Get attempt of correction of a misspelled term',
		'read',
		z.strictObject({
			query: z.string().optional(),
			locale: z.string().optional(),
		}),
		z.looseObject({
			correction: z
				.looseObject({
					misspelled: z.boolean(),
					correction: z.boolean().nullish(),
					text: z.string().nullish(),
					highlighted: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/correction_search`,
			query: { query: a['query'], locale: a['locale'] },
		}),
	),
	'intelligentSearch.getListOfBannersRegisteredForQuery': operation(
		'Get list of banners registered for query',
		'read',
		z.strictObject({
			query: z.string().optional(),
			locale: z.string().optional(),
			facets: segment,
		}),
		z.looseObject({ banners: z.array(z.json()) }),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/banners/${encodeURIComponent(a['facets'])}`,
			query: { query: a['query'], locale: a['locale'] },
		}),
	),
	'intelligentSearch.getListOfProductsForAQuery': operation(
		'Get list of products for a query',
		'read',
		z.strictObject({
			query: z.string().optional(),
			count: z.number().optional(),
			page: z.number().optional(),
			sort: z.string().optional(),
			locale: z.string().optional(),
			hideUnavailableItems: z.boolean().optional(),
			simulationBehavior: z
				.enum(['default', 'skip', 'only1P', 'only3P', 'regionalize1p'])
				.optional(),
			showSponsored: z.boolean().optional(),
			sponsoredCount: z.string().optional(),
			advertisementPlacement: z
				.enum([
					'top_search',
					'middle_search',
					'search_shelf',
					'cart_shelf',
					'plp_shelf',
					'autocomplete',
					'homepage',
				])
				.optional(),
			repeatSponsoredProducts: z.boolean().optional(),
			facets: segment,
		}),
		z.looseObject({
			products: z.array(z.json()),
			recordsFiltered: z.number().nullish(),
			correction: z
				.looseObject({ misspelled: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			fuzzy: z.string().nullish(),
			operator: z.string().nullish(),
			translated: z.boolean().nullish(),
			redirect: z.string().nullish(),
			options: z
				.looseObject({ deliveryPromisesEnabled: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			searchId: z.string().nullish(),
			pagination: z
				.looseObject({ count: z.number(), perPage: z.number().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/product_search/${encodeURIComponent(a['facets'])}`,
			query: {
				query: a['query'],
				count: a['count'],
				page: a['page'],
				sort: a['sort'],
				locale: a['locale'],
				hideUnavailableItems: a['hideUnavailableItems'],
				simulationBehavior: a['simulationBehavior'],
				showSponsored: a['showSponsored'],
				sponsoredCount: a['sponsoredCount'],
				advertisementPlacement: a['advertisementPlacement'],
				repeatSponsoredProducts: a['repeatSponsoredProducts'],
			},
		}),
	),
	'intelligentSearch.getListOfSuggestedTermsAndAttributesSimilarToTheSearchTerm':
		operation(
			'Get list of suggested terms and attributes similar to the search term',
			'read',
			z.strictObject({
				query: z.string().optional(),
				locale: z.string().optional(),
			}),
			z.looseObject({ searches: z.array(z.json()) }),
			(a) => ({
				path: `/api/io/_v/api/intelligent-search/autocomplete_suggestions`,
				query: { query: a['query'], locale: a['locale'] },
			}),
		),
	'intelligentSearch.getListOfSuggestedTermsSimilarToTheSearchTerm': operation(
		'Get list of suggested terms similar to the search term',
		'read',
		z.strictObject({
			query: z.string().optional(),
			locale: z.string().optional(),
		}),
		z.looseObject({ searches: z.array(z.json()) }),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/search_suggestions`,
			query: { query: a['query'], locale: a['locale'] },
		}),
	),
	'intelligentSearch.getListOfThe10MostSearchedTerms': operation(
		'Get list of the 10 most searched terms',
		'read',
		z.strictObject({ locale: z.string().optional() }),
		z.looseObject({ searches: z.array(z.json()) }),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/top_searches`,
			query: { locale: a['locale'] },
		}),
	),
	'intelligentSearch.getListOfThePossibleFacetsForAGivenQuery': operation(
		'Get list of the possible facets for a given query',
		'read',
		z.strictObject({
			query: z.string().optional(),
			locale: z.string().optional(),
			hideUnavailableItems: z.boolean().optional(),
			removeHiddenFacets: z.boolean().optional(),
			facets: segment,
		}),
		z.looseObject({
			facets: z.array(z.json()),
			sampling: z.boolean().nullish(),
			breadcrumb: z.array(z.json()).nullish(),
			queryArgs: z
				.looseObject({ query: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			translated: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/facets/${encodeURIComponent(a['facets'])}`,
			query: {
				query: a['query'],
				locale: a['locale'],
				hideUnavailableItems: a['hideUnavailableItems'],
				removeHiddenFacets: a['removeHiddenFacets'],
			},
		}),
	),
	'intelligentSearch.getPickupPointAvailabilityForDeliveryPromise': operation(
		'Get pickup point availability for Delivery Promise',
		'read',
		z.strictObject({
			query: z.string().optional(),
			locale: z.string().optional(),
			pickupPoint: z.string().optional(),
			an: z.string(),
			coordinates: z.string().optional(),
			'zip-code': z.string().optional(),
			country: z.string().optional(),
			deliveryZonesHash: z.string().optional(),
			pickupPointsHash: z.string().optional(),
			facets: segment,
		}),
		z.looseObject({ pickupPointDistances: z.array(z.json()) }),
		(a) => ({
			path: `/api/io/_v/api/intelligent-search/pickup-point-availability/${encodeURIComponent(a['facets'])}`,
			query: {
				query: a['query'],
				locale: a['locale'],
				pickupPoint: a['pickupPoint'],
				an: a['an'],
				coordinates: a['coordinates'],
				'zip-code': a['zip-code'],
				country: a['country'],
				deliveryZonesHash: a['deliveryZonesHash'],
				pickupPointsHash: a['pickupPointsHash'],
			},
		}),
	),
	'logistics.activateDock': operation(
		'Activate dock',
		'write',
		z.strictObject({ dockId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/docks/${encodeURIComponent(a['dockId'])}/activation`,
			method: 'POST',
			empty: 204,
		}),
	),
	'logistics.addBlockedDeliveryWindows': operation(
		'Add blocked delivery windows',
		'write',
		z.strictObject({ carrierId: segment, body: z.string() }),
		z.boolean(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/carriers/${encodeURIComponent(a['carrierId'])}/adddayofweekblocked`,
			method: 'POST',
			body: a.body,
		}),
	),
	'logistics.calculateSLA': operation(
		'Calculate SLA',
		'read',
		z.strictObject({
			body: z.array(
				z.strictObject({
					items: z.array(z.record(z.string(), z.json())),
					location: z.record(z.string(), z.json()),
					salesChannel: z.string().optional(),
					deliveryChannel: z.string().optional(),
				}),
			),
		}),
		z.array(z.array(z.json())),
		(a) => ({
			path: `/api/logistics/pvt/shipping/calculate`,
			method: 'POST',
			body: a.body,
		}),
	),
	'logistics.createBatchInventoryJob': operation(
		'Create batch inventory job',
		'write',
		z.strictObject({}),
		z.looseObject({
			batchId: z.string(),
			status: z.string().nullish(),
			upload: z
				.looseObject({
					method: z.string(),
					url: z.string().nullish(),
					expiresAt: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/availability/v1/inventory/batch`, method: 'POST' }),
	),
	'logistics.createOrUpdateDock': operation(
		'Create or update dock',
		'write',
		z.strictObject({
			body: z.strictObject({
				id: z.string(),
				name: z.string(),
				priority: z.int(),
				dockTimeFake: z.string(),
				timeFakeOverhead: z.string(),
				salesChannels: z.array(z.string()),
				salesChannel: z.string(),
				freightTableIds: z.array(z.string()),
				wmsEndPoint: z.string(),
				address: z.strictObject({
					postalCode: z.string(),
					country: z.record(z.string(), z.json()),
					city: z.string(),
					state: z.string(),
					neighborhood: z.string(),
					street: z.string(),
					number: z.string(),
					complement: z.string(),
					coordinates: z.array(z.union([z.string(), z.string()])),
				}),
			}),
		}),
		z.boolean(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/docks`,
			method: 'POST',
			body: a.body,
		}),
	),
	'logistics.createOrUpdatePickupPoint': operation(
		'Create or update pickup point',
		'write',
		z.strictObject({
			pickupPointId: segment,
			body: z.strictObject({
				id: z.string(),
				name: z.string(),
				description: z.string(),
				instructions: z.string(),
				formatted_address: z.string(),
				address: z.strictObject({
					postalCode: z.string(),
					country: z.record(z.string(), z.json()),
					city: z.string(),
					state: z.string(),
					neighborhood: z.string(),
					street: z.string(),
					number: z.string(),
					complement: z.string(),
					reference: z.string(),
					location: z.record(z.string(), z.json()),
				}),
				isActive: z.boolean(),
				businessHours: z.array(z.record(z.string(), z.json())),
				tagsLabel: z.array(z.string()),
				isThirdPartyPickup: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			instructions: z.string().nullish(),
			formatted_address: z.string().nullish(),
			address: z
				.looseObject({
					postalCode: z.string(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					neighborhood: z.string().nullish(),
					street: z.string().nullish(),
					number: z.string().nullish(),
					complement: z.string().nullish(),
					reference: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			isActive: z.boolean().nullish(),
			distance: z.number().nullish(),
			seller: z.string().nullish(),
			_sort: z.array(z.number()).nullish(),
			businessHours: z.array(z.json()).nullish(),
			tagsLabel: z.array(z.string()).nullish(),
			pickupHolidays: z.array(z.json()).nullish(),
			isThirdPartyPickup: z.boolean().nullish(),
			accountOwnerName: z.string().nullish(),
			accountOwnerId: z.string().nullish(),
			parentAccountName: z.string().nullish(),
			originalId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/pickuppoints/${encodeURIComponent(a['pickupPointId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'logistics.createOrUpdatePolygon': operation(
		'Create or update polygon',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				geoShape: z.strictObject({
					coordinates: z.array(z.union([z.string(), z.string()])),
				}),
			}),
		}),
		z.string(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/geoshape`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'logistics.createReservation': operation(
		'Create reservation',
		'write',
		z.strictObject({
			body: z.strictObject({
				salesChannel: z.string(),
				lockId: z.string(),
				autorizationExpirationTTL: z.string(),
				deliveryItemOptions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			LastUpdateDateUtc: z.string(),
			SalesChannel: z.string().nullish(),
			LockId: z.string().nullish(),
			ReservationDateUtc: z.string().nullish(),
			MaximumConfirmationDateUtc: z.string().nullish(),
			Status: z.int().nullish(),
			SlaRequest: z.array(z.json()).nullish(),
			PickupPointItemOptions: z.string().nullish(),
			CanceledDateUtc: z.string().nullish(),
			AuthorizedDateUtc: z.string().nullish(),
			ConfirmedDateUtc: z.string().nullish(),
			Errors: z.array(z.string()).nullish(),
			IsSucess: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/inventory/reservations`,
			method: 'POST',
			body: a.body,
		}),
	),
	'logistics.getBatchInventoryErrors': operation(
		'Get batch inventory errors',
		'read',
		z.strictObject({ batchId: segment }),
		z.looseObject({
			batchId: z.string(),
			downloadUrl: z.string().nullish(),
			errorCount: z.int().nullish(),
		}),
		(a) => ({
			path: `/availability/v1/inventory/batch/${encodeURIComponent(a['batchId'])}/errors`,
		}),
	),
	'logistics.getBatchInventoryStatus': operation(
		'Get batch inventory status',
		'read',
		z.strictObject({ batchId: segment }),
		z.looseObject({
			batchId: z.string(),
			status: z.string().nullish(),
			rowCount: z.int().nullish(),
			processedCount: z.int().nullish(),
			errorCount: z.int().nullish(),
			amountCompleted: z.int().nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			stages: z
				.looseObject({
					ingestedChunks: z.int(),
					classifiedChunks: z.int().nullish(),
					processedChunks: z.int().nullish(),
					notifiedChunks: z.int().nullish(),
					totalChunks: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			summary: z
				.looseObject({
					insertCount: z.int(),
					updateCount: z.int().nullish(),
					noopCount: z.int().nullish(),
					conflictCount: z.int().nullish(),
					skippedDueApiUpdateCount: z.int().nullish(),
					perItemRoutedCount: z.int().nullish(),
					dlqEventsCount: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/availability/v1/inventory/batch/${encodeURIComponent(a['batchId'])}/status`,
		}),
	),
	'logistics.getCapacityReservationUsageByWindow': operation(
		'Get capacity reservation usage by window',
		'read',
		z.strictObject({
			capacityType: segment,
			shippingPolicyId: segment,
			windowDay: segment,
			windowStartTime: segment,
			windowEndTime: segment,
		}),
		z.looseObject({
			id: z.string(),
			resourceId: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			ownMaxCapacity: z.number().nullish(),
			resourceMaxCapacity: z.number().nullish(),
			reservedValue: z.number().nullish(),
			reservations: z.array(z.json()).nullish(),
			log: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/logistics-capacity/resources/carrier@${encodeURIComponent(a['capacityType'])}@${encodeURIComponent(a['shippingPolicyId'])}/time-frames/${encodeURIComponent(a['windowDay'])}F${encodeURIComponent(a['windowStartTime'])}T${encodeURIComponent(a['windowEndTime'])}`,
		}),
	),
	'logistics.getPickupPointSearchRadius': operation(
		'Get pickup point search radius',
		'read',
		z.strictObject({}),
		z.looseObject({ minDistanceToShippingAddress: z.number() }),
		(a) => ({ path: `/api/logistics/pvt/configuration/pickup-points/radius` }),
	),
	'logistics.getWeightRangeConfiguration': operation(
		'Get weight range configuration',
		'read',
		z.strictObject({}),
		z.looseObject({ alwaysRespectWeightRange: z.boolean() }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/always-respect-weight-range`,
		}),
	),
	'logistics.listAllDocks': operation(
		'List all docks',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					storeId: z.string(),
					id: z.string().nullish(),
					name: z.string().nullish(),
					priority: z.int().nullish(),
					dockTimeFake: z.string().nullish(),
					timeFakeOverhead: z.string().nullish(),
					salesChannel: z.string().nullish(),
					wmsEndPoint: z.string().nullish(),
					isActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/logistics/pvt/configuration/docks` }),
	),
	'logistics.listAllWarehouses': operation(
		'List all warehouses',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					priority: z.int().nullish(),
					isActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/logistics/pvt/configuration/warehouses` }),
	),
	'logistics.listDockByID': operation(
		'List dock by ID',
		'read',
		z.strictObject({ dockId: segment }),
		z.looseObject({
			pickupStoreInfo: z
				.looseObject({
					isPickupStore: z.boolean(),
					storeId: z.string().nullish(),
					friendlyName: z.string().nullish(),
					additionalInfo: z.string().nullish(),
					dockId: z.string().nullish(),
					distance: z.number().nullish(),
					businessHours: z.string().nullish(),
					pickupHolidays: z.string().nullish(),
					sellerId: z.string().nullish(),
					isThirdPartyPickup: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			storeId: z.string().nullish(),
			pickupInStoreInfo: z
				.looseObject({
					isActice: z.boolean(),
					additionalInfo: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			deliveryFromStoreInfo: z
				.looseObject({
					isActice: z.boolean(),
					deliveryRadius: z.number().nullish(),
					deliveryFee: z.number().nullish(),
					deliveryTime: z.string().nullish(),
					maximumWeight: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			address: z
				.looseObject({
					postalCode: z.string(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					neighborhood: z.string().nullish(),
					street: z.string().nullish(),
					number: z.string().nullish(),
					complement: z.string().nullish(),
					reference: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			location: z
				.looseObject({ zipCode: z.string(), country: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingRatesProviders: z.array(z.string()).nullish(),
			deliveryAgreementsIds: z.array(z.string()).nullish(),
			id: z.string(),
			name: z.string().nullish(),
			priority: z.int().nullish(),
			dockTimeFake: z.string().nullish(),
			timeFakeOverhead: z.string().nullish(),
			salesChannels: z.array(z.string()).nullish(),
			salesChannel: z.string().nullish(),
			freightTableIds: z.array(z.string()).nullish(),
			wmsEndPoint: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/docks/${encodeURIComponent(a['dockId'])}`,
		}),
	),
	'logistics.listFreightValues': operation(
		'List freight values',
		'read',
		z.strictObject({ carrierId: segment, postalcode: segment }),
		z.array(
			z
				.looseObject({
					zipCodeStart: z.string(),
					zipCodeEnd: z.string().nullish(),
					weightStart: z.number().nullish(),
					weightEnd: z.number().nullish(),
					absoluteMoneyCost: z.number().nullish(),
					pricePercent: z.number().nullish(),
					pricePercentByWeight: z.number().nullish(),
					maxVolume: z.number().nullish(),
					timeCost: z.string().nullish(),
					country: z.string().nullish(),
					operationType: z.int().nullish(),
					polygon: z.string().nullish(),
					minimumValueInsurance: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/configuration/freights/${encodeURIComponent(a['carrierId'])}/${encodeURIComponent(a['postalcode'])}/values`,
		}),
	),
	'logistics.listInventoryBySKU': operation(
		'List inventory by SKU',
		'read',
		z.strictObject({ skuId: segment }),
		z.looseObject({ skuId: z.string(), balance: z.array(z.json()).nullish() }),
		(a) => ({
			path: `/api/logistics/pvt/inventory/skus/${encodeURIComponent(a['skuId'])}`,
		}),
	),
	'logistics.listInventoryBySKUPerWarehouse': operation(
		'List inventory by SKU per warehouse',
		'read',
		z.strictObject({ skuId: segment, warehouseId: segment }),
		z.array(
			z
				.looseObject({
					skuId: z.string(),
					warehouseId: z.string().nullish(),
					dockId: z.string().nullish(),
					totalQuantity: z.int().nullish(),
					reservedQuantity: z.int().nullish(),
					availableQuantity: z.int().nullish(),
					isUnlimited: z.boolean().nullish(),
					timeToRefill: z.string().nullish(),
					dateOfSupplyUtc: z.string().nullish(),
					keepSellingAfterExpiration: z.boolean().nullish(),
					transfer: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
		}),
	),
	'logistics.listInventoryPerDock': operation(
		'List inventory per dock',
		'read',
		z.strictObject({ skuId: segment, dockId: segment }),
		z.array(
			z
				.looseObject({
					skuId: z.string(),
					warehouseId: z.string().nullish(),
					dockId: z.string().nullish(),
					totalQuantity: z.int().nullish(),
					reservedQuantity: z.int().nullish(),
					availableQuantity: z.int().nullish(),
					isUnlimited: z.boolean().nullish(),
					timeToRefill: z.string().nullish(),
					dateOfSupplyUtc: z.string().nullish(),
					keepSellingAfterExpiration: z.boolean().nullish(),
					transfer: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/docks/${encodeURIComponent(a['dockId'])}`,
		}),
	),
	'logistics.listInventoryPerDockAndWarehouse': operation(
		'List inventory per dock and warehouse',
		'read',
		z.strictObject({ skuId: segment, dockId: segment, warehouseId: segment }),
		z.array(
			z
				.looseObject({
					skuId: z.string(),
					warehouseId: z.string().nullish(),
					dockId: z.string().nullish(),
					totalQuantity: z.int().nullish(),
					reservedQuantity: z.int().nullish(),
					availableQuantity: z.int().nullish(),
					isUnlimited: z.boolean().nullish(),
					timeToRefill: z.string().nullish(),
					dateOfSupplyUtc: z.string().nullish(),
					keepSellingAfterExpiration: z.boolean().nullish(),
					transfer: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/docks/${encodeURIComponent(a['dockId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
		}),
	),
	'logistics.listInventoryWithDispatchedReservations': operation(
		'List inventory with dispatched reservations',
		'read',
		z.strictObject({ itemId: segment, warehouseId: segment }),
		z.array(
			z
				.looseObject({
					skuId: z.string(),
					warehouseId: z.string().nullish(),
					quantity: z.int().nullish(),
					isUnlimitedQuantity: z.boolean().nullish(),
					totalReservedQuantity: z.int().nullish(),
					dispatchedReservationsQuantity: z.int().nullish(),
					availableQuantity: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['itemId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/dispatched`,
		}),
	),
	'logistics.listPagedPickupPoints': operation(
		'List paged pickup points',
		'read',
		z.strictObject({
			page: z.int().optional(),
			pageSize: z.int().optional(),
			keyword: z.string().optional(),
			isActive: z.boolean().optional(),
		}),
		z.looseObject({
			items: z.array(z.json()),
			paging: z
				.looseObject({
					page: z.int(),
					perPage: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/pickuppoints/_search`,
			query: {
				page: a['page'],
				pageSize: a['pageSize'],
				keyword: a['keyword'],
				isActive: a['isActive'],
			},
		}),
	),
	'logistics.listPagedPolygons': operation(
		'List paged polygons',
		'read',
		z.strictObject({ page: z.int().optional(), perPage: z.int().optional() }),
		z.looseObject({
			items: z.array(z.string()),
			paging: z
				.looseObject({
					page: z.int(),
					perPage: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/geoshape`,
			query: { page: a['page'], perPage: a['perPage'] },
		}),
	),
	'logistics.listPickupPointByID': operation(
		'List pickup point by ID',
		'read',
		z.strictObject({ pickupPointId: segment }),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			instructions: z.string().nullish(),
			formatted_address: z.string().nullish(),
			address: z
				.looseObject({
					postalCode: z.string(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					neighborhood: z.string().nullish(),
					street: z.string().nullish(),
					number: z.string().nullish(),
					complement: z.string().nullish(),
					reference: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			isActive: z.boolean().nullish(),
			distance: z.number().nullish(),
			seller: z.string().nullish(),
			_sort: z.array(z.number()).nullish(),
			businessHours: z.array(z.json()).nullish(),
			tagsLabel: z.array(z.string()).nullish(),
			pickupHolidays: z.array(z.json()).nullish(),
			isThirdPartyPickup: z.boolean().nullish(),
			accountOwnerName: z.string().nullish(),
			accountOwnerId: z.string().nullish(),
			parentAccountName: z.string().nullish(),
			originalId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/pickuppoints/${encodeURIComponent(a['pickupPointId'])}`,
		}),
	),
	'logistics.listPickupPoints': operation(
		'List pickup points',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					instructions: z.string().nullish(),
					formatted_address: z.string().nullish(),
					isActive: z.boolean().nullish(),
					distance: z.number().nullish(),
					seller: z.string().nullish(),
					isThirdPartyPickup: z.boolean().nullish(),
					accountOwnerName: z.string().nullish(),
					accountOwnerId: z.string().nullish(),
					parentAccountName: z.string().nullish(),
					originalId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/logistics/pvt/configuration/pickuppoints` }),
	),
	'logistics.listPolygonByID': operation(
		'List polygon by ID',
		'read',
		z.strictObject({ polygonName: segment }),
		z.looseObject({
			isActive: z.boolean().nullish(),
			name: z.string(),
			geoShape: z
				.looseObject({ type: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/geoshape/${encodeURIComponent(a['polygonName'])}`,
		}),
	),
	'logistics.listReservationByID': operation(
		'List reservation by ID',
		'read',
		z.strictObject({ reservationId: segment }),
		z.looseObject({
			LastUpdateDateUtc: z.string(),
			SalesChannel: z.string().nullish(),
			LockId: z.string().nullish(),
			ReservationDateUtc: z.string().nullish(),
			MaximumConfirmationDateUtc: z.string().nullish(),
			Status: z.int().nullish(),
			SlaRequest: z.array(z.json()).nullish(),
			CanceledDateUtc: z.string().nullish(),
			AuthorizedDateUtc: z.string().nullish(),
			ConfirmedDateUtc: z.string().nullish(),
			Errors: z.array(z.string()).nullish(),
			IsSucess: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/inventory/reservations/${encodeURIComponent(a['reservationId'])}`,
		}),
	),
	'logistics.listShippingPolicies': operation(
		'List shipping policies',
		'read',
		z.strictObject({ page: z.int().optional(), perPage: z.int().optional() }),
		z.looseObject({
			items: z.array(z.json()),
			paging: z
				.looseObject({
					page: z.int(),
					perPage: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/shipping-policies`,
			query: { page: a['page'], perPage: a['perPage'] },
		}),
	),
	'logistics.listSupplyLots': operation(
		'List supply lots',
		'read',
		z.strictObject({ skuId: segment, warehouseId: segment }),
		z.array(
			z
				.looseObject({
					skuId: z.string(),
					warehouseId: z.string().nullish(),
					dockId: z.string().nullish(),
					totalQuantity: z.int().nullish(),
					reservedQuantity: z.int().nullish(),
					availableQuantity: z.int().nullish(),
					isUnlimited: z.boolean().nullish(),
					timeToRefill: z.string().nullish(),
					dateOfSupplyUtc: z.string().nullish(),
					supplyLotId: z.string().nullish(),
					keepSellingAfterExpiration: z.boolean().nullish(),
					transfer: z.string().nullish(),
					leadTime: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/supplyLots`,
		}),
	),
	'logistics.listWarehouseByID': operation(
		'List warehouse by ID',
		'read',
		z.strictObject({ warehouseId: segment }),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			warehouseDocks: z.array(z.json()).nullish(),
			pickupPointIds: z.array(z.string()).nullish(),
			priority: z.int().nullish(),
			isActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/configuration/warehouses/${encodeURIComponent(a['warehouseId'])}`,
		}),
	),
	'logistics.retrieveBlockedDeliveryWindows': operation(
		'Retrieve blocked delivery windows',
		'read',
		z.strictObject({ carrierId: segment }),
		z.array(z.string()),
		(a) => ({
			path: `/api/logistics/pvt/configuration/carriers/${encodeURIComponent(a['carrierId'])}/getdayofweekblocked`,
		}),
	),
	'logistics.retrieveShippingPolicyByID': operation(
		'Retrieve shipping policy by ID',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			shippingMethod: z.string().nullish(),
			weekendAndHolidays: z
				.looseObject({
					saturday: z.boolean(),
					sunday: z.boolean().nullish(),
					holiday: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			maxDimension: z
				.looseObject({
					largestMeasure: z.number(),
					maxMeasureSum: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			numberOfItemsPerShipment: z.int().nullish(),
			minimumValueAceptable: z.number().nullish(),
			maximumValueAceptable: z.number().nullish(),
			additionalTime: z.string().nullish(),
			additionalPrice: z
				.looseObject({ method: z.int(), value: z.number().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			deliveryScheduleSettings: z
				.looseObject({
					useDeliverySchedule: z.boolean(),
					maxRangeDelivery: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			carrierSchedule: z.array(z.json()).nullish(),
			cubicWeightSettings: z
				.looseObject({
					volumetricFactor: z.number(),
					minimunAcceptableVolumetricWeight: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			modalSettings: z
				.looseObject({ useOnlyItemsWithDefinedModal: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			businessHourSettings: z
				.looseObject({ isOpenOutsideBusinessHours: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			pickupPointsSettings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			processingStatus: z
				.looseObject({
					status: z.int(),
					errorMessage: z.string().nullish(),
					errorsMetadata: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			deliveryChannel: z.string().nullish(),
			calculationType: z.int().nullish(),
			isActive: z.boolean().nullish(),
			lastIndexedAt: z.string().nullish(),
			shippingHoursSettings: z
				.looseObject({ acceptOrdersOutsideShippingHours: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			carrierInfo: z
				.looseObject({
					carrierAccountName: z.string(),
					deliveryAgreementId: z.string().nullish(),
					readyToUse: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/logistics/pvt/shipping-policies/${encodeURIComponent(a['id'])}`,
		}),
	),
	'logistics.saveSupplyLot': operation(
		'Save supply lot',
		'write',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			supplyLotId: segment,
			body: z.strictObject({
				quantity: z.int(),
				dateOfSupplyUtc: z.string(),
				keepSellingAfterExpiration: z.boolean().optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/supplyLots/${encodeURIComponent(a['supplyLotId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'logistics.searchCapacityReservationsInTimeRange': operation(
		'Search capacity reservations in time range',
		'read',
		z.strictObject({
			rangeStart: z.string(),
			rangeEnd: z.string(),
			capacityType: segment,
			shippingPolicyId: segment,
		}),
		z.looseObject({
			id: z.string(),
			resourceId: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			ownMaxCapacity: z.number().nullish(),
			resourceMaxCapacity: z.number().nullish(),
			reservedValue: z.number().nullish(),
			reservations: z.array(z.json()).nullish(),
			log: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/logistics-capacity/resources/carrier@${encodeURIComponent(a['capacityType'])}@${encodeURIComponent(a['shippingPolicyId'])}/time-frames`,
			query: { rangeStart: a['rangeStart'], rangeEnd: a['rangeEnd'] },
		}),
	),
	'logistics.transferSupplyLot': operation(
		'Transfer supply lot',
		'write',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			supplyLotId: segment,
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/inventory/items/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/supplyLots/${encodeURIComponent(a['supplyLotId'])}/transfer`,
			method: 'POST',
			empty: 204,
		}),
	),
	'logistics.updateInventoryLeadTimeBySKUAndWarehouse': operation(
		'Update inventory lead time by SKU and warehouse',
		'write',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			body: z.strictObject({ leadTime: z.string() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/inventory/skus/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/lead-time`,
			method: 'PATCH',
			body: a.body,
			empty: 204,
		}),
	),
	'logistics.updateInventoryQuantityBySKUAndWarehouse': operation(
		'Update inventory quantity by SKU and warehouse',
		'write',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			body: z.strictObject({
				quantity: z.int(),
				unlimitedQuantity: z.boolean(),
				dateUtcOnBalanceSystem: z.string().optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/inventory/skus/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}/quantity`,
			method: 'PATCH',
			body: a.body,
			empty: 204,
		}),
	),
	'logistics.updatePickupPointSearchRadius': operation(
		'Update pickup point search radius',
		'write',
		z.strictObject({
			body: z.strictObject({ minDistanceToShippingAddress: z.number() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/pickup-points/radius`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'logistics.updateWeightRangeConfiguration': operation(
		'Update weight range configuration',
		'write',
		z.strictObject({
			body: z.strictObject({ alwaysRespectWeightRange: z.boolean() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/always-respect-weight-range`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'marketplace.acceptSellerLead': operation(
		'Accept seller lead',
		'write',
		z.strictObject({
			sellerLeadId: segment,
			body: z.strictObject({
				affiliateId: z.string(),
				sellerAccountName: z.string(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads/${encodeURIComponent(a['sellerLeadId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'marketplace.createSellerFromLead': operation(
		'Create seller from lead',
		'write',
		z.strictObject({ isActive: z.boolean().optional(), sellerLeadId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads/${encodeURIComponent(a['sellerLeadId'])}/seller`,
			query: { isActive: a['isActive'] },
			method: 'PUT',
			empty: 204,
		}),
	),
	'marketplace.getAffiliateByID': operation(
		'Get affiliate by ID',
		'read',
		z.strictObject({ affiliateId: segment }),
		z.looseObject({
			id: z.string(),
			followUpEmail: z.string().nullish(),
			useSellerPaymentMethod: z.boolean().nullish(),
			name: z.string().nullish(),
			salesChannel: z.string().nullish(),
			searchURIEndpoint: z.string().nullish(),
			searchURIEndpointVersion: z.string().nullish(),
			searchURIEndpointAvailableVersions: z.array(z.string()).nullish(),
			minimumValueAccumulated: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/fulfillment/pvt/affiliates/${encodeURIComponent(a['affiliateId'])}`,
		}),
	),
	'marketplace.getMatchedOffersDataByProductID': operation(
		"Get matched offers' data by product ID",
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					skuId: z.string().nullish(),
					nameComplete: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/offer-manager/pvt/product/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'marketplace.getMatchedOffersDataBySKUID': operation(
		"Get matched offers' data by SKU ID",
		'read',
		z.strictObject({ productId: segment, skuId: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					skuId: z.string().nullish(),
					nameComplete: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/offer-manager/pvt/product/${encodeURIComponent(a['productId'])}/sku/${encodeURIComponent(a['skuId'])}`,
		}),
	),
	'marketplace.getMatchedOffersList': operation(
		'Get matched offers list',
		'read',
		z.strictObject({
			sort: z.string().optional(),
			rows: z.int().optional(),
			start: z.int().optional(),
			fq: z.string().optional(),
		}),
		z.array(
			z
				.looseObject({
					LastModified: z.string(),
					ProductId: z.string().nullish(),
					CategoryId: z.int().nullish(),
					BrandId: z.int().nullish(),
					ProductName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/offer-manager/pvt/offers`,
			query: {
				sort: a['sort'],
				rows: a['rows'],
				start: a['start'],
				fq: a['fq'],
			},
		}),
	),
	'marketplace.getSalesChannelMappingData': operation(
		'Get sales channel mapping data',
		'read',
		z.strictObject({ an: z.string(), sellerId: segment }),
		z.looseObject({
			marketplaceSalesChannel: z.int(),
			sellerChannel: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/sales-channel/mapping`,
			query: { an: a['an'] },
		}),
	),
	'marketplace.getSellerCommissionsByCategoryID': operation(
		'Get seller commissions by category ID',
		'read',
		z.strictObject({ sellerId: segment, categoryId: segment }),
		z.looseObject({
			categoryId: z.string(),
			categoryName: z.string().nullish(),
			categoryFullPath: z.array(z.string()).nullish(),
			productCommissionPercentage: z.number().nullish(),
			freightCommissionPercentage: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/commissions/${encodeURIComponent(a['categoryId'])}`,
		}),
	),
	'marketplace.getSellerLeadSDataByID': operation(
		"Get seller lead's data by ID",
		'read',
		z.strictObject({ sellerLeadId: segment }),
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			status: z.string().nullish(),
			usedAt: z.string().nullish(),
			isConnected: z.boolean().nullish(),
			sellerEmail: z.string().nullish(),
			sellerName: z.string().nullish(),
			affiliateId: z.string().nullish(),
			sellerAccountName: z.string().nullish(),
			salesChannel: z.string().nullish(),
			email: z.string().nullish(),
			sellerType: z.int().nullish(),
			accountId: z.string().nullish(),
			document: z.string().nullish(),
			hasAcceptedLegalTerms: z.boolean().nullish(),
			address: z
				.looseObject({
					country: z.string(),
					postalcode: z.string().nullish(),
					complement: z.string().nullish(),
					street: z.string().nullish(),
					number: z.string().nullish(),
					neighborhood: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			accountable: z
				.looseObject({
					name: z.string(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shareCatalogData: z
				.looseObject({ type: z.string(), id: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads/${encodeURIComponent(a['sellerLeadId'])}`,
		}),
	),
	'marketplace.inviteSellerLead': operation(
		'Invite seller lead',
		'write',
		z.strictObject({
			body: z.strictObject({
				sellerEmail: z.string(),
				sellerName: z.string(),
				affiliateId: z.string().optional(),
				sellerAccountName: z.string().optional(),
				salesChannel: z.string().optional(),
				email: z.string().optional(),
				sellerType: z.int(),
				accountId: z.string().optional(),
				document: z.string().optional(),
				hasAcceptedLegalTerms: z.boolean().optional(),
				address: z
					.strictObject({
						country: z.string().optional(),
						postalcode: z.string().optional(),
						complement: z.string().optional(),
						street: z.string().optional(),
						number: z.string().optional(),
						neighborhood: z.string().optional(),
						state: z.string().optional(),
						city: z.string().optional(),
					})
					.optional(),
				accountable: z
					.strictObject({
						name: z.string().optional(),
						email: z.string().optional(),
						phone: z.string().optional(),
					})
					.optional(),
				shareCatalogData: z
					.strictObject({
						type: z.enum(['salesChannel', 'collection']),
						id: z.string(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			createdAt: z.string().nullish(),
			status: z.string().nullish(),
			usedAt: z.string().nullish(),
			isConnected: z.boolean().nullish(),
			sellerEmail: z.string().nullish(),
			sellerName: z.string().nullish(),
			affiliateId: z.string().nullish(),
			sellerAccountName: z.string().nullish(),
			salesChannel: z.string().nullish(),
			email: z.string().nullish(),
			sellerType: z.int().nullish(),
			accountId: z.string().nullish(),
			document: z.string().nullish(),
			hasAcceptedLegalTerms: z.boolean().nullish(),
			address: z
				.looseObject({
					country: z.string(),
					postalcode: z.string().nullish(),
					complement: z.string().nullish(),
					street: z.string().nullish(),
					number: z.string().nullish(),
					neighborhood: z.string().nullish(),
					state: z.string().nullish(),
					city: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			accountable: z
				.looseObject({
					name: z.string(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shareCatalogData: z
				.looseObject({ type: z.string(), id: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads`,
			method: 'POST',
			body: a.body,
		}),
	),
	'marketplace.listAffiliates': operation(
		'List affiliates',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					followUpEmail: z.string().nullish(),
					useSellerPaymentMethod: z.boolean().nullish(),
					name: z.string().nullish(),
					salesChannel: z.string().nullish(),
					searchURIEndpoint: z.string().nullish(),
					searchURIEndpointVersion: z.string().nullish(),
					minimumValueAccumulated: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/fulfillment/pvt/affiliates` }),
	),
	'marketplace.listSellerCommissionsBySellerID': operation(
		'List seller commissions by seller ID',
		'read',
		z.strictObject({ sellerId: segment }),
		z.array(
			z
				.looseObject({
					categoryId: z.string(),
					categoryName: z.string().nullish(),
					productCommissionPercentage: z.number().nullish(),
					freightCommissionPercentage: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/commissions`,
		}),
	),
	'marketplace.listSellerLeads': operation(
		'List seller leads',
		'read',
		z.strictObject({
			offset: z.int(),
			limit: z.int(),
			isConnected: z.string(),
			search: z.string(),
			status: z.string(),
			orderBy: z.string(),
			sellerAccountName: z.string().optional(),
		}),
		z.looseObject({
			paging: z
				.looseObject({
					from: z.int(),
					to: z.int().nullish(),
					total: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			items: z.array(z.json()),
		}),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads`,
			query: {
				offset: a['offset'],
				limit: a['limit'],
				isConnected: a['isConnected'],
				search: a['search'],
				status: a['status'],
				orderBy: a['orderBy'],
				sellerAccountName: a['sellerAccountName'],
			},
		}),
	),
	'marketplace.updateAffiliateByID': operation(
		'Update affiliate by ID',
		'write',
		z.strictObject({
			affiliateId: segment,
			body: z.strictObject({
				followUpEmail: z.string().optional(),
				useSellerPaymentMethod: z.boolean().optional(),
				name: z.string().optional(),
				salesChannel: z.string().optional(),
				searchURIEndpoint: z.string().optional(),
				searchURIEndpointVersion: z.string().optional(),
				searchURIEndpointAvailableVersions: z.array(z.string()).optional(),
				minimumValueAccumulated: z.int().optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/fulfillment/pvt/affiliates/${encodeURIComponent(a['affiliateId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'marketplace.upsertSalesChannelMapping': operation(
		'Upsert sales channel mapping',
		'write',
		z.strictObject({
			an: z.string(),
			sellerId: segment,
			body: z.array(
				z.strictObject({
					marketplaceSalesChannel: z.int(),
					sellerChannel: z.string(),
				}),
			),
		}),
		z.array(
			z
				.looseObject({
					marketplaceSalesChannel: z.string(),
					sellerChannel: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/sales-channel/mapping`,
			query: { an: a['an'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'orders.getFeedConfiguration': operation(
		'Get feed configuration',
		'read',
		z.strictObject({}),
		z.looseObject({
			filter: z
				.looseObject({
					type: z.string(),
					expression: z.string().nullish(),
					disableSingleFire: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			queue: z
				.looseObject({
					visibilityTimeoutInSeconds: z.int(),
					MessageRetentionPeriodInSeconds: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			quantity: z.int().nullish(),
			approximateAgeOfOldestMessageInSeconds: z.number().nullish(),
		}),
		(a) => ({ path: `/api/orders/feed/config` }),
	),
	'orders.getOrder': operation(
		'Get order',
		'read',
		z.strictObject({ orderId: segment }),
		z.looseObject({
			orderId: z.string(),
			sequence: z.string().nullish(),
			marketplaceOrderId: z.string().nullish(),
			marketplaceServicesEndpoint: z.string().nullish(),
			sellerOrderId: z.string().nullish(),
			origin: z.string().nullish(),
			affiliateId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			merchantName: z.string().nullish(),
			status: z.string().nullish(),
			workflowIsInError: z.boolean().nullish(),
			statusDescription: z.string().nullish(),
			value: z.int().nullish(),
			creationDate: z.string().nullish(),
			lastChange: z.string().nullish(),
			orderGroup: z.string().nullish(),
			followUpEmail: z.string().nullish(),
			lastMessage: z.string().nullish(),
			hostname: z.string().nullish(),
			isCompleted: z.boolean().nullish(),
			roundingError: z.int().nullish(),
			orderFormId: z.string().nullish(),
			allowCancellation: z.boolean().nullish(),
			allowEdition: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			authorizedDate: z.string().nullish(),
			invoicedDate: z.string().nullish(),
			cancelReason: z.string().nullish(),
			checkedInPickupPointId: z.string().nullish(),
			totals: z.array(z.json()).nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cancellationData: z
				.looseObject({
					RequestedByUser: z.boolean(),
					RequestedBySystem: z.boolean().nullish(),
					RequestedBySellerNotification: z.boolean().nullish(),
					RequestedByPaymentNotification: z.boolean().nullish(),
					Reason: z.string().nullish(),
					CancellationDate: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			taxData: z
				.looseObject({ areTaxesDesignatedByMarketplace: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z
				.looseObject({ SubscriptionGroupId: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketplace: z
				.looseObject({
					baseURL: z.string(),
					isCertified: z.boolean().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			storePreferencesData: z
				.looseObject({
					countryCode: z.string(),
					currencyCode: z.string().nullish(),
					currencyLocale: z.int().nullish(),
					currencySymbol: z.string().nullish(),
					timeZone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.string().nullish(),
			openTextField: z.json().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			changesAttachment: z
				.looseObject({ id: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			callCenterOperatorData: z
				.looseObject({
					id: z.string(),
					email: z.string().nullish(),
					userName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			packageAttachment: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingData: z
				.looseObject({ id: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			ratesAndBenefitsData: z
				.looseObject({ id: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					id: z.string(),
					utmSource: z.string().nullish(),
					utmPartner: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					coupon: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
					utmipage: z.string().nullish(),
					utmiPart: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			giftRegistryData: z
				.looseObject({
					giftRegistryId: z.string(),
					giftRegistryType: z.string().nullish(),
					giftRegistryTypeName: z.string().nullish(),
					addressId: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					id: z.string(),
					email: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					userProfileId: z.string().nullish(),
					userProfileVersion: z.string().nullish(),
					customerClass: z.string().nullish(),
					customerCode: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			items: z.array(z.json()).nullish(),
			marketplaceItems: z.array(z.string()).nullish(),
			authorizationPolicyData: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}`,
		}),
	),
	'orders.getOrderModificationsDetails': operation(
		'Get order modifications details',
		'read',
		z.strictObject({
			an: z.string(),
			changeOrderId: segment,
			changeRequestId: segment,
		}),
		z.looseObject({
			requestId: z.string(),
			workflowId: z.string().nullish(),
			status: z.string().nullish(),
			inProgress: z.boolean().nullish(),
			reason: z.string().nullish(),
			manualDiscountValue: z.int().nullish(),
			manualIncrementValue: z.int().nullish(),
			totalChangeValue: z.int().nullish(),
			totals: z.array(z.json()).nullish(),
			add: z.array(z.string()).nullish(),
			remove: z.array(z.string()).nullish(),
			replace: z.array(z.json()).nullish(),
			date: z.string().nullish(),
			origin: z
				.looseObject({
					account: z.string(),
					orderId: z.string().nullish(),
					component: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			settings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/${encodeURIComponent(a['changeOrderId'])}/changes/${encodeURIComponent(a['changeRequestId'])}`,
			query: { an: a['an'] },
		}),
	),
	'orders.getOrderModificationsHistory': operation(
		'Get order modifications history',
		'read',
		z.strictObject({ an: z.string(), changeOrderId: segment }),
		z.looseObject({
			requests: z.array(z.json()),
			actions: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/${encodeURIComponent(a['changeOrderId'])}/changes`,
			query: { an: a['an'] },
		}),
	),
	'orders.getOrderModificationsSettings': operation(
		'Get Order modifications settings',
		'read',
		z.strictObject({ an: z.string() }),
		z.looseObject({
			paymentConfiguration: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0),
			rolloutConfiguration: z
				.looseObject({
					usingDefaultBehavior: z.boolean(),
					enableApi: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			pipelineConfiguration: z
				.looseObject({
					enableTaxHubRecalculation: z.boolean(),
					compensateShippingChanges: z.boolean().nullish(),
					enablePromotionRecalculation: z.boolean().nullish(),
					enableNativeTaxRecalculation: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/changes/settings`,
			query: { an: a['an'] },
		}),
	),
	'orders.getOrderModificationsSummary': operation(
		'Get order modifications summary',
		'read',
		z.strictObject({ orderId: segment }),
		z.looseObject({
			original: z.array(z.json()),
			added: z.array(z.json()).nullish(),
			removed: z.array(z.json()).nullish(),
			replaced: z.array(z.json()).nullish(),
			manualDiscountValueAggregated: z.int().nullish(),
			manualIncrementValueAggregated: z.int().nullish(),
			totalChangeValueAggregated: z.int().nullish(),
			totals: z.json().nullish(),
			lastChange: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/orders/pvt/document/${encodeURIComponent(a['orderId'])}/change-summary`,
		}),
	),
	'orders.getOrdersByOrderGroupID': operation(
		'Get orders by order group ID',
		'read',
		z.strictObject({ orderGroup: segment }),
		z.array(
			z
				.looseObject({
					orderId: z.string(),
					sequence: z.string().nullish(),
					marketplaceOrderId: z.string().nullish(),
					marketplaceServicesEndpoint: z.string().nullish(),
					sellerOrderId: z.string().nullish(),
					origin: z.string().nullish(),
					affiliateId: z.string().nullish(),
					salesChannel: z.string().nullish(),
					merchantName: z.string().nullish(),
					status: z.string().nullish(),
					statusDescription: z.string().nullish(),
					value: z.int().nullish(),
					creationDate: z.string().nullish(),
					lastChange: z.string().nullish(),
					orderGroup: z.string().nullish(),
					followUpEmail: z.string().nullish(),
					lastMessage: z.string().nullish(),
					hostname: z.string().nullish(),
					roundingError: z.int().nullish(),
					orderFormId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/oms/pvt/orders/order-group/${encodeURIComponent(a['orderGroup'])}`,
		}),
	),
	'orders.getWindowToChangeSeller': operation(
		'Get window to change seller',
		'read',
		z.strictObject({}),
		z.int(),
		(a) => ({
			path: `/api/checkout/pvt/configuration/window-to-change-seller`,
		}),
	),
	'orders.retrieveFeedItems': operation(
		'Retrieve feed items',
		'read',
		z.strictObject({ maxlot: z.string() }),
		z.array(
			z
				.looseObject({
					eventId: z.string(),
					handle: z.string().nullish(),
					domain: z.string().nullish(),
					state: z.string().nullish(),
					lastState: z.string().nullish(),
					orderId: z.string().nullish(),
					lastChange: z.string().nullish(),
					currentChange: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/orders/feed`, query: { maxlot: a['maxlot'] } }),
	),
	'orders.retrievePaymentTransaction': operation(
		'Retrieve payment transaction',
		'read',
		z.strictObject({ orderId: segment }),
		z.looseObject({
			status: z.string(),
			isActive: z.boolean().nullish(),
			transactionId: z.string().nullish(),
			merchantName: z.string().nullish(),
			payments: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/payment-transaction`,
		}),
	),
	'orders.retrieveUserOrderDetails': operation(
		'Retrieve user order details',
		'read',
		z.strictObject({
			clientEmail: z.string().optional(),
			text: z.string().optional(),
			status: z.string().optional(),
			creation_date: z.string().optional(),
			purchase_agent_id: z.string().optional(),
			my_pending_approvals: z.boolean().optional(),
			orderId: segment,
		}),
		z.looseObject({
			orderId: z.string(),
			sequence: z.string().nullish(),
			marketplaceOrderId: z.string().nullish(),
			marketplaceServicesEndpoint: z.string().nullish(),
			sellerOrderId: z.string().nullish(),
			origin: z.string().nullish(),
			affiliateId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			merchantName: z.string().nullish(),
			status: z.string().nullish(),
			statusDescription: z.string().nullish(),
			value: z.int().nullish(),
			creationDate: z.string().nullish(),
			lastChange: z.string().nullish(),
			orderGroup: z.string().nullish(),
			totals: z.array(z.json()).nullish(),
			items: z.array(z.json()).nullish(),
			marketplaceItems: z.array(z.string()).nullish(),
			clientProfileData: z
				.looseObject({
					id: z.string(),
					email: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					userProfileId: z.string().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			giftRegistryData: z.string().nullish(),
			marketingData: z
				.looseObject({
					id: z.string(),
					utmSource: z.string().nullish(),
					utmPartner: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					coupon: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
					utmipage: z.string().nullish(),
					utmiPart: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			ratesAndBenefitsData: z
				.looseObject({ id: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingData: z
				.looseObject({ id: z.string(), trackingHints: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			packageAttachment: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			callCenterOperatorData: z.string().nullish(),
			followUpEmail: z.string().nullish(),
			lastMessage: z.string().nullish(),
			hostname: z.string().nullish(),
			invoiceData: z.json().nullish(),
			changesAttachment: z
				.looseObject({ id: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			openTextField: z.string().nullish(),
			roundingError: z.int().nullish(),
			orderFormId: z.string().nullish(),
			commercialConditionData: z.string().nullish(),
			isCompleted: z.boolean().nullish(),
			customData: z.string().nullish(),
			storePreferencesData: z
				.looseObject({
					countryCode: z.string(),
					currencyCode: z.string().nullish(),
					currencyLocale: z.int().nullish(),
					currencySymbol: z.string().nullish(),
					timeZone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			allowCancellation: z.boolean().nullish(),
			allowEdition: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			marketplace: z
				.looseObject({
					baseURL: z.string(),
					isCertified: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			authorizedDate: z.string().nullish(),
			invoicedDate: z.string().nullish(),
			cancelReason: z.string().nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z
				.looseObject({ SubscriptionGroupId: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			taxData: z
				.looseObject({ areTaxesDesignatedByMarketplace: z.boolean() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			checkedInPickupPointId: z.string().nullish(),
			cancellationData: z
				.looseObject({
					RequestedByUser: z.boolean(),
					RequestedBySystem: z.boolean().nullish(),
					RequestedBySellerNotification: z.boolean().nullish(),
					RequestedByPaymentNotification: z.boolean().nullish(),
					Reason: z.string().nullish(),
					CancellationDate: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/oms/user/orders/${encodeURIComponent(a['orderId'])}`,
			query: {
				clientEmail: a['clientEmail'],
				text: a['text'],
				status: a['status'],
				creation_date: a['creation_date'],
				purchase_agent_id: a['purchase_agent_id'],
				my_pending_approvals: a['my_pending_approvals'],
			},
		}),
	),
	'orders.retrieveUserSOrders': operation(
		"Retrieve user's orders",
		'read',
		z.strictObject({
			clientEmail: z.string().optional(),
			page: z.string().optional(),
			per_page: z.string().optional(),
			text: z.string().optional(),
			status: z.string().optional(),
			creation_date: z.string().optional(),
			purchase_agent_id: z.string().optional(),
			my_pending_approvals: z.boolean().optional(),
		}),
		z.looseObject({
			list: z.array(z.json()),
			facets: z.array(z.string()).nullish(),
			paging: z
				.looseObject({
					total: z.int(),
					pages: z.int().nullish(),
					currentPage: z.int().nullish(),
					perPage: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			stats: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/oms/user/orders`,
			query: {
				clientEmail: a['clientEmail'],
				page: a['page'],
				per_page: a['per_page'],
				text: a['text'],
				status: a['status'],
				creation_date: a['creation_date'],
				purchase_agent_id: a['purchase_agent_id'],
				my_pending_approvals: a['my_pending_approvals'],
			},
		}),
	),
	'pickPack.getBinLocation': operation(
		'Get bin location',
		'read',
		z.strictObject({ skuId: segment, warehouseId: segment }),
		z.looseObject({
			location: z.string(),
			hostname: z.string().nullish(),
			warehouseId: z.string().nullish(),
			skuId: z.string().nullish(),
		}),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
		}),
	),
	'pickPack.listBinLocations': operation(
		'List bin locations',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					location: z.string(),
					hostname: z.string().nullish(),
					warehouseId: z.string().nullish(),
					skuId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses`,
		}),
	),
	'pricing.getAllPriceTablesAndTheirRules': operation(
		'Get all price tables and their rules',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					tradePolicyId: z.string(),
					percentualModifier: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/pricing/pipeline/catalog`, globalHost: true }),
	),
	'pricing.getPriceBySKUID': operation(
		'Get price by SKU ID',
		'read',
		z.strictObject({ itemId: segment }),
		z.looseObject({
			itemId: z.string(),
			listPrice: z.int().nullish(),
			costPrice: z.int().nullish(),
			markup: z.int().nullish(),
			basePrice: z.int().nullish(),
			fixedPrices: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/pricing/prices/${encodeURIComponent(a['itemId'])}`,
			globalHost: true,
		}),
	),
	'pricing.getRulesForAPriceTable': operation(
		'Get rules for a price table',
		'read',
		z.strictObject({ priceTableId: segment }),
		z.looseObject({
			tradePolicyId: z.string(),
			rules: z.array(z.json()).nullish(),
			percentualModifier: z.int().nullish(),
		}),
		(a) => ({
			path: `/pricing/pipeline/catalog/${encodeURIComponent(a['priceTableId'])}`,
			globalHost: true,
		}),
	),
	'pricing.listPriceTables': operation(
		'List price tables',
		'read',
		z.strictObject({}),
		z.array(z.string()),
		(a) => ({ path: `/pricing/tables`, globalHost: true }),
	),
	'promotions.getAllCampaignAudiences': operation(
		'Get all campaign audiences',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					beginDateUtc: z.string(),
					endDateUtc: z.string().nullish(),
					id: z.string().nullish(),
					name: z.string().nullish(),
					isActive: z.boolean().nullish(),
					isAndOperator: z.boolean().nullish(),
					isArchived: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/rnb/pvt/campaignConfiguration` }),
	),
	'promotions.getAllCoupons': operation(
		'Get all coupons',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					lastModifiedUtc: z.string(),
					utmSource: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					couponCode: z.string().nullish(),
					isArchived: z.boolean().nullish(),
					maxItemsPerClient: z.int().nullish(),
					expirationIntervalPerUse: z.string().nullish(),
					maxUsage: z.int().nullish(),
					groupingKey: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/rnb/pvt/coupon` }),
	),
	'promotions.getAllPromotions': operation(
		'Get all promotions',
		'read',
		z.strictObject({}),
		z.looseObject({
			limitConfigurationMaxPrice: z
				.looseObject({ activesCount: z.int(), limit: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			limitConfiguration: z
				.looseObject({ activesCount: z.int(), limit: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			items: z.array(z.json()),
			disabledItems: z.array(z.string()).nullish(),
			archivedItems: z.array(z.string()).nullish(),
			nominalDiscountType: z.string().nullish(),
		}),
		(a) => ({ path: `/api/rnb/pvt/benefits/calculatorconfiguration` }),
	),
	'promotions.getAllTaxes': operation(
		'Get all taxes',
		'read',
		z.strictObject({}),
		z.looseObject({
			limitConfiguration: z
				.looseObject({ activesCount: z.int(), limit: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			items: z.array(z.json()),
			disabledItems: z.array(z.string()).nullish(),
			archivedItems: z.array(z.string()).nullish(),
		}),
		(a) => ({ path: `/api/rnb/pvt/taxes/calculatorconfiguration` }),
	),
	'promotions.getArchivedCouponByCouponCode': operation(
		'Get archived coupon by coupon code',
		'read',
		z.strictObject({ couponCode: segment }),
		z.looseObject({
			lastModifiedUtc: z.string(),
			utmSource: z.string().nullish(),
			utmCampaign: z.string().nullish(),
			couponCode: z.string().nullish(),
			isArchived: z.boolean().nullish(),
			maxItemsPerClient: z.int().nullish(),
			expirationIntervalPerUse: z.string().nullish(),
			maxUsage: z.int().nullish(),
			groupingKey: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/archive/coupon/${encodeURIComponent(a['couponCode'])}`,
		}),
	),
	'promotions.getCampaignAudienceConfiguration': operation(
		'Get campaign audience configuration',
		'read',
		z.strictObject({ campaignId: segment }),
		z.looseObject({
			beginDateUtc: z.string().nullish(),
			endDateUtc: z.string().nullish(),
			id: z.string(),
			name: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isAndOperator: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			lastModified: z
				.looseObject({ dateUtc: z.string(), user: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			targetConfigurations: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/campaignConfiguration/${encodeURIComponent(a['campaignId'])}`,
		}),
	),
	'promotions.getCouponByCouponCode': operation(
		'Get coupon by coupon code',
		'read',
		z.strictObject({ couponCode: segment }),
		z.looseObject({
			lastModifiedUtc: z.string(),
			utmSource: z.string().nullish(),
			utmCampaign: z.string().nullish(),
			couponCode: z.string().nullish(),
			isArchived: z.boolean().nullish(),
			maxItemsPerClient: z.int().nullish(),
			expirationIntervalPerUse: z.string().nullish(),
			maxUsage: z.int().nullish(),
			groupingKey: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/coupon/${encodeURIComponent(a['couponCode'])}`,
		}),
	),
	'promotions.getCouponUsage': operation(
		'Get coupon usage',
		'read',
		z.strictObject({ couponCode: segment }),
		z.looseObject({
			hostName: z.string(),
			couponCode: z.string().nullish(),
			profileUsages: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/coupon/usage/${encodeURIComponent(a['couponCode'])}`,
		}),
	),
	'promotions.getPriceBySKUID': operation(
		'Get price by SKU ID',
		'read',
		z.strictObject({ an: z.string(), skuId: segment }),
		z.array(
			z
				.looseObject({
					id: z.int(),
					itemId: z.int().nullish(),
					salesChannel: z.int().nullish(),
					sellerId: z.string().nullish(),
					price: z.number().nullish(),
					listPrice: z.number().nullish(),
					ValidFrom: z.string().nullish(),
					ValidTo: z.string().nullish(),
					lastUpdate: z.string().nullish(),
					hash: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/price-sheet/${encodeURIComponent(a['skuId'])}`,
			query: { an: a['an'] },
		}),
	),
	'promotions.getPriceBySKUIDAndTradePolicy': operation(
		'Get price by SKU ID and trade policy',
		'read',
		z.strictObject({ an: z.string(), skuId: segment, tradePolicy: segment }),
		z.array(
			z
				.looseObject({
					id: z.int(),
					itemId: z.int().nullish(),
					salesChannel: z.int().nullish(),
					sellerId: z.string().nullish(),
					price: z.number().nullish(),
					listPrice: z.number().nullish(),
					ValidFrom: z.string().nullish(),
					ValidTo: z.string().nullish(),
					lastUpdate: z.string().nullish(),
					hash: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/price-sheet/${encodeURIComponent(a['skuId'])}/${encodeURIComponent(a['tradePolicy'])}`,
			query: { an: a['an'] },
		}),
	),
	'promotions.getPromotionOrTaxByID': operation(
		'Get promotion or tax by ID',
		'read',
		z.strictObject({ idCalculatorConfiguration: segment }),
		z.looseObject({
			idCalculatorConfiguration: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
			beginDateUtc: z.string().nullish(),
			endDateUtc: z.string().nullish(),
			lastModified: z.string().nullish(),
			daysAgoOfPurchases: z.int().nullish(),
			isActive: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			isFeatured: z.boolean().nullish(),
			disableDeal: z.boolean().nullish(),
			activeDaysOfWeek: z.array(z.string()).nullish(),
			offset: z.int().nullish(),
			activateGiftsMultiplier: z.boolean().nullish(),
			newOffset: z.number().nullish(),
			maxPricesPerItems: z.array(z.string()).nullish(),
			cumulative: z.boolean().nullish(),
			discountType: z.string().nullish(),
			nominalShippingDiscountValue: z.number().nullish(),
			absoluteShippingDiscountValue: z.number().nullish(),
			nominalDiscountValue: z.number().nullish(),
			nominalDiscountType: z.string().nullish(),
			maximumUnitPriceDiscount: z.number().nullish(),
			percentualDiscountValue: z.number().nullish(),
			rebatePercentualDiscountValue: z.number().nullish(),
			percentualShippingDiscountValue: z.number().nullish(),
			percentualTax: z.number().nullish(),
			shippingPercentualTax: z.number().nullish(),
			percentualDiscountValueList1: z.number().nullish(),
			percentualDiscountValueList2: z.number().nullish(),
			skusGift: z
				.looseObject({ quantitySelectable: z.int(), gifts: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			nominalRewardValue: z.number().nullish(),
			percentualRewardValue: z.number().nullish(),
			orderStatusRewardValue: z.string().nullish(),
			maxNumberOfAffectedItems: z.int().nullish(),
			maxNumberOfAffectedItemsGroupKey: z.string().nullish(),
			applyToAllShippings: z.boolean().nullish(),
			nominalTax: z.number().nullish(),
			origin: z.string().nullish(),
			idSeller: z.string().nullish(),
			idSellerIsInclusive: z.boolean().nullish(),
			idsSalesChannel: z.array(z.string()).nullish(),
			areSalesChannelIdsExclusive: z.boolean().nullish(),
			marketingTags: z.array(z.string()).nullish(),
			marketingTagsAreNotInclusive: z.boolean().nullish(),
			paymentsMethods: z.array(z.json()).nullish(),
			stores: z.array(z.string()).nullish(),
			campaigns: z.array(z.string()).nullish(),
			conditionsIds: z.array(z.string()).nullish(),
			storesAreInclusive: z.boolean().nullish(),
			categories: z.array(z.json()).nullish(),
			categoriesAreInclusive: z.boolean().nullish(),
			brands: z.array(z.json()).nullish(),
			brandsAreInclusive: z.boolean().nullish(),
			products: z.array(z.json()).nullish(),
			productsAreInclusive: z.boolean().nullish(),
			skus: z.array(z.json()).nullish(),
			skusAreInclusive: z.boolean().nullish(),
			utmSource: z.string().nullish(),
			utmCampaign: z.string().nullish(),
			collections1BuyTogether: z.array(z.json()).nullish(),
			collections2BuyTogether: z.array(z.json()).nullish(),
			minimumQuantityBuyTogether: z.int().nullish(),
			quantityToAffectBuyTogether: z.int().nullish(),
			enableBuyTogetherPerSku: z.boolean().nullish(),
			listSku1BuyTogether: z.array(z.json()).nullish(),
			listSku2BuyTogether: z.array(z.json()).nullish(),
			coupon: z.array(z.string()).nullish(),
			totalValueFloor: z.number().nullish(),
			totalValueCeling: z.number().nullish(),
			totalValueIncludeAllItems: z.boolean().nullish(),
			totalValueMode: z.string().nullish(),
			collections: z.array(z.json()).nullish(),
			collectionsIsInclusive: z.boolean().nullish(),
			restrictionsBins: z.array(z.string()).nullish(),
			cardIssuers: z.array(z.string()).nullish(),
			totalValuePurchase: z.number().nullish(),
			slasIds: z.array(z.string()).nullish(),
			isSlaSelected: z.boolean().nullish(),
			isFirstBuy: z.boolean().nullish(),
			firstBuyIsProfileOptimistic: z.boolean().nullish(),
			compareListPriceAndPrice: z.boolean().nullish(),
			isDifferentListPriceAndPrice: z.boolean().nullish(),
			zipCodeRanges: z.array(z.json()).nullish(),
			countries: z.array(z.string()).nullish(),
			itemMaxPrice: z.number().nullish(),
			itemMinPrice: z.number().nullish(),
			installment: z.int().nullish(),
			isMinMaxInstallments: z.boolean().nullish(),
			minInstallment: z.int().nullish(),
			maxInstallment: z.int().nullish(),
			merchants: z.array(z.string()).nullish(),
			clusterExpressions: z.array(z.string()).nullish(),
			multipleSkusCause: z.json().nullish(),
			paymentsRules: z.array(z.string()).nullish(),
			giftListTypes: z.array(z.string()).nullish(),
			productsSpecifications: z.array(z.string()).nullish(),
			affiliates: z.array(z.json()).nullish(),
			maxUsage: z.int().nullish(),
			maxUsagePerClient: z.int().nullish(),
			shouldDistributeDiscountAmongMatchedItems: z.boolean().nullish(),
			multipleUsePerClient: z.boolean().nullish(),
			accumulateWithManualPrice: z.boolean().nullish(),
			type: z.string().nullish(),
			useNewProgressiveAlgorithm: z.boolean().nullish(),
			percentualDiscountValueList: z.array(z.number()).nullish(),
			optIn: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/calculatorconfiguration/${encodeURIComponent(a['idCalculatorConfiguration'])}`,
		}),
	),
	'promotions.listArchivedPromotions': operation(
		'List archived promotions',
		'read',
		z.strictObject({}),
		z.looseObject({
			items: z.array(z.json()),
			nominalDiscountType: z.string().nullish(),
		}),
		(a) => ({ path: `/api/rnb/pvt/archive/benefits/calculatorConfiguration` }),
	),
	'promotions.listArchivedTaxes': operation(
		'List archived taxes',
		'read',
		z.strictObject({}),
		z.looseObject({ items: z.array(z.json()) }),
		(a) => ({ path: `/api/rnb/pvt/archive/taxes/calculatorConfiguration` }),
	),
	'promotions.searchPromotionByName': operation(
		'Search promotion by name',
		'read',
		z.strictObject({ byName: z.string() }),
		z.array(
			z
				.looseObject({
					idCalculatorConfiguration: z.string(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					beginDateUtc: z.string().nullish(),
					endDateUtc: z.string().nullish(),
					lastModified: z.string().nullish(),
					daysAgoOfPurchases: z.int().nullish(),
					isActive: z.boolean().nullish(),
					isArchived: z.boolean().nullish(),
					isFeatured: z.boolean().nullish(),
					disableDeal: z.boolean().nullish(),
					offset: z.int().nullish(),
					activateGiftsMultiplier: z.boolean().nullish(),
					newOffset: z.number().nullish(),
					cumulative: z.boolean().nullish(),
					effectType: z.string().nullish(),
					discountType: z.string().nullish(),
					nominalShippingDiscountValue: z.number().nullish(),
					absoluteShippingDiscountValue: z.number().nullish(),
					nominalDiscountValue: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/rnb/pvt/benefits/calculatorconfiguration/search`,
			query: { byName: a['byName'] },
		}),
	),
	'promotionsV2.getArchivedCoupons': operation(
		'Get archived coupons',
		'read',
		z.strictObject({}),
		z.looseObject({ items: z.array(z.json()) }),
		(a) => ({ path: `/api/rnb/v2/pvt/coupon/group/archived` }),
	),
	'promotionsV2.getCouponBatchCodes': operation(
		'Get coupon batch codes',
		'read',
		z.strictObject({ groupingKey: segment }),
		z.array(z.string()),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group/${encodeURIComponent(a['groupingKey'])}/codes`,
		}),
	),
	'promotionsV2.getCouponBatchInformation': operation(
		'Get coupon batch information',
		'read',
		z.strictObject({ groupingKey: segment }),
		z.looseObject({
			configuration: z
				.looseObject({
					lastModifiedUtc: z.string(),
					utmSource: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					isArchived: z.boolean().nullish(),
					maxItemsPerClient: z.number().nullish(),
					expirationIntervalPerUse: z.string().nullish(),
					maxUsage: z.number().nullish(),
					groupingKey: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			grouping: z
				.looseObject({ key: z.string(), amount: z.number().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group/${encodeURIComponent(a['groupingKey'])}`,
		}),
	),
	'promotionsV2.getCoupons': operation(
		'Get coupons',
		'read',
		z.strictObject({}),
		z.looseObject({ items: z.array(z.json()) }),
		(a) => ({ path: `/api/rnb/v2/pvt/coupon` }),
	),
	'promotionsV2.getUsageCountForACouponBatch': operation(
		'Get usage count for a coupon batch',
		'read',
		z.strictObject({ groupingKey: segment }),
		z.number(),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/usage-count/group/${encodeURIComponent(a['groupingKey'])}`,
		}),
	),
	'promotionsV2.getUsageCountForASingleCoupon': operation(
		'Get usage count for a single coupon',
		'read',
		z.strictObject({ couponCode: segment }),
		z.number(),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/usage-count/${encodeURIComponent(a['couponCode'])}`,
		}),
	),
	'quotes.getQuoteByID': operation(
		'Get quote by ID',
		'read',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}`,
		}),
	),
	'quotes.getQuoteCommentByID': operation(
		'Get quote comment by ID',
		'read',
		z.strictObject({ quoteId: segment, commentId: segment }),
		z.looseObject({
			id: z.string(),
			quoteId: z.string().nullish(),
			authorId: z.string().nullish(),
			authorType: z.string().nullish(),
			content: z.string().nullish(),
			visibility: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/comments/${encodeURIComponent(a['commentId'])}`,
		}),
	),
	'quotes.getQuoteVersion': operation(
		'Get quote version',
		'read',
		z.strictObject({ quoteId: segment, versionId: segment }),
		z.looseObject({
			id: z.string(),
			versionNumber: z.int().nullish(),
			sealedAt: z.string().nullish(),
			sealedBy: z.string().nullish(),
			status: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/versions/${encodeURIComponent(a['versionId'])}`,
		}),
	),
	'quotes.listQuoteComments': operation(
		'List quote comments',
		'read',
		z.strictObject({
			pageSize: z.int().optional(),
			cursor: z.string().optional(),
			quoteId: segment,
		}),
		z.looseObject({
			items: z.array(z.json()),
			nextCursor: z.string().nullish(),
			pageSize: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/comments`,
			query: { pageSize: a['pageSize'], cursor: a['cursor'] },
		}),
	),
	'quotes.listQuoteVersions': operation(
		'List quote versions',
		'read',
		z.strictObject({
			pageSize: z.int().optional(),
			cursor: z.string().optional(),
			versionNumber: z.int().optional(),
			quoteId: segment,
		}),
		z.looseObject({
			items: z.array(z.json()),
			pageSize: z.int().nullish(),
			nextCursor: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/versions`,
			query: {
				pageSize: a['pageSize'],
				cursor: a['cursor'],
				versionNumber: a['versionNumber'],
			},
		}),
	),
	'quotes.listQuotes': operation(
		'List quotes',
		'read',
		z.strictObject({
			pageNumber: z.int().optional(),
			pageSize: z.int().optional(),
			status: z.string().optional(),
			createdAtFrom: z.string().optional(),
			createdAtTo: z.string().optional(),
			expiresAtFrom: z.string().optional(),
			expiresAtTo: z.string().optional(),
			customerId: z.string().optional(),
			shopperId: z.string().optional(),
			ownerId: z.uuid().optional(),
			createdBy: z.uuid().optional(),
			assignedReviewerId: z.uuid().optional(),
			label: z.string().optional(),
			sort: z
				.enum([
					'id',
					'id:asc',
					'id:desc',
					'label',
					'label:asc',
					'label:desc',
					'status',
					'status:asc',
					'status:desc',
					'creator',
					'creator:asc',
					'creator:desc',
					'expiration',
					'expiration:asc',
					'expiration:desc',
					'total',
					'total:asc',
					'total:desc',
				])
				.optional(),
		}),
		z.looseObject({
			items: z.array(z.json()),
			pageNumber: z.int().nullish(),
			pageSize: z.int().nullish(),
			totalItems: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes`,
			query: {
				pageNumber: a['pageNumber'],
				pageSize: a['pageSize'],
				status: a['status'],
				createdAtFrom: a['createdAtFrom'],
				createdAtTo: a['createdAtTo'],
				expiresAtFrom: a['expiresAtFrom'],
				expiresAtTo: a['expiresAtTo'],
				customerId: a['customerId'],
				shopperId: a['shopperId'],
				ownerId: a['ownerId'],
				createdBy: a['createdBy'],
				assignedReviewerId: a['assignedReviewerId'],
				label: a['label'],
				sort: a['sort'],
			},
		}),
	),
	'search.getCategoryFacets': operation(
		'Get category facets',
		'read',
		z.strictObject({
			_from: z.string().optional(),
			_to: z.string().optional(),
			categoryId: segment,
		}),
		z.array(
			z
				.looseObject({ Name: z.string(), Id: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/facets/category/${encodeURIComponent(a['categoryId'])}`,
			query: { _from: a['_from'], _to: a['_to'] },
		}),
	),
	'search.getProductSearchOfWhoBoughtAlsoBought': operation(
		'Get product search of who bought also bought',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/crossselling/whoboughtalsobought/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'search.getProductSearchOfWhoSawAlsoBought': operation(
		'Get product search of who saw also bought',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/crossselling/whosawalsobought/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'search.getProductSearchOfWhoSawAlsoSaw': operation(
		'Get product search of who saw also saw',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/crossselling/whosawalsosaw/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'search.productSearchAutocomplete': operation(
		'Product search autocomplete',
		'read',
		z.strictObject({ productNameContains: z.string() }),
		z.looseObject({ itemsReturned: z.array(z.json()) }),
		(a) => ({
			path: `/buscaautocomplete`,
			query: { productNameContains: a['productNameContains'] },
		}),
	),
	'search.searchByStoreFacets': operation(
		'Search by store facets',
		'read',
		z.strictObject({ map: z.string(), term: segment }),
		z.looseObject({
			Departments: z.array(z.json()),
			Brands: z.array(z.json()).nullish(),
			SpecificationFilters: z.json().nullish(),
			CategoriesTrees: z.array(z.json()).nullish(),
			PriceRanges: z.array(z.json()).nullish(),
			Summary: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog_system/pub/facets/search/${encodeURIComponent(a['term'])}`,
			query: { map: a['map'] },
		}),
	),
	'search.searchForProducts': operation(
		'Search for products',
		'read',
		z.strictObject({ search: segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/search/${encodeURIComponent(a['search'])}`,
		}),
	),
	'search.searchForProductsWithFilterOrderAndPagination': operation(
		'Search for products with filter, order and pagination',
		'read',
		z.strictObject({
			_from: z.string().optional(),
			_to: z.string().optional(),
			ft: z.string().optional(),
			fq: z.string().optional(),
			O: z.string().optional(),
		}),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/search`,
			query: {
				_from: a['_from'],
				_to: a['_to'],
				ft: a['ft'],
				fq: a['fq'],
				O: a['O'],
			},
		}),
	),
	'search.searchProductByProductURL': operation(
		'Search product by product URL',
		'read',
		z.strictObject({ 'product-text-link': segment }),
		z.array(
			z
				.looseObject({
					productId: z.string(),
					productName: z.string().nullish(),
					brand: z.string().nullish(),
					brandId: z.int().nullish(),
					brandImageUrl: z.string().nullish(),
					linkText: z.string().nullish(),
					productReference: z.string().nullish(),
					productReferenceCode: z.int().nullish(),
					categoryId: z.string().nullish(),
					productTitle: z.string().nullish(),
					metaTagDescription: z.string().nullish(),
					releaseDate: z.string().nullish(),
					link: z.string().nullish(),
					description: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/search/${encodeURIComponent(a['product-text-link'])}/p`,
		}),
	),
	'search.searchProductOffers': operation(
		'Search product offers',
		'read',
		z.strictObject({ productId: segment }),
		z.array(
			z
				.looseObject({
					SkuId: z.string(),
					EanId: z.string().nullish(),
					RefId: z.string().nullish(),
					Name: z.string().nullish(),
					NameComplete: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					LastModified: z.string().nullish(),
					ProductId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/offers/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'search.searchSKUOffers': operation(
		'Search SKU offers',
		'read',
		z.strictObject({ productId: segment, skuId: segment }),
		z.array(
			z
				.looseObject({
					SkuId: z.string(),
					EanId: z.string().nullish(),
					RefId: z.string().nullish(),
					Name: z.string().nullish(),
					NameComplete: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					LastModified: z.string().nullish(),
					ProductId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/catalog_system/pub/products/offers/${encodeURIComponent(a['productId'])}/sku/${encodeURIComponent(a['skuId'])}`,
		}),
	),
	'sellerCatalog.createBrand': operation(
		'Create brand',
		'write',
		z.strictObject({
			body: z.strictObject({ name: z.string(), isActive: z.boolean() }),
		}),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			isActive: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/brands`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sellerCatalog.createCategory': operation(
		'Create category',
		'write',
		z.strictObject({
			body: z.strictObject({ parentId: z.string(), Name: z.string() }),
		}),
		z.looseObject({
			value: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					isActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			children: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/category-tree/categories`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sellerCatalog.createProduct': operation(
		'Create product',
		'write',
		z.strictObject({
			body: z.strictObject({
				externalId: z.string().optional(),
				status: z.string(),
				name: z.string(),
				brandId: z.string(),
				description: z.string().optional(),
				categoryIds: z.array(z.string()),
				specs: z.array(z.record(z.string(), z.json())),
				attributes: z.array(z.record(z.string(), z.json())),
				slug: z.string(),
				images: z.array(z.record(z.string(), z.json())),
				skus: z.array(z.record(z.string(), z.json())),
				origin: z.string(),
				transportModal: z.string().optional(),
				taxCode: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			externalId: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			brandId: z.string().nullish(),
			brandName: z.string().nullish(),
			description: z.string().nullish(),
			categoryIds: z.array(z.string()).nullish(),
			categoryNames: z.array(z.string()).nullish(),
			specs: z.array(z.json()).nullish(),
			attributes: z.array(z.json()).nullish(),
			slug: z.string().nullish(),
			images: z.array(z.json()).nullish(),
			skus: z.array(z.json()).nullish(),
			origin: z.string().nullish(),
			transportModal: z.string().nullish(),
			taxCode: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/products`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sellerCatalog.getBrandByID': operation(
		'Get brand by ID',
		'read',
		z.strictObject({ brandId: segment }),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			isActive: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/brands/${encodeURIComponent(a['brandId'])}`,
		}),
	),
	'sellerCatalog.getCategoryByID': operation(
		'Get category by ID',
		'read',
		z.strictObject({ categoryId: segment }),
		z.looseObject({
			value: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					isActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			children: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/category-tree/categories/${encodeURIComponent(a['categoryId'])}`,
		}),
	),
	'sellerCatalog.getCategoryTree': operation(
		'Get category tree',
		'read',
		z.strictObject({ depth: z.int().optional() }),
		z.looseObject({
			roots: z.array(z.json()),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/category-tree`,
			query: { depth: a['depth'] },
		}),
	),
	'sellerCatalog.getListOfBrands': operation(
		'Get list of brands',
		'read',
		z.strictObject({
			q: z.string().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			orderBy: z.string().optional(),
			name: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(z.json()),
			_metadata: z
				.looseObject({
					total: z.int(),
					from: z.int().nullish(),
					to: z.int().nullish(),
					orderBy: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/brands`,
			query: {
				q: a['q'],
				from: a['from'],
				to: a['to'],
				orderBy: a['orderBy'],
				name: a['name'],
			},
		}),
	),
	'sellerCatalog.getListOfSKUs': operation(
		'Get list of SKUs',
		'read',
		z.strictObject({ from: z.string().optional(), to: z.string().optional() }),
		z.looseObject({
			data: z.array(z.string()),
			_metadata: z
				.looseObject({
					total: z.int(),
					from: z.int().nullish(),
					to: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/skus/ids`,
			query: { from: a['from'], to: a['to'] },
		}),
	),
	'sellerCatalog.getProductByExternalIDSKUIDSKUExternalIDOrSlug': operation(
		'Get product by external ID,  SKU ID, SKU external ID or slug',
		'read',
		z.strictObject({ param: segment }),
		z.looseObject({
			id: z.string(),
			externalId: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			brandId: z.string().nullish(),
			brandName: z.string().nullish(),
			categoryIds: z.array(z.string()).nullish(),
			categoryNames: z.array(z.string()).nullish(),
			specs: z.array(z.json()).nullish(),
			attributes: z.array(z.json()).nullish(),
			slug: z.string().nullish(),
			images: z.array(z.json()).nullish(),
			skus: z.array(z.json()).nullish(),
			transportModal: z.string().nullish(),
			taxCode: z.string().nullish(),
			origin: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/products/${encodeURIComponent(a['param'])}`,
		}),
	),
	'sellerCatalog.getProductByID': operation(
		'Get product by ID',
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({
			id: z.string(),
			externalId: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			brandId: z.string().nullish(),
			description: z.string().nullish(),
			brandName: z.string().nullish(),
			categoryIds: z.array(z.string()).nullish(),
			categoryNames: z.array(z.string()).nullish(),
			specs: z.array(z.json()).nullish(),
			attributes: z.array(z.json()).nullish(),
			slug: z.string().nullish(),
			images: z.array(z.json()).nullish(),
			skus: z.array(z.json()).nullish(),
			transportModal: z.string().nullish(),
			taxCode: z.string().nullish(),
			origin: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/products/${encodeURIComponent(a['productId'])}`,
		}),
	),
	'sellerCatalog.getProductDescriptionByProductID': operation(
		'Get product description by product ID',
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({
			productId: z.string(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/products/${encodeURIComponent(a['productId'])}/description`,
		}),
	),
	'sellerCatalog.searchForSKU': operation(
		'Search for SKU',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			id: z.int().optional(),
			externalid: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(z.json()),
			_metadata: z
				.looseObject({
					total: z.int(),
					from: z.int().nullish(),
					to: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/catalog-seller-portal/skus/_search`,
			query: {
				from: a['from'],
				to: a['to'],
				id: a['id'],
				externalid: a['externalid'],
			},
		}),
	),
	'sellerCatalog.updateBrand': operation(
		'Update brand',
		'write',
		z.strictObject({
			brandId: segment,
			body: z.strictObject({
				id: z.string(),
				name: z.string(),
				isActive: z.boolean(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/catalog-seller-portal/brands/${encodeURIComponent(a['brandId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'sellerCatalog.updateCategoryTree': operation(
		'Update category tree',
		'write',
		z.strictObject({
			body: z.strictObject({ roots: z.array(z.record(z.string(), z.json())) }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/catalog-seller-portal/category-tree`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'sellerCatalog.updateProduct': operation(
		'Update product',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				id: z.string().optional(),
				externalId: z.string().optional(),
				status: z.string(),
				name: z.string(),
				brandId: z.string(),
				description: z.string().optional(),
				categoryIds: z.array(z.string()),
				specs: z.array(z.record(z.string(), z.json())),
				attributes: z.array(z.record(z.string(), z.json())),
				slug: z.string(),
				transportModal: z.string().optional(),
				taxCode: z.string().optional(),
				images: z.array(z.record(z.string(), z.json())),
				skus: z.array(z.record(z.string(), z.json())),
				origin: z.string(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/catalog-seller-portal/products/${encodeURIComponent(a['productId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'sellerCatalog.updateProductDescriptionByProductID': operation(
		'Update product description by product ID',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({ productId: z.string(), description: z.string() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/catalog-seller-portal/products/${encodeURIComponent(a['productId'])}/description`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'skuBindings.bindASellerSSKUToAnotherSKU': operation(
		"Bind a seller's SKU to another SKU",
		'write',
		z.strictObject({
			sellerId: segment,
			sellerSkuId: segment,
			body: z.strictObject({ StockKeepingUnitId: z.int() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/sku-binding/pvt/skuseller/${encodeURIComponent(a['sellerId'])}/${encodeURIComponent(a['sellerSkuId'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'skuBindings.getAllSKUBindingsBySellerID': operation(
		'Get all SKU bindings by seller ID',
		'read',
		z.strictObject({ sellerId: segment }),
		z.array(
			z
				.looseObject({
					SellerStockKeepingUnitId: z.string(),
					FreightCommissionPercentage: z.number().nullish(),
					ProductCommissionPercentage: z.number().nullish(),
					SellerId: z.string().nullish(),
					StockKeepingUnitId: z.int().nullish(),
					IsActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/sku-binding/pvt/skuseller/list/bysellerId/${encodeURIComponent(a['sellerId'])}`,
		}),
	),
	'skuBindings.getDetailsOfASellerSSKU': operation(
		"Get details of a seller's SKU",
		'read',
		z.strictObject({ sellerId: segment, sellerSkuId: segment }),
		z.looseObject({
			IsPersisted: z.boolean(),
			IsRemoved: z.boolean().nullish(),
			SkuSellerId: z.int().nullish(),
			UpdateDate: z.string().nullish(),
			RequestedUpdateDate: z.string().nullish(),
			SellerStockKeepingUnitId: z.string().nullish(),
			SellerId: z.string().nullish(),
			StockKeepingUnitId: z.int().nullish(),
			IsActive: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/sku-binding/pvt/skuseller/${encodeURIComponent(a['sellerId'])}/${encodeURIComponent(a['sellerSkuId'])}`,
		}),
	),
	'skuBindings.getPagedSKUBindingsBySellerID': operation(
		'Get paged SKU bindings by seller ID',
		'read',
		z.strictObject({ page: z.string(), size: z.string(), sellerId: segment }),
		z.array(
			z
				.looseObject({
					SellerId: z.string(),
					StockKeepingUnitId: z.int().nullish(),
					SellerStockKeepingUnitId: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					FreightCommissionPercentage: z.number().nullish(),
					ProductCommissionPercentage: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/sku-binding/pvt/skuseller/paged/sellerid/${encodeURIComponent(a['sellerId'])}`,
			query: { page: a['page'], size: a['size'] },
		}),
	),
	'skuBindings.getSKUBindingsBySKUID': operation(
		'Get SKU bindings by SKU ID',
		'read',
		z.strictObject({ skuId: segment }),
		z.array(
			z
				.looseObject({
					Id: z.int(),
					SellerId: z.string().nullish(),
					StockKeepingUnitId: z.int().nullish(),
					SellerSkuId: z.string().nullish(),
					IsActive: z.boolean().nullish(),
					LastUpdateDate: z.string().nullish(),
					SalesPolicy: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/sku-binding/pvt/skusellers/${encodeURIComponent(a['skuId'])}`,
		}),
	),
	'skuBindings.getSKUBindingsInformation': operation(
		'Get SKU bindings information',
		'read',
		z.strictObject({
			sellerId: z.string().optional(),
			skuId: z.string().optional(),
			sellerSkuId: z.string().optional(),
			isActive: z.boolean().optional(),
			size: z.string().optional(),
		}),
		z.array(
			z
				.looseObject({
					IsPersisted: z.boolean(),
					IsRemoved: z.boolean().nullish(),
					SkuSellerId: z.int().nullish(),
					UpdateDate: z.string().nullish(),
					RequestedUpdateDate: z.string().nullish(),
					SellerStockKeepingUnitId: z.string().nullish(),
					SellerId: z.string().nullish(),
					StockKeepingUnitId: z.int().nullish(),
					IsActive: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/sku-binding/pvt/skuseller/admin`,
			query: {
				sellerId: a['sellerId'],
				skuId: a['skuId'],
				sellerSkuId: a['sellerSkuId'],
				isActive: a['isActive'],
				size: a['size'],
			},
		}),
	),
	'subscriptions.calculateTheCurrentPricesForASubscription': operation(
		'Calculate the current prices for a subscription',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			simulation: z
				.looseObject({ country: z.string(), postalCode: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0),
			shippingEstimate: z
				.looseObject({
					name: z.string(),
					estimate: z.string().nullish(),
					estimateDeliveryDate: z.string().nullish(),
					nextPurchaseDate: z.string().nullish(),
					matched: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			totalsBySimulationItems: z.array(z.json()).nullish(),
			totals: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}/simulate`,
			method: 'POST',
		}),
	),
	'subscriptions.calculateTheCurrentPricesForTheProvidedSubscriptionTemplate':
		operation(
			'Calculate the current prices for the provided subscription template',
			'read',
			z.strictObject({
				body: z.strictObject({
					customerEmail: z.string(),
					title: z.string().optional(),
					status: z
						.enum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED', 'MISSING'])
						.optional(),
					nextPurchaseDate: z.string().optional(),
					catalogAttachment: z.string().optional(),
					plan: z.strictObject({
						id: z.string(),
						frequency: z.record(z.string(), z.json()),
						validity: z.record(z.string(), z.json()).optional(),
						purchaseDay: z.string().optional(),
					}),
					shippingAddress: z.strictObject({
						addressId: z.string(),
						addressType: z.enum(['residential', 'pickup']),
					}),
					purchaseSettings: z.strictObject({
						paymentMethod: z.record(z.string(), z.json()),
						currencyCode: z.string().optional(),
						selectedSla: z.string().optional(),
						salesChannel: z.string(),
						seller: z.string().optional(),
					}),
					items: z.array(z.record(z.string(), z.json())),
				}),
			}),
			z.looseObject({
				simulation: z
					.looseObject({
						country: z.string(),
						postalCode: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
				shippingEstimate: z
					.looseObject({
						name: z.string(),
						estimate: z.string().nullish(),
						estimateDeliveryDate: z.string().nullish(),
						nextPurchaseDate: z.string().nullish(),
						matched: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0)
					.nullish(),
				totalsBySimulationItems: z.array(z.json()).nullish(),
				totals: z.array(z.json()).nullish(),
			}),
			(a) => ({
				path: `/api/rns/pub/subscriptions/simulate`,
				method: 'POST',
				body: a.body,
			}),
		),
	'subscriptions.getConversationMessages': operation(
		'Get conversation messages',
		'read',
		z.strictObject({ subscriptionId: segment }),
		z.array(
			z
				.looseObject({
					id: z.string(),
					subject: z.string().nullish(),
					firstWords: z.string().nullish(),
					body: z.string().nullish(),
					hasAttachment: z.boolean().nullish(),
					date: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['subscriptionId'])}/conversation-message`,
		}),
	),
	'subscriptions.getCycleDetails': operation(
		'Get cycle details',
		'read',
		z.strictObject({ cycleId: segment }),
		z.looseObject({
			id: z.string(),
			subscriptionId: z.string().nullish(),
			workflowId: z.string().nullish(),
			status: z.string().nullish(),
			customerEmail: z.string().nullish(),
			customerId: z.string().nullish(),
			date: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			cycleCount: z.int().nullish(),
			isInRetry: z.boolean().nullish(),
			message: z.string().nullish(),
			friendlyMessage: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			orderInfo: z
				.looseObject({
					orderId: z.string(),
					orderGroup: z.string().nullish(),
					paymentURL: z.string().nullish(),
					value: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			context: z
				.looseObject({
					paymentSystem: z.string(),
					paymentSystemName: z.string().nullish(),
					paymentSystemGroup: z.string().nullish(),
					paymentAccountId: z.string().nullish(),
					addressId: z.string().nullish(),
					addressType: z.string().nullish(),
					catalogAttachment: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			simulationItems: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/cycles/${encodeURIComponent(a['cycleId'])}`,
		}),
	),
	'subscriptions.getPlanDetails': operation(
		'Get plan details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string(),
			frequencies: z.array(z.json()).nullish(),
			isActive: z.boolean().nullish(),
			importInProgress: z.boolean().nullish(),
			attachmentId: z.int().nullish(),
			isValid: z.boolean().nullish(),
			validationMessages: z.array(z.string()).nullish(),
			validity: z
				.looseObject({ begin: z.string(), end: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseDays: z.array(z.string()).nullish(),
		}),
		(a) => ({ path: `/api/rns/pvt/plans/${encodeURIComponent(a['id'])}` }),
	),
	'subscriptions.getReportDocumentDetails': operation(
		'Get report document details',
		'read',
		z.strictObject({ reportName: segment, documentId: segment }),
		z.looseObject({
			id: z.string(),
			finished: z.boolean().nullish(),
			recordsProcessed: z.int().nullish(),
			recordsSum: z.int().nullish(),
			startDate: z.string().nullish(),
			lastUpdateTime: z.string().nullish(),
			completedDate: z.string().nullish(),
			errorCount: z.int().nullish(),
			percentageProcessed: z.number().nullish(),
			enqueueDate: z.string().nullish(),
			email: z.string().nullish(),
			canceled: z.boolean().nullish(),
			outputType: z.string().nullish(),
			zipped: z.boolean().nullish(),
			linkToDownload: z.string().nullish(),
			lastErrorMessage: z.string().nullish(),
			statusMessage: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/rns/pvt/reports/${encodeURIComponent(a['reportName'])}/documents/${encodeURIComponent(a['documentId'])}`,
		}),
	),
	'subscriptions.getSubscriptionDetailsByID': operation(
		'Get subscription details by ID',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string(),
			customerId: z.string().nullish(),
			customerEmail: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isSkipped: z.boolean().nullish(),
			nextPurchaseDate: z.string().nullish(),
			lastPurchaseDate: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingAddress: z
				.looseObject({
					addressId: z.string(),
					addressType: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseSettings: z
				.looseObject({
					currencyCode: z.string(),
					selectedSla: z.string().nullish(),
					salesChannel: z.string().nullish(),
					seller: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cycleCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			items: z.array(z.json()).nullish(),
			lastCycleId: z.string().nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}`,
		}),
	),
	'subscriptions.getSubscriptionsSettings': operation(
		'Get subscriptions settings',
		'read',
		z.strictObject({}),
		z.looseObject({
			slaOption: z.string(),
			defaultSla: z.string().nullish(),
			isUsingV3: z.boolean().nullish(),
			onMigrationProcess: z.boolean().nullish(),
			executionHourInUtc: z.int().nullish(),
			workflowVersion: z.string().nullish(),
			deliveryChannels: z.array(z.string()).nullish(),
			randomIdGeneration: z.boolean().nullish(),
			isMultipleInstallmentsEnabledOnCreation: z.boolean().nullish(),
			isMultipleInstallmentsEnabledOnUpdate: z.boolean().nullish(),
			attachmentPreferences: z
				.looseObject({
					enableAttachments: z.boolean(),
					splitSameSkuWithDifferentAttachments: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			orderCustomDataAppId: z.string().nullish(),
			postponeExpiration: z.boolean().nullish(),
			manualPriceAllowed: z.boolean().nullish(),
			useItemPriceFromOriginalOrder: z.boolean().nullish(),
		}),
		(a) => ({ path: `/api/rns/settings` }),
	),
	'subscriptions.listCycles': operation(
		'List cycles',
		'read',
		z.strictObject({
			beginDate: z.string().optional(),
			endDate: z.string().optional(),
			subscriptionId: z.string().optional(),
			customerEmail: z.string().optional(),
			status: z.string().optional(),
			page: z.int().optional(),
			size: z.int().optional(),
		}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					subscriptionId: z.string().nullish(),
					workflowId: z.string().nullish(),
					status: z.string().nullish(),
					customerEmail: z.string().nullish(),
					customerId: z.string().nullish(),
					date: z.string().nullish(),
					lastUpdate: z.string().nullish(),
					cycleCount: z.int().nullish(),
					isInRetry: z.boolean().nullish(),
					message: z.string().nullish(),
					friendlyMessage: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/rns/pub/cycles`,
			query: {
				beginDate: a['beginDate'],
				endDate: a['endDate'],
				subscriptionId: a['subscriptionId'],
				customerEmail: a['customerEmail'],
				status: a['status'],
				page: a['page'],
				size: a['size'],
			},
		}),
	),
	'subscriptions.listPlans': operation(
		'List plans',
		'read',
		z.strictObject({
			periodicity: z.string().optional(),
			interval: z.string().optional(),
			page: z.int().optional(),
			size: z.int().optional(),
		}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					isActive: z.boolean().nullish(),
					importInProgress: z.boolean().nullish(),
					attachmentId: z.int().nullish(),
					isValid: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/rns/pvt/plans`,
			query: {
				periodicity: a['periodicity'],
				interval: a['interval'],
				page: a['page'],
				size: a['size'],
			},
		}),
	),
	'subscriptions.listReportTemplates': operation(
		'List report templates',
		'read',
		z.strictObject({}),
		z.array(
			z
				.looseObject({
					account: z.string(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					reason: z.string().nullish(),
					behalfOf: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({ path: `/api/rns/pvt/reports` }),
	),
	'subscriptions.listSubscriptions': operation(
		'List subscriptions',
		'read',
		z.strictObject({
			customerEmail: z.string().optional(),
			status: z.string().optional(),
			addressId: z.string().optional(),
			paymentId: z.string().optional(),
			planId: z.string().optional(),
			nextPurchaseDate: z.string().optional(),
			originalOrderId: z.string().optional(),
			page: z.int().optional(),
			size: z.int().optional(),
		}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					customerId: z.string().nullish(),
					customerEmail: z.string().nullish(),
					title: z.string().nullish(),
					status: z.string().nullish(),
					isSkipped: z.boolean().nullish(),
					nextPurchaseDate: z.string().nullish(),
					lastPurchaseDate: z.string().nullish(),
					cycleCount: z.int().nullish(),
					createdAt: z.string().nullish(),
					lastUpdate: z.string().nullish(),
					lastCycleId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/rns/pub/subscriptions`,
			query: {
				customerEmail: a['customerEmail'],
				status: a['status'],
				addressId: a['addressId'],
				paymentId: a['paymentId'],
				planId: a['planId'],
				nextPurchaseDate: a['nextPurchaseDate'],
				originalOrderId: a['originalOrderId'],
				page: a['page'],
				size: a['size'],
			},
		}),
	),
	'suggestions.activateAutoApproveInMarketplaceSAccount': operation(
		"Activate autoApprove in marketplace's account",
		'write',
		z.strictObject({ body: z.strictObject({ Enabled: z.boolean() }) }),
		z.looseObject({ Enabled: z.boolean() }),
		(a) => ({
			path: `/suggestions/configuration/autoapproval/toggle`,
			method: 'PUT',
			body: a.body,
			globalHost: true,
		}),
	),
	'suggestions.getAccountSApprovalSettings': operation(
		"Get account's approval settings",
		'read',
		z.strictObject({}),
		z.looseObject({
			Score: z.json(),
			Matchers: z.array(z.json()).nullish(),
			Rules: z.json().nullish(),
			SpecificationsMapping: z.array(z.json()).nullish(),
			MatchFlux: z.string().nullish(),
		}),
		(a) => ({ path: `/suggestions/configuration`, globalHost: true }),
	),
	'suggestions.getAccountSMatcherSettings': operation(
		"Get account's matcher settings",
		'read',
		z.strictObject({}),
		z.looseObject({
			score: z
				.looseObject({
					approve: z.int(),
					pending: z.int().nullish(),
					reject: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			matchers: z.array(z.json()).nullish(),
			rules: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			SpecificationsMapping: z.array(z.json()).nullish(),
			matchFlux: z.string().nullish(),
		}),
		(a) => ({
			path: `/suggestions/configuration/account/config`,
			globalHost: true,
		}),
	),
	'suggestions.getAutoApproveStatusInAccountSettings': operation(
		'Get autoApprove status in account settings',
		'read',
		z.strictObject({ sellerId: z.string() }),
		z.looseObject({ Enabled: z.boolean() }),
		(a) => ({
			path: `/suggestions/configuration/autoapproval/toggle`,
			query: { sellerId: a['sellerId'] },
			globalHost: true,
		}),
	),
	'suggestions.getSellerSApprovalSettings': operation(
		"Get seller's approval settings",
		'read',
		z.strictObject({ sellerId: segment }),
		z.looseObject({
			sellerId: z.string(),
			accountId: z.string().nullish(),
			accountName: z.string().nullish(),
			mapping: z
				.looseObject({
					defaultColor: z.string(),
					searchColor: z.string().nullish(),
					color1: z.string().nullish(),
					color2: z.string().nullish(),
					color: z.string().nullish(),
					size: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			matchFlux: z.string().nullish(),
		}),
		(a) => ({
			path: `/suggestions/configuration/seller/${encodeURIComponent(a['sellerId'])}`,
			globalHost: true,
		}),
	),
	'suggestions.matchMultipleReceivedSKUs': operation(
		'Match multiple received SKUs',
		'write',
		z.strictObject({
			actionName: segment,
			body: z.array(
				z.strictObject({
					itemId: z.string(),
					versionId: z.string(),
					matchId: z.string(),
					matcherId: z.string(),
					categoryId: z.int(),
					brandId: z.int().optional(),
					skuRef: z.string().optional(),
					productRef: z.string().optional(),
					sellerId: z.string(),
				}),
			),
		}),
		z.array(
			z
				.looseObject({
					matchId: z.string(),
					matcherId: z.string().nullish(),
					sellerId: z.string().nullish(),
					itemId: z.string().nullish(),
					isSuccess: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/suggestions/matches/action/${encodeURIComponent(a['actionName'])}`,
			method: 'PUT',
			body: a.body,
			globalHost: true,
		}),
	),
	'suggestions.matchReceivedSKUsIndividually': operation(
		'Match received SKUs individually',
		'write',
		z.strictObject({
			sellerId: segment,
			sellerskuid: segment,
			version: segment,
			matchid: segment,
			body: z.strictObject({
				matcherId: z.string(),
				matchType: z.string(),
				score: z.string(),
				skuRef: z.string().optional(),
				productRef: z.string().optional(),
				product: z
					.strictObject({
						name: z.string(),
						description: z.string(),
						categoryId: z.int(),
						brandId: z.int(),
						specifications: z.record(z.string(), z.json()),
					})
					.optional(),
				sku: z
					.strictObject({
						name: z.string(),
						eans: z.array(z.union([z.string(), z.string()])),
						refId: z.string(),
						height: z.int(),
						width: z.int(),
						length: z.int(),
						weight: z.int(),
						images: z.record(z.string(), z.json()),
						unitMultiplier: z.int(),
						measurementUnit: z.string(),
						specifications: z.record(z.string(), z.json()),
					})
					.optional(),
			}),
		}),
		z.array(
			z
				.looseObject({
					matchId: z.string(),
					matcherId: z.string().nullish(),
					sellerId: z.string().nullish(),
					itemId: z.string().nullish(),
					isSuccess: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/suggestions/${encodeURIComponent(a['sellerId'])}/${encodeURIComponent(a['sellerskuid'])}/versions/${encodeURIComponent(a['version'])}/matches/${encodeURIComponent(a['matchid'])}`,
			method: 'PUT',
			body: a.body,
			globalHost: true,
		}),
	),
	'suggestions.saveAccountSApprovalSettings': operation(
		"Save account's approval settings",
		'write',
		z.strictObject({
			body: z.strictObject({
				Score: z.strictObject({ Approve: z.int(), Reject: z.int() }),
				Matchers: z.array(z.record(z.string(), z.json())),
				SpecificationsMapping: z.array(z.string()),
				MatchFlux: z.string(),
			}),
		}),
		z.looseObject({
			Score: z
				.looseObject({ Approve: z.int(), Reject: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0),
			Matchers: z.array(z.json()).nullish(),
			Rules: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			SpecificationsMapping: z.array(z.json()).nullish(),
			MatchFlux: z.string().nullish(),
		}),
		(a) => ({
			path: `/suggestions/configuration`,
			method: 'PUT',
			body: a.body,
			globalHost: true,
		}),
	),
	'tasks.listTasks': operation(
		'List tasks',
		'read',
		z.strictObject({
			'assignee.email': z.string().optional(),
			'target.id': z.string().optional(),
			context: z.string().optional(),
			page: z.string().optional(),
			perPage: z.string().optional(),
			status: z.string().optional(),
		}),
		z.looseObject({
			piiHidden: z.boolean().nullish(),
			items: z.array(z.json()),
			paging: z
				.looseObject({
					page: z.int(),
					perPage: z.int().nullish(),
					total: z.int().nullish(),
					pages: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/do/tasks`,
			query: {
				'assignee.email': a['assignee.email'],
				'target.id': a['target.id'],
				context: a['context'],
				page: a['page'],
				perPage: a['perPage'],
				status: a['status'],
			},
		}),
	),
	'bulkPricing.importPrices': operation(
		'Import prices',
		'destructive',
		z.strictObject({
			an: z.string().optional(),
			output: z.enum(['none', 'email']).optional(),
			importType: segment,
			body: z.strictObject({
				contentType: z.string(),
				contentLengthBytes: z.int(),
			}),
		}),
		z.looseObject({
			batchId: z.string(),
			status: z.string().nullish(),
			upload: z
				.looseObject({
					method: z.string(),
					url: z.string().nullish(),
					expiresAt: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/price-importer/pvt/import/${encodeURIComponent(a['importType'])}`,
			query: { an: a['an'], output: a['output'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'catalog.changeNotificationWithSellerIDAndSellerSKUID': operation(
		'Change notification with seller ID and seller SKU ID',
		'destructive',
		z.strictObject({ sellerId: segment, sellerSkuId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/catalog_system/pvt/skuseller/changenotification/${encodeURIComponent(a['sellerId'])}/${encodeURIComponent(a['sellerSkuId'])}`,
			method: 'POST',
			empty: 204,
		}),
	),
	'checkout.addAddressCustomField': operation(
		'Add address custom field',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			addressId: segment,
			body: z.strictObject({
				name: z.string(),
				value: z.string(),
				refId: z.string().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customFields/address/${encodeURIComponent(a['addressId'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.addCartItems': operation(
		'Add cart items',
		'destructive',
		z.strictObject({
			allowedOutdatedData: z.array(z.string()).optional(),
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				orderItems: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items`,
			query: {
				allowedOutdatedData: a['allowedOutdatedData'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addClientPreferences': operation(
		'Add client preferences',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				locale: z.string().optional(),
				optinNewsLetter: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/clientPreferencesData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addClientProfile': operation(
		'Add client profile',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				email: z.string(),
				firstName: z.string(),
				lastName: z.string(),
				documentType: z.string(),
				document: z.string(),
				phone: z.string().optional(),
				corporateName: z.string().optional(),
				tradeName: z.string().optional(),
				corporateDocument: z.string().optional(),
				stateInscription: z.string().optional(),
				corporatePhone: z.string().optional(),
				isCorporate: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/clientProfileData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addCouponsToTheCart': operation(
		'Add coupons to the cart',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({ text: z.string().optional() }),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z.json().nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/coupons`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addItemAttachment': operation(
		'Add item attachment',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemIndex: segment,
			attachmentName: segment,
			body: z.strictObject({ content: z.record(z.string(), z.json()) }),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/${encodeURIComponent(a['itemIndex'])}/attachments/${encodeURIComponent(a['attachmentName'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addItemCustomField': operation(
		'Add item custom field',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemId: segment,
			body: z.strictObject({
				name: z.string(),
				value: z.string(),
				refId: z.string().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customFields/item/${encodeURIComponent(a['itemId'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.addItemSubscriptionAttachment': operation(
		'Add item subscription attachment',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				subscriptions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/subscriptionData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addMarketingData': operation(
		'Add marketing data',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				coupon: z.string().optional(),
				marketingTags: z.array(z.string()).optional(),
				utmSource: z.string().optional(),
				utmMedium: z.string().optional(),
				utmCampaign: z.string().optional(),
				utmiPage: z.string().optional(),
				utmiPart: z.string().optional(),
				utmiCampaign: z.string().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/marketingData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addMerchantContextData': operation(
		'Add merchant context data',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				salesAssociateData: z.strictObject({
					salesAssociateId: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({ salesAssociateId: z.string() }),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/merchantContextData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addOrderCustomField': operation(
		'Add order custom field',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				name: z.string(),
				value: z.string(),
				refId: z.string().optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customFields/order`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.addPaymentData': operation(
		'Add payment data',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				payments: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/paymentData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.addShippingAddressAndSelectDeliveryOption': operation(
		'Add shipping address and select delivery option',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				clearAddressIfPostalCodeNotFound: z.boolean().optional(),
				selectedAddresses: z.array(z.record(z.string(), z.json())).optional(),
				logisticsInfo: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/shippingData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.attachInvoiceData': operation(
		'Attach invoice data',
		'destructive',
		z.strictObject({
			orderFormId: segment,
			body: z.strictObject({
				address: z.strictObject({
					addressType: z.string().optional(),
					city: z.string().optional(),
					complement: z.string().optional(),
					country: z.string().optional(),
					geoCoordinates: z.array(z.union([z.string(), z.string()])),
					neighborhood: z.string().optional(),
					number: z.string().optional(),
					postalCode: z.string(),
					reference: z.string().optional(),
					state: z.string().optional(),
					street: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/invoiceData`,
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.batchAddCustomFields': operation(
		'Batch add custom fields',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.array(
				z.strictObject({
					linkedEntity: z.record(z.string(), z.json()),
					fields: z.array(z.record(z.string(), z.json())),
				}),
			),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customFields`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.cartSimulation': operation(
		'Cart simulation',
		'destructive',
		z.strictObject({
			RnbBehavior: z.int().optional(),
			sc: z.int().optional(),
			individualShippingEstimates: z.boolean().optional(),
			body: z.strictObject({
				items: z.array(z.record(z.string(), z.json())).optional(),
				country: z.string().optional(),
				postalCode: z.string().optional(),
				geoCoordinates: z.array(z.number()).optional(),
				allowedOutdatedData: z
					.array(
						z.enum([
							'inventoryData',
							'deliveryData',
							'promotionData',
							'paymentData',
							'taxData',
						]),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			items: z.array(z.json()),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			selectableGifts: z.array(z.string()).nullish(),
			marketingData: z.json().nullish(),
			postalCode: z.string().nullish(),
			country: z.string().nullish(),
			logisticsInfo: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForms/simulation`,
			query: {
				RnbBehavior: a['RnbBehavior'],
				sc: a['sc'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.changePriceOfAnSKUInACart': operation(
		'Change price of an SKU in a cart',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemIndex: segment,
			body: z.strictObject({ price: z.int() }),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/${encodeURIComponent(a['itemIndex'])}/price`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.clearOrderFormMessages': operation(
		'Clear order form messages',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.record(z.string(), z.json()),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z.json().nullish(),
			customData: z.json().nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/messages/clear`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.createOrderFormConfiguration': operation(
		'Create order form configuration',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			body: z.strictObject({
				paymentConfiguration: z.strictObject({
					requiresAuthenticationForPreAuthorizedPaymentOption: z.boolean(),
					allowInstallmentsMerge: z.boolean().optional(),
					blockPaymentSession: z.boolean().optional(),
				}),
				taxConfiguration: z.strictObject({
					url: z.string().optional(),
					authorizationHeader: z.string().optional(),
					appId: z.string().optional(),
					isMarketplaceResponsibleForTaxes: z
						.record(z.string(), z.json())
						.optional(),
				}),
				minimumQuantityAccumulatedForItems: z.int(),
				decimalDigitsPrecision: z.int(),
				minimumValueAccumulated: z.int(),
				apps: z.array(z.record(z.string(), z.json())),
				allowMultipleDeliveries: z.boolean(),
				allowManualPrice: z.boolean(),
				maxNumberOfWhiteLabelSellers: z.int().optional(),
				maskFirstPurchaseData: z.boolean().optional(),
				maskStateOnAddress: z.boolean().optional(),
				recaptchaValidation: z.string().optional(),
				paymentSystemToCheckFirstInstallment: z.string().optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/checkout/pvt/configuration/orderForm`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
			empty: 204,
		}),
	),
	'checkout.handleCartItems': operation(
		'Handle cart items',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				orderItems: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PATCH',
			body: a.body,
		}),
	),
	'checkout.ignoreProfileDataOnCheckout': operation(
		'Ignore profile data on checkout',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({ ignoreProfileData: z.boolean().optional() }),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/profile`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PATCH',
			body: a.body,
		}),
	),
	'checkout.placeOrder': operation(
		'Place order',
		'destructive',
		z.strictObject({
			sc: z.int().optional(),
			individualShippingEstimates: z.boolean().optional(),
			body: z.strictObject({
				items: z.array(z.record(z.string(), z.json())),
				clientProfileData: z.strictObject({
					email: z.string(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					documentType: z.string().optional(),
					document: z.string().optional(),
					phone: z.string().optional(),
					corporateName: z.string().optional(),
					tradeName: z.string().optional(),
					corporateDocument: z.string().optional(),
					stateInscription: z.string().optional(),
					corporatePhone: z.string().optional(),
					isCorporate: z.boolean().optional(),
				}),
				shippingData: z.strictObject({
					address: z.record(z.string(), z.json()).optional(),
					logisticsInfo: z.array(z.record(z.string(), z.json())).optional(),
					updateStatus: z.string().optional(),
				}),
				paymentData: z.strictObject({
					giftCards: z.array(z.record(z.string(), z.json())).optional(),
					giftCardMessages: z
						.array(z.union([z.string(), z.string()]))
						.optional(),
					paymentSystems: z.array(z.record(z.string(), z.json())).optional(),
					payments: z.array(z.record(z.string(), z.json())),
					updateStatus: z.string().optional(),
				}),
				marketingData: z
					.strictObject({
						coupon: z.string().optional(),
						utmSource: z.string().optional(),
						utmMedium: z.string().optional(),
						utmCampaign: z.string().optional(),
						utmiPage: z.string().optional(),
						utmiPart: z.string().optional(),
						utmiCampaign: z.string().optional(),
					})
					.optional(),
				openTextField: z.string().optional(),
				salesAssociateData: z
					.strictObject({ salesAssociateId: z.string().optional() })
					.optional(),
			}),
		}),
		z.looseObject({
			orderForm: z.string(),
			transactionData: z
				.looseObject({
					receiverUri: z.string(),
					gatewayCallbackTemplatePath: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			orders: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orders`,
			query: {
				sc: a['sc'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.placeOrderFromAnExistingCart': operation(
		'Place order from an existing cart',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				referenceId: z.string(),
				savePersonalData: z.boolean().optional(),
				optinNewsLetter: z.boolean().optional(),
				value: z.int(),
				referenceValue: z.int(),
				interestValue: z.int(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/transaction`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.removeAllItemsFromShoppingCart': operation(
		'Remove all items from shopping cart',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.record(z.string(), z.json()),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/removeAll`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.removeItemAttachment': operation(
		'Remove item attachment',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemIndex: segment,
			attachmentName: segment,
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/${encodeURIComponent(a['itemIndex'])}/attachments/${encodeURIComponent(a['attachmentName'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'DELETE',
		}),
	),
	'checkout.removeItemCustomField': operation(
		'Remove item custom field',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemId: segment,
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customFields/item/${encodeURIComponent(a['itemId'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'DELETE',
		}),
	),
	'checkout.removeItemSubscriptionAttachment': operation(
		'Remove item subscription attachment',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				subscriptions: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/attachments/subscriptionData`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'DELETE',
			body: a.body,
		}),
	),
	'checkout.removeSingleCustomFieldValue': operation(
		'Remove single custom field value',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			appId: segment,
			appFieldName: segment,
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customData/${encodeURIComponent(a['appId'])}/${encodeURIComponent(a['appFieldName'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'DELETE',
		}),
	),
	'checkout.setMultipleCustomFieldValues': operation(
		'Set multiple custom field values',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			appId: segment,
			body: z.record(z.string(), z.json()),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customData/${encodeURIComponent(a['appId'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.setSingleCustomFieldValue': operation(
		'Set single custom field value',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			appId: segment,
			appFieldName: segment,
			body: z.strictObject({ value: z.string() }),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/customData/${encodeURIComponent(a['appId'])}/${encodeURIComponent(a['appFieldName'])}`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'checkout.splitACartItem': operation(
		'Split a cart item',
		'destructive',
		z.strictObject({
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			itemUniqueId: segment,
			body: z.array(z.strictObject({ quantity: z.int() })),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/${encodeURIComponent(a['itemUniqueId'])}/split`,
			query: { individualShippingEstimates: a['individualShippingEstimates'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'checkout.updateCartItems': operation(
		'Update cart items',
		'destructive',
		z.strictObject({
			allowedOutdatedData: z.array(z.string()).optional(),
			individualShippingEstimates: z.boolean().optional(),
			orderFormId: segment,
			body: z.strictObject({
				orderItems: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			orderFormId: z.string().nullish(),
			salesChannel: z.string().nullish(),
			loggedIn: z.boolean().nullish(),
			isCheckedIn: z.boolean().nullish(),
			storeId: z.string().nullish(),
			allowManualPrice: z.boolean().nullish(),
			canEditData: z.boolean().nullish(),
			userProfileId: z.string().nullish(),
			profileProvider: z.string().nullish(),
			availableAccounts: z.array(z.string()).nullish(),
			availableAddresses: z.array(z.json()).nullish(),
			userType: z.string().nullish(),
			ignoreProfileData: z.boolean().nullish(),
			value: z.int().nullish(),
			messages: z.array(z.string()).nullish(),
			items: z.array(z.json()),
			selectableGifts: z.array(z.string()).nullish(),
			totalizers: z.array(z.json()).nullish(),
			shippingData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			clientProfileData: z
				.looseObject({
					email: z.string(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					documentType: z.string().nullish(),
					document: z.string().nullish(),
					phone: z.string().nullish(),
					corporateName: z.string().nullish(),
					tradeName: z.string().nullish(),
					corporateDocument: z.string().nullish(),
					stateInscription: z.string().nullish(),
					corporatePhone: z.string().nullish(),
					isCorporate: z.boolean().nullish(),
					profileCompleteOnLoading: z.boolean().nullish(),
					profileErrorOnLoading: z.boolean().nullish(),
					customerClass: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			paymentData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			marketingData: z
				.looseObject({
					coupon: z.string(),
					utmSource: z.string().nullish(),
					utmMedium: z.string().nullish(),
					utmCampaign: z.string().nullish(),
					utmiPage: z.string().nullish(),
					utmiPart: z.string().nullish(),
					utmiCampaign: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			sellers: z.array(z.json()).nullish(),
			clientPreferencesData: z
				.looseObject({
					locale: z.string(),
					optinNewsLetter: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			commercialConditionData: z.json().nullish(),
			storePreferencesData: z.json().nullish(),
			giftRegistryData: z.json().nullish(),
			openTextField: z.string().nullish(),
			invoiceData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			itemMetadata: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			hooksData: z.json().nullish(),
			ratesAndBenefitsData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			subscriptionData: z.json().nullish(),
			itemsOrdination: z
				.looseObject({ criteria: z.string(), ascending: z.boolean().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/checkout/pub/orderForm/${encodeURIComponent(a['orderFormId'])}/items/update`,
			query: {
				allowedOutdatedData: a['allowedOutdatedData'],
				individualShippingEstimates: a['individualShippingEstimates'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'credit.addAnAccountHolder': operation(
		'Add an account holder',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({ claims: z.strictObject({ email: z.string() }) }),
		}),
		z.looseObject({
			level: z.number().nullish(),
			claims: z
				.looseObject({ email: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			id: z.string(),
			createdAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/holders`,
			method: 'POST',
			body: a.body,
		}),
	),
	'credit.changeCreditLimitOfAnAccount': operation(
		'Change credit limit of an account',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({ value: z.number() }),
		}),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			status: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/creditlimit`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.changeToleranceOfAnAccount': operation(
		'Change tolerance of an account',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({ value: z.number() }),
		}),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			status: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/tolerance`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.closeAnAccount': operation(
		'Close an account',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({
				document: z.string().optional(),
				documentType: z.enum(['CPF', 'CNPJ', 'Other']).optional(),
				email: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			document: z.string().nullish(),
			status: z.string().nullish(),
			documentType: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}`,
			method: 'DELETE',
			body: a.body,
		}),
	),
	'credit.createAPreAuthorization': operation(
		'Create a pre-authorization',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({
				value: z.number(),
				settle: z.boolean(),
				installments: z.number(),
				expirationDate: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			value: z.number().nullish(),
			expirationDate: z.string().nullish(),
			installments: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/transactions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'credit.createOrChangeStoreConfiguration': operation(
		'Create or change store configuration',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				dailyInterestRate: z.number(),
				invoicePostponementLimit: z.number(),
				taxRate: z.number(),
				maxPostponementDays: z.number(),
				defaultCreditValue: z.number(),
				maxPreAuthorizationGrowthRate: z.number(),
				myCreditsEnabled: z.boolean(),
				toleranceEnabled: z.boolean(),
				automaticCheckingAccountCreationEnabled: z.boolean(),
				postponementEnabled: z.boolean(),
				notificationsSettings: z
					.strictObject({
						daysPrior: z.array(z.record(z.string(), z.json())).optional(),
						daysAfter: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			dailyInterestRate: z.number(),
			invoicePostponementLimit: z.number().nullish(),
			taxRate: z.number().nullish(),
			maxPostponementDays: z.number().nullish(),
			defaultCreditValue: z.number().nullish(),
			postponementEnabled: z.boolean().nullish(),
			automaticCheckingAccountCreationEnabled: z.boolean().nullish(),
			toleranceEnabled: z.boolean().nullish(),
			myCreditsEnabled: z.boolean().nullish(),
			maxPreAuthorizationGrowthRate: z.number().nullish(),
			notificationsSettings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/storeconfig`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.createOrUpdateSettlement': operation(
		'Create or update settlement',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			transactionId: segment,
			body: z.strictObject({ value: z.number() }),
		}),
		z.looseObject({ value: z.number().nullish(), id: z.string() }),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/transactions/${encodeURIComponent(a['transactionId'])}/settlement`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.decreaseBalanceOfAnAccount': operation(
		'Decrease balance of an account',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			statementId: segment,
			body: z.strictObject({ value: z.string() }),
		}),
		z.looseObject({ value: z.string() }),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/statements/${encodeURIComponent(a['statementId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.deleteAnAccountHolder': operation(
		'Delete an account holder',
		'destructive',
		z.strictObject({ creditAccountId: segment, holderId: segment }),
		z.looseObject({ id: z.string() }),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/holders/${encodeURIComponent(a['holderId'])}`,
			method: 'DELETE',
		}),
	),
	'credit.markAnInvoiceAsPaid': operation(
		'Mark an invoice as paid',
		'destructive',
		z.strictObject({ creditAccountId: segment, invoiceId: segment }),
		z.looseObject({
			id: z.string(),
			friendlyId: z.string().nullish(),
			status: z.string().nullish(),
			value: z.number().nullish(),
			accountId: z.string().nullish(),
			creditValue: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			originalDueDate: z.string().nullish(),
			dueDate: z.string().nullish(),
			installment: z.number().nullish(),
			orderId: z.string().nullish(),
			transactionId: z.string().nullish(),
			numberOfInstallments: z.number().nullish(),
			creditAccountId: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/invoices/${encodeURIComponent(a['invoiceId'])}/payments`,
			method: 'POST',
		}),
	),
	'credit.openAnAccount': operation(
		'Open an account',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				document: z.string(),
				documentType: z.enum(['CPF', 'CNPJ', 'Other']),
				email: z.string(),
				creditLimit: z.string(),
				description: z.string(),
				tolerance: z.string(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			document: z.string().nullish(),
			status: z.string().nullish(),
			documentType: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts`,
			method: 'POST',
			body: a.body,
		}),
	),
	'credit.partiallyOrTotallyRefundASettlement': operation(
		'Partially or totally refund a settlement',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			transactionId: segment,
			body: z.strictObject({ value: z.number() }),
		}),
		z.looseObject({ value: z.number() }),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/transactions/${encodeURIComponent(a['transactionId'])}/refunds`,
			method: 'POST',
			body: a.body,
		}),
	),
	'credit.updateAPreAuthorization': operation(
		'Update a pre-authorization',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			transactionId: segment,
			body: z.strictObject({
				value: z.number(),
				settle: z.boolean(),
				installments: z.number(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			value: z.number().nullish(),
			installments: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}/transactions/${encodeURIComponent(a['transactionId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'credit.updateAccountInformation': operation(
		'Update account information',
		'destructive',
		z.strictObject({
			creditAccountId: segment,
			body: z.strictObject({
				email: z.string(),
				document: z.string(),
				documentType: z.enum(['CPF', 'CNPJ', 'Other']),
				creditLimit: z.number().optional(),
				tolerance: z.number().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			balance: z.number().nullish(),
			document: z.string().nullish(),
			status: z.string().nullish(),
			documentType: z.string().nullish(),
			creditLimit: z.number().nullish(),
			updatedAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			availableCredit: z.number().nullish(),
			preAuthorizedCredit: z.number().nullish(),
			email: z.string().nullish(),
			tolerance: z.number().nullish(),
			availableBalance: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/creditcontrol/accounts/${encodeURIComponent(a['creditAccountId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'logistics.deactivateDock': operation(
		'Deactivate dock',
		'destructive',
		z.strictObject({ dockId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/docks/${encodeURIComponent(a['dockId'])}/deactivation`,
			method: 'POST',
			empty: 204,
		}),
	),
	'logistics.deleteDock': operation(
		'Delete dock',
		'destructive',
		z.strictObject({ dockId: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/docks/${encodeURIComponent(a['dockId'])}`,
			method: 'DELETE',
		}),
	),
	'logistics.deletePickupPoint': operation(
		'Delete pickup point',
		'destructive',
		z.strictObject({ pickupPointId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/logistics/pvt/configuration/pickuppoints/${encodeURIComponent(a['pickupPointId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'logistics.deletePolygon': operation(
		'Delete polygon',
		'destructive',
		z.strictObject({ polygonName: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/geoshape/${encodeURIComponent(a['polygonName'])}`,
			method: 'DELETE',
		}),
	),
	'logistics.removeBlockedDeliveryWindows': operation(
		'Remove blocked delivery windows',
		'destructive',
		z.strictObject({ carrierId: segment, body: z.string() }),
		z.boolean(),
		(a) => ({
			path: `/api/logistics/pvt/configuration/carriers/${encodeURIComponent(a['carrierId'])}/removedayofweekblocked`,
			method: 'POST',
			body: a.body,
		}),
	),
	'marketplace.deleteAffiliateByID': operation(
		'Delete affiliate by ID',
		'destructive',
		z.strictObject({ affiliateId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/fulfillment/pvt/affiliates/${encodeURIComponent(a['affiliateId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'marketplace.deleteSellerLead': operation(
		'Delete seller lead',
		'destructive',
		z.strictObject({ sellerLeadId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads/${encodeURIComponent(a['sellerLeadId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'marketplace.removeSellerCommissionsByCategoryID': operation(
		'Remove seller commissions by category ID',
		'destructive',
		z.strictObject({ sellerId: segment, categoryId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/commissions/${encodeURIComponent(a['categoryId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'marketplace.resendSellerLeadInvite': operation(
		'Resend seller lead invite',
		'destructive',
		z.strictObject({
			sellerLeadId: segment,
			body: z.strictObject({ status: z.enum(['Invited']) }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/seller-leads/${encodeURIComponent(a['sellerLeadId'])}/status`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'marketplace.upsertSellerCommissionsInBulk': operation(
		'Upsert seller commissions in bulk',
		'destructive',
		z.strictObject({
			sellerId: segment,
			body: z.array(
				z.strictObject({
					categoryId: z.string(),
					categoryFullPath: z.string(),
					productCommissionPercentage: z.number(),
					freightCommissionPercentage: z.number(),
				}),
			),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/seller-register/pvt/sellers/${encodeURIComponent(a['sellerId'])}/commissions`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'orders.cancelOrder': operation(
		'Cancel order',
		'destructive',
		z.strictObject({
			orderId: segment,
			body: z.strictObject({ reason: z.string().optional() }),
		}),
		z.looseObject({
			date: z.string().nullish(),
			orderId: z.string(),
			receipt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/cancel`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.createOrUpdateHookConfiguration': operation(
		'Create or update hook configuration',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				filter: z.strictObject({
					type: z.string(),
					status: z.array(z.union([z.string(), z.string()])).optional(),
					expression: z.string().optional(),
					disableSingleFire: z.boolean().optional(),
				}),
				hook: z.strictObject({
					url: z.string(),
					headers: z.record(z.string(), z.json()),
				}),
			}),
		}),
		z.looseObject({
			Domain: z.string(),
			OrderId: z.string().nullish(),
			State: z.string().nullish(),
			LastState: z.string().nullish(),
			LastChange: z.string().nullish(),
			CurrentChange: z.string().nullish(),
			Origin: z
				.looseObject({ Account: z.string(), Key: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/api/orders/hook/config`, method: 'POST', body: a.body }),
	),
	'orders.createOrderModifications': operation(
		'Create order modifications',
		'destructive',
		z.strictObject({
			accountName: z.string(),
			changeOrderId: segment,
			body: z.strictObject({
				reason: z.string(),
				replace: z.array(z.record(z.string(), z.json())).optional(),
				settings: z
					.strictObject({
						paymentConfiguration: z.record(z.string(), z.json()).optional(),
						rolloutConfiguration: z.record(z.string(), z.json()).optional(),
						pipelineConfiguration: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			requestId: z.string(),
			workflowId: z.string().nullish(),
			reason: z.string().nullish(),
			manualDiscountValue: z.int().nullish(),
			manualIncrementValue: z.int().nullish(),
			totalChangeValue: z.int().nullish(),
			totals: z.array(z.string()).nullish(),
			add: z.array(z.string()).nullish(),
			remove: z.array(z.string()).nullish(),
			replace: z.array(z.json()).nullish(),
			date: z.string().nullish(),
			origin: z
				.looseObject({
					account: z.string(),
					orderId: z.string().nullish(),
					component: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			settings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/${encodeURIComponent(a['changeOrderId'])}/changes`,
			query: { accountName: a['accountName'] },
			method: 'PATCH',
			body: a.body,
		}),
	),
	'orders.orderInvoiceNotification': operation(
		'Order invoice notification',
		'destructive',
		z.strictObject({
			orderId: segment,
			body: z.strictObject({
				type: z.enum(['Output', 'Input']),
				issuanceDate: z.string(),
				invoiceNumber: z.string(),
				invoiceValue: z.string(),
				invoiceKey: z.string().optional(),
				invoiceUrl: z.string().optional(),
				embeddedInvoice: z.string().optional(),
				courier: z.string().optional(),
				trackingNumber: z.string().optional(),
				trackingUrl: z.string().optional(),
				dispatchedDate: z.string().optional(),
				items: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			date: z.string().nullish(),
			orderId: z.string(),
			receipt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/invoice`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.previewOrderModifications': operation(
		'Preview order modifications',
		'destructive',
		z.strictObject({
			an: z.string(),
			changeOrderId: segment,
			body: z.strictObject({
				reason: z.string(),
				replace: z.array(z.record(z.string(), z.json())),
				settings: z
					.strictObject({
						paymentConfiguration: z.record(z.string(), z.json()).optional(),
						rolloutConfiguration: z.record(z.string(), z.json()).optional(),
						pipelineConfiguration: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			reason: z.string(),
			manualDiscountValue: z.int().nullish(),
			manualIncrementValue: z.int().nullish(),
			totalChangeValue: z.int().nullish(),
			totals: z.array(z.json()).nullish(),
			add: z.array(z.string()).nullish(),
			remove: z.array(z.string()).nullish(),
			replace: z.array(z.json()).nullish(),
			date: z.string().nullish(),
			origin: z
				.looseObject({
					account: z.string(),
					orderId: z.string().nullish(),
					component: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			settings: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/${encodeURIComponent(a['changeOrderId'])}/changes/preview`,
			query: { an: a['an'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.registerModificationsOnOrder': operation(
		'Register modifications on order',
		'destructive',
		z.strictObject({
			orderId: segment,
			body: z.strictObject({
				requestId: z.string(),
				reason: z.string(),
				discountValue: z.int(),
				incrementValue: z.int(),
				itemsRemoved: z.array(z.record(z.string(), z.json())).optional(),
				itemsAdded: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
		z.looseObject({
			date: z.string().nullish(),
			orderId: z.string(),
			receipt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/changes`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.retryOrderModifications': operation(
		'Retry order modifications',
		'destructive',
		z.strictObject({
			an: z.string(),
			changeOrderId: segment,
			changeRequestId: segment,
			body: z.strictObject({
				reason: z.string(),
				replace: z.array(z.record(z.string(), z.json())).optional(),
				settings: z
					.strictObject({
						paymentConfiguration: z.record(z.string(), z.json()).optional(),
						rolloutConfiguration: z.record(z.string(), z.json()).optional(),
						pipelineConfiguration: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/order-system/orders/${encodeURIComponent(a['changeOrderId'])}/changes/${encodeURIComponent(a['changeRequestId'])}/retry`,
			query: { an: a['an'] },
			method: 'POST',
			body: a.body,
			empty: 204,
		}),
	),
	'orders.startHandlingOrder': operation(
		'Start handling order',
		'destructive',
		z.strictObject({ orderId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/start-handling`,
			method: 'POST',
			empty: 204,
		}),
	),
	'orders.testJSONataExpression': operation(
		'Test JSONata expression',
		'destructive',
		z.strictObject({
			body: z.strictObject({ Expression: z.string(), Document: z.string() }),
		}),
		z.boolean(),
		(a) => ({
			path: `/api/orders/expressions/jsonata`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateOrderModificationsSettings': operation(
		'Update Order modifications settings',
		'destructive',
		z.strictObject({
			an: z.string(),
			body: z.strictObject({
				paymentConfiguration: z
					.strictObject({
						customPaymentSystemsAllowed: z
							.array(z.union([z.string(), z.string()]))
							.optional(),
					})
					.optional(),
				rolloutConfiguration: z
					.strictObject({
						enableApi: z.boolean().optional(),
						enableAdminOrders: z.record(z.string(), z.json()).optional(),
						enableMyOrders: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				pipelineConfiguration: z
					.strictObject({
						enableTaxHubRecalculation: z.boolean().optional(),
						compensateShippingChanges: z.boolean().optional(),
						enablePromotionRecalculation: z.boolean().optional(),
						enableNativeTaxRecalculation: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			paymentConfiguration: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0),
			rolloutConfiguration: z
				.looseObject({
					usingDefaultBehavior: z.boolean(),
					enableApi: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			pipelineConfiguration: z
				.looseObject({
					enableTaxHubRecalculation: z.boolean(),
					compensateShippingChanges: z.boolean().nullish(),
					enablePromotionRecalculation: z.boolean().nullish(),
					enableNativeTaxRecalculation: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/order-system/orders/changes/settings`,
			query: { an: a['an'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'orders.updateOrderSPartialInvoiceSendTrackingNumber': operation(
		"Update order's partial invoice (send tracking number)",
		'destructive',
		z.strictObject({
			orderId: segment,
			invoiceNumber: segment,
			body: z.strictObject({
				trackingNumber: z.string(),
				trackingUrl: z.string(),
				dispatchedDate: z.string(),
				courier: z.string(),
			}),
		}),
		z.looseObject({
			date: z.string().nullish(),
			orderId: z.string(),
			receipt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/oms/pvt/orders/${encodeURIComponent(a['orderId'])}/invoice/${encodeURIComponent(a['invoiceNumber'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'pickPack.createBinLocation': operation(
		'Create bin location',
		'destructive',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			body: z.strictObject({ location: z.string() }),
		}),
		z.looseObject({
			location: z.string(),
			hostname: z.string().nullish(),
			warehouseId: z.string().nullish(),
			skuId: z.string().nullish(),
		}),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'pickPack.deleteAllBinLocations': operation(
		'Delete all bin locations',
		'destructive',
		z.strictObject({ skuId: segment }),
		z.array(z.json()),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses`,
			method: 'DELETE',
		}),
	),
	'pickPack.deleteBinLocation': operation(
		'Delete bin location',
		'destructive',
		z.strictObject({ skuId: segment, warehouseId: segment }),
		z.array(z.json()),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
			method: 'DELETE',
		}),
	),
	'pickPack.updateBinLocation': operation(
		'Update bin location',
		'destructive',
		z.strictObject({
			skuId: segment,
			warehouseId: segment,
			body: z.strictObject({ location: z.string() }),
		}),
		z.looseObject({
			location: z.string(),
			hostname: z.string().nullish(),
			warehouseId: z.string().nullish(),
			skuId: z.string().nullish(),
		}),
		(a) => ({
			path: `/vtex_pickandpack/${encodeURIComponent(a['skuId'])}/warehouses/${encodeURIComponent(a['warehouseId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'pickPack.updateOrderDeadline': operation(
		'Update order deadline',
		'destructive',
		z.strictObject({
			orderId: segment,
			body: z.strictObject({
				description: z.string(),
				max: z.string(),
				min: z.string(),
			}),
		}),
		z.looseObject({
			order: z
				.looseObject({ orderId: z.string() })
				.refine((v) => Object.keys(v).length > 0),
			success: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/vtex_pickandpack/orders/${encodeURIComponent(a['orderId'])}/deadline`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'promotions.archiveCouponByCouponCode': operation(
		'Archive coupon by coupon code',
		'destructive',
		z.strictObject({ couponCode: segment }),
		z.string(),
		(a) => ({
			path: `/api/rnb/pvt/archive/coupon/${encodeURIComponent(a['couponCode'])}`,
			method: 'POST',
		}),
	),
	'promotions.archivePromotionOrTax': operation(
		'Archive promotion or tax',
		'destructive',
		z.strictObject({ idCalculatorConfiguration: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/rnb/pvt/archive/calculatorConfiguration/${encodeURIComponent(a['idCalculatorConfiguration'])}`,
			method: 'POST',
			empty: 204,
		}),
	),
	'promotions.createCampaignAudience': operation(
		'Create campaign audience',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				beginDateUtc: z.string().optional(),
				endDateUtc: z.string().optional(),
				id: z.string().optional(),
				name: z.string().optional(),
				isActive: z.boolean().optional(),
				isAndOperator: z.boolean().optional(),
				isArchived: z.boolean().optional(),
				lastModified: z
					.strictObject({
						dateUtc: z.string().optional(),
						user: z.string().optional(),
					})
					.optional(),
				targetConfigurations: z
					.array(z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z.looseObject({
			beginDateUtc: z.string().nullish(),
			endDateUtc: z.string().nullish(),
			id: z.string(),
			name: z.string().nullish(),
			isActive: z.boolean().nullish(),
			isAndOperator: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			lastModified: z
				.looseObject({ dateUtc: z.string(), user: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			targetConfigurations: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/campaignConfiguration`,
			method: 'POST',
			body: a.body,
		}),
	),
	'promotions.createMultipleCoupons': operation(
		'Create multiple coupons',
		'destructive',
		z.strictObject({
			body: z.array(
				z.strictObject({
					quantity: z.int(),
					couponConfiguration: z.record(z.string(), z.json()),
				}),
			),
		}),
		z.array(z.string()),
		(a) => ({
			path: `/api/rnb/pvt/multiple-coupons`,
			method: 'POST',
			body: a.body,
		}),
	),
	'promotions.createOrUpdateCoupon': operation(
		'Create or update coupon',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				utmSource: z.string(),
				utmCampaign: z.string().optional(),
				couponCode: z.string(),
				isArchived: z.boolean().optional(),
				maxItemsPerClient: z.int(),
				expirationIntervalPerUse: z.string(),
				maxUsage: z.int().optional(),
			}),
		}),
		z.looseObject({
			lastModifiedUtc: z.string(),
			utmSource: z.string().nullish(),
			utmCampaign: z.string().nullish(),
			couponCode: z.string().nullish(),
			isArchived: z.boolean().nullish(),
			maxItemsPerClient: z.int().nullish(),
			expirationIntervalPerUse: z.string().nullish(),
			maxUsage: z.int().nullish(),
		}),
		(a) => ({ path: `/api/rnb/pvt/coupon`, method: 'POST', body: a.body }),
	),
	'promotions.createOrUpdatePromotionOrTax': operation(
		'Create or update promotion or tax',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				idCalculatorConfiguration: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				beginDateUtc: z.string(),
				endDateUtc: z.string().optional(),
				lastModified: z.string().optional(),
				daysAgoOfPurchases: z.int().optional(),
				isActive: z.boolean(),
				isArchived: z.boolean().optional(),
				isFeatured: z.boolean().optional(),
				disableDeal: z.boolean().optional(),
				activeDaysOfWeek: z.array(z.string()).optional(),
				offset: z.int().optional(),
				activateGiftsMultiplier: z.boolean().optional(),
				newOffset: z.number().optional(),
				maxPricesPerItems: z.array(z.string()).optional(),
				cumulative: z.boolean().optional(),
				discountType: z.string().optional(),
				nominalShippingDiscountValue: z.number().optional(),
				absoluteShippingDiscountValue: z.number().optional(),
				nominalDiscountValue: z.number().optional(),
				nominalDiscountType: z.string().optional(),
				maximumUnitPriceDiscount: z.number().optional(),
				percentualDiscountValue: z.number().optional(),
				rebatePercentualDiscountValue: z.number().optional(),
				percentualShippingDiscountValue: z.number(),
				percentualTax: z.number().optional(),
				shippingPercentualTax: z.number().optional(),
				percentualDiscountValueList1: z.number().optional(),
				percentualDiscountValueList2: z.number().optional(),
				skusGift: z
					.strictObject({
						quantitySelectable: z.int().optional(),
						gifts: z.array(z.union([z.string(), z.string()])).optional(),
					})
					.optional(),
				nominalRewardValue: z.number().optional(),
				percentualRewardValue: z.number().optional(),
				orderStatusRewardValue: z.string().optional(),
				maxNumberOfAffectedItems: z.int().optional(),
				maxNumberOfAffectedItemsGroupKey: z
					.enum(['perProductId', 'perCart', 'perSku'])
					.optional(),
				applyToAllShippings: z.boolean().optional(),
				nominalTax: z.number().optional(),
				origin: z.string(),
				idSeller: z.string().optional(),
				idSellerIsInclusive: z.boolean().optional(),
				idsSalesChannel: z.array(z.string()).optional(),
				areSalesChannelIdsExclusive: z.boolean().optional(),
				marketingTags: z.array(z.string()).optional(),
				marketingTagsAreNotInclusive: z.boolean().optional(),
				paymentsMethods: z.array(z.record(z.string(), z.json())).optional(),
				stores: z.array(z.string()).optional(),
				campaigns: z.array(z.string()).optional(),
				conditionsIds: z.array(z.string()).optional(),
				storesAreInclusive: z.boolean().optional(),
				categories: z.array(z.record(z.string(), z.json())).optional(),
				categoriesAreInclusive: z.boolean().optional(),
				brands: z.array(z.record(z.string(), z.json())).optional(),
				brandsAreInclusive: z.boolean().optional(),
				products: z.array(z.record(z.string(), z.json())).optional(),
				productsAreInclusive: z.boolean().optional(),
				skus: z.array(z.record(z.string(), z.json())).optional(),
				skusAreInclusive: z.boolean().optional(),
				utmSource: z.string().optional(),
				utmCampaign: z.string().optional(),
				collections1BuyTogether: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				collections2BuyTogether: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				minimumQuantityBuyTogether: z.int().optional(),
				quantityToAffectBuyTogether: z.int().optional(),
				enableBuyTogetherPerSku: z.boolean().optional(),
				listSku1BuyTogether: z.array(z.record(z.string(), z.json())).optional(),
				listSku2BuyTogether: z.array(z.record(z.string(), z.json())).optional(),
				coupon: z.array(z.string()).optional(),
				totalValueFloor: z.number().optional(),
				totalValueCeling: z.number().optional(),
				totalValueIncludeAllItems: z.boolean().optional(),
				totalValueMode: z.string().optional(),
				collections: z.array(z.record(z.string(), z.json())).optional(),
				collectionsIsInclusive: z.boolean().optional(),
				restrictionsBins: z.array(z.string()).optional(),
				cardIssuers: z.array(z.string()).optional(),
				totalValuePurchase: z.number().optional(),
				slasIds: z.array(z.string()).optional(),
				isSlaSelected: z.boolean().optional(),
				isFirstBuy: z.boolean().optional(),
				firstBuyIsProfileOptimistic: z.boolean().optional(),
				compareListPriceAndPrice: z.boolean().optional(),
				isDifferentListPriceAndPrice: z.boolean().optional(),
				zipCodeRanges: z.array(z.record(z.string(), z.json())).optional(),
				itemMaxPrice: z.number().optional(),
				itemMinPrice: z.number().optional(),
				installment: z.int().optional(),
				isMinMaxInstallments: z.boolean().optional(),
				minInstallment: z.int().optional(),
				maxInstallment: z.int().optional(),
				merchants: z.array(z.string()).optional(),
				clusterExpressions: z.array(z.string()).optional(),
				paymentsRules: z.array(z.string()).optional(),
				giftListTypes: z.array(z.string()).optional(),
				productsSpecifications: z.array(z.string()).optional(),
				affiliates: z.array(z.record(z.string(), z.json())).optional(),
				maxUsage: z.int().optional(),
				maxUsagePerClient: z.int().optional(),
				shouldDistributeDiscountAmongMatchedItems: z.boolean().optional(),
				multipleUsePerClient: z.boolean().optional(),
				accumulateWithManualPrice: z.boolean().optional(),
				type: z.string(),
				useNewProgressiveAlgorithm: z.boolean().optional(),
				percentualDiscountValueList: z.array(z.number()).optional(),
				optIn: z
					.strictObject({
						sellers: z.array(z.union([z.string(), z.string()])).optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			idCalculatorConfiguration: z.string().nullish(),
			name: z.string(),
			description: z.string().nullish(),
			beginDateUtc: z.string().nullish(),
			endDateUtc: z.string().nullish(),
			lastModified: z.string().nullish(),
			daysAgoOfPurchases: z.int().nullish(),
			isActive: z.boolean().nullish(),
			isArchived: z.boolean().nullish(),
			isFeatured: z.boolean().nullish(),
			disableDeal: z.boolean().nullish(),
			activeDaysOfWeek: z.array(z.string()).nullish(),
			offset: z.int().nullish(),
			activateGiftsMultiplier: z.boolean().nullish(),
			newOffset: z.number().nullish(),
			maxPricesPerItems: z.array(z.string()).nullish(),
			cumulative: z.boolean().nullish(),
			discountType: z.string().nullish(),
			nominalShippingDiscountValue: z.number().nullish(),
			absoluteShippingDiscountValue: z.number().nullish(),
			nominalDiscountValue: z.number().nullish(),
			maximumUnitPriceDiscount: z.number().nullish(),
			percentualDiscountValue: z.number().nullish(),
			rebatePercentualDiscountValue: z.number().nullish(),
			percentualShippingDiscountValue: z.number().nullish(),
			percentualTax: z.number().nullish(),
			shippingPercentualTax: z.number().nullish(),
			percentualDiscountValueList1: z.number().nullish(),
			percentualDiscountValueList2: z.number().nullish(),
			skusGift: z
				.looseObject({ quantitySelectable: z.int(), gifts: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			nominalRewardValue: z.number().nullish(),
			percentualRewardValue: z.number().nullish(),
			orderStatusRewardValue: z.string().nullish(),
			maxNumberOfAffectedItems: z.int().nullish(),
			maxNumberOfAffectedItemsGroupKey: z.string().nullish(),
			applyToAllShippings: z.boolean().nullish(),
			nominalTax: z.number().nullish(),
			origin: z.string().nullish(),
			idSeller: z.string().nullish(),
			idSellerIsInclusive: z.boolean().nullish(),
			idsSalesChannel: z.array(z.string()).nullish(),
			areSalesChannelIdsExclusive: z.boolean().nullish(),
			marketingTags: z.array(z.string()).nullish(),
			marketingTagsAreNotInclusive: z.boolean().nullish(),
			paymentsMethods: z.array(z.json()).nullish(),
			stores: z.array(z.string()).nullish(),
			campaigns: z.array(z.string()).nullish(),
			conditionsIds: z.array(z.string()).nullish(),
			storesAreInclusive: z.boolean().nullish(),
			categories: z.array(z.json()).nullish(),
			categoriesAreInclusive: z.boolean().nullish(),
			brands: z.array(z.json()).nullish(),
			brandsAreInclusive: z.boolean().nullish(),
			products: z.array(z.json()).nullish(),
			productsAreInclusive: z.boolean().nullish(),
			skus: z.array(z.json()).nullish(),
			skusAreInclusive: z.boolean().nullish(),
			utmSource: z.string().nullish(),
			utmCampaign: z.string().nullish(),
			collections1BuyTogether: z.array(z.json()).nullish(),
			collections2BuyTogether: z.array(z.json()).nullish(),
			minimumQuantityBuyTogether: z.int().nullish(),
			quantityToAffectBuyTogether: z.int().nullish(),
			enableBuyTogetherPerSku: z.boolean().nullish(),
			listSku1BuyTogether: z.array(z.json()).nullish(),
			listSku2BuyTogether: z.array(z.json()).nullish(),
			coupon: z.array(z.string()).nullish(),
			totalValueFloor: z.number().nullish(),
			totalValueCeling: z.number().nullish(),
			totalValueIncludeAllItems: z.boolean().nullish(),
			totalValueMode: z.string().nullish(),
			collections: z.array(z.json()).nullish(),
			collectionsIsInclusive: z.boolean().nullish(),
			restrictionsBins: z.array(z.string()).nullish(),
			cardIssuers: z.array(z.string()).nullish(),
			totalValuePurchase: z.number().nullish(),
			slasIds: z.array(z.string()).nullish(),
			isSlaSelected: z.boolean().nullish(),
			isFirstBuy: z.boolean().nullish(),
			firstBuyIsProfileOptimistic: z.boolean().nullish(),
			compareListPriceAndPrice: z.boolean().nullish(),
			isDifferentListPriceAndPrice: z.boolean().nullish(),
			zipCodeRanges: z.array(z.json()).nullish(),
			itemMaxPrice: z.number().nullish(),
			itemMinPrice: z.number().nullish(),
			installment: z.int().nullish(),
			isMinMaxInstallments: z.boolean().nullish(),
			minInstallment: z.int().nullish(),
			maxInstallment: z.int().nullish(),
			merchants: z.array(z.string()).nullish(),
			clusterExpressions: z.array(z.string()).nullish(),
			paymentsRules: z.array(z.string()).nullish(),
			giftListTypes: z.array(z.string()).nullish(),
			productsSpecifications: z.array(z.string()).nullish(),
			affiliates: z.array(z.json()).nullish(),
			maxUsage: z.int().nullish(),
			maxUsagePerClient: z.int().nullish(),
			shouldDistributeDiscountAmongMatchedItems: z.boolean().nullish(),
			multipleUsePerClient: z.boolean().nullish(),
			accumulateWithManualPrice: z.boolean().nullish(),
			type: z.string().nullish(),
			useNewProgressiveAlgorithm: z.boolean().nullish(),
			percentualDiscountValueList: z.array(z.number()).nullish(),
			optIn: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rnb/pvt/calculatorconfiguration`,
			method: 'POST',
			body: a.body,
		}),
	),
	'promotions.generateCouponsInBulk': operation(
		'Generate coupons in bulk',
		'destructive',
		z.strictObject({
			quantity: z.int(),
			body: z.strictObject({
				utmSource: z.string(),
				utmCampaign: z.string(),
				couponCode: z.string(),
				maxItemsPerClient: z.int(),
				expirationIntervalPerUse: z.string(),
			}),
		}),
		z.array(z.string()),
		(a) => ({
			path: `/api/rnb/pvt/coupons`,
			query: { quantity: a['quantity'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'promotions.unarchiveCouponByCouponCode': operation(
		'Unarchive coupon by coupon code',
		'destructive',
		z.strictObject({ couponCode: segment }),
		z.string(),
		(a) => ({
			path: `/api/rnb/pvt/unarchive/coupon/${encodeURIComponent(a['couponCode'])}`,
			method: 'POST',
		}),
	),
	'promotions.unarchivePromotionOrTax': operation(
		'Unarchive promotion or tax',
		'destructive',
		z.strictObject({ idCalculatorConfiguration: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/rnb/pvt/unarchive/calculatorConfiguration/${encodeURIComponent(a['idCalculatorConfiguration'])}`,
			method: 'POST',
			empty: 204,
		}),
	),
	'promotionsV2.archiveACouponBatch': operation(
		'Archive a coupon batch',
		'destructive',
		z.strictObject({ groupingKey: segment }),
		z.number(),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group/${encodeURIComponent(a['groupingKey'])}/archive`,
			method: 'PUT',
		}),
	),
	'promotionsV2.createCouponBatches': operation(
		'Create coupon batches',
		'destructive',
		z.strictObject({
			body: z.array(
				z.strictObject({
					couponConfiguration: z.record(z.string(), z.json()),
					quantity: z.string(),
				}),
			),
		}),
		z.array(z.string()),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group`,
			method: 'POST',
			body: a.body,
		}),
	),
	'promotionsV2.editCouponBatchConfiguration': operation(
		'Edit coupon batch configuration',
		'destructive',
		z.strictObject({
			groupingKey: segment,
			body: z.strictObject({
				utmSource: z.string().optional(),
				utmCampaign: z.string().optional(),
				isArchived: z.boolean(),
				maxItemsPerClient: z.number().optional(),
				expirationIntervalPerUse: z.string().optional(),
				maxUsage: z.number(),
			}),
		}),
		z.array(z.string()),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group/${encodeURIComponent(a['groupingKey'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'promotionsV2.unarchiveACouponBatch': operation(
		'Unarchive a coupon batch',
		'destructive',
		z.strictObject({ groupingKey: segment }),
		z.number(),
		(a) => ({
			path: `/api/rnb/v2/pvt/coupon/group/${encodeURIComponent(a['groupingKey'])}/unarchive`,
			method: 'PUT',
		}),
	),
	'quotes.acknowledgeQuote': operation(
		'Acknowledge quote',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/acknowledge`,
			method: 'POST',
		}),
	),
	'quotes.convertQuoteToCart': operation(
		'Convert quote to cart',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({ orderFormId: z.string() }),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/convert`,
			method: 'POST',
		}),
	),
	'quotes.createQuote': operation(
		'Create quote',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				origin: z.enum(['SalesApp', 'Portal', 'API', 'Manual', 'Checkout']),
				label: z.string().optional(),
				negotiation: z.strictObject({
					items: z.array(z.record(z.string(), z.json())),
					customer: z.record(z.string(), z.json()).optional(),
					shopper: z.record(z.string(), z.json()).optional(),
					serviceLocation: z.record(z.string(), z.json()).optional(),
					shipping: z.record(z.string(), z.json()).optional(),
					payment: z.record(z.string(), z.json()).optional(),
					customData: z.record(z.string(), z.json()).optional(),
				}),
				linkedContract: z
					.strictObject({
						id: z.string().optional(),
						version: z.string().optional(),
						termsRef: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({ path: `/api/quoting/quotes`, method: 'POST', body: a.body }),
	),
	'quotes.createQuoteComment': operation(
		'Create quote comment',
		'destructive',
		z.strictObject({
			quoteId: segment,
			body: z.strictObject({
				content: z.string(),
				visibility: z.enum(['Public', 'Internal']),
			}),
		}),
		z.looseObject({
			id: z.string(),
			quoteId: z.string().nullish(),
			authorId: z.string().nullish(),
			authorType: z.string().nullish(),
			content: z.string().nullish(),
			visibility: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/comments`,
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.declineQuote': operation(
		'Decline quote',
		'destructive',
		z.strictObject({
			quoteId: segment,
			body: z.strictObject({ reason: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/decline`,
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.deleteQuoteComment': operation(
		'Delete quote comment',
		'destructive',
		z.strictObject({ quoteId: segment, commentId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/comments/${encodeURIComponent(a['commentId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'quotes.importCartAsQuote': operation(
		'Import cart as quote',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				source: z.enum(['orderForm']),
				content: z.string(),
				submit: z.boolean(),
				origin: z.enum(['SalesApp', 'Portal', 'API', 'Manual', 'Checkout']),
				label: z.string().optional(),
				requesterDescription: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/import`,
			method: 'POST',
			body: a.body,
		}),
	),
	'quotes.retractQuoteToDraft': operation(
		'Retract quote to draft',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/retract-to-draft`,
			method: 'POST',
		}),
	),
	'quotes.retractQuoteToReview': operation(
		'Retract quote to review',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/retract-to-review`,
			method: 'POST',
		}),
	),
	'quotes.reviewQuote': operation(
		'Review quote',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/review`,
			method: 'POST',
		}),
	),
	'quotes.submitQuote': operation(
		'Submit quote',
		'destructive',
		z.strictObject({ quoteId: segment }),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}/actions/submit`,
			method: 'POST',
		}),
	),
	'quotes.updateQuote': operation(
		'Update quote',
		'destructive',
		z.strictObject({
			quoteId: segment,
			body: z.strictObject({
				owner: z.string().optional(),
				ownerRole: z.string().optional(),
				label: z.string().optional(),
				participants: z.array(z.record(z.string(), z.json())).optional(),
				negotiation: z
					.strictObject({
						items: z.array(z.record(z.string(), z.json())).optional(),
						customer: z.record(z.string(), z.json()).optional(),
						shopper: z.record(z.string(), z.json()).optional(),
						serviceLocation: z.record(z.string(), z.json()).optional(),
						shipping: z.record(z.string(), z.json()).optional(),
						payment: z.record(z.string(), z.json()).optional(),
						customData: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				linkedContract: z
					.strictObject({
						id: z.string().optional(),
						version: z.string().optional(),
						termsRef: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			status: z.string().nullish(),
			origin: z.string().nullish(),
			label: z.string().nullish(),
			createdBy: z.string().nullish(),
			owner: z.string().nullish(),
			ownerRole: z.string().nullish(),
			participants: z.array(z.json()).nullish(),
			approvals: z.array(z.json()).nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			expiresAt: z.string().nullish(),
			requestedBy: z.string().nullish(),
			requestedAt: z.string().nullish(),
			assignedReviewerId: z.string().nullish(),
			reviewedAt: z.string().nullish(),
			declinedBy: z.string().nullish(),
			declinedAt: z.string().nullish(),
			declineReason: z.string().nullish(),
			convertedBy: z.string().nullish(),
			convertedAt: z.string().nullish(),
			linkedContract: z
				.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					termsRef: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cartId: z.string().nullish(),
			requesterDescription: z.string().nullish(),
			negotiation: z
				.looseObject({ amount: z.number(), totalQuantity: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			warnings: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/quoting/quotes/${encodeURIComponent(a['quoteId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'subscriptions.addItemToSubscription': operation(
		'Add item to subscription',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				skuId: z.string(),
				quantity: z.int(),
				manualPrice: z.number().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			customerId: z.string().nullish(),
			customerEmail: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isSkipped: z.boolean().nullish(),
			nextPurchaseDate: z.string().nullish(),
			lastPurchaseDate: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingAddress: z
				.looseObject({
					addressId: z.string(),
					addressType: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseSettings: z
				.looseObject({
					currencyCode: z.string(),
					selectedSla: z.string().nullish(),
					salesChannel: z.string().nullish(),
					seller: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cycleCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			items: z.array(z.json()).nullish(),
			lastCycleId: z.string().nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}/items`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.createSubscription': operation(
		'Create subscription',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customerEmail: z.string(),
				title: z.string().optional(),
				status: z
					.enum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED', 'MISSING'])
					.optional(),
				nextPurchaseDate: z.string().optional(),
				catalogAttachment: z.string().optional(),
				plan: z.strictObject({
					id: z.string(),
					frequency: z.record(z.string(), z.json()),
					validity: z.record(z.string(), z.json()).optional(),
					purchaseDay: z.string().optional(),
				}),
				shippingAddress: z.strictObject({
					addressId: z.string(),
					addressType: z.enum(['residential', 'pickup']),
				}),
				purchaseSettings: z.strictObject({
					paymentMethod: z.record(z.string(), z.json()),
					currencyCode: z.string().optional(),
					selectedSla: z.string().optional(),
					salesChannel: z.string(),
					seller: z.string().optional(),
				}),
				items: z.array(z.record(z.string(), z.json())),
			}),
		}),
		z.looseObject({
			id: z.string(),
			customerId: z.string().nullish(),
			customerEmail: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isSkipped: z.boolean().nullish(),
			nextPurchaseDate: z.string().nullish(),
			lastPurchaseDate: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingAddress: z
				.looseObject({
					addressId: z.string(),
					addressType: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseSettings: z
				.looseObject({
					currencyCode: z.string(),
					selectedSla: z.string().nullish(),
					salesChannel: z.string().nullish(),
					seller: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cycleCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			items: z.array(z.json()).nullish(),
			lastCycleId: z.string().nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.editItemFromSubscription': operation(
		'Edit item from subscription',
		'destructive',
		z.strictObject({
			id: segment,
			itemId: segment,
			body: z.strictObject({
				status: z
					.enum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED', 'MISSING'])
					.optional(),
				isSkipped: z.boolean().optional(),
				quantity: z.int().optional(),
				manualPrice: z.number().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			customerId: z.string().nullish(),
			customerEmail: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isSkipped: z.boolean().nullish(),
			nextPurchaseDate: z.string().nullish(),
			lastPurchaseDate: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingAddress: z
				.looseObject({
					addressId: z.string(),
					addressType: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseSettings: z
				.looseObject({
					currencyCode: z.string(),
					selectedSla: z.string().nullish(),
					salesChannel: z.string().nullish(),
					seller: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cycleCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			items: z.array(z.json()).nullish(),
			lastCycleId: z.string().nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}/items/${encodeURIComponent(a['itemId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'subscriptions.editSubscriptionsSettings': operation(
		'Edit subscriptions settings',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				slaOption: z.enum([
					'NONE',
					'CHEAPEST',
					'CUSTOMER_CHOICE',
					'STORE_CHOICE',
				]),
				defaultSla: z.string(),
				isUsingV3: z.boolean(),
				onMigrationProcess: z.boolean(),
				executionHourInUtc: z.int(),
				workflowVersion: z.string(),
				deliveryChannels: z.array(z.enum(['delivery', 'pickupInPoint'])),
				randomIdGeneration: z.boolean(),
				isMultipleInstallmentsEnabledOnCreation: z.boolean(),
				isMultipleInstallmentsEnabledOnUpdate: z.boolean(),
				attachmentPreferences: z
					.strictObject({
						enableAttachments: z.boolean().optional(),
						splitSameSkuWithDifferentAttachments: z.boolean().optional(),
					})
					.optional(),
				orderCustomDataAppId: z.string(),
				postponeExpiration: z.boolean(),
				manualPriceAllowed: z.boolean(),
				useItemPriceFromOriginalOrder: z.boolean(),
			}),
		}),
		z.looseObject({
			slaOption: z.string(),
			defaultSla: z.string().nullish(),
			isUsingV3: z.boolean().nullish(),
			onMigrationProcess: z.boolean().nullish(),
			executionHourInUtc: z.int().nullish(),
			workflowVersion: z.string().nullish(),
			deliveryChannels: z.array(z.string()).nullish(),
			randomIdGeneration: z.boolean().nullish(),
			isMultipleInstallmentsEnabledOnCreation: z.boolean().nullish(),
			isMultipleInstallmentsEnabledOnUpdate: z.boolean().nullish(),
			attachmentPreferences: z
				.looseObject({
					enableAttachments: z.boolean(),
					splitSameSkuWithDifferentAttachments: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			orderCustomDataAppId: z.string().nullish(),
			postponeExpiration: z.boolean().nullish(),
			manualPriceAllowed: z.boolean().nullish(),
			useItemPriceFromOriginalOrder: z.boolean().nullish(),
		}),
		(a) => ({ path: `/api/rns/settings`, method: 'POST', body: a.body }),
	),
	'subscriptions.generateReport': operation(
		'Generate report',
		'destructive',
		z.strictObject({
			email: z.string().optional(),
			status: z.string().optional(),
			beginDate: z.string().optional(),
			endDate: z.string().optional(),
			reportName: segment,
		}),
		z.looseObject({
			id: z.string(),
			finished: z.boolean().nullish(),
			recordsProcessed: z.int().nullish(),
			recordsSum: z.int().nullish(),
			startDate: z.string().nullish(),
			lastUpdateTime: z.string().nullish(),
			completedDate: z.string().nullish(),
			errorCount: z.int().nullish(),
			percentageProcessed: z.number().nullish(),
			enqueueDate: z.string().nullish(),
			email: z.string().nullish(),
			canceled: z.boolean().nullish(),
			outputType: z.string().nullish(),
			zipped: z.boolean().nullish(),
			linkToDownload: z.string().nullish(),
			lastErrorMessage: z.string().nullish(),
			statusMessage: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/rns/pvt/reports/${encodeURIComponent(a['reportName'])}/documents`,
			query: {
				email: a['email'],
				status: a['status'],
				beginDate: a['beginDate'],
				endDate: a['endDate'],
			},
			method: 'POST',
		}),
	),
	'subscriptions.removeItemFromSubscription': operation(
		'Remove item from subscription',
		'destructive',
		z.strictObject({ id: segment, itemId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}/items/${encodeURIComponent(a['itemId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'subscriptions.updateSubscriptionByID': operation(
		'Update subscription by ID',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				customerEmail: z.string(),
				title: z.string().optional(),
				status: z
					.enum(['ACTIVE', 'PAUSED', 'CANCELED', 'EXPIRED', 'MISSING'])
					.optional(),
				nextPurchaseDate: z.string().optional(),
				isSkipped: z.boolean().optional(),
				plan: z
					.strictObject({
						id: z.string(),
						frequency: z.record(z.string(), z.json()),
						validity: z.record(z.string(), z.json()).optional(),
						purchaseDay: z.string().optional(),
					})
					.optional(),
				shippingAddress: z
					.strictObject({
						addressId: z.string(),
						addressType: z.enum(['residential', 'pickup']),
					})
					.optional(),
				purchaseSettings: z
					.strictObject({
						paymentMethod: z.record(z.string(), z.json()),
						currencyCode: z.string().optional(),
						selectedSla: z.string().optional(),
						salesChannel: z.string(),
						seller: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			customerId: z.string().nullish(),
			customerEmail: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			isSkipped: z.boolean().nullish(),
			nextPurchaseDate: z.string().nullish(),
			lastPurchaseDate: z.string().nullish(),
			plan: z
				.looseObject({ id: z.string(), purchaseDay: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shippingAddress: z
				.looseObject({
					addressId: z.string(),
					addressType: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			purchaseSettings: z
				.looseObject({
					currencyCode: z.string(),
					selectedSla: z.string().nullish(),
					salesChannel: z.string().nullish(),
					seller: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			cycleCount: z.int().nullish(),
			createdAt: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			items: z.array(z.json()).nullish(),
			lastCycleId: z.string().nullish(),
			customData: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/rns/pub/subscriptions/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'tasks.createNote': operation(
		'Create note',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				target: z.strictObject({
					id: z.string().optional(),
					type: z.string().optional(),
					url: z.string().optional(),
				}),
				domain: z.string(),
				description: z.string(),
				createdBy: z
					.strictObject({
						id: z.string().optional(),
						name: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			domain: z.string().nullish(),
			owner: z.string().nullish(),
			target: z
				.looseObject({
					id: z.string(),
					type: z.string().nullish(),
					url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			description: z.string().nullish(),
			creationDate: z.string().nullish(),
			lastUpdate: z.string().nullish(),
			createdBy: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					key: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/api/do/notes`, method: 'POST', body: a.body }),
	),
};
export const vtexEndpoints = {
	catalog: {
		getBrandList: operations['catalog.getBrandList'].endpoint,
		addExcludedCollectionToProductAssortment:
			operations['catalog.addExcludedCollectionToProductAssortment'].endpoint,
		addIncludedCollectionToProductAssortment:
			operations['catalog.addIncludedCollectionToProductAssortment'].endpoint,
		addSKUToSubcollection: operations['catalog.addSKUToSubcollection'].endpoint,
		addSimilarCategory: operations['catalog.addSimilarCategory'].endpoint,
		associateBrandToSubcollection:
			operations['catalog.associateBrandToSubcollection'].endpoint,
		associateCategoryToSubcollection:
			operations['catalog.associateCategoryToSubcollection'].endpoint,
		associateProductSpecification:
			operations['catalog.associateProductSpecification'].endpoint,
		associateProductSpecificationUsingSpecificationNameAndGroupName:
			operations[
				'catalog.associateProductSpecificationUsingSpecificationNameAndGroupName'
			].endpoint,
		associateSKUAttachment:
			operations['catalog.associateSKUAttachment'].endpoint,
		associateSKUService: operations['catalog.associateSKUService'].endpoint,
		associateSKUServiceAttachment:
			operations['catalog.associateSKUServiceAttachment'].endpoint,
		associateSKUSpecification:
			operations['catalog.associateSKUSpecification'].endpoint,
		associateSKUSpecificationUsingSpecificationNameAndGroupName:
			operations[
				'catalog.associateSKUSpecificationUsingSpecificationNameAndGroupName'
			].endpoint,
		copyFilesFromAnSKUToAnotherSKU:
			operations['catalog.copyFilesFromAnSKUToAnotherSKU'].endpoint,
		createAttachment: operations['catalog.createAttachment'].endpoint,
		createBrand: operations['catalog.createBrand'].endpoint,
		createCategory: operations['catalog.createCategory'].endpoint,
		createCollection: operations['catalog.createCollection'].endpoint,
		createProductAssortment:
			operations['catalog.createProductAssortment'].endpoint,
		createProductWithCategoryAndBrand:
			operations['catalog.createProductWithCategoryAndBrand'].endpoint,
		createSKU: operations['catalog.createSKU'].endpoint,
		createSKUAttribute: operations['catalog.createSKUAttribute'].endpoint,
		createSKUComplement: operations['catalog.createSKUComplement'].endpoint,
		createSKUFile: operations['catalog.createSKUFile'].endpoint,
		createSKUKit: operations['catalog.createSKUKit'].endpoint,
		createSKUServiceType: operations['catalog.createSKUServiceType'].endpoint,
		createSKUServiceValue: operations['catalog.createSKUServiceValue'].endpoint,
		createSeller: operations['catalog.createSeller'].endpoint,
		createSpecification: operations['catalog.createSpecification'].endpoint,
		createSpecificationField:
			operations['catalog.createSpecificationField'].endpoint,
		createSpecificationFieldValue:
			operations['catalog.createSpecificationFieldValue'].endpoint,
		createSpecificationGroup:
			operations['catalog.createSpecificationGroup'].endpoint,
		createSpecificationValue:
			operations['catalog.createSpecificationValue'].endpoint,
		createSubcollection: operations['catalog.createSubcollection'].endpoint,
		createSupplier: operations['catalog.createSupplier'].endpoint,
		getAllAttachments: operations['catalog.getAllAttachments'].endpoint,
		getAllCommercialConditions:
			operations['catalog.getAllCommercialConditions'].endpoint,
		getAllInactiveCollections:
			operations['catalog.getAllInactiveCollections'].endpoint,
		getAllProductAssortments:
			operations['catalog.getAllProductAssortments'].endpoint,
		getAllSKUAttributes: operations['catalog.getAllSKUAttributes'].endpoint,
		getAttachmentByID: operations['catalog.getAttachmentByID'].endpoint,
		getAttachmentTranslation:
			operations['catalog.getAttachmentTranslation'].endpoint,
		getBrandAndContext: operations['catalog.getBrandAndContext'].endpoint,
		getBrandByID: operations['catalog.getBrandByID'].endpoint,
		getBrandTranslation: operations['catalog.getBrandTranslation'].endpoint,
		getCategoryByID: operations['catalog.getCategoryByID'].endpoint,
		getCategoryTranslation:
			operations['catalog.getCategoryTranslation'].endpoint,
		getCategoryTree: operations['catalog.getCategoryTree'].endpoint,
		getCollectionByID: operations['catalog.getCollectionByID'].endpoint,
		getCollectionTranslation:
			operations['catalog.getCollectionTranslation'].endpoint,
		getCommercialCondition:
			operations['catalog.getCommercialCondition'].endpoint,
		getDetailsOfASellerSSKU:
			operations['catalog.getDetailsOfASellerSSKU'].endpoint,
		getEANBySKUID: operations['catalog.getEANBySKUID'].endpoint,
		getGiftList: operations['catalog.getGiftList'].endpoint,
		getNonStructuredSpecificationByID:
			operations['catalog.getNonStructuredSpecificationByID'].endpoint,
		getNonStructuredSpecificationBySKUID:
			operations['catalog.getNonStructuredSpecificationBySKUID'].endpoint,
		getPaginatedBrandList: operations['catalog.getPaginatedBrandList'].endpoint,
		getProductAndItsGeneralContext:
			operations['catalog.getProductAndItsGeneralContext'].endpoint,
		getProductAndSKUIDs: operations['catalog.getProductAndSKUIDs'].endpoint,
		getProductAssortmentByID:
			operations['catalog.getProductAssortmentByID'].endpoint,
		getProductByID: operations['catalog.getProductByID'].endpoint,
		getProductByReferenceID:
			operations['catalog.getProductByReferenceID'].endpoint,
		getProductReviewRateByProductID:
			operations['catalog.getProductReviewRateByProductID'].endpoint,
		getProductSSKUsByProductID:
			operations['catalog.getProductSSKUsByProductID'].endpoint,
		getProductSpecificationTranslationByProductID:
			operations['catalog.getProductSpecificationTranslationByProductID']
				.endpoint,
		getProductSpecificationsAndTheirInformationByProductID:
			operations[
				'catalog.getProductSpecificationsAndTheirInformationByProductID'
			].endpoint,
		getProductSpecificationsByProductID:
			operations['catalog.getProductSpecificationsByProductID'].endpoint,
		getProductTranslationByProductID:
			operations['catalog.getProductTranslationByProductID'].endpoint,
		getProductsFromACollection:
			operations['catalog.getProductsFromACollection'].endpoint,
		getSKU: operations['catalog.getSKU'].endpoint,
		getSKUAndContext: operations['catalog.getSKUAndContext'].endpoint,
		getSKUAttachmentsBySKUID:
			operations['catalog.getSKUAttachmentsBySKUID'].endpoint,
		getSKUAttributeByID: operations['catalog.getSKUAttributeByID'].endpoint,
		getSKUAttributeTranslationBySKUID:
			operations['catalog.getSKUAttributeTranslationBySKUID'].endpoint,
		getSKUByAlternateID: operations['catalog.getSKUByAlternateID'].endpoint,
		getSKUByEAN: operations['catalog.getSKUByEAN'].endpoint,
		getSKUByReferenceID: operations['catalog.getSKUByReferenceID'].endpoint,
		getSKUComplementBySKUComplementID:
			operations['catalog.getSKUComplementBySKUComplementID'].endpoint,
		getSKUComplementBySKUID:
			operations['catalog.getSKUComplementBySKUID'].endpoint,
		getSKUComplementsByComplementTypeID:
			operations['catalog.getSKUComplementsByComplementTypeID'].endpoint,
		getSKUComplementsByType:
			operations['catalog.getSKUComplementsByType'].endpoint,
		getSKUFileTranslationBySKUID:
			operations['catalog.getSKUFileTranslationBySKUID'].endpoint,
		getSKUFiles: operations['catalog.getSKUFiles'].endpoint,
		getSKUIDByReferenceID: operations['catalog.getSKUIDByReferenceID'].endpoint,
		getSKUKit: operations['catalog.getSKUKit'].endpoint,
		getSKUKitBySKUIDOrParentSKUID:
			operations['catalog.getSKUKitBySKUIDOrParentSKUID'].endpoint,
		getSKUListByProductID: operations['catalog.getSKUListByProductID'].endpoint,
		getSKUService: operations['catalog.getSKUService'].endpoint,
		getSKUServiceTranslation:
			operations['catalog.getSKUServiceTranslation'].endpoint,
		getSKUServiceType: operations['catalog.getSKUServiceType'].endpoint,
		getSKUServiceTypeTranslation:
			operations['catalog.getSKUServiceTypeTranslation'].endpoint,
		getSKUServiceValue: operations['catalog.getSKUServiceValue'].endpoint,
		getSKUServiceValueTranslation:
			operations['catalog.getSKUServiceValueTranslation'].endpoint,
		getSKUSpecifications: operations['catalog.getSKUSpecifications'].endpoint,
		getSKUTranslationBySKUID:
			operations['catalog.getSKUTranslationBySKUID'].endpoint,
		getSalesChannelByID: operations['catalog.getSalesChannelByID'].endpoint,
		getSalesChannelByProductID:
			operations['catalog.getSalesChannelByProductID'].endpoint,
		getSalesChannelList: operations['catalog.getSalesChannelList'].endpoint,
		getSellerByID: operations['catalog.getSellerByID'].endpoint,
		getSellerByIDGet: operations['catalog.getSellerByIDGet'].endpoint,
		getSellerList: operations['catalog.getSellerList'].endpoint,
		getSimilarCategories: operations['catalog.getSimilarCategories'].endpoint,
		getSpecificationBySpecificationID:
			operations['catalog.getSpecificationBySpecificationID'].endpoint,
		getSpecificationField: operations['catalog.getSpecificationField'].endpoint,
		getSpecificationFieldValue:
			operations['catalog.getSpecificationFieldValue'].endpoint,
		getSpecificationGroup: operations['catalog.getSpecificationGroup'].endpoint,
		getSpecificationGroupTranslation:
			operations['catalog.getSpecificationGroupTranslation'].endpoint,
		getSpecificationTranslation:
			operations['catalog.getSpecificationTranslation'].endpoint,
		getSpecificationValue: operations['catalog.getSpecificationValue'].endpoint,
		getSpecificationValueTranslation:
			operations['catalog.getSpecificationValueTranslation'].endpoint,
		getSpecificationValuesBySpecificationFieldID:
			operations['catalog.getSpecificationValuesBySpecificationFieldID']
				.endpoint,
		getSpecificationValuesBySubcollectionID:
			operations['catalog.getSpecificationValuesBySubcollectionID'].endpoint,
		getSpecificationsByCategoryID:
			operations['catalog.getSpecificationsByCategoryID'].endpoint,
		getSpecificationsTreeByCategoryID:
			operations['catalog.getSpecificationsTreeByCategoryID'].endpoint,
		getSubcollectionByCollectionID:
			operations['catalog.getSubcollectionByCollectionID'].endpoint,
		getSubcollectionBySubcollectionID:
			operations['catalog.getSubcollectionBySubcollectionID'].endpoint,
		listAllSKUIDs: operations['catalog.listAllSKUIDs'].endpoint,
		listAllSKUsInASalesChannel:
			operations['catalog.listAllSKUsInASalesChannel'].endpoint,
		listSpecificationGroupByCategory:
			operations['catalog.listSpecificationGroupByCategory'].endpoint,
		updateAttachment: operations['catalog.updateAttachment'].endpoint,
		updateBrand: operations['catalog.updateBrand'].endpoint,
		updateCategory: operations['catalog.updateCategory'].endpoint,
		updateCollection: operations['catalog.updateCollection'].endpoint,
		updateProduct: operations['catalog.updateProduct'].endpoint,
		updateProductAssortment:
			operations['catalog.updateProductAssortment'].endpoint,
		updateSKU: operations['catalog.updateSKU'].endpoint,
		updateSKUAttribute: operations['catalog.updateSKUAttribute'].endpoint,
		updateSKUFile: operations['catalog.updateSKUFile'].endpoint,
		updateSKUService: operations['catalog.updateSKUService'].endpoint,
		updateSKUServiceType: operations['catalog.updateSKUServiceType'].endpoint,
		updateSKUServiceValue: operations['catalog.updateSKUServiceValue'].endpoint,
		updateSKUSpecification:
			operations['catalog.updateSKUSpecification'].endpoint,
		updateSeller: operations['catalog.updateSeller'].endpoint,
		updateSpecification: operations['catalog.updateSpecification'].endpoint,
		updateSpecificationField:
			operations['catalog.updateSpecificationField'].endpoint,
		updateSpecificationFieldValue:
			operations['catalog.updateSpecificationFieldValue'].endpoint,
		updateSpecificationGroup:
			operations['catalog.updateSpecificationGroup'].endpoint,
		updateSpecificationValue:
			operations['catalog.updateSpecificationValue'].endpoint,
		updateSubcollection: operations['catalog.updateSubcollection'].endpoint,
		updateSupplier: operations['catalog.updateSupplier'].endpoint,
		useSpecificationValueInSubcollectionByID:
			operations['catalog.useSpecificationValueInSubcollectionByID'].endpoint,
		changeNotificationWithSellerIDAndSellerSKUID:
			operations['catalog.changeNotificationWithSellerIDAndSellerSKUID']
				.endpoint,
	},
	bulkPricing: {
		getBatchErrors: operations['bulkPricing.getBatchErrors'].endpoint,
		getBatchStatus: operations['bulkPricing.getBatchStatus'].endpoint,
		importPrices: operations['bulkPricing.importPrices'].endpoint,
	},
	capacity: {
		configureLocationCapacity:
			operations['capacity.configureLocationCapacity'].endpoint,
		getLocationsCapacitiesByAccount:
			operations['capacity.getLocationsCapacitiesByAccount'].endpoint,
		listLocationCapacities:
			operations['capacity.listLocationCapacities'].endpoint,
		listLocations: operations['capacity.listLocations'].endpoint,
		updateLocationStatus: operations['capacity.updateLocationStatus'].endpoint,
	},
	checkout: {
		cartInstallments: operations['checkout.cartInstallments'].endpoint,
		getAddressByPostalCode:
			operations['checkout.getAddressByPostalCode'].endpoint,
		getCartInformationByID:
			operations['checkout.getCartInformationByID'].endpoint,
		getClientProfileByEmail:
			operations['checkout.getClientProfileByEmail'].endpoint,
		getCurrentOrCreateANewCart:
			operations['checkout.getCurrentOrCreateANewCart'].endpoint,
		getOrderFormConfiguration:
			operations['checkout.getOrderFormConfiguration'].endpoint,
		getSellersByRegionOrAddress:
			operations['checkout.getSellersByRegionOrAddress'].endpoint,
		listPickupPointsByLocation:
			operations['checkout.listPickupPointsByLocation'].endpoint,
		addAddressCustomField:
			operations['checkout.addAddressCustomField'].endpoint,
		addCartItems: operations['checkout.addCartItems'].endpoint,
		addClientPreferences: operations['checkout.addClientPreferences'].endpoint,
		addClientProfile: operations['checkout.addClientProfile'].endpoint,
		addCouponsToTheCart: operations['checkout.addCouponsToTheCart'].endpoint,
		addItemAttachment: operations['checkout.addItemAttachment'].endpoint,
		addItemCustomField: operations['checkout.addItemCustomField'].endpoint,
		addItemSubscriptionAttachment:
			operations['checkout.addItemSubscriptionAttachment'].endpoint,
		addMarketingData: operations['checkout.addMarketingData'].endpoint,
		addMerchantContextData:
			operations['checkout.addMerchantContextData'].endpoint,
		addOrderCustomField: operations['checkout.addOrderCustomField'].endpoint,
		addPaymentData: operations['checkout.addPaymentData'].endpoint,
		addShippingAddressAndSelectDeliveryOption:
			operations['checkout.addShippingAddressAndSelectDeliveryOption'].endpoint,
		attachInvoiceData: operations['checkout.attachInvoiceData'].endpoint,
		batchAddCustomFields: operations['checkout.batchAddCustomFields'].endpoint,
		cartSimulation: operations['checkout.cartSimulation'].endpoint,
		changePriceOfAnSKUInACart:
			operations['checkout.changePriceOfAnSKUInACart'].endpoint,
		clearOrderFormMessages:
			operations['checkout.clearOrderFormMessages'].endpoint,
		createOrderFormConfiguration:
			operations['checkout.createOrderFormConfiguration'].endpoint,
		handleCartItems: operations['checkout.handleCartItems'].endpoint,
		ignoreProfileDataOnCheckout:
			operations['checkout.ignoreProfileDataOnCheckout'].endpoint,
		placeOrder: operations['checkout.placeOrder'].endpoint,
		placeOrderFromAnExistingCart:
			operations['checkout.placeOrderFromAnExistingCart'].endpoint,
		removeAllItemsFromShoppingCart:
			operations['checkout.removeAllItemsFromShoppingCart'].endpoint,
		removeItemAttachment: operations['checkout.removeItemAttachment'].endpoint,
		removeItemCustomField:
			operations['checkout.removeItemCustomField'].endpoint,
		removeItemSubscriptionAttachment:
			operations['checkout.removeItemSubscriptionAttachment'].endpoint,
		removeSingleCustomFieldValue:
			operations['checkout.removeSingleCustomFieldValue'].endpoint,
		setMultipleCustomFieldValues:
			operations['checkout.setMultipleCustomFieldValues'].endpoint,
		setSingleCustomFieldValue:
			operations['checkout.setSingleCustomFieldValue'].endpoint,
		splitACartItem: operations['checkout.splitACartItem'].endpoint,
		updateCartItems: operations['checkout.updateCartItems'].endpoint,
	},
	credit: {
		getAccountStatements: operations['credit.getAccountStatements'].endpoint,
		retrieveAnAccountByID: operations['credit.retrieveAnAccountByID'].endpoint,
		retrieveInvoiceByID: operations['credit.retrieveInvoiceByID'].endpoint,
		retrieveInvoicesByCustomerCreditAccountID:
			operations['credit.retrieveInvoicesByCustomerCreditAccountID'].endpoint,
		retrieveStoreConfiguration:
			operations['credit.retrieveStoreConfiguration'].endpoint,
		searchAllAccounts: operations['credit.searchAllAccounts'].endpoint,
		searchAllInvoices: operations['credit.searchAllInvoices'].endpoint,
		addAnAccountHolder: operations['credit.addAnAccountHolder'].endpoint,
		changeCreditLimitOfAnAccount:
			operations['credit.changeCreditLimitOfAnAccount'].endpoint,
		changeToleranceOfAnAccount:
			operations['credit.changeToleranceOfAnAccount'].endpoint,
		closeAnAccount: operations['credit.closeAnAccount'].endpoint,
		createAPreAuthorization:
			operations['credit.createAPreAuthorization'].endpoint,
		createOrChangeStoreConfiguration:
			operations['credit.createOrChangeStoreConfiguration'].endpoint,
		createOrUpdateSettlement:
			operations['credit.createOrUpdateSettlement'].endpoint,
		decreaseBalanceOfAnAccount:
			operations['credit.decreaseBalanceOfAnAccount'].endpoint,
		deleteAnAccountHolder: operations['credit.deleteAnAccountHolder'].endpoint,
		markAnInvoiceAsPaid: operations['credit.markAnInvoiceAsPaid'].endpoint,
		openAnAccount: operations['credit.openAnAccount'].endpoint,
		partiallyOrTotallyRefundASettlement:
			operations['credit.partiallyOrTotallyRefundASettlement'].endpoint,
		updateAPreAuthorization:
			operations['credit.updateAPreAuthorization'].endpoint,
		updateAccountInformation:
			operations['credit.updateAccountInformation'].endpoint,
	},
	delivery: {
		getDeliverySuggestions:
			operations['delivery.getDeliverySuggestions'].endpoint,
		getDeliveryZonesAndPickupPointsHashes:
			operations['delivery.getDeliveryZonesAndPickupPointsHashes'].endpoint,
		searchDeliverySuggestions:
			operations['delivery.searchDeliverySuggestions'].endpoint,
		searchDeliveryZones: operations['delivery.searchDeliveryZones'].endpoint,
		searchPickupPoints: operations['delivery.searchPickupPoints'].endpoint,
	},
	intelligentSearch: {
		getAttemptOfCorrectionOfAMisspelledTerm:
			operations['intelligentSearch.getAttemptOfCorrectionOfAMisspelledTerm']
				.endpoint,
		getListOfBannersRegisteredForQuery:
			operations['intelligentSearch.getListOfBannersRegisteredForQuery']
				.endpoint,
		getListOfProductsForAQuery:
			operations['intelligentSearch.getListOfProductsForAQuery'].endpoint,
		getListOfSuggestedTermsAndAttributesSimilarToTheSearchTerm:
			operations[
				'intelligentSearch.getListOfSuggestedTermsAndAttributesSimilarToTheSearchTerm'
			].endpoint,
		getListOfSuggestedTermsSimilarToTheSearchTerm:
			operations[
				'intelligentSearch.getListOfSuggestedTermsSimilarToTheSearchTerm'
			].endpoint,
		getListOfThe10MostSearchedTerms:
			operations['intelligentSearch.getListOfThe10MostSearchedTerms'].endpoint,
		getListOfThePossibleFacetsForAGivenQuery:
			operations['intelligentSearch.getListOfThePossibleFacetsForAGivenQuery']
				.endpoint,
		getPickupPointAvailabilityForDeliveryPromise:
			operations[
				'intelligentSearch.getPickupPointAvailabilityForDeliveryPromise'
			].endpoint,
	},
	logistics: {
		activateDock: operations['logistics.activateDock'].endpoint,
		addBlockedDeliveryWindows:
			operations['logistics.addBlockedDeliveryWindows'].endpoint,
		calculateSLA: operations['logistics.calculateSLA'].endpoint,
		createBatchInventoryJob:
			operations['logistics.createBatchInventoryJob'].endpoint,
		createOrUpdateDock: operations['logistics.createOrUpdateDock'].endpoint,
		createOrUpdatePickupPoint:
			operations['logistics.createOrUpdatePickupPoint'].endpoint,
		createOrUpdatePolygon:
			operations['logistics.createOrUpdatePolygon'].endpoint,
		createReservation: operations['logistics.createReservation'].endpoint,
		getBatchInventoryErrors:
			operations['logistics.getBatchInventoryErrors'].endpoint,
		getBatchInventoryStatus:
			operations['logistics.getBatchInventoryStatus'].endpoint,
		getCapacityReservationUsageByWindow:
			operations['logistics.getCapacityReservationUsageByWindow'].endpoint,
		getPickupPointSearchRadius:
			operations['logistics.getPickupPointSearchRadius'].endpoint,
		getWeightRangeConfiguration:
			operations['logistics.getWeightRangeConfiguration'].endpoint,
		listAllDocks: operations['logistics.listAllDocks'].endpoint,
		listAllWarehouses: operations['logistics.listAllWarehouses'].endpoint,
		listDockByID: operations['logistics.listDockByID'].endpoint,
		listFreightValues: operations['logistics.listFreightValues'].endpoint,
		listInventoryBySKU: operations['logistics.listInventoryBySKU'].endpoint,
		listInventoryBySKUPerWarehouse:
			operations['logistics.listInventoryBySKUPerWarehouse'].endpoint,
		listInventoryPerDock: operations['logistics.listInventoryPerDock'].endpoint,
		listInventoryPerDockAndWarehouse:
			operations['logistics.listInventoryPerDockAndWarehouse'].endpoint,
		listInventoryWithDispatchedReservations:
			operations['logistics.listInventoryWithDispatchedReservations'].endpoint,
		listPagedPickupPoints:
			operations['logistics.listPagedPickupPoints'].endpoint,
		listPagedPolygons: operations['logistics.listPagedPolygons'].endpoint,
		listPickupPointByID: operations['logistics.listPickupPointByID'].endpoint,
		listPickupPoints: operations['logistics.listPickupPoints'].endpoint,
		listPolygonByID: operations['logistics.listPolygonByID'].endpoint,
		listReservationByID: operations['logistics.listReservationByID'].endpoint,
		listShippingPolicies: operations['logistics.listShippingPolicies'].endpoint,
		listSupplyLots: operations['logistics.listSupplyLots'].endpoint,
		listWarehouseByID: operations['logistics.listWarehouseByID'].endpoint,
		retrieveBlockedDeliveryWindows:
			operations['logistics.retrieveBlockedDeliveryWindows'].endpoint,
		retrieveShippingPolicyByID:
			operations['logistics.retrieveShippingPolicyByID'].endpoint,
		saveSupplyLot: operations['logistics.saveSupplyLot'].endpoint,
		searchCapacityReservationsInTimeRange:
			operations['logistics.searchCapacityReservationsInTimeRange'].endpoint,
		transferSupplyLot: operations['logistics.transferSupplyLot'].endpoint,
		updateInventoryLeadTimeBySKUAndWarehouse:
			operations['logistics.updateInventoryLeadTimeBySKUAndWarehouse'].endpoint,
		updateInventoryQuantityBySKUAndWarehouse:
			operations['logistics.updateInventoryQuantityBySKUAndWarehouse'].endpoint,
		updatePickupPointSearchRadius:
			operations['logistics.updatePickupPointSearchRadius'].endpoint,
		updateWeightRangeConfiguration:
			operations['logistics.updateWeightRangeConfiguration'].endpoint,
		deactivateDock: operations['logistics.deactivateDock'].endpoint,
		deleteDock: operations['logistics.deleteDock'].endpoint,
		deletePickupPoint: operations['logistics.deletePickupPoint'].endpoint,
		deletePolygon: operations['logistics.deletePolygon'].endpoint,
		removeBlockedDeliveryWindows:
			operations['logistics.removeBlockedDeliveryWindows'].endpoint,
	},
	marketplace: {
		acceptSellerLead: operations['marketplace.acceptSellerLead'].endpoint,
		createSellerFromLead:
			operations['marketplace.createSellerFromLead'].endpoint,
		getAffiliateByID: operations['marketplace.getAffiliateByID'].endpoint,
		getMatchedOffersDataByProductID:
			operations['marketplace.getMatchedOffersDataByProductID'].endpoint,
		getMatchedOffersDataBySKUID:
			operations['marketplace.getMatchedOffersDataBySKUID'].endpoint,
		getMatchedOffersList:
			operations['marketplace.getMatchedOffersList'].endpoint,
		getSalesChannelMappingData:
			operations['marketplace.getSalesChannelMappingData'].endpoint,
		getSellerCommissionsByCategoryID:
			operations['marketplace.getSellerCommissionsByCategoryID'].endpoint,
		getSellerLeadSDataByID:
			operations['marketplace.getSellerLeadSDataByID'].endpoint,
		inviteSellerLead: operations['marketplace.inviteSellerLead'].endpoint,
		listAffiliates: operations['marketplace.listAffiliates'].endpoint,
		listSellerCommissionsBySellerID:
			operations['marketplace.listSellerCommissionsBySellerID'].endpoint,
		listSellerLeads: operations['marketplace.listSellerLeads'].endpoint,
		updateAffiliateByID: operations['marketplace.updateAffiliateByID'].endpoint,
		upsertSalesChannelMapping:
			operations['marketplace.upsertSalesChannelMapping'].endpoint,
		deleteAffiliateByID: operations['marketplace.deleteAffiliateByID'].endpoint,
		deleteSellerLead: operations['marketplace.deleteSellerLead'].endpoint,
		removeSellerCommissionsByCategoryID:
			operations['marketplace.removeSellerCommissionsByCategoryID'].endpoint,
		resendSellerLeadInvite:
			operations['marketplace.resendSellerLeadInvite'].endpoint,
		upsertSellerCommissionsInBulk:
			operations['marketplace.upsertSellerCommissionsInBulk'].endpoint,
	},
	orders: {
		getFeedConfiguration: operations['orders.getFeedConfiguration'].endpoint,
		getOrder: operations['orders.getOrder'].endpoint,
		getOrderModificationsDetails:
			operations['orders.getOrderModificationsDetails'].endpoint,
		getOrderModificationsHistory:
			operations['orders.getOrderModificationsHistory'].endpoint,
		getOrderModificationsSettings:
			operations['orders.getOrderModificationsSettings'].endpoint,
		getOrderModificationsSummary:
			operations['orders.getOrderModificationsSummary'].endpoint,
		getOrdersByOrderGroupID:
			operations['orders.getOrdersByOrderGroupID'].endpoint,
		getWindowToChangeSeller:
			operations['orders.getWindowToChangeSeller'].endpoint,
		retrieveFeedItems: operations['orders.retrieveFeedItems'].endpoint,
		retrievePaymentTransaction:
			operations['orders.retrievePaymentTransaction'].endpoint,
		retrieveUserOrderDetails:
			operations['orders.retrieveUserOrderDetails'].endpoint,
		retrieveUserSOrders: operations['orders.retrieveUserSOrders'].endpoint,
		cancelOrder: operations['orders.cancelOrder'].endpoint,
		createOrUpdateHookConfiguration:
			operations['orders.createOrUpdateHookConfiguration'].endpoint,
		createOrderModifications:
			operations['orders.createOrderModifications'].endpoint,
		orderInvoiceNotification:
			operations['orders.orderInvoiceNotification'].endpoint,
		previewOrderModifications:
			operations['orders.previewOrderModifications'].endpoint,
		registerModificationsOnOrder:
			operations['orders.registerModificationsOnOrder'].endpoint,
		retryOrderModifications:
			operations['orders.retryOrderModifications'].endpoint,
		startHandlingOrder: operations['orders.startHandlingOrder'].endpoint,
		testJSONataExpression: operations['orders.testJSONataExpression'].endpoint,
		updateOrderModificationsSettings:
			operations['orders.updateOrderModificationsSettings'].endpoint,
		updateOrderSPartialInvoiceSendTrackingNumber:
			operations['orders.updateOrderSPartialInvoiceSendTrackingNumber']
				.endpoint,
	},
	pickPack: {
		getBinLocation: operations['pickPack.getBinLocation'].endpoint,
		listBinLocations: operations['pickPack.listBinLocations'].endpoint,
		createBinLocation: operations['pickPack.createBinLocation'].endpoint,
		deleteAllBinLocations:
			operations['pickPack.deleteAllBinLocations'].endpoint,
		deleteBinLocation: operations['pickPack.deleteBinLocation'].endpoint,
		updateBinLocation: operations['pickPack.updateBinLocation'].endpoint,
		updateOrderDeadline: operations['pickPack.updateOrderDeadline'].endpoint,
	},
	pricing: {
		getAllPriceTablesAndTheirRules:
			operations['pricing.getAllPriceTablesAndTheirRules'].endpoint,
		getPriceBySKUID: operations['pricing.getPriceBySKUID'].endpoint,
		getRulesForAPriceTable:
			operations['pricing.getRulesForAPriceTable'].endpoint,
		listPriceTables: operations['pricing.listPriceTables'].endpoint,
	},
	promotions: {
		getAllCampaignAudiences:
			operations['promotions.getAllCampaignAudiences'].endpoint,
		getAllCoupons: operations['promotions.getAllCoupons'].endpoint,
		getAllPromotions: operations['promotions.getAllPromotions'].endpoint,
		getAllTaxes: operations['promotions.getAllTaxes'].endpoint,
		getArchivedCouponByCouponCode:
			operations['promotions.getArchivedCouponByCouponCode'].endpoint,
		getCampaignAudienceConfiguration:
			operations['promotions.getCampaignAudienceConfiguration'].endpoint,
		getCouponByCouponCode:
			operations['promotions.getCouponByCouponCode'].endpoint,
		getCouponUsage: operations['promotions.getCouponUsage'].endpoint,
		getPriceBySKUID: operations['promotions.getPriceBySKUID'].endpoint,
		getPriceBySKUIDAndTradePolicy:
			operations['promotions.getPriceBySKUIDAndTradePolicy'].endpoint,
		getPromotionOrTaxByID:
			operations['promotions.getPromotionOrTaxByID'].endpoint,
		listArchivedPromotions:
			operations['promotions.listArchivedPromotions'].endpoint,
		listArchivedTaxes: operations['promotions.listArchivedTaxes'].endpoint,
		searchPromotionByName:
			operations['promotions.searchPromotionByName'].endpoint,
		archiveCouponByCouponCode:
			operations['promotions.archiveCouponByCouponCode'].endpoint,
		archivePromotionOrTax:
			operations['promotions.archivePromotionOrTax'].endpoint,
		createCampaignAudience:
			operations['promotions.createCampaignAudience'].endpoint,
		createMultipleCoupons:
			operations['promotions.createMultipleCoupons'].endpoint,
		createOrUpdateCoupon:
			operations['promotions.createOrUpdateCoupon'].endpoint,
		createOrUpdatePromotionOrTax:
			operations['promotions.createOrUpdatePromotionOrTax'].endpoint,
		generateCouponsInBulk:
			operations['promotions.generateCouponsInBulk'].endpoint,
		unarchiveCouponByCouponCode:
			operations['promotions.unarchiveCouponByCouponCode'].endpoint,
		unarchivePromotionOrTax:
			operations['promotions.unarchivePromotionOrTax'].endpoint,
	},
	promotionsV2: {
		getArchivedCoupons: operations['promotionsV2.getArchivedCoupons'].endpoint,
		getCouponBatchCodes:
			operations['promotionsV2.getCouponBatchCodes'].endpoint,
		getCouponBatchInformation:
			operations['promotionsV2.getCouponBatchInformation'].endpoint,
		getCoupons: operations['promotionsV2.getCoupons'].endpoint,
		getUsageCountForACouponBatch:
			operations['promotionsV2.getUsageCountForACouponBatch'].endpoint,
		getUsageCountForASingleCoupon:
			operations['promotionsV2.getUsageCountForASingleCoupon'].endpoint,
		archiveACouponBatch:
			operations['promotionsV2.archiveACouponBatch'].endpoint,
		createCouponBatches:
			operations['promotionsV2.createCouponBatches'].endpoint,
		editCouponBatchConfiguration:
			operations['promotionsV2.editCouponBatchConfiguration'].endpoint,
		unarchiveACouponBatch:
			operations['promotionsV2.unarchiveACouponBatch'].endpoint,
	},
	quotes: {
		getQuoteByID: operations['quotes.getQuoteByID'].endpoint,
		getQuoteCommentByID: operations['quotes.getQuoteCommentByID'].endpoint,
		getQuoteVersion: operations['quotes.getQuoteVersion'].endpoint,
		listQuoteComments: operations['quotes.listQuoteComments'].endpoint,
		listQuoteVersions: operations['quotes.listQuoteVersions'].endpoint,
		listQuotes: operations['quotes.listQuotes'].endpoint,
		acknowledgeQuote: operations['quotes.acknowledgeQuote'].endpoint,
		convertQuoteToCart: operations['quotes.convertQuoteToCart'].endpoint,
		createQuote: operations['quotes.createQuote'].endpoint,
		createQuoteComment: operations['quotes.createQuoteComment'].endpoint,
		declineQuote: operations['quotes.declineQuote'].endpoint,
		deleteQuoteComment: operations['quotes.deleteQuoteComment'].endpoint,
		importCartAsQuote: operations['quotes.importCartAsQuote'].endpoint,
		retractQuoteToDraft: operations['quotes.retractQuoteToDraft'].endpoint,
		retractQuoteToReview: operations['quotes.retractQuoteToReview'].endpoint,
		reviewQuote: operations['quotes.reviewQuote'].endpoint,
		submitQuote: operations['quotes.submitQuote'].endpoint,
		updateQuote: operations['quotes.updateQuote'].endpoint,
	},
	search: {
		getCategoryFacets: operations['search.getCategoryFacets'].endpoint,
		getProductSearchOfWhoBoughtAlsoBought:
			operations['search.getProductSearchOfWhoBoughtAlsoBought'].endpoint,
		getProductSearchOfWhoSawAlsoBought:
			operations['search.getProductSearchOfWhoSawAlsoBought'].endpoint,
		getProductSearchOfWhoSawAlsoSaw:
			operations['search.getProductSearchOfWhoSawAlsoSaw'].endpoint,
		productSearchAutocomplete:
			operations['search.productSearchAutocomplete'].endpoint,
		searchByStoreFacets: operations['search.searchByStoreFacets'].endpoint,
		searchForProducts: operations['search.searchForProducts'].endpoint,
		searchForProductsWithFilterOrderAndPagination:
			operations['search.searchForProductsWithFilterOrderAndPagination']
				.endpoint,
		searchProductByProductURL:
			operations['search.searchProductByProductURL'].endpoint,
		searchProductOffers: operations['search.searchProductOffers'].endpoint,
		searchSKUOffers: operations['search.searchSKUOffers'].endpoint,
	},
	sellerCatalog: {
		createBrand: operations['sellerCatalog.createBrand'].endpoint,
		createCategory: operations['sellerCatalog.createCategory'].endpoint,
		createProduct: operations['sellerCatalog.createProduct'].endpoint,
		getBrandByID: operations['sellerCatalog.getBrandByID'].endpoint,
		getCategoryByID: operations['sellerCatalog.getCategoryByID'].endpoint,
		getCategoryTree: operations['sellerCatalog.getCategoryTree'].endpoint,
		getListOfBrands: operations['sellerCatalog.getListOfBrands'].endpoint,
		getListOfSKUs: operations['sellerCatalog.getListOfSKUs'].endpoint,
		getProductByExternalIDSKUIDSKUExternalIDOrSlug:
			operations['sellerCatalog.getProductByExternalIDSKUIDSKUExternalIDOrSlug']
				.endpoint,
		getProductByID: operations['sellerCatalog.getProductByID'].endpoint,
		getProductDescriptionByProductID:
			operations['sellerCatalog.getProductDescriptionByProductID'].endpoint,
		searchForSKU: operations['sellerCatalog.searchForSKU'].endpoint,
		updateBrand: operations['sellerCatalog.updateBrand'].endpoint,
		updateCategoryTree: operations['sellerCatalog.updateCategoryTree'].endpoint,
		updateProduct: operations['sellerCatalog.updateProduct'].endpoint,
		updateProductDescriptionByProductID:
			operations['sellerCatalog.updateProductDescriptionByProductID'].endpoint,
	},
	skuBindings: {
		bindASellerSSKUToAnotherSKU:
			operations['skuBindings.bindASellerSSKUToAnotherSKU'].endpoint,
		getAllSKUBindingsBySellerID:
			operations['skuBindings.getAllSKUBindingsBySellerID'].endpoint,
		getDetailsOfASellerSSKU:
			operations['skuBindings.getDetailsOfASellerSSKU'].endpoint,
		getPagedSKUBindingsBySellerID:
			operations['skuBindings.getPagedSKUBindingsBySellerID'].endpoint,
		getSKUBindingsBySKUID:
			operations['skuBindings.getSKUBindingsBySKUID'].endpoint,
		getSKUBindingsInformation:
			operations['skuBindings.getSKUBindingsInformation'].endpoint,
	},
	subscriptions: {
		calculateTheCurrentPricesForASubscription:
			operations['subscriptions.calculateTheCurrentPricesForASubscription']
				.endpoint,
		calculateTheCurrentPricesForTheProvidedSubscriptionTemplate:
			operations[
				'subscriptions.calculateTheCurrentPricesForTheProvidedSubscriptionTemplate'
			].endpoint,
		getConversationMessages:
			operations['subscriptions.getConversationMessages'].endpoint,
		getCycleDetails: operations['subscriptions.getCycleDetails'].endpoint,
		getPlanDetails: operations['subscriptions.getPlanDetails'].endpoint,
		getReportDocumentDetails:
			operations['subscriptions.getReportDocumentDetails'].endpoint,
		getSubscriptionDetailsByID:
			operations['subscriptions.getSubscriptionDetailsByID'].endpoint,
		getSubscriptionsSettings:
			operations['subscriptions.getSubscriptionsSettings'].endpoint,
		listCycles: operations['subscriptions.listCycles'].endpoint,
		listPlans: operations['subscriptions.listPlans'].endpoint,
		listReportTemplates:
			operations['subscriptions.listReportTemplates'].endpoint,
		listSubscriptions: operations['subscriptions.listSubscriptions'].endpoint,
		addItemToSubscription:
			operations['subscriptions.addItemToSubscription'].endpoint,
		createSubscription: operations['subscriptions.createSubscription'].endpoint,
		editItemFromSubscription:
			operations['subscriptions.editItemFromSubscription'].endpoint,
		editSubscriptionsSettings:
			operations['subscriptions.editSubscriptionsSettings'].endpoint,
		generateReport: operations['subscriptions.generateReport'].endpoint,
		removeItemFromSubscription:
			operations['subscriptions.removeItemFromSubscription'].endpoint,
		updateSubscriptionByID:
			operations['subscriptions.updateSubscriptionByID'].endpoint,
	},
	suggestions: {
		activateAutoApproveInMarketplaceSAccount:
			operations['suggestions.activateAutoApproveInMarketplaceSAccount']
				.endpoint,
		getAccountSApprovalSettings:
			operations['suggestions.getAccountSApprovalSettings'].endpoint,
		getAccountSMatcherSettings:
			operations['suggestions.getAccountSMatcherSettings'].endpoint,
		getAutoApproveStatusInAccountSettings:
			operations['suggestions.getAutoApproveStatusInAccountSettings'].endpoint,
		getSellerSApprovalSettings:
			operations['suggestions.getSellerSApprovalSettings'].endpoint,
		matchMultipleReceivedSKUs:
			operations['suggestions.matchMultipleReceivedSKUs'].endpoint,
		matchReceivedSKUsIndividually:
			operations['suggestions.matchReceivedSKUsIndividually'].endpoint,
		saveAccountSApprovalSettings:
			operations['suggestions.saveAccountSApprovalSettings'].endpoint,
	},
	tasks: {
		listTasks: operations['tasks.listTasks'].endpoint,
		createNote: operations['tasks.createNote'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const vtexEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const vtexEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const vtexEndpointInputSchemas = selectOperations(({ input }) => input);
export const vtexEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
