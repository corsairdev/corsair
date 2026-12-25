import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true, local: true });

export const zillizEndpointInputSchemas = {
	// Open JSON in ids, exprParams, params, column, literal, subAggregation: the API leaves the shape to the customer or does not document it.
	'vectors.search': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the collection to which this operation applies.',
				),
			data: z
				.array(z.array(z.number()))
				.optional()
				.describe(
					'A list of vector embeddings. Zilliz Cloud searches for the most similar vector embeddings to the specified ones. This parameter is mutually exclusive with **ids**.',
				),
			ids: z
				.array(z.json())
				.optional()
				.describe(
					'A list of primary keys. Zilliz Cloud searches for the most similar vector embeddings to those in the specified entities. This parameter is mutually exclusive with **data**.',
				),
			annsField: z
				.string()
				.optional()
				.describe('The name of the vector field.'),
			filter: z
				.string()
				.optional()
				.describe('The filter used to find matches for the search.'),
			groupingField: z
				.string()
				.optional()
				.describe(
					'Groups search results by a specified field to ensure diversity and avoid returning multiple results from the same group.',
				),
			groupSize: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of entities to return for each group. This parameter is only valid when `groupingField` is specified.',
				),
			strictGroupSize: z
				.boolean()
				.optional()
				.describe(
					'Whether to return only the top k entities for each group. This parameter is only valid when `groupingField` is specified.',
				),
			limit: z
				.number()
				.int()
				.optional()
				.describe(
					'The total number of entities to return. You can use this parameter in combination with **offset** in **param** to enable pagination. The sum of this value and **offset** in **param** should be less than 16,384.',
				),
			offset: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of records to skip in the search result. You can use this parameter in combination with limit to enable pagination. The sum of this value and limit should be less than 16,384.',
				),
			outputFields: z
				.array(z.string())
				.optional()
				.describe(
					'An array of fields to return along with the search results.',
				),
			searchParams: z
				.looseObject({
					metricType: z
						.enum(['L2', 'IP', 'COSINE'])
						.optional()
						.describe(
							'The name of the metric type that applies to the current search. The value should be the same as the metric type of the target collection.',
						),
					params: z
						.looseObject({
							radius: z
								.number()
								.optional()
								.describe(
									'Determines the threshold of least similarity. When setting metric_type to L2, ensure that this value is greater than that of range_filter. Otherwise, this value should be lower than that of range_filter.',
								),
							range_filter: z
								.number()
								.optional()
								.describe(
									'Refines the search to vectors within a specific similarity range. When setting metric_type to IP or COSINE, ensure that this value is greater than that of radius. Otherwise, this value should be lower than that of radius.',
								),
						})
						.optional()
						.describe('Extra search parameters.'),
				})
				.optional()
				.describe('The parameter settings specific to this operation.'),
			partitionNames: z
				.array(z.string())
				.optional()
				.describe(
					'The name of the partitions to which this operation applies. Setting this parameter indicates that the search is within the specified partitions. Otherwise, the search is across all partitions in the collection.',
				),
			consistencyLevel: z
				.enum(['Strong', 'Eventually', '', 'Bounded'])
				.optional()
				.describe(
					'The consistency level of the search operation. The value should be the same as the consistency level of the target collection.',
				),
			exprParams: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'A set of key-value pairs that can be filled back in to the `filter` parameter to enable filtering templating. For details, refer to Filter Templating.',
				),
			functionScore: z
				.looseObject({
					functions: z
						.array(
							z.looseObject({
								description: z
									.string()
									.optional()
									.describe('The description of the function to apply.'),
								inputFieldNames: z
									.array(z.string())
									.describe(
										'A list of scalar fields to use as input for the function.',
									),
								name: z.string().describe('The name of the function to apply.'),
								outputFieldNames: z
									.array(z.string())
									.describe(
										'A list of vector fields to use as output for the function.',
									),
								params: z
									.record(z.string(), z.json())
									.optional()
									.describe(
										'Extra parameters for the function in key-value pairs.',
									),
								type: z
									.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
									.describe('The type of the function to apply.'),
							}),
						)
						.optional()
						.describe(
							'The functions applied when function-based scoring is used in the search request, listed in an array.',
						),
					params: z
						.record(z.string(), z.json())
						.optional()
						.describe('Extra parameters for the function in key-value pairs.'),
				})
				.optional()
				.describe('Function settings for the current search request.'),
			params: z
				.record(z.string(), z.json())
				.optional()
				.describe('Extra parameters for the search in key-value pairs.'),
			functionChains: z
				.array(
					z.looseObject({
						name: z
							.string()
							.optional()
							.describe('The name of the function to apply.'),
						ops: z
							.array(
								z.looseObject({
									expr: z
										.looseObject({
											args: z
												.array(
													z.looseObject({
														column: z
															.json()
															.optional()
															.describe(
																'The name of the column used as this argument. Exactly one of `column` and `literal` must be specified.',
															),
														literal: z
															.json()
															.optional()
															.describe(
																'A literal value. Exactly one of `column` and `literal` must be specified.',
															),
													}),
												)
												.optional()
												.describe(
													'The ordered arguments passed to the expression.',
												),
											name: z
												.string()
												.optional()
												.describe(
													'The name of the expression to evaluate for this operation.',
												),
											params: z
												.record(z.string(), z.json())
												.optional()
												.describe('Expression parameters in key-value pairs.'),
										})
										.optional()
										.describe(
											'An optional expression evaluated by this operation.',
										),
									inputs: z
										.array(z.string())
										.optional()
										.describe('The input column names for the operation.'),
									op: z
										.string()
										.optional()
										.describe(
											'The operation to apply within the function chain.',
										),
									outputs: z
										.array(z.string())
										.optional()
										.describe(
											'The output column names produced by the operation.',
										),
									params: z
										.record(z.string(), z.json())
										.optional()
										.describe('Operation parameters in key-value pairs.'),
								}),
							)
							.optional()
							.describe(
								'The ordered operations executed by the function chain.',
							),
						stage: z
							.string()
							.optional()
							.describe(
								'The execution stage of the function chain. Supported value: `FunctionChainStageL2Rerank`.',
							),
					}),
				)
				.optional()
				.describe('Function chains applied during search reranking.'),
			searchAggregation: z
				.looseObject({
					fields: z
						.array(z.string())
						.describe(
							'The non-empty scalar fields used to form aggregation buckets. FLOAT and DOUBLE fields are not supported as bucket keys.',
						),
					size: z
						.number()
						.int()
						.min(1)
						.describe('The number of aggregation buckets to return.'),
					searchSize: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'The number of buckets considered during search. When specified, it must be greater than or equal to `size`.',
						),
					metrics: z
						.record(
							z.string(),
							z.looseObject({
								op: z.string().describe('The metric aggregation operation.'),
								fieldName: z
									.string()
									.describe('The scalar field used by the metric.'),
							}),
						)
						.optional()
						.describe('Named metric aggregations keyed by result name.'),
					order: z
						.array(
							z.looseObject({
								key: z
									.string()
									.describe(
										'The bucket count or metric key used for ordering.',
									),
								direction: z
									.enum(['asc', 'desc'])
									.describe('The sort direction.'),
							}),
						)
						.optional()
						.describe('Ordering rules for aggregation buckets.'),
					topHits: z
						.looseObject({
							size: z
								.number()
								.int()
								.min(1)
								.describe('The number of top hits returned for each bucket.'),
							sort: z
								.array(
									z.looseObject({
										fieldName: z
											.string()
											.describe('The field used to sort top hits.'),
										direction: z
											.enum(['asc', 'desc'])
											.describe('The sort direction.'),
									}),
								)
								.optional()
								.describe('Sort rules for top hits.'),
						})
						.optional()
						.describe('Top-hit settings for each aggregation bucket.'),
					subAggregation: z
						.looseObject({
							fields: z
								.array(z.string())
								.describe(
									'The non-empty scalar fields used to form aggregation buckets. FLOAT and DOUBLE fields are not supported as bucket keys.',
								),
							size: z
								.number()
								.int()
								.min(1)
								.describe('The number of aggregation buckets to return.'),
							searchSize: z
								.number()
								.int()
								.min(1)
								.optional()
								.describe(
									'The number of buckets considered during search. When specified, it must be greater than or equal to `size`.',
								),
							metrics: z
								.record(
									z.string(),
									z.looseObject({
										op: z
											.string()
											.describe('The metric aggregation operation.'),
										fieldName: z
											.string()
											.describe('The scalar field used by the metric.'),
									}),
								)
								.optional()
								.describe('Named metric aggregations keyed by result name.'),
							order: z
								.array(
									z.looseObject({
										key: z
											.string()
											.describe(
												'The bucket count or metric key used for ordering.',
											),
										direction: z
											.enum(['asc', 'desc'])
											.describe('The sort direction.'),
									}),
								)
								.optional()
								.describe('Ordering rules for aggregation buckets.'),
							topHits: z
								.looseObject({
									size: z
										.number()
										.int()
										.min(1)
										.describe(
											'The number of top hits returned for each bucket.',
										),
									sort: z
										.array(
											z.looseObject({
												fieldName: z
													.string()
													.describe('The field used to sort top hits.'),
												direction: z
													.enum(['asc', 'desc'])
													.describe('The sort direction.'),
											}),
										)
										.optional()
										.describe('Sort rules for top hits.'),
								})
								.optional()
								.describe('Top-hit settings for each aggregation bucket.'),
							subAggregation: z
								.json()
								.optional()
								.describe(
									'A nested aggregation applied within each bucket. A search aggregation may nest at most 3 levels of sub-aggregations beneath the top-level aggregation (4 levels in total; deeper requests are rejected).',
								),
						})
						.optional()
						.describe(
							'A nested aggregation applied within each bucket. A search aggregation may nest at most 3 levels of sub-aggregations beneath the top-level aggregation (4 levels in total; deeper requests are rejected).',
						),
				})
				.optional()
				.describe(
					'Aggregation settings for the search results. This parameter cannot be combined with `ids`, `offset`, or grouping parameters.',
				),
			orderByFields: z
				.array(z.string())
				.optional()
				.describe(
					'The scalar fields used to sort the search results. Each item can be a field name, `fieldName:asc`, or `fieldName:desc`; the default sort direction is ascending.',
				),
		}),
	}),
	// Open JSON in exprParams, args, name, params, inputs, outputs and others: the API leaves the shape to the customer or does not document it.
	'vectors.hybridSearch': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the collection to which this operation applies.',
				),
			partitionNames: z
				.array(z.string())
				.optional()
				.describe(
					'The name of the partitions to which this operation applies. Setting this parameter indicates that the search is within the specified partitions. Otherwise, the search is across all partitions in the collection.',
				),
			search: z
				.array(
					z.looseObject({
						data: z
							.array(z.union([z.number(), z.json()]))
							.describe(
								'A list of vector embeddings.Zilliz Cloud searches for the most similar vector embeddings to the specified ones.',
							),
						annsField: z
							.string()
							.optional()
							.describe('The name of the vector field.'),
						filter: z
							.string()
							.optional()
							.describe('A boolean expression filter.'),
						groupingField: z
							.string()
							.optional()
							.describe(
								'The name of the field that serve as the aggregation criteria.',
							),
						metricType: z
							.enum(['L2', 'IP', 'COSINE'])
							.optional()
							.describe(
								'The name of the metric type that applies to the current search. The value should be the same as the metric type of the target collection.',
							),
						limit: z
							.number()
							.int()
							.describe('The number of entities to return.'),
						offset: z
							.number()
							.int()
							.optional()
							.describe(
								'The number of entities to skip in the returned entities.',
							),
						params: z
							.looseObject({
								radius: z
									.number()
									.optional()
									.describe(
										'Determines the threshold of least similarity. When setting metric_type to L2, ensure that this value is greater than that of range_filter. Otherwise, this value should be lower than that of range_filter.',
									),
								range_filter: z
									.number()
									.optional()
									.describe(
										'Refines the search to vectors within a specific similarity range. When setting metric_type to IP or COSINE, ensure that this value is greater than that of radius. Otherwise, this value should be lower than that of radius.',
									),
							})
							.optional()
							.describe('Extra search parameters.'),
						exprParams: z
							.record(z.string(), z.json())
							.optional()
							.describe(
								'Expression template parameter values for parameterized filter expressions.',
							),
						functionChains: z
							.array(
								z.looseObject({
									name: z
										.string()
										.optional()
										.describe('The name of the function to apply.'),
									ops: z
										.array(
											z.looseObject({
												expr: z
													.looseObject({
														args: z
															.json()
															.optional()
															.describe(
																'The ordered arguments passed to the expression.',
															),
														name: z
															.json()
															.optional()
															.describe(
																'The name of the expression to evaluate for this operation.',
															),
														params: z
															.json()
															.optional()
															.describe(
																'Expression parameters in key-value pairs.',
															),
													})
													.optional()
													.describe(
														'An optional expression evaluated by this operation.',
													),
												inputs: z
													.array(z.json())
													.optional()
													.describe(
														'The input column names for the operation.',
													),
												op: z
													.string()
													.optional()
													.describe(
														'The operation to apply within the function chain.',
													),
												outputs: z
													.array(z.json())
													.optional()
													.describe(
														'The output column names produced by the operation.',
													),
												params: z
													.record(z.string(), z.json())
													.optional()
													.describe('Operation parameters in key-value pairs.'),
											}),
										)
										.optional()
										.describe(
											'The ordered operations executed by the function chain.',
										),
									stage: z
										.string()
										.optional()
										.describe(
											'The execution stage of the function chain. Supported value: `FunctionChainStageL2Rerank`.',
										),
								}),
							)
							.optional()
							.describe('Function chains applied during search reranking.'),
					}),
				)
				.describe('The search parameters'),
			rerank: z
				.looseObject({
					params: z
						.looseObject({
							k: z
								.number()
								.int()
								.optional()
								.describe(
									'A tunable constant in the RRF algorithm. This applies only when the strategy is set to `rrf`.',
								),
						})
						.optional()
						.describe('A set of parameters related to the specified strategy'),
					strategy: z
						.enum(['rrf', 'weighted'])
						.optional()
						.describe('The name of the reranking strategy.'),
				})
				.optional()
				.describe('The reranking strategy.'),
			limit: z
				.number()
				.int()
				.optional()
				.describe(
					'The total number of entities to return. You can use this parameter in combination with **offset** in **param** to enable pagination. The sum of this value and **offset** in **param** should be less than 16,384.',
				),
			groupSize: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of entities to return for each group. This parameter is only valid when `groupingField` is specified.',
				),
			strictGroupSize: z
				.boolean()
				.optional()
				.describe(
					'Whether to return only the top k entities for each group. This parameter is only valid when `groupingField` is specified.',
				),
			outputFields: z
				.array(z.string())
				.optional()
				.describe(
					'An array of fields to return along with the search results.',
				),
			consistencyLevel: z
				.enum(['Strong', 'Eventually', '', 'Bounded'])
				.optional()
				.describe(
					'The consistency level of the search operation. The value should be the same as the consistency level of the target collection.',
				),
			functionScore: z
				.looseObject({
					functions: z
						.array(
							z.looseObject({
								description: z
									.string()
									.optional()
									.describe('The description of the function to apply.'),
								inputFieldNames: z
									.array(z.string())
									.describe(
										'A list of scalar fields to use as input for the function.',
									),
								name: z.string().describe('The name of the function to apply.'),
								outputFieldNames: z
									.array(z.string())
									.describe(
										'A list of vector fields to use as output for the function.',
									),
								params: z
									.record(z.string(), z.json())
									.optional()
									.describe(
										'Extra parameters for the function in key-value pairs.',
									),
								type: z
									.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
									.describe('The type of the function to apply.'),
							}),
						)
						.optional()
						.describe(
							'The function definitions that `functionScore` applies when scoring the hybrid search results.',
						),
					params: z
						.record(z.string(), z.json())
						.optional()
						.describe('Extra parameters for the function in key-value pairs.'),
				})
				.optional()
				.describe('Function settings for the current search request.'),
			offset: z
				.number()
				.int()
				.optional()
				.describe('Number of records to skip in the search results.'),
			groupingField: z
				.string()
				.optional()
				.describe('Name of the field to group search results by.'),
			functionChains: z
				.array(
					z.looseObject({
						name: z
							.string()
							.optional()
							.describe('The name of the function to apply in the chain.'),
						ops: z
							.array(
								z.looseObject({
									expr: z
										.looseObject({
											args: z
												.array(
													z.looseObject({
														column: z
															.json()
															.optional()
															.describe(
																'The name of the column used as this argument. Exactly one of `column` and `literal` must be specified.',
															),
														literal: z
															.json()
															.optional()
															.describe(
																'A literal value used as this argument. Exactly one of `column` and `literal` must be specified.',
															),
													}),
												)
												.optional()
												.describe(
													'The ordered arguments passed to the expression.',
												),
											name: z
												.string()
												.optional()
												.describe(
													'The name of the function to apply in this expression.',
												),
											params: z
												.record(z.string(), z.json())
												.optional()
												.describe(
													'Extra parameters for the search, supplied as key-value pairs.',
												),
										})
										.optional()
										.describe(
											'An optional expression evaluated by this operation.',
										),
									inputs: z
										.array(z.string())
										.optional()
										.describe('The input column names for the operation.'),
									op: z
										.string()
										.optional()
										.describe(
											'The name of the operation to perform in this function chain step.',
										),
									outputs: z
										.array(z.string())
										.optional()
										.describe(
											'The output column names produced by the operation.',
										),
									params: z
										.record(z.string(), z.json())
										.optional()
										.describe(
											'Extra search parameters for this operation, provided as key-value pairs.',
										),
								}),
							)
							.optional()
							.describe(
								'The ordered operations executed by the function chain.',
							),
						stage: z
							.string()
							.optional()
							.describe(
								'The execution stage of the function chain. Supported value: `FunctionChainStageL2Rerank`.',
							),
					}),
				)
				.optional()
				.describe('The function chains applied during search reranking.'),
		}),
	}),
	// Open JSON in exprParams: the API leaves the shape to the customer or does not document it.
	'vectors.query': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the collection to which this operation applies.',
				),
			filter: z
				.string()
				.optional()
				.describe('The filter used to find matches for the search.'),
			outputFields: z
				.array(z.string())
				.optional()
				.describe('An array of fields to return along with the query results.'),
			partitionNames: z
				.array(z.string())
				.optional()
				.describe(
					'The name of the partitions to which this operation applies. Setting this parameter restricts the operation to the specified partitions. If not set, the operation applies to all partitions in the collection.',
				),
			limit: z
				.number()
				.int()
				.optional()
				.describe(
					'The total number of entities to return. You can use this parameter in combination with **offset** in **param** to enable pagination. The sum of this value and **offset** in **param** should be less than 16,384.',
				),
			offset: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of records to skip in the search result. You can use this parameter in combination with limit to enable pagination. The sum of this value and limit should be less than 16,384.',
				),
			exprParams: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Expression template parameter values for parameterized filter expressions.',
				),
			consistencyLevel: z
				.enum(['Strong', 'Session', 'Bounded', 'Eventually'])
				.optional()
				.describe(
					'Consistency level. Possible values are **Strong**, **Session**, **Bounded**, and **Eventually**.',
				),
			orderByFields: z
				.array(z.string())
				.optional()
				.describe(
					'The scalar fields used to sort query results. Each item can be a field name, `fieldName:asc`, or `fieldName:desc`. The default sort direction is ascending.',
				),
			groupByFields: z
				.array(z.string())
				.optional()
				.describe(
					'The names of the fields used to group the query results. Each entry identifies one grouping field.',
				),
		}),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'vectors.get': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the collection to which this operation applies.',
				),
			id: z
				.union([
					z.record(z.string(), z.union([identifier, z.array(identifier)])),
					z.json(),
				])
				.describe('A specific entity ID or a list of entity IDs.'),
			outputFields: z
				.array(z.string())
				.optional()
				.describe('An array of fields to return along with the query results.'),
			partitionNames: z
				.array(z.string())
				.optional()
				.describe(
					'The name of the partitions to which this operation applies.',
				),
			consistencyLevel: z
				.enum(['Strong', 'Eventually', '', 'Bounded'])
				.optional()
				.describe(
					'The consistency level for this operation. The default value is `Bounded`.',
				),
			partitionName: z
				.string()
				.optional()
				.describe('Name of the partition to get entities from.'),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'vectors.insert': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the target database.'),
			collectionName: z
				.string()
				.describe('The name of an existing collection.'),
			data: z
				.array(z.record(z.string(), z.json()))
				.optional()
				.describe(
					'An entity object or an array of entity objects. Note that the keys in an entity object should match the collection schema',
				),
			partitionName: z
				.string()
				.optional()
				.describe(
					'The name of a partition in the current collection. If specified, the data is to be inserted into the specified partition.',
				),
			partialUpdate: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable partial updates. When enabled, only the specified fields are updated.',
				),
			fieldOps: z
				.array(
					z.looseObject({
						fieldName: z
							.string()
							.optional()
							.describe(
								'The name of the field to which the operation applies.',
							),
						op: z
							.string()
							.optional()
							.describe(
								'The update operation to apply: `REPLACE` replaces the field value, `ARRAY_APPEND` appends array elements, and `ARRAY_REMOVE` removes matching array elements.',
							),
						path: z
							.string()
							.optional()
							.describe(
								'The path prefix within the volume that the field operation targets. This is required when `type` is `EXTERNAL`.',
							),
					}),
				)
				.optional()
				.describe(
					'Field-level operations to apply to the entities being written. Each entry selects a field and specifies how its value is updated.',
				),
			writeCondition: z
				.looseObject({
					field: z
						.string()
						.optional()
						.describe(
							'The name of the ordinary integer field whose stored value the incoming value is compared against.',
						),
					onMissing: z
						.string()
						.optional()
						.describe(
							'Policy when no stored value exists for the comparison: `insert` (default, write the row anyway), `skip` (drop the row), or `error` (reject the request). Case-insensitive.',
						),
					op: z
						.string()
						.optional()
						.describe(
							'The comparison applied against the stored value: `gt` (greater than) or `gte` (greater than or equal). Case-insensitive.',
						),
				})
				.optional()
				.describe(
					'Conditional-write condition. The insert endpoint currently accepts this field but does not evaluate it; conditional writes are enforced on the upsert endpoint.',
				),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'vectors.upsert': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe('The name of the collection in which to upsert data.'),
			partitionName: z
				.string()
				.optional()
				.describe(
					'The name of a partition in the current collection. If specified, the data is to be inserted into the specified partition.',
				),
			data: z
				.array(z.record(z.string(), z.json()))
				.optional()
				.describe(
					'An entity object or an array of entity objects. Note that the keys in an entity object should match the collection schema',
				),
			partialUpdate: z
				.boolean()
				.optional()
				.describe(
					'Whether to enable partial updates. When enabled, only the specified fields are updated. Use fieldOps to select replacement or array-specific update behavior for individual fields.',
				),
			fieldOps: z
				.array(
					z.looseObject({
						fieldName: z
							.string()
							.optional()
							.describe('The name of the field to update.'),
						op: z
							.enum(['REPLACE', 'ARRAY_APPEND', 'ARRAY_REMOVE'])
							.optional()
							.describe(
								'The update operation. REPLACE replaces the field value, ARRAY_APPEND appends array elements, and ARRAY_REMOVE removes matching array elements.',
							),
						path: z
							.string()
							.optional()
							.describe(
								'The JSON path to the field or subfield the operation applies to, used for path-based partial updates on nested struct fields.',
							),
					}),
				)
				.optional()
				.describe(
					'Field-level operations to apply during a partial update. Each entry selects a field and specifies how its value is updated.',
				),
			writeCondition: z
				.looseObject({
					field: z
						.string()
						.optional()
						.describe(
							'The name of the ordinary integer field whose stored value the incoming value is compared against.',
						),
					onMissing: z
						.string()
						.optional()
						.describe(
							'Policy when no stored value exists for the comparison: `insert` (default, write the row anyway), `skip` (drop the row), or `error` (reject the request). Case-insensitive.',
						),
					op: z
						.string()
						.optional()
						.describe(
							'The comparison applied against the stored value: `gt` (greater than) or `gte` (greater than or equal). Case-insensitive.',
						),
				})
				.optional()
				.describe(
					'Enables compare-and-set writes: a row is written only when the incoming value of `field` compares favorably (`op`) against its stored value; rows that fail the comparison are skipped. `field` must be an ordinary integer field. Setting this condition forces partial-update behavior.',
				),
		}),
	}),
	// Open JSON in exprParams: the API leaves the shape to the customer or does not document it.
	'vectors.remove': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the collection from which entities are to be deleted.',
				),
			filter: z
				.string()
				.trim()
				.min(1)
				.describe('Which rows to delete, such as id in [1,2] or price > 50.'),
			partitionName: z
				.string()
				.optional()
				.describe(
					'The name of a partition in the current collection. If specified, the data is to be deleted from the specified partition.',
				),
			exprParams: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Expression template parameter values for parameterized filter expressions.',
				),
		}),
	}),
	'collections.list': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
					),
			})
			.default({}),
	}),
	'collections.get': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.exists': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.getStats': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.getLoadState': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			partitionNames: z
				.array(z.string())
				.optional()
				.describe(
					'A list of partition names. If any partition names are specified, releasing any of these partitions results in the return of a NotLoad state.',
				),
		}),
	}),
	// Open JSON in properties, max_length, dim, max_capacity, typeParams, fieldName and others: the API leaves the shape to the customer or does not document it.
	'collections.create': z.strictObject({
		body: z
			.union([
				z.looseObject({
					dbName: z.string().optional().describe('The name of the database.'),
					collectionName: z
						.string()
						.describe('The name of the collection to create.'),
					dimension: z
						.number()
						.int()
						.optional()
						.describe(
							'The number of dimensions a vector value should have. This is required if **vectorFieldType** is set to **FloatVector** or **BinaryVector**.',
						),
					metricType: z
						.enum(['L2', 'IP', 'COSINE', 'JACCARD', 'HAMMING'])
						.optional()
						.describe('The metric type applied to this operation.'),
					idType: z
						.enum(['VarChar', 'Int64'])
						.optional()
						.describe(
							'The data type of the primary field. This parameter is designed for the quick-setup of a collection and will be ignored if __schema__ is defined.',
						),
					autoID: z
						.boolean()
						.optional()
						.describe(
							'Whether the primary field automatically increments. This parameter is designed for the quick-setup of a collection and will be ignored if __schema__ is defined.',
						),
					primaryFieldName: z
						.string()
						.optional()
						.describe(
							'The name of the primary field. This parameter is designed for the quick-setup of a collection and will be ignored if __schema__ is defined.',
						),
					vectorFieldName: z
						.string()
						.optional()
						.describe(
							'The name of the vector field. This parameter is designed for the quick-setup of a collection and will be ignored if __schema__ is defined.',
						),
					description: z
						.string()
						.optional()
						.describe('The description of the current collection.'),
					params: z
						.looseObject({
							max_length: z
								.number()
								.int()
								.optional()
								.describe(
									'The maximum number of bytes allowed in the primary field. This parameter is available only when the primary field is a string field.',
								),
							enableDynamicField: z
								.boolean()
								.optional()
								.describe('Whether to enable the dynamic field feature.'),
							shardsNum: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of shards to create along with the current collection.',
								),
							consistencyLevel: z
								.enum(['Strong', 'Eventually', '', 'Bounded'])
								.optional()
								.describe('The consistency level of the collection.'),
							ttlSeconds: z
								.number()
								.int()
								.optional()
								.describe(
									'The time-to-live (TTL) period of the collection. If set, the collection is to be dropped once the period ends.',
								),
							'mmap.enabled': z
								.boolean()
								.optional()
								.describe(
									'Specifies whether to enable memory mapping for the collection.',
								),
							ttlField: z
								.string()
								.optional()
								.describe(
									'The name of the field to use for TTL-based expiration.',
								),
							'warmup.scalarField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar field data into memory on load.',
								),
							'warmup.scalarIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar index data into memory on load.',
								),
							'warmup.vectorField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector field data into memory on load.',
								),
							'warmup.vectorIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector index data into memory on load.',
								),
						})
						.optional()
						.describe('Extra parameters for the collection.'),
					consistencyLevel: z
						.enum(['Strong', 'Eventually', '', 'Bounded'])
						.optional()
						.describe(
							'The consistency level applied to the collection described by this setup. It determines the consistency guarantee used when the collection is queried.',
						),
					properties: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Additional properties of the Collection. Use it to specify extra settings for the Collection.',
						),
					vectorFieldType: z
						.string()
						.optional()
						.describe(
							'The vector data type used for the vector field of the Collection created by quick setup.',
						),
				}),
				z.looseObject({
					dbName: z.string().optional().describe('The name of the database.'),
					collectionName: z
						.string()
						.describe('The name of the collection to create.'),
					schema: z
						.union([
							z.looseObject({
								autoID: z
									.boolean()
									.optional()
									.describe(
										'Whether allows the primary field to automatically increment. Setting this to True makes the primary field automatically increment. In this case, the primary field should not be included in the data to insert to avoid errors. Set this parameter in the field with is_primary set to True.',
									),
								enableDynamicField: z
									.boolean()
									.optional()
									.describe(
										'Whether allows to use the reserved __$meta__ field to hold non-schema-defined fields in key-value pairs.',
									),
								fields: z
									.array(
										z.looseObject({
											fieldName: z
												.string()
												.describe(
													'The name of the field to create in the target collection',
												),
											dataType: z
												.enum([
													'Bool',
													'Int8',
													'Int16',
													'Int32',
													'Int64',
													'Float',
													'Double',
													'VarChar',
													'Array',
													'Json',
													'Geometry',
													'BinaryVector',
													'FloatVector',
													'Float16Vector',
													'BFloat16Vector',
													'SparseFloatVector',
													'Int8Vector',
												])
												.describe('The data type of the field values.'),
											elementDataType: z
												.enum([
													'Bool',
													'Int8',
													'Int16',
													'Int32',
													'Int64',
													'Float',
													'Double',
													'VarChar',
												])
												.optional()
												.describe(
													'The data type of the elements in an array field. This is required if the current field is of the array type.',
												),
											externalField: z
												.string()
												.optional()
												.describe(
													'The name of the corresponding column in the external source. Required when creating an external collection.',
												),
											isPrimary: z
												.boolean()
												.optional()
												.describe(
													'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
												),
											isPartitionKey: z
												.boolean()
												.optional()
												.describe(
													'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
												),
											isClusteringKey: z
												.boolean()
												.optional()
												.describe(
													'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
												),
											elementTypeParams: z
												.looseObject({
													max_length: z
														.json()
														.optional()
														.describe(
															'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
														),
													dim: z
														.json()
														.optional()
														.describe(
															'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
														),
													max_capacity: z
														.json()
														.optional()
														.describe(
															'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
														),
												})
												.optional()
												.describe('Extra field parameters.'),
											description: z
												.string()
												.optional()
												.describe('A brief description of the field.'),
											typeParams: z
												.json()
												.optional()
												.describe(
													'Type parameters of the field, such as mmap settings.',
												),
											fields: z
												.array(
													z.looseObject({
														fieldName: z
															.json()
															.describe(
																'The name of the field to create in the target collection',
															),
														dataType: z
															.json()
															.describe('The data type of the field values.'),
														elementDataType: z
															.json()
															.optional()
															.describe(
																'The data type of the elements in an array field. This is required if the current field is of the array type.',
															),
														externalField: z
															.json()
															.optional()
															.describe(
																'The name of the corresponding column in the external source. Required when creating an external collection.',
															),
														isPrimary: z
															.json()
															.optional()
															.describe(
																'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
															),
														isPartitionKey: z
															.json()
															.optional()
															.describe(
																'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
															),
														isClusteringKey: z
															.json()
															.optional()
															.describe(
																'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
															),
														elementTypeParams: z
															.json()
															.optional()
															.describe('Extra field parameters.'),
														description: z
															.json()
															.optional()
															.describe('A brief description of the field.'),
														typeParams: z
															.json()
															.optional()
															.describe(
																'Type parameters of the field, such as mmap settings.',
															),
														fields: z
															.json()
															.optional()
															.describe(
																'Sub-fields of a struct array field declared inline.',
															),
														nullable: z
															.json()
															.optional()
															.describe(
																'Whether the field can be null. If set to `true`, the field can contain null values.',
															),
														defaultValue: z
															.json()
															.optional()
															.describe(
																'The default value of the field. This is required if the current field is of the `VarChar` type.',
															),
														elementNullable: z
															.json()
															.optional()
															.describe(
																'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
															),
														typeSchema: z
															.json()
															.optional()
															.describe(
																'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
															),
													}),
												)
												.optional()
												.describe(
													'Sub-fields of a struct array field declared inline.',
												),
											nullable: z
												.boolean()
												.optional()
												.describe(
													'Whether the field can be null. If set to `true`, the field can contain null values.',
												),
											defaultValue: z
												.string()
												.optional()
												.describe(
													'The default value of the field. This is required if the current field is of the `VarChar` type.',
												),
											elementNullable: z
												.boolean()
												.optional()
												.describe(
													'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
												),
											typeSchema: z
												.looseObject({
													leafType: z
														.string()
														.optional()
														.describe(
															'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
														),
													arrayElement: z
														.looseObject({
															leafType: z
																.json()
																.optional()
																.describe(
																	'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
																),
															arrayElement: z
																.json()
																.optional()
																.describe(
																	'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
																),
															typeParams: z
																.json()
																.optional()
																.describe(
																	'Node type parameters. Every array node must set max_capacity in typeParams.',
																),
															nullable: z
																.json()
																.optional()
																.describe(
																	'Whether this array node can be null.',
																),
														})
														.optional()
														.describe(
															'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
														),
													typeParams: z
														.json()
														.optional()
														.describe(
															'Node type parameters. Every array node must set max_capacity in typeParams.',
														),
													nullable: z
														.boolean()
														.optional()
														.describe('Whether this array node can be null.'),
												})
												.optional()
												.describe(
													'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
												),
										}),
									)
									.optional()
									.describe('A list of field objects.'),
								functions: z
									.array(
										z.looseObject({
											name: z
												.string()
												.describe('The name of the function to create.'),
											description: z
												.string()
												.optional()
												.describe('The description of the function to create.'),
											type: z
												.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
												.describe('The type of the function to create.'),
											inputFieldNames: z
												.array(z.string())
												.describe(
													'The names of the input fields for the function to create.',
												),
											outputFieldNames: z
												.array(z.string())
												.describe(
													'The names of the output fields for the function to create.',
												),
											params: z
												.record(z.string(), z.json())
												.optional()
												.describe(
													'Configuration parameters specific to the current function. Once the function type is set to `BM25`, no parameter is required. For applicable parameters to functions of `TEXTEMBEDDING` or `RERANK`, refer to <a href="https://milvus.io/docs/embedding-function-overview.md">Embedding Functions</a> and <a href="https://milvus.io/docs/embedding-function-overview.md">Reranking Functions</a>',
												),
										}),
									)
									.optional()
									.describe('A list of functions.'),
								structFields: z
									.array(
										z.looseObject({
											fieldName: z
												.string()
												.describe('The name of the struct array field.'),
											description: z
												.string()
												.optional()
												.describe('A description of the struct array field.'),
											externalField: z
												.string()
												.optional()
												.describe(
													'The name of the corresponding column in the external source for this struct array field. Applies when creating an external collection.',
												),
											fields: z
												.array(
													z.looseObject({
														fieldName: z
															.json()
															.describe(
																'The name of the field to create in the target collection',
															),
														dataType: z
															.json()
															.describe('The data type of the field values.'),
														elementDataType: z
															.json()
															.optional()
															.describe(
																'The data type of the elements in an array field. This is required if the current field is of the array type.',
															),
														externalField: z
															.json()
															.optional()
															.describe(
																'The name of the corresponding column in the external source. Required when creating an external collection.',
															),
														isPrimary: z
															.json()
															.optional()
															.describe(
																'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
															),
														isPartitionKey: z
															.json()
															.optional()
															.describe(
																'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
															),
														isClusteringKey: z
															.json()
															.optional()
															.describe(
																'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
															),
														elementTypeParams: z
															.json()
															.optional()
															.describe('Extra field parameters.'),
														description: z
															.json()
															.optional()
															.describe('A brief description of the field.'),
														typeParams: z
															.json()
															.optional()
															.describe(
																'Type parameters of the field, such as mmap settings.',
															),
														fields: z
															.json()
															.optional()
															.describe(
																'Sub-fields of a struct array field declared inline.',
															),
														nullable: z
															.json()
															.optional()
															.describe(
																'Whether the field can be null. If set to `true`, the field can contain null values.',
															),
														defaultValue: z
															.json()
															.optional()
															.describe(
																'The default value of the field. This is required if the current field is of the `VarChar` type.',
															),
														elementNullable: z
															.json()
															.optional()
															.describe(
																'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
															),
														typeSchema: z
															.json()
															.optional()
															.describe(
																'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
															),
													}),
												)
												.describe(
													'The sub-fields in the struct array. Each dataType refers to the scalar or vector type of a struct field.',
												),
											typeParams: z
												.looseObject({
													max_capacity: z
														.json()
														.describe(
															'The maximum number of struct elements allowed per entity.',
														),
												})
												.optional()
												.describe(
													'Parameters of the struct array field. max_capacity is required and specifies the maximum number of struct elements allowed per entity.',
												),
											nullable: z
												.boolean()
												.optional()
												.describe(
													'Whether the struct field can be null. Must be true when the field is added via /v2/vectordb/collections/struct_fields/add.',
												),
										}),
									)
									.optional()
									.describe('A list of struct array fields.'),
								externalSource: z
									.string()
									.optional()
									.describe(
										'Top-level external source configuration for the collection. A top-level value here is accepted only for explicit rejection; to create an external collection, provide the JSON-encoded external source configuration through `schema.externalSource` or `schema.externalSpec` instead.',
									),
								externalSpec: z
									.string()
									.optional()
									.describe(
										'A JSON-encoded string describing the external specification when creating an external collection, including connection parameters and details such as the source data format and field mapping. Its content varies depending on the connector type and the source data format.',
									),
							}),
							z.json(),
						])
						.optional()
						.describe(
							'The schema is responsible for organizing data in the target collection. A valid schema should have multiple fields, which must include a primary key, a vector field, and several scalar fields. Setting this parameter means that `dimension`, `idType`, `autoID`, `primaryFieldName`, and `vectorFieldName` will be ignored.',
						),
					indexParams: z
						.array(
							z.looseObject({
								metricType: z
									.enum(['L2', 'IP', 'COSINE', 'JACCARD', 'HAMMING'])
									.optional()
									.describe(
										'The similarity metric type used to build the index. For more information, refer to Similarity Metrics Explained](/docs/search-metrics-explained).',
									),
								fieldName: z
									.string()
									.describe(
										'The name of the target field on which an index is to be created.',
									),
								indexName: z
									.string()
									.optional()
									.describe(
										'The name of the index to create. The value defaults to the target field name.',
									),
								indexType: z
									.string()
									.optional()
									.describe('The type of the index to create'),
								params: z
									.looseObject({
										index_type: z
											.string()
											.describe('The type of the index to create'),
										M: z
											.number()
											.int()
											.optional()
											.describe(
												'The maximum degree of the node. This applies only when **index_type** is set to __HNSW__.',
											),
										efConstruction: z
											.number()
											.int()
											.optional()
											.describe(
												'The search scope. This applies only when **index_type** is set to __HNSW__.',
											),
										nlist: z
											.number()
											.int()
											.optional()
											.describe(
												'The number of cluster units. This applies only when **index_type** is set to __IVF-related__ index types.',
											),
									})
									.optional()
									.describe(
										'The index type and related settings. For Zilliz Cloud clusters, you should always set `index_type` to `AUTOINDEX`.',
									),
							}),
						)
						.optional()
						.describe(
							'The parameters that apply to the index-building process.',
						),
					params: z
						.looseObject({
							shardsNum: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of shards to create along with the current collection.',
								),
							consistencyLevel: z
								.enum(['Strong', 'Eventually', '', 'Bounded'])
								.optional()
								.describe('The consistency level of the collection.'),
							partitionsNum: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of partitions to create along with the current collection. This parameter is mandatory if one field of the collection has been designated as the partition key.',
								),
							ttlSeconds: z
								.number()
								.int()
								.optional()
								.describe(
									'The time-to-live (TTL) period of the collection. If set, the collection is to be dropped once the period ends.',
								),
							partitionKeyIsolation: z
								.boolean()
								.optional()
								.describe(
									'Specifies whether to enable partition key isolation for the collection.',
								),
							'mmap.enabled': z
								.boolean()
								.optional()
								.describe(
									'Specifies whether to enable memory mapping for the collection.',
								),
							ttlField: z
								.string()
								.optional()
								.describe(
									'The name of the field to use for TTL-based expiration.',
								),
							'warmup.scalarField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar field data into memory on load.',
								),
							'warmup.scalarIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar index data into memory on load.',
								),
							'warmup.vectorField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector field data into memory on load.',
								),
							'warmup.vectorIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector index data into memory on load.',
								),
						})
						.optional()
						.describe('Extra parameters for the collection.'),
					description: z
						.string()
						.optional()
						.describe('The description of the current collection.'),
					consistencyLevel: z
						.enum(['Strong', 'Eventually', '', 'Bounded'])
						.optional()
						.describe(
							'The consistency level applied to the collection described by this setup. It determines the consistency guarantee used when the collection is queried.',
						),
					properties: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Additional Collection properties, given as key-value pairs.',
						),
					externalSource: z
						.string()
						.optional()
						.describe(
							'Top-level external source configuration for the collection. A top-level value here is accepted only for explicit rejection; to create an external collection, provide the JSON-encoded external source configuration through `schema.externalSource` or `schema.externalSpec` instead.',
						),
					externalSpec: z
						.string()
						.optional()
						.describe(
							'A JSON-encoded string describing the external specification when creating an external collection, including connection parameters and details such as the source data format and field mapping. Its content varies depending on the connector type and the source data format.',
						),
				}),
				z.looseObject({
					dbName: z.string().optional().describe('The name of the database.'),
					collectionName: z
						.string()
						.describe('The name of the collection to create.'),
					schema: z
						.looseObject({
							autoID: z
								.boolean()
								.optional()
								.describe(
									'Whether allows the primary field to automatically increment. Setting this to True makes the primary field automatically increment. In this case, the primary field should not be included in the data to insert to avoid errors. Set this parameter in the field with is_primary set to True.',
								),
							enableDynamicField: z
								.boolean()
								.optional()
								.describe(
									'Whether allows to use the reserved __$meta__ field to hold non-schema-defined fields in key-value pairs.',
								),
							fields: z
								.array(
									z.looseObject({
										fieldName: z
											.string()
											.describe(
												'The name of the field to create in the target collection',
											),
										dataType: z
											.enum([
												'Bool',
												'Int8',
												'Int16',
												'Int32',
												'Int64',
												'Float',
												'Double',
												'VarChar',
												'Array',
												'Json',
												'Geometry',
												'BinaryVector',
												'FloatVector',
												'Float16Vector',
												'BFloat16Vector',
												'SparseFloatVector',
												'Int8Vector',
											])
											.describe('The data type of the field values.'),
										elementDataType: z
											.enum([
												'Bool',
												'Int8',
												'Int16',
												'Int32',
												'Int64',
												'Float',
												'Double',
												'VarChar',
											])
											.optional()
											.describe(
												'The data type of the elements in an array field. This is required if the current field is of the array type.',
											),
										externalField: z
											.string()
											.optional()
											.describe(
												'The name of the corresponding column in the external source. Required when creating an external collection.',
											),
										isPrimary: z
											.boolean()
											.optional()
											.describe(
												'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
											),
										isPartitionKey: z
											.boolean()
											.optional()
											.describe(
												'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
											),
										isClusteringKey: z
											.boolean()
											.optional()
											.describe(
												'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
											),
										elementTypeParams: z
											.looseObject({
												max_length: z
													.json()
													.optional()
													.describe(
														'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
													),
												dim: z
													.json()
													.optional()
													.describe(
														'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
													),
												max_capacity: z
													.json()
													.optional()
													.describe(
														'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
													),
											})
											.optional()
											.describe('Extra field parameters.'),
										description: z
											.string()
											.optional()
											.describe('A brief description of the field.'),
										typeParams: z
											.json()
											.optional()
											.describe(
												'Type parameters of the field, such as mmap settings.',
											),
										fields: z
											.array(
												z.looseObject({
													fieldName: z
														.json()
														.describe(
															'The name of the field to create in the target collection',
														),
													dataType: z
														.json()
														.describe('The data type of the field values.'),
													elementDataType: z
														.json()
														.optional()
														.describe(
															'The data type of the elements in an array field. This is required if the current field is of the array type.',
														),
													externalField: z
														.json()
														.optional()
														.describe(
															'The name of the corresponding column in the external source. Required when creating an external collection.',
														),
													isPrimary: z
														.json()
														.optional()
														.describe(
															'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
														),
													isPartitionKey: z
														.json()
														.optional()
														.describe(
															'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
														),
													isClusteringKey: z
														.json()
														.optional()
														.describe(
															'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
														),
													elementTypeParams: z
														.json()
														.optional()
														.describe('Extra field parameters.'),
													description: z
														.json()
														.optional()
														.describe('A brief description of the field.'),
													typeParams: z
														.json()
														.optional()
														.describe(
															'Type parameters of the field, such as mmap settings.',
														),
													fields: z
														.json()
														.optional()
														.describe(
															'Sub-fields of a struct array field declared inline.',
														),
													nullable: z
														.json()
														.optional()
														.describe(
															'Whether the field can be null. If set to `true`, the field can contain null values.',
														),
													defaultValue: z
														.json()
														.optional()
														.describe(
															'The default value of the field. This is required if the current field is of the `VarChar` type.',
														),
													elementNullable: z
														.json()
														.optional()
														.describe(
															'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
														),
													typeSchema: z
														.json()
														.optional()
														.describe(
															'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
														),
												}),
											)
											.optional()
											.describe(
												'Sub-fields of a struct array field declared inline.',
											),
										nullable: z
											.boolean()
											.optional()
											.describe(
												'Whether the field can be null. If set to `true`, the field can contain null values.',
											),
										defaultValue: z
											.string()
											.optional()
											.describe(
												'The default value of the field. This is required if the current field is of the `VarChar` type.',
											),
										elementNullable: z
											.boolean()
											.optional()
											.describe(
												'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
											),
										typeSchema: z
											.looseObject({
												leafType: z
													.string()
													.optional()
													.describe(
														'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
													),
												arrayElement: z
													.looseObject({
														leafType: z
															.json()
															.optional()
															.describe(
																'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
															),
														arrayElement: z
															.json()
															.optional()
															.describe(
																'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
															),
														typeParams: z
															.json()
															.optional()
															.describe(
																'Node type parameters. Every array node must set max_capacity in typeParams.',
															),
														nullable: z
															.json()
															.optional()
															.describe('Whether this array node can be null.'),
													})
													.optional()
													.describe(
														'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
													),
												typeParams: z
													.json()
													.optional()
													.describe(
														'Node type parameters. Every array node must set max_capacity in typeParams.',
													),
												nullable: z
													.boolean()
													.optional()
													.describe('Whether this array node can be null.'),
											})
											.optional()
											.describe(
												'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
											),
									}),
								)
								.optional()
								.describe('A list of field objects.'),
							functions: z
								.array(
									z.looseObject({
										name: z
											.string()
											.describe('The name of the function to create.'),
										description: z
											.string()
											.optional()
											.describe('The description of the function to create.'),
										type: z
											.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
											.describe('The type of the function to create.'),
										inputFieldNames: z
											.array(z.string())
											.describe(
												'The names of the input fields for the function to create.',
											),
										outputFieldNames: z
											.array(z.string())
											.describe(
												'The names of the output fields for the function to create.',
											),
										params: z
											.record(z.string(), z.json())
											.optional()
											.describe(
												'Configuration parameters specific to the current function. Once the function type is set to `BM25`, no parameter is required. For applicable parameters to functions of `TEXTEMBEDDING` or `RERANK`, refer to <a href="https://milvus.io/docs/embedding-function-overview.md">Embedding Functions</a> and <a href="https://milvus.io/docs/embedding-function-overview.md">Reranking Functions</a>',
											),
									}),
								)
								.optional()
								.describe('A list of functions.'),
							externalSource: z
								.string()
								.optional()
								.describe(
									'The external data source identifier. On Zilliz Cloud, `externalSource` accepts two schemes: `volume://<volume_name>/<path>` and `milvus://<instance_id>/<db_name>/<collection_name>`. The `milvus://` scheme points to a collection on another cluster compatible with Milvus v3.0.x in the same project and region.',
								),
							externalSpec: z
								.string()
								.optional()
								.describe(
									'A JSON-encoded string describing the connection parameters for the external source. The `format` key accepts `parquet`, `vortex`, `lance-table`, `iceberg-table`, and `milvus-table`. Optional when creating an external collection; for a `milvus://` source, omitting it defaults `format` to `milvus-table`.',
								),
							structFields: z
								.array(
									z.looseObject({
										fieldName: z
											.string()
											.describe('The name of the struct array field.'),
										description: z
											.string()
											.optional()
											.describe('A description of the struct array field.'),
										externalField: z
											.string()
											.optional()
											.describe(
												'The name of the corresponding column in the external source for this struct array field. Applies when creating an external collection.',
											),
										fields: z
											.array(
												z.looseObject({
													fieldName: z
														.json()
														.describe(
															'The name of the field to create in the target collection',
														),
													dataType: z
														.json()
														.describe('The data type of the field values.'),
													elementDataType: z
														.json()
														.optional()
														.describe(
															'The data type of the elements in an array field. This is required if the current field is of the array type.',
														),
													externalField: z
														.json()
														.optional()
														.describe(
															'The name of the corresponding column in the external source. Required when creating an external collection.',
														),
													isPrimary: z
														.json()
														.optional()
														.describe(
															'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
														),
													isPartitionKey: z
														.json()
														.optional()
														.describe(
															'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
														),
													isClusteringKey: z
														.json()
														.optional()
														.describe(
															'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
														),
													elementTypeParams: z
														.json()
														.optional()
														.describe('Extra field parameters.'),
													description: z
														.json()
														.optional()
														.describe('A brief description of the field.'),
													typeParams: z
														.json()
														.optional()
														.describe(
															'Type parameters of the field, such as mmap settings.',
														),
													fields: z
														.json()
														.optional()
														.describe(
															'Sub-fields of a struct array field declared inline.',
														),
													nullable: z
														.json()
														.optional()
														.describe(
															'Whether the field can be null. If set to `true`, the field can contain null values.',
														),
													defaultValue: z
														.json()
														.optional()
														.describe(
															'The default value of the field. This is required if the current field is of the `VarChar` type.',
														),
													elementNullable: z
														.json()
														.optional()
														.describe(
															'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
														),
													typeSchema: z
														.json()
														.optional()
														.describe(
															'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
														),
												}),
											)
											.describe(
												'The sub-fields in the struct array. Each dataType refers to the scalar or vector type of a struct field.',
											),
										typeParams: z
											.looseObject({
												max_capacity: z
													.json()
													.describe(
														'The maximum number of struct elements allowed per entity.',
													),
											})
											.optional()
											.describe(
												'Parameters of the struct array field. max_capacity is required and specifies the maximum number of struct elements allowed per entity.',
											),
										nullable: z
											.boolean()
											.optional()
											.describe(
												'Whether the struct field can be null. Must be true when the field is added via /v2/vectordb/collections/struct_fields/add.',
											),
									}),
								)
								.optional()
								.describe('A list of struct array fields.'),
						})
						.optional()
						.describe(
							'The schema for an external collection. Must include fields with externalField mappings, plus externalSource. `externalSpec` is optional; for a `milvus://` source, omitting it defaults `format` to `milvus-table`.',
						),
					indexParams: z
						.array(
							z.looseObject({
								metricType: z
									.enum(['L2', 'IP', 'COSINE', 'JACCARD', 'HAMMING'])
									.optional()
									.describe(
										'The similarity metric type used to build the index. For more information, refer to Similarity Metrics Explained](/docs/search-metrics-explained).',
									),
								fieldName: z
									.string()
									.describe(
										'The name of the target field on which an index is to be created.',
									),
								indexName: z
									.string()
									.optional()
									.describe(
										'The name of the index to create. The value defaults to the target field name.',
									),
								indexType: z
									.string()
									.optional()
									.describe('The type of the index to create'),
								params: z
									.looseObject({
										index_type: z
											.string()
											.describe('The type of the index to create'),
										M: z
											.number()
											.int()
											.optional()
											.describe(
												'The maximum degree of the node. This applies only when **index_type** is set to __HNSW__.',
											),
										efConstruction: z
											.number()
											.int()
											.optional()
											.describe(
												'The search scope. This applies only when **index_type** is set to __HNSW__.',
											),
										nlist: z
											.number()
											.int()
											.optional()
											.describe(
												'The number of cluster units. This applies only when **index_type** is set to __IVF-related__ index types.',
											),
									})
									.optional()
									.describe(
										'The index type and related settings. For Zilliz Cloud clusters, you should always set `index_type` to `AUTOINDEX`.',
									),
							}),
						)
						.optional()
						.describe(
							'The parameters that apply to the index-building process.',
						),
					params: z
						.looseObject({
							shardsNum: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of shards to create along with the current collection.',
								),
							consistencyLevel: z
								.enum(['Strong', 'Eventually', '', 'Bounded'])
								.optional()
								.describe('The consistency level of the collection.'),
							partitionsNum: z
								.number()
								.int()
								.optional()
								.describe(
									'The number of partitions to create along with the current collection. This parameter is mandatory if one field of the collection has been designated as the partition key.',
								),
							ttlSeconds: z
								.number()
								.int()
								.optional()
								.describe(
									'The time-to-live (TTL) period of the collection. If set, the collection is to be dropped once the period ends.',
								),
							partitionKeyIsolation: z
								.boolean()
								.optional()
								.describe(
									'Specifies whether to enable partition key isolation for the collection.',
								),
							'mmap.enabled': z
								.boolean()
								.optional()
								.describe(
									'Specifies whether to enable memory mapping for the collection.',
								),
							ttlField: z
								.string()
								.optional()
								.describe(
									'The name of the field to use for TTL-based expiration.',
								),
							'warmup.scalarField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar field data into memory on load.',
								),
							'warmup.scalarIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload scalar index data into memory on load.',
								),
							'warmup.vectorField': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector field data into memory on load.',
								),
							'warmup.vectorIndex': z
								.boolean()
								.optional()
								.describe(
									'Whether to preload vector index data into memory on load.',
								),
						})
						.optional()
						.describe('Extra parameters for the collection.'),
					description: z
						.string()
						.optional()
						.describe('The description of the current collection.'),
					consistencyLevel: z
						.enum(['Strong', 'Eventually', '', 'Bounded'])
						.optional()
						.describe(
							'The consistency level applied to the collection described by this setup. It determines the consistency guarantee used when the collection is queried.',
						),
					properties: z
						.record(z.string(), z.json())
						.optional()
						.describe('Additional properties to apply to the Collection.'),
					externalSource: z
						.string()
						.optional()
						.describe(
							'Top-level external source configuration for the collection. A top-level value here is accepted only for explicit rejection; to create an external collection, provide the JSON-encoded external source configuration through `schema.externalSource` or `schema.externalSpec` instead.',
						),
					externalSpec: z
						.string()
						.optional()
						.describe(
							'A JSON-encoded string describing the external specification when creating an external collection, including connection parameters and details such as the source data format and field mapping. Its content varies depending on the connector type and the source data format.',
						),
				}),
				z.json(),
			])
			.default({}),
	}),
	'collections.rename': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			newDbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs after this operation. The value defaults to **default**. Setting this to a database rather than the one the collection belongs to before this operation moves this collection to the specified database. Setting this to a non-existing database results in an error.',
				),
			newCollectionName: z
				.string()
				.describe(
					'The name of the target collection after this operation. Setting this to the original one results in an error.',
				),
		}),
	}),
	'collections.updateProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			properties: z
				.looseObject({
					'collection.ttl.seconds': z
						.number()
						.int()
						.optional()
						.describe(
							'The time-to-live (TTL) period of the collection in seconds.',
						),
					'collection.autocompaction.enabled': z
						.boolean()
						.optional()
						.describe(
							'Whether to enable automatic compaction for the collection.',
						),
					'collection.description': z
						.string()
						.optional()
						.describe('The description of the collection.'),
					'collection.on.truncating': z
						.boolean()
						.optional()
						.describe(
							'Whether the collection is currently truncating. When true, compaction is forbidden.',
						),
					'collection.function.allowInsertNonBM25FunctionOutputs': z
						.boolean()
						.optional()
						.describe('Whether to allow inserting non-BM25 function outputs.'),
					'collection.insertRate.max.mb': z
						.number()
						.optional()
						.describe('The maximum insert rate limit in MB/s.'),
					'collection.insertRate.min.mb': z
						.number()
						.optional()
						.describe('The minimum insert rate limit in MB/s.'),
					'collection.deleteRate.max.mb': z
						.number()
						.optional()
						.describe('The maximum delete rate limit in MB/s.'),
					'collection.deleteRate.min.mb': z
						.number()
						.optional()
						.describe('The minimum delete rate limit in MB/s.'),
					'collection.bulkLoadRate.max.mb': z
						.number()
						.optional()
						.describe('The maximum bulk load rate limit in MB/s.'),
					'collection.bulkLoadRate.min.mb': z
						.number()
						.optional()
						.describe('The minimum bulk load rate limit in MB/s.'),
					'collection.queryRate.max.qps': z
						.number()
						.optional()
						.describe('The maximum query rate limit in QPS.'),
					'collection.queryRate.min.qps': z
						.number()
						.optional()
						.describe('The minimum query rate limit in QPS.'),
					'collection.searchRate.max.vps': z
						.number()
						.optional()
						.describe('The maximum search rate limit in VPS.'),
					'collection.searchRate.min.vps': z
						.number()
						.optional()
						.describe('The minimum search rate limit in VPS.'),
					'collection.diskProtection.diskQuota.mb': z
						.number()
						.optional()
						.describe('The maximum disk quota for the collection in MB.'),
					'collection.replica.number': z
						.number()
						.int()
						.optional()
						.describe('The number of replicas for the collection.'),
					'collection.resource_groups': z
						.string()
						.optional()
						.describe(
							'A comma-separated list of resource group names associated with the collection.',
						),
					'mmap.enabled': z
						.boolean()
						.optional()
						.describe('Whether to enable memory mapping for the collection.'),
					'partitionkey.isolation': z
						.boolean()
						.optional()
						.describe(
							'Whether to enable partition key isolation for the collection.',
						),
					ttl_field: z
						.string()
						.optional()
						.describe('The name of the field to use for TTL-based expiration.'),
					'warmup.scalarField': z
						.boolean()
						.optional()
						.describe(
							'Whether to preload scalar field data into memory on load.',
						),
					'warmup.scalarIndex': z
						.boolean()
						.optional()
						.describe(
							'Whether to preload scalar index data into memory on load.',
						),
					'warmup.vectorField': z
						.boolean()
						.optional()
						.describe(
							'Whether to preload vector field data into memory on load.',
						),
					'warmup.vectorIndex': z
						.boolean()
						.optional()
						.describe(
							'Whether to preload vector index data into memory on load.',
						),
				})
				.optional()
				.describe('The properties of the collection to alter.'),
		}),
	}),
	'collections.removeProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			propertyKeys: z
				.array(
					z.enum([
						'collection.ttl.seconds',
						'collection.autocompaction.enabled',
						'collection.description',
						'collection.on.truncating',
						'collection.function.allowInsertNonBM25FunctionOutputs',
						'collection.insertRate.max.mb',
						'collection.insertRate.min.mb',
						'collection.deleteRate.max.mb',
						'collection.deleteRate.min.mb',
						'collection.bulkLoadRate.max.mb',
						'collection.bulkLoadRate.min.mb',
						'collection.queryRate.max.qps',
						'collection.queryRate.min.qps',
						'collection.searchRate.max.vps',
						'collection.searchRate.min.vps',
						'collection.diskProtection.diskQuota.mb',
						'collection.replica.number',
						'collection.resource_groups',
						'mmap.enabled',
						'partitionkey.isolation',
						'ttl_field',
						'warmup.scalarField',
						'warmup.scalarIndex',
						'warmup.vectorField',
						'warmup.vectorIndex',
					]),
				)
				.optional()
				.describe('The names of the properties to drop.'),
		}),
	}),
	// Open JSON in typeParams, fields, arrayElement: the API leaves the shape to the customer or does not document it.
	'collections.addField': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			schema: z
				.looseObject({
					fieldName: z
						.string()
						.describe(
							'The name of the field to create in the target collection',
						),
					dataType: z
						.string()
						.describe(
							'The data type of the field values. Such as Bool, Int8, Int16, Int32, Int64, Float, Double, VarChar.',
						),
					elementDataType: z
						.enum([
							'Bool',
							'Int8',
							'Int16',
							'Int32',
							'Int64',
							'Float',
							'Double',
							'VarChar',
						])
						.optional()
						.describe(
							'The data type of the elements in an array field. This is required if the current field is of the array type.',
						),
					externalField: z
						.string()
						.optional()
						.describe(
							'The name of the corresponding column in the external source. Required when creating an external collection.',
						),
					isPrimary: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
						),
					isPartitionKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
						),
					isClusteringKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
						),
					elementTypeParams: z
						.looseObject({
							max_length: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
								),
							dim: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
								),
							max_capacity: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
								),
						})
						.optional()
						.describe('Extra field parameters.'),
					description: z
						.string()
						.optional()
						.describe('A brief description of the field.'),
					typeParams: z
						.json()
						.optional()
						.describe('Type parameters of the field, such as mmap settings.'),
					fields: z
						.array(
							z.looseObject({
								fieldName: z
									.string()
									.describe(
										'The name of the field to create in the target collection',
									),
								dataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
										'Array',
										'Json',
										'Geometry',
										'BinaryVector',
										'FloatVector',
										'Float16Vector',
										'BFloat16Vector',
										'SparseFloatVector',
										'Int8Vector',
									])
									.describe('The data type of the field values.'),
								elementDataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
									])
									.optional()
									.describe(
										'The data type of the elements in an array field. This is required if the current field is of the array type.',
									),
								externalField: z
									.string()
									.optional()
									.describe(
										'The name of the corresponding column in the external source. Required when creating an external collection.',
									),
								isPrimary: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
									),
								isPartitionKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
									),
								isClusteringKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
									),
								elementTypeParams: z
									.looseObject({
										max_length: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
											),
										dim: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
											),
										max_capacity: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
											),
									})
									.optional()
									.describe('Extra field parameters.'),
								description: z
									.string()
									.optional()
									.describe('A brief description of the field.'),
								typeParams: z
									.json()
									.optional()
									.describe(
										'Type parameters of the field, such as mmap settings.',
									),
								fields: z
									.array(z.json())
									.optional()
									.describe(
										'Sub-fields of a struct array field declared inline.',
									),
								nullable: z
									.boolean()
									.optional()
									.describe(
										'Whether the field can be null. If set to `true`, the field can contain null values.',
									),
								defaultValue: z
									.string()
									.optional()
									.describe(
										'The default value of the field. This is required if the current field is of the `VarChar` type.',
									),
								elementNullable: z
									.boolean()
									.optional()
									.describe(
										'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
									),
								typeSchema: z
									.looseObject({
										leafType: z
											.string()
											.optional()
											.describe(
												'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
											),
										arrayElement: z
											.json()
											.optional()
											.describe(
												'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
											),
										typeParams: z
											.json()
											.optional()
											.describe(
												'Node type parameters. Every array node must set max_capacity in typeParams.',
											),
										nullable: z
											.boolean()
											.optional()
											.describe('Whether this array node can be null.'),
									})
									.optional()
									.describe(
										'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
									),
							}),
						)
						.optional()
						.describe('Sub-fields of a struct array field declared inline.'),
					nullable: z
						.boolean()
						.optional()
						.describe(
							'Whether the field can be null. If set to `true`, the field can contain null values.',
						),
					defaultValue: z
						.string()
						.optional()
						.describe(
							'The default value of the field. This is required if the current field is of the `VarChar` type.',
						),
					elementNullable: z
						.boolean()
						.optional()
						.describe(
							'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
						),
					typeSchema: z
						.looseObject({
							leafType: z
								.string()
								.optional()
								.describe(
									'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
								),
							arrayElement: z
								.looseObject({
									leafType: z
										.string()
										.optional()
										.describe(
											'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
										),
									arrayElement: z
										.json()
										.optional()
										.describe(
											'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
										),
									typeParams: z
										.json()
										.optional()
										.describe(
											'Node type parameters. Every array node must set max_capacity in typeParams.',
										),
									nullable: z
										.boolean()
										.optional()
										.describe('Whether this array node can be null.'),
								})
								.optional()
								.describe(
									'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
								),
							typeParams: z
								.json()
								.optional()
								.describe(
									'Node type parameters. Every array node must set max_capacity in typeParams.',
								),
							nullable: z
								.boolean()
								.optional()
								.describe('Whether this array node can be null.'),
						})
						.optional()
						.describe(
							'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
						),
				})
				.describe('A field schema object.'),
		}),
	}),
	// Open JSON in typeParams, fields, arrayElement: the API leaves the shape to the customer or does not document it.
	'collections.addStructField': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			schema: z
				.looseObject({
					fieldName: z.string().describe('The name of the StructArray field.'),
					dataType: z
						.enum(['ArrayOfStruct', 'Array'])
						.describe(
							'The struct field data type: ArrayOfStruct, or Array with elementDataType Struct.',
						),
					elementDataType: z
						.enum(['Struct'])
						.optional()
						.describe('The element type when dataType is Array.'),
					externalField: z
						.string()
						.optional()
						.describe(
							'The name of the corresponding column in the external source. Required when creating an external collection.',
						),
					isPrimary: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
						),
					isPartitionKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
						),
					isClusteringKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
						),
					elementTypeParams: z
						.looseObject({
							max_length: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
								),
							dim: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
								),
							max_capacity: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
								),
						})
						.optional()
						.describe('Extra field parameters.'),
					description: z
						.string()
						.optional()
						.describe('A description of the StructArray field.'),
					typeParams: z
						.looseObject({
							max_capacity: z
								.union([z.number().int().min(1).max(4096), z.string()])
								.optional()
								.describe(
									'The maximum number of struct elements allowed per entity.',
								),
						})
						.optional()
						.describe(
							'Parameters for the struct array field. `max_capacity` is required and specifies the maximum number of struct elements allowed per entity.',
						),
					fields: z
						.array(
							z.looseObject({
								fieldName: z
									.string()
									.describe(
										'The name of the field to create in the target collection',
									),
								dataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
										'Array',
										'Json',
										'Geometry',
										'BinaryVector',
										'FloatVector',
										'Float16Vector',
										'BFloat16Vector',
										'SparseFloatVector',
										'Int8Vector',
									])
									.describe('The data type of the field values.'),
								elementDataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
									])
									.optional()
									.describe(
										'The data type of the elements in an array field. This is required if the current field is of the array type.',
									),
								externalField: z
									.string()
									.optional()
									.describe(
										'The name of the corresponding column in the external source. Required when creating an external collection.',
									),
								isPrimary: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
									),
								isPartitionKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
									),
								isClusteringKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
									),
								elementTypeParams: z
									.looseObject({
										max_length: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
											),
										dim: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
											),
										max_capacity: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
											),
									})
									.optional()
									.describe('Extra field parameters.'),
								description: z
									.string()
									.optional()
									.describe('A brief description of the field.'),
								typeParams: z
									.json()
									.optional()
									.describe(
										'Type parameters of the field, such as mmap settings.',
									),
								fields: z
									.array(z.json())
									.optional()
									.describe(
										'Sub-fields of a struct array field declared inline.',
									),
								nullable: z
									.boolean()
									.optional()
									.describe(
										'Whether the field can be null. If set to `true`, the field can contain null values.',
									),
								defaultValue: z
									.string()
									.optional()
									.describe(
										'The default value of the field. This is required if the current field is of the `VarChar` type.',
									),
								elementNullable: z
									.boolean()
									.optional()
									.describe(
										'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
									),
								typeSchema: z
									.looseObject({
										leafType: z
											.string()
											.optional()
											.describe(
												'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
											),
										arrayElement: z
											.json()
											.optional()
											.describe(
												'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
											),
										typeParams: z
											.json()
											.optional()
											.describe(
												'Node type parameters. Every array node must set max_capacity in typeParams.',
											),
										nullable: z
											.boolean()
											.optional()
											.describe('Whether this array node can be null.'),
									})
									.optional()
									.describe(
										'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
									),
							}),
						)
						.optional()
						.describe('Sub-fields of a struct array field declared inline.'),
					nullable: z
						.boolean()
						.optional()
						.describe(
							'Whether the struct field can be null. Must be true when adding a struct field to an existing collection.',
						),
					defaultValue: z
						.string()
						.optional()
						.describe(
							'The default value of the field. This is required if the current field is of the `VarChar` type.',
						),
					elementNullable: z
						.boolean()
						.optional()
						.describe(
							'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
						),
					typeSchema: z
						.looseObject({
							leafType: z
								.string()
								.optional()
								.describe(
									'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
								),
							arrayElement: z
								.looseObject({
									leafType: z
										.string()
										.optional()
										.describe(
											'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
										),
									arrayElement: z
										.json()
										.optional()
										.describe(
											'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
										),
									typeParams: z
										.json()
										.optional()
										.describe(
											'Node type parameters. Every array node must set max_capacity in typeParams.',
										),
									nullable: z
										.boolean()
										.optional()
										.describe('Whether this array node can be null.'),
								})
								.optional()
								.describe(
									'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
								),
							typeParams: z
								.json()
								.optional()
								.describe(
									'Node type parameters. Every array node must set max_capacity in typeParams.',
								),
							nullable: z
								.boolean()
								.optional()
								.describe('Whether this array node can be null.'),
						})
						.optional()
						.describe(
							'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
						),
				})
				.describe(
					'The StructArray field schema. `fields` is required and must contain at least one scalar or vector sub-field.',
				),
		}),
	}),
	'collections.updateField': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			fieldName: z
				.string()
				.describe('The name of the field whose properties are to be altered.'),
			fieldParams: z
				.looseObject({
					max_length: z
						.union([z.number().int(), z.string()])
						.optional()
						.describe(
							'The maximum length of the field. Setting this to a non-zero value restricts the maximum length of the field to the specified value. This parameter applies only when the field is of type `VarChar`.',
						),
					max_capacity: z
						.union([z.number().int(), z.string()])
						.optional()
						.describe(
							'The maximum capacity of the field. Setting this to a non-zero value restricts the maximum capacity of the field to the specified value. This parameter applies only when the field is of type `Array`.',
						),
					mmap_enabled: z
						.boolean()
						.optional()
						.describe(
							'Whether to enable memory-mapped file for the field. This parameter applies only when the field is of type `Vector`.',
						),
				})
				.optional()
				.describe('The properties of the field to alter.'),
		}),
	}),
	'collections.removeField': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			fieldName: z
				.string()
				.optional()
				.describe('The name of the field to drop.'),
			fieldId: identifier.optional().describe('The ID of the field to drop.'),
		}),
	}),
	// Open JSON in params: the API leaves the shape to the customer or does not document it.
	'collections.addFunction': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			function: z
				.looseObject({
					description: z
						.string()
						.optional()
						.describe('The description of the function to create.'),
					inputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the input fields for the function to create.',
						),
					name: z.string().describe('The name of the function to create.'),
					outputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the output fields for the function to create.',
						),
					params: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Configuration parameters specific to the current function. Once the function type is set to `BM25`, no parameter is required. For applicable parameters to functions of `TEXTEMBEDDING` or `RERANK`, refer to <a href="https://milvus.io/docs/embedding-function-overview.md">Embedding Functions</a> and <a href="https://milvus.io/docs/embedding-function-overview.md">Reranking Functions</a>',
						),
					type: z
						.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
						.describe('The type of the function to create.'),
				})
				.describe('The function definition to add to the Collection.'),
		}),
	}),
	// Open JSON in params, typeParams, fields, arrayElement: the API leaves the shape to the customer or does not document it.
	'collections.addFunctionField': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			function: z
				.looseObject({
					description: z
						.string()
						.optional()
						.describe('The description of the function to create.'),
					inputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the input fields for the function to create.',
						),
					name: z.string().describe('The name of the function to create.'),
					outputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the output fields for the function to create.',
						),
					params: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Configuration parameters specific to the current function. Once the function type is set to `BM25`, no parameter is required. For applicable parameters to functions of `TEXTEMBEDDING` or `RERANK`, refer to <a href="https://milvus.io/docs/embedding-function-overview.md">Embedding Functions</a> and <a href="https://milvus.io/docs/embedding-function-overview.md">Reranking Functions</a>',
						),
					type: z
						.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
						.describe('The type of the function to create.'),
				})
				.describe('The function definition to add to the collection.'),
			outputField: z
				.looseObject({
					fieldName: z
						.string()
						.describe(
							'The name of the field to create in the target collection',
						),
					dataType: z
						.enum([
							'Bool',
							'Int8',
							'Int16',
							'Int32',
							'Int64',
							'Float',
							'Double',
							'VarChar',
							'Array',
							'Json',
							'Geometry',
							'BinaryVector',
							'FloatVector',
							'Float16Vector',
							'BFloat16Vector',
							'SparseFloatVector',
							'Int8Vector',
						])
						.describe('The data type of the field values.'),
					elementDataType: z
						.enum([
							'Bool',
							'Int8',
							'Int16',
							'Int32',
							'Int64',
							'Float',
							'Double',
							'VarChar',
						])
						.optional()
						.describe(
							'The data type of the elements in an array field. This is required if the current field is of the array type.',
						),
					externalField: z
						.string()
						.optional()
						.describe(
							'The name of the corresponding column in the external source. Required when creating an external collection.',
						),
					isPrimary: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
						),
					isPartitionKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
						),
					isClusteringKey: z
						.boolean()
						.optional()
						.describe(
							'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
						),
					elementTypeParams: z
						.looseObject({
							max_length: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
								),
							dim: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
								),
							max_capacity: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
								),
						})
						.optional()
						.describe('Extra field parameters.'),
					description: z
						.string()
						.optional()
						.describe('A brief description of the field.'),
					typeParams: z
						.json()
						.optional()
						.describe('Type parameters of the field, such as mmap settings.'),
					fields: z
						.array(
							z.looseObject({
								fieldName: z
									.string()
									.describe(
										'The name of the field to create in the target collection',
									),
								dataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
										'Array',
										'Json',
										'Geometry',
										'BinaryVector',
										'FloatVector',
										'Float16Vector',
										'BFloat16Vector',
										'SparseFloatVector',
										'Int8Vector',
									])
									.describe('The data type of the field values.'),
								elementDataType: z
									.enum([
										'Bool',
										'Int8',
										'Int16',
										'Int32',
										'Int64',
										'Float',
										'Double',
										'VarChar',
									])
									.optional()
									.describe(
										'The data type of the elements in an array field. This is required if the current field is of the array type.',
									),
								externalField: z
									.string()
									.optional()
									.describe(
										'The name of the corresponding column in the external source. Required when creating an external collection.',
									),
								isPrimary: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field is the primary field. Setting this to True makes the current field the primary field.',
									),
								isPartitionKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the partition key. Setting this to True makes the current field serve as the partition key. In this case, Zilliz Cloud manages all partitions in the current collection.',
									),
								isClusteringKey: z
									.boolean()
									.optional()
									.describe(
										'Whether the current field serves as the clustering key. Setting this to True makes the current field serve as the clustering key. You can read more about the cluster key in <a href="https://milvus.io/docs/clustering-compaction.md">Clustering Compaction</a>.',
									),
								elementTypeParams: z
									.looseObject({
										max_length: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for VarChar values that determines the maximum length of the value in the current field.',
											),
										dim: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for FloatVector or BinaryVector fields that determines the vector dimension.',
											),
										max_capacity: z
											.union([z.number().int(), z.string()])
											.optional()
											.describe(
												'An optional parameter for Array field values that determines the maximum number of elements in the current array field.',
											),
									})
									.optional()
									.describe('Extra field parameters.'),
								description: z
									.string()
									.optional()
									.describe('A brief description of the field.'),
								typeParams: z
									.json()
									.optional()
									.describe(
										'Type parameters of the field, such as mmap settings.',
									),
								fields: z
									.array(z.json())
									.optional()
									.describe(
										'Sub-fields of a struct array field declared inline.',
									),
								nullable: z
									.boolean()
									.optional()
									.describe(
										'Whether the field can be null. If set to `true`, the field can contain null values.',
									),
								defaultValue: z
									.string()
									.optional()
									.describe(
										'The default value of the field. This is required if the current field is of the `VarChar` type.',
									),
								elementNullable: z
									.boolean()
									.optional()
									.describe(
										'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
									),
								typeSchema: z
									.looseObject({
										leafType: z
											.string()
											.optional()
											.describe(
												'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
											),
										arrayElement: z
											.json()
											.optional()
											.describe(
												'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
											),
										typeParams: z
											.json()
											.optional()
											.describe(
												'Node type parameters. Every array node must set max_capacity in typeParams.',
											),
										nullable: z
											.boolean()
											.optional()
											.describe('Whether this array node can be null.'),
									})
									.optional()
									.describe(
										'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
									),
							}),
						)
						.optional()
						.describe('Sub-fields of a struct array field declared inline.'),
					nullable: z
						.boolean()
						.optional()
						.describe(
							'Whether the field can be null. If set to `true`, the field can contain null values.',
						),
					defaultValue: z
						.string()
						.optional()
						.describe(
							'The default value of the field. This is required if the current field is of the `VarChar` type.',
						),
					elementNullable: z
						.boolean()
						.optional()
						.describe(
							'Whether elements of an Array or ArrayOfVector struct sub-field can be null. For an Array<Array<T>> sub-field this is the nullability of the inner array.',
						),
					typeSchema: z
						.looseObject({
							leafType: z
								.string()
								.optional()
								.describe(
									'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
								),
							arrayElement: z
								.looseObject({
									leafType: z
										.string()
										.optional()
										.describe(
											'Leaf element type of the innermost array. Set exactly one of leafType and arrayElement on every node.',
										),
									arrayElement: z
										.json()
										.optional()
										.describe(
											'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
										),
									typeParams: z
										.json()
										.optional()
										.describe(
											'Node type parameters. Every array node must set max_capacity in typeParams.',
										),
									nullable: z
										.boolean()
										.optional()
										.describe('Whether this array node can be null.'),
								})
								.optional()
								.describe(
									'The next nested array node. Set exactly one of leafType and arrayElement on every node.',
								),
							typeParams: z
								.json()
								.optional()
								.describe(
									'Node type parameters. Every array node must set max_capacity in typeParams.',
								),
							nullable: z
								.boolean()
								.optional()
								.describe('Whether this array node can be null.'),
						})
						.optional()
						.describe(
							'The type schema of an Array<Array<T>> nested-array sub-field. Every node must set exactly one of leafType and arrayElement, and every array node must carry its own max_capacity in typeParams.',
						),
				})
				.describe('The output field generated by the function.'),
			indexParams: z
				.looseObject({
					fieldName: z
						.string()
						.describe(
							'The output field to index. It must match outputField.fieldName.',
						),
					indexName: z.string().optional().describe('The name of the index.'),
					metricType: z
						.enum(['BM25'])
						.optional()
						.describe('The metric used by the index.'),
					indexType: z.string().optional().describe('The type of the index.'),
					params: z
						.looseObject({
							index_type: z
								.string()
								.optional()
								.describe(
									'The index implementation used for the function output field.',
								),
						})
						.optional()
						.describe('Additional index parameters.'),
				})
				.optional()
				.describe('The index parameters for the function output field.'),
		}),
	}),
	// Open JSON in params: the API leaves the shape to the customer or does not document it.
	'collections.updateFunction': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			functionName: z.string().describe('The name of the function to alter.'),
			function: z
				.looseObject({
					description: z
						.string()
						.optional()
						.describe('The description of the function to create.'),
					inputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the input fields for the function to create.',
						),
					name: z.string().describe('The name of the function to create.'),
					outputFieldNames: z
						.array(z.string())
						.describe(
							'The names of the output fields for the function to create.',
						),
					params: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Configuration parameters specific to the current function. Once the function type is set to `BM25`, no parameter is required. For applicable parameters to functions of `TEXTEMBEDDING` or `RERANK`, refer to <a href="https://milvus.io/docs/embedding-function-overview.md">Embedding Functions</a> and <a href="https://milvus.io/docs/embedding-function-overview.md">Reranking Functions</a>',
						),
					type: z
						.enum(['BM25', 'TEXTEMBEDDING', 'RERANK'])
						.describe('The type of the function to create.'),
				})
				.describe(
					'The function definition to apply when altering the existing function.',
				),
		}),
	}),
	'collections.removeFunction': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			FunctionName: z.string().describe('The name of the function to drop.'),
		}),
	}),
	'collections.removeFunctionField': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z.string().describe('The name of the collection.'),
			functionName: z
				.string()
				.describe('The name of the function field to drop.'),
		}),
	}),
	'collections.load': z.strictObject({
		body: z.strictObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.release': z.strictObject({
		body: z.strictObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.refreshLoad': z.strictObject({
		body: z.strictObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.flush': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.compact': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			isClustering: z
				.union([z.boolean(), z.string()])
				.optional()
				.describe(
					'Whether to perform a clustering compaction. For more details, refer to [Clustering Compaction](https://milvus.io/docs/clustering-compaction.md).',
				),
		}),
	}),
	'collections.getCompactionState': z.strictObject({
		body: z.strictObject({
			jobID: z
				.union([z.string().regex(/^-?\d+$/), z.number().int()])
				.describe('compactionID from collections.compact.'),
		}),
	}),
	'collections.truncate': z.strictObject({
		body: z.strictObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.remove': z.strictObject({
		body: z.strictObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
		}),
	}),
	'collections.analyzeText': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			text: z.array(z.string()).describe('A list of text strings to analyze.'),
			analyzerParams: z
				.string()
				.optional()
				.describe('The analyzer parameters as a JSON string.'),
			withDetail: z
				.boolean()
				.optional()
				.describe('Whether to return detailed token information.'),
			withHash: z
				.boolean()
				.optional()
				.describe('Whether to include hash values in the result.'),
			collectionName: z
				.string()
				.optional()
				.describe('The name of the collection whose field analyzer to use.'),
			fieldName: z
				.string()
				.optional()
				.describe('The name of the field whose analyzer to use.'),
			analyzerNames: z
				.array(z.string())
				.optional()
				.describe('A list of analyzer names to use.'),
		}),
	}),
	'partitions.list': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the target database.'),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection to which the partition belongs.',
				),
		}),
	}),
	'partitions.exists': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of an existing database.'),
			collectionName: z
				.string()
				.describe('The name of an existing collection.'),
			partitionName: z.string().describe('The name of the partition to test.'),
		}),
	}),
	'partitions.getStats': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of an existing database.'),
			collectionName: z
				.string()
				.describe('The name of an existing collection.'),
			partitionName: z
				.string()
				.describe('The name of the target partition of this operation.'),
		}),
	}),
	'partitions.create': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			partitionName: z.string().describe('The name of the target parition.'),
		}),
	}),
	'partitions.load': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			partitionNames: z
				.array(z.string())
				.describe('The list of names of the target partitions.'),
		}),
	}),
	'partitions.release': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			partitionNames: z
				.array(z.string())
				.describe('The list of names of the target partitions.'),
		}),
	}),
	'partitions.remove': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			partitionName: z.string().describe('The name of the target parition.'),
		}),
	}),
	'indexes.list': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the collection belongs.'),
			collectionName: z
				.string()
				.describe(
					'The name of an existing collection. Setting this to a non-existing collection leads to an error.',
				),
		}),
	}),
	'indexes.get': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the collection belongs.'),
			collectionName: z
				.string()
				.describe('The name of the collection to which the index belongs.'),
			indexName: z.string().describe('The name of the index to describe.'),
			timestamp: z
				.number()
				.int()
				.optional()
				.describe(
					'An integer timestamp associated with the index description request.',
				),
		}),
	}),
	'indexes.create': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			indexParams: z
				.array(
					z.looseObject({
						metricType: z
							.enum(['L2', 'IP', 'COSINE'])
							.optional()
							.describe(
								'The similarity metric type used to build the index. For more information, refer to Similarity Metrics Explained.',
							),
						fieldName: z
							.string()
							.describe(
								'The name of the target field on which an index is to be created.',
							),
						indexName: z
							.string()
							.optional()
							.describe(
								'The name of the index to create. The value defaults to the target field name.',
							),
						indexType: z
							.string()
							.optional()
							.describe('The type of the index to create'),
						params: z
							.looseObject({
								M: z
									.number()
									.int()
									.optional()
									.describe(
										'The maximum degree of the node. This applies only when **index_type** is set to **HNSW**.',
									),
								efConstruction: z
									.number()
									.int()
									.optional()
									.describe(
										'The search scope. This applies only when **index_type** is set to **HNSW**.',
									),
								nlist: z
									.number()
									.int()
									.optional()
									.describe(
										'The number of cluster units. This applies only when **index_type** is set to **IVF**-related index types.',
									),
							})
							.optional()
							.describe(
								'The index type and related settings. For details, refer to [Vector Indexes](https://milvus.io/docs/index.md).',
							),
					}),
				)
				.describe('The parameters that apply to the index-building process.'),
		}),
	}),
	'indexes.updateProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database which the collection belongs to. Setting this to a non-existing database results in an error. If not specified, the default database applies.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			indexName: z.string().describe('The name of the target index.'),
			properties: z
				.looseObject({
					'mmap.enabled': z
						.boolean()
						.optional()
						.describe(
							'Whether to enable memory mapping for the current index.',
						),
					'indexoffsetcache.enabled': z
						.boolean()
						.optional()
						.describe('Whether to cache the index offset in memory.'),
					warmup: z
						.enum(['sync', 'async', 'disable'])
						.optional()
						.describe(
							'Whether to warm up the index.<ul><li><b>sync</b>: Warm up before a segment is considered loaded</li><li><b>async</b>: Warm up in background after load</li><li><b>disable</b>: Do not proactively warm up; load on demand</li></ul>',
						),
				})
				.optional()
				.describe('The new index parameters to be set.'),
		}),
	}),
	'indexes.removeProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			indexName: z.string().describe('The name of the target index.'),
			propertyKeys: z
				.array(z.string())
				.optional()
				.describe('The names of the properties to drop.'),
		}),
	}),
	'indexes.remove': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
				),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection. Setting this to a non-existing collection results in an error.',
				),
			indexName: z.string().describe('The name of the target index.'),
			timestamp: z
				.number()
				.int()
				.optional()
				.describe('A timestamp for the drop request, given as an integer.'),
		}),
	}),
	'aliases.list': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe('The name of an existing database.'),
				collectionName: z
					.string()
					.optional()
					.describe(
						'The name of an existing collection. If specified, only returns aliases of the specified collection. If not specified, returns aliases of all collections in the database.',
					),
			})
			.default({}),
	}),
	'aliases.get': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the alias belongs.'),
			aliasName: z
				.string()
				.describe('The name of the alias whose details are to be listed.'),
		}),
	}),
	'aliases.create': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the collection belongs.'),
			collectionName: z
				.string()
				.describe(
					'The name of the target collection to assign the created alias to.',
				),
			aliasName: z.string().describe('The alias of the collection.'),
		}),
	}),
	'aliases.update': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the collection belongs.'),
			collectionName: z
				.string()
				.describe('The name of the target collection to reassign an alias to.'),
			aliasName: z.string().describe('The alias of the collection.'),
		}),
	}),
	'aliases.remove': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database to which the collection belongs.'),
			aliasName: z
				.string()
				.describe(
					'The alias to drop. When dropping an alias, you do not need to provide the collection name because one alias can only be assigned to exactly one collection. Therefore, the server knows which collection the specified alias belongs to.',
				),
		}),
	}),
	// Open JSON in body: the API leaves the shape to the customer or does not document it.
	'databases.list': z.strictObject({
		body: z.record(z.string(), z.json()).default({}),
	}),
	'databases.get': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.describe('The name of the new database to be created.'),
		}),
	}),
	'databases.create': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.describe('The name of the new database to be created.'),
			properties: z
				.looseObject({
					'database.replica.number': z
						.number()
						.int()
						.optional()
						.describe('The number of replicas for the new database.'),
					'database.resource_groups': z
						.string()
						.optional()
						.describe(
							'The names of the resource groups associated with the new database in a common-separated list.',
						),
					'database.diskQuota.mb': z
						.number()
						.int()
						.optional()
						.describe(
							'The maximum size of the disk space for the new database, in megabytes (MB).',
						),
					'database.max.collections': z
						.number()
						.int()
						.optional()
						.describe(
							'The maximum number of collections allowed in the new database.',
						),
					'database.force.deny.writing': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny writing operations.',
						),
					'database.force.deny.reading': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny reading operations.',
						),
					'database.force.deny.ddl': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny all DDL operations.',
						),
					'database.force.deny.collectionDDL': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny collection DDL operations.',
						),
					'database.force.deny.partitionDDL': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny partition DDL operations.',
						),
					'database.force.deny.index': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny index DDL operations.',
						),
					'database.force.deny.flush': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny flush DDL operations.',
						),
					'database.force.deny.compaction': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the new database to deny compaction DDL operations.',
						),
					timezone: z
						.string()
						.optional()
						.describe('The IANA Time Zone ID for the new database.'),
					'cipher.enabled': z
						.string()
						.optional()
						.describe(
							'Whether to enable CMEK encryption for the new database. Set to "true" or "false".',
						),
					'cipher.key': z
						.string()
						.optional()
						.describe('The CMEK encryption root key for the new database.'),
				})
				.optional()
				.describe('The properties of the new database in key-value pairs.'),
		}),
	}),
	'databases.updateProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.describe('The name of the new database to be created.'),
			properties: z
				.looseObject({
					'database.replica.number': z
						.number()
						.int()
						.optional()
						.describe('The number of replicas for the specified database.'),
					'database.resource_groups': z
						.string()
						.optional()
						.describe(
							'The names of the resource groups associated with the specified database in a common-separated list.',
						),
					'database.diskQuota.mb': z
						.number()
						.int()
						.optional()
						.describe(
							'The maximum size of the disk space for the specified database, in megabytes (MB).',
						),
					'database.max.collections': z
						.number()
						.int()
						.optional()
						.describe(
							'The maximum number of collections allowed in the specified database.',
						),
					'database.force.deny.writing': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny writing operations.',
						),
					'database.force.deny.reading': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny reading operations.',
						),
					'database.force.deny.ddl': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny all DDL operations.',
						),
					'database.force.deny.collectionDDL': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny collection DDL operations.',
						),
					'database.force.deny.partitionDDL': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny partition DDL operations.',
						),
					'database.force.deny.index': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny index DDL operations.',
						),
					'database.force.deny.flush': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny flush DDL operations.',
						),
					'database.force.deny.compaction': z
						.boolean()
						.optional()
						.describe(
							'Whether to force the specified database to deny compaction DDL operations.',
						),
					timezone: z
						.string()
						.optional()
						.describe('The IANA Time Zone ID for the specified database.'),
					'cipher.enabled': z
						.string()
						.optional()
						.describe(
							'Whether to enable CMEK encryption for the specified database. Set to "true" or "false".',
						),
					'cipher.key': z
						.string()
						.optional()
						.describe(
							'The CMEK encryption root key for the specified database.',
						),
				})
				.optional()
				.describe('The properties to be modified in key-value pairs.'),
		}),
	}),
	'databases.removeProperties': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.describe('The name of the new database to be created.'),
			propertyKeys: z
				.array(
					z.enum([
						'database.replica.number',
						'database.resource_groups',
						'database.diskQuota.mb',
						'database.max.collections',
						'database.force.deny.writing',
						'database.force.deny.reading',
						'database.force.deny.ddl',
						'database.force.deny.collectionDDL',
						'database.force.deny.partitionDDL',
						'database.force.deny.index',
						'database.force.deny.flush',
						'database.force.deny.compaction',
					]),
				)
				.optional()
				.describe('The names of the properties to be dropped.'),
		}),
	}),
	'databases.remove': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.describe('The name of the new database to be created.'),
		}),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'imports.create': z.strictObject({
		body: z.union([
			z.looseObject({
				clusterId: identifier
					.optional()
					.describe(
						'The ID of the serving cluster to which the collection belongs. Setting this to a non-existing cluster results in an error. You can get the cluster ID by calling the [`/v2/clusters`](/reference/restful/list-clusters-v2) endpoint, or copy the cluster ID from the Zilliz Cloud console.',
					),
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
					),
				collectionName: z
					.string()
					.describe(
						'The name of the target collection. Setting this to a non-existing collection results in an error.',
					),
				partitionName: z
					.string()
					.optional()
					.describe(
						'The name of the target partition. Setting this to a non-existing partition results in an error.',
					),
				volumeName: z
					.string()
					.optional()
					.describe(
						'The name of the volume from which the data files will be uploaded. The volume must be created beforehand. For details, refer to [Create Volume](/reference/restful/create-volume-v2)',
					),
				dataPaths: z
					.array(z.array(z.string()))
					.optional()
					.describe(
						'The paths of the data files to be uploaded. The paths should be relative to the root of the specified volume.',
					),
			}),
			z.looseObject({
				projectId: identifier
					.optional()
					.describe(
						'The ID of the project to which the database and collection belongs. Setting this to a non-existing project results in an error. You can get the project ID by calling the [`/v2/projects`](/reference/restful/list-projects-v2) endpoint, or copy the project ID from the Zilliz Cloud console.',
					),
				regionId: identifier
					.optional()
					.describe(
						'The ID of the region to which the database and collection belongs. Setting this to a non-existing region results in an error. You can get the region ID by calling the [`/v2/regions`](/reference/restful/list-cloud-regions-v2) endpoint, or copy the region ID from the Zilliz Cloud console.',
					),
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
					),
				collectionName: z
					.string()
					.describe(
						'The name of the target collection. Setting this to a non-existing collection results in an error.',
					),
				partitionName: z
					.string()
					.optional()
					.describe(
						'The name of the target partition. Setting this to a non-existing partition results in an error.',
					),
				volumeName: z
					.string()
					.optional()
					.describe(
						'The name of the volume from which the data files will be uploaded. The volume must be created beforehand. For details, refer to [Create Volume](/reference/restful/create-volume-v2)',
					),
				dataPaths: z
					.array(z.array(z.string()))
					.optional()
					.describe(
						'The paths of the data files to be uploaded. The paths should be relative to the root of the specified volume.',
					),
			}),
			z.looseObject({
				clusterId: identifier
					.optional()
					.describe(
						'The ID of the serving cluster to which the collection belongs. Setting this to a non-existing cluster results in an error. You can get the cluster ID by calling the [`/v2/clusters`](/reference/restful/list-clusters-v2) endpoint, or copy the cluster ID from the Zilliz Cloud console.',
					),
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
					),
				collectionName: z
					.string()
					.describe(
						'The name of the target collection. Setting this to a non-existing collection results in an error.',
					),
				partitionName: z
					.string()
					.optional()
					.describe(
						'The name of the target partition. Setting this to a non-existing partition results in an error.',
					),
				options: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional()
					.describe('Bulk-import options.'),
				objectUrl: z
					.string()
					.optional()
					.describe(
						'The URL of the object to import. This URL should be accessible to the S3-compatible object storage service, such as AWS S3, GCS, Azure blob storage.',
					),
				objectUrls: z
					.array(z.array(z.string()))
					.optional()
					.describe(
						'The URLs of the objects to import. Applicable formats and how to import multiple objects in one job are as follows:<ul><li><a href="https://docs.zilliz.com/docs/data-import-parquet#import-data">Parquet</a></li><li><a href="https://docs.zilliz.com/docs/data-import-json#import-data">JSON</a></li><li><a href="https://docs.zilliz.com/docs/data-import-numpy#import-data">NumPy</a></li></ul>',
					),
				accessKey: z
					.string()
					.optional()
					.describe('The access key of the object storage service.'),
				secretKey: z
					.string()
					.optional()
					.describe('The secret access key of the object storage service.'),
				token: z
					.string()
					.optional()
					.describe(
						'A temporary token for you to access the object storage service. The token name and the way to obtain it may vary with cloud providers. For details, refer to the FAQ.',
					),
				stageName: z
					.string()
					.optional()
					.describe('Name of the stage to import from.'),
			}),
			z.looseObject({
				projectId: identifier
					.optional()
					.describe(
						'The ID of the project to which the database and collection belongs. Setting this to a non-existing project results in an error. You can get the project ID by calling the [`/v2/projects`](/reference/restful/list-projects-v2) endpoint, or copy the project ID from the Zilliz Cloud console.',
					),
				regionId: identifier
					.optional()
					.describe(
						'The ID of the region to which the database and collection belongs. Setting this to a non-existing region results in an error. You can get the region ID by calling the [`/v2/regions`](/reference/restful/list-cloud-regions-v2) endpoint, or copy the region ID from the Zilliz Cloud console.',
					),
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
					),
				collectionName: z
					.string()
					.describe(
						'The name of the target collection. Setting this to a non-existing collection results in an error.',
					),
				partitionName: z
					.string()
					.optional()
					.describe(
						'The name of the target partition. Setting this to a non-existing partition results in an error.',
					),
				options: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional()
					.describe('Bulk-import options.'),
				objectUrl: z
					.string()
					.optional()
					.describe(
						'The URL of the object to import. This URL should be accessible to the S3-compatible object storage service, such as AWS S3, GCS, Azure blob storage.',
					),
				objectUrls: z
					.array(z.array(z.string()))
					.optional()
					.describe(
						'The URLs of the objects to import. Applicable formats and how to import multiple objects in one job are as follows:<ul><li><a href="https://docs.zilliz.com/docs/data-import-parquet#import-data">Parquet</a></li><li><a href="https://docs.zilliz.com/docs/data-import-json#import-data">JSON</a></li><li><a href="https://docs.zilliz.com/docs/data-import-numpy#import-data">NumPy</a></li></ul>',
					),
				accessKey: z
					.string()
					.optional()
					.describe('The access key of the object storage service.'),
				secretKey: z
					.string()
					.optional()
					.describe('The secret access key of the object storage service.'),
				token: z
					.string()
					.optional()
					.describe(
						'A temporary token for you to access the object storage service. The token name and the way to obtain it may vary with cloud providers. For details, refer to the FAQ.',
					),
				stageName: z
					.string()
					.optional()
					.describe('Name of the stage to import from.'),
			}),
			z.looseObject({
				dbName: z
					.string()
					.optional()
					.describe(
						'The name of the database to which the collection belongs. Setting this to a non-existing database results in an error.',
					),
				collectionName: z
					.string()
					.describe(
						'The name of the target collection. Setting this to a non-existing collection results in an error.',
					),
				partitionName: z
					.string()
					.optional()
					.describe(
						'The name of the target partition. Setting this to a non-existing partition results in an error.',
					),
				files: z
					.array(z.array(z.string()))
					.describe(
						'The files that contain the data to import. The files should reside within the Milvus bucket on the MinIO instance deployed along with your Milvus instance.',
					),
				options: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional()
					.describe('Bulk-import options.'),
			}),
		]),
	}),
	'imports.get': z.strictObject({
		body: z.union([
			z.looseObject({
				jobId: identifier.describe('The ID of the import job in concern'),
				clusterId: identifier
					.optional()
					.describe('The ID of a cluster to which this operation applies.'),
			}),
			z.looseObject({
				jobId: identifier.describe('The ID of the import job in concern'),
				projectId: identifier
					.optional()
					.describe('The ID of a project to which this operation applies.'),
				regionId: identifier
					.optional()
					.describe('The ID of a region to which this operation applies.'),
			}),
			z.looseObject({
				jobId: identifier.describe(
					'The ID of the bulk-import job of your interest. The [Create Import Jobs](/reference/restful/create-import-jobs-v2) operation usually returns a job ID. You can also call [List Import Jobs](/reference/restful/list-import-jobs-v2) to get the IDs of all bulk-import jobs related to the specific cluster.',
				),
			}),
		]),
	}),
	'imports.list': z.strictObject({
		body: z
			.union([
				z.looseObject({
					clusterId: identifier
						.optional()
						.describe(
							'ID of a specific cluster on Zilliz Cloud. Specify either `clusterId` or both `projectId` and `regionId`.',
						),
					projectId: identifier
						.optional()
						.describe(
							'The ID of the project to which the database and collection belongs. Setting this to a non-existing project results in an error. You can get the project ID by calling the [`/v2/projects`](/reference/restful/list-projects-v2) endpoint, or copy the project ID from the Zilliz Cloud console.',
						),
					regionId: identifier
						.optional()
						.describe(
							'The ID of the region to which the database and collection belongs. Setting this to a non-existing region results in an error. You can get the region ID by calling the [`/v2/regions`](/reference/restful/list-cloud-regions-v2) endpoint, or copy the region ID from the Zilliz Cloud console.',
						),
					pageSize: z
						.number()
						.int()
						.optional()
						.describe('Number of records to return at each request.'),
					currentPage: z
						.number()
						.int()
						.optional()
						.describe('Current page number.'),
					dbName: z
						.string()
						.optional()
						.describe('Name of the database to which the import job belongs.'),
				}),
				z.looseObject({
					dbName: z
						.string()
						.optional()
						.describe('Name of the database to which the import job belongs.'),
					collectionName: z
						.string()
						.optional()
						.describe(
							'The name of the Collection to which the import job listing request applies.',
						),
				}),
			])
			.default({}),
	}),
	'externalCollections.refresh': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The name of the database.'),
			collectionName: z
				.string()
				.describe('The name of the collection to refresh.'),
			externalSource: z
				.string()
				.optional()
				.describe(
					"JSON-encoded specification of the external data source. For a `volume://` source, `externalSource` and `externalSpec` must be both provided or both omitted; when both are omitted, the collection's previously persisted source configuration is reused. An object url in a Zilliz Cloud volume applies.",
				),
			externalSpec: z
				.string()
				.optional()
				.describe(
					'JSON-encoded specification describing how the external data maps to the collection. For a `milvus://` source, `format` must be `milvus-table` (or omitted). For a `volume://` source, provide `externalSpec` together with `externalSource`, or omit both.',
				),
		}),
	}),
	'externalCollections.getJob': z.strictObject({
		body: z.looseObject({
			jobId: identifier.describe(
				'ID of the refresh job to describe. Obtain this value from the response of the refresh endpoint.',
			),
		}),
	}),
	'externalCollections.listJobs': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe('Name of the database to list refresh jobs from.'),
				collectionName: z
					.string()
					.optional()
					.describe(
						'Name of the external collection. Leave empty or omit to list refresh jobs for all external collections in the database.',
					),
			})
			.default({}),
	}),
	'snapshots.export': z.strictObject({
		body: z.looseObject({
			dbName: z
				.string()
				.optional()
				.describe('The name of the database that contains the collection.'),
			collectionName: z
				.string()
				.describe('The name of the collection to snapshot.'),
			snapshotName: z.string().describe('The name of the snapshot.'),
			targetS3Path: z
				.string()
				.describe(
					'The root path in S3-compatible object storage under which Milvus writes the exported snapshot data and metadata. It must be a writable URI such as `s3://bucket-name/export-root`. Milvus appends snapshot-specific metadata paths below this root; the response returns the generated `snapshotMetadataURI`.',
				),
			externalSpec: z
				.string()
				.optional()
				.describe(
					'Optional JSON configuration for external object storage. When `targetS3Path` points to storage outside the Milvus-managed bucket, pass an `extfs` object to override how Milvus accesses that bucket. Supported JSON fields: - `format`: `"parquet"`, `"lance-table"`, or `"vortex"`; defaults to `"parquet"` when omitted or when the whole value is empty. Allowed keys are `cloud_provider`, `region`, `use_iam`, `use_ssl`, `use_virtual_host`, `iam_endpoint`, `storage_type`, `ssl_ca_cert`, `access_key_id`, and `access_key_value`.',
				),
		}),
	}),
	'snapshots.restore': z.strictObject({
		body: z.looseObject({
			dbName: z.string().optional().describe('The target database name.'),
			targetCollectionName: z
				.string()
				.describe('The name of the target collection.'),
			snapshotMetadataURI: z
				.string()
				.describe(
					'The object-storage URI of the snapshot metadata to restore.',
				),
			externalSpec: z
				.string()
				.optional()
				.describe('Optional external storage specification.'),
		}),
	}),
	'snapshots.getJob': z.strictObject({
		body: z.looseObject({
			jobId: identifier.describe('The ID of the restore snapshot job.'),
		}),
	}),
	'snapshots.listJobs': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe('The name of the database to filter by.'),
				collectionName: z
					.string()
					.optional()
					.describe('The name of the collection to filter by.'),
			})
			.default({}),
	}),
	'databaseUsers.list': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe('The name of the database whose users you want to list.'),
			})
			.default({}),
	}),
	'databaseUsers.get': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
		}),
	}),
	'databaseUsers.create': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
			password: z
				.string()
				.describe(
					'The corresponding password to the user. The password must must include at least three of the following character types: uppercase letters, lowercase letters, numbers, and special characters.',
				),
			description: z
				.string()
				.optional()
				.describe('The description of the user.'),
		}),
	}),
	'databaseUsers.setPassword': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
			password: z
				.string()
				.optional()
				.describe(
					'The current password of the user. Provide this field together with `newPassword` when changing the password.',
				),
			newPassword: z
				.string()
				.optional()
				.describe(
					'The new password for the user. Provide this field together with `password` when changing the password.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'The new description of the user. The value can be an empty string.',
				),
		}),
	}),
	'databaseUsers.grantRole': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
			roleName: z.string().describe('The name of the target role.'),
		}),
	}),
	'databaseUsers.revokeRole': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
			roleName: z.string().describe('The name of the target role.'),
		}),
	}),
	'databaseUsers.remove': z.strictObject({
		body: z.looseObject({
			userName: z
				.string()
				.describe(
					'The name of the target user. The value should start with a letter and can only contain underline, letters and numbers.',
				),
		}),
	}),
	'databaseRoles.list': z.strictObject({
		body: z
			.looseObject({
				dbName: z
					.string()
					.optional()
					.describe(
						'Name of the database. If not specified, the default database is used.',
					),
			})
			.default({}),
	}),
	'databaseRoles.get': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'Name of the database. If not specified, the default database is used.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'An optional description string, providing human-readable text for the addressed object.',
				),
		}),
	}),
	'databaseRoles.create': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			description: z
				.string()
				.optional()
				.describe('The description of the role.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'Name of the database. If not specified, the default database is used.',
				),
		}),
	}),
	'databaseRoles.update': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			description: z
				.string()
				.optional()
				.describe('The description of the role.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'Name of the database. If not specified, the default database is used.',
				),
		}),
	}),
	'databaseRoles.grant': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			privilege: z.string().describe('The privilege to grant or revoke.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the privilege applies. Use `*` for all databases.',
				),
			collectionName: z
				.string()
				.optional()
				.describe(
					'The name of the collection to which the privilege applies. Use `*` for all collections.',
				),
		}),
	}),
	'databaseRoles.revoke': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			privilege: z.string().describe('The privilege to grant or revoke.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'The name of the database to which the privilege applies. Use `*` for all databases.',
				),
			collectionName: z
				.string()
				.optional()
				.describe(
					'The name of the collection to which the privilege applies. Use `*` for all collections.',
				),
		}),
	}),
	'databaseRoles.remove': z.strictObject({
		body: z.looseObject({
			roleName: z.string().describe('The name of the role.'),
			dbName: z
				.string()
				.optional()
				.describe(
					'Name of the database. If not specified, the default database is used.',
				),
			force: z
				.boolean()
				.optional()
				.describe('Controls whether the role is dropped forcefully.'),
		}),
	}),
	'privilegeGroups.list': z.strictObject({
		body: z
			.looseObject({
				dbName: z.string().optional().describe('The name of the database.'),
			})
			.default({}),
	}),
	'privilegeGroups.create': z.strictObject({
		body: z.looseObject({
			privilegeGroupName: z
				.string()
				.describe('The name of the privilege group to create.'),
			privileges: z
				.array(z.string())
				.optional()
				.describe('A list of privilege names to include in the group.'),
		}),
	}),
	'privilegeGroups.add': z.strictObject({
		body: z.looseObject({
			privilegeGroupName: z
				.string()
				.describe('The name of the privilege group.'),
			privileges: z
				.array(z.string())
				.optional()
				.describe('A list of privilege names to add to the group.'),
		}),
	}),
	'privilegeGroups.removePrivileges': z.strictObject({
		body: z.looseObject({
			privilegeGroupName: z
				.string()
				.describe('The name of the privilege group.'),
			privileges: z
				.array(z.string())
				.optional()
				.describe('A list of privilege names to remove from the group.'),
		}),
	}),
	'privilegeGroups.remove': z.strictObject({
		body: z.looseObject({
			privilegeGroupName: z
				.string()
				.describe('The name of the privilege group to drop.'),
			privileges: z
				.array(z.string())
				.optional()
				.describe(
					'A list of privilege names associated with the privilege group.',
				),
		}),
	}),
	'projects.list': z.strictObject({}),
	'projects.get': z.strictObject({
		projectId: segment.describe('The ID of the project to describe.'),
	}),
	'projects.create': z.strictObject({
		body: z.looseObject({
			projectName: z
				.string()
				.describe('The name of the project to create. At most 50 characters.'),
			description: z
				.string()
				.optional()
				.describe('The description of the project. At most 255 characters.'),
			plan: z
				.enum(['Standard', 'Enterprise', 'BusinessCritical'])
				.describe(
					'The subscription plan of the project. The possible values are `Standard`, `Enterprise`, and `BusinessCritical`.',
				),
			regionIds: z
				.array(z.string())
				.optional()
				.describe(
					'A list of region IDs to bind to the project. When the `plan` is `Enterprise`, only a single region is allowed. To bind multiple regions, the `BusinessCritical` plan is required. Note that the `BusinessCritical` plan may not be available in all environments.',
				),
		}),
	}),
	'projects.update': z.strictObject({
		projectId: segment.describe('The ID of the project to update.'),
		body: z
			.looseObject({
				projectName: z
					.string()
					.optional()
					.describe(
						'The new name of the project. The value cannot be empty or whitespace-only, and can contain at most 50 characters.',
					),
				description: z
					.string()
					.optional()
					.describe(
						'The new description of the project. The value can be an empty string. At most 255 characters.',
					),
			})
			.optional(),
	}),
	'projects.upgradePlan': z.strictObject({
		projectId: segment.describe('The ID of the project to upgrade.'),
		body: z.looseObject({
			plan: z
				.enum(['Standard', 'Enterprise', 'BusinessCritical'])
				.describe(
					'The subscription plan to upgrade to. Possible values are `Standard`, `Enterprise`, or `BusinessCritical`. If you need to upgrade your project to `BusinessCritical`, please [contact us](https://support.zilliz.com/hc/en-us).',
				),
		}),
	}),
	'projects.addRegions': z.strictObject({
		projectId: segment.describe('The ID of the project to add projects to.'),
		body: z.looseObject({
			regionIds: z
				.array(z.string())
				.describe('A region ID list. Must not be empty.'),
		}),
	}),
	'projects.removeRegion': z.strictObject({
		projectId: segment.describe(
			'The ID of the project from which to remove the region.',
		),
		regionId: segment.describe(
			'The ID of the region to remove from the project.',
		),
	}),
	'projects.remove': z.strictObject({
		projectId: segment.describe('The ID of the project to delete.'),
	}),
	'regions.listClouds': z.strictObject({}),
	'regions.list': z.strictObject({
		cloudId: identifier
			.optional()
			.describe(
				'ID of a cloud provider. You can list applicable cloud providers using [List Cloud Providers](/reference/restful/list-cloud-providers-v2)',
			),
	}),
	'clusters.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of records to include in each response.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The current page number.'),
		projectId: identifier
			.optional()
			.describe(
				'The ID of the project. If specified, only clusters in that project are returned.',
			),
		regionId: identifier
			.optional()
			.describe(
				'The ID of the cloud region. If specified, only clusters in that region are returned.',
			),
	}),
	'clusters.get': z.strictObject({
		clusterId: segment.describe(
			'ID of the cluster whose details are to return.',
		),
	}),
	'clusters.listVersions': z.strictObject({
		regionId: identifier
			.optional()
			.describe(
				'Required when backupId is omitted. Optional source region filter for restore. Blank values are invalid.',
			),
		backupId: identifier
			.optional()
			.describe(
				'Backup ID used to resolve the source region for restore. Omit for creation. Blank values are invalid.',
			),
	}),
	'clusters.createFree': z.strictObject({
		body: z.looseObject({
			clusterName: z.string().describe('Name of the cluster to create.'),
			description: z
				.string()
				.optional()
				.describe('Description of the cluster.'),
			projectId: identifier.describe(
				'ID of the project to which the cluster belongs.',
			),
			regionId: identifier.describe(
				'ID of the region where the cluster is created. Required for Free, Serverless, and non-BYOC Dedicated clusters; optional for BYOC Dedicated clusters.',
			),
		}),
	}),
	'clusters.createServerless': z.strictObject({
		body: z.looseObject({
			clusterName: z.string().describe('Name of the cluster to create.'),
			description: z
				.string()
				.optional()
				.describe('Description of the cluster.'),
			projectId: identifier.describe(
				'ID of the project to which the cluster belongs.',
			),
			regionId: identifier.describe(
				'ID of the region where the cluster is created. Required for Free, Serverless, and non-BYOC Dedicated clusters; optional for BYOC Dedicated clusters.',
			),
		}),
	}),
	'clusters.createDedicated': z.strictObject({
		body: z.looseObject({
			clusterName: z.string().describe('Name of the cluster to create.'),
			description: z
				.string()
				.optional()
				.describe('Description of the cluster.'),
			projectId: identifier.describe(
				'ID of the project to which the cluster belongs.',
			),
			plan: z
				.enum(['Standard', 'Enterprise', 'BusinessCritical'])
				.optional()
				.describe(
					'Plan of the dedicated cluster. Possible values are `Standard`, `Enterprise`, and `BusinessCritical`. Defaults to the project plan when omitted.',
				),
			cuType: z
				.enum(['Performance-optimized', 'Capacity-optimized', 'Tiered-storage'])
				.describe(
					'CU type of the cluster. For possible values, you can refer to the drop-down below or find them when you create cluster on Zilliz Cloud console.',
				),
			cuSize: z
				.number()
				.int()
				.optional()
				.describe(
					'CU size of the cluster. For dedicated clusters in Standard plan, the value can be `1` to `32`, and possible values can be 1, 2, 4, 8, 12, 16, 20, 24, 28, 32. For dedicated clusters in Enterprise plan, the value can be `1` to `1,024`, and possible values can be 1, 2, 4, 8, 12, 16, 20, 24, 28, 32,...,64, 72, 80, 88,...,256, 272, 288, ...,1024.',
				),
			labels: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Kubernetes labels applied to the cluster, used in BYOC scenarios.',
				),
			bucketInfo: z
				.looseObject({
					bucketName: z
						.string()
						.describe(
							'Name of the bucket. Required. For Azure, use containerName/storageAccountName without angle brackets.',
						),
					prefix: z
						.string()
						.optional()
						.describe(
							'Custom prefix inside the bucket. At most 256 characters.',
						),
				})
				.optional()
				.describe('Custom bucket configuration.'),
			keyIdentifier: z
				.string()
				.optional()
				.describe(
					'Identifier of the customer-managed encryption key (CMEK) used by the cluster.',
				),
			autoscaling: z
				.looseObject({
					cu: z
						.looseObject({
							min: z
								.number()
								.int()
								.optional()
								.describe('Minimum number of CUs.'),
							max: z
								.number()
								.int()
								.optional()
								.describe('Maximum number of CUs.'),
							schedules: z
								.array(
									z.looseObject({
										cron: z
											.string()
											.optional()
											.describe(
												'Cron expression defining when the schedule applies.',
											),
										target: z
											.number()
											.int()
											.optional()
											.describe(
												'Target value applied when the schedule fires.',
											),
										timezone: z
											.string()
											.optional()
											.describe('Timezone of the cron schedule.'),
									}),
								)
								.optional()
								.describe('Scheduled CU scaling targets.'),
						})
						.optional()
						.describe('CU autoscaling bounds and schedules.'),
					replica: z
						.looseObject({
							min: z
								.number()
								.int()
								.optional()
								.describe('Minimum number of replicas.'),
							max: z
								.number()
								.int()
								.optional()
								.describe('Maximum number of replicas.'),
							schedules: z
								.array(
									z.looseObject({
										cron: z
											.string()
											.optional()
											.describe(
												'Cron expression defining when the schedule applies.',
											),
										target: z
											.number()
											.int()
											.optional()
											.describe(
												'Target value applied when the schedule fires.',
											),
										timezone: z
											.string()
											.optional()
											.describe('Timezone of the cron schedule.'),
									}),
								)
								.optional()
								.describe('Scheduled replica scaling targets.'),
						})
						.optional()
						.describe('Replica autoscaling bounds and schedules.'),
				})
				.optional()
				.describe('Autoscaling configuration of the cluster.'),
			regionId: identifier
				.optional()
				.describe(
					'ID of the region where the cluster is created. Required for Free, Serverless, and non-BYOC Dedicated clusters; optional for BYOC Dedicated clusters.',
				),
			replica: z
				.number()
				.int()
				.optional()
				.describe('Number of replicas of the cluster. Defaults to 1.'),
			version: z
				.looseObject({
					milvusVersion: z
						.string()
						.describe('Milvus version family with x as the patch placeholder.'),
					channel: z
						.enum(['GA', 'PUBLIC_PREVIEW'])
						.describe(
							'Release stage. Selects the latest eligible patch in this major version and channel; PUBLIC_PREVIEW must be selected explicitly and never falls back to GA.',
						),
				})
				.optional()
				.describe(
					'Version selection for a new empty dedicated cluster. When supplied, `regionId` is required. Omit it to use the existing default selection. For the eligible version options in each region, see [List Cluster Version Options](https://docs.zilliz.com/reference/restful/list-cluster-version-options-v2).',
				),
		}),
	}),
	'clusters.update': z.strictObject({
		clusterId: segment.describe('The ID of the dedicated cluster to update.'),
		body: z
			.looseObject({
				clusterName: z
					.string()
					.optional()
					.describe(
						'The new name of the cluster. The value cannot be an empty string.',
					),
				description: z
					.string()
					.optional()
					.describe(
						'The new description of the cluster. The value can be an empty string. At most 255 characters.',
					),
				publicAddressEnabled: z
					.boolean()
					.optional()
					.describe(
						"Whether the cluster's public address is enabled; null leaves it unchanged and the flag only applies to dedicated (non-BYOC) clusters.",
					),
			})
			.optional(),
	}),
	'clusters.resize': z.strictObject({
		clusterId: segment.describe('ID of the cluster to modify.'),
		body: z
			.looseObject({
				cuSize: z
					.number()
					.int()
					.min(1)
					.max(1024)
					.optional()
					.describe(
						'Number of CUs allocated to this cluster after the modification. This parameter and `autoscaling.cu` are mutually exclusive; you can specify only one of them. The product of this parameter and `replica` should not exceed 1024. For dedicated clusters in Standard plan, the value can be `1` to `32`, and possible values can be 1, 2, 4, 8, 12, 16, 20, 24, 28, 32.',
					),
				replica: z
					.number()
					.int()
					.min(1)
					.max(10)
					.optional()
					.describe(
						'Number of replicas for this cluster after the modification. This parameter and `autoscaling.replica` are mutually exclusive; you can specify only one of them. The product of this parameter and `cuSize` should not exceed 1024.',
					),
				autoscaling: z
					.looseObject({
						cu: z
							.looseObject({
								min: z
									.number()
									.int()
									.min(1)
									.max(1024)
									.optional()
									.describe(
										'Minimum number of CUs for auto-scaling. This parameter and `schedules` are mutually exclusive; you can specify only one of them.',
									),
								max: z
									.number()
									.int()
									.min(1)
									.max(1024)
									.optional()
									.describe(
										'Maximum number of CUs for auto-scaling. This parameter and `schedules` are mutually exclusive; you can specify only one of them.',
									),
								schedules: z
									.array(
										z.looseObject({
											cron: z
												.string()
												.optional()
												.describe('Cron expression defining the schedule.'),
											target: z
												.number()
												.int()
												.min(1)
												.max(1024)
												.optional()
												.describe('Target number of CUs for this schedule.'),
											timezone: z
												.string()
												.optional()
												.describe('Timezone of the schedule.'),
										}),
									)
									.optional()
									.describe(
										'Auto-scaling schedules. This parameter and `min`/`max` are mutually exclusive; you can specify only one of them.',
									),
							})
							.optional()
							.describe(
								'Auto-scaling configuration for CUs. This is unavailable if you have already set `cuSize`. The product of the maximum number of CUs and the maximum number of replicas should not exceed 1024.',
							),
						replica: z
							.looseObject({
								min: z
									.number()
									.int()
									.min(1)
									.max(10)
									.optional()
									.describe(
										'Minimum number of replicas for auto-scaling. This parameter and `schedules` are mutually exclusive; you can specify only one of them.',
									),
								max: z
									.number()
									.int()
									.min(1)
									.max(10)
									.optional()
									.describe(
										'Maximum number of replicas for auto-scaling. This parameter and `schedules` are mutually exclusive; you can specify only one of them.',
									),
								schedules: z
									.array(
										z.looseObject({
											cron: z
												.string()
												.optional()
												.describe('Cron expression defining the schedule.'),
											target: z
												.number()
												.int()
												.min(1)
												.max(10)
												.optional()
												.describe(
													'Target number of replicas for this schedule.',
												),
											timezone: z
												.string()
												.optional()
												.describe('Timezone of the schedule.'),
										}),
									)
									.optional()
									.describe(
										'Auto-scaling schedules. This parameter and `min`/`max` are mutually exclusive; you can specify only one of them.',
									),
							})
							.optional()
							.describe(
								'Auto-scaling configuration for replicas. This is unavailable if you have already set `replica`. The product of the maximum number of CUs and the maximum number of replicas should not exceed 256.',
							),
					})
					.optional()
					.describe(
						'Auto-scaling configuration for the cluster. This parameter and `cuSize` or `replica` are mutually exclusive; you can specify only one of them. Only the supplied dimensions are updated and omitted dimensions are preserved; an empty `cu` or `replica` object clears that dimension.',
					),
			})
			.optional(),
	}),
	'clusters.suspend': z.strictObject({
		clusterId: segment.describe('ID of the cluster to suspend.'),
	}),
	'clusters.resume': z.strictObject({
		clusterId: segment.describe('ID of the cluster to resume.'),
	}),
	'clusters.remove': z.strictObject({
		clusterId: segment.describe('ID of the cluster to drop.'),
	}),
	'clusters.getLabels': z.strictObject({
		clusterId: segment.describe('ID of the target dedicated cluster.'),
	}),
	'clusters.replaceLabels': z.strictObject({
		clusterId: segment.describe('ID of the target dedicated cluster.'),
		body: z.looseObject({
			labels: z
				.record(z.string(), z.string())
				.optional()
				.describe('Complete replacement set of cluster labels.'),
		}),
	}),
	'metrics.query': z.strictObject({
		clusterId: segment.describe('ID of the target cluster.'),
		body: z.looseObject({
			start: z
				.string()
				.optional()
				.describe(
					'The starting date and time for the metric reporting period, expressed in ISO 8601 timestamp format in UTC. Include this parameter and `end` when the `period` parameter is not set.',
				),
			end: z
				.string()
				.optional()
				.describe(
					'The ending date and time for the metric reporting period, expressed in ISO 8601 timestamp format in UTC. Include this parameter and `start` when the `period` parameter is not set.',
				),
			period: z
				.string()
				.optional()
				.describe(
					'The duration over which Zilliz Cloud reports the metrics, expressed in ISO 8601 duration format in UTC. Include this parameter when both `start` and `end` parameters are not set.',
				),
			granularity: z
				.string()
				.describe(
					'The time interval at which Zilliz Cloud reports the metrics, expressed in ISO 8601 duration format in UTC. The minimum granularity is PT30S.',
				),
			dbName: z
				.string()
				.optional()
				.describe('The name of the target database.'),
			collectionName: z
				.string()
				.optional()
				.describe('The name of the target collection.'),
			metricQueries: z
				.array(
					z.looseObject({
						name: z
							.enum([
								'READ_VCU',
								'WRITE_VCU',
								'CU_COMPUTATION',
								'CU_CAPACITY',
								'REPLICATION_LAG',
								'STORAGE_USE',
								'STORAGE_SERVERLESS',
								'CLUSTER_WRITE_CAPACITY',
								'REQ_INSERT_COUNT',
								'REQ_BULK_INSERT_COUNT',
								'REQ_UPSERT_COUNT',
								'REQ_DELETE_COUNT',
								'REQ_SEARCH_COUNT',
								'REQ_QUERY_COUNT',
								'REQ_HYBRID_SEARCH_COUNT',
								'VECTOR_REQ_INSERT_COUNT',
								'VECTOR_REQ_BULK_INSERT_COUNT',
								'VECTOR_REQ_UPSERT_COUNT',
								'VECTOR_REQ_DELETE_COUNT',
								'VECTOR_REQ_SEARCH_COUNT',
								'REQ_INSERT_LATENCY_AVG',
								'REQ_INSERT_LATENCY_P99',
								'REQ_BULK_INSERT_LATENCY_AVG',
								'REQ_BULK_INSERT_LATENCY_P99',
								'REQ_UPSERT_LATENCY_AVG',
								'REQ_UPSERT_LATENCY_P99',
								'REQ_DELETE_LATENCY_AVG',
								'REQ_DELETE_LATENCY_P99',
								'REQ_SEARCH_LATENCY_AVG',
								'REQ_SEARCH_LATENCY_P99',
								'REQ_QUERY_LATENCY_AVG',
								'REQ_QUERY_LATENCY_P99',
								'REQ_HYBRID_SEARCH_LATENCY_AVG',
								'REQ_HYBRID_SEARCH_LATENCY_P99',
								'REQ_FAIL_RATE_INSERT',
								'REQ_FAIL_RATE_BULK_INSERT',
								'REQ_FAIL_RATE_UPSERT',
								'REQ_FAIL_RATE_DELETE',
								'REQ_FAIL_RATE_SEARCH',
								'REQ_FAIL_RATE_QUERY',
								'REQ_FAIL_RATE_HYBRID_SEARCH',
								'SLOW_QUERY_COUNT',
								'FLUSH_COUNT',
								'ENTITIES_COUNT',
								'ENTITIES_LOADED',
								'ENTITIES_INDEXED',
								'COLLECTIONS_COUNT',
								'UNLOADED_COLLECTIONS_COUNT',
								'INSTANCE_STATUS',
								'DENY_STATUS',
								'CU_SIZE',
								'COLD_START_DURATION',
								'REPLICA_COUNT',
								'PROXY_NODE_COUNT',
								'STREAMING_NODE_COUNT',
								'CACHE_HIT_RATIO',
								'ON_DEMAND_REQUEST_COUNT',
								'ON_DEMAND_REQUEST_SUCCESS_COUNT',
								'ON_DEMAND_REQUEST_ERROR_COUNT',
								'ON_DEMAND_REQUEST_TIMEOUT_COUNT',
								'ON_DEMAND_REQUEST_CANCELED_COUNT',
								'ON_DEMAND_REQUEST_DURATION_P50',
								'ON_DEMAND_REQUEST_DURATION_P95',
								'ON_DEMAND_PREPARED_REQUEST_DURATION_P50',
								'ON_DEMAND_PREPARED_REQUEST_DURATION_P95',
								'ON_DEMAND_READY_REQUEST_DURATION_P50',
								'ON_DEMAND_READY_REQUEST_DURATION_P95',
								'ON_DEMAND_COMPUTE_START_COUNT',
								'ON_DEMAND_COMPUTE_START_DURATION_P50',
								'ON_DEMAND_COMPUTE_START_DURATION_P95',
								'ON_DEMAND_QUERY_READY_COUNT',
								'ON_DEMAND_QUERY_READY_DURATION_P50',
								'ON_DEMAND_QUERY_READY_DURATION_P95',
								'ON_DEMAND_ENSURE_QN_START_DURATION_P50',
								'ON_DEMAND_ENSURE_QN_START_DURATION_P95',
								'ON_DEMAND_ENSURE_LOAD_COLLECTION_DURATION_P50',
								'ON_DEMAND_ENSURE_LOAD_COLLECTION_DURATION_P95',
								'ON_DEMAND_ENSURE_CHANNELS_READY_DURATION_P50',
								'ON_DEMAND_ENSURE_CHANNELS_READY_DURATION_P95',
								'ON_DEMAND_CONFIGURED_CU_SIZE',
								'ON_DEMAND_REQUEST_QPS',
								'ON_DEMAND_REQUEST_QPM',
								'ON_DEMAND_REQUEST_ERROR_RATE',
								'ON_DEMAND_REQUEST_EXECUTION_COUNT',
								'ON_DEMAND_REQUEST_EXECUTION_DURATION_P50',
								'ON_DEMAND_REQUEST_EXECUTION_DURATION_P95',
								'ON_DEMAND_COMPUTE_START_ACCEPTED_COUNT',
								'ON_DEMAND_COMPUTE_START_TIMEOUT_COUNT',
								'ON_DEMAND_COMPUTE_START_CANCELED_COUNT',
								'ON_DEMAND_COMPUTE_STOP_COMMAND_COUNT',
								'ON_DEMAND_COMPUTE_STOP_COUNT',
								'ON_DEMAND_COMPUTE_STOP_DURATION_P50',
								'ON_DEMAND_COMPUTE_STOP_DURATION_P95',
								'ON_DEMAND_COMPUTE_START_COMMAND_ERROR_COUNT',
								'ON_DEMAND_COMPUTE_START_COMMAND_TIMEOUT_COUNT',
								'ON_DEMAND_COMPUTE_START_COMMAND_CANCELED_COUNT',
								'ON_DEMAND_COMPUTE_STOP_COMMAND_ERROR_COUNT',
								'ON_DEMAND_COMPUTE_STOP_COMMAND_TIMEOUT_COUNT',
								'ON_DEMAND_COMPUTE_STOP_COMMAND_CANCELED_COUNT',
							])
							.describe(
								'Name of a metric. For possible values, refer to the enumerations. For details on these metrics, refer to Metrics & Alerts Reference.',
							),
						stat: z
							.enum(['AVG', 'MAX', 'MIN', 'P90', 'P99'])
							.optional()
							.describe('Statistic type of the metric. Deprecated.'),
					}),
				)
				.describe('List of **MetricQuery** objects.'),
		}),
	}),
	'metrics.export': z.strictObject({
		clusterId: segment.describe('ID of the target cluster.'),
	}),
	'backups.list': z.strictObject({
		projectId: identifier
			.optional()
			.describe('The ID of the project to which the backup belongs.'),
		clusterId: identifier
			.optional()
			.describe('The ID of the cluster to which the backup belongs.'),
		creationMethod: z
			.enum(['MANUAL', 'AUTO'])
			.optional()
			.describe('Whether the backup is created manually or automatically.'),
		backupType: z
			.enum(['CLUSTER', 'COLLECTION'])
			.optional()
			.describe('The type of resources contained in the backup file.'),
		start: z
			.string()
			.optional()
			.describe('The time at which Zilliz Cloud starts to make this backup.'),
		end: z
			.string()
			.optional()
			.describe('The time at which Zilliz Cloud finishes making this backup.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('The number of records to be displayed per page.'),
		currentPage: z
			.number()
			.int()
			.optional()
			.describe('The page number to be displayed.'),
	}),
	'backups.get': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster that needs to be backed up.',
		),
		backupId: segment.describe('The ID of the backup in concern.'),
	}),
	'backups.create': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster that needs to be backed up.',
		),
		body: z.looseObject({
			backupType: z
				.enum(['CLUSTER', 'COLLECTION'])
				.describe('The type of the resources to be backed up.'),
			dbCollections: z
				.array(
					z.looseObject({
						dbName: z
							.string()
							.optional()
							.describe(
								'The name of the database containing the collections listed in the `collectionNames` field.',
							),
						collectionNames: z
							.array(z.string())
							.optional()
							.describe('The names of the collections to be backed up.'),
					}),
				)
				.optional()
				.describe(
					'The collections that need to be backed up. This is mandatory when the `backupType` is set to `COLLECTION`. Note that all collections listed in this field must belong to the same database; supply exactly one database entry with a non-empty `collectionNames` array.',
				),
			crossRegionCopies: z
				.array(
					z.looseObject({
						regionId: identifier
							.optional()
							.describe(
								'The ID of the target cloud region to which the backup will be copied.',
							),
						retentionDays: z
							.number()
							.int()
							.min(1)
							.max(30)
							.optional()
							.describe('Number of days cross-region backups are retained.'),
					}),
				)
				.optional()
				.describe(
					'The list of cloud regions to which the backup will be copied. Note that Zilliz Cloud will create a backup in the same region as the cluster by default, so you only need to specify the regions where you want to copy the backup to. Each entry in the list results in one copy of the permanent backup being created in the specified region.',
				),
		}),
	}),
	'backups.restoreCluster': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster that needs to be backed up.',
		),
		backupId: segment.describe('The ID of the backup in concern.'),
		body: z.looseObject({
			projectId: identifier.describe(
				'The ID of the project to which the restored cluster belongs. If the specified cluster in the path is not in the region bound to the project, the restoration will fail.',
			),
			clusterName: z.string().describe('The name of the restored cluster.'),
			cuSize: z
				.number()
				.int()
				.min(1)
				.max(1024)
				.describe('The CU size allocated to the restored cluster.'),
			collectionStatus: z
				.enum(['KEEP', 'RELEASE'])
				.optional()
				.describe(
					'The status of the collections in the restored cluster. Defaults to `RELEASE`.',
				),
			restoreVersionPolicy: z
				.enum(['LATEST', 'ORIGINAL'])
				.optional()
				.describe(
					'The policy to select the Milvus version for the restored cluster. Possible values are: <ul><li><b>LATEST</b>: Restores the cluster to the latest compatible GA Milvus version available.</li><li><b>ORIGINAL</b>: Restores the cluster to its original compatible Milvus version.</li></ul> Mutually exclusive with `version`.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'Description of the restored cluster. At most 255 characters.',
				),
			version: z
				.looseObject({
					milvusVersion: z
						.string()
						.describe('Milvus version family with x as the patch placeholder.'),
					channel: z
						.enum(['GA', 'PUBLIC_PREVIEW', 'ORIGIN'])
						.describe(
							'GA and PUBLIC_PREVIEW select the latest eligible patch in the major version and channel. ORIGIN restores the exact version recorded in the backup; its major version must match the backup. ORIGIN is available only for restore, subject to backup compatibility and the original-version restore window.',
						),
				})
				.optional()
				.describe(
					"Explicit version from the options for this backup and the source cluster's region. Mutually exclusive with restoreVersionPolicy. Omit to use the existing version policy behavior.",
				),
		}),
	}),
	'backups.restoreCollections': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster whose collection backup is in concern.',
		),
		backupId: segment.describe('The ID of the backup in concern.'),
		body: z.looseObject({
			destClusterId: identifier.describe(
				'The ID of the cluster to which the restored collection belongs.',
			),
			dbCollections: z
				.array(
					z.looseObject({
						dbName: z
							.string()
							.optional()
							.describe('The name of the source database.'),
						destDbName: z
							.string()
							.optional()
							.describe(
								'The name of the destination database to which the specified collections will be restored.',
							),
						collections: z
							.array(
								z.looseObject({
									collectionName: z
										.string()
										.optional()
										.describe('The name of the source collection to restore.'),
									destCollectionName: z
										.string()
										.optional()
										.describe('The name of the destination collection.'),
									destCollectionStatus: z
										.enum(['LOADED', 'UNLOADED'])
										.optional()
										.describe('The status of the destination collection.'),
								}),
							)
							.optional()
							.describe(
								'Currently, Zilliz Cloud restores only one collection at a time. Therefore, include only one collection name in the list. If this is left unspecified, all collections in the backup will be restored to the target cluster unloaded.',
							),
					}),
				)
				.optional()
				.describe('Databases and collections to restore.'),
		}),
	}),
	'backups.export': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster that needs to be backed up.',
		),
		backupId: segment.describe('The ID of the backup in concern.'),
		body: z
			.looseObject({
				integrationId: identifier
					.optional()
					.describe(
						'The ID of the integrated external storage that the backup files will be exported to. For how to integrate an AWS S3 block storage service into Zilliz Cloud, refer to the [documentation](https://docs.zilliz.com/docs/integrate-with-aws-s3). For how to obtain the integration ID, refer to the [documentation](https://docs.zilliz.com/docs/integrate-with-aws-s3#obtain-the-integration-id).',
					),
				directory: z
					.string()
					.optional()
					.describe(
						'The directory in the specified external storage where the backup files will be exported to.',
					),
			})
			.optional(),
	}),
	'backups.remove': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster whose backup is to be deleted.',
		),
		backupId: segment.describe('The ID of the backup to be deleted.'),
	}),
	'backups.getPolicy': z.strictObject({
		clusterId: segment.describe(
			'The ID of the cluster whose backup is in concern.',
		),
	}),
	'backups.setPolicy': z.strictObject({
		clusterId: segment.describe(
			'The ID of the target cluster whose backup is in concern.',
		),
		body: z.looseObject({
			frequency: z
				.string()
				.optional()
				.describe(
					'The week days on which the backup is performed. The value is a comma-separated list of numbers from 1 to 7, where 1 represents Monday and 7 represents Sunday.',
				),
			startTime: z
				.string()
				.optional()
				.describe(
					'The start time is a two-hour duration for the backup policy to execute in the format of HH:mm-HH:mm UTC time.',
				),
			retentionDays: z
				.number()
				.int()
				.min(1)
				.max(30)
				.optional()
				.describe('The number of days to retain the backup.'),
			enabled: z
				.boolean()
				.describe('Whether automatic backup is enabled or not.'),
			crossRegionCopies: z
				.array(
					z.looseObject({
						regionId: identifier
							.optional()
							.describe(
								'The ID of the target cloud region to which the backup will be copied. The region should be bound the to project to which the specified cluster belongs.',
							),
						retentionDays: z
							.number()
							.int()
							.min(1)
							.max(30)
							.optional()
							.describe(
								'The number of days to retain the cross-region backup.',
							),
					}),
				)
				.optional()
				.describe('The list of cross-region backup policies.'),
		}),
	}),
	'jobs.get': z.strictObject({
		jobId: segment.describe('The ID of the job that has been submitted.'),
	}),
	'globalClusters.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of records to include in each response.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The current page number.'),
	}),
	'globalClusters.get': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster to describe.'),
	}),
	'globalClusters.listRegions': z.strictObject({}),
	'globalClusters.getReplicationLag': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
	}),
	'globalClusters.create': z.strictObject({
		body: z.looseObject({
			globalClusterName: z.string().describe('Name of the global cluster.'),
			projectId: identifier.describe(
				'ID of the project that the global cluster belongs to.',
			),
			cuType: z
				.enum(['Performance-optimized', 'Capacity-optimized', 'Tiered-storage'])
				.describe(
					'Compute unit (CU) type of the global cluster. Members of a global cluster share the same CU type.',
				),
			cuSize: z
				.number()
				.int()
				.optional()
				.describe(
					'Compute unit (CU) size of the global cluster. Members of a global cluster share the same CU size. For members in a global cluster, the value can be `1` to `1,024`, and possible values can be 1, 2, 4, 8, 12, 16, 20, 24, 28, 32,...,64, 72, 80, 88,...,256, 272, 288, ...,1024.',
				),
			primaryCluster: z
				.looseObject({
					clusterName: z.string().describe('Name of the primary cluster.'),
					regionId: identifier.describe(
						'Region ID where the primary cluster is deployed. The region must be one of the applicable regions in the specified project.',
					),
					replica: z
						.number()
						.int()
						.optional()
						.describe('Number of replicas of the cluster.'),
				})
				.describe('Parameters for the primary cluster of the global cluster.'),
			secondaryClusters: z
				.array(
					z.looseObject({
						clusterName: z.string().describe('Name of a secondary cluster.'),
						regionId: identifier.describe(
							'Region ID where the secondary cluster is deployed. The region must be one of the applicable regions in the specified project, and must be different from the region where the primary cluster is deployed.',
						),
						replica: z
							.number()
							.int()
							.optional()
							.describe('Number of replicas of the cluster.'),
					}),
				)
				.describe(
					'Parameters for the secondary clusters of the global cluster. You can specify one or more secondary clusters.',
				),
			autoscaling: z
				.looseObject({
					cu: z
						.looseObject({
							min: z
								.number()
								.int()
								.optional()
								.describe('Minimum number of CUs.'),
							max: z
								.number()
								.int()
								.optional()
								.describe('Maximum number of CUs.'),
							schedules: z
								.array(
									z.looseObject({
										cron: z
											.string()
											.optional()
											.describe(
												'Cron expression defining when the schedule applies.',
											),
										target: z
											.number()
											.int()
											.optional()
											.describe(
												'Target value applied when the schedule fires.',
											),
										timezone: z
											.string()
											.optional()
											.describe('Timezone of the cron schedule.'),
									}),
								)
								.optional()
								.describe('Scheduled CU scaling targets.'),
						})
						.optional()
						.describe('CU autoscaling bounds and schedules.'),
					replica: z
						.looseObject({
							min: z
								.number()
								.int()
								.optional()
								.describe('Minimum number of replicas.'),
							max: z
								.number()
								.int()
								.optional()
								.describe('Maximum number of replicas.'),
							schedules: z
								.array(
									z.looseObject({
										cron: z
											.string()
											.optional()
											.describe(
												'Cron expression defining when the schedule applies.',
											),
										target: z
											.number()
											.int()
											.optional()
											.describe(
												'Target value applied when the schedule fires.',
											),
										timezone: z
											.string()
											.optional()
											.describe('Timezone of the cron schedule.'),
									}),
								)
								.optional()
								.describe('Scheduled replica scaling targets.'),
						})
						.optional()
						.describe('Replica autoscaling bounds and schedules.'),
				})
				.optional()
				.describe('Autoscaling configuration of the clusters.'),
		}),
	}),
	'globalClusters.convert': z.strictObject({
		body: z.looseObject({
			clusterId: identifier.describe(
				'Existing dedicated cluster ID to convert into the primary Global Cluster member.',
			),
			globalClusterName: z
				.string()
				.describe('New Global Cluster display name.'),
			secondaryClusters: z
				.array(
					z.looseObject({
						clusterName: z.string().describe('Secondary cluster display name.'),
						regionId: identifier.describe('Secondary cluster region ID.'),
					}),
				)
				.describe(
					'Secondary clusters to create as Global Cluster members. At least one item is required.',
				),
		}),
	}),
	'globalClusters.addSecondaries': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
		body: z.looseObject({
			secondaryClusters: z
				.array(
					z.looseObject({
						clusterName: z.string().describe('Secondary cluster display name.'),
						regionId: identifier.describe('Secondary cluster region ID.'),
					}),
				)
				.describe('Secondary clusters to add.'),
		}),
	}),
	'globalClusters.resize': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
		body: z.looseObject({
			cuSize: z
				.number()
				.int()
				.optional()
				.describe('Target CU size. Mutually exclusive with autoscaling.cu.'),
			autoscaling: z
				.looseObject({
					cu: z
						.looseObject({
							min: z
								.number()
								.int()
								.optional()
								.describe(
									'Minimum CU for dynamic scaling. Must be set together with max.',
								),
							max: z
								.number()
								.int()
								.optional()
								.describe(
									'Maximum CU for dynamic scaling. Must be set together with min.',
								),
							schedules: z
								.array(
									z.looseObject({
										cron: z
											.string()
											.describe('Cron expression for scheduled scaling.'),
										target: z
											.number()
											.int()
											.describe('Target CU size for the schedule.'),
										timezone: z
											.string()
											.optional()
											.describe('Time zone of the cron schedule.'),
									}),
								)
								.optional()
								.describe('Scheduled scaling rules.'),
						})
						.optional()
						.describe(
							'CU autoscaling policy. Configure either min and max for dynamic scaling, or schedules for scheduled scaling.',
						),
				})
				.optional()
				.describe('Autoscaling policy for the Global Cluster.'),
		}),
	}),
	'globalClusters.switchover': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
		body: z.looseObject({
			newPrimaryClusterId: identifier.describe(
				'ID of the secondary cluster to promote as the new primary cluster.',
			),
		}),
	}),
	'globalClusters.failover': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
		body: z.looseObject({
			newPrimaryClusterId: identifier.describe(
				'ID of the secondary cluster to promote as the new primary cluster.',
			),
		}),
	}),
	'globalClusters.removeEndpoint': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
	}),
	'globalClusters.removeMember': z.strictObject({
		globalClusterId: segment.describe('ID of the Global Cluster.'),
		clusterId: segment.describe(
			'Member cluster ID to delete. It can be either a primary or secondary member cluster ID.',
		),
	}),
	'onDemand.list': z.strictObject({
		projectId: identifier.describe(
			'The ID of the project to list clusters in. If not specified, the clusters in the default project will be listed.',
		),
		regionId: identifier.describe(
			'The ID of the cloud region to list clusters in. If not specified, the clusters in all regions will be listed.',
		),
	}),
	'onDemand.get': z.strictObject({
		clusterId: segment.describe('The ID of the cluster to describe.'),
	}),
	'onDemand.getStatus': z.strictObject({
		projectId: identifier.describe('The ID of the project.'),
		regionId: identifier.describe('The ID of the region.'),
	}),
	'onDemand.enable': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('The ID of the project.'),
			regionId: identifier.describe('The ID of the region.'),
		}),
	}),
	'onDemand.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe(
				'The ID of the project to create the cluster in.',
			),
			regionId: identifier.describe(
				'The ID of the cloud region to create the cluster in.',
			),
			cuSize: z
				.number()
				.int()
				.min(8)
				.describe(
					'The CU size to use for the cluster. Must be at least 8 and a multiple of 8.',
				),
			clusterName: z
				.string()
				.describe('The name of the cluster to create. At most 64 characters.'),
			description: z
				.string()
				.optional()
				.describe(
					'Description of the Lake-Search cluster. At most 255 characters.',
				),
			autoSuspend: z
				.union([z.string(), z.number()])
				.optional()
				.describe(
					'Auto-suspend idle window. The cluster will be automatically suspended if there is no request within the specified period. The value must be a duration string such as `60s`, `5m`, `1h`, or `10d`, and must be at least 60 seconds. Numeric JSON values are treated as seconds; for example, `300` means 5 minutes.',
				),
			keepWarm: z
				.looseObject({
					enabled: z
						.boolean()
						.describe('Whether the keep-warm schedule is enabled.'),
					schedules: z
						.array(
							z.looseObject({
								cron: z
									.string()
									.optional()
									.describe(
										'Cron expression defining when the schedule applies.',
									),
								target: z
									.number()
									.int()
									.optional()
									.describe('Target value applied when the schedule fires.'),
								timezone: z
									.string()
									.optional()
									.describe('Timezone of the cron schedule.'),
							}),
						)
						.max(10)
						.describe(
							'Complete replacement set of weekly keep-warm windows in the organization System Time Zone, at most 10 entries. An empty list removes the schedule on update.',
						),
				})
				.optional()
				.describe(
					'Optional keep-warm schedule saved right after the cluster is created. At least one schedule entry is required when present.',
				),
			maxQueryNodeCU: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Maximum CU count of query nodes. Must be at least 1.'),
			maxQueryNodeReplicas: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Maximum number of query node replicas. Must be at least 1.'),
		}),
	}),
	'onDemand.update': z.strictObject({
		clusterId: segment.describe('The ID of the Lake-Search cluster to update.'),
		body: z
			.looseObject({
				clusterName: z
					.string()
					.optional()
					.describe(
						'The new name of the cluster. The value cannot be an empty string.',
					),
				description: z
					.string()
					.optional()
					.describe(
						'The new description of the cluster. The value can be an empty string. At most 255 characters.',
					),
				autoSuspend: z
					.string()
					.optional()
					.describe(
						'Auto-suspend idle window. The value must use the `<number><s|m|h|d>` format, such as `60s`, `5m`, `1h`, or `10d`, and must be at least 60 seconds.',
					),
				cuSize: z
					.number()
					.int()
					.min(8)
					.optional()
					.describe(
						'New CU count of the Query Cluster. Must be a positive multiple of 8.',
					),
				keepWarm: z
					.looseObject({
						enabled: z
							.boolean()
							.describe('Whether the keep-warm schedule is enabled.'),
						schedules: z
							.array(
								z.looseObject({
									cron: z
										.string()
										.optional()
										.describe(
											'Cron expression defining when the schedule applies.',
										),
									target: z
										.number()
										.int()
										.optional()
										.describe('Target value applied when the schedule fires.'),
									timezone: z
										.string()
										.optional()
										.describe('Timezone of the cron schedule.'),
								}),
							)
							.max(10)
							.describe(
								'Complete replacement set of weekly keep-warm windows in the organization System Time Zone, at most 10 entries. An empty list removes the schedule on update.',
							),
					})
					.optional()
					.describe(
						'Optional keep-warm schedule replacement. Omit to leave the schedule unchanged; an empty schedules list removes it.',
					),
			})
			.optional(),
	}),
	'onDemand.remove': z.strictObject({
		clusterId: segment.describe('The ID of the cluster to describe.'),
	}),
	'volumes.list': z.strictObject({
		projectId: identifier
			.optional()
			.describe('The target project of this operation.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of records to include in each response.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The current page number.'),
		type: z
			.string()
			.optional()
			.describe(
				'The category of the volume. Valid values are `MANAGED` and `EXTERNAL`.',
			),
	}),
	'volumes.get': z.strictObject({
		volumeName: segment.describe('The name of the volume to describe.'),
	}),
	'volumes.listFiles': z.strictObject({
		volumeName: segment.describe('The name of the volume.'),
		prefix: z
			.string()
			.optional()
			.describe('Optional relative prefix to list under.'),
		continuationToken: z
			.string()
			.optional()
			.describe(
				'Continuation token returned by a previous truncated response.',
			),
	}),
	'volumes.getDownloadLink': z.strictObject({
		body: z.looseObject({
			volumeName: z
				.string()
				.describe('Name of the volume in the calling organization.'),
			relativePath: z
				.string()
				.describe('Object path relative to the volume root.'),
			expireSeconds: z
				.number()
				.int()
				.min(1)
				.max(43200)
				.optional()
				.describe('Requested URL lifetime in seconds.'),
		}),
	}),
	'volumes.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe(
				'The ID of the project to which the volume belongs.',
			),
			regionId: identifier.describe(
				'The ID of the region where the volume will be created. You can use [List Cloud Regions](/reference/list-cloud-regions-v2) to list available regions. The region should be bound to the specified project.',
			),
			volumeName: z.string().describe('The name of the volume to create.'),
			description: z
				.string()
				.optional()
				.describe('Description of the volume. At most 255 characters.'),
			type: z
				.enum(['MANAGED', 'EXTERNAL'])
				.optional()
				.describe(
					'The category of the volume. Valid values are `MANAGED` and `EXTERNAL`. Defaults to `MANAGED`.',
				),
			storageIntegrationId: identifier
				.optional()
				.describe(
					'The storage integration ID. Required when `type` is `EXTERNAL`.',
				),
			path: z
				.string()
				.optional()
				.describe(
					'The path prefix within the volume. Required when `type` is `EXTERNAL`.',
				),
		}),
	}),
	'volumes.update': z.strictObject({
		volumeName: segment.describe('The name of the volume to update.'),
		body: z.looseObject({
			description: z
				.string()
				.describe(
					'The new description of the volume. The value can be an empty string. At most 255 characters.',
				),
		}),
	}),
	'volumes.removeFiles': z.strictObject({
		volumeName: segment.describe('The name of the managed volume.'),
		prefix: z
			.string()
			.trim()
			.min(1)
			.describe(
				'Delete the files whose path starts with this, such as samples/.',
			),
		dir: z
			.boolean()
			.describe(
				'Set true to delete a directory prefix recursively; false deletes a single file.',
			),
	}),
	'volumes.remove': z.strictObject({
		volumeName: segment.describe('The name of an existing volume to delete.'),
	}),
	'storageIntegrations.list': z.strictObject({
		projectId: identifier.optional().describe('The ID of the project.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The current page number.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of records to include in each response.'),
	}),
	'storageIntegrations.get': z.strictObject({
		integrationId: segment.describe('The ID of the storage integration.'),
	}),
	'storageIntegrations.create': z.strictObject({
		body: z
			.union([
				z.looseObject({
					projectId: identifier.optional().describe('The ID of the project.'),
					name: z.string().describe('The name of the storage integration.'),
					description: z
						.string()
						.optional()
						.describe('A description of the storage integration.'),
					regionId: identifier
						.optional()
						.describe(
							'The ID of the region. The server uses this field to derive the cloud provider.',
						),
					bucketName: z
						.string()
						.describe(
							'The bucket, container, or storage name. For Azure Blob Storage, this is the container name.',
						),
					externalCred: z
						.looseObject({
							roleArn: z.string().optional().describe('The AWS IAM role ARN.'),
							externalId: identifier
								.optional()
								.describe('The external ID for AWS role assumption.'),
							accountName: z
								.string()
								.optional()
								.describe('The Azure storage account name.'),
							clientId: identifier
								.optional()
								.describe('The Azure federated identity client ID.'),
							tenantId: identifier.optional().describe('The Azure tenant ID.'),
							gcpProjectId: identifier
								.optional()
								.describe('The customer GCP project ID.'),
							serviceAccountEmail: z
								.string()
								.optional()
								.describe(
									'The customer-created GCP service account email that grants bucket access.',
								),
						})
						.optional()
						.describe('Provider-specific credential fields.'),
				}),
				z.looseObject({
					projectId: identifier.optional().describe('The ID of the project.'),
					name: z.string().describe('The name of the storage integration.'),
					description: z
						.string()
						.optional()
						.describe('A description of the storage integration.'),
					regionId: identifier
						.optional()
						.describe(
							'The ID of the region. The server uses this field to derive the cloud provider.',
						),
					bucketName: z
						.string()
						.describe(
							'The bucket, container, or storage name. For Azure Blob Storage, this is the container name.',
						),
					externalCred: z
						.looseObject({
							roleArn: z
								.string()
								.optional()
								.describe(
									'The AWS IAM role ARN or Alibaba Cloud RAM role ARN.',
								),
							externalId: identifier
								.optional()
								.describe(
									'The external ID for AWS or Alibaba Cloud role assumption.',
								),
							accountName: z
								.string()
								.optional()
								.describe('The Azure storage account name.'),
							clientId: identifier
								.optional()
								.describe('The Azure federated identity client ID.'),
							tenantId: identifier.optional().describe('The Azure tenant ID.'),
							gcpProjectId: identifier
								.optional()
								.describe('The customer GCP project ID.'),
							serviceAccountEmail: z
								.string()
								.optional()
								.describe(
									'The customer-created GCP service account email that grants bucket access.',
								),
						})
						.optional()
						.describe('Provider-specific credential fields.'),
				}),
				z.looseObject({
					projectId: identifier.optional().describe('The ID of the project.'),
					name: z.string().describe('The name of the storage integration.'),
					description: z
						.string()
						.optional()
						.describe('A description of the storage integration.'),
					regionId: identifier
						.optional()
						.describe(
							'The ID of the region. The server uses this field to derive the cloud provider.',
						),
					bucketName: z
						.string()
						.describe(
							'The bucket, container, or storage name. For Azure Blob Storage, this is the container name.',
						),
					externalCred: z
						.looseObject({
							roleArn: z
								.string()
								.optional()
								.describe(
									'The AWS IAM role ARN or Alibaba Cloud RAM role ARN.',
								),
							externalId: identifier
								.optional()
								.describe(
									'The external ID for AWS or Alibaba Cloud role assumption.',
								),
							accountName: z
								.string()
								.optional()
								.describe('The Azure storage account name.'),
							clientId: identifier
								.optional()
								.describe('The Azure federated identity client ID.'),
							tenantId: identifier
								.optional()
								.describe('The Azure federated identity tenant ID.'),
							gcpProjectId: identifier
								.optional()
								.describe('The customer GCP project ID.'),
							serviceAccountEmail: z
								.string()
								.optional()
								.describe(
									'The customer-created GCP service account email that grants bucket access.',
								),
						})
						.optional()
						.describe('Provider-specific credential fields.'),
				}),
			])
			.optional(),
	}),
	'storageIntegrations.validate': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('The ID of the project.'),
			regionId: identifier.describe(
				'The ID of the region. The server uses this field to derive the cloud provider.',
			),
			bucketName: z
				.string()
				.describe('The bucket, container, or storage name to validate.'),
			externalCred: z
				.looseObject({
					roleArn: z
						.string()
						.optional()
						.describe('The AWS IAM role ARN or Alibaba Cloud RAM role ARN.'),
					externalId: identifier
						.optional()
						.describe(
							'The external ID for AWS or Alibaba Cloud role assumption.',
						),
					accountName: z
						.string()
						.optional()
						.describe('The Azure storage account name.'),
					clientId: identifier
						.optional()
						.describe('The Azure federated identity client ID.'),
					tenantId: identifier.optional().describe('The Azure tenant ID.'),
					gcpProjectId: identifier
						.optional()
						.describe('The customer GCP project ID.'),
					serviceAccountEmail: z
						.string()
						.optional()
						.describe(
							'The customer-created GCP service account email that grants bucket access.',
						),
				})
				.optional()
				.describe('Provider-specific credential fields.'),
		}),
	}),
	'storageIntegrations.remove': z.strictObject({
		integrationId: segment.describe('The ID of the storage integration.'),
	}),
	'modelIntegrations.list': z.strictObject({
		projectId: identifier.describe('Target project ID.'),
		provider: z
			.string()
			.optional()
			.describe(
				'Optional provider filter (openai, cohere, voyageai, siliconflow, or huggingface).',
			),
		currentPage: z.number().int().min(1).describe('1-based page number.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Maximum number of items per page (1 to 100).'),
	}),
	'modelIntegrations.get': z.strictObject({
		integrationId: segment.describe('ID of the model integration.'),
	}),
	'modelIntegrations.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('Target project ID.'),
			name: z.string().describe('Display name of the model integration.'),
			description: z
				.string()
				.optional()
				.describe('Optional description of the model integration.'),
			provider: z
				.enum([
					'openai',
					'cohere',
					'voyageai',
					'siliconflow',
					'azure_openai',
					'bedrock',
					'vertexai',
					'TEI',
					'dashscope',
					'zilliz',
					'huggingface',
					'unknown',
				])
				.describe(
					'Model provider identifier (openai, cohere, voyageai, siliconflow, or huggingface).',
				),
			config: z
				.looseObject({
					apiKey: z
						.string()
						.optional()
						.describe(
							'Provider API key or access token. Always masked in responses.',
						),
					hfProvider: z
						.string()
						.optional()
						.describe(
							'Hugging Face inference provider name (applicable only when provider is huggingface).',
						),
				})
				.describe(
					'Provider-specific credentials and settings for a model integration.',
				),
		}),
	}),
	'modelIntegrations.update': z.strictObject({
		integrationId: segment.describe('ID of the model integration to update.'),
		body: z.looseObject({
			name: z
				.string()
				.optional()
				.describe('Updated display name of the model integration.'),
			description: z
				.string()
				.optional()
				.describe('Updated description of the model integration.'),
			config: z
				.looseObject({
					apiKey: z
						.string()
						.optional()
						.describe(
							'Provider API key or access token. Always masked in responses.',
						),
					hfProvider: z
						.string()
						.optional()
						.describe(
							'Hugging Face inference provider name (applicable only when provider is huggingface).',
						),
				})
				.optional()
				.describe(
					'Provider-specific credentials and settings for a model integration.',
				),
		}),
	}),
	'modelIntegrations.validate': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('Target project ID.'),
			provider: z
				.enum([
					'openai',
					'cohere',
					'voyageai',
					'siliconflow',
					'azure_openai',
					'bedrock',
					'vertexai',
					'TEI',
					'dashscope',
					'zilliz',
					'huggingface',
					'unknown',
				])
				.describe(
					'Model provider identifier (openai, cohere, voyageai, siliconflow, or huggingface).',
				),
			config: z
				.looseObject({
					apiKey: z
						.string()
						.optional()
						.describe(
							'Provider API key or access token. Always masked in responses.',
						),
					hfProvider: z
						.string()
						.optional()
						.describe(
							'Hugging Face inference provider name (applicable only when provider is huggingface).',
						),
				})
				.describe(
					'Provider-specific credentials and settings for a model integration.',
				),
		}),
	}),
	'modelIntegrations.remove': z.strictObject({
		integrationId: segment.describe('ID of the model integration to delete.'),
	}),
	'encryptionKeys.list': z.strictObject({
		projectId: identifier.describe('Project ID.'),
		regionId: identifier.optional().describe('Optional region filter.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.describe('Page number, starting at 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Maximum records per page.'),
	}),
	'encryptionKeys.get': z.strictObject({
		integrationId: segment.describe(
			'ID of the key configuration. Use the integrationId returned by Create or List.',
		),
	}),
	'encryptionKeys.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('Project ID.'),
			regionId: identifier.describe(
				'Region ID, for example aws-us-west-2, gcp-us-west1, or az-westus3.',
			),
			keyIdentifier: z
				.string()
				.describe(
					'Cloud KMS key identifier of the key to register. The key must belong to the request region: AWS — a key ARN whose region and partition match (alias ARNs are not supported); GCP — a versionless CryptoKey resource name in the same region; Azure — a versionless Key Vault Key URL.',
				),
			externalCred: z
				.looseObject({
					roleArn: z
						.string()
						.optional()
						.describe('AWS IAM role ARN. Required for AWS regions.'),
					externalId: identifier
						.optional()
						.describe(
							"AWS External ID assigned to this project, or an existing project CMEK role's External ID. Optional for AWS regions; omit it to reuse the project's stable External ID.",
						),
					gcpProjectId: identifier
						.optional()
						.describe(
							'GCP project ID of the CMEK service account returned by authorizationMaterials. Required for GCP regions.',
						),
					serviceAccountEmail: z
						.string()
						.optional()
						.describe(
							'CMEK service account email returned as googleCloudServiceAccount by authorizationMaterials. Required for GCP regions.',
						),
					clientId: identifier
						.optional()
						.describe(
							'Azure application or managed identity client ID (UUID format). Required for Azure regions.',
						),
					tenantId: identifier
						.optional()
						.describe(
							'Tenant ID of the Azure directory (UUID format). Required for Azure regions.',
						),
				})
				.describe(
					"Cloud-specific credentials of the key's cloud. Supply only the fields of that cloud — credentials from different clouds cannot be mixed. Required fields: AWS — roleArn (externalId optional); GCP — gcpProjectId and serviceAccountEmail; Azure — clientId and tenantId.",
				),
		}),
	}),
	'encryptionKeys.validate': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe('Project ID.'),
			regionId: identifier.describe(
				'Region ID, for example aws-us-west-2, gcp-us-west1, or az-westus3.',
			),
			keyIdentifier: z
				.string()
				.describe(
					'Cloud KMS key identifier of the key to register. The key must belong to the request region: AWS — a key ARN whose region and partition match (alias ARNs are not supported); GCP — a versionless CryptoKey resource name in the same region; Azure — a versionless Key Vault Key URL.',
				),
			externalCred: z
				.looseObject({
					roleArn: z
						.string()
						.optional()
						.describe('AWS IAM role ARN. Required for AWS regions.'),
					externalId: identifier
						.optional()
						.describe(
							"AWS External ID assigned to this project, or an existing project CMEK role's External ID. Optional for AWS regions; omit it to reuse the project's stable External ID.",
						),
					gcpProjectId: identifier
						.optional()
						.describe(
							'GCP project ID of the CMEK service account returned by authorizationMaterials. Required for GCP regions.',
						),
					serviceAccountEmail: z
						.string()
						.optional()
						.describe(
							'CMEK service account email returned as googleCloudServiceAccount by authorizationMaterials. Required for GCP regions.',
						),
					clientId: identifier
						.optional()
						.describe(
							'Azure application or managed identity client ID (UUID format). Required for Azure regions.',
						),
					tenantId: identifier
						.optional()
						.describe(
							'Tenant ID of the Azure directory (UUID format). Required for Azure regions.',
						),
				})
				.describe(
					"Cloud-specific credentials of the key's cloud. Supply only the fields of that cloud — credentials from different clouds cannot be mixed. Required fields: AWS — roleArn (externalId optional); GCP — gcpProjectId and serviceAccountEmail; Azure — clientId and tenantId.",
				),
		}),
	}),
	'encryptionKeys.remove': z.strictObject({
		integrationId: segment.describe(
			'ID of the key configuration. Use the integrationId returned by Create or List.',
		),
	}),
	'alertRules.list': z.strictObject({
		projectId: identifier
			.optional()
			.describe('The ID of the project to which the alert rules belong.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of items to return in each page.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The page number to return.'),
	}),
	// Open JSON in config: the API leaves the shape to the customer or does not document it.
	'alertRules.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier.describe(
				'The ID of the project to which the alert rule belongs.',
			),
			ruleName: z
				.string()
				.optional()
				.describe(
					'The name of the alert rule. Defaults to the metric display name when omitted.',
				),
			level: z
				.enum(['WARNING', 'CRITICAL'])
				.describe('The level of the alert rule.'),
			metricName: z
				.string()
				.describe('The name of the metric that the alert rule monitors.'),
			threshold: z
				.string()
				.optional()
				.describe('The threshold value of the alert rule.'),
			windowSize: z
				.string()
				.optional()
				.describe('The time window for the alert rule in minutes.'),
			enabled: z
				.boolean()
				.describe('Indicates whether the alert rule is enabled.'),
			sendResolved: z
				.boolean()
				.describe(
					'Indicates whether to send notifications when the alert rule is resolved.',
				),
			actions: z
				.array(
					z.looseObject({
						type: z
							.enum([
								'NOTIFY_ORG',
								'EMAIL',
								'SMS',
								'PAGERDUTY',
								'OPSGENIE',
								'SLACK',
								'WECOM',
								'DINGTALK',
								'LARK',
								'WEBHOOK',
							])
							.describe('The type of the action.'),
						config: z
							.record(z.string(), z.json())
							.describe('The configuration for the action.'),
					}),
				)
				.describe('The actions to take when the alert rule is triggered.'),
			comparisonMethod: z
				.enum([
					'GREATER_THAN',
					'LESS_THAN',
					'GREATER_THAN_OR_EQUAL',
					'LESS_THAN_OR_EQUAL',
					'EQUAL',
				])
				.describe('The comparison operator used in the alert rule.'),
			targetInstanceIds: z
				.array(z.string())
				.optional()
				.describe('The IDs of the clusters to which the alert rule applies.'),
			metricUnit: z
				.string()
				.optional()
				.describe('The unit of the metric (e.g., "bytes", "percent").'),
			repeatIntervalSeconds: z
				.number()
				.int()
				.optional()
				.describe(
					'The minimum interval in seconds between repeated alert notifications.',
				),
		}),
	}),
	// Open JSON in config: the API leaves the shape to the customer or does not document it.
	'alertRules.replace': z.strictObject({
		alertRuleId: segment.describe('The ID of the alert rule to update.'),
		body: z.looseObject({
			ruleName: z
				.string()
				.optional()
				.describe(
					'The name of the alert rule. Defaults to the metric display name when omitted.',
				),
			level: z
				.enum(['WARNING', 'CRITICAL'])
				.describe('The level of the alert rule.'),
			metricName: z
				.string()
				.describe('The name of the metric that the alert rule monitors.'),
			threshold: z
				.string()
				.optional()
				.describe('The threshold value of the alert rule.'),
			windowSize: z
				.string()
				.optional()
				.describe('The time window for the alert rule in minutes.'),
			enabled: z
				.boolean()
				.describe('Indicates whether the alert rule is enabled.'),
			sendResolved: z
				.boolean()
				.describe(
					'Indicates whether to send notifications when the alert rule is resolved.',
				),
			actions: z
				.array(
					z.looseObject({
						type: z
							.enum([
								'NOTIFY_ORG',
								'EMAIL',
								'SMS',
								'PAGERDUTY',
								'OPSGENIE',
								'SLACK',
								'WECOM',
								'DINGTALK',
								'LARK',
								'WEBHOOK',
							])
							.describe('The type of the action.'),
						config: z
							.record(z.string(), z.json())
							.describe('The configuration for the action.'),
					}),
				)
				.describe('The actions to take when the alert rule is triggered.'),
			comparisonMethod: z
				.enum([
					'GREATER_THAN',
					'LESS_THAN',
					'GREATER_THAN_OR_EQUAL',
					'LESS_THAN_OR_EQUAL',
					'EQUAL',
				])
				.describe('The comparison operator used in the alert rule.'),
			targetInstanceIds: z
				.array(z.string())
				.optional()
				.describe('The IDs of the clusters to which the alert rule applies.'),
			repeatIntervalSeconds: z
				.number()
				.int()
				.optional()
				.describe(
					'The minimum interval in seconds between repeated alert notifications.',
				),
		}),
	}),
	'alertRules.remove': z.strictObject({
		alertRuleId: segment.describe('The ID of the alert rule to delete.'),
	}),
	'invoices.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The number of items to return in each page.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The page number to return.'),
	}),
	'invoices.get': z.strictObject({
		invoiceId: segment.describe('The ID of the invoice to describe.'),
	}),
	'invoices.download': z.strictObject({
		invoiceId: segment.describe(
			'The ID of the invoice whose PDF is to be downloaded.',
		),
	}),
	'invoices.queryUsage': z.strictObject({
		body: z.looseObject({
			start: dateTime
				.optional()
				.describe(
					"The start of the query period, in RFC 3339 format (for example, `2026-09-16T00:00:00Z`). Must be midnight UTC. A non-UTC offset is converted to UTC first, which shifts the day. A start that is not midnight UTC silently returns that day's bucket with an empty `items` array and a `total` of `0`.",
				),
			end: dateTime
				.optional()
				.describe(
					'The end of the query period, in RFC 3339 format (for example, `2026-09-17T00:00:00Z`). The end date is inclusive: setting `end` equal to `start` returns a single daily bucket.',
				),
		}),
	}),
	'privateEndpoints.listServices': z.strictObject({
		projectId: identifier
			.optional()
			.describe('The ID of a project used to scope the available services.'),
		regionId: identifier
			.optional()
			.describe('The ID of a cloud region used to filter the services.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of items to return per page. Values outside 1 to 100 use the default value of 10.',
			),
	}),
	'privateEndpoints.list': z.strictObject({
		projectId: segment.describe('The ID of the project.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of items to return per page. Values outside 1 to 100 use the default value of 10.',
			),
	}),
	'privateEndpoints.create': z.strictObject({
		projectId: segment.describe('The ID of the project.'),
		body: z.looseObject({
			regionId: identifier.describe(
				'The ID of the cloud region in which to create the private endpoint.',
			),
			endpointId: identifier.describe(
				'The VPC endpoint ID provided by the cloud provider.',
			),
			gcpProjectId: identifier
				.optional()
				.describe(
					'The Google Cloud project ID. This field is required for Google Cloud regions.',
				),
		}),
	}),
	'privateEndpoints.allowAccount': z.strictObject({
		projectId: segment.describe('The ID of the project.'),
		body: z.looseObject({
			regionId: identifier.describe('The cloud region ID.'),
			outerUserId: identifier.describe(
				'The external cloud account identifier, such as an Azure subscription ID or an Alibaba Cloud account ID.',
			),
		}),
	}),
	'privateEndpoints.remove': z.strictObject({
		projectId: segment.describe('The ID of the project.'),
		endpointId: segment.describe('The ID of the private endpoint.'),
		regionId: identifier.describe(
			'The ID of the cloud region that contains the private endpoint.',
		),
		gcpProjectId: identifier
			.optional()
			.describe(
				'The Google Cloud project ID owning the Private Service Connect endpoint. Required only for GCP private endpoints.',
			),
	}),
	'access.getIdentity': z.strictObject({}),
	'access.findMember': z.strictObject({
		email: z.string().optional().describe('The member email address.'),
		userId: identifier.optional().describe('The member user ID.'),
	}),
	'access.listMemberRoles': z.strictObject({
		userId: segment.describe('Organization member user ID.'),
	}),
	'access.grantMemberRole': z.strictObject({
		userId: segment.describe('Organization member user ID.'),
		roleId: segment.describe('ACL role ID to assign.'),
		projectId: identifier
			.optional()
			.describe('Target project ID (required for pre-defined project roles).'),
	}),
	'access.revokeMemberRole': z.strictObject({
		userId: segment.describe('Organization member user ID.'),
		roleId: segment.describe('ACL role ID to revoke.'),
		projectId: identifier
			.optional()
			.describe('Target project ID (required for pre-defined project roles).'),
	}),
	'access.listGroups': z.strictObject({
		groupName: z
			.string()
			.optional()
			.describe('A substring to match against group display names.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of items to return per page.'),
	}),
	'access.listGroupMembers': z.strictObject({
		groupId: segment.describe('The SCIM group ID.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of items to return per page.'),
	}),
	'access.listGroupRoles': z.strictObject({
		groupId: segment.describe('The SCIM group ID.'),
	}),
	'access.grantGroupRole': z.strictObject({
		groupId: segment.describe('The SCIM group ID.'),
		roleId: segment.describe('The role ID.'),
		projectId: identifier
			.optional()
			.describe('Required when granting a predefined project role.'),
	}),
	'access.revokeGroupRole': z.strictObject({
		groupId: segment.describe('The SCIM group ID.'),
		roleId: segment.describe('The role ID.'),
		projectId: identifier
			.optional()
			.describe('Required when revoking a predefined project role.'),
	}),
	'cloudRoles.list': z.strictObject({
		roleType: z
			.enum(['org', 'project'])
			.describe('The role scope to filter by: `org` or `project`.'),
		projectId: identifier
			.optional()
			.describe(
				'The project ID used to filter roles. Required when `roleType` is `project`.',
			),
		currentPage: z
			.number()
			.int()
			.min(1)
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of items to return per page.'),
	}),
	'cloudRoles.get': z.strictObject({
		roleId: segment.describe('The role ID.'),
	}),
	'cloudRoles.listPrincipals': z.strictObject({
		roleId: segment.describe('The role ID.'),
		projectId: identifier
			.optional()
			.describe('The project boundary for a predefined project role.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.describe('The page number to return. The first page is 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of items to return per page.'),
	}),
	'cloudRoles.create': z.strictObject({
		body: z.looseObject({
			projectId: identifier
				.optional()
				.describe(
					'The project ID for a project-scoped role. Omit this field for an organization-scoped role.',
				),
			roleName: z
				.string()
				.describe('The unique role display name within its scope.'),
			description: z
				.string()
				.optional()
				.describe('The optional role description.'),
			policies: z
				.array(
					z.looseObject({
						resourceType: z
							.string()
							.optional()
							.describe(
								'The second-level resource the statement targets. Organization-level types: `org_member`, `group`, `service_account`, `org_role`, `project_role`, `project`, `billing`, `authentication`, `org_control_ops`, `recovery`.',
							),
						scope: z
							.record(z.string(), z.string())
							.optional()
							.describe('Reserved for future use. Omit this field.'),
						resources: z
							.array(z.string())
							.optional()
							.describe(
								"Which instances the statement covers: `*` for all, or explicit ids (validated against the role's project). Required on `serving_cluster`, `on_demand_cluster`, `volume`, `serving_cluster_data`, `volume_data`, `storage_integration`, `model_provider_integration`, `kms_integration` and `datadog_integration`, unless the statement's only privilege is `create`.",
							),
						privileges: z
							.array(z.string())
							.optional()
							.describe(
								'Atomic privileges on that resource, e.g. `["view", "create"]`.',
							),
					}),
				)
				.min(1)
				.describe('The policy statements assigned to the role.'),
		}),
	}),
	'cloudRoles.replace': z.strictObject({
		roleId: segment.describe('The role ID.'),
		body: z.looseObject({
			projectId: identifier
				.optional()
				.describe('The project boundary assertion for a project-scoped role.'),
			roleName: z
				.string()
				.optional()
				.describe('The replacement role display name.'),
			description: z
				.string()
				.optional()
				.describe(
					'The replacement description. Send an empty string to clear it.',
				),
			policies: z
				.array(
					z.looseObject({
						resourceType: z
							.string()
							.optional()
							.describe(
								'The second-level resource the statement targets. Organization-level types: `org_member`, `group`, `service_account`, `org_role`, `project_role`, `project`, `billing`, `authentication`, `org_control_ops`, `recovery`.',
							),
						scope: z
							.record(z.string(), z.string())
							.optional()
							.describe('Reserved for future use. Omit this field.'),
						resources: z
							.array(z.string())
							.optional()
							.describe(
								"Which instances the statement covers: `*` for all, or explicit ids (validated against the role's project). Required on `serving_cluster`, `on_demand_cluster`, `volume`, `serving_cluster_data`, `volume_data`, `storage_integration`, `model_provider_integration`, `kms_integration` and `datadog_integration`, unless the statement's only privilege is `create`.",
							),
						privileges: z
							.array(z.string())
							.optional()
							.describe(
								'Atomic privileges on that resource, e.g. `["view", "create"]`.',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The complete replacement policy set. An empty array is rejected.',
				),
		}),
	}),
	'cloudRoles.remove': z.strictObject({
		roleId: segment.describe('The role ID.'),
	}),
	'serviceAccounts.list': z.strictObject({
		serviceAccountId: identifier
			.optional()
			.describe(
				'Filter by service account ID substring. Combined with name using AND.',
			),
		projectId: identifier
			.optional()
			.describe(
				'Assigned project ID. Includes assigned organization SAs and project local SAs.',
			),
		status: z
			.enum(['active', 'disable'])
			.optional()
			.describe('Service account status.'),
		currentPage: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('Page number, starting at 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page.'),
		name: z.string().optional().describe('Filter by name substring.'),
	}),
	'serviceAccounts.get': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
	}),
	'serviceAccounts.create': z.strictObject({
		body: z.looseObject({
			name: z
				.string()
				.describe('Service account name, unique within the organization.'),
			description: z
				.string()
				.optional()
				.describe('Description. At most 255 characters.'),
			orgRoleId: identifier
				.optional()
				.describe(
					'Predefined Billing Admin or Org Owner role ID (a nonblank string). Supply exactly one of orgRoleId and projectAssignments; omit the other field. Empty strings, arrays and null are rejected.',
				),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: identifier.describe('Project ID.'),
						projectRoleIds: z
							.array(z.string())
							.optional()
							.describe(
								'Role IDs for this project. An empty array grants no roles.',
							),
					}),
				)
				.optional()
				.describe(
					'Initial project assignments and roles. Supply exactly one of projectAssignments and orgRoleId; omit the other field. An empty array creates no assignments. Multiple projects are allowed.',
				),
		}),
	}),
	'serviceAccounts.createInProject': z.strictObject({
		projectId: segment.describe('Creation project ID.'),
		body: z.looseObject({
			name: z.string().describe('Service account name.'),
			description: z.string().optional().describe('Description.'),
			projectRoleIds: z
				.array(z.string())
				.optional()
				.describe(
					'Initial roles in this project. Omitted or empty means no roles; null is not allowed.',
				),
		}),
	}),
	'serviceAccounts.update': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		body: z.looseObject({
			name: z.string().optional().describe('Name. At most 128 characters.'),
			description: z
				.string()
				.optional()
				.describe('Description. At most 255 characters.'),
			status: z
				.enum(['active', 'disable'])
				.optional()
				.describe(
					'Global SA status. Disabling makes all associated keys unusable; enabling restores only valid keys.',
				),
		}),
	}),
	'serviceAccounts.replaceAccess': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		body: z.looseObject({
			orgRoleId: identifier
				.optional()
				.describe(
					'Predefined Billing Admin or Org Owner role ID. Clears all project access and roles.',
				),
			projectAssignments: z
				.array(
					z.looseObject({
						projectRoleIds: z
							.array(z.string())
							.describe(
								'Complete replacement project role IDs. Surrounding whitespace is trimmed before validation. [] clears roles and retains access.',
							),
						projectId: identifier.describe(
							'Project ID in the current organization; it need not already be assigned. Surrounding whitespace is trimmed before validation.',
						),
					}),
				)
				.optional()
				.describe(
					'Complete desired project assignments and roles. Clears all organization roles. [] clears all access.',
				),
		}),
	}),
	'serviceAccounts.assignProject': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		projectId: segment.describe('Project ID.'),
		body: z.looseObject({
			projectRoleIds: z
				.array(z.string())
				.optional()
				.describe('Role IDs for this project. An empty array grants no roles.'),
		}),
	}),
	'serviceAccounts.updateProjectRoles': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		projectId: segment.describe('Already assigned project ID.'),
		body: z.looseObject({
			projectRoleIds: z
				.array(z.string())
				.describe(
					'Complete replacement project role IDs. Surrounding whitespace is trimmed before validation. [] clears roles and retains access.',
				),
		}),
	}),
	'serviceAccounts.unassignProject': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		projectId: segment.describe('Project ID.'),
	}),
	'serviceAccounts.remove': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
	}),
	'serviceAccounts.listKeys': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		apiKeyId: identifier
			.optional()
			.describe(
				'Filter by API key ID substring. Combined with name using AND.',
			),
		currentPage: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('Page number, starting at 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page.'),
		name: z.string().optional().describe('Filter by name substring.'),
	}),
	'serviceAccounts.getKey': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		apiKeyId: segment.describe('API key ID.'),
	}),
	'serviceAccounts.createKey': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		body: z.looseObject({
			name: z.string().describe('Name. At most 128 characters.'),
			description: z
				.string()
				.optional()
				.describe('Description. At most 255 characters.'),
			expireDays: z
				.number()
				.int()
				.min(1)
				.max(730)
				.describe('Validity in days from creation. Each day is 24 hours.'),
		}),
	}),
	'serviceAccounts.updateKey': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		apiKeyId: segment.describe('API key ID.'),
		body: z.looseObject({
			name: z.string().optional().describe('Name. At most 128 characters.'),
			description: z
				.string()
				.optional()
				.describe('Description. At most 255 characters.'),
		}),
	}),
	'serviceAccounts.removeKey': z.strictObject({
		serviceAccountId: segment.describe('Service account ID.'),
		apiKeyId: segment.describe('API key ID.'),
	}),
	'batchJobs.list': z.strictObject({
		type: z
			.enum(['SPARK'])
			.describe('The job type. Currently only `SPARK` is supported.'),
		regionId: identifier.describe(
			'The cloud region whose Spark batch jobs you want to list.',
		),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of jobs per page. The default value is 20 and the maximum value is 100.',
			),
		createdAfter: dateTime
			.optional()
			.describe('Optional ISO-8601 UTC lower bound on job creation time.'),
		createdBefore: dateTime
			.optional()
			.describe('Optional ISO-8601 UTC upper bound on job creation time.'),
		pageToken: z
			.string()
			.optional()
			.describe(
				'Opaque cursor returned by the previous page. Omit it for the first page.',
			),
		status: z
			.string()
			.optional()
			.describe('Optional Spark batch job status filter.'),
	}),
	'batchJobs.get': z.strictObject({
		projectId: segment.describe('The project ID.'),
		jobId: segment.describe('The batch job ID.'),
	}),
	'batchJobs.listLogs': z.strictObject({
		projectId: segment.describe('Target project ID.'),
		jobId: segment.describe('Spark batch job ID.'),
		start: z
			.number()
			.int()
			.optional()
			.describe('Optional start timestamp in UTC epoch milliseconds.'),
		end: z
			.number()
			.int()
			.optional()
			.describe('Optional end timestamp in UTC epoch milliseconds.'),
		keyword: z
			.string()
			.optional()
			.describe('Optional substring filter applied to log lines.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Maximum number of log lines to return (1 to 1000, default 200).',
			),
	}),
	'batchJobs.cancel': z.strictObject({
		projectId: segment.describe('The project ID.'),
		jobId: segment.describe('The batch job ID.'),
	}),
	'batchJobs.dedupeByKey': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			description: z.string().optional().describe('The job description.'),
			regionId: identifier.describe('The cloud region ID.'),
			input: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			output: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			resourceSize: z
				.string()
				.optional()
				.describe('The resource size for the job.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
			primaryKeyField: z.string().describe('The primary key field.'),
			keepBy: z
				.string()
				.optional()
				.describe(
					'Which duplicate record to keep, as `<column>:min` or `<column>:max` (for example, `createdAt:max`).',
				),
		}),
	}),
	'batchJobs.dedupeByVector': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			description: z.string().optional().describe('The job description.'),
			regionId: identifier.describe('The cloud region ID.'),
			input: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			output: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			resourceSize: z
				.string()
				.optional()
				.describe('The resource size for the job.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
			primaryKeyField: z.string().optional().describe('The primary key field.'),
			vectorField: z.string().describe('The vector field.'),
			keepBy: z
				.string()
				.optional()
				.describe(
					'Which duplicate record to keep, as `<column>:min` or `<column>:max` (for example, `createdAt:max`).',
				),
			metric: z
				.string()
				.describe('The distance metric: `cosine` or `l2`. Such as cosine, l2.'),
			similarityThreshold: z
				.number()
				.optional()
				.describe('The similarity threshold.'),
			outputMode: z
				.string()
				.optional()
				.describe(
					'The output mode: `map` or `deduped_rows`. Such as map, deduped_rows.',
				),
			targetDedupRate: z.number().optional().describe('The target dedup rate.'),
		}),
	}),
	'batchJobs.cluster': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			description: z.string().optional().describe('The job description.'),
			regionId: identifier.describe('The cloud region ID.'),
			input: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			output: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			resourceSize: z
				.string()
				.optional()
				.describe('The resource size for the job.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
			primaryKeyField: z.string().optional().describe('The primary key field.'),
			vectorField: z.string().describe('The vector field.'),
			metric: z
				.string()
				.describe('The distance metric: `cosine` or `l2`. Such as cosine, l2.'),
			numClusters: z
				.number()
				.int()
				.min(1)
				.describe('The number of clusters. Must be a positive integer.'),
		}),
	}),
	'batchJobs.exactSearch': z.strictObject({
		projectId: segment.describe('Project containing every input and output.'),
		body: z.looseObject({
			description: z
				.string()
				.optional()
				.describe('Job description; at most 4096 UTF-8 bytes.'),
			regionId: identifier.describe(
				'Region shared by all inputs, output and the job.',
			),
			input: z
				.looseObject({
					type: z
						.enum(['collection', 'volume'])
						.describe(
							'Base source type. Pass only the fields belonging to this type.',
						),
					volumeName: z
						.string()
						.optional()
						.describe(
							'Required for volume input; forbidden for collection input.',
						),
					primaryKeyField: z
						.string()
						.optional()
						.describe(
							'Required only for Volume input: non-null int64 or string ID column. Collection uses its snapshot primary key. At most 256 UTF-8 bytes.',
						),
					vectorField: z
						.string()
						.describe(
							'Top-level base vector column. Parquet requires array<float32>; JSON numeric arrays are converted to float32. At most 256 UTF-8 bytes.',
						),
					paths: z.array(z.string()).min(1).max(100).optional(),
					format: z
						.enum(['parquet', 'json'])
						.optional()
						.describe('Volume file format; omitted for collection input.'),
					clusterId: identifier
						.optional()
						.describe(
							'Required for collection input. Uses the existing Backfill read/write permission check.',
						),
					dbName: z
						.string()
						.optional()
						.describe(
							'Required for collection input; pass default for the default database.',
						),
					collectionName: z
						.string()
						.optional()
						.describe(
							'Required for collection input: an ordinary Milvus Collection.',
						),
					snapshotName: z
						.string()
						.optional()
						.describe(
							'Existing snapshot name. If omitted, Cloud creates and releases a job-owned snapshot. Customer snapshots are never deleted. At most 256 UTF-8 bytes.',
						),
				})
				.describe('Mutually exclusive Collection or Volume input.'),
			output: z
				.looseObject({
					type: z.enum(['volume']).describe('Output resource type.'),
					volumeName: z
						.string()
						.describe('Result Volume name. Requires write access.'),
					path: z
						.string()
						.describe(
							'One unused relative directory ending in /; at most 2048 UTF-8 bytes. Must not overlap base or query inputs.',
						),
					format: z
						.enum(['parquet'])
						.optional()
						.describe('Result file format.'),
					writeMode: z
						.enum(['ERROR_IF_EXISTS'])
						.optional()
						.describe('Existing output data is never overwritten.'),
				})
				.describe(
					'Parquet result Volume. It must not overlap any input Volume directory.',
				),
			query: z
				.looseObject({
					volumeName: z
						.string()
						.describe(
							'Name of the Volume containing the query files. Requires read access.',
						),
					paths: z.array(z.string()).min(1).max(100),
					format: z
						.enum(['parquet', 'json'])
						.optional()
						.describe(
							'Query file format. json means UTF-8 JSON Lines, one object per line.',
						),
					primaryKeyField: z
						.string()
						.optional()
						.describe(
							'Top-level query ID column; values must be nonempty, globally unique strings. At most 256 UTF-8 bytes.',
						),
					vectorField: z
						.string()
						.describe(
							'Top-level query vector column; dimensions must match the base vectors. At most 256 UTF-8 bytes.',
						),
					metric: z
						.enum(['L2', 'IP', 'COSINE'])
						.describe(
							'Explicit metric, case insensitive. L2 scores are squared distances; IP and COSINE scores are similarities.',
						),
					topK: z
						.number()
						.int()
						.min(1)
						.max(1024)
						.optional()
						.describe(
							'Maximum hits per query; defaults to 100. Fewer are returned if the base is smaller.',
						),
				})
				.describe('Volume query dataset and exact-search parameters.'),
			resourceSize: z
				.enum(['SMALL', 'MEDIUM', 'LARGE', 'XLARGE', '2XLARGE', '3XLARGE'])
				.optional()
				.describe(
					'Resource budget following the existing Batch job sizing policy.',
				),
			timeoutSeconds: z
				.number()
				.int()
				.min(300)
				.max(86400)
				.optional()
				.describe(
					'Job timeout in seconds, following the existing Batch lifecycle.',
				),
		}),
	}),
	'batchJobs.findAnomalies': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			description: z.string().optional().describe('The job description.'),
			regionId: identifier.describe('The cloud region ID.'),
			input: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			output: z
				.looseObject({
					type: z
						.string()
						.describe(
							'The data resource type. Only `volume` is supported. Such as volume.',
						),
					volumeName: z.string().describe('The volume name.'),
					path: z.string().describe('The data path within the volume.'),
					format: z
						.enum(['parquet', 'json', 'lance', 'csv'])
						.optional()
						.describe(
							'The data format: `parquet`, `json`, `lance`, or `csv`. K-means jobs accept `parquet` and `lance` only.',
						),
					writeMode: z
						.enum(['ERROR_IF_EXISTS', 'OVERWRITE'])
						.optional()
						.describe(
							'The write mode: `ERROR_IF_EXISTS` (default) or `OVERWRITE`.',
						),
				})
				.describe(
					'A data resource (input or output) reference for a batch job.',
				),
			resourceSize: z
				.string()
				.optional()
				.describe('The resource size for the job.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
			primaryKeyField: z.string().optional().describe('The primary key field.'),
			vectorField: z.string().describe('The vector field.'),
			outputWithFeatures: z
				.boolean()
				.optional()
				.describe('Whether to output features.'),
			topK: z
				.number()
				.int()
				.optional()
				.describe('The number of top anomalies.'),
		}),
	}),
	'batchJobs.precheckBackfill': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			clusterId: identifier.describe('The target cluster ID.'),
			dbName: z.string().optional().describe('The database name.'),
			collectionName: z.string().optional().describe('The collection name.'),
			fields: z.array(z.string()).optional().describe('The target fields.'),
			columnMapping: z
				.record(z.string(), z.string())
				.optional()
				.describe('Source-to-target column mapping.'),
			resourceSize: z
				.enum(['SMALL', 'MEDIUM', 'LARGE', 'XLARGE', '2XLARGE', '3XLARGE'])
				.optional()
				.describe('The resource size.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
		}),
	}),
	'batchJobs.backfill': z.strictObject({
		projectId: segment.describe('The project ID.'),
		body: z.looseObject({
			clusterId: identifier.describe('The target cluster ID.'),
			dbName: z.string().optional().describe('The database name.'),
			collectionName: z.string().optional().describe('The collection name.'),
			fields: z.array(z.string()).optional().describe('The target fields.'),
			columnMapping: z
				.record(z.string(), z.string())
				.optional()
				.describe('Source-to-target column mapping.'),
			mode: z.string().optional().describe('The backfill mode.'),
			resourceSize: z
				.enum(['SMALL', 'MEDIUM', 'LARGE', 'XLARGE', '2XLARGE', '3XLARGE'])
				.optional()
				.describe('The resource size.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
		}),
	}),
	'batchJobs.runPyspark': z.strictObject({
		projectId: segment.describe('Target project ID.'),
		body: z.looseObject({
			description: z.string().optional().describe('The job description.'),
			regionId: identifier.describe('The cloud region ID.'),
			input: z
				.looseObject({
					type: z.string().optional().describe('The data resource type.'),
					volumeName: z.string().optional().describe('The volume name.'),
					path: z
						.string()
						.optional()
						.describe('The data path within the volume.'),
					format: z.string().optional().describe('The data format.'),
					writeMode: z.string().optional().describe('The write mode.'),
				})
				.optional()
				.describe(
					'A data resource (input or output) reference for a Spark job.',
				),
			output: z
				.looseObject({
					type: z.string().optional().describe('The data resource type.'),
					volumeName: z.string().optional().describe('The volume name.'),
					path: z
						.string()
						.optional()
						.describe('The data path within the volume.'),
					format: z.string().optional().describe('The data format.'),
					writeMode: z.string().optional().describe('The write mode.'),
				})
				.optional()
				.describe(
					'A data resource (input or output) reference for a Spark job.',
				),
			resourceSize: z
				.string()
				.optional()
				.describe('The resource size for the job.'),
			timeoutSeconds: z
				.number()
				.int()
				.optional()
				.describe('The timeout in seconds.'),
			artifact: z
				.looseObject({
					volumeName: z
						.string()
						.optional()
						.describe('The volume name the artifact is stored in.'),
					path: z
						.string()
						.optional()
						.describe('The path of the artifact within the volume.'),
				})
				.describe(
					'Location of the Python (.py) script in the Volume to execute.',
				),
			arguments: z
				.array(z.string())
				.optional()
				.describe('Command-line arguments passed to the Python script.'),
			jobParameters: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Template parameters available for placeholder substitution in arguments.',
				),
			sparkConf: z
				.record(z.string(), z.string())
				.optional()
				.describe('Allowed Spark configuration overrides.'),
		}),
	}),
};
export const zillizEndpointOutputSchemas = {
	// Open JSON in hits, subGroups: the API leaves the shape to the customer or does not document it.
	'vectors.search': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				id: anyId.nullish(),
				distance: z.union([z.number(), z.string()]).nullish(),
				grp: z.string().nullish(),
				buckets: z
					.array(
						z.looseObject({
							count: z.union([z.number(), z.string()]).nullish(),
							hits: z.array(z.record(z.string(), z.json())).nullish(),
							key: z
								.array(
									z.looseObject({
										fieldId: anyId.nullish(),
										fieldName: z.string().nullish(),
									}),
								)
								.nullish(),
							metrics: z
								.looseObject({
									avg: z.union([z.number(), z.string()]).nullish(),
									max: z.union([z.number(), z.string()]).nullish(),
									min: z.union([z.number(), z.string()]).nullish(),
									n: z.union([z.number(), z.string()]).nullish(),
									total: z.union([z.number(), z.string()]).nullish(),
								})
								.nullish(),
							subGroups: z.array(z.record(z.string(), z.json())).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		recalls: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
		topks: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
		scanned_remote_bytes: z.union([z.number(), z.string()]).nullish(),
		scanned_total_bytes: z.union([z.number(), z.string()]).nullish(),
		cache_hit_ratio: z.union([z.number(), z.string()]).nullish(),
		aggTopks: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'vectors.hybridSearch': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				id: anyId.nullish(),
				distance: z.union([z.number(), z.string()]).nullish(),
				grp: z.string().nullish(),
			}),
		),
		topks: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
		scanned_remote_bytes: z.union([z.number(), z.string()]).nullish(),
		scanned_total_bytes: z.union([z.number(), z.string()]).nullish(),
		cache_hit_ratio: z.union([z.number(), z.string()]).nullish(),
	}),
	'vectors.query': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				id: anyId.nullish(),
				grp: z.string().nullish(),
				'count(*)': z.union([z.number(), z.string()]).nullish(),
			}),
		),
		scanned_remote_bytes: z.union([z.number(), z.string()]).nullish(),
		scanned_total_bytes: z.union([z.number(), z.string()]).nullish(),
		cache_hit_ratio: z.union([z.number(), z.string()]).nullish(),
	}),
	'vectors.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.looseObject({ id: anyId.nullish() })),
		scanned_remote_bytes: z.union([z.number(), z.string()]).nullish(),
		scanned_total_bytes: z.union([z.number(), z.string()]).nullish(),
		cache_hit_ratio: z.union([z.number(), z.string()]).nullish(),
	}),
	'vectors.insert': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			insertCount: z.union([z.number(), z.string()]).nullish(),
			insertIds: z
				.array(z.union([z.union([z.number(), z.string()]), z.string()]))
				.nullish(),
		}),
	}),
	'vectors.upsert': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			upsertCount: z.union([z.number(), z.string()]).nullish(),
			upsertIds: z
				.array(z.union([z.union([z.number(), z.string()]), z.string()]))
				.nullish(),
		}),
		scanned_remote_bytes: z.union([z.number(), z.string()]).nullish(),
		scanned_total_bytes: z.union([z.number(), z.string()]).nullish(),
		cache_hit_ratio: z.union([z.number(), z.string()]).nullish(),
	}),
	'vectors.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		cost: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			deleteCount: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'collections.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	// Open JSON in params, key, value: the API leaves the shape to the customer or does not document it.
	'collections.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			aliases: z.array(z.string().nullable()).nullish(),
			autoID: z.boolean().nullish(),
			collectionID: anyId.nullish(),
			collectionName: z.string().nullish(),
			consistencyLevel: z.string().nullish(),
			description: z.string().nullish(),
			enableDynamicField: z.boolean().nullish(),
			externalSource: z.string().nullish(),
			externalSpec: z.string().nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						primaryKey: z.boolean().nullish(),
						partitionKey: z.boolean().nullish(),
						clusteringKey: z.boolean().nullish(),
						autoId: z.boolean().nullish(),
						description: z.string().nullish(),
						nullable: z.boolean().nullish(),
						defaultValue: z.string().nullish(),
						isFunctionOutput: z.boolean().nullish(),
						type: z.string().nullish(),
						id: anyId.nullish(),
						params: z
							.union([z.record(z.string(), z.json()), z.json()])
							.nullish(),
						elementType: z.string().nullish(),
					}),
				)
				.nullish(),
			functions: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						type: z.string().nullish(),
						id: anyId.nullish(),
						inputFieldNames: z.array(z.string().nullable()).nullish(),
						outputFieldNames: z.array(z.string().nullable()).nullish(),
						params: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			indexes: z
				.array(
					z.looseObject({
						indexName: z.string().nullish(),
						fieldName: z.string().nullish(),
						metricType: z.string().nullish(),
					}),
				)
				.nullish(),
			load: z.string().nullish(),
			partitionsNum: z.union([z.number(), z.string()]).nullish(),
			properties: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			shardsNum: z.union([z.number(), z.string()]).nullish(),
			structFields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						id: anyId.nullish(),
						description: z.string().nullish(),
						type: z.string().nullish(),
						fields: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									id: anyId.nullish(),
									type: z.string().nullish(),
									params: z
										.array(
											z.looseObject({
												key: z.json().nullish(),
												value: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						params: z
							.array(
								z.looseObject({
									key: z.string().nullish(),
									value: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'collections.exists': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ has: z.boolean().nullish() }),
	}),
	'collections.getStats': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			rowCount: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'collections.getLoadState': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			loadState: z.string().nullish(),
			loadProgress: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.rename': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.updateProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.removeProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.addField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.addStructField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.updateField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.removeField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.addFunction': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.addFunctionField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.updateFunction': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.removeFunction': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.removeFunctionField': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.load': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.release': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.refreshLoad': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.flush': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'collections.compact': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ compactionID: anyId.nullish() }),
	}),
	'collections.getCompactionState': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			compactionID: anyId.nullish(),
			state: z.string().nullish(),
			executingPlanNumber: z.union([z.number(), z.string()]).nullish(),
			timeoutPlanNumber: z.union([z.number(), z.string()]).nullish(),
			completedPlanNumber: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.truncate': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'collections.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'collections.analyzeText': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.union([
			z.looseObject({
				results: z.array(
					z.looseObject({
						tokens: z
							.array(z.looseObject({ token: z.string().nullish() }))
							.nullish(),
					}),
				),
			}),
			z.array(
				z.looseObject({ tokens: z.array(z.string().nullable()).nullish() }),
			),
		]),
	}),
	'partitions.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'partitions.exists': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ has: z.boolean().nullish() }),
	}),
	'partitions.getStats': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			rowCount: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'partitions.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'partitions.load': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'partitions.release': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'partitions.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'indexes.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'indexes.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				indexName: z.string().nullish(),
				fieldName: z.string().nullish(),
				indexType: z.string().nullish(),
				metricType: z.string().nullish(),
				'mmap.enabled': z.string().nullish(),
				'indexoffsetcache.enabled': z.string().nullish(),
				warmup: z.string().nullish(),
				totalRows: z.union([z.number(), z.string()]).nullish(),
				pendingRows: z.union([z.number(), z.string()]).nullish(),
				indexedRows: z.union([z.number(), z.string()]).nullish(),
				indexState: z.string().nullish(),
				failReason: z.string().nullish(),
				minIndexVersion: z.union([z.number(), z.string()]).nullish(),
				maxIndexVersion: z.union([z.number(), z.string()]).nullish(),
				indexParams: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'indexes.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'indexes.updateProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'indexes.removeProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'indexes.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'aliases.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'aliases.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			dbName: z.string().nullish(),
			collectionName: z.string().nullish(),
			aliasName: z.string().nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'aliases.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'aliases.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'aliases.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'databases.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'databases.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			dbName: z.string().nullish(),
			dbID: anyId.nullish(),
			properties: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databases.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databases.updateProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databases.removeProperties': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databases.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'imports.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ jobId: anyId.nullish() }),
	}),
	'imports.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			collectionName: z.string().nullish(),
			fileName: z.string().nullish(),
			fileSize: z.union([z.number(), z.string()]).nullish(),
			state: z.string().nullish(),
			progress: z.union([z.number(), z.string()]).nullish(),
			completeTime: z.string().nullish(),
			reason: z.string().nullish(),
			totalRows: z.union([z.number(), z.string()]).nullish(),
			details: z
				.array(
					z.looseObject({
						fileName: z.string().nullish(),
						fileSize: z.union([z.number(), z.string()]).nullish(),
						state: z.string().nullish(),
						progress: z.union([z.number(), z.string()]).nullish(),
						completeTime: z.string().nullish(),
						reason: z.string().nullish(),
						totalRows: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'imports.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			records: z
				.array(
					z.looseObject({
						collectionName: z.string().nullish(),
						jobId: anyId.nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'externalCollections.refresh': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ jobId: anyId.nullish() }),
	}),
	'externalCollections.getJob': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			collectionName: z.string().nullish(),
			state: z.string().nullish(),
			progress: z.union([z.number(), z.string()]).nullish(),
			externalSource: z.string().nullish(),
			startTime: z.union([z.number(), z.string()]).nullish(),
			endTime: z.union([z.number(), z.string()]).nullish(),
			reason: z.string().nullish(),
		}),
	}),
	'externalCollections.listJobs': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			records: z
				.array(
					z.looseObject({
						jobId: anyId.nullish(),
						collectionName: z.string().nullish(),
						state: z.string().nullish(),
						progress: z.union([z.number(), z.string()]).nullish(),
						externalSource: z.string().nullish(),
						startTime: z.union([z.number(), z.string()]).nullish(),
						endTime: z.union([z.number(), z.string()]).nullish(),
						reason: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'snapshots.export': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ snapshotMetadataURI: z.string().nullish() }),
	}),
	'snapshots.restore': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ jobId: anyId.nullish() }),
	}),
	'snapshots.getJob': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			snapshotName: z.string().nullish(),
			dbName: z.string().nullish(),
			collectionName: z.string().nullish(),
			state: z.string().nullish(),
			progress: z.union([z.number(), z.string()]).nullish(),
			reason: z.string().nullish(),
			startTime: z.string().nullish(),
			timeCost: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'snapshots.listJobs': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			records: z
				.array(
					z.looseObject({
						jobId: anyId.nullish(),
						snapshotName: z.string().nullish(),
						dbName: z.string().nullish(),
						collectionName: z.string().nullish(),
						state: z.string().nullish(),
						progress: z.union([z.number(), z.string()]).nullish(),
						reason: z.string().nullish(),
						startTime: z.string().nullish(),
						timeCost: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'databaseUsers.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'databaseUsers.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
		description: z.string().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseUsers.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseUsers.setPassword': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseUsers.grantRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseUsers.revokeRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseUsers.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'databaseRoles.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'databaseRoles.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				object_type: z.string().nullish(),
				privilege: z.string().nullish(),
				object_name: z.string().nullish(),
				db_name: z.string().nullish(),
				grantor: z.string().nullish(),
			}),
		),
		description: z.string().nullish(),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseRoles.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseRoles.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseRoles.grant': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseRoles.revoke': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'databaseRoles.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'privilegeGroups.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			privilegeGroups: z
				.array(
					z.looseObject({
						privilegeGroupName: z.string().nullish(),
						privileges: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'privilegeGroups.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'privilegeGroups.add': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'privilegeGroups.removePrivileges': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'privilegeGroups.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'projects.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				projectName: z.string().nullish(),
				projectId: anyId.nullish(),
				description: z.string().nullish(),
				createdBy: z.string().nullish(),
				instanceCount: z.union([z.number(), z.string()]).nullish(),
				servingInstanceCount: z.union([z.number(), z.string()]).nullish(),
				queryClusterCount: z.union([z.number(), z.string()]).nullish(),
				createTime: z.string().nullish(),
				plan: z.string().nullish(),
				regionIds: z.array(z.string().nullable()).nullish(),
				regionEndpoints: z.record(z.string(), z.string()).nullish(),
				orgType: z.string().nullish(),
			}),
		),
	}),
	'projects.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			projectName: z.string().nullish(),
			projectId: anyId.nullish(),
			description: z.string().nullish(),
			createdBy: z.string().nullish(),
			instanceCount: z.union([z.number(), z.string()]).nullish(),
			servingInstanceCount: z.union([z.number(), z.string()]).nullish(),
			queryClusterCount: z.union([z.number(), z.string()]).nullish(),
			createTime: z.string().nullish(),
			plan: z.string().nullish(),
			regionIds: z.array(z.string().nullable()).nullish(),
			regionEndpoints: z.record(z.string(), z.string()).nullish(),
			orgType: z.string().nullish(),
		}),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'projects.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.union([z.string(), z.json()]),
	}),
	'projects.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.string(),
	}),
	'projects.upgradePlan': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.string(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'projects.addRegions': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.union([z.array(z.string().nullable()), z.json()]),
	}),
	'projects.removeRegion': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(z.string().nullable()),
	}),
	'projects.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.string(),
	}),
	'regions.listClouds': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				cloudId: anyId.nullish(),
				description: z.string().nullish(),
			}),
		),
	}),
	'regions.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				cloudId: anyId.nullish(),
				regionId: anyId.nullish(),
				domain: z.string().nullish(),
				supportedClusterTypes: z.array(z.string().nullable()).nullish(),
			}),
		),
	}),
	'clusters.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			clusters: z
				.array(
					z.looseObject({
						clusterId: anyId.nullish(),
						clusterName: z.string().nullish(),
						description: z.string().nullish(),
						regionId: anyId.nullish(),
						cuType: z.string().nullish(),
						plan: z.string().nullish(),
						cuSize: z.union([z.number(), z.string()]).nullish(),
						status: z.string().nullish(),
						connectAddress: z.string().nullish(),
						privateLinkAddress: z.string().nullish(),
						createTime: z.string().nullish(),
						projectId: anyId.nullish(),
						deploymentOption: z.string().nullish(),
						globalClusterMeta: z
							.looseObject({
								globalClusterId: anyId.nullish(),
								role: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'clusters.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			clusterName: z.string().nullish(),
			projectId: anyId.nullish(),
			description: z.string().nullish(),
			regionId: anyId.nullish(),
			cuType: z.string().nullish(),
			plan: z.string().nullish(),
			status: z.string().nullish(),
			milvusVersion: z.string().nullish(),
			connectAddress: z.string().nullish(),
			privateLinkAddress: z.string().nullish(),
			publicAddressEnabled: z.boolean().nullish(),
			createTime: z.string().nullish(),
			replica: z.union([z.number(), z.string()]).nullish(),
			cuSize: z.union([z.number(), z.string()]).nullish(),
			storageSize: z.union([z.number(), z.string()]).nullish(),
			snapshotNumber: z.union([z.number(), z.string()]).nullish(),
			createProgress: z.union([z.number(), z.string()]).nullish(),
			deploymentOption: z.string().nullish(),
			autoscaling: z
				.looseObject({
					cu: z
						.looseObject({
							min: z.union([z.number(), z.string()]).nullish(),
							max: z.union([z.number(), z.string()]).nullish(),
							schedules: z
								.array(
									z.looseObject({
										cron: z.string().nullish(),
										target: z.union([z.number(), z.string()]).nullish(),
										timezone: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					replica: z
						.looseObject({
							min: z.union([z.number(), z.string()]).nullish(),
							max: z.union([z.number(), z.string()]).nullish(),
							schedules: z
								.array(
									z.looseObject({
										cron: z.string().nullish(),
										target: z.union([z.number(), z.string()]).nullish(),
										timezone: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			globalClusterMeta: z
				.looseObject({
					globalClusterId: anyId.nullish(),
					role: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'clusters.listVersions': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.array(
			z.looseObject({
				regionId: anyId.nullish(),
				versions: z
					.array(
						z.looseObject({
							milvusVersion: z.string().nullish(),
							channel: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'clusters.createFree': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			username: z.string().nullish(),
			password: z.string().nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.createServerless': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			username: z.string().nullish(),
			password: z.string().nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.createDedicated': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			username: z.string().nullish(),
			password: z.string().nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.resize': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.suspend': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.resume': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'clusters.getLabels': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ labels: z.record(z.string(), z.string()).nullish() }),
	}),
	'clusters.replaceLabels': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'metrics.query': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			results: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						stat: z.string().nullish(),
						unit: z.string().nullish(),
						values: z
							.array(
								z.looseObject({
									timestamp: z.string().nullish(),
									value: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'metrics.export': z.string(),
	'backups.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			backups: z
				.array(
					z.looseObject({
						backupId: anyId.nullish(),
						projectId: anyId.nullish(),
						backupName: z.string().nullish(),
						backupType: z.string().nullish(),
						creationMethod: z.string().nullish(),
						status: z.string().nullish(),
						size: z.union([z.number(), z.string()]).nullish(),
						expireTime: z.string().nullish(),
						clusterId: anyId.nullish(),
						clusterName: z.string().nullish(),
						createTime: z.string().nullish(),
						restoreNewInstancePolicies: z
							.array(z.string().nullable())
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'backups.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			clusterName: z.string().nullish(),
			regionId: anyId.nullish(),
			projectId: anyId.nullish(),
			backupId: anyId.nullish(),
			backupName: z.string().nullish(),
			backupType: z.string().nullish(),
			creationMethod: z.string().nullish(),
			status: z.string().nullish(),
			size: z.union([z.number(), z.string()]).nullish(),
			collections: z
				.array(
					z.looseObject({
						collectionName: z.string().nullish(),
						description: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			dbCollections: z
				.array(
					z.looseObject({
						dbName: z.string().nullish(),
						collections: z
							.array(
								z.looseObject({
									collectionName: z.string().nullish(),
									description: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			createTime: z.string().nullish(),
			expireTime: z.string().nullish(),
			restoreNewInstancePolicies: z.array(z.string().nullable()).nullish(),
		}),
	}),
	'backups.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			backupId: anyId.nullish(),
			backupName: z.string().nullish(),
			jobId: anyId.nullish(),
		}),
	}),
	'backups.restoreCluster': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			username: z.string().nullish(),
			password: z.string().nullish(),
			jobId: anyId.nullish(),
		}),
	}),
	'backups.restoreCollections': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ jobId: anyId.nullish() }),
	}),
	'backups.export': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ jobId: anyId.nullish() }),
	}),
	'backups.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			backupId: anyId.nullish(),
			backupName: z.string().nullish(),
		}),
	}),
	'backups.getPolicy': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			status: z.string().nullish(),
			startTime: z.string().nullish(),
			frequency: z.string().nullish(),
			retentionDays: z.union([z.number(), z.string()]).nullish(),
			crossRegionPolicies: z
				.array(
					z.looseObject({
						regionId: anyId.nullish(),
						retentionDays: z.union([z.number(), z.string()]).nullish(),
						region: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'backups.setPolicy': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			status: z.string().nullish(),
		}),
	}),
	'jobs.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			progress: z.string().nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			reason: z.string().nullish(),
		}),
	}),
	'globalClusters.list': z.union([
		z.looseObject({
			data: z.looseObject({
				count: z.union([z.number(), z.string()]).nullish(),
				currentPage: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				globalClusters: z
					.array(
						z.looseObject({
							globalClusterId: anyId.nullish(),
							globalClusterName: z.string().nullish(),
							projectId: anyId.nullish(),
							regionIds: z.array(z.string().nullable()).nullish(),
							cuType: z.string().nullish(),
							cuSize: z.union([z.number(), z.string()]).nullish(),
							connectAddress: z.string().nullish(),
							createTime: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		z.looseObject({
			count: z.union([z.number(), z.string()]),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			globalClusters: z
				.array(
					z.looseObject({
						globalClusterId: anyId.nullish(),
						globalClusterName: z.string().nullish(),
						projectId: anyId.nullish(),
						regionIds: z.array(z.string().nullable()).nullish(),
						cuType: z.string().nullish(),
						cuSize: z.union([z.number(), z.string()]).nullish(),
						connectAddress: z.string().nullish(),
						createTime: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'globalClusters.get': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				globalClusterName: z.string().nullish(),
				projectId: anyId.nullish(),
				regionIds: z.array(z.string().nullable()).nullish(),
				cuType: z.string().nullish(),
				cuSize: z.union([z.number(), z.string()]).nullish(),
				autoscaling: z
					.looseObject({
						cu: z
							.looseObject({
								min: z.union([z.number(), z.string()]).nullish(),
								max: z.union([z.number(), z.string()]).nullish(),
								schedules: z
									.array(
										z.looseObject({
											cron: z.string().nullish(),
											target: z.union([z.number(), z.string()]).nullish(),
											timezone: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						replica: z
							.looseObject({
								min: z.union([z.number(), z.string()]).nullish(),
								max: z.union([z.number(), z.string()]).nullish(),
								schedules: z
									.array(
										z.looseObject({
											cron: z.string().nullish(),
											target: z.union([z.number(), z.string()]).nullish(),
											timezone: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				connectAddress: z.string().nullish(),
				createTime: z.string().nullish(),
				clusters: z
					.array(
						z.looseObject({
							clusterId: anyId.nullish(),
							clusterName: z.string().nullish(),
							regionId: anyId.nullish(),
							role: z.string().nullish(),
							status: z.string().nullish(),
							replica: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			globalClusterName: z.string().nullish(),
			projectId: anyId.nullish(),
			regionIds: z.array(z.string().nullable()).nullish(),
			cuType: z.string().nullish(),
			cuSize: z.union([z.number(), z.string()]).nullish(),
			autoscaling: z
				.looseObject({
					cu: z
						.looseObject({
							min: z.union([z.number(), z.string()]).nullish(),
							max: z.union([z.number(), z.string()]).nullish(),
							schedules: z
								.array(
									z.looseObject({
										cron: z.string().nullish(),
										target: z.union([z.number(), z.string()]).nullish(),
										timezone: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					replica: z
						.looseObject({
							min: z.union([z.number(), z.string()]).nullish(),
							max: z.union([z.number(), z.string()]).nullish(),
							schedules: z
								.array(
									z.looseObject({
										cron: z.string().nullish(),
										target: z.union([z.number(), z.string()]).nullish(),
										timezone: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			connectAddress: z.string().nullish(),
			createTime: z.string().nullish(),
			clusters: z
				.array(
					z.looseObject({
						clusterId: anyId.nullish(),
						clusterName: z.string().nullish(),
						regionId: anyId.nullish(),
						role: z.string().nullish(),
						status: z.string().nullish(),
						replica: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'globalClusters.listRegions': z.union([
		z.looseObject({
			data: z.looseObject({
				regionGroups: z.array(z.array(z.string().nullable())).nullish(),
			}),
		}),
		z.looseObject({ regionGroups: z.array(z.array(z.string().nullable())) }),
	]),
	'globalClusters.getReplicationLag': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				primaryClusterId: anyId.nullish(),
				primaryRegionId: anyId.nullish(),
				lags: z
					.array(
						z.looseObject({
							secondaryClusterId: anyId.nullish(),
							secondaryRegionId: anyId.nullish(),
							lagMs: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			primaryClusterId: anyId.nullish(),
			primaryRegionId: anyId.nullish(),
			lags: z
				.array(
					z.looseObject({
						secondaryClusterId: anyId.nullish(),
						secondaryRegionId: anyId.nullish(),
						lagMs: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'globalClusters.create': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				username: z.string().nullish(),
				password: z.string().nullish(),
				jobId: anyId.nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			username: z.string().nullish(),
			password: z.string().nullish(),
			jobId: anyId.nullish(),
		}),
	]),
	'globalClusters.convert': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				jobId: anyId.nullish(),
			}),
		}),
		z.looseObject({ globalClusterId: anyId, jobId: anyId.nullish() }),
	]),
	'globalClusters.addSecondaries': z.union([
		z.looseObject({ data: z.looseObject({ jobId: anyId.nullish() }) }),
		z.looseObject({ jobId: anyId }),
	]),
	'globalClusters.resize': z.union([
		z.looseObject({ data: z.looseObject({ jobId: anyId.nullish() }) }),
		z.looseObject({ jobId: anyId }),
	]),
	'globalClusters.switchover': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				oldPrimaryClusterId: anyId.nullish(),
				newPrimaryClusterId: anyId.nullish(),
				jobId: anyId.nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			oldPrimaryClusterId: anyId.nullish(),
			newPrimaryClusterId: anyId.nullish(),
			jobId: anyId.nullish(),
		}),
	]),
	'globalClusters.failover': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				oldPrimaryClusterId: anyId.nullish(),
				newPrimaryClusterId: anyId.nullish(),
				jobId: anyId.nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			oldPrimaryClusterId: anyId.nullish(),
			newPrimaryClusterId: anyId.nullish(),
			jobId: anyId.nullish(),
		}),
	]),
	'globalClusters.removeEndpoint': z.union([
		z.looseObject({
			data: z.looseObject({ oldGlobalClusterId: anyId.nullish() }),
		}),
		z.looseObject({ oldGlobalClusterId: anyId }),
	]),
	'globalClusters.removeMember': z.union([
		z.looseObject({
			data: z.looseObject({
				globalClusterId: anyId.nullish(),
				clusterId: anyId.nullish(),
				prompt: z.string().nullish(),
			}),
		}),
		z.looseObject({
			globalClusterId: anyId,
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	]),
	'onDemand.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			onDemandClusters: z
				.array(
					z.looseObject({
						clusterId: anyId.nullish(),
						clusterName: z.string().nullish(),
						description: z.string().nullish(),
						regionId: anyId.nullish(),
						projectId: anyId.nullish(),
						cuSize: z.union([z.number(), z.string()]).nullish(),
						status: z.string().nullish(),
						endpoint: z.string().nullish(),
						privateLink: z.string().nullish(),
						createdBy: z.string().nullish(),
						createTime: z.string().nullish(),
						autoSuspend: z.union([z.number(), z.string()]).nullish(),
						keepWarmActive: z.boolean().nullish(),
						keepWarm: z
							.looseObject({
								enabled: z.boolean().nullish(),
								systemTimezone: z.string().nullish(),
								schedules: z
									.array(
										z.looseObject({
											cron: z.string().nullish(),
											target: z.union([z.number(), z.string()]).nullish(),
											timezone: z.string().nullish(),
										}),
									)
									.nullish(),
								nextTransitionAt: z.string().nullish(),
								nextTransitionType: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'onDemand.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			clusterName: z.string().nullish(),
			description: z.string().nullish(),
			regionId: anyId.nullish(),
			projectId: anyId.nullish(),
			cuSize: z.union([z.number(), z.string()]).nullish(),
			status: z.string().nullish(),
			endpoint: z.string().nullish(),
			privateLink: z.string().nullish(),
			createdBy: z.string().nullish(),
			createTime: z.string().nullish(),
			autoSuspend: z.union([z.number(), z.string()]).nullish(),
			keepWarmActive: z.boolean().nullish(),
			keepWarm: z
				.looseObject({
					enabled: z.boolean().nullish(),
					systemTimezone: z.string().nullish(),
					schedules: z
						.array(
							z.looseObject({
								cron: z.string().nullish(),
								target: z.union([z.number(), z.string()]).nullish(),
								timezone: z.string().nullish(),
							}),
						)
						.nullish(),
					nextTransitionAt: z.string().nullish(),
					nextTransitionType: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'onDemand.getStatus': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			projectId: anyId.nullish(),
			regionId: anyId.nullish(),
			status: z.string().nullish(),
		}),
	}),
	'onDemand.enable': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			projectId: anyId.nullish(),
			regionId: anyId.nullish(),
			status: z.string().nullish(),
		}),
	}),
	'onDemand.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'onDemand.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'onDemand.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			clusterId: anyId.nullish(),
			prompt: z.string().nullish(),
		}),
	}),
	'volumes.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			volumes: z
				.array(
					z.looseObject({
						volumeName: z.string().nullish(),
						description: z.string().nullish(),
						type: z.string().nullish(),
						regionId: anyId.nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'volumes.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			volumeName: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			regionId: anyId.nullish(),
			storageIntegrationId: anyId.nullish(),
			path: z.string().nullish(),
			status: z.string().nullish(),
			createTime: z.string().nullish(),
		}),
	}),
	'volumes.listFiles': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			items: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						path: z.string().nullish(),
						size: z.union([z.number(), z.string()]).nullish(),
						etag: z.string().nullish(),
						dir: z.boolean().nullish(),
						lastUpdateMilli: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			prefix: z.string().nullish(),
			continuationToken: z.string().nullish(),
			truncated: z.boolean().nullish(),
		}),
	}),
	'volumes.getDownloadLink': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			url: z.string().nullish(),
			expiresAt: z.union([z.number(), z.string()]).nullish(),
			contentLength: z.union([z.number(), z.string()]).nullish(),
			etag: z.string().nullish(),
			lastUpdateMilli: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'volumes.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ volumeName: z.string().nullish() }),
	}),
	'volumes.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			volumeName: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			regionId: anyId.nullish(),
			storageIntegrationId: anyId.nullish(),
			path: z.string().nullish(),
			status: z.string().nullish(),
			createTime: z.string().nullish(),
		}),
	}),
	'volumes.removeFiles': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			volumeName: z.string().nullish(),
			prefix: z.string().nullish(),
			dir: z.boolean().nullish(),
			deletedCount: z.union([z.number(), z.string()]).nullish(),
			truncated: z.boolean().nullish(),
		}),
	}),
	'volumes.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ volumeName: z.string().nullish() }),
	}),
	'storageIntegrations.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			storageIntegrations: z
				.array(
					z.looseObject({
						integrationId: anyId.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						message: z.string().nullish(),
						regionId: anyId.nullish(),
						bucketName: z.string().nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'storageIntegrations.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			regionId: anyId.nullish(),
			bucketName: z.string().nullish(),
			externalCred: z
				.looseObject({
					roleArn: z.string().nullish(),
					externalId: anyId.nullish(),
					accountName: z.string().nullish(),
					clientId: anyId.nullish(),
					tenantId: anyId.nullish(),
					gcpProjectId: anyId.nullish(),
					serviceAccountEmail: z.string().nullish(),
				})
				.nullish(),
			createTime: z.string().nullish(),
		}),
	}),
	'storageIntegrations.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
		}),
	}),
	'storageIntegrations.validate': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
	}),
	'storageIntegrations.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
		}),
	}),
	'modelIntegrations.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			modelIntegrations: z
				.array(
					z.looseObject({
						integrationId: anyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						projectId: anyId.nullish(),
						provider: z.string().nullish(),
						status: z.string().nullish(),
						createTime: z.string().nullish(),
						config: z
							.looseObject({
								apiKey: z.string().nullish(),
								hfProvider: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'modelIntegrations.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			projectId: anyId.nullish(),
			provider: z.string().nullish(),
			status: z.string().nullish(),
			createTime: z.string().nullish(),
			config: z
				.looseObject({
					apiKey: z.string().nullish(),
					hfProvider: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'modelIntegrations.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			projectId: anyId.nullish(),
			provider: z.string().nullish(),
			status: z.string().nullish(),
			createTime: z.string().nullish(),
			config: z
				.looseObject({
					apiKey: z.string().nullish(),
					hfProvider: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'modelIntegrations.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			projectId: anyId.nullish(),
			provider: z.string().nullish(),
			status: z.string().nullish(),
			createTime: z.string().nullish(),
			config: z
				.looseObject({
					apiKey: z.string().nullish(),
					hfProvider: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'modelIntegrations.validate': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ validated: z.boolean().nullish() }),
	}),
	'modelIntegrations.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			name: z.string().nullish(),
		}),
	}),
	'encryptionKeys.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			customerManagedEncryptionKeys: z
				.array(
					z.looseObject({
						integrationId: anyId.nullish(),
						regionId: anyId.nullish(),
						keyIdentifier: z.string().nullish(),
						externalCred: z
							.looseObject({
								roleArn: z.string().nullish(),
								externalId: anyId.nullish(),
								accountName: z.string().nullish(),
								clientId: anyId.nullish(),
								tenantId: anyId.nullish(),
								gcpProjectId: anyId.nullish(),
								serviceAccountEmail: z.string().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						message: z.string().nullish(),
						createTime: z.string().nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'encryptionKeys.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			integrationId: anyId.nullish(),
			projectId: anyId.nullish(),
			regionId: anyId.nullish(),
			keyIdentifier: z.string().nullish(),
			externalCred: z
				.looseObject({
					roleArn: z.string().nullish(),
					externalId: anyId.nullish(),
					accountName: z.string().nullish(),
					clientId: anyId.nullish(),
					tenantId: anyId.nullish(),
					gcpProjectId: anyId.nullish(),
					serviceAccountEmail: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			createTime: z.string().nullish(),
			relatedClusters: z
				.array(
					z.looseObject({
						clusterId: anyId.nullish(),
						clusterName: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'encryptionKeys.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ integrationId: anyId.nullish() }),
	}),
	'encryptionKeys.validate': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			success: z.boolean().nullish(),
			message: z.string().nullish(),
		}),
	}),
	'encryptionKeys.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ integrationId: anyId.nullish() }),
	}),
	// Open JSON in config: the API leaves the shape to the customer or does not document it.
	'alertRules.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			alertRules: z
				.array(
					z.looseObject({
						id: anyId.nullish(),
						orgId: anyId.nullish(),
						projectId: anyId.nullish(),
						enabled: z.boolean().nullish(),
						sendResolved: z.boolean().nullish(),
						level: z.string().nullish(),
						ruleName: z.string().nullish(),
						metricName: z.string().nullish(),
						metricUnit: z.string().nullish(),
						windowSize: z.string().nullish(),
						threshold: z.string().nullish(),
						comparisonMethod: z.string().nullish(),
						targetInstanceIds: z.array(z.string().nullable()).nullish(),
						actions: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									config: z.record(z.string(), z.json()).nullish(),
								}),
							)
							.nullish(),
						repeatIntervalSeconds: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	// Open JSON in config: the API leaves the shape to the customer or does not document it.
	'alertRules.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			id: anyId.nullish(),
			orgId: anyId.nullish(),
			projectId: anyId.nullish(),
			enabled: z.boolean().nullish(),
			sendResolved: z.boolean().nullish(),
			level: z.string().nullish(),
			ruleName: z.string().nullish(),
			metricName: z.string().nullish(),
			metricUnit: z.string().nullish(),
			windowSize: z.string().nullish(),
			threshold: z.string().nullish(),
			comparisonMethod: z.string().nullish(),
			targetInstanceIds: z.array(z.string().nullable()).nullish(),
			actions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						config: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			repeatIntervalSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	// Open JSON in config: the API leaves the shape to the customer or does not document it.
	'alertRules.replace': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			id: anyId.nullish(),
			orgId: anyId.nullish(),
			projectId: anyId.nullish(),
			enabled: z.boolean().nullish(),
			sendResolved: z.boolean().nullish(),
			level: z.string().nullish(),
			ruleName: z.string().nullish(),
			metricName: z.string().nullish(),
			metricUnit: z.string().nullish(),
			windowSize: z.string().nullish(),
			threshold: z.string().nullish(),
			comparisonMethod: z.string().nullish(),
			targetInstanceIds: z.array(z.string().nullable()).nullish(),
			actions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						config: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			repeatIntervalSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'alertRules.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.record(z.string(), z.json()),
	}),
	'invoices.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			invoices: z
				.array(
					z.looseObject({
						id: anyId.nullish(),
						orgId: anyId.nullish(),
						periodStart: z.string().nullish(),
						periodEnd: z.string().nullish(),
						invoiceDate: z.string().nullish(),
						dueDate: z.string().nullish(),
						currency: z.string().nullish(),
						status: z.string().nullish(),
						usageAmount: z.union([z.number(), z.string()]).nullish(),
						creditsApplied: z.union([z.number(), z.string()]).nullish(),
						alreadyBilledAmount: z.union([z.number(), z.string()]).nullish(),
						subtotal: z.union([z.number(), z.string()]).nullish(),
						tax: z.union([z.number(), z.string()]).nullish(),
						total: z.union([z.number(), z.string()]).nullish(),
						advancePayAmount: z.union([z.number(), z.string()]).nullish(),
						amountDue: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'invoices.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			id: anyId.nullish(),
			orgId: anyId.nullish(),
			periodStart: z.string().nullish(),
			periodEnd: z.string().nullish(),
			invoiceDate: z.string().nullish(),
			dueDate: z.string().nullish(),
			currency: z.string().nullish(),
			status: z.string().nullish(),
			usageAmount: z.union([z.number(), z.string()]).nullish(),
			creditsApplied: z.union([z.number(), z.string()]).nullish(),
			alreadyBilledAmount: z.union([z.number(), z.string()]).nullish(),
			subtotal: z.union([z.number(), z.string()]).nullish(),
			tax: z.union([z.number(), z.string()]).nullish(),
			total: z.union([z.number(), z.string()]).nullish(),
			advancePayAmount: z.union([z.number(), z.string()]).nullish(),
			amountDue: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'invoices.download': FileOutputSchema,
	'invoices.queryUsage': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			results: z
				.array(
					z.looseObject({
						intervalStart: z.string().nullish(),
						intervalEnd: z.string().nullish(),
						total: z.union([z.number(), z.string()]).nullish(),
						currency: z.string().nullish(),
						items: z
							.array(
								z.looseObject({
									costType: z.string().nullish(),
									quantity: z.union([z.number(), z.string()]).nullish(),
									amount: z.union([z.number(), z.string()]).nullish(),
									unit: z.string().nullish(),
									listPrice: z
										.looseObject({
											unitPrice: z.union([z.number(), z.string()]).nullish(),
										})
										.nullish(),
									price: z
										.looseObject({
											unitPrice: z.union([z.number(), z.string()]).nullish(),
										})
										.nullish(),
									properties: z
										.looseObject({
											projectId: anyId.nullish(),
											regionId: anyId.nullish(),
											cuType: z.string().nullish(),
											plan: z.string().nullish(),
											clusterId: anyId.nullish(),
											resourceType: z.string().nullish(),
											resourceId: anyId.nullish(),
											volumeName: z.string().nullish(),
											requestClass: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'privateEndpoints.listServices': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			endpointServices: z
				.array(
					z.looseObject({
						regionId: anyId.nullish(),
						cloudId: anyId.nullish(),
						endpointService: z.string().nullish(),
						whitelistRequired: z.boolean().nullish(),
					}),
				)
				.nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'privateEndpoints.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			endpoints: z
				.array(
					z.looseObject({
						regionId: anyId.nullish(),
						cloudId: anyId.nullish(),
						endpointService: z.string().nullish(),
						endpointServiceStatus: z.string().nullish(),
						endpointId: anyId.nullish(),
						endpointStatus: z.string().nullish(),
						gcpProjectId: anyId.nullish(),
					}),
				)
				.nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'privateEndpoints.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			endpointId: anyId.nullish(),
			regionId: anyId.nullish(),
		}),
	}),
	'privateEndpoints.allowAccount': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.string(),
	}),
	'privateEndpoints.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({ endpointId: anyId.nullish() }),
	}),
	'access.getIdentity': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			keyType: z.string().nullish(),
			orgId: anyId.nullish(),
			orgName: z.string().nullish(),
			userId: anyId.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
			serviceAccountId: anyId.nullish(),
			serviceAccountName: z.string().nullish(),
		}),
	}),
	'access.findMember': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			userId: anyId.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		}),
	}),
	'access.listMemberRoles': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
						roleKind: z.string().nullish(),
						assignedBy: z.string().nullish(),
					}),
				)
				.nullish(),
			projectRoles: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						roles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
									roleKind: z.string().nullish(),
									assignedBy: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			orgRolesFromGroups: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
						roleKind: z.string().nullish(),
						assignedBy: z.string().nullish(),
					}),
				)
				.nullish(),
			projectRolesFromGroups: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						roles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
									roleKind: z.string().nullish(),
									assignedBy: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'access.grantMemberRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'access.revokeMemberRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'access.listGroups': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			groups: z
				.array(
					z.looseObject({
						groupId: anyId.nullish(),
						groupName: z.string().nullish(),
						memberCount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'access.listGroupMembers': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			members: z
				.array(
					z.looseObject({
						username: z.string().nullish(),
						email: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'access.listGroupRoles': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
						roleKind: z.string().nullish(),
						assignedBy: z.string().nullish(),
					}),
				)
				.nullish(),
			projectRoles: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						roles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
									roleKind: z.string().nullish(),
									assignedBy: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'access.grantGroupRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'access.revokeGroupRole': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'cloudRoles.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			roles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
						roleType: z.string().nullish(),
						roleKind: z.string().nullish(),
						projectId: anyId.nullish(),
						description: z.string().nullish(),
						policies: z
							.array(
								z.looseObject({
									resourceType: z.string().nullish(),
									scope: z.record(z.string(), z.string()).nullish(),
									resources: z.array(z.string().nullable()).nullish(),
									privileges: z.array(z.string().nullable()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'cloudRoles.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			roleId: anyId.nullish(),
			roleName: z.string().nullish(),
			roleType: z.string().nullish(),
			roleKind: z.string().nullish(),
			projectId: anyId.nullish(),
			description: z.string().nullish(),
			policies: z
				.array(
					z.looseObject({
						resourceType: z.string().nullish(),
						scope: z.record(z.string(), z.string()).nullish(),
						resources: z.array(z.string().nullable()).nullish(),
						privileges: z.array(z.string().nullable()).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'cloudRoles.listPrincipals': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			principals: z
				.array(
					z.looseObject({
						principalType: z.string().nullish(),
						principalId: anyId.nullish(),
						principalName: z.string().nullish(),
						assignedBy: z.string().nullish(),
						assignedAt: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'cloudRoles.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			roleId: anyId.nullish(),
			roleName: z.string().nullish(),
			roleType: z.string().nullish(),
			roleKind: z.string().nullish(),
			projectId: anyId.nullish(),
			description: z.string().nullish(),
			policies: z
				.array(
					z.looseObject({
						resourceType: z.string().nullish(),
						scope: z.record(z.string(), z.string()).nullish(),
						resources: z.array(z.string().nullable()).nullish(),
						privileges: z.array(z.string().nullable()).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'cloudRoles.replace': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			roleId: anyId.nullish(),
			roleName: z.string().nullish(),
			roleType: z.string().nullish(),
			roleKind: z.string().nullish(),
			projectId: anyId.nullish(),
			description: z.string().nullish(),
			policies: z
				.array(
					z.looseObject({
						resourceType: z.string().nullish(),
						scope: z.record(z.string(), z.string()).nullish(),
						resources: z.array(z.string().nullable()).nullish(),
						privileges: z.array(z.string().nullable()).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'cloudRoles.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	// Open JSON in roleId, roleName: the API leaves the shape to the customer or does not document it.
	'serviceAccounts.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			serviceAccounts: z
				.array(
					z.looseObject({
						serviceAccountId: anyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						status: z.string().nullish(),
						projectScope: z.string().nullish(),
						createdBy: z.string().nullish(),
						creatorName: z.string().nullish(),
						createTime: z.string().nullish(),
						orgRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
						projectAssignments: z
							.array(
								z.looseObject({
									projectId: anyId.nullish(),
									projectRoles: z
										.array(
											z.looseObject({
												roleId: z.json().nullish(),
												roleName: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			projectScope: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						projectRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.create': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			projectScope: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						projectRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.createInProject': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			projectScope: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						projectRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			projectScope: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						projectRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.replaceAccess': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			orgRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
			projectAssignments: z
				.array(
					z.looseObject({
						projectId: anyId.nullish(),
						projectRoles: z
							.array(
								z.looseObject({
									roleId: anyId.nullish(),
									roleName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.assignProject': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			projectId: anyId.nullish(),
			projectRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.updateProjectRoles': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			serviceAccountId: anyId.nullish(),
			projectId: anyId.nullish(),
			projectRoles: z
				.array(
					z.looseObject({
						roleId: anyId.nullish(),
						roleName: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.unassignProject': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'serviceAccounts.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'serviceAccounts.listKeys': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			currentPage: z.union([z.number(), z.string()]).nullish(),
			pageSize: z.union([z.number(), z.string()]).nullish(),
			apiKeys: z
				.array(
					z.looseObject({
						apiKeyId: anyId.nullish(),
						serviceAccountId: anyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						expireTime: z.string().nullish(),
						createdBy: z.string().nullish(),
						creatorName: z.string().nullish(),
						createTime: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'serviceAccounts.getKey': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			apiKeyId: anyId.nullish(),
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			expireTime: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
		}),
	}),
	'serviceAccounts.createKey': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			apiKey: z
				.looseObject({
					apiKeyId: anyId.nullish(),
					serviceAccountId: anyId.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					expireTime: z.string().nullish(),
					createdBy: z.string().nullish(),
					creatorName: z.string().nullish(),
					createTime: z.string().nullish(),
				})
				.nullish(),
			secret: z.string().nullish(),
		}),
	}),
	'serviceAccounts.updateKey': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			apiKeyId: anyId.nullish(),
			serviceAccountId: anyId.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			expireTime: z.string().nullish(),
			createdBy: z.string().nullish(),
			creatorName: z.string().nullish(),
			createTime: z.string().nullish(),
		}),
	}),
	'serviceAccounts.removeKey': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.boolean(),
	}),
	'batchJobs.list': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			total: z.union([z.number(), z.string()]).nullish(),
			items: z
				.array(
					z.looseObject({
						jobId: anyId.nullish(),
						projectId: anyId.nullish(),
						type: z.string().nullish(),
						description: z.string().nullish(),
						status: z.string().nullish(),
						regionId: anyId.nullish(),
						clusterId: anyId.nullish(),
						createdAt: z.string().nullish(),
						startedAt: z.string().nullish(),
						finishedAt: z.string().nullish(),
						durationSeconds: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			nextPageToken: z.string().nullish(),
		}),
	}),
	'batchJobs.get': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			result: z
				.looseObject({
					volumeName: z.string().nullish(),
					manifestPath: z.string().nullish(),
					format: z.string().nullish(),
					queryCount: z.string().nullish(),
					hitCount: z.string().nullish(),
				})
				.nullish(),
			progress: z
				.looseObject({
					phase: z.string().nullish(),
					queryCount: z.string().nullish(),
					completedQueries: z.string().nullish(),
				})
				.nullish(),
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			artifact: z
				.looseObject({
					volumeName: z.string().nullish(),
					path: z.string().nullish(),
				})
				.nullish(),
			details: z
				.looseObject({
					dbName: z.string().nullish(),
					collectionName: z.string().nullish(),
					input: z
						.looseObject({
							type: z.string().nullish(),
							volumeName: z.string().nullish(),
							path: z.string().nullish(),
							format: z.string().nullish(),
						})
						.nullish(),
					fields: z.array(z.string().nullable()).nullish(),
					columnMapping: z.record(z.string(), z.string()).nullish(),
					mode: z.string().nullish(),
					resourceSize: z.string().nullish(),
				})
				.nullish(),
			failureReason: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
					retryable: z.boolean().nullish(),
				})
				.nullish(),
			precheckReport: z
				.looseObject({
					passed: z.boolean().nullish(),
					dbName: z.string().nullish(),
					collectionName: z.string().nullish(),
					input: z.string().nullish(),
					fields: z.array(z.string().nullable()).nullish(),
					columnMapping: z.record(z.string(), z.string()).nullish(),
					requiredSourceColumns: z.array(z.string().nullable()).nullish(),
					errors: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								sourceColumn: z.string().nullish(),
								targetField: z.string().nullish(),
								expectedType: z.string().nullish(),
								actualType: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					checkedRows: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			submittedAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.listLogs': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			applicationId: anyId.nullish(),
			entries: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						pod: z.string().nullish(),
						container: z.string().nullish(),
						line: z.string().nullish(),
					}),
				)
				.nullish(),
			truncated: z.boolean().nullish(),
		}),
	}),
	'batchJobs.cancel': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			result: z
				.looseObject({
					volumeName: z.string().nullish(),
					manifestPath: z.string().nullish(),
					format: z.string().nullish(),
					queryCount: z.string().nullish(),
					hitCount: z.string().nullish(),
				})
				.nullish(),
			progress: z
				.looseObject({
					phase: z.string().nullish(),
					queryCount: z.string().nullish(),
					completedQueries: z.string().nullish(),
				})
				.nullish(),
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			artifact: z
				.looseObject({
					volumeName: z.string().nullish(),
					path: z.string().nullish(),
				})
				.nullish(),
			details: z
				.looseObject({
					dbName: z.string().nullish(),
					collectionName: z.string().nullish(),
					input: z
						.looseObject({
							type: z.string().nullish(),
							volumeName: z.string().nullish(),
							path: z.string().nullish(),
							format: z.string().nullish(),
						})
						.nullish(),
					fields: z.array(z.string().nullable()).nullish(),
					columnMapping: z.record(z.string(), z.string()).nullish(),
					mode: z.string().nullish(),
					resourceSize: z.string().nullish(),
				})
				.nullish(),
			failureReason: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
					retryable: z.boolean().nullish(),
				})
				.nullish(),
			precheckReport: z
				.looseObject({
					passed: z.boolean().nullish(),
					dbName: z.string().nullish(),
					collectionName: z.string().nullish(),
					input: z.string().nullish(),
					fields: z.array(z.string().nullable()).nullish(),
					columnMapping: z.record(z.string(), z.string()).nullish(),
					requiredSourceColumns: z.array(z.string().nullable()).nullish(),
					errors: z
						.array(
							z.looseObject({
								code: z.string().nullish(),
								sourceColumn: z.string().nullish(),
								targetField: z.string().nullish(),
								expectedType: z.string().nullish(),
								actualType: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
					checkedRows: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			submittedAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.dedupeByKey': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.dedupeByVector': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.cluster': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.exactSearch': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.findAnomalies': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.precheckBackfill': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.backfill': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'batchJobs.runPyspark': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		data: z.looseObject({
			jobId: anyId.nullish(),
			projectId: anyId.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			regionId: anyId.nullish(),
			clusterId: anyId.nullish(),
			createdAt: z.string().nullish(),
			startedAt: z.string().nullish(),
			finishedAt: z.string().nullish(),
			durationSeconds: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
};
