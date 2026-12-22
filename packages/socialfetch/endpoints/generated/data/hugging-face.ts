// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const huggingFaceOperations: Record<string, () => unknown> = {
	'huggingFace.getAccount': () => ({
		vendorId: 'hugging_face.accounts.get',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}',
		fields: [
			['name', 'path', 'name'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				include: {
					type: 'string',
					description:
						'Extra blocks, comma-separated. `socials` adds the social handles.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				account: {
					type: 'object',
					nullable: true,
					properties: {
						type: { type: 'string', enum: ['user', 'org'] },
						username: { type: 'string' },
						uid: { type: 'string', nullable: true },
						displayName: { type: 'string', nullable: true },
						url: { type: 'string' },
						avatarUrl: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						joinedAt: { type: 'string', nullable: true },
						isPro: { type: 'boolean', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						plan: { type: 'string', nullable: true },
						counts: {
							type: 'object',
							description:
								'Public counts. A count that does not apply to the account is null.',
							properties: {
								models: { type: 'integer', nullable: true },
								datasets: { type: 'integer', nullable: true },
								spaces: { type: 'integer', nullable: true },
								papers: { type: 'integer', nullable: true },
								kernels: { type: 'integer', nullable: true },
								buckets: { type: 'integer', nullable: true },
								discussions: { type: 'integer', nullable: true },
								upvotes: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
								followers: { type: 'integer', nullable: true },
								following: { type: 'integer', nullable: true },
								followingOrganizations: { type: 'integer', nullable: true },
								members: { type: 'integer', nullable: true },
							},
						},
						organizations: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									uid: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						primaryOrganizationAvatarUrl: { type: 'string', nullable: true },
						hardware: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									sku: { type: 'array', items: { type: 'string' } },
									count: { type: 'integer', nullable: true },
									memoryGb: { type: 'integer', nullable: true },
									isPrimary: { type: 'boolean', nullable: true },
								},
							},
						},
						socials: {
							type: 'object',
							nullable: true,
							description:
								'Social handles. Only with `include=socials`; otherwise null.',
							properties: {
								twitter: { type: 'string', nullable: true },
								github: { type: 'string', nullable: true },
								linkedin: { type: 'string', nullable: true },
								bluesky: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getCollection': () => ({
		vendorId: 'hugging_face.collections.get',
		method: 'GET',
		path: '/v1/hugging-face/collections/{owner}/{slug}',
		fields: [
			['owner', 'path', 'owner'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the collection: a user or organization name.',
				},
				slug: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,150}$',
					description:
						'Collection slug without the owner, e.g. `gemma-4-69ce8ad93186d46744cb42f1`.',
				},
			},
			required: ['owner', 'slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				collection: {
					$ref: 'huggingFace.Collection',
					nullable: true,
					description:
						'The collection when lookupStatus is `found`; otherwise null.',
				},
			},
		},
	}),
	'huggingFace.getDataset': () => ({
		vendorId: 'hugging_face.datasets.get',
		method: 'GET',
		path: '/v1/hugging-face/datasets/{owner}/{name}',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				dataset: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
						uid: { type: 'string', nullable: true },
						url: { type: 'string' },
						author: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						lastModified: { type: 'string', nullable: true },
						sha: { type: 'string', nullable: true },
						likes: { type: 'integer', nullable: true },
						downloads: { type: 'integer', nullable: true },
						downloadsAllTime: { type: 'integer', nullable: true },
						trendingScore: { type: 'number', nullable: true },
						gated: {
							description:
								'Whether access needs approval: `false`, `auto` (accepted on request) or `manual` (reviewed by the owner).',
							anyOf: [
								{ type: 'boolean', enum: [false] },
								{ type: 'string', enum: ['auto'] },
								{ type: 'string', enum: ['manual'] },
								{ nullable: true },
							],
						},
						disabled: { type: 'boolean', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						pipelineTag: {
							type: 'string',
							nullable: true,
							description:
								'Main task of a model, e.g. `text-generation`; null in dataset and Space results.',
						},
						library: {
							type: 'string',
							nullable: true,
							description:
								'Library a model is made for, e.g. `transformers`; null in dataset and Space results.',
						},
						license: { type: 'string', nullable: true },
						sdk: {
							type: 'string',
							nullable: true,
							description:
								'SDK of a Space, e.g. `gradio`; null in model and dataset results.',
						},
						parameters: {
							type: 'integer',
							nullable: true,
							description:
								'Parameter count of a model, when known; null in dataset and Space results.',
						},
						spaceStage: {
							type: 'string',
							nullable: true,
							description:
								'Run state of a Space, e.g. `RUNNING` or `SLEEPING`; null in model and dataset results.',
						},
						description: {
							type: 'string',
							nullable: true,
							description:
								'Description from the dataset card, trimmed. Read the README endpoint for the full card.',
						},
						citation: { type: 'string', nullable: true },
						paperswithcodeId: { type: 'string', nullable: true },
						mainSizeBytes: { type: 'integer', nullable: true },
						usedStorageBytes: { type: 'integer', nullable: true },
						languages: { type: 'array', items: { type: 'string' } },
						card: {
							type: 'object',
							nullable: true,
							additionalProperties: true,
							description:
								"The repository's card header (YAML front matter) as the author wrote it: licence, languages, datasets, base model, metrics and more.",
						},
					},
				},
			},
		},
	}),
	'huggingFace.getDatasetStatistics': () => ({
		vendorId: 'hugging_face.datasets.statistics.get',
		method: 'GET',
		path: '/v1/hugging-face/datasets/{owner}/{name}/statistics',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['config', 'query', 'config'],
			['split', 'query', 'split'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				config: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Subset (config) name, e.g. `plain_text`. Default: the dataset's first subset. An unknown name is refused with a 400.",
				},
				split: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Split name, e.g. `train`. Default: the subset's first split. An unknown name is refused with a 400.",
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the item was found. `restricted` means it exists but its content is gated.',
				},
				available: { type: 'boolean' },
				config: { type: 'string', nullable: true },
				split: { type: 'string', nullable: true },
				numExamples: { type: 'integer', nullable: true },
				isPartial: { type: 'boolean', nullable: true },
				columns: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							type: {
								type: 'string',
								description:
									'Statistics kind: `int`, `float`, `string_label`, `string_text`, `class_label`, `bool` and more.',
							},
							statistics: {
								type: 'object',
								additionalProperties: true,
								description:
									'Counts, minimum, maximum, mean, histogram or label frequencies, depending on the type.',
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getDatasetViewer': () => ({
		vendorId: 'hugging_face.datasets.viewer.get',
		method: 'GET',
		path: '/v1/hugging-face/datasets/{owner}/{name}/viewer',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the item was found. `restricted` means it exists but its content is gated.',
				},
				viewer: {
					type: 'object',
					nullable: true,
					properties: {
						status: {
							type: 'string',
							enum: ['available', 'unavailable'],
							description:
								"`available` when Hugging Face can show the dataset's rows; `unavailable` when it cannot.",
						},
						reason: {
							type: 'string',
							nullable: true,
							enum: [
								'disabled',
								'no_data_files',
								'empty',
								'unsupported_format',
								'too_large',
								'failed',
								'split_not_found',
								null,
							],
							description:
								'Why no rows are shown: `disabled` (the owner switched it off), `no_data_files`, `empty`, `unsupported_format`, `too_large`, `failed`, or `split_not_found` when a default lookup finds no split in the dataset. Null when rows are available.',
						},
						isPartial: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the figures cover only part of a very large dataset.',
						},
						supports: {
							type: 'object',
							properties: {
								preview: { type: 'boolean', nullable: true },
								viewer: { type: 'boolean', nullable: true },
								search: { type: 'boolean', nullable: true },
								filter: { type: 'boolean', nullable: true },
								statistics: { type: 'boolean', nullable: true },
							},
						},
						totalRows: { type: 'integer', nullable: true },
						parquetBytes: { type: 'integer', nullable: true },
						configs: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									numRows: { type: 'integer', nullable: true },
									numColumns: { type: 'integer', nullable: true },
									license: { type: 'string', nullable: true },
									homepage: { type: 'string', nullable: true },
									features: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												type: { type: 'string' },
												classNames: {
													type: 'array',
													nullable: true,
													items: { type: 'string' },
												},
											},
										},
									},
									splits: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												numRows: { type: 'integer', nullable: true },
												numBytes: { type: 'integer', nullable: true },
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getDiscussion': () => ({
		vendorId: 'hugging_face.repos.discussions.get',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions/{number}',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['number', 'path', 'number'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				number: {
					type: 'integer',
					minimum: 1,
					maximum: 10000000,
					description: 'Discussion number within the repository, e.g. `1`.',
				},
			},
			required: ['name', 'number', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repo: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				discussion: {
					type: 'object',
					nullable: true,
					description:
						'The discussion when lookupStatus is `found`; otherwise null.',
					properties: {
						number: { type: 'integer' },
						url: { type: 'string' },
						title: { type: 'string' },
						status: { type: 'string', nullable: true },
						isPullRequest: { type: 'boolean' },
						pinned: { type: 'boolean', nullable: true },
						createdAt: { type: 'string', nullable: true },
						author: { $ref: 'huggingFace.Owner', nullable: true },
						uid: { type: 'string', nullable: true },
						locked: { type: 'boolean', nullable: true },
						isReport: { type: 'boolean', nullable: true },
						pullRequest: {
							type: 'object',
							nullable: true,
							properties: {
								baseRef: { type: 'string', nullable: true },
								diffUrl: { type: 'string', nullable: true },
								conflictingFiles: { type: 'array', items: { type: 'string' } },
							},
						},
						events: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									type: {
										type: 'string',
										description:
											'`comment`, `status-change`, `commit`, `title-change`, `pinning-change` or another kind Hugging Face adds.',
									},
									createdAt: { type: 'string', nullable: true },
									author: { $ref: 'huggingFace.Owner', nullable: true },
									text: { type: 'string', nullable: true },
									html: { type: 'string', nullable: true },
									hidden: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether a moderator or the author hid the comment. Hidden comments have no text.',
									},
									edited: { type: 'boolean', nullable: true },
									editCount: { type: 'integer', nullable: true },
									isReport: { type: 'boolean', nullable: true },
									reactions: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												reaction: { type: 'string' },
												users: { type: 'array', items: { type: 'string' } },
												count: { type: 'integer', nullable: true },
											},
										},
									},
									newStatus: { type: 'string', nullable: true },
									newTitle: { type: 'string', nullable: true },
									commit: {
										type: 'object',
										nullable: true,
										properties: {
											sha: { type: 'string' },
											subject: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getKernel': () => ({
		vendorId: 'hugging_face.kernels.get',
		method: 'GET',
		path: '/v1/hugging-face/kernels/{owner}/{name}',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				kernel: { $ref: 'huggingFace.Kernel', nullable: true },
			},
		},
	}),
	'huggingFace.getModel': () => ({
		vendorId: 'hugging_face.models.get',
		method: 'GET',
		path: '/v1/hugging-face/models/{owner}/{name}',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
				include: {
					type: 'string',
					description:
						'Extra blocks, comma-separated: `config` (config.json), `spaces` (Spaces that use the model) and `security` (scan result).',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				model: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
						uid: { type: 'string', nullable: true },
						url: { type: 'string' },
						author: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						lastModified: { type: 'string', nullable: true },
						sha: { type: 'string', nullable: true },
						likes: { type: 'integer', nullable: true },
						downloads: { type: 'integer', nullable: true },
						downloadsAllTime: { type: 'integer', nullable: true },
						trendingScore: { type: 'number', nullable: true },
						gated: {
							description:
								'Whether access needs approval: `false`, `auto` (accepted on request) or `manual` (reviewed by the owner).',
							anyOf: [
								{ type: 'boolean', enum: [false] },
								{ type: 'string', enum: ['auto'] },
								{ type: 'string', enum: ['manual'] },
								{ nullable: true },
							],
						},
						disabled: { type: 'boolean', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						pipelineTag: {
							type: 'string',
							nullable: true,
							description:
								'Main task of a model, e.g. `text-generation`; null in dataset and Space results.',
						},
						library: {
							type: 'string',
							nullable: true,
							description:
								'Library a model is made for, e.g. `transformers`; null in dataset and Space results.',
						},
						license: { type: 'string', nullable: true },
						sdk: {
							type: 'string',
							nullable: true,
							description:
								'SDK of a Space, e.g. `gradio`; null in model and dataset results.',
						},
						parameters: {
							type: 'integer',
							nullable: true,
							description:
								'Parameter count of a model, when known; null in dataset and Space results.',
						},
						spaceStage: {
							type: 'string',
							nullable: true,
							description:
								'Run state of a Space, e.g. `RUNNING` or `SLEEPING`; null in model and dataset results.',
						},
						languages: { type: 'array', items: { type: 'string' } },
						datasets: { type: 'array', items: { type: 'string' } },
						baseModels: {
							type: 'object',
							nullable: true,
							properties: {
								relation: {
									type: 'string',
									nullable: true,
									description:
										'How this model relates to its base models: `finetune`, `adapter`, `merge` or `quantized`.',
								},
								models: { type: 'array', items: { type: 'string' } },
							},
						},
						derivedModelCounts: {
							type: 'object',
							nullable: true,
							properties: {
								adapter: { type: 'integer' },
								finetune: { type: 'integer' },
								merge: { type: 'integer' },
								quantized: { type: 'integer' },
							},
						},
						safetensors: {
							type: 'object',
							nullable: true,
							properties: {
								total: { type: 'integer', nullable: true },
								parameters: {
									type: 'object',
									additionalProperties: { type: 'number' },
								},
							},
						},
						gguf: {
							type: 'object',
							nullable: true,
							properties: {
								architecture: { type: 'string', nullable: true },
								contextLength: { type: 'integer', nullable: true },
								total: { type: 'integer', nullable: true },
								totalFileSize: { type: 'integer', nullable: true },
								bosToken: { type: 'string', nullable: true },
								eosToken: { type: 'string', nullable: true },
							},
						},
						transformers: {
							type: 'object',
							nullable: true,
							properties: {
								autoModel: { type: 'string', nullable: true },
								pipelineTag: { type: 'string', nullable: true },
								processor: { type: 'string', nullable: true },
							},
						},
						inferenceProviders: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									provider: { type: 'string' },
									status: { type: 'string', nullable: true },
									providerModelId: { type: 'string', nullable: true },
									task: { type: 'string', nullable: true },
									isModelAuthor: { type: 'boolean', nullable: true },
								},
							},
						},
						evalResults: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									filename: { type: 'string' },
									verified: { type: 'boolean', nullable: true },
									pullRequest: { type: 'integer', nullable: true },
									data: {
										type: 'object',
										nullable: true,
										additionalProperties: true,
									},
								},
							},
						},
						usedStorageBytes: { type: 'integer', nullable: true },
						maskToken: { type: 'string', nullable: true },
						widgetExamples: {
							type: 'array',
							items: { type: 'object', additionalProperties: true },
						},
						card: {
							type: 'object',
							nullable: true,
							additionalProperties: true,
							description:
								"The repository's card header (YAML front matter) as the author wrote it: licence, languages, datasets, base model, metrics and more.",
						},
						config: {
							type: 'object',
							nullable: true,
							additionalProperties: true,
							description:
								"The model's config.json. Only with `include=config`; otherwise null.",
						},
						spaces: {
							type: 'array',
							nullable: true,
							description:
								'Ids of Spaces that use the model. Only with `include=spaces`; otherwise null.',
							items: { type: 'string' },
						},
						security: {
							type: 'object',
							nullable: true,
							description:
								'Security scan result. Only with `include=security`; otherwise null.',
							properties: {
								scansDone: { type: 'boolean', nullable: true },
								filesWithIssues: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											path: { type: 'string', nullable: true },
											level: { type: 'string', nullable: true },
											message: { type: 'string', nullable: true },
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getPaper': () => ({
		vendorId: 'hugging_face.papers.get',
		method: 'GET',
		path: '/v1/hugging-face/papers/{arxivId}',
		fields: [
			['arxivId', 'path', 'arxivId'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				arxivId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{4}\\.\\d{4,5}(?:v\\d+)?$' },
						{ type: 'integer' },
					],
					description:
						'arXiv id of the paper, e.g. `1706.03762`. A version suffix (`v2`) is ignored: Hugging Face keeps one page per paper.',
				},
				include: {
					type: 'string',
					description:
						'Extra blocks, comma-separated: `comments` and `upvoters`. Both are null without it.',
				},
			},
			required: ['arxivId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				paper: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: { type: 'string', nullable: true },
						url: { type: 'string' },
						summary: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						upvotes: { type: 'integer', nullable: true },
						numComments: { type: 'integer', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						githubRepo: { type: 'string', nullable: true },
						githubStars: {
							type: 'integer',
							nullable: true,
							description:
								'Stars on the linked GitHub repository; null in paper search results.',
						},
						organization: { type: 'string', nullable: true },
						submittedBy: {
							$ref: 'huggingFace.Owner',
							nullable: true,
							description:
								'Who put the paper on the daily list; null in paper search results.',
						},
						submittedOnDailyAt: {
							type: 'string',
							nullable: true,
							description:
								'When the paper was added to the daily list (ISO-8601); null in paper search results.',
						},
						aiSummary: { type: 'string', nullable: true },
						aiKeywords: { type: 'array', items: { type: 'string' } },
						authors: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									account: { $ref: 'huggingFace.Owner', nullable: true },
									claimStatus: {
										type: 'string',
										nullable: true,
										description:
											'Whether the author claimed the paper, e.g. `claimed_verified`.',
									},
									hidden: { type: 'boolean', nullable: true },
								},
							},
						},
						projectUrl: { type: 'string', nullable: true },
						aiSummaryModel: { type: 'string', nullable: true },
						mediaUrls: { type: 'array', items: { type: 'string' } },
						discussionId: { type: 'string', nullable: true },
						linked: {
							type: 'object',
							properties: {
								models: { type: 'array', items: { $ref: 'huggingFace.Model' } },
								datasets: {
									type: 'array',
									items: { $ref: 'huggingFace.Model' },
								},
								spaces: { type: 'array', items: { $ref: 'huggingFace.Model' } },
								totalModels: { type: 'integer', nullable: true },
								totalDatasets: { type: 'integer', nullable: true },
								totalSpaces: { type: 'integer', nullable: true },
							},
						},
						comments: {
							type: 'array',
							nullable: true,
							description:
								'Comments with replies. Only with `include=comments`; otherwise null.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									author: { $ref: 'huggingFace.Owner', nullable: true },
									createdAt: { type: 'string', nullable: true },
									text: { type: 'string', nullable: true },
									html: { type: 'string', nullable: true },
									hidden: {
										type: 'boolean',
										nullable: true,
										description:
											'Whether the comment was hidden. Hidden comments have no text.',
									},
									edited: { type: 'boolean', nullable: true },
									parentId: {
										type: 'string',
										nullable: true,
										description:
											'Id of the comment this replies to, or null for top-level comments.',
									},
									reactions: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												reaction: { type: 'string' },
												count: { type: 'integer', nullable: true },
												users: { type: 'array', items: { type: 'string' } },
											},
										},
									},
								},
							},
						},
						upvoters: {
							type: 'array',
							nullable: true,
							description:
								'Accounts that upvoted. Only with `include=upvoters`; otherwise null.',
							items: { $ref: 'huggingFace.Owner' },
						},
					},
				},
			},
		},
	}),
	'huggingFace.getPaperContent': () => ({
		vendorId: 'hugging_face.papers.content.get',
		method: 'GET',
		path: '/v1/hugging-face/papers/{arxivId}/content',
		fields: [['arxivId', 'path', 'arxivId']],
		input: {
			type: 'object',
			properties: {
				arxivId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{4}\\.\\d{4,5}(?:v\\d+)?$' },
						{ type: 'integer' },
					],
					description:
						'arXiv id of the paper, e.g. `1706.03762`. A version suffix (`v2`) is ignored: Hugging Face keeps one page per paper.',
				},
			},
			required: ['arxivId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				content: {
					type: 'object',
					nullable: true,
					properties: {
						markdown: { type: 'string' },
						sizeBytes: { type: 'integer' },
						sourceUrl: { type: 'string' },
					},
				},
			},
		},
	}),
	'huggingFace.getProfile': () => ({
		vendorId: 'hugging_face.accounts.profile.get',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}/profile',
		fields: [['name', 'path', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						type: { type: 'string', enum: ['user', 'org'] },
						username: { type: 'string' },
						communityScore: { type: 'integer', nullable: true },
						followerCount: { type: 'integer', nullable: true },
						status: { type: 'string', nullable: true },
						readme: {
							type: 'string',
							nullable: true,
							description:
								"The organization's profile README, as HTML. Organizations only.",
						},
						memberCount: { type: 'integer', nullable: true },
						members: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
						emailDomains: { type: 'array', items: { type: 'string' } },
						blogPosts: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									slug: { type: 'string' },
									title: { type: 'string', nullable: true },
									url: { type: 'string' },
									publishedAt: { type: 'string', nullable: true },
									upvotes: { type: 'integer', nullable: true },
								},
							},
						},
						papers: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
									url: { type: 'string' },
									upvotes: { type: 'integer', nullable: true },
								},
							},
						},
						collections: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									slug: { type: 'string' },
									title: { type: 'string', nullable: true },
									url: { type: 'string' },
									itemCount: {
										type: 'integer',
										nullable: true,
										description:
											'Items in the collection. The profile shows a preview and no total, so this is null unless the page carries a count.',
									},
									upvotes: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.getReadme': () => ({
		vendorId: 'hugging_face.repos.readme.get',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/readme',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
			},
			required: ['name', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repo: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				readme: {
					type: 'object',
					nullable: true,
					description:
						'The README when the repository has one; null when it has none or was not found.',
					properties: {
						markdown: {
							type: 'string',
							description:
								'The README file as written, including the YAML header the card keeps its metadata in.',
						},
						sizeBytes: { type: 'integer' },
						revision: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'huggingFace.getSpace': () => ({
		vendorId: 'hugging_face.spaces.get',
		method: 'GET',
		path: '/v1/hugging-face/spaces/{owner}/{name}',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				space: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
						uid: { type: 'string', nullable: true },
						url: { type: 'string' },
						author: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						lastModified: { type: 'string', nullable: true },
						sha: { type: 'string', nullable: true },
						likes: { type: 'integer', nullable: true },
						downloads: { type: 'integer', nullable: true },
						downloadsAllTime: { type: 'integer', nullable: true },
						trendingScore: { type: 'number', nullable: true },
						gated: {
							description:
								'Whether access needs approval: `false`, `auto` (accepted on request) or `manual` (reviewed by the owner).',
							anyOf: [
								{ type: 'boolean', enum: [false] },
								{ type: 'string', enum: ['auto'] },
								{ type: 'string', enum: ['manual'] },
								{ nullable: true },
							],
						},
						disabled: { type: 'boolean', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						pipelineTag: {
							type: 'string',
							nullable: true,
							description:
								'Main task of a model, e.g. `text-generation`; null in dataset and Space results.',
						},
						library: {
							type: 'string',
							nullable: true,
							description:
								'Library a model is made for, e.g. `transformers`; null in dataset and Space results.',
						},
						license: { type: 'string', nullable: true },
						sdk: {
							type: 'string',
							nullable: true,
							description:
								'SDK of a Space, e.g. `gradio`; null in model and dataset results.',
						},
						parameters: {
							type: 'integer',
							nullable: true,
							description:
								'Parameter count of a model, when known; null in dataset and Space results.',
						},
						spaceStage: {
							type: 'string',
							nullable: true,
							description:
								'Run state of a Space, e.g. `RUNNING` or `SLEEPING`; null in model and dataset results.',
						},
						subdomain: { type: 'string', nullable: true },
						appUrl: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						models: { type: 'array', items: { type: 'string' } },
						datasets: { type: 'array', items: { type: 'string' } },
						runtime: {
							type: 'object',
							nullable: true,
							properties: {
								stage: {
									type: 'string',
									nullable: true,
									description:
										'Run state: `RUNNING`, `SLEEPING`, `BUILDING`, `RUNTIME_ERROR`, `PAUSED` and more.',
								},
								hardware: { type: 'string', nullable: true },
								requestedHardware: { type: 'string', nullable: true },
								replicas: { type: 'integer', nullable: true },
								requestedReplicas: { type: 'integer', nullable: true },
								errorMessage: { type: 'string', nullable: true },
							},
						},
						card: {
							type: 'object',
							nullable: true,
							additionalProperties: true,
							description:
								"The repository's card header (YAML front matter) as the author wrote it: licence, languages, datasets, base model, metrics and more.",
						},
					},
				},
			},
		},
	}),
	'huggingFace.listAccountRepos': () => ({
		vendorId: 'hugging_face.accounts.repos.list',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}/repos',
		fields: [
			['name', 'path', 'name'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				type: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: '`models` (default), `datasets` or `spaces`.',
				},
				sort: {
					type: 'string',
					enum: [
						'downloads',
						'likes',
						'likes7d',
						'likes30d',
						'trending',
						'created',
						'updated',
					],
					description:
						'Sort order: `downloads`, `likes`, `likes7d`, `likes30d`, `trending`, `created` or `updated`. Default: `updated`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listActivity': () => ({
		vendorId: 'hugging_face.accounts.activity.list',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}/activity',
		fields: [
			['name', 'path', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				accountType: {
					type: 'string',
					nullable: true,
					enum: ['user', 'org', null],
				},
				activity: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							at: { type: 'string' },
							type: {
								type: 'string',
								description:
									'Kind of activity: `update`, `like`, `upvote`, `publish`, `discussion`, `paper`, `paper-daily`, `blog` and more.',
							},
							actor: {
								type: 'object',
								properties: {
									username: { type: 'string' },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							target: {
								type: 'object',
								properties: {
									kind: {
										type: 'string',
										description:
											'What the activity is about: `repo`, `collection`, `paper`, `blog`, `changelog`, `discussion` or another kind Hugging Face adds.',
									},
									id: {
										type: 'string',
										nullable: true,
										description:
											'Id of the target: a repository id, paper id, collection slug or post slug.',
									},
									repoType: {
										type: 'string',
										nullable: true,
										enum: ['model', 'dataset', 'space', null],
									},
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									likes: { type: 'integer', nullable: true },
									downloads: { type: 'integer', nullable: true },
									upvotes: { type: 'integer', nullable: true },
									lastModified: { type: 'string', nullable: true },
									discussionNumber: { type: 'integer', nullable: true },
									commentCount: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listBlogPosts': () => ({
		vendorId: 'hugging_face.blog.posts.list',
		method: 'GET',
		path: '/v1/hugging-face/blog/posts',
		fields: [
			['source', 'query', 'source'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				source: {
					type: 'string',
					enum: ['official', 'community'],
					description:
						'`official` (the company blog) or `community` (default).',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'trending'],
					description:
						'Community posts only: `recent` (default) or `trending`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 20.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				source: { type: 'string', enum: ['official', 'community'] },
				totalCount: { type: 'integer', nullable: true },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: { type: 'string', nullable: true },
							title: { type: 'string' },
							url: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							upvotes: { type: 'integer', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							authors: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
						},
					},
				},
				page: { $ref: 'huggingFace.Page2' },
			},
		},
	}),
	'huggingFace.listBuckets': () => ({
		vendorId: 'hugging_face.accounts.buckets.list',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}/buckets',
		fields: [
			['name', 'path', 'name'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only buckets whose id contains this text.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				buckets: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							uid: { type: 'string', nullable: true },
							url: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							sizeBytes: { type: 'integer', nullable: true },
							fileCount: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'huggingFace.listChanges': () => ({
		vendorId: 'hugging_face.changes.list',
		method: 'GET',
		path: '/v1/hugging-face/changes',
		fields: [
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces', 'papers', 'blog'],
					description:
						'What to list: `models`, `datasets`, `spaces`, `papers` or `blog`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 100.',
				},
			},
			required: ['type'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				type: { type: 'string' },
				changes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							id: { type: 'string', nullable: true },
							lastModified: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'huggingFace.listCommits': () => ({
		vendorId: 'hugging_face.repos.commits.list',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/commits',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Items per page, 1-50. A page can hold fewer. Default: 50.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: ['name', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the item was found. `restricted` means it exists but its content is gated.',
				},
				repo: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				totalCount: { type: 'integer', nullable: true },
				commits: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							sha: { type: 'string' },
							title: { type: 'string', nullable: true },
							message: { type: 'string', nullable: true },
							committedAt: { type: 'string', nullable: true },
							authors: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										username: { type: 'string', nullable: true },
										avatarUrl: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				page: { $ref: 'huggingFace.Page2' },
			},
		},
	}),
	'huggingFace.listDailyPapers': () => ({
		vendorId: 'hugging_face.papers.daily.list',
		method: 'GET',
		path: '/v1/hugging-face/papers/daily',
		fields: [
			['date', 'query', 'date'],
			['week', 'query', 'week'],
			['month', 'query', 'month'],
			['sort', 'query', 'sort'],
			['submitter', 'query', 'submitter'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				date: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'A day, `YYYY-MM-DD`. Not later than today (UTC). Use one of `date`, `week` or `month`.',
				},
				week: {
					type: 'string',
					pattern: '^\\d{4}-W(?:0[1-9]|[1-4]\\d|5[0-2])$',
					description:
						'An ISO week, `YYYY-Www` from `W01` to `W52`, e.g. `2026-W44`. Use one of `date`, `week` or `month`.',
				},
				month: {
					type: 'string',
					pattern: '^\\d{4}-(?:0[1-9]|1[0-2])$',
					description:
						'A month, `YYYY-MM`. Use one of `date`, `week` or `month`.',
				},
				sort: {
					type: 'string',
					enum: ['publishedAt', 'trending'],
					description: '`publishedAt` (default) or `trending`.',
				},
				submitter: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only papers this account put on the daily list.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 50.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				papers: { type: 'array', items: { $ref: 'huggingFace.Paper' } },
				page: { $ref: 'huggingFace.Page2' },
			},
		},
	}),
	'huggingFace.listDatasetRows': () => ({
		vendorId: 'hugging_face.datasets.rows.list',
		method: 'GET',
		path: '/v1/hugging-face/datasets/{owner}/{name}/rows',
		fields: [
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['config', 'query', 'config'],
			['split', 'query', 'split'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				config: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Subset (config) name, e.g. `plain_text`. Default: the dataset's first subset. An unknown name is refused with a 400.",
				},
				split: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Split name, e.g. `train`. Default: the subset's first split. An unknown name is refused with a 400.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000000,
					description:
						'Page number (1-based), `limit` rows a page. Default: 1.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 20.',
				},
			},
			required: ['name', 'owner'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the item was found. `restricted` means it exists but its content is gated.',
				},
				viewerStatus: {
					type: 'string',
					enum: ['available', 'unavailable'],
					description:
						"`available` when Hugging Face can show the dataset's rows; `unavailable` when it cannot.",
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: [
						'disabled',
						'no_data_files',
						'empty',
						'unsupported_format',
						'too_large',
						'failed',
						'split_not_found',
						null,
					],
					description:
						'Why no rows are shown: `disabled` (the owner switched it off), `no_data_files`, `empty`, `unsupported_format`, `too_large`, `failed`, or `split_not_found` when a default lookup finds no split in the dataset. Null when rows are available.',
				},
				config: { type: 'string', nullable: true },
				split: { type: 'string', nullable: true },
				totalRows: { type: 'integer', nullable: true },
				columns: {
					type: 'array',
					items: {
						type: 'object',
						properties: { name: { type: 'string' }, type: { type: 'string' } },
					},
				},
				rows: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							index: { type: 'integer' },
							values: {
								type: 'object',
								additionalProperties: true,
								description:
									'Column values. Images and audio are links to files Hugging Face hosts.',
							},
							truncatedColumns: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				isPartial: { type: 'boolean', nullable: true },
				page: {
					type: 'object',
					properties: {
						offset: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Page number to pass as `page` for the next page; null on the last page.',
						},
						nextOffset: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'huggingFace.listDiscussions': () => ({
		vendorId: 'hugging_face.repos.discussions.list',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['status', 'query', 'status'],
			['type', 'query', 'type'],
			['sort', 'query', 'sort'],
			['author', 'query', 'author'],
			['query', 'query', 'query'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				status: {
					type: 'string',
					enum: ['all', 'open', 'closed'],
					description: '`all` (default), `open` or `closed`.',
				},
				type: {
					type: 'string',
					enum: ['all', 'discussion', 'pull_request'],
					description: '`all` (default), `discussion` or `pull_request`.',
				},
				sort: {
					type: 'string',
					enum: ['recently-created', 'trending', 'reactions'],
					description:
						'`recently-created` (default), `trending` or `reactions`.',
				},
				author: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only discussions opened by this account.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text in titles.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: ['name', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repo: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				discussionsEnabled: { type: 'boolean', nullable: true },
				totalCount: { type: 'integer', nullable: true },
				closedCount: {
					type: 'integer',
					nullable: true,
					description:
						'Closed discussions in the repository. Present on the first page only: null on later pages.',
				},
				discussions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							number: { type: 'integer' },
							url: { type: 'string' },
							title: { type: 'string' },
							status: { type: 'string', nullable: true },
							isPullRequest: { type: 'boolean' },
							pinned: { type: 'boolean', nullable: true },
							createdAt: { type: 'string', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							reactionUserCount: { type: 'integer', nullable: true },
							topReactions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										reaction: { type: 'string' },
										count: { type: 'integer', nullable: true },
									},
								},
							},
							author: { $ref: 'huggingFace.Owner', nullable: true },
						},
					},
				},
				page: { $ref: 'huggingFace.Page2' },
			},
		},
	}),
	'huggingFace.listFiles': () => ({
		vendorId: 'hugging_face.repos.files.list',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/files',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['revision', 'query', 'revision'],
			['path', 'query', 'path'],
			['recursive', 'query', 'recursive'],
			['includeLastCommit', 'query', 'includeLastCommit'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				revision: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9][A-Za-z0-9._/-]*$',
					description:
						'Branch, tag or commit. Default: the default branch (`main`).',
				},
				path: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description: 'Folder to list. Default: the repository root.',
				},
				recursive: {
					type: 'string',
					enum: ['true', 'false'],
					description: '`true` to list every file below the folder.',
				},
				includeLastCommit: {
					type: 'string',
					enum: ['true', 'false'],
					description:
						'`true` to add the last commit that touched each file. Pages are then at most 100 entries.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repo: {
					type: 'object',
					nullable: true,
					description:
						'The repository when it exists and is public, even if the requested folder does not.',
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['path_not_found', 'repo_not_found', null],
					description:
						'Why nothing was found: `path_not_found` when the repository exists but the folder does not, `repo_not_found` when the repository does not exist or is private. Null when found.',
				},
				files: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							path: { type: 'string' },
							type: { type: 'string', enum: ['file', 'directory'] },
							sizeBytes: { type: 'integer', nullable: true },
							blobId: { type: 'string', nullable: true },
							lfs: {
								type: 'object',
								nullable: true,
								properties: {
									sha256: { type: 'string', nullable: true },
									sizeBytes: { type: 'integer', nullable: true },
									pointerSize: { type: 'integer', nullable: true },
								},
							},
							lastCommit: {
								type: 'object',
								nullable: true,
								description:
									'Last commit that touched the file. Only with `includeLastCommit=true`.',
								properties: {
									sha: { type: 'string' },
									title: { type: 'string', nullable: true },
									committedAt: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listFollowers': () => ({
		vendorId: 'hugging_face.accounts.followers.list',
		method: 'GET',
		path: '/v1/hugging-face/accounts/{name}/followers',
		fields: [
			['name', 'path', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				limit: {
					type: 'integer',
					minimum: 10,
					maximum: 1000,
					description: 'Accounts per page, 10-1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				accounts: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listFollowing': () => ({
		vendorId: 'hugging_face.users.following.list',
		method: 'GET',
		path: '/v1/hugging-face/users/{name}/following',
		fields: [
			['name', 'path', 'name'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				accounts: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listInferenceModels': () => ({
		vendorId: 'hugging_face.inference_providers.models.list',
		method: 'GET',
		path: '/v1/hugging-face/inference-providers/models',
		fields: [
			['query', 'query', 'query'],
			['provider', 'query', 'provider'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only models whose id contains this text.',
				},
				provider: {
					type: 'string',
					pattern: '^[a-z0-9-]{1,40}$',
					description: 'Only models this provider serves.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				models: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							owner: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							inputModalities: { type: 'array', items: { type: 'string' } },
							outputModalities: { type: 'array', items: { type: 'string' } },
							providers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										provider: { type: 'string' },
										status: { type: 'string', nullable: true },
										contextLength: { type: 'integer', nullable: true },
										inputPricePerMillionTokens: {
											type: 'number',
											nullable: true,
										},
										outputPricePerMillionTokens: {
											type: 'number',
											nullable: true,
										},
										isFree: { type: 'boolean', nullable: true },
										supportsTools: {
											type: 'boolean',
											nullable: true,
											description:
												'Whether tool calls are supported, when the provider reports it.',
										},
										supportsStructuredOutput: {
											type: 'boolean',
											nullable: true,
											description:
												'Whether structured output is supported, when the provider reports it.',
										},
										firstTokenLatencyMs: { type: 'number', nullable: true },
										tokensPerSecond: { type: 'number', nullable: true },
										isModelAuthor: { type: 'boolean', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'huggingFace.listLikers': () => ({
		vendorId: 'hugging_face.repos.likers.list',
		method: 'GET',
		path: '/v1/hugging-face/repos/{repoType}/{owner}/{name}/likers',
		fields: [
			['repoType', 'path', 'repoType'],
			['owner', 'path', 'owner'],
			['name', 'path', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				repoType: {
					type: 'string',
					enum: ['models', 'datasets', 'spaces'],
					description: 'Repository type: `models`, `datasets` or `spaces`.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Owner of the repository: a user or organization name.',
				},
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Repository name, without the owner.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name', 'owner', 'repoType'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				repo: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						type: { type: 'string', enum: ['model', 'dataset', 'space'] },
					},
				},
				totalCount: { type: 'integer', nullable: true },
				likers: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listLikes': () => ({
		vendorId: 'hugging_face.users.likes.list',
		method: 'GET',
		path: '/v1/hugging-face/users/{name}/likes',
		fields: [
			['name', 'path', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				likes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							likedAt: { type: 'string', nullable: true },
							repo: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									type: {
										type: 'string',
										description:
											'What was liked: `model`, `dataset`, `space`, `kernel`, or a kind Hugging Face adds later (passed through, so a new kind never drops a like).',
									},
									url: {
										type: 'string',
										nullable: true,
										description:
											'Page URL. Null for a kind this API does not know the page of.',
									},
								},
							},
						},
					},
				},
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listOrganizationMembers': () => ({
		vendorId: 'hugging_face.organizations.members.list',
		method: 'GET',
		path: '/v1/hugging-face/organizations/{name}/members',
		fields: [
			['name', 'path', 'name'],
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Hugging Face user or organization name, e.g. `clem`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only members whose name contains this text.',
				},
				limit: {
					type: 'integer',
					minimum: 10,
					maximum: 1000,
					description: 'Members per page, 10-1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				members: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.listPaperRepos': () => ({
		vendorId: 'hugging_face.papers.repos.list',
		method: 'GET',
		path: '/v1/hugging-face/papers/{arxivId}/repos',
		fields: [['arxivId', 'path', 'arxivId']],
		input: {
			type: 'object',
			properties: {
				arxivId: {
					anyOf: [
						{ type: 'string', pattern: '^\\d{4}\\.\\d{4,5}(?:v\\d+)?$' },
						{ type: 'integer' },
					],
					description:
						'arXiv id of the paper, e.g. `1706.03762`. A version suffix (`v2`) is ignored: Hugging Face keeps one page per paper.',
				},
			},
			required: ['arxivId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				models: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				datasets: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				spaces: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				cappedLists: {
					type: 'object',
					description:
						'At most 100 repositories of each kind are listed, with no way to page and no total. True means the list is full, so more exist; the totals are `linked.totalModels`, `totalDatasets` and `totalSpaces` of the paper endpoint.',
					properties: {
						models: { type: 'boolean' },
						datasets: { type: 'boolean' },
						spaces: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'huggingFace.listPosts': () => ({
		vendorId: 'hugging_face.posts.list',
		method: 'GET',
		path: '/v1/hugging-face/posts',
		fields: [['page', 'query', 'page']],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Page number (1-based). Default: 1.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				totalCount: { type: 'integer', nullable: true },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: { type: 'string' },
							url: { type: 'string' },
							author: { $ref: 'huggingFace.Owner', nullable: true },
							text: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							impressions: { type: 'integer', nullable: true },
							language: { type: 'string', nullable: true },
							attachments: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										type: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
							mentions: { type: 'array', items: { type: 'string' } },
							reactions: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										reaction: { type: 'string' },
										count: { type: 'integer', nullable: true },
										users: { type: 'array', items: { type: 'string' } },
									},
								},
							},
						},
					},
				},
				page: { $ref: 'huggingFace.Page2' },
			},
		},
	}),
	'huggingFace.listTags': () => ({
		vendorId: 'hugging_face.tags.list',
		method: 'GET',
		path: '/v1/hugging-face/tags',
		fields: [
			['kind', 'query', 'kind'],
			['group', 'query', 'group'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				kind: {
					type: 'string',
					enum: ['models', 'datasets'],
					description: '`models` (default) or `datasets`.',
				},
				group: {
					type: 'string',
					pattern: '^[a-z_]{2,30}$',
					description:
						'Tag group to list. Models accept groups such as `pipeline_tag`, `library` or `language`; datasets accept groups such as `task_categories`, `modality` or `format`. Unknown groups for the kind are refused.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only tags whose id or label contains this text.',
				},
			},
			required: ['group'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				kind: { type: 'string', enum: ['models', 'datasets'] },
				group: { type: 'string' },
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							label: { type: 'string', nullable: true },
							group: { type: 'string', nullable: true },
							subGroup: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'huggingFace.listTrending': () => ({
		vendorId: 'hugging_face.trending.list',
		method: 'GET',
		path: '/v1/hugging-face/trending',
		fields: [
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: ['all', 'model', 'dataset', 'space'],
					description: '`all` (default), `model`, `dataset` or `space`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 20,
					description:
						'Items per page, 1-20. A page can hold fewer. Default: 20.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: {
					type: 'array',
					description:
						'Trending repositories in the order the platform ranks them, most trending first within each kind.',
					items: { $ref: 'huggingFace.Model' },
				},
			},
		},
	}),
	'huggingFace.searchAll': () => ({
		vendorId: 'hugging_face.search.global',
		method: 'GET',
		path: '/v1/hugging-face/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text.',
				},
				type: {
					type: 'string',
					enum: [
						'model',
						'dataset',
						'space',
						'org',
						'user',
						'paper',
						'collection',
						'bucket',
						'kernel',
						'blog',
					],
					description: 'Only this kind of result. Omit to search everything.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				models: { $ref: 'huggingFace.Model2' },
				datasets: { $ref: 'huggingFace.Model2' },
				spaces: { $ref: 'huggingFace.Model2' },
				organizations: { $ref: 'huggingFace.Model2' },
				users: { $ref: 'huggingFace.Model2' },
				papers: { $ref: 'huggingFace.Model2' },
				collections: { $ref: 'huggingFace.Model2' },
				buckets: { $ref: 'huggingFace.Model2' },
				kernels: { $ref: 'huggingFace.Model2' },
				blogs: { $ref: 'huggingFace.Model2' },
			},
		},
	}),
	'huggingFace.searchCollections': () => ({
		vendorId: 'hugging_face.collections.search',
		method: 'GET',
		path: '/v1/hugging-face/collections',
		fields: [
			['query', 'query', 'query'],
			['owner', 'query', 'owner'],
			['item', 'query', 'item'],
			['sort', 'query', 'sort'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text in titles and descriptions.',
				},
				owner: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only collections this account curates.',
				},
				item: {
					type: 'string',
					pattern:
						'^(?:models|datasets|spaces)\\/[A-Za-z0-9][A-Za-z0-9._-]{0,95}\\/[A-Za-z0-9][A-Za-z0-9._-]{0,95}$|^papers\\/[A-Za-z0-9./-]{1,40}$',
					description:
						'Only collections that contain this item, e.g. `models/openai-community/gpt2` or `papers/1706.03762`.',
				},
				sort: {
					type: 'string',
					enum: ['trending', 'upvotes', 'lastModified'],
					description: '`trending` (default), `upvotes` or `lastModified`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 10.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				collections: {
					type: 'array',
					items: { $ref: 'huggingFace.Collection' },
				},
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchDatasets': () => ({
		vendorId: 'hugging_face.datasets.search',
		method: 'GET',
		path: '/v1/hugging-face/datasets',
		fields: [
			['query', 'query', 'query'],
			['author', 'query', 'author'],
			['language', 'query', 'language'],
			['license', 'query', 'license'],
			['tags', 'query', 'tags'],
			['gated', 'query', 'gated'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text. Matches repository ids, tags and card text.',
				},
				author: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only repositories owned by this user or organization.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z0-9_-]{1,20}$',
					description: 'Language code tag, e.g. `en`.',
				},
				license: {
					type: 'string',
					pattern: '^[A-Za-z0-9_.+-]{1,60}$',
					description: 'Licence id, e.g. `apache-2.0` or `cc-by-4.0`.',
				},
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					pattern: '^[A-Za-z0-9_.:/+-]+(,[A-Za-z0-9_.:/+-]+)*$',
					description:
						'Comma-separated tags the repository must all have, e.g. `text-classification,pytorch` or `license:mit`.',
				},
				gated: {
					type: 'string',
					enum: ['true', 'false'],
					description: '`true` for gated datasets only, `false` to hide them.',
				},
				sort: {
					type: 'string',
					enum: [
						'downloads',
						'likes',
						'likes7d',
						'likes30d',
						'trending',
						'created',
						'updated',
					],
					description:
						'Sort order: `downloads` (last 30 days), `likes`, `likes7d`, `likes30d`, `trending`, `created` or `updated`. Default: `trending`. Datasets sorted by `likes30d` need a `query` or an `author`.',
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'`desc` (default) or `asc`. `asc` only works with `sort=created`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchKernels': () => ({
		vendorId: 'hugging_face.kernels.search',
		method: 'GET',
		path: '/v1/hugging-face/kernels',
		fields: [
			['query', 'query', 'query'],
			['author', 'query', 'author'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only kernels whose id contains this text.',
				},
				author: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only kernels owned by this account.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				kernels: { type: 'array', items: { $ref: 'huggingFace.Kernel' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchModels': () => ({
		vendorId: 'hugging_face.models.search',
		method: 'GET',
		path: '/v1/hugging-face/models',
		fields: [
			['query', 'query', 'query'],
			['author', 'query', 'author'],
			['pipelineTag', 'query', 'pipelineTag'],
			['library', 'query', 'library'],
			['language', 'query', 'language'],
			['license', 'query', 'license'],
			['tags', 'query', 'tags'],
			['baseModel', 'query', 'baseModel'],
			['relation', 'query', 'relation'],
			['gated', 'query', 'gated'],
			['inferenceProvider', 'query', 'inferenceProvider'],
			['minParameters', 'query', 'minParameters'],
			['maxParameters', 'query', 'maxParameters'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text. Matches repository ids, tags and card text.',
				},
				author: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only repositories owned by this user or organization.',
				},
				pipelineTag: {
					type: 'string',
					pattern: '^[a-z0-9-]{1,60}$',
					description:
						'Task, e.g. `text-generation` or `text-to-image`. List them with the tags endpoint.',
				},
				library: {
					type: 'string',
					pattern: '^[A-Za-z0-9_.-]{1,60}$',
					description:
						'Library tag, e.g. `transformers`, `diffusers` or `gguf`.',
				},
				language: {
					type: 'string',
					pattern: '^[A-Za-z0-9_-]{1,20}$',
					description: 'Language code tag, e.g. `en` or `ja`.',
				},
				license: {
					type: 'string',
					pattern: '^[A-Za-z0-9_.+-]{1,60}$',
					description: 'Licence id, e.g. `apache-2.0` or `mit`.',
				},
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					pattern: '^[A-Za-z0-9_.:/+-]+(,[A-Za-z0-9_.:/+-]+)*$',
					description:
						'Comma-separated tags the repository must all have, e.g. `text-classification,pytorch` or `license:mit`.',
				},
				baseModel: {
					type: 'string',
					pattern:
						'^[A-Za-z0-9][A-Za-z0-9._-]{0,95}\\/[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description:
						'Only models built from this base model. Use with `relation`.',
				},
				relation: {
					type: 'string',
					enum: ['finetune', 'adapter', 'merge', 'quantized'],
					description:
						'How the models relate to `baseModel`: `finetune`, `adapter`, `merge` or `quantized`.',
				},
				gated: {
					type: 'string',
					enum: ['true', 'false'],
					description: '`true` for gated models only, `false` to hide them.',
				},
				inferenceProvider: {
					type: 'string',
					pattern: '^[a-z0-9-]{1,40}$',
					description:
						'Only models a hosted inference provider serves: a provider id, or `all` for any provider.',
				},
				minParameters: {
					type: 'string',
					pattern: '^\\d+(?:\\.\\d+)?[KMBTkmbt]?$',
					description: 'Smallest parameter count, e.g. `500M` or `7B`.',
				},
				maxParameters: {
					type: 'string',
					pattern: '^\\d+(?:\\.\\d+)?[KMBTkmbt]?$',
					description: 'Largest parameter count, e.g. `500M` or `7B`.',
				},
				sort: {
					type: 'string',
					enum: [
						'downloads',
						'likes',
						'likes7d',
						'likes30d',
						'trending',
						'created',
						'updated',
					],
					description:
						'Sort order: `downloads` (last 30 days), `likes`, `likes7d`, `likes30d`, `trending`, `created` or `updated`. Default: `trending`.',
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'`desc` (default) or `asc`. `asc` only works with `sort=created`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchPapers': () => ({
		vendorId: 'hugging_face.papers.search',
		method: 'GET',
		path: '/v1/hugging-face/papers',
		fields: [
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text. Without it the endpoint lists the newest papers. A search returns up to 120 papers and has no further pages.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				papers: { type: 'array', items: { $ref: 'huggingFace.Paper' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchReadmes': () => ({
		vendorId: 'hugging_face.search.fulltext',
		method: 'GET',
		path: '/v1/hugging-face/search/readmes',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search text.',
				},
				type: {
					type: 'string',
					enum: ['model', 'dataset', 'space'],
					description: 'Only this kind of repository.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Items per page, 1-100. A page can hold fewer. Default: 20.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					description:
						'Page number (1-based), `limit` hits a page. Default: 1. At most 500 hits can be skipped, so deeper pages are not offered.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				estimatedTotalHits: { type: 'integer', nullable: true },
				hits: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							repoId: { type: 'string' },
							type: { type: 'string', enum: ['model', 'dataset', 'space'] },
							url: { type: 'string' },
							fileName: { type: 'string', nullable: true },
							isReadme: { type: 'boolean', nullable: true },
							likes: { type: 'integer', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							tags: { type: 'string', nullable: true },
							snippet: {
								type: 'string',
								nullable: true,
								description:
									'Matching text, with the match wrapped in `**`: about 300 characters either side of the first match, with `…` where the file continues.',
							},
							line: {
								type: 'integer',
								nullable: true,
								description:
									'Line of the file where `snippet` starts. Null when unknown (only README hits carry it).',
							},
						},
					},
				},
				page: {
					type: 'object',
					description:
						'Pagination state. The search reaches at most 500 skipped hits plus one page.',
					properties: {
						hasMore: { type: 'boolean' },
						nextPage: {
							type: 'integer',
							nullable: true,
							description:
								'Page number to pass as `page` for the next page; null on the last page.',
						},
						nextOffset: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'huggingFace.searchSpaces': () => ({
		vendorId: 'hugging_face.spaces.search',
		method: 'GET',
		path: '/v1/hugging-face/spaces',
		fields: [
			['query', 'query', 'query'],
			['author', 'query', 'author'],
			['sdk', 'query', 'sdk'],
			['tags', 'query', 'tags'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Search text. Matches repository ids, tags and card text.',
				},
				author: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$',
					description: 'Only repositories owned by this user or organization.',
				},
				sdk: {
					type: 'string',
					enum: ['gradio', 'streamlit', 'docker', 'static'],
					description: 'Only Spaces built with this SDK.',
				},
				tags: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					pattern: '^[A-Za-z0-9_.:/+-]+(,[A-Za-z0-9_.:/+-]+)*$',
					description:
						'Comma-separated tags the repository must all have, e.g. `text-classification,pytorch` or `license:mit`.',
				},
				sort: {
					type: 'string',
					enum: [
						'downloads',
						'likes',
						'likes7d',
						'likes30d',
						'trending',
						'created',
						'updated',
					],
					description:
						'Sort order: `downloads` (last 30 days), `likes`, `likes7d`, `likes30d`, `trending`, `created` or `updated`. Default: `trending`.',
				},
				order: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'`desc` (default) or `asc`. `asc` only works with `sort=created`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Items per page, 1-1000. A page can hold fewer. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. Keep every other parameter the same.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
				page: { $ref: 'huggingFace.Page' },
			},
		},
	}),
	'huggingFace.searchSpacesByDescription': () => ({
		vendorId: 'hugging_face.spaces.semantic_search',
		method: 'GET',
		path: '/v1/hugging-face/spaces/semantic-search',
		fields: [
			['query', 'query', 'query'],
			['category', 'query', 'category'],
			['sdk', 'query', 'sdk'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'What you are looking for, in plain words.',
				},
				category: {
					type: 'string',
					pattern: '^[a-z0-9-]{1,40}$',
					description: 'Only Spaces in this category.',
				},
				sdk: {
					type: 'string',
					enum: ['gradio', 'streamlit', 'docker', 'static'],
					description: 'Only Spaces built with this SDK.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
			},
		},
	}),
};
export const huggingFaceDefinitions: Record<string, () => unknown> = {
	'huggingFace.Collection': () => ({
		type: 'object',
		properties: {
			slug: { type: 'string' },
			url: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			owner: { $ref: 'huggingFace.Owner', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			lastUpdatedAt: { type: 'string', nullable: true },
			gated: { type: 'boolean', nullable: true },
			theme: { type: 'string', nullable: true },
			itemCount: {
				type: 'integer',
				nullable: true,
				description:
					'Items in the collection. Lists carry a preview of up to 4 `items` and no total, so `itemCount` is null there; the detail route returns every item and the count.',
			},
			items: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						type: {
							type: 'string',
							description:
								'Item kind: `model`, `dataset`, `space`, `paper` or `collection`.',
						},
						id: { type: 'string' },
						url: { type: 'string' },
						note: { type: 'string', nullable: true },
						position: { type: 'integer', nullable: true },
						title: { type: 'string', nullable: true },
						repo: {
							type: 'object',
							nullable: true,
							description:
								'Repository details when the item is a model, dataset or Space.',
							properties: {
								id: { type: 'string' },
								type: { type: 'string', enum: ['model', 'dataset', 'space'] },
								uid: { type: 'string', nullable: true },
								url: { type: 'string' },
								author: { type: 'string', nullable: true },
								createdAt: { type: 'string', nullable: true },
								lastModified: { type: 'string', nullable: true },
								sha: { type: 'string', nullable: true },
								likes: { type: 'integer', nullable: true },
								downloads: { type: 'integer', nullable: true },
								downloadsAllTime: { type: 'integer', nullable: true },
								trendingScore: { type: 'number', nullable: true },
								gated: {
									description:
										'Whether access needs approval: `false`, `auto` (accepted on request) or `manual` (reviewed by the owner).',
									anyOf: [
										{ type: 'boolean', enum: [false] },
										{ type: 'string', enum: ['auto'] },
										{ type: 'string', enum: ['manual'] },
										{ nullable: true },
									],
								},
								disabled: { type: 'boolean', nullable: true },
								tags: {
									type: 'array',
									nullable: true,
									description:
										'Tags: task, library, languages, licence and more. Null when the collection item does not carry them.',
									items: { type: 'string' },
								},
								pipelineTag: {
									type: 'string',
									nullable: true,
									description:
										'Main task of a model, e.g. `text-generation`; null in dataset and Space results.',
								},
								library: {
									type: 'string',
									nullable: true,
									description:
										'Library a model is made for, e.g. `transformers`; null in dataset and Space results.',
								},
								license: { type: 'string', nullable: true },
								sdk: {
									type: 'string',
									nullable: true,
									description:
										'SDK of a Space, e.g. `gradio`; null in model and dataset results.',
								},
								parameters: {
									type: 'integer',
									nullable: true,
									description:
										'Parameter count of a model, when known; null in dataset and Space results.',
								},
								spaceStage: {
									type: 'string',
									nullable: true,
									description:
										'Run state of a Space, e.g. `RUNNING` or `SLEEPING`; null in model and dataset results.',
								},
							},
						},
						upvotes: { type: 'integer', nullable: true },
						publishedAt: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'huggingFace.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			results: { type: 'array', items: { $ref: 'huggingFace.Model' } },
			page: { $ref: 'huggingFace.Page' },
		},
	}),
	'huggingFace.Data2': () => ({
		type: 'object',
		properties: {
			lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
			accounts: { type: 'array', items: { $ref: 'huggingFace.Owner' } },
			page: { $ref: 'huggingFace.Page' },
		},
	}),
	'huggingFace.Kernel': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			uid: { type: 'string', nullable: true },
			url: { type: 'string' },
			author: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastModified: {
				type: 'string',
				nullable: true,
				description:
					'When the kernel last changed (ISO-8601), when the record carries it.',
			},
			likes: { type: 'integer', nullable: true },
			downloads: { type: 'integer', nullable: true },
			trendingScore: { type: 'number', nullable: true },
			sha: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			supportedDriverFamilies: { type: 'array', items: { type: 'string' } },
			trustedPublisher: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the publisher is trusted, when the record carries it.',
			},
		},
	}),
	'huggingFace.Model': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			type: { type: 'string', enum: ['model', 'dataset', 'space'] },
			uid: { type: 'string', nullable: true },
			url: { type: 'string' },
			author: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			lastModified: { type: 'string', nullable: true },
			sha: { type: 'string', nullable: true },
			likes: { type: 'integer', nullable: true },
			downloads: { type: 'integer', nullable: true },
			downloadsAllTime: { type: 'integer', nullable: true },
			trendingScore: { type: 'number', nullable: true },
			gated: {
				description:
					'Whether access needs approval: `false`, `auto` (accepted on request) or `manual` (reviewed by the owner).',
				anyOf: [
					{ type: 'boolean', enum: [false] },
					{ type: 'string', enum: ['auto'] },
					{ type: 'string', enum: ['manual'] },
					{ nullable: true },
				],
			},
			disabled: { type: 'boolean', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			pipelineTag: {
				type: 'string',
				nullable: true,
				description:
					'Main task of a model, e.g. `text-generation`; null in dataset and Space results.',
			},
			library: {
				type: 'string',
				nullable: true,
				description:
					'Library a model is made for, e.g. `transformers`; null in dataset and Space results.',
			},
			license: { type: 'string', nullable: true },
			sdk: {
				type: 'string',
				nullable: true,
				description:
					'SDK of a Space, e.g. `gradio`; null in model and dataset results.',
			},
			parameters: {
				type: 'integer',
				nullable: true,
				description:
					'Parameter count of a model, when known; null in dataset and Space results.',
			},
			spaceStage: {
				type: 'string',
				nullable: true,
				description:
					'Run state of a Space, e.g. `RUNNING` or `SLEEPING`; null in model and dataset results.',
			},
		},
	}),
	'huggingFace.Model2': () => ({
		type: 'object',
		properties: {
			total: { type: 'integer', nullable: true },
			items: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'huggingFace.Owner': () => ({
		type: 'object',
		properties: {
			username: { type: 'string' },
			uid: { type: 'string', nullable: true },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			url: { type: 'string' },
			type: { type: 'string', nullable: true, enum: ['user', 'org', null] },
			isPro: { type: 'boolean', nullable: true },
			isStaff: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the account belongs to the platform's staff, when the response includes it.",
			},
			followerCount: { type: 'integer', nullable: true },
		},
	}),
	'huggingFace.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
		},
	}),
	'huggingFace.Page2': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
		},
	}),
	'huggingFace.Paper': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			title: { type: 'string', nullable: true },
			url: { type: 'string' },
			summary: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			upvotes: { type: 'integer', nullable: true },
			numComments: { type: 'integer', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			githubRepo: { type: 'string', nullable: true },
			githubStars: {
				type: 'integer',
				nullable: true,
				description:
					'Stars on the linked GitHub repository; null in paper search results.',
			},
			organization: { type: 'string', nullable: true },
			submittedBy: {
				$ref: 'huggingFace.Owner',
				nullable: true,
				description:
					'Who put the paper on the daily list; null in paper search results.',
			},
			submittedOnDailyAt: {
				type: 'string',
				nullable: true,
				description:
					'When the paper was added to the daily list (ISO-8601); null in paper search results.',
			},
			aiSummary: { type: 'string', nullable: true },
			aiKeywords: { type: 'array', items: { type: 'string' } },
		},
	}),
};
