import { z } from 'zod';

export const sonarqubeEndpointInputSchemas = {
	'favorites.search': z.strictObject({
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
	}),
	'ce.activity': z.strictObject({
		component: z.string().min(1).optional(),
		maxExecutedAt: z.string().min(1).optional(),
		minSubmittedAt: z.string().min(1).optional(),
		onlyCurrents: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
	}),
	'ce.activityStatus': z.strictObject({
		componentId: z.string().min(1).optional(),
	}),
	'ce.component': z.strictObject({ component: z.string().min(1).optional() }),
	'ce.task': z.strictObject({ id: z.string().min(1) }),
	'components.search': z.strictObject({
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'components.show': z.strictObject({
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		pullRequest: z.string().min(1).optional(),
	}),
	'components.tree': z.strictObject({
		asc: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		qualifiers: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		strategy: z.string().min(1).optional(),
	}),
	'duplications.show': z.strictObject({
		branch: z.string().min(1).optional(),
		key: z.string().min(1).optional(),
		pullRequest: z.string().min(1).optional(),
	}),
	'issues.addComment': z.strictObject({
		body: z.strictObject({
			isFeedback: z.string().min(1).optional(),
			issue: z.string().min(1),
			text: z.string().min(1),
		}),
	}),
	'issues.assign': z.strictObject({
		body: z.strictObject({
			assignee: z.string().min(1).optional(),
			issue: z.string().min(1),
		}),
	}),
	'issues.authors': z.strictObject({
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'issues.changelog': z.strictObject({ issue: z.string().min(1) }),
	'issues.deleteComment': z.strictObject({
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'issues.doTransition': z.strictObject({
		body: z.strictObject({
			comment: z.string().min(1).optional(),
			deferralDate: z.string().min(1).optional(),
			isFeedback: z.string().min(1).optional(),
			issue: z.string().min(1),
			transition: z.string().min(1),
		}),
	}),
	'issues.editComment': z.strictObject({
		body: z.strictObject({
			comment: z.string().min(1),
			text: z.string().min(1),
		}),
	}),
	'issues.search': z.strictObject({
		additionalFields: z.string().min(1).optional(),
		asc: z.string().min(1).optional(),
		assigned: z.string().min(1).optional(),
		assignees: z.string().min(1).optional(),
		author: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		cleanCodeAttributeCategories: z.string().min(1).optional(),
		codeVariants: z.string().min(1).optional(),
		complianceStandards: z.string().min(1).optional(),
		componentKeys: z.string().min(1).optional(),
		createdAfter: z.string().min(1).optional(),
		createdAt: z.string().min(1).optional(),
		createdBefore: z.string().min(1).optional(),
		createdInLast: z.string().min(1).optional(),
		cwe: z.string().min(1).optional(),
		facets: z.string().min(1).optional(),
		findingCategories: z.string().min(1).optional(),
		impactSeverities: z.string().min(1).optional(),
		impactSoftwareQualities: z.string().min(1).optional(),
		issueStatuses: z.string().min(1).optional(),
		issues: z.string().min(1).optional(),
		languages: z.string().min(1).optional(),
		onComponentOnly: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		'owaspMobileTop10-2024': z.string().min(1).optional(),
		owaspTop10: z.string().min(1).optional(),
		'owaspTop10-2021': z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		producers: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		resolved: z.string().min(1).optional(),
		rules: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		sinceLeakPeriod: z.string().min(1).optional(),
		sonarsourceSecurity: z.string().min(1).optional(),
		tags: z.string().min(1).optional(),
	}),
	'issues.setTags': z.strictObject({
		body: z.strictObject({
			issue: z.string().min(1),
			tags: z.string().min(1).optional(),
		}),
	}),
	'issues.tags': z.strictObject({
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'languages.list': z.strictObject({
		organization: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'measures.component': z.strictObject({
		additionalFields: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1).optional(),
		metricKeys: z.string().min(1),
		pullRequest: z.string().min(1).optional(),
	}),
	'measures.componentTree': z.strictObject({
		additionalFields: z.string().min(1).optional(),
		asc: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1).optional(),
		metricKeys: z.string().min(1),
		metricPeriodSort: z.string().min(1).optional(),
		metricSort: z.string().min(1).optional(),
		metricSortFilter: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		qualifiers: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		strategy: z.string().min(1).optional(),
	}),
	'measures.searchHistory': z.strictObject({
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		from: z.string().min(1).optional(),
		metrics: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
	}),
	'metrics.search': z.strictObject({
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
	}),
	'metrics.types': z.strictObject({}),
	'projectAnalyses.search': z.strictObject({
		branch: z.string().min(1).optional(),
		category: z.string().min(1).optional(),
		from: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		project: z.string().min(1),
		ps: z.number().int().positive().optional(),
		to: z.string().min(1).optional(),
	}),
	'projectBranches.list': z.strictObject({
		branchIds: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
	}),
	'projectPullRequests.list': z.strictObject({ project: z.string().min(1) }),
	'projectTags.search': z.strictObject({
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'projects.search': z.strictObject({
		analyzedBefore: z.string().min(1).optional(),
		onProvisionedOnly: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		projectUuidsV4: z.string().min(1).optional(),
		projects: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'qualityprofiles.changelog': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		qualityProfile: z.string().min(1).optional(),
		since: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
	}),
	'qualityprofiles.inheritance': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		qualityProfile: z.string().min(1).optional(),
	}),
	'qualityprofiles.projects': z.strictObject({
		key: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
		selected: z.string().min(1).optional(),
	}),
	'qualityprofiles.search': z.strictObject({
		defaults: z.string().min(1).optional(),
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		qualityProfile: z.string().min(1).optional(),
	}),
	'rules.repositories': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
	}),
	'rules.search': z.strictObject({
		activation: z.string().min(1).optional(),
		active_impactSeverities: z.string().min(1).optional(),
		active_impactSoftwareQualities: z.string().min(1).optional(),
		asc: z.string().min(1).optional(),
		available_since: z.string().min(1).optional(),
		cleanCodeAttributeCategories: z.string().min(1).optional(),
		complianceStandards: z.string().min(1).optional(),
		cwe: z.string().min(1).optional(),
		f: z.string().min(1).optional(),
		facets: z.string().min(1).optional(),
		impactSeverities: z.string().min(1).optional(),
		impactSoftwareQualities: z.string().min(1).optional(),
		include_external: z.string().min(1).optional(),
		inheritance: z.string().min(1).optional(),
		is_template: z.string().min(1).optional(),
		languages: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		'owaspMobileTop10-2024': z.string().min(1).optional(),
		owaspTop10: z.string().min(1).optional(),
		'owaspTop10-2021': z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
		qprofile: z.string().min(1).optional(),
		repositories: z.string().min(1).optional(),
		rule_key: z.string().min(1).optional(),
		rule_keys: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		sonarsourceSecurity: z.string().min(1).optional(),
		statuses: z.string().min(1).optional(),
		tags: z.string().min(1).optional(),
		template_key: z.string().min(1).optional(),
	}),
	'rules.show': z.strictObject({
		actives: z.string().min(1).optional(),
		contextKey: z.string().min(1).optional(),
		key: z.string().min(1),
		organization: z.string().min(1).optional(),
	}),
	'rules.tags': z.strictObject({
		organization: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
};
export const sonarqubeEndpointOutputSchemas = {
	'favorites.search': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		favorites: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'ce.activity': z.looseObject({
		tasks: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
					componentId: z.string().nullish(),
					componentKey: z.string().nullish(),
					componentName: z.string().nullish(),
					componentQualifier: z.string().nullish(),
					analysisId: z.string().nullish(),
					status: z.string().nullish(),
					submittedAt: z.string().nullish(),
					submitterLogin: z.string().nullish(),
					startedAt: z.string().nullish(),
					executedAt: z.string().nullish(),
					executionTimeMs: z.union([z.number(), z.string()]).nullish(),
					logs: z.boolean().nullish(),
					hasErrorStacktrace: z.boolean().nullish(),
					hasScannerContext: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'ce.activityStatus': z.looseObject({
		pending: z.union([z.number(), z.string()]).optional(),
		inProgress: z.union([z.number(), z.string()]).optional(),
		failing: z.union([z.number(), z.string()]).optional(),
		pendingTime: z.union([z.number(), z.string()]).optional(),
	}),
	'ce.component': z.looseObject({
		queue: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
					componentId: z.string().nullish(),
					componentKey: z.string().nullish(),
					componentName: z.string().nullish(),
					componentQualifier: z.string().nullish(),
					status: z.string().nullish(),
					submittedAt: z.string().nullish(),
					logs: z.boolean().nullish(),
				}),
			)
			.optional(),
		current: z
			.looseObject({
				organization: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				componentId: z.string().nullish(),
				componentKey: z.string().nullish(),
				componentName: z.string().nullish(),
				componentQualifier: z.string().nullish(),
				analysisId: z.string().nullish(),
				status: z.string().nullish(),
				submittedAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				finishedAt: z.string().nullish(),
				executionTimeMs: z.union([z.number(), z.string()]).nullish(),
				logs: z.boolean().nullish(),
				errorMessage: z.string().nullish(),
				errorType: z.string().nullish(),
				hasErrorStacktrace: z.boolean().nullish(),
				hasScannerContext: z.boolean().nullish(),
			})
			.optional(),
	}),
	'ce.task': z.looseObject({
		task: z
			.looseObject({
				organization: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				componentId: z.string().nullish(),
				componentKey: z.string().nullish(),
				componentName: z.string().nullish(),
				componentQualifier: z.string().nullish(),
				analysisId: z.string().nullish(),
				status: z.string().nullish(),
				submittedAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				executedAt: z.string().nullish(),
				executionTimeMs: z.union([z.number(), z.string()]).nullish(),
				errorMessage: z.string().nullish(),
				logs: z.boolean().nullish(),
				hasErrorStacktrace: z.boolean().nullish(),
				errorStacktrace: z.string().nullish(),
				scannerContext: z.string().nullish(),
				hasScannerContext: z.boolean().nullish(),
			})
			.optional(),
	}),
	'components.search': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					project: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'components.show': z.looseObject({
		component: z
			.looseObject({
				organization: z.string().nullish(),
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				language: z.string().nullish(),
				path: z.string().nullish(),
				analysisDate: z.string().nullish(),
				leakPeriodDate: z.string().nullish(),
				version: z.string().nullish(),
			})
			.optional(),
		ancestors: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					path: z.string().nullish(),
					analysisDate: z.string().nullish(),
					version: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'components.tree': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		baseComponent: z
			.looseObject({
				organization: z.string().nullish(),
				key: z.string().nullish(),
				description: z.string().nullish(),
				qualifier: z.string().nullish(),
				tags: z.array(z.unknown()).nullish(),
				visibility: z.string().nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					path: z.string().nullish(),
					language: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'duplications.show': z.looseObject({
		duplications: z
			.array(
				z.looseObject({
					blocks: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
		files: z
			.looseObject({
				'1': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
				'2': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
				'3': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
			})
			.optional(),
	}),
	'issues.addComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				issueStatus: z.string().nullish(),
				status: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.assign': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.authors': z.looseObject({ authors: z.array(z.string()).optional() }),
	'issues.changelog': z.looseObject({
		changelog: z
			.array(
				z.looseObject({
					user: z.string().nullish(),
					userName: z.string().nullish(),
					isUserActive: z.boolean().nullish(),
					creationDate: z.string().nullish(),
					diffs: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
	}),
	'issues.deleteComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.doTransition': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.editComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.search': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		issues: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					component: z.string().nullish(),
					project: z.string().nullish(),
					rule: z.string().nullish(),
					issueStatus: z.string().nullish(),
					status: z.string().nullish(),
					severity: z.string().nullish(),
					message: z.string().nullish(),
					line: z.union([z.number(), z.string()]).nullish(),
					hash: z.string().nullish(),
					author: z.string().nullish(),
					effort: z.string().nullish(),
					creationDate: z.string().nullish(),
					updateDate: z.string().nullish(),
					deferralDeadline: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					internalTags: z.array(z.string()).nullish(),
					codeVariants: z.array(z.string()).nullish(),
					type: z.string().nullish(),
					comments: z.array(z.record(z.string(), z.unknown())).nullish(),
					attr: z.looseObject({}).nullish(),
					transitions: z.array(z.string()).nullish(),
					actions: z.array(z.string()).nullish(),
					textRange: z
						.looseObject({
							startLine: z.union([z.number(), z.string()]).nullish(),
							endLine: z.union([z.number(), z.string()]).nullish(),
							startOffset: z.union([z.number(), z.string()]).nullish(),
							endOffset: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					flows: z.array(z.record(z.string(), z.unknown())).nullish(),
					ruleDescriptionContextKey: z.string().nullish(),
					cleanCodeAttributeCategory: z.string().nullish(),
					cleanCodeAttribute: z.string().nullish(),
					impacts: z.array(z.record(z.string(), z.unknown())).nullish(),
					lastChangeAnalysisUuid: z.string().nullish(),
					lastChangeSource: z.string().nullish(),
				}),
			)
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					lang: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.setTags': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.string().nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
					projectId: z.union([z.number(), z.string()]).nullish(),
					subProjectId: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.tags': z.looseObject({ tags: z.array(z.string()).optional() }),
	'languages.list': z.looseObject({
		languages: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'measures.component': z.looseObject({
		component: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				language: z.string().nullish(),
				path: z.string().nullish(),
				measures: z
					.array(
						z.looseObject({
							metric: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		metrics: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					domain: z.string().nullish(),
					type: z.string().nullish(),
					higherValuesAreBetter: z.boolean().nullish(),
					qualitative: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			)
			.optional(),
		periods: z
			.array(
				z.looseObject({
					index: z.union([z.number(), z.string()]).nullish(),
					mode: z.string().nullish(),
					date: z.string().nullish(),
					parameter: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'measures.componentTree': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		baseComponent: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				measures: z
					.array(
						z.looseObject({
							metric: z.string().nullish(),
							periods: z.array(z.unknown()).nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					language: z.string().nullish(),
					path: z.string().nullish(),
					measures: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
		metrics: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					domain: z.string().nullish(),
					type: z.string().nullish(),
					higherValuesAreBetter: z.boolean().nullish(),
					qualitative: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			)
			.optional(),
		periods: z
			.array(
				z.looseObject({
					index: z.union([z.number(), z.string()]).nullish(),
					mode: z.string().nullish(),
					date: z.string().nullish(),
					parameter: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'measures.searchHistory': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		measures: z
			.array(
				z.looseObject({
					metric: z.string().nullish(),
					history: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
	}),
	'metrics.search': z.looseObject({
		metrics: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					domain: z.string().nullish(),
					type: z.string().nullish(),
					direction: z.union([z.number(), z.string()]).nullish(),
					qualitative: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			)
			.optional(),
		total: z.union([z.number(), z.string()]).optional(),
		p: z.union([z.number(), z.string()]).optional(),
		ps: z.union([z.number(), z.string()]).optional(),
	}),
	'metrics.types': z.looseObject({ types: z.array(z.string()).optional() }),
	'projectAnalyses.search': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		analyses: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					date: z.string().nullish(),
					events: z.array(z.record(z.string(), z.unknown())).nullish(),
					projectVersion: z.string().nullish(),
					buildString: z.string().nullish(),
					manualNewCodePeriodBaseline: z.boolean().nullish(),
					revision: z.string().nullish(),
					relativePathFromScmRoot: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'projectBranches.list': z.looseObject({
		branches: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					isMain: z.boolean().nullish(),
					type: z.string().nullish(),
					mergeBranch: z.string().nullish(),
					status: z
						.looseObject({
							qualityGateStatus: z.string().nullish(),
							bugs: z.union([z.number(), z.string()]).nullish(),
							vulnerabilities: z.union([z.number(), z.string()]).nullish(),
							codeSmells: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					analysisDate: z.string().nullish(),
					commit: z.looseObject({ sha: z.string().nullish() }).nullish(),
					branchId: z.string().nullish(),
					branchUuidV1: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'projectPullRequests.list': z.looseObject({
		pullRequests: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					title: z.string().nullish(),
					branch: z.string().nullish(),
					base: z.string().nullish(),
					status: z
						.looseObject({
							qualityGateStatus: z.string().nullish(),
							bugs: z.union([z.number(), z.string()]).nullish(),
							vulnerabilities: z.union([z.number(), z.string()]).nullish(),
							codeSmells: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					analysisDate: z.string().nullish(),
					url: z.string().nullish(),
					target: z.string().nullish(),
					commit: z.looseObject({ sha: z.string().nullish() }).nullish(),
					contributors: z.array(z.record(z.string(), z.unknown())).nullish(),
					pullRequestUuidV1: z.string().nullish(),
					pullRequestId: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'projectTags.search': z.looseObject({ tags: z.array(z.string()).optional() }),
	'projects.search': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					visibility: z.string().nullish(),
					lastAnalysisDate: z.string().nullish(),
					revision: z.string().nullish(),
					uuidV4: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'qualityprofiles.changelog': z.looseObject({
		total: z.union([z.number(), z.string()]).optional(),
		ps: z.union([z.number(), z.string()]).optional(),
		p: z.union([z.number(), z.string()]).optional(),
		events: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					action: z.string().nullish(),
					authorLogin: z.string().nullish(),
					authorName: z.string().nullish(),
					ruleKey: z.string().nullish(),
					ruleName: z.string().nullish(),
					cleanCodeAttribute: z.string().nullish(),
					cleanCodeAttributeCategory: z.string().nullish(),
					impacts: z.array(z.record(z.string(), z.unknown())).nullish(),
					params: z.looseObject({ severity: z.string().nullish() }).nullish(),
				}),
			)
			.optional(),
	}),
	'qualityprofiles.inheritance': z.looseObject({
		profile: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				parent: z.string().nullish(),
				activeRuleCount: z.union([z.number(), z.string()]).nullish(),
				overridingRuleCount: z.union([z.number(), z.string()]).nullish(),
				isBuiltIn: z.boolean().nullish(),
			})
			.optional(),
		ancestors: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					parent: z.string().nullish(),
					activeRuleCount: z.union([z.number(), z.string()]).nullish(),
					isBuiltIn: z.boolean().nullish(),
				}),
			)
			.optional(),
		children: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					activeRuleCount: z.union([z.number(), z.string()]).nullish(),
					isBuiltIn: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'qualityprofiles.projects': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		results: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					selected: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'qualityprofiles.search': z.looseObject({
		profiles: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					language: z.string().nullish(),
					languageName: z.string().nullish(),
					isInherited: z.boolean().nullish(),
					isBuiltIn: z.boolean().nullish(),
					activeRuleCount: z.union([z.number(), z.string()]).nullish(),
					activeDeprecatedRuleCount: z
						.union([z.number(), z.string()])
						.nullish(),
					isDefault: z.boolean().nullish(),
					ruleUpdatedAt: z.string().nullish(),
					lastUsed: z.string().nullish(),
					actions: z
						.looseObject({
							edit: z.boolean().nullish(),
							setAsDefault: z.boolean().nullish(),
							copy: z.boolean().nullish(),
							delete: z.boolean().nullish(),
							associateProjects: z.boolean().nullish(),
						})
						.nullish(),
				}),
			)
			.optional(),
		actions: z.looseObject({ create: z.boolean().nullish() }).optional(),
	}),
	'rules.repositories': z.looseObject({
		repositories: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					language: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'rules.search': z.looseObject({
		total: z.union([z.number(), z.string()]).optional(),
		p: z.union([z.number(), z.string()]).optional(),
		ps: z.union([z.number(), z.string()]).optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					repo: z.string().nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					htmlDesc: z.string().nullish(),
					severity: z.string().nullish(),
					status: z.string().nullish(),
					internalKey: z.string().nullish(),
					isTemplate: z.boolean().nullish(),
					tags: z.array(z.unknown()).nullish(),
					sysTags: z.array(z.string()).nullish(),
					lang: z.string().nullish(),
					langName: z.string().nullish(),
					scope: z.string().nullish(),
					isExternal: z.boolean().nullish(),
					type: z.string().nullish(),
					descriptionSections: z
						.array(z.record(z.string(), z.unknown()))
						.nullish(),
					params: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
		actives: z.looseObject({}).optional(),
		facets: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					values: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
	}),
	'rules.show': z.looseObject({
		rule: z
			.looseObject({
				key: z.string().nullish(),
				repo: z.string().nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				htmlDesc: z.string().nullish(),
				mdDesc: z.string().nullish(),
				severity: z.string().nullish(),
				status: z.string().nullish(),
				isTemplate: z.boolean().nullish(),
				tags: z.array(z.unknown()).nullish(),
				sysTags: z.array(z.string()).nullish(),
				lang: z.string().nullish(),
				langName: z.string().nullish(),
				params: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							htmlDesc: z.string().nullish(),
							defaultValue: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				defaultDebtRemFnType: z.string().nullish(),
				defaultDebtRemFnCoeff: z.string().nullish(),
				defaultDebtRemFnOffset: z.string().nullish(),
				effortToFixDescription: z.string().nullish(),
				debtOverloaded: z.boolean().nullish(),
				debtRemFnType: z.string().nullish(),
				debtRemFnCoeff: z.string().nullish(),
				debtRemFnOffset: z.string().nullish(),
				type: z.string().nullish(),
				defaultRemFnType: z.string().nullish(),
				defaultRemFnGapMultiplier: z.string().nullish(),
				defaultRemFnBaseEffort: z.string().nullish(),
				remFnType: z.string().nullish(),
				remFnGapMultiplier: z.string().nullish(),
				remFnBaseEffort: z.string().nullish(),
				remFnOverloaded: z.boolean().nullish(),
				gapDescription: z.string().nullish(),
				scope: z.string().nullish(),
				isExternal: z.boolean().nullish(),
				descriptionSections: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							content: z.string().nullish(),
						}),
					)
					.nullish(),
				educationPrinciples: z.array(z.unknown()).nullish(),
				cleanCodeAttribute: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		actives: z.array(z.unknown()).optional(),
	}),
	'rules.tags': z.looseObject({ tags: z.array(z.string()).optional() }),
};
