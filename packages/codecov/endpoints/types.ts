import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelOwner1 = z.looseObject({
	username: z.string().nullish(),
	name: z.string().nullish(),
});
const modelPaginatedOwnerList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelOwner1).nullish(),
});
const modelOwner = z.looseObject({
	username: z.string().nullish(),
	name: z.string().nullish(),
});
const modelRepo1 = z.looseObject({
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	updatestamp: z.string().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	language: z.string().nullish(),
	branch: z.string().nullish(),
	active: z.boolean().nullish(),
	activated: z.boolean().nullish(),
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
});
const modelPaginatedRepoList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelRepo1).nullish(),
});
const modelRepo = z.looseObject({
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	updatestamp: z.string().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	language: z.string().nullish(),
	branch: z.string().nullish(),
	active: z.boolean().nullish(),
	activated: z.boolean().nullish(),
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
});
const modelBranch1 = z.looseObject({
	name: z.string().nullish(),
	updatestamp: z.string().nullish(),
});
const modelPaginatedBranchList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelBranch1).nullish(),
});
const modelBranchDetail = z.looseObject({
	name: z.string().nullish(),
	updatestamp: z.string().nullish(),
	head_commit: z
		.looseObject({
			commitid: z.string().nullish(),
			message: z.string().nullish(),
			timestamp: z.string().nullish(),
			ci_passed: z.boolean().nullish(),
			author: z
				.looseObject({
					username: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			branch: z.string().nullish(),
			totals: z
				.looseObject({
					files: numeric.nullish(),
					lines: numeric.nullish(),
					hits: numeric.nullish(),
					misses: numeric.nullish(),
					partials: numeric.nullish(),
					coverage: numeric.nullish(),
					branches: numeric.nullish(),
					methods: numeric.nullish(),
					sessions: numeric.nullish(),
					complexity: numeric.nullish(),
					complexity_total: numeric.nullish(),
					complexity_ratio: numeric.nullish(),
				})
				.nullish(),
			parent: z.string().nullish(),
		})
		.nullish(),
});
const modelCommit1 = z.looseObject({
	commitid: z.string().nullish(),
	message: z.string().nullish(),
	timestamp: z.string().nullish(),
	ci_passed: z.boolean().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	branch: z.string().nullish(),
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	parent: z.string().nullish(),
});
const modelPaginatedCommitList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelCommit1).nullish(),
});
const modelCommitDetail = z.looseObject({
	commitid: z.string().nullish(),
	message: z.string().nullish(),
	timestamp: z.string().nullish(),
	ci_passed: z.boolean().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
	branch: z.string().nullish(),
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	parent: z.string().nullish(),
	report: z
		.looseObject({
			totals: z
				.looseObject({
					files: numeric.nullish(),
					lines: numeric.nullish(),
					hits: numeric.nullish(),
					misses: numeric.nullish(),
					partials: numeric.nullish(),
					coverage: numeric.nullish(),
					branches: numeric.nullish(),
					methods: numeric.nullish(),
					messages: numeric.nullish(),
					sessions: numeric.nullish(),
					complexity: numeric.nullish(),
					complexity_total: numeric.nullish(),
					complexity_ratio: numeric.nullish(),
				})
				.nullish(),
			files: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
});
const modelUploadTotals2 = z.looseObject({
	files: numeric.nullish(),
	lines: numeric.nullish(),
	hits: numeric.nullish(),
	misses: numeric.nullish(),
	partials: numeric.nullish(),
	coverage: numeric.nullish(),
	branches: numeric.nullish(),
	methods: numeric.nullish(),
});
const modelCommitUploads1 = z.looseObject({
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	storage_path: z.string().nullish(),
	flags: z.array(z.string()).nullish(),
	provider: z.string().nullish(),
	build_code: z.string().nullish(),
	name: z.string().nullish(),
	job_code: z.string().nullish(),
	build_url: z.string().nullish(),
	state: z.string().nullish(),
	state_id: numeric.nullish(),
	upload_type: z.string().nullish(),
	totals: modelUploadTotals2.nullish(),
});
const modelPaginatedCommitUploadsList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelCommitUploads1).nullish(),
});
const modelReportTotals2 = z.looseObject({
	files: numeric.nullish(),
	lines: numeric.nullish(),
	hits: numeric.nullish(),
	misses: numeric.nullish(),
	partials: numeric.nullish(),
	coverage: numeric.nullish(),
	branches: numeric.nullish(),
	methods: numeric.nullish(),
	messages: numeric.nullish(),
	sessions: numeric.nullish(),
	complexity: numeric.nullish(),
	complexity_total: numeric.nullish(),
	complexity_ratio: numeric.nullish(),
});
const modelTotalsComparison1 = z.looseObject({
	base: modelReportTotals2.nullish(),
	head: modelReportTotals2.nullish(),
});
const modelComparison = z.looseObject({
	base_commit: z.string().nullish(),
	head_commit: z.string().nullish(),
	totals: modelTotalsComparison1.nullish(),
	commit_uploads: z.array(modelCommit1).nullish(),
	untracked: z.array(z.string()).nullish(),
});
const modelReportTotals1 = z.looseObject({
	files: numeric.nullish(),
	lines: numeric.nullish(),
	hits: numeric.nullish(),
	misses: numeric.nullish(),
	partials: numeric.nullish(),
	coverage: numeric.nullish(),
	branches: numeric.nullish(),
	methods: numeric.nullish(),
	messages: numeric.nullish(),
	sessions: numeric.nullish(),
	complexity: numeric.nullish(),
	complexity_total: numeric.nullish(),
	complexity_ratio: numeric.nullish(),
});
const modelComponentComparison = z.looseObject({
	component_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	base_report_totals: modelReportTotals1.nullish(),
	head_report_totals: modelReportTotals1.nullish(),
	diff_totals: modelReportTotals1.nullish(),
});
const modelLineComparison1 = z.looseObject({
	is_diff: z.boolean().nullish(),
	added: z.boolean().nullish(),
	removed: z.boolean().nullish(),
	sessions: numeric.nullish(),
});
const modelFileComparison = z.looseObject({
	totals: modelTotalsComparison1.nullish(),
	has_diff: z.boolean().nullish(),
	lines: z.array(modelLineComparison1).nullish(),
});
const modelFlagComparison = z.looseObject({
	name: z.string().nullish(),
	head_report_totals: modelReportTotals1.nullish(),
	diff_totals: modelReportTotals1.nullish(),
});
const modelImpactedFilesComparison = z.looseObject({
	base_commit: z.string().nullish(),
	head_commit: z.string().nullish(),
	totals: modelTotalsComparison1.nullish(),
	commit_uploads: z.array(modelCommit1).nullish(),
	untracked: z.array(z.string()).nullish(),
	state: z.string().nullish(),
});
const modelImpactedFileSegments = z.looseObject({
	segments: z.string().nullish(),
});
const modelComponent = z.looseObject({
	component_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	coverage: numeric.nullish(),
});
const modelMeasurement1 = z.looseObject({
	timestamp: z.string().nullish(),
	min: numeric.nullish(),
	max: numeric.nullish(),
	avg: numeric.nullish(),
});
const modelPaginatedMeasurementList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelMeasurement1).nullish(),
});
const modelFileReport = z.looseObject({
	name: z.string().nullish(),
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			messages: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	commit_sha: z.string().nullish(),
	commit_file_url: z.string().nullish(),
});
const modelFlag1 = z.looseObject({
	flag_name: z.string().nullish(),
	coverage: numeric.nullish(),
});
const modelPaginatedFlagList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelFlag1).nullish(),
});
const modelPull1 = z.looseObject({
	pullid: numeric.nullish(),
	title: z.string().nullish(),
	base_totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	head_totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	updatestamp: z.string().nullish(),
	ci_passed: z.boolean().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
});
const modelPaginatedPullList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelPull1).nullish(),
});
const modelPull = z.looseObject({
	pullid: numeric.nullish(),
	title: z.string().nullish(),
	base_totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	head_totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	updatestamp: z.string().nullish(),
	ci_passed: z.boolean().nullish(),
	author: z
		.looseObject({ username: z.string().nullish(), name: z.string().nullish() })
		.nullish(),
});
const modelCoverageReport = z.looseObject({
	totals: z
		.looseObject({
			files: numeric.nullish(),
			lines: numeric.nullish(),
			hits: numeric.nullish(),
			misses: numeric.nullish(),
			partials: numeric.nullish(),
			coverage: numeric.nullish(),
			branches: numeric.nullish(),
			methods: numeric.nullish(),
			messages: numeric.nullish(),
			sessions: numeric.nullish(),
			complexity: numeric.nullish(),
			complexity_total: numeric.nullish(),
			complexity_ratio: numeric.nullish(),
		})
		.nullish(),
	files: z
		.looseObject({
			name: z.string().nullish(),
			totals: z
				.looseObject({
					files: numeric.nullish(),
					lines: numeric.nullish(),
					hits: numeric.nullish(),
					misses: numeric.nullish(),
					partials: numeric.nullish(),
					coverage: numeric.nullish(),
					branches: numeric.nullish(),
					methods: numeric.nullish(),
					messages: numeric.nullish(),
					sessions: numeric.nullish(),
					complexity: numeric.nullish(),
					complexity_total: numeric.nullish(),
					complexity_ratio: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	commit_file_url: z.string().nullish(),
});
const modelTree = z.looseObject({
	name: z.string().nullish(),
	full_path: z.string().nullish(),
	coverage: numeric.nullish(),
	lines: numeric.nullish(),
	hits: numeric.nullish(),
	partials: numeric.nullish(),
	misses: numeric.nullish(),
});
const modelTestrun1 = z.looseObject({
	test_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	classname: z.string().nullish(),
	testsuite: z.string().nullish(),
	computed_name: z.string().nullish(),
	outcome: z.string().nullish(),
	duration_seconds: numeric.nullish(),
	failure_message: z.string().nullish(),
	framework: z.string().nullish(),
	filename: z.string().nullish(),
	repo_id: numeric.nullish(),
	commit_sha: z.string().nullish(),
	branch: z.string().nullish(),
	flags: z.array(z.string()).nullish(),
	upload_id: numeric.nullish(),
	timestamp: z.string().nullish(),
});
const modelPaginatedTestrunList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelTestrun1).nullish(),
});
const modelTestrun = z.looseObject({
	test_id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	classname: z.string().nullish(),
	testsuite: z.string().nullish(),
	computed_name: z.string().nullish(),
	outcome: z.string().nullish(),
	duration_seconds: numeric.nullish(),
	failure_message: z.string().nullish(),
	framework: z.string().nullish(),
	filename: z.string().nullish(),
	repo_id: numeric.nullish(),
	commit_sha: z.string().nullish(),
	branch: z.string().nullish(),
	flags: z.array(z.string()).nullish(),
	upload_id: numeric.nullish(),
	timestamp: z.string().nullish(),
});
const modelUser1 = z.looseObject({
	service: z.string().nullish(),
	username: z.string().nullish(),
	name: z.string().nullish(),
	activated: z.boolean().nullish(),
	is_admin: z.boolean().nullish(),
	last_seen: z.string().nullish(),
});
const modelPaginatedUserList = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(modelUser1).nullish(),
});
const modelUser = z.looseObject({
	service: z.string().nullish(),
	username: z.string().nullish(),
	name: z.string().nullish(),
	activated: z.boolean().nullish(),
	is_admin: z.boolean().nullish(),
	last_seen: z.string().nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestPatchedUserUpdateActivation = z.looseObject({
	activated: z.boolean().optional(),
});
const responseUser = z.looseObject({
	service: z.string().nullish(),
	username: z.string().nullish(),
	name: z.string().nullish(),
	activated: z.boolean().nullish(),
	is_admin: z.boolean().nullish(),
	email: z.string().nullish(),
	last_seen: z.string().nullish(),
});

export const codecovEndpointInputSchemas = {
	'owners.list': z.strictObject({
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'owners.get': z.strictObject({
		owner_username: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'repositories.list': z.strictObject({
		active: z.boolean().optional(),
		names: z.union([z.string(), z.array(z.string())]).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		search: z.string().min(1).optional(),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'repositories.get': z.strictObject({
		owner_username: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'branches.list': z.strictObject({
		author: z.string().min(1).optional(),
		ordering: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'branches.get': z.strictObject({
		name: z.string().min(1),
		owner_username: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'commits.list': z.strictObject({
		branch: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'commits.get': z.strictObject({
		commitid: z.string().min(1),
		owner_username: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'commits.uploadsList': z.strictObject({
		commitid: z.string().min(1),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.get': z.strictObject({
		base: z.string().min(1).optional(),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.componentsGet': z.strictObject({
		base: z.string().min(1).optional(),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.fileGet': z.strictObject({
		base: z.string().min(1).optional(),
		file_path: z.string().min(1),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.flagsGet': z.strictObject({
		base: z.string().min(1).optional(),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.impactedFilesGet': z.strictObject({
		base: z.string().min(1).optional(),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'compare.segmentsGet': z.strictObject({
		base: z.string().min(1).optional(),
		file_path: z.string().min(1),
		head: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		pullid: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'components.list': z.strictObject({
		branch: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
	'coverage.list': z.strictObject({
		branch: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
		interval: z.enum(['1d', '30d', '7d']),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		start_date: z.string().min(1).optional(),
	}),
	'file.reportGet': z.strictObject({
		branch: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		path: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
	'flags.list': z.strictObject({
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'flags.coverageList': z.strictObject({
		branch: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
		flag_name: z.string().min(1),
		interval: z.enum(['1d', '30d', '7d']),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		start_date: z.string().min(1).optional(),
	}),
	'pulls.list': z.strictObject({
		ordering: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		start_date: z.string().min(1).optional(),
		state: z.string().min(1).optional(),
	}),
	'pulls.get': z.strictObject({
		owner_username: z.string().min(1),
		pullid: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'report.get': z.strictObject({
		branch: z.string().min(1).optional(),
		component_id: z.union([z.string().min(1), z.number().int()]).optional(),
		flag: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		path: z.string().min(1).optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
	'report.treeGet': z.strictObject({
		branch: z.string().min(1).optional(),
		component_id: z.union([z.string().min(1), z.number().int()]).optional(),
		depth: z.string().min(1).optional(),
		flag: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		path: z.string().min(1).optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
	'test.analyticsList': z.strictObject({
		branch: z.string().min(1).optional(),
		commit_sha: z.string().min(1).optional(),
		duration_max: z.number().int().optional(),
		duration_min: z.number().int().optional(),
		outcome: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.string().min(1),
	}),
	'test.resultsList': z.strictObject({
		branch: z.string().min(1).optional(),
		commit_id: z.union([z.string().min(1), z.number().int()]).optional(),
		duration_max: z.number().int().optional(),
		duration_min: z.number().int().optional(),
		outcome: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		repo_name: z.string().min(1),
		service: z.string().min(1),
	}),
	'test.resultsGet': z.strictObject({
		branch: z.string().min(1).optional(),
		commit_id: z.union([z.string().min(1), z.number().int()]).optional(),
		duration_max: z.number().int().optional(),
		duration_min: z.number().int().optional(),
		id: z.union([z.string().min(1), z.number().int()]),
		outcome: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.string().min(1),
	}),
	'totals.get': z.strictObject({
		branch: z.string().min(1).optional(),
		component_id: z.union([z.string().min(1), z.number().int()]).optional(),
		flag: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		path: z.string().min(1).optional(),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
	'users.list': z.strictObject({
		activated: z.boolean().optional(),
		is_admin: z.boolean().optional(),
		owner_username: z.string().min(1),
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		search: z.string().min(1).optional(),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
	}),
	'users.get': z.strictObject({
		owner_username: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		user_username_or_ownerid: z.string().min(1),
	}),
	'users.setActivation': z.strictObject({
		owner_username: z.string().min(1),
		service: z.string().min(1),
		user_username_or_ownerid: z.string().min(1),
		body: requestPatchedUserUpdateActivation,
	}),
	'file.downloadReport': z.strictObject({
		branch: z.string().min(1).optional(),
		owner_username: z.string().min(1),
		path: z.string().min(1),
		repo_name: z.string().min(1),
		service: z.enum([
			'bitbucket',
			'bitbucket_server',
			'github',
			'github_enterprise',
			'gitlab',
			'gitlab_enterprise',
		]),
		sha: z.string().min(1).optional(),
	}),
};
export const codecovEndpointOutputSchemas = {
	'owners.list': modelPaginatedOwnerList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'owners.get': modelOwner,
	'repositories.list': modelPaginatedRepoList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'repositories.get': modelRepo,
	'branches.list': modelPaginatedBranchList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'branches.get': modelBranchDetail,
	'commits.list': modelPaginatedCommitList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'commits.get': modelCommitDetail,
	'commits.uploadsList': modelPaginatedCommitUploadsList.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'compare.get': modelComparison.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['commit_uploads', 'files', 'untracked'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'compare.componentsGet': modelComponentComparison,
	'compare.fileGet': modelFileComparison.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['lines'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'compare.flagsGet': modelFlagComparison.refine(
		(v) =>
			typeof v.name === 'string' &&
			v.head_report_totals != null &&
			v.diff_totals != null,
		'Missing flag comparison',
	),
	'compare.impactedFilesGet': modelImpactedFilesComparison.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['commit_uploads', 'files', 'untracked'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'compare.segmentsGet': modelImpactedFileSegments,
	'components.list': z.array(modelComponent),
	'coverage.list': modelPaginatedMeasurementList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'file.reportGet': modelFileReport.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['line_coverage'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'flags.list': modelPaginatedFlagList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'flags.coverageList': modelPaginatedMeasurementList.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'pulls.list': modelPaginatedPullList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'pulls.get': modelPull,
	'report.get': modelCoverageReport,
	'report.treeGet': modelTree,
	'test.analyticsList': modelPaginatedTestrunList.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'test.resultsList': modelPaginatedTestrunList.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'test.resultsGet': modelTestrun.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['flags'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'totals.get': modelCoverageReport,
	'users.list': modelPaginatedUserList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'results') != null,
			'Missing results list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'users.get': modelUser,
	'users.setActivation': responseUser,
	'file.downloadReport': FileOutputSchema,
};
