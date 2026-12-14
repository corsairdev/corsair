import { z } from 'zod';
import type { GoodyImage } from './common';
import {
	GoodyIdSchema,
	GoodyPaginationQuerySchema,
	goodyListOutput,
	ImageSchema,
	NonEmptyStringSchema,
} from './common';

export const ProductVariantSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	image_large: ImageSchema.nullable().optional(),
	subtitle: z.string().nullable().optional(),
});

export type ProductVariant = z.infer<typeof ProductVariantSchema>;

export const ProductVariantGroupOptionSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	subtitle: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	image_large: ImageSchema.nullable().optional(),
});

export type ProductVariantGroupOption = z.infer<
	typeof ProductVariantGroupOptionSchema
>;

export const ProductVariantGroupSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	options: z.array(ProductVariantGroupOptionSchema).optional(),
});

export type ProductVariantGroup = z.infer<typeof ProductVariantGroupSchema>;

export const ProductImageSchema = z.looseObject({
	id: z.string(),
	image_large: ImageSchema,
});

export type ProductImage = z.infer<typeof ProductImageSchema>;

export const ProductSubcategorySchema = z.looseObject({
	id: z.string(),
	name: z.string(),
});

export type ProductSubcategory = z.infer<typeof ProductSubcategorySchema>;

export const ProductCategorySetSchema = z.enum(['categories', 'occasions']);

export const ProductCategorySchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	sets: z.array(ProductCategorySetSchema),
	subcategories: z.array(ProductSubcategorySchema),
});

export type ProductCategory = z.infer<typeof ProductCategorySchema>;

export const ProductAttributeSchema = z.looseObject({
	label: z.string(),
	content: z.string(),
});

export type ProductAttribute = z.infer<typeof ProductAttributeSchema>;

export const ReservedOptionsSchema = z.looseObject({
	custom_price_tier: z.number().int().nullable().optional(),
});

export type ReservedOptions = z.infer<typeof ReservedOptionsSchema>;

export const BrandSetImageSchema = z.looseObject({
	id: z.string(),
	image_large: ImageSchema,
});

export type BrandSetImage = z.infer<typeof BrandSetImageSchema>;

export const BrandSetCategorySchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	subcategories: z.array(z.string()).optional(),
});

export type BrandSetCategory = z.infer<typeof BrandSetCategorySchema>;

export type BrandSet = {
	id: string;
	name: string;
	images?: BrandSetImage[];
	products?: Product[];
	categories?: BrandSetCategory[];
};

export type Brand = {
	id: string;
	name: string;
	logo_image?: GoodyImage | null;
	shipping_price?: number;
	free_shipping_minimum?: number | null;
	commerce_revshare_excluded?: boolean | null;
	brand_values?: string[];
	brand_sets?: BrandSet[] | null;
};

export type Product = {
	id: string;
	name: string;
	brand: Brand;
	subtitle?: string | null;
	subtitle_short?: string | null;
	recipient_description?: string | null;
	variants_label?: string | null;
	variants_num_selectable?: number | null;
	variants: ProductVariant[];
	variant_groups?: ProductVariantGroup[];
	images: ProductImage[];
	price: number;
	price_is_variable: boolean;
	price_min?: number | null;
	price_max?: number | null;
	categories?: ProductCategory[];
	restricted_states: string[];
	attributes?: ProductAttribute[];
	status?: 'active' | 'inactive';
	updated_at?: string;
	reserved_options?: ReservedOptions | null;
};

export const BrandSetSchema: z.ZodType<BrandSet> = z.looseObject({
	id: z.string(),
	name: z.string(),
	images: z.array(BrandSetImageSchema).optional(),
	products: z.lazy(() => z.array(ProductSchema)).optional(),
	categories: z.array(BrandSetCategorySchema).optional(),
});

export const BrandSchema: z.ZodType<Brand> = z.looseObject({
	id: z.string(),
	name: z.string(),
	logo_image: ImageSchema.nullable().optional(),
	shipping_price: z.number().int().optional(),
	free_shipping_minimum: z.number().int().nullable().optional(),
	commerce_revshare_excluded: z.boolean().nullable().optional(),
	brand_values: z.array(z.string()).optional(),
	brand_sets: z
		.lazy(() => z.array(BrandSetSchema))
		.nullable()
		.optional(),
});

export const ProductSchema: z.ZodType<Product> = z.looseObject({
	id: z.string(),
	name: z.string(),
	brand: z.lazy(() => BrandSchema),
	subtitle: z.string().nullable().optional(),
	subtitle_short: z.string().nullable().optional(),
	recipient_description: z.string().nullable().optional(),
	variants_label: z.string().nullable().optional(),
	variants_num_selectable: z.number().int().nullable().optional(),
	variants: z.array(ProductVariantSchema),
	variant_groups: z.array(ProductVariantGroupSchema).optional(),
	images: z.array(ProductImageSchema),
	price: z.number().int(),
	price_is_variable: z.boolean(),
	price_min: z.number().int().nullable().optional(),
	price_max: z.number().int().nullable().optional(),
	categories: z.array(ProductCategorySchema).optional(),
	restricted_states: z.array(z.string()),
	attributes: z.array(ProductAttributeSchema).optional(),
	status: z.enum(['active', 'inactive']).optional(),
	updated_at: z.string().optional(),
	reserved_options: ReservedOptionsSchema.nullable().optional(),
});

export const BrandsListInputSchema = GoodyPaginationQuerySchema.extend({
	country_code: NonEmptyStringSchema.optional(),
});

export type BrandsListInput = z.infer<typeof BrandsListInputSchema>;
export const BrandsListOutputSchema = goodyListOutput(BrandSchema);
export type BrandsListOutput = z.infer<typeof BrandsListOutputSchema>;

export const ProductsListInputSchema = GoodyPaginationQuerySchema.extend({
	use_custom_catalog: z.boolean().optional(),
	country_code: NonEmptyStringSchema.optional(),
	custom_catalog_show_inactive: z.boolean().optional(),
});

export type ProductsListInput = z.infer<typeof ProductsListInputSchema>;
export const ProductsListOutputSchema = goodyListOutput(ProductSchema);
export type ProductsListOutput = z.infer<typeof ProductsListOutputSchema>;

export const ProductsGetInputSchema = z.object({
	id: GoodyIdSchema,
	use_custom_catalog: z.boolean().optional(),
});

export type ProductsGetInput = z.infer<typeof ProductsGetInputSchema>;
export const ProductsGetOutputSchema = ProductSchema;
export type ProductsGetOutput = Product;

export const CardSchema = z.looseObject({
	id: z.string(),
	image: ImageSchema,
	image_thumb: ImageSchema,
	occasions: z.array(z.string()),
});

export type Card = z.infer<typeof CardSchema>;

export const CardsListInputSchema = GoodyPaginationQuerySchema;
export type CardsListInput = z.infer<typeof CardsListInputSchema>;
export const CardsListOutputSchema = goodyListOutput(CardSchema);
export type CardsListOutput = z.infer<typeof CardsListOutputSchema>;

export const CollectionProductSchema = z.looseObject({
	id: z.string(),
	product: ProductSchema,
});

export type CollectionProduct = z.infer<typeof CollectionProductSchema>;

export const CollectionCategorySchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	is_featured: z.boolean(),
	position: z.number().int(),
	collection_products: z.array(CollectionProductSchema),
});

export type CollectionCategory = z.infer<typeof CollectionCategorySchema>;

export const CollectionVersionSchema = z.looseObject({
	id: z.string(),
	title: z.string().nullable().optional(),
	subtitle: z.string().nullable().optional(),
	multiple_select_mode: z.enum(['disabled', 'item_count', 'max_price']),
	multiple_select_count: z.number().int().nullable().optional(),
	multiple_select_price: z.number().int().nullable().optional(),
	international_shipping_tier: z.string(),
	international_gift_cards_enabled: z.boolean(),
	header_image: ImageSchema.nullable().optional(),
	collection_categories: z
		.array(CollectionCategorySchema)
		.nullable()
		.optional(),
});

export type CollectionVersion = z.infer<typeof CollectionVersionSchema>;

export const CollectionSchema = z.looseObject({
	id: z.string(),
	workspace_id: z.string(),
	title: z.string().nullable().optional(),
	is_published: z.boolean(),
	published_price: z.number().int().nullable().optional(),
	product: ProductSchema.nullable().optional(),
	published_version: CollectionVersionSchema.nullable().optional(),
});

export type Collection = z.infer<typeof CollectionSchema>;

export const CollectionsListInputSchema = GoodyPaginationQuerySchema.extend({
	published: z.boolean().optional(),
});

export type CollectionsListInput = z.infer<typeof CollectionsListInputSchema>;
export const CollectionsListOutputSchema = goodyListOutput(CollectionSchema);
export type CollectionsListOutput = z.infer<typeof CollectionsListOutputSchema>;

export const CollectionsGetInputSchema = z.object({
	id: GoodyIdSchema,
});

export type CollectionsGetInput = z.infer<typeof CollectionsGetInputSchema>;
export const CollectionsGetOutputSchema = CollectionSchema;
export type CollectionsGetOutput = Collection;

export const PaymentMethodSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	cardholder_name: z.string().nullable().optional(),
	balance: z.number().int().nullable().optional(),
});

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;

export const PaymentMethodsListInputSchema = z.object({});
export type PaymentMethodsListInput = z.infer<
	typeof PaymentMethodsListInputSchema
>;
export const PaymentMethodsListOutputSchema =
	goodyListOutput(PaymentMethodSchema);
export type PaymentMethodsListOutput = z.infer<
	typeof PaymentMethodsListOutputSchema
>;

export const CommerceUserBillingAddressInputSchema = z.object({
	address_1: NonEmptyStringSchema,
	address_2: z.string().nullable().optional(),
	city: NonEmptyStringSchema,
	state: NonEmptyStringSchema,
	postal_code: NonEmptyStringSchema,
	country: NonEmptyStringSchema,
});

export const PurchaseTermsAcceptanceInputSchema = z.object({
	accepted_at: NonEmptyStringSchema,
	notification_email: z.string().email(),
	ip_address: z.string().nullable().optional(),
});

export const CommerceUserPaymentMethodCreateInputSchema = z.object({
	cardholder_name: NonEmptyStringSchema,
	commerce_end_user_id: NonEmptyStringSchema,
	payment_method_type: z.literal('card'),
	interim_card_key: NonEmptyStringSchema,
	billing_address: CommerceUserBillingAddressInputSchema,
	purchase_terms_acceptance: PurchaseTermsAcceptanceInputSchema.optional(),
});

export type CommerceUserPaymentMethodCreateInput = z.infer<
	typeof CommerceUserPaymentMethodCreateInputSchema
>;

export const CommerceUserPaymentMethodSchema = z.looseObject({
	id: z.string(),
	card_brand: z.string().nullable().optional(),
	card_last_4: z.string().nullable().optional(),
	card_exp_month: z.number().int().nullable().optional(),
	card_exp_year: z.number().int().nullable().optional(),
	cardholder_name: z.string().nullable().optional(),
	created_at: z.string().optional(),
});

export type CommerceUserPaymentMethod = z.infer<
	typeof CommerceUserPaymentMethodSchema
>;
export const CommerceUserPaymentMethodCreateOutputSchema =
	CommerceUserPaymentMethodSchema;
export type CommerceUserPaymentMethodCreateOutput = CommerceUserPaymentMethod;

export const WorkspaceSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
});

export type Workspace = z.infer<typeof WorkspaceSchema>;

export const WorkspacesListInputSchema = z.object({});
export type WorkspacesListInput = z.infer<typeof WorkspacesListInputSchema>;
export const WorkspacesListOutputSchema = goodyListOutput(WorkspaceSchema);
export type WorkspacesListOutput = z.infer<typeof WorkspacesListOutputSchema>;

export const MeSchema = z.looseObject({
	email: z.string().nullable().optional(),
	public_app_id: z.string().nullable().optional(),
});

export type Me = z.infer<typeof MeSchema>;

export const CurrentUserGetInputSchema = z.object({});
export type CurrentUserGetInput = z.infer<typeof CurrentUserGetInputSchema>;
export const CurrentUserGetOutputSchema = MeSchema;
export type CurrentUserGetOutput = Me;
