// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const npmOperations: Record<string, () => unknown> = {
	'npm.getDownloads': () => ({
		vendorId: 'npm.package.downloads.get',
		method: 'GET',
		path: '/v1/npm/package/downloads',
		fields: [
			['name', 'query', 'name'],
			['period', 'query', 'period'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						"Package name. Omit it for the whole registry's download total.",
				},
				period: {
					type: 'string',
					enum: ['last-day', 'last-week', 'last-month', 'last-year'],
					description:
						'Window: `last-day`, `last-week`, `last-month` or `last-year`. Default: `last-week` unless `from`/`to` are given.',
				},
				from: {
					type: 'string',
					description:
						'First day of the range, `YYYY-MM-DD`. Download data starts on 2015-01-10; a `from` after today is refused. A range spans up to 18 months; a longer range keeps its newest 18 months and sets `clamped`.',
				},
				to: {
					type: 'string',
					description:
						'Last day of the range, `YYYY-MM-DD`. Must be on or after `from`; a `to` before 2015-01-10 is refused. A range spans up to 18 months; a longer range keeps its newest 18 months and sets `clamped`.',
				},
				granularity: {
					type: 'string',
					enum: ['total', 'daily'],
					description:
						'`total` for one number, `daily` for one row per day. Default: `total`.',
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
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string', nullable: true },
				granularity: { type: 'string', enum: ['total', 'daily'] },
				total: { type: 'integer', nullable: true },
				start: { type: 'string', nullable: true },
				end: { type: 'string', nullable: true },
				days: {
					type: 'array',
					nullable: true,
					items: {
						type: 'object',
						properties: {
							day: { type: 'string' },
							downloads: { type: 'integer' },
						},
					},
				},
				clamped: {
					type: 'boolean',
					description:
						'True when the returned range is narrower than the requested range, for example when it was longer than 18 months or began before 2015-01-10.',
				},
			},
		},
	}),
	'npm.getOrg': () => ({
		vendorId: 'npm.org.get',
		method: 'GET',
		path: '/v1/npm/org',
		fields: [['name', 'query', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description: 'npm org or scope name, e.g. `babel`. Case-sensitive.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				org: { $ref: 'npm.Org', nullable: true },
			},
		},
	}),
	'npm.getPackage': () => ({
		vendorId: 'npm.package.get',
		method: 'GET',
		path: '/v1/npm/package',
		fields: [['name', 'query', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				distTags: { type: 'object', additionalProperties: { type: 'string' } },
				latestVersion: { type: 'string', nullable: true },
				package: { $ref: 'npm.Package', nullable: true },
				downloads: {
					type: 'object',
					nullable: true,
					properties: {
						weekly: { type: 'integer' },
						start: { type: 'string', nullable: true },
						end: { type: 'string', nullable: true },
					},
				},
				complete: {
					type: 'boolean',
					description:
						"False when part of the answer could not be filled (dist-tags or last week's downloads); `missing` says which.",
				},
				missing: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'npm.getPackageDetails': () => ({
		vendorId: 'npm.package.details.get',
		method: 'GET',
		path: '/v1/npm/package/details',
		fields: [['name', 'query', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				package: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string' },
						scope: { type: 'string', nullable: true },
						version: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						keywords: { type: 'array', items: { type: 'string' } },
						license: {
							anyOf: [
								{ type: 'string' },
								{
									type: 'object',
									properties: {
										type: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
								{ nullable: true },
							],
						},
						homepage: { type: 'string', nullable: true },
						bugsUrl: { type: 'string', nullable: true },
						repository: {
							type: 'object',
							nullable: true,
							properties: {
								type: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								directory: { type: 'string', nullable: true },
							},
						},
						author: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						contributors: { type: 'array', items: { $ref: 'npm.Contributor' } },
						maintainers: {
							type: 'array',
							description:
								"Maintainers at the time this version was published. The details route uses the package's current maintainer list instead.",
							items: {
								type: 'object',
								properties: { username: { type: 'string' } },
							},
						},
						publisher: { $ref: 'npm.Publisher', nullable: true },
						funding: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						deprecated: {
							type: 'string',
							nullable: true,
							description:
								'Deprecation message; null when the version is not deprecated.',
						},
						hasInstallScript: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether `preinstall`, `install` or `postinstall` is defined, inferred from `scripts` when the field is absent. Null when neither the field nor those scripts are present: an implicit node-gyp rebuild from binding.gyp cannot be seen.',
						},
						bin: {
							type: 'object',
							nullable: true,
							additionalProperties: { type: 'string' },
							description:
								'Command-name to file map, or null when the package has no binaries.',
						},
						entrypoints: { $ref: 'npm.Entrypoint' },
						files: { type: 'array', items: { type: 'string' } },
						sideEffects: { type: 'boolean', nullable: true },
						engines: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						os: { type: 'array', items: { type: 'string' } },
						cpu: { type: 'array', items: { type: 'string' } },
						workspaces: { type: 'array', items: { type: 'string' } },
						scripts: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						dependencies: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						devDependencies: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						peerDependencies: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						peerDependenciesMeta: {
							type: 'object',
							additionalProperties: {
								type: 'object',
								additionalProperties: true,
							},
						},
						optionalDependencies: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						bundleDependencies: {
							anyOf: [
								{ type: 'array', items: { type: 'string' } },
								{ type: 'boolean' },
								{ nullable: true },
							],
						},
						dist: { $ref: 'npm.Dist' },
						provenance: {
							type: 'object',
							properties: {
								available: { type: 'boolean' },
								predicateType: { type: 'string', nullable: true },
							},
						},
						gitHead: { type: 'string', nullable: true },
						publishedWith: {
							type: 'object',
							properties: {
								node: { type: 'string', nullable: true },
								npm: { type: 'string', nullable: true },
							},
						},
						types: {
							type: 'string',
							nullable: true,
							enum: ['bundled', 'definitelyTyped', null],
							description:
								'How the package ships TypeScript types: bundled with it, or through a DefinitelyTyped `@types` package.',
						},
						distTags: {
							type: 'object',
							additionalProperties: { type: 'string' },
						},
						latestVersion: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						modifiedAt: { type: 'string', nullable: true },
						starCount: { type: 'integer', nullable: true },
						readme: { type: 'string', nullable: true },
						readmeFilename: { type: 'string', nullable: true },
						versionCount: { type: 'integer' },
						unpublished: {
							type: 'object',
							nullable: true,
							properties: {
								at: { type: 'string', nullable: true },
								versions: { type: 'array', items: { type: 'string' } },
							},
						},
						dependentsCount: { type: 'integer', nullable: true },
						downloads: {
							type: 'object',
							nullable: true,
							properties: {
								weekly: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											from: { type: 'string' },
											to: { type: 'string' },
											downloads: { type: 'integer' },
										},
									},
								},
							},
						},
						lastPublish: {
							type: 'object',
							nullable: true,
							properties: {
								username: { type: 'string', nullable: true },
								at: { type: 'string', nullable: true },
							},
						},
						isSecurityPlaceholder: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the package is npm's security-holding placeholder. Null when the part could not be completed.",
						},
						versions: { type: 'array', items: { $ref: 'npm.Version' } },
					},
				},
				complete: {
					type: 'boolean',
					description:
						'False when part of the answer could not be filled, so the dependents count, weekly downloads, type hint and placeholder flag are null; `missing` says which part.',
				},
				missing: { type: 'array', items: { type: 'string' } },
			},
		},
	}),
	'npm.getPackagesDownloads': () => ({
		vendorId: 'npm.packages.downloads.batch',
		method: 'GET',
		path: '/v1/npm/packages/downloads',
		fields: [
			['names', 'query', 'names', 'comma'],
			['period', 'query', 'period'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['granularity', 'query', 'granularity'],
		],
		input: {
			type: 'object',
			properties: {
				names: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 128,
							items: {
								type: 'string',
								maxLength: 214,
								description:
									'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Comma-separated package names, 1 to 128, with at most 20 scoped names because each one is looked up separately.',
				},
				period: {
					type: 'string',
					enum: ['last-day', 'last-week', 'last-month', 'last-year'],
					description:
						'Window: `last-day`, `last-week`, `last-month` or `last-year`. Default: `last-week` unless `from`/`to` are given.',
				},
				from: {
					type: 'string',
					description:
						'First day of the range, `YYYY-MM-DD`. Download data starts on 2015-01-10; a `from` after today is refused. A range spans up to 18 months; a longer range keeps its newest 18 months and sets `clamped`.',
				},
				to: {
					type: 'string',
					description:
						'Last day of the range, `YYYY-MM-DD`. Must be on or after `from`; a `to` before 2015-01-10 is refused. A range spans up to 18 months; a longer range keeps its newest 18 months and sets `clamped`.',
				},
				granularity: {
					type: 'string',
					enum: ['total', 'daily'],
					description:
						'`total` for one number, `daily` for one row per day. Default: `total`.',
				},
			},
			required: ['names'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							status: {
								type: 'string',
								enum: ['found', 'not_found', 'unavailable'],
								description:
									"`found` with data, `not_found` when npm says the package does not exist, `unavailable` when that name's data was temporarily unavailable.",
							},
							start: { type: 'string', nullable: true },
							end: { type: 'string', nullable: true },
							total: { type: 'integer', nullable: true },
							days: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										day: { type: 'string' },
										downloads: { type: 'integer' },
									},
								},
							},
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requested: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
						unavailable: { type: 'integer' },
					},
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.getProvenance': () => ({
		vendorId: 'npm.package.provenance.get',
		method: 'GET',
		path: '/v1/npm/package/provenance',
		fields: [
			['name', 'query', 'name'],
			['version', 'query', 'version'],
			['include', 'query', 'include'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
				version: {
					type: 'string',
					maxLength: 128,
					description:
						'Exact version or dist-tag. A dist-tag is resolved to the version it points to. Default: `latest`.',
				},
				include: {
					type: 'string',
					enum: ['raw'],
					description:
						'`raw` also returns each sigstore bundle. Signatures are decoded, not verified.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string' },
				version: {
					type: 'string',
					description:
						'Version the answer is about. A dist-tag is replaced by the version it points to.',
				},
				attestations: {
					type: 'array',
					description:
						'Attestations attached to the version. Empty when npm has none; signatures are decoded, not verified.',
					items: {
						type: 'object',
						properties: {
							kind: {
								type: 'string',
								enum: ['publish', 'slsa-provenance', 'unknown'],
								description:
									"`publish` for npm's publish attestation, `slsa-provenance` for SLSA, `unknown` for a future predicate type.",
							},
							predicateType: { type: 'string' },
							subject: {
								type: 'object',
								nullable: true,
								properties: {
									purl: { type: 'string', nullable: true },
									sha512: { type: 'string', nullable: true },
								},
							},
							source: {
								type: 'object',
								nullable: true,
								properties: {
									repositoryUrl: { type: 'string', nullable: true },
									workflowPath: { type: 'string', nullable: true },
									ref: { type: 'string', nullable: true },
									commit: { type: 'string', nullable: true },
									event: { type: 'string', nullable: true },
									repositoryId: { type: 'string', nullable: true },
									ownerId: { type: 'string', nullable: true },
								},
							},
							builder: { type: 'string', nullable: true },
							runUrl: { type: 'string', nullable: true },
							transparencyLog: {
								type: 'object',
								nullable: true,
								description:
									'The public transparency-log entry that recorded the attestation; null when there is none.',
								properties: {
									logIndex: { type: 'integer', nullable: true },
									integratedAt: { type: 'string', nullable: true },
								},
							},
							raw: { type: 'object', additionalProperties: true },
						},
					},
				},
			},
		},
	}),
	'npm.getUser': () => ({
		vendorId: 'npm.user.get',
		method: 'GET',
		path: '/v1/npm/user',
		fields: [['username', 'query', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					maxLength: 214,
					description: 'npm username, e.g. `sindresorhus`. Case-sensitive.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				user: { $ref: 'npm.Org', nullable: true },
			},
		},
	}),
	'npm.getVersion': () => ({
		vendorId: 'npm.package.version.get',
		method: 'GET',
		path: '/v1/npm/package/version',
		fields: [
			['name', 'query', 'name'],
			['version', 'query', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
				version: {
					type: 'string',
					maxLength: 128,
					description:
						'Exact version or dist-tag, e.g. `5.3.0`, `5.0.0-alpha.1`, `latest` or `latest-4`. Semver ranges (`^4`, `4.x`) are refused.',
				},
			},
			required: ['name', 'version'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				version: { $ref: 'npm.Package', nullable: true },
			},
		},
	}),
	'npm.getVersionDownloads': () => ({
		vendorId: 'npm.package.version_downloads.get',
		method: 'GET',
		path: '/v1/npm/package/downloads/versions',
		fields: [['name', 'query', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				package: { type: 'string' },
				downloads: {
					type: 'object',
					additionalProperties: { type: 'integer' },
					description:
						'Weekly downloads keyed by version. Only keys that are a real version or dist-tag are kept; an unknown package is `not_found`.',
				},
				versionCount: { type: 'integer' },
			},
		},
	}),
	'npm.listAdvisories': () => ({
		vendorId: 'npm.package.advisories.list',
		method: 'GET',
		path: '/v1/npm/package/advisories',
		fields: [
			['name', 'query', 'name'],
			['version', 'query', 'version'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
				version: {
					description:
						'Exact version or dist-tag to check, `all` for every version, or omit for `latest`. A dist-tag is resolved to the version it points to. Semver ranges are not resolved.',
					anyOf: [
						{ type: 'string', enum: ['all'] },
						{
							type: 'string',
							maxLength: 128,
							description:
								'Exact version or dist-tag, e.g. `5.3.0`, `5.0.0-alpha.1`, `latest` or `latest-4`. Semver ranges (`^4`, `4.x`) are refused.',
						},
					],
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string' },
				versions: {
					type: 'array',
					description:
						'Versions that were checked, in the order the package lists them. A dist-tag is replaced by the version it points to.',
					items: { type: 'string' },
				},
				advisories: {
					type: 'array',
					description:
						'Advisories affecting those versions. An unknown name is `not_found`; a package with no advisories is `found` with `[]`.',
					items: {
						type: 'object',
						description:
							'One security advisory affecting at least one requested version.',
						properties: {
							id: { type: 'integer' },
							url: { type: 'string' },
							title: { type: 'string' },
							severity: {
								type: 'string',
								enum: ['low', 'moderate', 'high', 'critical'],
							},
							vulnerableVersions: { type: 'string' },
							cwe: { type: 'array', items: { type: 'string' } },
							cvss: {
								type: 'object',
								properties: {
									score: { type: 'number', nullable: true },
									vectorString: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'npm.listDependents': () => ({
		vendorId: 'npm.package.dependents.list',
		method: 'GET',
		path: '/v1/npm/package/dependents',
		fields: [
			['name', 'query', 'name'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'1-based page number. Each page carries 36 rows and the list stops at page 11; a page past it is an empty page. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string' },
				dependents: {
					type: 'array',
					description:
						'Packages that depend on it. npm serves at most 396 names, 36 per page; this is not the full dependents count.',
					items: { $ref: 'npm.Dependent' },
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.listOrgPackages': () => ({
		vendorId: 'npm.org.packages.list',
		method: 'GET',
		path: '/v1/npm/org/packages',
		fields: [
			['name', 'query', 'name'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description: 'npm org or scope name, e.g. `babel`. Case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: '1-based page number. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string' },
				scopeType: {
					type: 'string',
					nullable: true,
					enum: ['user', 'org', null],
					description:
						"What npm actually stores for the name. When it is `user`, this route pages that user's package list the same way it pages an org.",
				},
				packages: { type: 'array', items: { $ref: 'npm.Dependent' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many packages the owner can publish, when a count is available.',
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.listRegistryChanges': () => ({
		vendorId: 'npm.registry.changes.list',
		method: 'GET',
		path: '/v1/npm/registry/changes',
		fields: [
			['since', 'query', 'since'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				since: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					description:
						'Start after this sequence. Omit it or use `0` for the oldest changes. No call returns the current sequence: for recent changes pass one such as `141000000`, then your stored `lastSeq`. Not with `cursor`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Changes per page, 1 to 1000. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				changes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							seq: { type: 'integer' },
							name: { type: 'string' },
							deleted: {
								type: 'boolean',
								description:
									'True when the package was removed from the registry at this change; a later change may bring a package of that name back.',
							},
						},
					},
				},
				lastSeq: { type: 'integer', nullable: true },
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.listRegistryPackages': () => ({
		vendorId: 'npm.registry.packages.list',
		method: 'GET',
		path: '/v1/npm/registry/packages',
		fields: [
			['after', 'query', 'after'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					maxLength: 214,
					description:
						'Inclusive start: the named package is the first row. Leave it out to start at the beginning.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Names per page, 1 to 1000. Default: 1000.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				packages: {
					type: 'array',
					items: { type: 'object', properties: { name: { type: 'string' } } },
				},
				total: { type: 'integer' },
				offset: { type: 'integer', nullable: true },
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.listRegistryRecent': () => ({
		vendorId: 'npm.registry.recent.list',
		method: 'GET',
		path: '/v1/npm/registry/recent',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				items: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							description: { type: 'string', nullable: true },
							publisher: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
						},
					},
				},
				count: { type: 'integer' },
			},
		},
	}),
	'npm.listUserPackages': () => ({
		vendorId: 'npm.user.packages.list',
		method: 'GET',
		path: '/v1/npm/user/packages',
		fields: [
			['username', 'query', 'username'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					maxLength: 214,
					description: 'npm username, e.g. `sindresorhus`. Case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: '1-based page number. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				username: { type: 'string' },
				packages: { type: 'array', items: { $ref: 'npm.Dependent' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'How many packages the user can publish, when a count is available.',
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.listVersions': () => ({
		vendorId: 'npm.package.versions.list',
		method: 'GET',
		path: '/v1/npm/package/versions',
		fields: [
			['name', 'query', 'name'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					maxLength: 214,
					description:
						'npm package name, e.g. `express`, `lodash.merge`, `@types/node` or `--file--1`. Names are case-sensitive (`Express` is a different package) and keep legacy punctuation such as a leading `-`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description: 'Versions per page, 1 to 200. Default: 100.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. Every outcome is HTTP 200; branch on this field.',
				},
				name: { type: 'string' },
				versions: { type: 'array', items: { $ref: 'npm.Version' } },
				versionCount: { type: 'integer' },
				unpublished: {
					type: 'object',
					nullable: true,
					properties: {
						at: { type: 'string', nullable: true },
						versions: { type: 'array', items: { type: 'string' } },
					},
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
	'npm.search': () => ({
		vendorId: 'npm.packages.search',
		method: 'GET',
		path: '/v1/npm/packages/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['quality', 'query', 'quality'],
			['popularity', 'query', 'popularity'],
			['maintenance', 'query', 'maintenance'],
			['limit', 'query', 'limit'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						"Search text, 2 to 64 characters. A single emoji counts as two characters. The registry's qualifiers work: `author:isaacs`, `maintainer:`, `keywords:a,b`, `not:deprecated`, `@scope`.",
				},
				sort: {
					type: 'string',
					enum: ['optimal', 'popularity', 'quality', 'maintenance'],
					description:
						"Ranking: `optimal` (npm's blend), or a single component. Default: `optimal`.",
				},
				quality: {
					type: 'number',
					nullable: true,
					minimum: 0,
					maximum: 1,
					description: 'Quality weight, 0 to 1.',
				},
				popularity: {
					type: 'number',
					nullable: true,
					minimum: 0,
					maximum: 1,
					description: 'Popularity weight, 0 to 1.',
				},
				maintenance: {
					type: 'number',
					nullable: true,
					minimum: 0,
					maximum: 1,
					description: 'Maintenance weight, 0 to 1.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Results per page, 1 to 250. Default: 20.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description:
						'1-based page number. The registry accepts a starting offset only up to 5000, so a page past the reachable results is an empty page. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only continues the same lookup and filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							version: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							keywords: { type: 'array', items: { type: 'string' } },
							license: { type: 'string', nullable: true },
							homepage: { type: 'string', nullable: true },
							repositoryUrl: { type: 'string', nullable: true },
							bugsUrl: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							publisher: {
								$ref: 'npm.Publisher',
								nullable: true,
								description:
									'Who published the version. E-mail addresses are not exposed.',
							},
							maintainers: {
								type: 'array',
								items: {
									type: 'object',
									properties: { username: { type: 'string' } },
								},
							},
							score: {
								type: 'object',
								properties: {
									final: { type: 'number', nullable: true },
									quality: { type: 'number', nullable: true },
									popularity: { type: 'number', nullable: true },
									maintenance: { type: 'number', nullable: true },
								},
							},
							searchScore: { type: 'number', nullable: true },
							downloads: {
								type: 'object',
								properties: {
									weekly: { type: 'integer', nullable: true },
									monthly: { type: 'integer', nullable: true },
								},
							},
							dependentsCount: { type: 'integer', nullable: true },
							indexedAt: { type: 'string', nullable: true },
						},
					},
				},
				total: {
					type: 'integer',
					description:
						'Total matches the registry reports. Only the first 5,250 can be paged; `page.hasMore` follows that real limit.',
				},
				page: { $ref: 'npm.Page' },
			},
		},
	}),
};
export const npmDefinitions: Record<string, () => unknown> = {
	'npm.Contributor': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			githubUsername: { type: 'string', nullable: true },
		},
	}),
	'npm.Dependent': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			version: { type: 'string', nullable: true },
			distTags: { type: 'object', additionalProperties: { type: 'string' } },
			maintainers: { type: 'array', items: { type: 'string' } },
			publisher: {
				type: 'object',
				nullable: true,
				description:
					'Who published the version npm shows. Avatars are not exposed.',
				properties: { username: { type: 'string', nullable: true } },
			},
			lastPublish: {
				type: 'object',
				nullable: true,
				properties: {
					username: { type: 'string', nullable: true },
					at: { type: 'string', nullable: true },
				},
			},
			publishedAt: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			types: {
				type: 'object',
				nullable: true,
				properties: {
					typescript: {
						type: 'object',
						nullable: true,
						properties: {
							bundled: { type: 'string', nullable: true },
							package: { type: 'string', nullable: true },
						},
					},
				},
			},
			isHighImpact: { type: 'boolean', nullable: true },
		},
	}),
	'npm.Dist': () => ({
		type: 'object',
		properties: {
			tarballUrl: { type: 'string', nullable: true },
			shasum: { type: 'string', nullable: true },
			integrity: { type: 'string', nullable: true },
			fileCount: { type: 'integer', nullable: true },
			unpackedSize: { type: 'integer', nullable: true },
			signatures: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						keyid: { type: 'string', nullable: true },
						sig: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'npm.Entrypoint': () => ({
		type: 'object',
		properties: {
			main: { type: 'string', nullable: true },
			module: { type: 'string', nullable: true },
			types: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			exports: {
				anyOf: [
					{ type: 'string' },
					{ type: 'array', items: { nullable: true } },
					{ type: 'object', additionalProperties: true },
					{ nullable: true },
				],
			},
		},
	}),
	'npm.Org': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			type: {
				type: 'string',
				enum: ['user', 'org'],
				description:
					'What npm actually stores. The `/org/` route can return a user scope and `/~` can return an org.',
			},
			fullName: { type: 'string', nullable: true },
			githubUsername: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			requiresTwoFactor: { type: 'boolean', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			orgs: {
				type: 'array',
				description:
					'Orgs the user belongs to. Currently always an empty array, including for maintainers of orgs.',
				items: {
					type: 'object',
					additionalProperties: true,
					description:
						'One org the user belongs to, when the list is populated. The list is currently always empty, so its fields are not narrowed.',
				},
			},
			packagesTotal: { type: 'integer', nullable: true },
		},
	}),
	'npm.Package': () => ({
		type: 'object',
		properties: {
			name: { type: 'string' },
			scope: { type: 'string', nullable: true },
			version: { type: 'string' },
			description: { type: 'string', nullable: true },
			keywords: { type: 'array', items: { type: 'string' } },
			license: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						properties: {
							type: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
					{ nullable: true },
				],
			},
			homepage: { type: 'string', nullable: true },
			bugsUrl: { type: 'string', nullable: true },
			repository: {
				type: 'object',
				nullable: true,
				properties: {
					type: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					directory: { type: 'string', nullable: true },
				},
			},
			author: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			contributors: { type: 'array', items: { $ref: 'npm.Contributor' } },
			maintainers: {
				type: 'array',
				description:
					"Maintainers at the time this version was published. The details route uses the package's current maintainer list instead.",
				items: { type: 'object', properties: { username: { type: 'string' } } },
			},
			publisher: { $ref: 'npm.Publisher', nullable: true },
			funding: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						type: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
					},
				},
			},
			deprecated: {
				type: 'string',
				nullable: true,
				description:
					'Deprecation message; null when the version is not deprecated.',
			},
			hasInstallScript: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether `preinstall`, `install` or `postinstall` is defined, inferred from `scripts` when the field is absent. Null when neither the field nor those scripts are present: an implicit node-gyp rebuild from binding.gyp cannot be seen.',
			},
			bin: {
				type: 'object',
				nullable: true,
				additionalProperties: { type: 'string' },
				description:
					'Command-name to file map, or null when the package has no binaries.',
			},
			entrypoints: { $ref: 'npm.Entrypoint' },
			files: { type: 'array', items: { type: 'string' } },
			sideEffects: { type: 'boolean', nullable: true },
			engines: { type: 'object', additionalProperties: { type: 'string' } },
			os: { type: 'array', items: { type: 'string' } },
			cpu: { type: 'array', items: { type: 'string' } },
			workspaces: { type: 'array', items: { type: 'string' } },
			scripts: { type: 'object', additionalProperties: { type: 'string' } },
			dependencies: {
				type: 'object',
				additionalProperties: { type: 'string' },
			},
			devDependencies: {
				type: 'object',
				additionalProperties: { type: 'string' },
			},
			peerDependencies: {
				type: 'object',
				additionalProperties: { type: 'string' },
			},
			peerDependenciesMeta: {
				type: 'object',
				additionalProperties: { type: 'object', additionalProperties: true },
			},
			optionalDependencies: {
				type: 'object',
				additionalProperties: { type: 'string' },
			},
			bundleDependencies: {
				anyOf: [
					{ type: 'array', items: { type: 'string' } },
					{ type: 'boolean' },
					{ nullable: true },
				],
			},
			dist: { $ref: 'npm.Dist' },
			provenance: {
				type: 'object',
				properties: {
					available: { type: 'boolean' },
					predicateType: { type: 'string', nullable: true },
				},
			},
			gitHead: { type: 'string', nullable: true },
			publishedWith: {
				type: 'object',
				properties: {
					node: { type: 'string', nullable: true },
					npm: { type: 'string', nullable: true },
				},
			},
			types: {
				type: 'string',
				nullable: true,
				enum: ['bundled', 'definitelyTyped', null],
				description:
					'How the package ships TypeScript types: bundled with it, or through a DefinitelyTyped `@types` package.',
			},
		},
	}),
	'npm.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
			page: { type: 'integer' },
			perPage: { type: 'integer' },
			total: { type: 'integer', nullable: true },
		},
	}),
	'npm.Publisher': () => ({
		type: 'object',
		properties: {
			username: { type: 'string', nullable: true },
			trustedPublisher: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					oidcConfigId: { type: 'string', nullable: true },
				},
			},
			approver: {
				type: 'object',
				nullable: true,
				properties: { username: { type: 'string', nullable: true } },
			},
		},
	}),
	'npm.Version': () => ({
		type: 'object',
		properties: {
			version: { type: 'string' },
			publishedAt: { type: 'string', nullable: true },
			deprecated: { type: 'string', nullable: true },
			hasProvenance: { type: 'boolean' },
			integrity: { type: 'string', nullable: true },
			unpackedSize: { type: 'integer', nullable: true },
			fileCount: { type: 'integer', nullable: true },
		},
	}),
};
