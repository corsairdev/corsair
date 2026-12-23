// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Collection = {
	slug?: string | null;
	url?: string | null;
	title?: string | null;
	description?: string | null;
	owner?: Owner | null;
	upvotes?: number | null;
	lastUpdatedAt?: string | null;
	gated?: boolean | null;
	theme?: string | null;
	itemCount?: number | null;
	items?: Array<{
		type?: string | null;
		id?: string | null;
		url?: string | null;
		note?: string | null;
		position?: number | null;
		title?: string | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
			uid?: string | null;
			url?: string | null;
			author?: string | null;
			createdAt?: string | null;
			lastModified?: string | null;
			sha?: string | null;
			likes?: number | null;
			downloads?: number | null;
			downloadsAllTime?: number | null;
			trendingScore?: number | null;
			gated?:
				| false
				| ('auto' | (string & {}))
				| ('manual' | (string & {}))
				| unknown
				| null;
			disabled?: boolean | null;
			tags?: Array<string> | null;
			pipelineTag?: string | null;
			library?: string | null;
			license?: string | null;
			sdk?: string | null;
			parameters?: number | null;
			spaceStage?: string | null;
		} | null;
		upvotes?: number | null;
		publishedAt?: string | null;
	}> | null;
};
export type Data = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	results?: Array<Model> | null;
	page?: Page | null;
};
export type Data2 = {
	lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
	accounts?: Array<Owner> | null;
	page?: Page | null;
};
export type Kernel = {
	id?: string | null;
	uid?: string | null;
	url?: string | null;
	author?: string | null;
	createdAt?: string | null;
	lastModified?: string | null;
	likes?: number | null;
	downloads?: number | null;
	trendingScore?: number | null;
	sha?: string | null;
	tags?: Array<string> | null;
	supportedDriverFamilies?: Array<string> | null;
	trustedPublisher?: boolean | null;
};
export type Model = {
	id?: string | null;
	type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
	uid?: string | null;
	url?: string | null;
	author?: string | null;
	createdAt?: string | null;
	lastModified?: string | null;
	sha?: string | null;
	likes?: number | null;
	downloads?: number | null;
	downloadsAllTime?: number | null;
	trendingScore?: number | null;
	gated?:
		| false
		| ('auto' | (string & {}))
		| ('manual' | (string & {}))
		| unknown
		| null;
	disabled?: boolean | null;
	tags?: Array<string> | null;
	pipelineTag?: string | null;
	library?: string | null;
	license?: string | null;
	sdk?: string | null;
	parameters?: number | null;
	spaceStage?: string | null;
};
export type Model2 = {
	total?: number | null;
	items?: Array<{
		id?: string | null;
		url?: string | null;
		title?: string | null;
	}> | null;
};
export type Owner = {
	username?: string | null;
	uid?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	url?: string | null;
	type?: 'user' | 'org' | (string & {}) | null | null;
	isPro?: boolean | null;
	isStaff?: boolean | null;
	followerCount?: number | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Page2 = {
	page?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
};
export type Paper = {
	id?: string | null;
	title?: string | null;
	url?: string | null;
	summary?: string | null;
	publishedAt?: string | null;
	upvotes?: number | null;
	numComments?: number | null;
	thumbnailUrl?: string | null;
	githubRepo?: string | null;
	githubStars?: number | null;
	organization?: string | null;
	submittedBy?: Owner | null;
	submittedOnDailyAt?: string | null;
	aiSummary?: string | null;
	aiKeywords?: Array<string> | null;
};
export type HuggingFaceInputs = {
	'huggingFace.getAccount': {
		name: string;
		include?: string;
	};
	'huggingFace.getCollection': {
		owner: string;
		slug: string;
	};
	'huggingFace.getDataset': {
		owner: string;
		name: string;
		revision?: string;
	};
	'huggingFace.getDatasetStatistics': {
		owner: string;
		name: string;
		config?: string;
		split?: string;
	};
	'huggingFace.getDatasetViewer': {
		owner: string;
		name: string;
	};
	'huggingFace.getDiscussion': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		number: number;
	};
	'huggingFace.getKernel': {
		owner: string;
		name: string;
	};
	'huggingFace.getModel': {
		owner: string;
		name: string;
		revision?: string;
		include?: string;
	};
	'huggingFace.getPaper': {
		arxivId: string | number;
		include?: string;
	};
	'huggingFace.getPaperContent': {
		arxivId: string | number;
	};
	'huggingFace.getProfile': {
		name: string;
	};
	'huggingFace.getReadme': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		revision?: string;
	};
	'huggingFace.getSpace': {
		owner: string;
		name: string;
		revision?: string;
	};
	'huggingFace.listAccountRepos': {
		name: string;
		type?: 'models' | 'datasets' | 'spaces';
		sort?:
			| 'downloads'
			| 'likes'
			| 'likes7d'
			| 'likes30d'
			| 'trending'
			| 'created'
			| 'updated';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listActivity': {
		name: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listBlogPosts': {
		source?: 'official' | 'community';
		sort?: 'recent' | 'trending';
		limit?: number;
		page?: number;
	};
	'huggingFace.listBuckets': {
		name: string;
		query?: string;
	};
	'huggingFace.listChanges': {
		type: 'models' | 'datasets' | 'spaces' | 'papers' | 'blog';
		limit?: number;
	};
	'huggingFace.listCommits': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		revision?: string;
		limit?: number;
		page?: number;
	};
	'huggingFace.listDailyPapers': {
		date?: string;
		week?: string;
		month?: string;
		sort?: 'publishedAt' | 'trending';
		submitter?: string;
		limit?: number;
		page?: number;
	};
	'huggingFace.listDatasetRows': {
		owner: string;
		name: string;
		config?: string;
		split?: string;
		page?: number;
		limit?: number;
	};
	'huggingFace.listDiscussions': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		status?: 'all' | 'open' | 'closed';
		type?: 'all' | 'discussion' | 'pull_request';
		sort?: 'recently-created' | 'trending' | 'reactions';
		author?: string;
		query?: string;
		page?: number;
	};
	'huggingFace.listFiles': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		revision?: string;
		path?: string;
		recursive?: 'true' | 'false';
		includeLastCommit?: 'true' | 'false';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listFollowers': {
		name: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listFollowing': {
		name: string;
		cursor?: string;
	};
	'huggingFace.listInferenceModels': {
		query?: string;
		provider?: string;
	};
	'huggingFace.listLikers': {
		repoType: 'models' | 'datasets' | 'spaces';
		owner: string;
		name: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listLikes': {
		name: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listOrganizationMembers': {
		name: string;
		query?: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.listPaperRepos': {
		arxivId: string | number;
	};
	'huggingFace.listPosts': {
		page?: number;
	};
	'huggingFace.listTags': {
		kind?: 'models' | 'datasets';
		group: string;
		query?: string;
	};
	'huggingFace.listTrending': {
		type?: 'all' | 'model' | 'dataset' | 'space';
		limit?: number;
	};
	'huggingFace.searchAll': {
		query: string;
		type?:
			| 'model'
			| 'dataset'
			| 'space'
			| 'org'
			| 'user'
			| 'paper'
			| 'collection'
			| 'bucket'
			| 'kernel'
			| 'blog';
	};
	'huggingFace.searchCollections': {
		query?: string;
		owner?: string;
		item?: string;
		sort?: 'trending' | 'upvotes' | 'lastModified';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchDatasets': {
		query?: string;
		author?: string;
		language?: string;
		license?: string;
		tags?: string;
		gated?: 'true' | 'false';
		sort?:
			| 'downloads'
			| 'likes'
			| 'likes7d'
			| 'likes30d'
			| 'trending'
			| 'created'
			| 'updated';
		order?: 'asc' | 'desc';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchKernels': {
		query?: string;
		author?: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchModels': {
		query?: string;
		author?: string;
		pipelineTag?: string;
		library?: string;
		language?: string;
		license?: string;
		tags?: string;
		baseModel?: string;
		relation?: 'finetune' | 'adapter' | 'merge' | 'quantized';
		gated?: 'true' | 'false';
		inferenceProvider?: string;
		minParameters?: string;
		maxParameters?: string;
		sort?:
			| 'downloads'
			| 'likes'
			| 'likes7d'
			| 'likes30d'
			| 'trending'
			| 'created'
			| 'updated';
		order?: 'asc' | 'desc';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchPapers': {
		query?: string;
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchReadmes': {
		query: string;
		type?: 'model' | 'dataset' | 'space';
		limit?: number;
		page?: number;
	};
	'huggingFace.searchSpaces': {
		query?: string;
		author?: string;
		sdk?: 'gradio' | 'streamlit' | 'docker' | 'static';
		tags?: string;
		sort?:
			| 'downloads'
			| 'likes'
			| 'likes7d'
			| 'likes30d'
			| 'trending'
			| 'created'
			| 'updated';
		order?: 'asc' | 'desc';
		limit?: number;
		cursor?: string;
	};
	'huggingFace.searchSpacesByDescription': {
		query: string;
		category?: string;
		sdk?: 'gradio' | 'streamlit' | 'docker' | 'static';
	};
};
export type HuggingFaceOutputs = {
	'huggingFace.getAccount': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		account?: {
			type?: 'user' | 'org' | (string & {}) | null;
			username?: string | null;
			uid?: string | null;
			displayName?: string | null;
			url?: string | null;
			avatarUrl?: string | null;
			bio?: string | null;
			joinedAt?: string | null;
			isPro?: boolean | null;
			isVerified?: boolean | null;
			plan?: string | null;
			counts?: {
				models?: number | null;
				datasets?: number | null;
				spaces?: number | null;
				papers?: number | null;
				kernels?: number | null;
				buckets?: number | null;
				discussions?: number | null;
				upvotes?: number | null;
				likes?: number | null;
				followers?: number | null;
				following?: number | null;
				followingOrganizations?: number | null;
				members?: number | null;
			} | null;
			organizations?: Array<{
				name?: string | null;
				uid?: string | null;
				displayName?: string | null;
				avatarUrl?: string | null;
				url?: string | null;
			}> | null;
			primaryOrganizationAvatarUrl?: string | null;
			hardware?: Array<{
				sku?: Array<string> | null;
				count?: number | null;
				memoryGb?: number | null;
				isPrimary?: boolean | null;
			}> | null;
			socials?: {
				twitter?: string | null;
				github?: string | null;
				linkedin?: string | null;
				bluesky?: string | null;
			} | null;
		} | null;
	}>;
	'huggingFace.getCollection': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		collection?: Collection | null;
	}>;
	'huggingFace.getDataset': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		dataset?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
			uid?: string | null;
			url?: string | null;
			author?: string | null;
			createdAt?: string | null;
			lastModified?: string | null;
			sha?: string | null;
			likes?: number | null;
			downloads?: number | null;
			downloadsAllTime?: number | null;
			trendingScore?: number | null;
			gated?:
				| false
				| ('auto' | (string & {}))
				| ('manual' | (string & {}))
				| unknown
				| null;
			disabled?: boolean | null;
			tags?: Array<string> | null;
			pipelineTag?: string | null;
			library?: string | null;
			license?: string | null;
			sdk?: string | null;
			parameters?: number | null;
			spaceStage?: string | null;
			description?: string | null;
			citation?: string | null;
			paperswithcodeId?: string | null;
			mainSizeBytes?: number | null;
			usedStorageBytes?: number | null;
			languages?: Array<string> | null;
			card?: Record<string, unknown> | null;
		} | null;
	}>;
	'huggingFace.getDatasetStatistics': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		available?: boolean | null;
		config?: string | null;
		split?: string | null;
		numExamples?: number | null;
		isPartial?: boolean | null;
		columns?: Array<{
			name?: string | null;
			type?: string | null;
			statistics?: Record<string, unknown> | null;
		}> | null;
	}>;
	'huggingFace.getDatasetViewer': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		viewer?: {
			status?: 'available' | 'unavailable' | (string & {}) | null;
			reason?:
				| 'disabled'
				| 'no_data_files'
				| 'empty'
				| 'unsupported_format'
				| 'too_large'
				| 'failed'
				| 'split_not_found'
				| (string & {})
				| null
				| null;
			isPartial?: boolean | null;
			supports?: {
				preview?: boolean | null;
				viewer?: boolean | null;
				search?: boolean | null;
				filter?: boolean | null;
				statistics?: boolean | null;
			} | null;
			totalRows?: number | null;
			parquetBytes?: number | null;
			configs?: Array<{
				name?: string | null;
				numRows?: number | null;
				numColumns?: number | null;
				license?: string | null;
				homepage?: string | null;
				features?: Array<{
					name?: string | null;
					type?: string | null;
					classNames?: Array<string> | null;
				}> | null;
				splits?: Array<{
					name?: string | null;
					numRows?: number | null;
					numBytes?: number | null;
				}> | null;
			}> | null;
		} | null;
	}>;
	'huggingFace.getDiscussion': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		discussion?: {
			number?: number | null;
			url?: string | null;
			title?: string | null;
			status?: string | null;
			isPullRequest?: boolean | null;
			pinned?: boolean | null;
			createdAt?: string | null;
			author?: Owner | null;
			uid?: string | null;
			locked?: boolean | null;
			isReport?: boolean | null;
			pullRequest?: {
				baseRef?: string | null;
				diffUrl?: string | null;
				conflictingFiles?: Array<string> | null;
			} | null;
			events?: Array<{
				id?: string | null;
				type?: string | null;
				createdAt?: string | null;
				author?: Owner | null;
				text?: string | null;
				html?: string | null;
				hidden?: boolean | null;
				edited?: boolean | null;
				editCount?: number | null;
				isReport?: boolean | null;
				reactions?: Array<{
					reaction?: string | null;
					users?: Array<string> | null;
					count?: number | null;
				}> | null;
				newStatus?: string | null;
				newTitle?: string | null;
				commit?: {
					sha?: string | null;
					subject?: string | null;
				} | null;
			}> | null;
		} | null;
	}>;
	'huggingFace.getKernel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kernel?: Kernel | null;
	}>;
	'huggingFace.getModel': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		model?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
			uid?: string | null;
			url?: string | null;
			author?: string | null;
			createdAt?: string | null;
			lastModified?: string | null;
			sha?: string | null;
			likes?: number | null;
			downloads?: number | null;
			downloadsAllTime?: number | null;
			trendingScore?: number | null;
			gated?:
				| false
				| ('auto' | (string & {}))
				| ('manual' | (string & {}))
				| unknown
				| null;
			disabled?: boolean | null;
			tags?: Array<string> | null;
			pipelineTag?: string | null;
			library?: string | null;
			license?: string | null;
			sdk?: string | null;
			parameters?: number | null;
			spaceStage?: string | null;
			languages?: Array<string> | null;
			datasets?: Array<string> | null;
			baseModels?: {
				relation?: string | null;
				models?: Array<string> | null;
			} | null;
			derivedModelCounts?: {
				adapter?: number | null;
				finetune?: number | null;
				merge?: number | null;
				quantized?: number | null;
			} | null;
			safetensors?: {
				total?: number | null;
				parameters?: Record<string, number> | null;
			} | null;
			gguf?: {
				architecture?: string | null;
				contextLength?: number | null;
				total?: number | null;
				totalFileSize?: number | null;
				bosToken?: string | null;
				eosToken?: string | null;
			} | null;
			transformers?: {
				autoModel?: string | null;
				pipelineTag?: string | null;
				processor?: string | null;
			} | null;
			inferenceProviders?: Array<{
				provider?: string | null;
				status?: string | null;
				providerModelId?: string | null;
				task?: string | null;
				isModelAuthor?: boolean | null;
			}> | null;
			evalResults?: Array<{
				filename?: string | null;
				verified?: boolean | null;
				pullRequest?: number | null;
				data?: Record<string, unknown> | null;
			}> | null;
			usedStorageBytes?: number | null;
			maskToken?: string | null;
			widgetExamples?: Array<Record<string, unknown>> | null;
			card?: Record<string, unknown> | null;
			config?: Record<string, unknown> | null;
			spaces?: Array<string> | null;
			security?: {
				scansDone?: boolean | null;
				filesWithIssues?: Array<{
					path?: string | null;
					level?: string | null;
					message?: string | null;
				}> | null;
			} | null;
		} | null;
	}>;
	'huggingFace.getPaper': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		paper?: {
			id?: string | null;
			title?: string | null;
			url?: string | null;
			summary?: string | null;
			publishedAt?: string | null;
			upvotes?: number | null;
			numComments?: number | null;
			thumbnailUrl?: string | null;
			githubRepo?: string | null;
			githubStars?: number | null;
			organization?: string | null;
			submittedBy?: Owner | null;
			submittedOnDailyAt?: string | null;
			aiSummary?: string | null;
			aiKeywords?: Array<string> | null;
			authors?: Array<{
				name?: string | null;
				account?: Owner | null;
				claimStatus?: string | null;
				hidden?: boolean | null;
			}> | null;
			projectUrl?: string | null;
			aiSummaryModel?: string | null;
			mediaUrls?: Array<string> | null;
			discussionId?: string | null;
			linked?: {
				models?: Array<Model> | null;
				datasets?: Array<Model> | null;
				spaces?: Array<Model> | null;
				totalModels?: number | null;
				totalDatasets?: number | null;
				totalSpaces?: number | null;
			} | null;
			comments?: Array<{
				id?: string | null;
				author?: Owner | null;
				createdAt?: string | null;
				text?: string | null;
				html?: string | null;
				hidden?: boolean | null;
				edited?: boolean | null;
				parentId?: string | null;
				reactions?: Array<{
					reaction?: string | null;
					count?: number | null;
					users?: Array<string> | null;
				}> | null;
			}> | null;
			upvoters?: Array<Owner> | null;
		} | null;
	}>;
	'huggingFace.getPaperContent': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		content?: {
			markdown?: string | null;
			sizeBytes?: number | null;
			sourceUrl?: string | null;
		} | null;
	}>;
	'huggingFace.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			type?: 'user' | 'org' | (string & {}) | null;
			username?: string | null;
			communityScore?: number | null;
			followerCount?: number | null;
			status?: string | null;
			readme?: string | null;
			memberCount?: number | null;
			members?: Array<Owner> | null;
			emailDomains?: Array<string> | null;
			blogPosts?: Array<{
				slug?: string | null;
				title?: string | null;
				url?: string | null;
				publishedAt?: string | null;
				upvotes?: number | null;
			}> | null;
			papers?: Array<{
				id?: string | null;
				title?: string | null;
				url?: string | null;
				upvotes?: number | null;
			}> | null;
			collections?: Array<{
				slug?: string | null;
				title?: string | null;
				url?: string | null;
				itemCount?: number | null;
				upvotes?: number | null;
			}> | null;
		} | null;
	}>;
	'huggingFace.getReadme': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		readme?: {
			markdown?: string | null;
			sizeBytes?: number | null;
			revision?: string | null;
		} | null;
	}>;
	'huggingFace.getSpace': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		space?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
			uid?: string | null;
			url?: string | null;
			author?: string | null;
			createdAt?: string | null;
			lastModified?: string | null;
			sha?: string | null;
			likes?: number | null;
			downloads?: number | null;
			downloadsAllTime?: number | null;
			trendingScore?: number | null;
			gated?:
				| false
				| ('auto' | (string & {}))
				| ('manual' | (string & {}))
				| unknown
				| null;
			disabled?: boolean | null;
			tags?: Array<string> | null;
			pipelineTag?: string | null;
			library?: string | null;
			license?: string | null;
			sdk?: string | null;
			parameters?: number | null;
			spaceStage?: string | null;
			subdomain?: string | null;
			appUrl?: string | null;
			region?: string | null;
			models?: Array<string> | null;
			datasets?: Array<string> | null;
			runtime?: {
				stage?: string | null;
				hardware?: string | null;
				requestedHardware?: string | null;
				replicas?: number | null;
				requestedReplicas?: number | null;
				errorMessage?: string | null;
			} | null;
			card?: Record<string, unknown> | null;
		} | null;
	}>;
	'huggingFace.listAccountRepos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
		page?: Page | null;
	}>;
	'huggingFace.listActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		accountType?: 'user' | 'org' | (string & {}) | null | null;
		activity?: Array<{
			at?: string | null;
			type?: string | null;
			actor?: {
				username?: string | null;
				avatarUrl?: string | null;
			} | null;
			target?: {
				kind?: string | null;
				id?: string | null;
				repoType?: 'model' | 'dataset' | 'space' | (string & {}) | null | null;
				title?: string | null;
				url?: string | null;
				likes?: number | null;
				downloads?: number | null;
				upvotes?: number | null;
				lastModified?: string | null;
				discussionNumber?: number | null;
				commentCount?: number | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'huggingFace.listBlogPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		source?: 'official' | 'community' | (string & {}) | null;
		totalCount?: number | null;
		posts?: Array<{
			slug?: string | null;
			title?: string | null;
			url?: string | null;
			publishedAt?: string | null;
			editedAt?: string | null;
			upvotes?: number | null;
			thumbnailUrl?: string | null;
			authors?: Array<Owner> | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'huggingFace.listBuckets': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		buckets?: Array<{
			id?: string | null;
			uid?: string | null;
			url?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			sizeBytes?: number | null;
			fileCount?: number | null;
		}> | null;
	}>;
	'huggingFace.listChanges': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		type?: string | null;
		changes?: Array<{
			url?: string | null;
			id?: string | null;
			lastModified?: string | null;
		}> | null;
	}>;
	'huggingFace.listCommits': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		totalCount?: number | null;
		commits?: Array<{
			sha?: string | null;
			title?: string | null;
			message?: string | null;
			committedAt?: string | null;
			authors?: Array<{
				username?: string | null;
				avatarUrl?: string | null;
			}> | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'huggingFace.listDailyPapers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		papers?: Array<Paper> | null;
		page?: Page2 | null;
	}>;
	'huggingFace.listDatasetRows': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | 'restricted' | (string & {}) | null;
		viewerStatus?: 'available' | 'unavailable' | (string & {}) | null;
		reason?:
			| 'disabled'
			| 'no_data_files'
			| 'empty'
			| 'unsupported_format'
			| 'too_large'
			| 'failed'
			| 'split_not_found'
			| (string & {})
			| null
			| null;
		config?: string | null;
		split?: string | null;
		totalRows?: number | null;
		columns?: Array<{
			name?: string | null;
			type?: string | null;
		}> | null;
		rows?: Array<{
			index?: number | null;
			values?: Record<string, unknown> | null;
			truncatedColumns?: Array<string> | null;
		}> | null;
		isPartial?: boolean | null;
		page?: {
			offset?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
			nextOffset?: number | null;
		} | null;
	}>;
	'huggingFace.listDiscussions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		discussionsEnabled?: boolean | null;
		totalCount?: number | null;
		closedCount?: number | null;
		discussions?: Array<{
			number?: number | null;
			url?: string | null;
			title?: string | null;
			status?: string | null;
			isPullRequest?: boolean | null;
			pinned?: boolean | null;
			createdAt?: string | null;
			commentCount?: number | null;
			reactionUserCount?: number | null;
			topReactions?: Array<{
				reaction?: string | null;
				count?: number | null;
			}> | null;
			author?: Owner | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'huggingFace.listFiles': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		reason?: 'path_not_found' | 'repo_not_found' | (string & {}) | null | null;
		files?: Array<{
			path?: string | null;
			type?: 'file' | 'directory' | (string & {}) | null;
			sizeBytes?: number | null;
			blobId?: string | null;
			lfs?: {
				sha256?: string | null;
				sizeBytes?: number | null;
				pointerSize?: number | null;
			} | null;
			lastCommit?: {
				sha?: string | null;
				title?: string | null;
				committedAt?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'huggingFace.listFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'huggingFace.listFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		accounts?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'huggingFace.listInferenceModels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		models?: Array<{
			id?: string | null;
			url?: string | null;
			owner?: string | null;
			createdAt?: string | null;
			inputModalities?: Array<string> | null;
			outputModalities?: Array<string> | null;
			providers?: Array<{
				provider?: string | null;
				status?: string | null;
				contextLength?: number | null;
				inputPricePerMillionTokens?: number | null;
				outputPricePerMillionTokens?: number | null;
				isFree?: boolean | null;
				supportsTools?: boolean | null;
				supportsStructuredOutput?: boolean | null;
				firstTokenLatencyMs?: number | null;
				tokensPerSecond?: number | null;
				isModelAuthor?: boolean | null;
			}> | null;
		}> | null;
	}>;
	'huggingFace.listLikers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repo?: {
			id?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
		} | null;
		totalCount?: number | null;
		likers?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'huggingFace.listLikes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		likes?: Array<{
			likedAt?: string | null;
			repo?: {
				id?: string | null;
				type?: string | null;
				url?: string | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'huggingFace.listOrganizationMembers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		members?: Array<Owner> | null;
		page?: Page | null;
	}>;
	'huggingFace.listPaperRepos': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		models?: Array<Model> | null;
		datasets?: Array<Model> | null;
		spaces?: Array<Model> | null;
		cappedLists?: {
			models?: boolean | null;
			datasets?: boolean | null;
			spaces?: boolean | null;
		} | null;
	}>;
	'huggingFace.listPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		totalCount?: number | null;
		posts?: Array<{
			slug?: string | null;
			url?: string | null;
			author?: Owner | null;
			text?: string | null;
			publishedAt?: string | null;
			updatedAt?: string | null;
			commentCount?: number | null;
			impressions?: number | null;
			language?: string | null;
			attachments?: Array<{
				type?: string | null;
				url?: string | null;
			}> | null;
			mentions?: Array<string> | null;
			reactions?: Array<{
				reaction?: string | null;
				count?: number | null;
				users?: Array<string> | null;
			}> | null;
		}> | null;
		page?: Page2 | null;
	}>;
	'huggingFace.listTags': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kind?: 'models' | 'datasets' | (string & {}) | null;
		group?: string | null;
		tags?: Array<{
			id?: string | null;
			label?: string | null;
			group?: string | null;
			subGroup?: string | null;
		}> | null;
	}>;
	'huggingFace.listTrending': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
	}>;
	'huggingFace.searchAll': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		models?: Model2 | null;
		datasets?: Model2 | null;
		spaces?: Model2 | null;
		organizations?: Model2 | null;
		users?: Model2 | null;
		papers?: Model2 | null;
		collections?: Model2 | null;
		buckets?: Model2 | null;
		kernels?: Model2 | null;
		blogs?: Model2 | null;
	}>;
	'huggingFace.searchCollections': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		collections?: Array<Collection> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchDatasets': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchKernels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		kernels?: Array<Kernel> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchModels': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchPapers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		papers?: Array<Paper> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchReadmes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		estimatedTotalHits?: number | null;
		hits?: Array<{
			repoId?: string | null;
			type?: 'model' | 'dataset' | 'space' | (string & {}) | null;
			url?: string | null;
			fileName?: string | null;
			isReadme?: boolean | null;
			likes?: number | null;
			updatedAt?: string | null;
			tags?: string | null;
			snippet?: string | null;
			line?: number | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextPage?: number | null;
			nextOffset?: number | null;
		} | null;
	}>;
	'huggingFace.searchSpaces': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
		page?: Page | null;
	}>;
	'huggingFace.searchSpacesByDescription': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		results?: Array<Model> | null;
	}>;
};
