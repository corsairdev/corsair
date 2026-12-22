// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const goodreadsOperations: Record<string, () => unknown> = {
	'goodreads.getAuthor': () => ({
		vendorId: 'goodreads.author.get',
		method: 'GET',
		path: '/v1/goodreads/authors/{authorId}',
		fields: [['authorId', 'path', 'authorId']],
		input: {
			type: 'object',
			properties: {
				authorId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads author id: the number in the page URL, e.g. `153394`. A slug such as `153394.Suzanne_Collins` or the full URL also works.',
				},
			},
			required: ['authorId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				author: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						url: { type: 'string' },
						image: { type: 'string', nullable: true },
						bornAt: {
							type: 'string',
							nullable: true,
							description:
								'Date of birth, ISO 8601 with only the parts the site gives: `1962-08-11`, or `1850-03` or `1850`.',
						},
						birthPlace: { type: 'string', nullable: true },
						diedAt: {
							type: 'string',
							nullable: true,
							description:
								'Date of death, ISO 8601 with only the parts the site gives: `1881-02-09`, or `1850-03` or `1850`.',
						},
						website: { type: 'string', nullable: true },
						genres: { type: 'array', items: { type: 'string' } },
						influences: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
						bio: { type: 'string', nullable: true },
						followers: { type: 'integer', nullable: true },
						averageRating: { type: 'number', nullable: true },
						ratingsCount: { type: 'integer', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						worksCount: { type: 'integer', nullable: true },
						topBooks: { type: 'array', items: { $ref: 'goodreads.TopBook' } },
						series: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									title: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'goodreads.getBook': () => ({
		vendorId: 'goodreads.book.get',
		method: 'GET',
		path: '/v1/goodreads/books/{bookId}',
		fields: [['bookId', 'path', 'bookId']],
		input: {
			type: 'object',
			properties: {
				bookId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads book id: the number in the page URL, e.g. `2767052`. A slug such as `2767052-the-hunger-games` or the full URL also works.',
				},
			},
			required: ['bookId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				book: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						workId: { type: 'integer', nullable: true },
						url: { type: 'string' },
						title: { type: 'string' },
						fullTitle: { type: 'string', nullable: true },
						originalTitle: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Description as plain text, paragraphs separated by blank lines.',
						},
						descriptionHtml: { type: 'string', nullable: true },
						cover: { type: 'string', nullable: true },
						authors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									role: { type: 'string', nullable: true },
									isGoodreadsAuthor: { type: 'boolean', nullable: true },
									image: { type: 'string', nullable: true },
									followers: { type: 'integer', nullable: true },
									worksCount: { type: 'integer', nullable: true },
								},
							},
						},
						series: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									url: { type: 'string', nullable: true },
									id: { type: 'integer', nullable: true },
									position: { type: 'string', nullable: true },
								},
							},
						},
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
						format: { type: 'string', nullable: true },
						pages: { type: 'integer', nullable: true },
						publisher: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						firstPublishedAt: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						isbn: { type: 'string', nullable: true },
						isbn13: { type: 'string', nullable: true },
						asin: { type: 'string', nullable: true },
						rating: {
							type: 'object',
							nullable: true,
							properties: {
								average: { type: 'number', nullable: true },
								count: { type: 'integer', nullable: true },
								reviewCount: { type: 'integer', nullable: true },
								distribution: { type: 'array', items: { type: 'integer' } },
								reviewsByLanguage: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											language: { type: 'string' },
											count: { type: 'integer' },
										},
									},
								},
							},
						},
						awards: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									category: { type: 'string', nullable: true },
									year: { type: 'integer', nullable: true },
									designation: { type: 'string', nullable: true },
								},
							},
						},
						places: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									country: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									year: { type: 'integer', nullable: true },
								},
							},
						},
						characters: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
						},
						quotesCount: { type: 'integer', nullable: true },
						questionsCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.getList': () => ({
		vendorId: 'goodreads.list.get',
		method: 'GET',
		path: '/v1/goodreads/lists/{listId}',
		fields: [
			['listId', 'path', 'listId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				listId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads list id: the number in the page URL, e.g. `1`. A slug such as `1.Best_Books_Ever` or the full URL also works.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					default: 1,
					description:
						'Page number, starting at 1. Pass `page.nextPage` from the previous response to get the next page. Default 1, at most 1000.',
				},
			},
			required: ['listId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				list: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						booksCount: { type: 'integer', nullable: true },
						voters: { type: 'integer', nullable: true },
						likes: { type: 'integer', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						books: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									workId: { type: 'integer', nullable: true },
									title: { type: 'string' },
									url: { type: 'string' },
									cover: { type: 'string', nullable: true },
									authors: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'integer', nullable: true },
												name: { type: 'string' },
												url: { type: 'string', nullable: true },
											},
										},
									},
									averageRating: { type: 'number', nullable: true },
									ratingsCount: { type: 'integer', nullable: true },
									publishedYear: { type: 'integer', nullable: true },
									editionsCount: { type: 'integer', nullable: true },
									rank: { type: 'integer', nullable: true },
									score: { type: 'integer', nullable: true },
									votes: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.getSeries': () => ({
		vendorId: 'goodreads.series.get',
		method: 'GET',
		path: '/v1/goodreads/series/{seriesId}',
		fields: [
			['seriesId', 'path', 'seriesId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				seriesId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads series id: the number in the page URL, e.g. `73758`. A slug such as `73758-the-hunger-games` or the full URL also works.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 1,
					description:
						'Page number, starting at 1. Pass `page.nextPage` from the previous response to get the next page. Default 1, at most 100.',
				},
			},
			required: ['seriesId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				series: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						title: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						primaryWorksCount: { type: 'integer', nullable: true },
						totalWorksCount: { type: 'integer', nullable: true },
						books: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									workId: { type: 'integer', nullable: true },
									title: { type: 'string' },
									url: { type: 'string' },
									cover: { type: 'string', nullable: true },
									authors: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'integer', nullable: true },
												name: { type: 'string' },
												url: { type: 'string', nullable: true },
											},
										},
									},
									averageRating: { type: 'number', nullable: true },
									ratingsCount: { type: 'integer', nullable: true },
									publishedYear: { type: 'integer', nullable: true },
									editionsCount: { type: 'integer', nullable: true },
									position: {
										type: 'string',
										nullable: true,
										description:
											'Place in the series, e.g. `1`, `0.5` or `1-3`; null when unnumbered.',
									},
									titleWithoutSeries: { type: 'string', nullable: true },
									pages: { type: 'integer', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
									description: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.listAuthorBooks': () => ({
		vendorId: 'goodreads.author.books.list',
		method: 'GET',
		path: '/v1/goodreads/authors/{authorId}/books',
		fields: [
			['authorId', 'path', 'authorId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				authorId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads author id: the number in the page URL, e.g. `153394`. A slug such as `153394.Suzanne_Collins` or the full URL also works.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					default: 1,
					description:
						'Page number, starting at 1. Pass `page.nextPage` from the previous response to get the next page. Default 1, at most 1000.',
				},
			},
			required: ['authorId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				author: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
				books: {
					type: 'array',
					description:
						'Books on this page, most popular first, 30 a page. Empty past the last page.',
					items: { $ref: 'goodreads.TopBook' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.listBookEditions': () => ({
		vendorId: 'goodreads.book.editions.list',
		method: 'GET',
		path: '/v1/goodreads/books/{bookId}/editions',
		fields: [
			['bookId', 'path', 'bookId'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				bookId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads book id: the number in the page URL, e.g. `2767052`. A slug such as `2767052-the-hunger-games` or the full URL also works.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					default: 20,
					description: 'Rows per page, 1 to 20. Default 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					pattern: '^[A-Za-z0-9_.~=-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
			},
			required: ['bookId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				book: { $ref: 'goodreads.Book', nullable: true },
				totalCount: { type: 'integer', nullable: true },
				editions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							fullTitle: { type: 'string', nullable: true },
							url: { type: 'string' },
							cover: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
									role: { type: 'string', nullable: true },
								},
							},
							format: { type: 'string', nullable: true },
							pages: { type: 'integer', nullable: true },
							publisher: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							language: { type: 'string', nullable: true },
							isbn: { type: 'string', nullable: true },
							isbn13: { type: 'string', nullable: true },
							asin: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'goodreads.Page' },
			},
		},
	}),
	'goodreads.listBookReviews': () => ({
		vendorId: 'goodreads.book.reviews.list',
		method: 'GET',
		path: '/v1/goodreads/books/{bookId}/reviews',
		fields: [
			['bookId', 'path', 'bookId'],
			['sort', 'query', 'sort'],
			['rating', 'query', 'rating'],
			['language', 'query', 'language'],
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				bookId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Goodreads book id: the number in the page URL, e.g. `2767052`. A slug such as `2767052-the-hunger-games` or the full URL also works.',
				},
				sort: {
					type: 'string',
					enum: ['default', 'newest', 'oldest'],
					default: 'default',
					description:
						"Order: `default` (the site's own ranking), `newest` or `oldest`. Default `default`.",
				},
				rating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description:
						'Only reviews with this star rating, 1 to 5. Omit for all.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z]{2,3}$',
					description:
						'Only reviews in this language, as a two-letter code such as `en` or `es`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Only reviews that contain this text, up to 100 characters.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 30,
					description: 'Rows per page, 1 to 100. Default 30.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					pattern: '^[A-Za-z0-9_.~=-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					default: true,
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['bookId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				book: { $ref: 'goodreads.Book', nullable: true },
				totalCount: { type: 'integer', nullable: true },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Review id. Pass it as `reviewId` to the review comments endpoint.',
							},
							url: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									avatar: {
										type: 'string',
										nullable: true,
										description:
											'Avatar image URL. Link only; the image is not hosted by Social Fetch.',
									},
									isAuthor: { type: 'boolean', nullable: true },
									followers: { type: 'integer', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
								},
							},
							rating: { type: 'integer', nullable: true },
							text: { type: 'string', nullable: true },
							textHtml: { type: 'string', nullable: true },
							containsSpoilers: { type: 'boolean' },
							likes: { type: 'integer', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							shelf: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							recommendFor: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							labels: {
								$ref: 'goodreads.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'goodreads.Page' },
			},
		},
	}),
	'goodreads.listLists': () => ({
		vendorId: 'goodreads.lists.list',
		method: 'GET',
		path: '/v1/goodreads/lists',
		fields: [
			['tag', 'query', 'tag'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Listopia tag, e.g. `fantasy`, `romance` or `best`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 1,
					description:
						'Page number, starting at 1. Pass `page.nextPage` from the previous response to get the next page. Default 1, at most 100.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				tag: { type: 'string' },
				lists: {
					type: 'array',
					description:
						'Lists with the tag, 30 a page. Empty when no list has the tag.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							url: { type: 'string' },
							booksCount: { type: 'integer', nullable: true },
							voters: { type: 'integer', nullable: true },
							covers: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.listQuotes': () => ({
		vendorId: 'goodreads.quotes.list',
		method: 'GET',
		path: '/v1/goodreads/quotes',
		fields: [
			['tag', 'query', 'tag'],
			['authorId', 'query', 'authorId'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Quotes with this tag, e.g. `love` or `inspirational`. Give `tag` or `authorId`, not both.',
				},
				authorId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 2147483647 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Quotes by this author: the number in the author page URL, e.g. `153394`. Give `tag` or `authorId`, not both.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					default: 1,
					description:
						'Page number, starting at 1. Pass `page.nextPage` from the previous response to get the next page. Default 1, at most 100.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when no author has this id. A tag with no quotes is found with an empty list.',
				},
				tag: { type: 'string', nullable: true },
				author: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
				quotes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							text: { type: 'string' },
							url: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string' },
									url: { type: 'string', nullable: true },
								},
							},
							book: {
								type: 'object',
								nullable: true,
								properties: {
									title: { type: 'string' },
									url: { type: 'string', nullable: true },
									workId: { type: 'integer', nullable: true },
								},
							},
							tags: { type: 'array', items: { type: 'string' } },
							likes: { type: 'integer', nullable: true },
							image: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'goodreads.listReviewComments': () => ({
		vendorId: 'goodreads.review.comments.list',
		method: 'GET',
		path: '/v1/goodreads/reviews/comments',
		fields: [
			['reviewId', 'query', 'reviewId'],
			['sort', 'query', 'sort'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				reviewId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description:
						'Review id: the `id` of a review from the book reviews endpoint, e.g. `kca://review:goodreads/amzn1.gr.review:goodreads.v1.-GjjHy9iBCConbkcwszIsw`.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'oldest'],
					default: 'newest',
					description:
						'Order: `newest` or `oldest`. The site serves 100 comments in each order, so on a longer thread `oldest` reaches the start. Default `newest`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					pattern: '^[A-Za-z0-9_.~=-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Omit it for the first page.',
				},
				labels: {
					type: 'boolean',
					default: true,
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['reviewId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				reviewId: { type: 'string' },
				totalCount: {
					type: 'integer',
					nullable: true,
					description:
						'Comments on the review, all of them, including any this endpoint cannot reach.',
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							text: { type: 'string', nullable: true },
							textHtml: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									avatar: {
										type: 'string',
										nullable: true,
										description:
											'Avatar image URL. Link only; the image is not hosted by Social Fetch.',
									},
									isAuthor: { type: 'boolean', nullable: true },
								},
							},
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							labels: {
								$ref: 'goodreads.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				truncated: {
					type: 'boolean',
					description:
						'True when the review has more comments than the 100 the site serves in this order: the list ends early and `totalCount` says how many there are. Ask again with the other `sort` for the other end of the thread.',
				},
				page: { $ref: 'goodreads.Page' },
			},
		},
	}),
	'goodreads.searchBooks': () => ({
		vendorId: 'goodreads.search.list',
		method: 'GET',
		path: '/v1/goodreads/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Title, author or ISBN to search for, e.g. `hunger games`. 1 to 200 characters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				books: {
					type: 'array',
					description:
						'Best matching books, best first. Empty when nothing matches.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							workId: { type: 'integer', nullable: true },
							title: { type: 'string' },
							url: { type: 'string' },
							cover: { type: 'string', nullable: true },
							authors: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer', nullable: true },
										name: { type: 'string' },
										url: { type: 'string', nullable: true },
									},
								},
							},
							averageRating: { type: 'number', nullable: true },
							ratingsCount: { type: 'integer', nullable: true },
							publishedYear: { type: 'integer', nullable: true },
							editionsCount: { type: 'integer', nullable: true },
							titleWithoutSeries: { type: 'string', nullable: true },
							pages: { type: 'integer', nullable: true },
							rank: { type: 'integer', nullable: true },
							description: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
};
export const goodreadsDefinitions: Record<string, () => unknown> = {
	'goodreads.Book': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			workId: { type: 'integer', nullable: true },
			title: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'goodreads.Label': () => ({
		type: 'object',
		properties: {
			question: { type: 'boolean' },
			complaint: {
				type: 'boolean',
				description:
					'The author complains about a product, service, company, price or the content.',
			},
			purchaseIntent: {
				type: 'boolean',
				description:
					'The author wants or plans to buy, is choosing what to buy, or asks where or how to buy.',
			},
			sponsored: {
				type: 'boolean',
				description:
					'The text promotes or sells something: an ad, a paid partnership, an affiliate or shop link, a discount code or promotional spam.',
			},
			sentiment: { type: 'string', enum: ['positive', 'neutral', 'negative'] },
		},
	}),
	'goodreads.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to get the next page; null on the last page.',
			},
		},
	}),
	'goodreads.TopBook': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			workId: { type: 'integer', nullable: true },
			title: { type: 'string' },
			url: { type: 'string' },
			cover: { type: 'string', nullable: true },
			authors: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string' },
						url: { type: 'string', nullable: true },
					},
				},
			},
			averageRating: { type: 'number', nullable: true },
			ratingsCount: { type: 'integer', nullable: true },
			publishedYear: { type: 'integer', nullable: true },
			editionsCount: { type: 'integer', nullable: true },
		},
	}),
};
