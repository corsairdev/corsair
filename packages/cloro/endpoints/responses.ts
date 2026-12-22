import { z } from 'zod';

// Results of cloro's monitor endpoints, from its OpenAPI description:
// https://cloro.com/docs/api-reference/openapi.json
//
// cloro charges for an answer before we parse it, so a parse must not lose one:
// - Fields are nullish. Live answers leave out fields the description requires
//   and send nulls it doesn't mention (a source with `description: null`).
// - Objects are loose. cloro adds response fields without a new version and
//   asks clients to accept them.
// - Enums are strings, so a new value parses.
// z.unknown() is only where the description leaves a field untyped.

const PriceDetailsSchema = z.looseObject({
	display_price: z.string().nullish(),
	base: z.string().nullish(),
	shipping: z.string().nullish(),
	tax: z.string().nullish(),
	total: z.string().nullish(),
});

const OfferTagSchema = z.looseObject({
	text: z.string().nullish(),
	tooltip: z.string().nullish(),
});

const ShoppingOfferSchema = z.looseObject({
	merchant_name: z.string().nullish(),
	merchant_subtitle: z.string().nullish(),
	marketplace_seller: z.string().nullish(),
	seller_name: z.string().nullish(),
	brand: z.string().nullish(),
	product_name: z.string().nullish(),
	url: z.string().nullish(),
	price: z.string().nullish(),
	details: z.string().nullish(),
	original_price: z.string().nullish(),
	available: z.boolean().nullish(),
	checkoutable: z.boolean().nullish(),
	is_digital: z.boolean().nullish(),
	checkout_payload: z.string().nullish(),
	checkout_image_urls: z.array(z.string()).nullish(),
	shop_id: z.string().nullish(),
	provider: z.string().nullish(),
	price_details: PriceDetailsSchema.nullish(),
	tag: OfferTagSchema.nullish(),
});

const RatingGroupedCitationSchema = z.looseObject({
	title: z.string().nullish(),
	url: z.string().nullish(),
	supporting_websites: z.array(z.record(z.string(), z.unknown())).nullish(),
});

const ShowcaseImageSchema = z.looseObject({
	url: z.string().nullish(),
	width: z.number().nullish(),
	height: z.number().nullish(),
});

const ShowcaseBackgroundSchema = z.looseObject({
	type: z.string().nullish(),
	primary: z.string().nullish(),
	secondary: z.string().nullish(),
});

const ImagePositionSchema = z.looseObject({
	x: z.number().nullish(),
	y: z.number().nullish(),
});

const SlotPlacementSchema = z.looseObject({
	leftPercent: z.number().nullish(),
	topPercent: z.number().nullish(),
	widthPercent: z.number().nullish(),
	heightPercent: z.number().nullish(),
});

const ShowcaseSlotSchema = z.looseObject({
	fit: z.string().nullish(),
	position: ImagePositionSchema.nullish(),
	zoom: z.number().nullish(),
	placement: SlotPlacementSchema.nullish(),
	imageBlendMode: z.string().nullish(),
});

const ShowcaseMetadataSchema = z.looseObject({
	image: ShowcaseImageSchema.nullish(),
	background: ShowcaseBackgroundSchema.nullish(),
	slots: z.record(z.string(), ShowcaseSlotSchema).nullish(),
	debug: z.record(z.string(), z.unknown()).nullish(),
});

const ProductCitationSchema = z.looseObject({
	title: z.string().nullish(),
	url: z.string().nullish(),
	snippet: z.string().nullish(),
	pubDate: z.string().nullish(),
});

const ProductReviewSchema = z.looseObject({
	source: z.string().nullish(),
	theme: z.string().nullish(),
	summary: z.string().nullish(),
	sentiment: z.string().nullish(),
	citation: ProductCitationSchema.nullish(),
	rating: z.number().nullish(),
	numReviews: z.number().nullish(),
	citeUrl: z.string().nullish(),
});

const ProductDetailsSchema = z.looseObject({
	rationale: z
		.looseObject({
			rationale: z.string().nullish(),
			citations: z.array(ProductCitationSchema).nullish(),
		})
		.nullish(),
	reviews: z
		.looseObject({
			summary: z.string().nullish(),
			reviews: z.array(ProductReviewSchema).nullish(),
		})
		.nullish(),
});

const ShoppingProductSchema = z.looseObject({
	title: z.string().nullish(),
	position: z.number().nullish(),
	url: z.string().nullish(),
	description: z.string().nullish(),
	subtitle: z.string().nullish(),
	attributes: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPillIds: z.array(z.number()).nullish(),
	kind: z.string().nullish(),
	entityCategory: z.string().nullish(),
	ctaLinks: z
		.array(
			z.looseObject({ label: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	price: z.string().nullish(),
	featured_tag: z.string().nullish(),
	rating: z.number().nullish(),
	num_reviews: z.number().nullish(),
	image_urls: z.array(z.string()).nullish(),
	id: z.string().nullish(),
	variants: z.unknown().nullish(),
	offers: z.array(ShoppingOfferSchema).nullish(),
	rating_grouped_citation: RatingGroupedCitationSchema.nullish(),
	provider: z.string().nullish(),
	providers: z.array(z.string()).nullish(),
	product_lookup_key: z.looseObject({ data: z.string().nullish() }).nullish(),
	product_lookup_data: z
		.looseObject({
			request_query: z.string().nullish(),
			all_ids: z.record(z.string(), z.array(z.string())).nullish(),
			metadata_sources: z.array(z.string()).nullish(),
		})
		.nullish(),
	showcase_metadata: ShowcaseMetadataSchema.nullish(),
	show_price_disclosure: z.boolean().nullish(),
	analytics_meta: z
		.looseObject({ product_event_uuid: z.string().nullish() })
		.nullish(),
	metadata_sources: z.array(z.string()).nullish(),
	product_event_uuid: z.string().nullish(),
	generatedProductQuery: z.string().nullish(),
	productDetails: ProductDetailsSchema.nullish(),
});

const InlineProductSchema = z.looseObject({
	product: ShoppingProductSchema.nullish(),
	render_as: z.string().nullish(),
});

const ChatgptAnswerSchema = z.looseObject({
	text: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				url: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				footnote: z.boolean().nullish(),
				datePublished: z.string().nullish(),
			}),
		)
		.nullish(),
	html: z.string().nullish(),
	markdown: z.string().nullish(),
	rawResponse: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				token: z.string().nullish(),
				conversation_id: z.string().nullish(),
				message: z
					.looseObject({
						id: z.string().nullish(),
						role: z.string().nullish(),
						model: z.string().nullish(),
					})
					.nullish(),
				delta: z
					.looseObject({
						content: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									text_delta: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				reason: z.string().nullish(),
			}),
		)
		.nullish(),
	searchQueries: z.array(z.string()).nullish(),
	mapSearchQueries: z.array(z.string()).nullish(),
	model: z.string().nullish(),
	shoppingCards: z
		.array(
			z.looseObject({
				tags: z.array(z.string()).nullish(),
				products: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							position: z.number().nullish(),
							url: z.string().nullish(),
							price: z.string().nullish(),
							featured_tag: z.string().nullish(),
							merchant: z.string().nullish(),
							image_urls: z.array(z.string()).nullish(),
							rating: z.number().nullish(),
							num_reviews: z.number().nullish(),
							id: z.string().nullish(),
							offers: z
								.array(
									z.looseObject({
										merchant_name: z.string().nullish(),
										marketplace_seller: z.string().nullish(),
										seller_name: z.string().nullish(),
										brand: z.string().nullish(),
										product_name: z.string().nullish(),
										url: z.string().nullish(),
										price: z.string().nullish(),
										details: z.string().nullish(),
										available: z.boolean().nullish(),
										checkoutable: z.boolean().nullish(),
										price_details: z
											.looseObject({
												base: z.string().nullish(),
												total: z.string().nullish(),
											})
											.nullish(),
										tag: z
											.looseObject({ text: z.string().nullish() })
											.nullish(),
									}),
								)
								.nullish(),
							rating_grouped_citation: z
								.looseObject({
									title: z.string().nullish(),
									url: z.string().nullish(),
									supporting_websites: z
										.array(
											z.looseObject({
												title: z.string().nullish(),
												url: z.string().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	inlineProducts: z.array(InlineProductSchema).nullish(),
	entities: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				product: ShoppingProductSchema.nullish(),
			}),
		)
		.nullish(),
	map: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				provider: z.string().nullish(),
				name: z.string().nullish(),
				position: z.number().nullish(),
				address: z.string().nullish(),
				latitude: z.number().nullish(),
				longitude: z.number().nullish(),
				categories: z.array(z.string()).nullish(),
				rating: z.number().nullish(),
				reviewCount: z.number().nullish(),
				description: z.string().nullish(),
				phone: z.string().nullish(),
				websiteUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	mapsSidebars: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				position: z.number().nullish(),
				summary: z.string().nullish(),
				sections: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							markdown: z.string().nullish(),
						}),
					)
					.nullish(),
				photos: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							sourceUrl: z.string().nullish(),
							title: z.string().nullish(),
							caption: z.string().nullish(),
						}),
					)
					.nullish(),
				directionsUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPills: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				domain: z.string().nullish(),
				datePublished: z.string().nullish(),
				citationPillId: z.number().nullish(),
				type: z.string().nullish(),
				position: z.number().nullish(),
			}),
		)
		.nullish(),
	searchedPages: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				url: z.string().nullish(),
				label: z.string().nullish(),
			}),
		)
		.nullish(),
	ads: z
		.array(
			z.looseObject({
				brand: z
					.looseObject({
						name: z.string().nullish(),
						url: z.string().nullish(),
						favicon: z.string().nullish(),
					})
					.nullish(),
				cards: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							body: z.string().nullish(),
							url: z.string().nullish(),
							image: z.string().nullish(),
						}),
					)
					.nullish(),
				visibility: z.string().nullish(),
				adsResponseIndex: z.number().nullish(),
				rendered: z.boolean().nullish(),
			}),
		)
		.nullish(),
	followUpForm: z
		.looseObject({
			questions: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						type: z.string().nullish(),
						name: z.string().nullish(),
						placeholder: z.string().nullish(),
						options: z
							.array(
								z.looseObject({
									label: z.string().nullish(),
									value: z.union([z.string(), z.boolean()]).nullish(),
									selected: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			submitLabel: z.string().nullish(),
			followUpPrompt: z.string().nullish(),
		})
		.nullish(),
});

const GooglePlaceSchema = z.looseObject({
	title: z.string().nullish(),
	index: z.number().nullish(),
	thumbnail: z.string().nullish(),
	rating: z.number().nullish(),
	reviews: z.number().nullish(),
	type: z.string().nullish(),
	address: z.string().nullish(),
	status: z.string().nullish(),
	placeId: z.string().nullish(),
	phone: z.string().nullish(),
	website: z.string().nullish(),
	link: z.string().nullish(),
	priceLevel: z.string().nullish(),
});

const ProductDocidSchema = z.string();

const GoogleInlineProductSchema = z.looseObject({
	title: z.string().nullish(),
	position: z.number().nullish(),
	price: z
		.looseObject({
			value: z.number().nullish(),
			currency: z.string().nullish(),
			raw: z.string().nullish(),
		})
		.nullish(),
	oldPrice: z
		.looseObject({
			value: z.number().nullish(),
			currency: z.string().nullish(),
			raw: z.string().nullish(),
		})
		.nullish(),
	store: z.string().nullish(),
	rating: z.number().nullish(),
	thumbnail: z.string().nullish(),
	productLink: z.string().nullish(),
	productResultToken: z.string().nullish(),
	productDocid: ProductDocidSchema.nullish(),
});

const GoogleMapPlaceSchema = z.looseObject({
	title: z.string().nullish(),
	index: z.number().nullish(),
	thumbnail: z.string().nullish(),
	rating: z.number().nullish(),
	reviews: z.number().nullish(),
	type: z.string().nullish(),
	address: z.string().nullish(),
	status: z.string().nullish(),
	placeId: z.string().nullish(),
	phone: z.string().nullish(),
	website: z.string().nullish(),
	link: z.string().nullish(),
	gpsCoordinates: z
		.looseObject({
			latitude: z.number().nullish(),
			longitude: z.number().nullish(),
		})
		.nullish(),
});

const ProductResultSchema = z.looseObject({
	title: z.string().nullish(),
	stores: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				link: z.string().nullish(),
				redirectLink: z.string().nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				installments: z.string().nullish(),
				description: z.string().nullish(),
				buyingOptions: z.array(z.string()).nullish(),
				logo: z.string().nullish(),
				shipping: z.string().nullish(),
				condition: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
			}),
		)
		.nullish(),
	aboutTheProduct: z
		.looseObject({
			description: z.string().nullish(),
			features: z.array(z.string()).nullish(),
		})
		.nullish(),
	specifications: z
		.record(z.string(), z.record(z.string(), z.string()))
		.nullish(),
	images: z
		.array(
			z.looseObject({
				mainUrl: z.string().nullish(),
				thumbnailUrl: z.string().nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
	rating: z.number().nullish(),
	reviews: z.string().nullish(),
	variants: z.array(z.record(z.string(), z.unknown())).nullish(),
	userReviews: z.array(z.record(z.string(), z.unknown())).nullish(),
	relatedProducts: z.array(z.record(z.string(), z.unknown())).nullish(),
	productDocid: ProductDocidSchema.nullish(),
});

const BingAimodeAdPriceSchema = z.looseObject({
	value: z.number().nullish(),
	currency: z.string().nullish(),
	raw: z.string().nullish(),
});

const MetaAiPlacePostSchema = z.looseObject({
	url: z.string().nullish(),
	source: z.string().nullish(),
	text: z.string().nullish(),
	mediaType: z.string().nullish(),
	mediaUrl: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
	author: z.string().nullish(),
	authorPictureUrl: z.string().nullish(),
	reactions: z.number().nullish(),
});

export const ChatgptResultSchema = z.union([
	ChatgptAnswerSchema,
	z.array(ChatgptAnswerSchema),
]);

export const GeminiResultSchema = z.looseObject({
	text: z.string().nullish(),
	markdown: z.string().nullish(),
	html: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPills: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				citationPillId: z.number().nullish(),
				url: z.string().nullish(),
				domain: z.string().nullish(),
				description: z.string().nullish(),
				position: z.number().nullish(),
			}),
		)
		.nullish(),
	places: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				thumbnail: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				price: z.string().nullish(),
			}),
		)
		.nullish(),
	shoppingCards: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				productLink: z.string().nullish(),
				productId: z.string().nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				oldPrice: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				store: z.string().nullish(),
				storeLink: z.string().nullish(),
				storeCount: z.number().nullish(),
				shipping: z.string().nullish(),
				deliveryTime: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
				brand: z.string().nullish(),
				description: z.string().nullish(),
				thumbnail: z.string().nullish(),
				images: z.array(z.string()).nullish(),
				catalogId: z.string().nullish(),
				gpcId: z.string().nullish(),
			}),
		)
		.nullish(),
	videos: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				link: z.string().nullish(),
				platform: z.string().nullish(),
				channel: z.string().nullish(),
				duration: z.string().nullish(),
				thumbnail: z.string().nullish(),
			}),
		)
		.nullish(),
	images: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				thumbnail: z.string().nullish(),
				title: z.string().nullish(),
				source: z.string().nullish(),
				link: z.string().nullish(),
				caption: z.string().nullish(),
			}),
		)
		.nullish(),
	searchedPages: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				url: z.string().nullish(),
				label: z.string().nullish(),
			}),
		)
		.nullish(),
	imageSearchQueries: z.array(z.string()).nullish(),
	rawResponse: z.array(z.unknown()).nullish(),
});

export const GoogleAiModeResultSchema = z.looseObject({
	text: z.string().nullish(),
	html: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				url: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPills: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				citationPillId: z.number().nullish(),
				url: z.string().nullish(),
				domain: z.string().nullish(),
				description: z.string().nullish(),
				position: z.number().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	markdown: z.string().nullish(),
	places: z.array(GooglePlaceSchema).nullish(),
	shoppingCards: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				store: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				thumbnail: z.string().nullish(),
				productLink: z.string().nullish(),
				productResultToken: z.string().nullish(),
				productDocid: ProductDocidSchema.nullish(),
				oldPrice: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				snippet: z.string().nullish(),
				snippetLinks: z
					.array(
						z.looseObject({
							text: z.string().nullish(),
							link: z.string().nullish(),
							redirectLink: z.string().nullish(),
						}),
					)
					.nullish(),
				position: z.number().nullish(),
			}),
		)
		.nullish(),
	ads: z
		.looseObject({
			title: z.string().nullish(),
			ads: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						url: z.string().nullish(),
						position: z.number().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						store: z.string().nullish(),
						rating: z.number().nullish(),
						reviews: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	inlineProducts: z.array(GoogleInlineProductSchema).nullish(),
	videos: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				link: z.string().nullish(),
				platform: z.string().nullish(),
				channel: z.string().nullish(),
				duration: z.string().nullish(),
				thumbnail: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	map: z.array(GoogleMapPlaceSchema).nullish(),
});

export const GoogleSearchResultSchema = z.looseObject({
	organicResults: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				displayedLink: z.string().nullish(),
				snippet: z.string().nullish(),
				date: z.string().nullish(),
				extensions: z.array(z.string()).nullish(),
				page: z.number().nullish(),
				sitelinks: z
					.looseObject({
						inline: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									link: z.string().nullish(),
									redirectLink: z.string().nullish(),
								}),
							)
							.nullish(),
						expanded: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									link: z.string().nullish(),
									snippet: z.string().nullish(),
									redirectLink: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				redirectLink: z.string().nullish(),
				readMore: z
					.looseObject({
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	peopleAlsoAsk: z
		.array(
			z.looseObject({
				question: z.string().nullish(),
				type: z.string().nullish(),
				snippet: z.string().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				markdown: z.string().nullish(),
				sources: z
					.array(
						z.looseObject({
							label: z.string().nullish(),
							url: z.string().nullish(),
							description: z.string().nullish(),
							position: z.number().nullish(),
							redirectLink: z.string().nullish(),
						}),
					)
					.nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	peopleAreSaying: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				date: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	topStories: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				source: z.string().nullish(),
				date: z.string().nullish(),
				thumbnail: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	recipes: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				source: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				totalTime: z.string().nullish(),
				ingredients: z.array(z.string()).nullish(),
				thumbnail: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	localResults: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				placeId: z.string().nullish(),
				cid: z.string().nullish(),
				link: z.string().nullish(),
				redirectLink: z.string().nullish(),
				rating: z.number().nullish(),
				ratingScale: z.number().nullish(),
				reviews: z.string().nullish(),
				price: z.string().nullish(),
				type: z.string().nullish(),
				yearsInBusiness: z.string().nullish(),
				address: z.string().nullish(),
				phone: z.string().nullish(),
				hours: z.string().nullish(),
				description: z.string().nullish(),
				links: z
					.looseObject({
						website: z.string().nullish(),
						directions: z.string().nullish(),
						redirectLink: z.string().nullish(),
					})
					.nullish(),
				supplier: z
					.looseObject({
						name: z.string().nullish(),
						expanded: z.boolean().nullish(),
						domain: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	localResultsMoreLink: z.string().nullish(),
	relatedSearches: z
		.array(
			z.looseObject({
				query: z.string().nullish(),
				link: z.string().nullish(),
			}),
		)
		.nullish(),
	ads: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				blockPosition: z.string().nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				page: z.number().nullish(),
				displayedUrl: z.string().nullish(),
				domain: z.string().nullish(),
				description: z.string().nullish(),
				category: z.string().nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				oldPrice: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				store: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				imageUrl: z.string().nullish(),
				sitelinks: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	aioverview: z
		.looseObject({
			sources: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						url: z.string().nullish(),
						label: z.string().nullish(),
						description: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			citationPills: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						citationPillId: z.number().nullish(),
						url: z.string().nullish(),
						domain: z.string().nullish(),
						description: z.string().nullish(),
						position: z.number().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			relatedLinks: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						citationPillId: z.number().nullish(),
						url: z.string().nullish(),
						domain: z.string().nullish(),
						description: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			text: z.string().nullish(),
			markdown: z.string().nullish(),
			videos: z
				.array(
					z.looseObject({
						url: z.string().nullish(),
						title: z.string().nullish(),
						thumbnail: z.string().nullish(),
						source: z.string().nullish(),
						platform: z.string().nullish(),
						date: z.string().nullish(),
						duration: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			places: z.array(GooglePlaceSchema).nullish(),
			map: z.array(GoogleMapPlaceSchema).nullish(),
			inlineProducts: z.array(GoogleInlineProductSchema).nullish(),
			followUpForm: z
				.looseObject({
					questions: z
						.array(
							z.looseObject({
								label: z.string().nullish(),
								type: z.string().nullish(),
								options: z
									.array(
										z.looseObject({
											label: z.string().nullish(),
											value: z.string().nullish(),
											selected: z.boolean().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					submitLabel: z.string().nullish(),
				})
				.nullish(),
			ads: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						url: z.string().nullish(),
						type: z.string().nullish(),
						domain: z.string().nullish(),
						description: z.string().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						old_price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						store: z.string().nullish(),
						image: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	shoppingCards: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				position: z.number().nullish(),
				productResultToken: z.string().nullish(),
				promoLabel: z.string().nullish(),
				category: z.string().nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				oldPrice: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				store: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				thumbnail: z.string().nullish(),
			}),
		)
		.nullish(),
	knowledgeGraph: z
		.looseObject({
			title: z.string().nullish(),
			type: z.string().nullish(),
			kgmid: z.string().nullish(),
			description: z.string().nullish(),
			imageUrl: z.string().nullish(),
			website: z.string().nullish(),
			menu: z.string().nullish(),
			trailer: z.string().nullish(),
			source: z
				.looseObject({
					name: z.string().nullish(),
					link: z.string().nullish(),
					redirectLink: z.string().nullish(),
				})
				.nullish(),
			attributes: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			profiles: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			peopleAlsoSearchFor: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			thingsToKnow: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						subtitle: z.string().nullish(),
					}),
				)
				.nullish(),
			ratings: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						rating: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			streamingOptions: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			webRatings: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						rating: z.string().nullish(),
						link: z.string().nullish(),
						votes: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			statsCard: z
				.looseObject({
					context: z.string().nullish(),
					stats: z
						.array(
							z.looseObject({
								label: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			socialPosts: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						text: z.string().nullish(),
						link: z.string().nullish(),
						date: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			notableAlumni: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			contact: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						url: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			weather: z
				.looseObject({
					temperature: z.string().nullish(),
					condition: z.string().nullish(),
				})
				.nullish(),
			rating: z
				.looseObject({
					rating: z.string().nullish(),
					count: z.string().nullish(),
				})
				.nullish(),
			admission: z
				.array(
					z.looseObject({
						provider: z.string().nullish(),
						price: z.string().nullish(),
						link: z.string().nullish(),
						badge: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			artworks: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						link: z.string().nullish(),
						author: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			has3dModel: z.boolean().nullish(),
			hotelOptions: z
				.array(
					z.looseObject({
						provider: z.string().nullish(),
						price: z.string().nullish(),
						link: z.string().nullish(),
						note: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			trendingProducts: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						price: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			merchantVideos: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						link: z.string().nullish(),
						platform: z.string().nullish(),
						duration: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			listenOn: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
			redirectLink: z.string().nullish(),
		})
		.nullish(),
	productResults: z.array(ProductResultSchema).nullish(),
	sportsResults: z
		.looseObject({
			title: z.string().nullish(),
			subtitle: z.string().nullish(),
			season: z.string().nullish(),
			standings: z
				.array(
					z.looseObject({
						group: z.string().nullish(),
						columns: z
							.array(
								z.looseObject({
									label: z.string().nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						rows: z
							.array(
								z.looseObject({
									rank: z.number().nullish(),
									name: z.string().nullish(),
									team: z.string().nullish(),
									number: z.string().nullish(),
									values: z.array(z.string().nullable()).nullish(),
									form: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			games: z
				.array(
					z.looseObject({
						teams: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									score: z.string().nullish(),
									sets: z
										.array(
											z.looseObject({
												games: z.string().nullish(),
												tiebreak: z.string().nullish(),
											}),
										)
										.nullish(),
									winner: z.boolean().nullish(),
								}),
							)
							.nullish(),
						status: z.string().nullish(),
						date: z.string().nullish(),
						startTime: z.string().nullish(),
						group: z.string().nullish(),
						round: z.string().nullish(),
					}),
				)
				.nullish(),
			squad: z
				.array(
					z.looseObject({
						group: z.string().nullish(),
						columns: z
							.array(z.looseObject({ label: z.string().nullish() }))
							.nullish(),
						rows: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									number: z.string().nullish(),
									description: z.string().nullish(),
									values: z.array(z.string().nullable()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			leaders: z
				.array(
					z.looseObject({
						group: z.string().nullish(),
						columns: z
							.array(
								z.looseObject({
									label: z.string().nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						rows: z
							.array(
								z.looseObject({
									rank: z.number().nullish(),
									name: z.string().nullish(),
									team: z.string().nullish(),
									number: z.string().nullish(),
									values: z.array(z.string().nullable()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	relatedWebsites: z
		.looseObject({
			heading: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						source: z.string().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
						hours: z.string().nullish(),
						price: z.string().nullish(),
						type: z.string().nullish(),
						address: z.string().nullish(),
						phone: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	inlineImages: z
		.looseObject({
			images: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						source: z.string().nullish(),
						thumbnail: z.string().nullish(),
						redirectLink: z.string().nullish(),
						expanded: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	videos: z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						platform: z.string().nullish(),
						channel: z.string().nullish(),
						date: z.string().nullish(),
						duration: z.string().nullish(),
						keyMoments: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									time: z.string().nullish(),
									link: z.string().nullish(),
									redirectLink: z.string().nullish(),
								}),
							)
							.nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	shortVideos: z
		.looseObject({
			title: z.string().nullish(),
			expanded: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						platform: z.string().nullish(),
						channel: z.string().nullish(),
						duration: z.string().nullish(),
						thumbnail: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	weather: z
		.looseObject({
			location: z.string().nullish(),
			unit: z.string().nullish(),
			current: z
				.looseObject({
					time: z.string().nullish(),
					condition: z.string().nullish(),
					temperature: z.number().nullish(),
					feelsLike: z.number().nullish(),
					high: z.number().nullish(),
					low: z.number().nullish(),
					precipitation: z.string().nullish(),
					humidity: z.string().nullish(),
					wind: z.string().nullish(),
				})
				.nullish(),
			hourly: z
				.array(
					z.looseObject({
						time: z.string().nullish(),
						condition: z.string().nullish(),
						temperature: z.number().nullish(),
						feelsLike: z.number().nullish(),
						high: z.number().nullish(),
						low: z.number().nullish(),
						precipitation: z.string().nullish(),
						humidity: z.string().nullish(),
						wind: z.string().nullish(),
					}),
				)
				.nullish(),
			daily: z
				.array(
					z.looseObject({
						time: z.string().nullish(),
						condition: z.string().nullish(),
						temperature: z.number().nullish(),
						feelsLike: z.number().nullish(),
						high: z.number().nullish(),
						low: z.number().nullish(),
						precipitation: z.string().nullish(),
						humidity: z.string().nullish(),
						wind: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	latestPosts: z
		.looseObject({
			title: z.string().nullish(),
			expanded: z.boolean().nullish(),
			posts: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						platform: z.string().nullish(),
						text: z.string().nullish(),
						link: z.string().nullish(),
						date: z.string().nullish(),
						handle: z.string().nullish(),
						engagement: z.string().nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	financeQuote: z
		.looseObject({
			name: z.string().nullish(),
			symbol: z.string().nullish(),
			exchange: z.string().nullish(),
			price: z.string().nullish(),
			currency: z.string().nullish(),
			change: z.string().nullish(),
			changePercent: z.string().nullish(),
			timestamp: z.string().nullish(),
			keyStats: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	events: z
		.looseObject({
			expanded: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						kgmid: z.string().nullish(),
						date: z.string().nullish(),
						dateTime: z.string().nullish(),
						venue: z.string().nullish(),
						location: z.string().nullish(),
						description: z.string().nullish(),
						thumbnail: z.string().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						tickets: z
							.array(
								z.looseObject({
									source: z.string().nullish(),
									link: z.string().nullish(),
									redirectLink: z.string().nullish(),
									icon: z.string().nullish(),
									price: z
										.looseObject({
											value: z.number().nullish(),
											currency: z.string().nullish(),
											raw: z.string().nullish(),
										})
										.nullish(),
									priceWithFees: z
										.looseObject({
											value: z.number().nullish(),
											currency: z.string().nullish(),
											raw: z.string().nullish(),
										})
										.nullish(),
									officialSeller: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	discussionsAndForums: z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						source: z.string().nullish(),
						extensions: z.array(z.string()).nullish(),
						expanded: z.boolean().nullish(),
						answers: z
							.array(
								z.looseObject({
									snippet: z.string().nullish(),
									topAnswer: z.boolean().nullish(),
									extensions: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
						redirectLink: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	thingsToKnow: z
		.array(
			z.looseObject({
				facets: z
					.array(
						z.looseObject({
							label: z.string().nullish(),
							question: z.string().nullish(),
							searchLink: z.string().nullish(),
							answer: z
								.looseObject({
									title: z.string().nullish(),
									link: z.string().nullish(),
									redirectLink: z.string().nullish(),
									displayedLink: z.string().nullish(),
									heading: z.string().nullish(),
									snippet: z.string().nullish(),
									list: z.array(z.string()).nullish(),
									table: z.array(z.array(z.string())).nullish(),
									date: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	transitResults: z
		.looseObject({
			title: z.string().nullish(),
			origin: z.string().nullish(),
			destination: z.string().nullish(),
			date: z.string().nullish(),
			fastest: z.string().nullish(),
			cheapest: z
				.looseObject({
					value: z.number().nullish(),
					currency: z.string().nullish(),
					raw: z.string().nullish(),
				})
				.nullish(),
			dailyDepartures: z.number().nullish(),
			departures: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						departureTime: z.string().nullish(),
						arrivalTime: z.string().nullish(),
						arrivalDayOffset: z.number().nullish(),
						duration: z.string().nullish(),
						changes: z.string().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						maxPrice: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						operator: z.string().nullish(),
						expanded: z.boolean().nullish(),
						supplier: z
							.looseObject({
								name: z.string().nullish(),
								expanded: z.boolean().nullish(),
								domain: z.string().nullish(),
								link: z.string().nullish(),
								fastest: z.string().nullish(),
								cheapest: z
									.looseObject({
										value: z.number().nullish(),
										currency: z.string().nullish(),
										raw: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			websites: z
				.array(
					z.looseObject({
						operator: z.string().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						duration: z.string().nullish(),
						changes: z.string().nullish(),
						link: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	flights: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				expanded: z.boolean().nullish(),
				origin: z.string().nullish(),
				destination: z.string().nullish(),
				dates: z.string().nullish(),
				departureDate: z.string().nullish(),
				returnDate: z.string().nullish(),
				cabin: z.string().nullish(),
				tripType: z.string().nullish(),
				passengers: z.string().nullish(),
				options: z
					.array(
						z.looseObject({
							position: z.number().nullish(),
							origin: z.string().nullish(),
							destination: z.string().nullish(),
							airline: z.string().nullish(),
							supplier: z
								.looseObject({
									name: z.string().nullish(),
									expanded: z.boolean().nullish(),
									domain: z.string().nullish(),
									link: z.string().nullish(),
								})
								.nullish(),
							domain: z.string().nullish(),
							price: z
								.looseObject({
									value: z.number().nullish(),
									currency: z.string().nullish(),
									raw: z.string().nullish(),
								})
								.nullish(),
							priceLabel: z.string().nullish(),
							priceNote: z.string().nullish(),
							duration: z.string().nullish(),
							stops: z.string().nullish(),
							stopCount: z.number().nullish(),
							dates: z.string().nullish(),
							link: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	hotelResults: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				hotels: z
					.array(
						z.looseObject({
							position: z.number().nullish(),
							name: z.string().nullish(),
							price: z
								.looseObject({
									value: z.number().nullish(),
									currency: z.string().nullish(),
									raw: z.string().nullish(),
								})
								.nullish(),
							rating: z.number().nullish(),
							ratingScale: z.number().nullish(),
							reviews: z.string().nullish(),
							starClass: z.string().nullish(),
							deal: z.string().nullish(),
							latitude: z.number().nullish(),
							longitude: z.number().nullish(),
							link: z.string().nullish(),
							source: z.string().nullish(),
							supplier: z
								.looseObject({
									name: z.string().nullish(),
									expanded: z.boolean().nullish(),
									domain: z.string().nullish(),
									link: z.string().nullish(),
									redirectLink: z.string().nullish(),
								})
								.nullish(),
							redirectLink: z.string().nullish(),
						}),
					)
					.nullish(),
				areas: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							averagePrice: z
								.looseObject({
									value: z.number().nullish(),
									currency: z.string().nullish(),
									raw: z.string().nullish(),
								})
								.nullish(),
							description: z.string().nullish(),
							expanded: z.boolean().nullish(),
							hotels: z
								.array(
									z.looseObject({
										position: z.number().nullish(),
										name: z.string().nullish(),
										price: z
											.looseObject({
												value: z.number().nullish(),
												currency: z.string().nullish(),
												raw: z.string().nullish(),
											})
											.nullish(),
										rating: z.number().nullish(),
										ratingScale: z.number().nullish(),
										reviews: z.string().nullish(),
										starClass: z.string().nullish(),
										deal: z.string().nullish(),
										latitude: z.number().nullish(),
										longitude: z.number().nullish(),
										link: z.string().nullish(),
										source: z.string().nullish(),
										supplier: z
											.looseObject({
												name: z.string().nullish(),
												expanded: z.boolean().nullish(),
												domain: z.string().nullish(),
												link: z.string().nullish(),
												redirectLink: z.string().nullish(),
											})
											.nullish(),
										redirectLink: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	stores: z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						merchant: z.string().nullish(),
						link: z.string().nullish(),
						expanded: z.boolean().nullish(),
						redirectLink: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						priceRange: z.string().nullish(),
						rating: z.number().nullish(),
						reviews: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	comparisonShoppingSites: z
		.looseObject({
			title: z.string().nullish(),
			products: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						redirectLink: z.string().nullish(),
						price: z
							.looseObject({
								value: z.number().nullish(),
								currency: z.string().nullish(),
								raw: z.string().nullish(),
							})
							.nullish(),
						expanded: z.boolean().nullish(),
						supplier: z
							.looseObject({
								name: z.string().nullish(),
								expanded: z.boolean().nullish(),
								domain: z.string().nullish(),
								link: z.string().nullish(),
								redirectLink: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	topSights: z
		.looseObject({
			title: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						placeId: z.string().nullish(),
						cid: z.string().nullish(),
						link: z.string().nullish(),
						rating: z.number().nullish(),
						reviews: z.string().nullish(),
						price: z.string().nullish(),
						type: z.string().nullish(),
						hours: z.string().nullish(),
						links: z
							.looseObject({
								website: z.string().nullish(),
								redirectLink: z.string().nullish(),
							})
							.nullish(),
						thumbnail: z.string().nullish(),
					}),
				)
				.nullish(),
			moreLink: z.string().nullish(),
		})
		.nullish(),
	html: z.array(z.string()).nullish(),
});

export const GoogleNewsResultSchema = z.looseObject({
	newsResults: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				snippet: z.string().nullish(),
				source: z.string().nullish(),
				date: z.string().nullish(),
				page: z.number().nullish(),
				thumbnail: z.string().nullish(),
				redirectLink: z.string().nullish(),
			}),
		)
		.nullish(),
	html: z.array(z.string()).nullish(),
});

export const GoogleProductResultSchema = z.looseObject({
	productResults: z.array(ProductResultSchema).nullish(),
});

export const BingSearchResultSchema = z.looseObject({
	organicResults: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				displayedLink: z.string().nullish(),
				siteName: z.string().nullish(),
				snippet: z.string().nullish(),
				date: z.string().nullish(),
				page: z.number().nullish(),
			}),
		)
		.nullish(),
	ads: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				blockPosition: z.string().nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				page: z.number().nullish(),
				displayedUrl: z.string().nullish(),
				domain: z.string().nullish(),
				description: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				sitelinks: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
				price: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				oldPrice: z
					.looseObject({
						value: z.number().nullish(),
						currency: z.string().nullish(),
						raw: z.string().nullish(),
					})
					.nullish(),
				store: z.string().nullish(),
				imageUrl: z.string().nullish(),
				category: z.string().nullish(),
			}),
		)
		.nullish(),
	aioverview: z
		.looseObject({
			text: z.string().nullish(),
			sources: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						label: z.string().nullish(),
						url: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			citationPills: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						citationPillId: z.number().nullish(),
						url: z.string().nullish(),
						domain: z.string().nullish(),
						position: z.number().nullish(),
					}),
				)
				.nullish(),
			markdown: z.string().nullish(),
		})
		.nullish(),
	relatedSearches: z
		.array(
			z.looseObject({
				query: z.string().nullish(),
				link: z.string().nullish(),
			}),
		)
		.nullish(),
	videos: z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						platform: z.string().nullish(),
						channel: z.string().nullish(),
						date: z.string().nullish(),
						duration: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	topStories: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				source: z.string().nullish(),
				date: z.string().nullish(),
				thumbnail: z.string().nullish(),
			}),
		)
		.nullish(),
	localResults: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				placeId: z.string().nullish(),
				link: z.string().nullish(),
				rating: z.number().nullish(),
				ratingScale: z.number().nullish(),
				reviews: z.string().nullish(),
				type: z.string().nullish(),
				price: z.string().nullish(),
				address: z.string().nullish(),
				phone: z.string().nullish(),
				hours: z.string().nullish(),
				links: z.looseObject({ website: z.string().nullish() }).nullish(),
			}),
		)
		.nullish(),
	searchInformation: z
		.looseObject({
			totalResults: z.number().nullish(),
			showingResultsFor: z.string().nullish(),
		})
		.nullish(),
	financeQuote: z
		.looseObject({
			name: z.string().nullish(),
			symbol: z.string().nullish(),
			exchange: z.string().nullish(),
			price: z.string().nullish(),
			currency: z.string().nullish(),
			change: z.string().nullish(),
			changePercent: z.string().nullish(),
			timestamp: z.string().nullish(),
			keyStats: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	currencyConverter: z
		.looseObject({
			from: z
				.looseObject({
					amount: z.number().nullish(),
					currency: z.string().nullish(),
					code: z.string().nullish(),
				})
				.nullish(),
			to: z
				.looseObject({
					amount: z.number().nullish(),
					currency: z.string().nullish(),
					code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	peopleAlsoAsk: z
		.array(
			z.looseObject({
				question: z.string().nullish(),
				type: z.string().nullish(),
				link: z.string().nullish(),
			}),
		)
		.nullish(),
	weather: z
		.looseObject({
			location: z.string().nullish(),
			unit: z.string().nullish(),
			current: z
				.looseObject({
					time: z.string().nullish(),
					condition: z.string().nullish(),
					temperature: z.number().nullish(),
					high: z.number().nullish(),
					low: z.number().nullish(),
					humidity: z.string().nullish(),
					wind: z.string().nullish(),
				})
				.nullish(),
			daily: z
				.array(
					z.looseObject({
						time: z.string().nullish(),
						condition: z.string().nullish(),
						high: z.number().nullish(),
						low: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	sportsResults: z
		.looseObject({
			title: z.string().nullish(),
			subtitle: z.string().nullish(),
			standings: z
				.array(
					z.looseObject({
						columns: z
							.array(z.looseObject({ label: z.string().nullish() }))
							.nullish(),
						group: z.string().nullish(),
						rows: z
							.array(
								z.looseObject({
									rank: z.number().nullish(),
									name: z.string().nullish(),
									team: z.string().nullish(),
									values: z.array(z.string().nullable()).nullish(),
									form: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			games: z
				.array(
					z.looseObject({
						teams: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									score: z.string().nullish(),
									sets: z
										.array(
											z.looseObject({
												games: z.string().nullish(),
												tiebreak: z.string().nullish(),
											}),
										)
										.nullish(),
									winner: z.boolean().nullish(),
								}),
							)
							.nullish(),
						status: z.string().nullish(),
						date: z.string().nullish(),
						round: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	entityList: z
		.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						description: z.string().nullish(),
						thumbnail: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	knowledgeGraph: z
		.looseObject({
			title: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			website: z.string().nullish(),
			source: z
				.looseObject({ name: z.string().nullish(), link: z.string().nullish() })
				.nullish(),
			attributes: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			webRatings: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						rating: z.string().nullish(),
						link: z.string().nullish(),
					}),
				)
				.nullish(),
			rating: z
				.looseObject({
					rating: z.string().nullish(),
					count: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	inlineImages: z
		.looseObject({
			images: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						thumbnail: z.string().nullish(),
						expanded: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	recipes: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				title: z.string().nullish(),
				link: z.string().nullish(),
				source: z.string().nullish(),
				rating: z.number().nullish(),
				totalTime: z.string().nullish(),
				thumbnail: z.string().nullish(),
			}),
		)
		.nullish(),
	events: z
		.looseObject({
			expanded: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						dateTime: z.string().nullish(),
						venue: z.string().nullish(),
						thumbnail: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	shortVideos: z
		.looseObject({
			expanded: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						position: z.number().nullish(),
						title: z.string().nullish(),
						link: z.string().nullish(),
						platform: z.string().nullish(),
						thumbnail: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	html: z.array(z.string()).nullish(),
});

export const BingAiModeResultSchema = z.looseObject({
	text: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPills: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
				domain: z.string().nullish(),
				citationPillId: z.number().nullish(),
			}),
		)
		.nullish(),
	places: z
		.array(
			z.looseObject({
				index: z.number().nullish(),
				title: z.string().nullish(),
				placeId: z.string().nullish(),
				link: z.string().nullish(),
				phone: z.string().nullish(),
				details: z
					.array(
						z.looseObject({
							label: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	ads: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				store: z.string().nullish(),
				category: z.string().nullish(),
				displayedUrl: z.string().nullish(),
				domain: z.string().nullish(),
				description: z.string().nullish(),
				imageUrl: z.string().nullish(),
				price: BingAimodeAdPriceSchema.nullish(),
				oldPrice: BingAimodeAdPriceSchema.nullish(),
				promoLabel: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.string().nullish(),
				extensions: z.array(z.string()).nullish(),
				sitelinks: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							title: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	markdown: z.string().nullish(),
	html: z.string().nullish(),
});

export const MetaAiResultSchema = z.looseObject({
	text: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	citationPills: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
				domain: z.string().nullish(),
				citationPillId: z.number().nullish(),
			}),
		)
		.nullish(),
	markdown: z.string().nullish(),
	html: z.string().nullish(),
	searchQueries: z.array(z.string()).nullish(),
	mapSearchQueries: z.array(z.string()).nullish(),
	searchSteps: z.array(z.string()).nullish(),
	searchedPages: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				label: z.string().nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	map: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				placeId: z.string().nullish(),
				title: z.string().nullish(),
				itemType: z.string().nullish(),
				description: z.string().nullish(),
				rating: z.number().nullish(),
				gpsCoordinates: z
					.looseObject({
						latitude: z.number().nullish(),
						longitude: z.number().nullish(),
					})
					.nullish(),
				address: z
					.looseObject({
						streetAddress: z.string().nullish(),
						street: z.string().nullish(),
						locality: z.string().nullish(),
						region: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	places: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				placeId: z.string().nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
	socialEntities: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				entityType: z.string().nullish(),
				entityId: z.string().nullish(),
				entityName: z.string().nullish(),
				entityFullName: z.string().nullish(),
				entityUrl: z.string().nullish(),
				entityPictureUrl: z.string().nullish(),
				isVerified: z.boolean().nullish(),
			}),
		)
		.nullish(),
	placeDetails: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				placeId: z.string().nullish(),
				title: z.string().nullish(),
				categories: z.array(z.string()).nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
				priceLevel: z.string().nullish(),
				openingStatus: z.string().nullish(),
				permanentlyClosed: z.boolean().nullish(),
				temporarilyClosed: z.boolean().nullish(),
				openingHours: z
					.array(
						z.looseObject({
							day: z.string().nullish(),
							opens: z.string().nullish(),
							closes: z.string().nullish(),
						}),
					)
					.nullish(),
				timeZone: z.string().nullish(),
				address: z
					.looseObject({
						streetAddress: z.string().nullish(),
						locality: z.string().nullish(),
						region: z.string().nullish(),
						postalCode: z.string().nullish(),
					})
					.nullish(),
				phone: z.string().nullish(),
				website: z.string().nullish(),
				links: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				photos: z.array(z.string()).nullish(),
				summary: z.string().nullish(),
				attributes: z.array(z.string()).nullish(),
				knownFor: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							mentions: z.number().nullish(),
						}),
					)
					.nullish(),
				posts: z.array(MetaAiPlacePostSchema).nullish(),
				quotes: z.array(MetaAiPlacePostSchema).nullish(),
				events: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							url: z.string().nullish(),
							locationName: z.string().nullish(),
							startTime: z.string().nullish(),
							endTime: z.string().nullish(),
							coverPhotoUrl: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	rawResponse: z.array(z.unknown()).nullish(),
});
