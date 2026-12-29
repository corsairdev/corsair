// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Field = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	url?: string | null;
};
export type Freelance = {
	completed?: number | null;
	fullyPaid?: number | null;
	cancelled?: number | null;
	reviews?: number | null;
};
export type Location = {
	text?: string | null;
	country?: string | null;
	countryCode?: string | null;
	city?: string | null;
	state?: string | null;
};
export type Owner = {
	id?: number | null;
	username?: string | null;
	displayName?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	url?: string | null;
	location?: Location | null;
	images?: Array<{
		url?: string | null;
		width?: number | null;
		type?: string | null;
	}> | null;
};
export type Project = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	slug?: string | null;
	publishedAt?: string | null;
	modifiedAt?: string | null;
	hasMatureContent?: boolean | null;
	color?: {
		r?: number | null;
		g?: number | null;
		b?: number | null;
	} | null;
	covers?: Array<{
		url?: string | null;
		width?: number | null;
		type?: string | null;
	}> | null;
	owners?: Array<Owner> | null;
	stats?: {
		views?: number | null;
		appreciations?: number | null;
		comments?: number | null;
	} | null;
	fields?: Array<Field> | null;
	sourceFiles?: Array<SourceFile> | null;
	features?: Array<{
		name?: string | null;
		url?: string | null;
		featuredOn?: string | null;
	}> | null;
	linkedAssetsCount?: number | null;
	linkedAssets?: Array<{
		id?: number | null;
		name?: string | null;
		url?: string | null;
	}> | null;
};
export type Project2 = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	slug?: string | null;
	summary?: string | null;
	coverUrl?: string | null;
	publishedAt?: string | null;
	nameLossy?: boolean | null;
};
export type SourceFile = {
	sourceFileId?: number | null;
	assetId?: string | null;
	projectId?: number | null;
	userId?: number | null;
	creatorUsername?: string | null;
	title?: string | null;
	category?: string | null;
	licenseType?: string | null;
	tier?: string | null;
	unitAmount?: number | null;
	currency?: string | null;
	sizeBytes?: number | null;
	extension?: string | null;
	mimeType?: string | null;
	description?: string | null;
	hidden?: boolean | null;
	hasUserPurchased?: boolean | null;
	renditionUrl?: string | null;
	cover?: {
		url?: string | null;
		x?: number | null;
		y?: number | null;
		scale?: number | null;
	} | null;
};
export type Stat = {
	views?: number | null;
	appreciations?: number | null;
	followers?: number | null;
	following?: number | null;
	comments?: number | null;
	projects?: number | null;
	members?: number | null;
	jobs?: number | null;
	wips?: number | null;
	hideFollowing?: boolean | null;
};
export type BehanceInputs = {
	'behance.getFreelanceBrief': {
		briefId: number | string;
	};
	'behance.getProfile': {
		username: string;
	};
	'behance.getProject': {
		projectId: number | string;
	};
	'behance.getTag': {
		tag: string;
	};
	'behance.listFeatured': Record<string, never>;
	'behance.listFreelanceBriefs': {
		limit?: number;
		cursor?: string;
	};
	'behance.listProfileProjects': {
		username: string;
	};
	'behance.listProjectsRecent': {
		limit?: number;
		cursor?: string;
	};
	'behance.listTags': {
		limit?: number;
		cursor?: string;
	};
};
export type BehanceOutputs = {
	'behance.getFreelanceBrief': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		brief?: {
			id?: number | null;
			title?: string | null;
			description?: string | null;
			budgetMin?: number | null;
			budgetMax?: number | null;
			currency?: string | null;
			budgetText?: string | null;
			categories?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			company?: {
				name?: string | null;
				url?: string | null;
				logoUrl?: string | null;
			} | null;
			expiresAt?: string | null;
			applicantCount?: number | null;
			aiAssisted?: boolean | null;
			aiDisclosure?: string | null;
			isClosed?: boolean | null;
			type?: string | null;
			url?: string | null;
		} | null;
	}>;
	'behance.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			kind?: 'person' | 'team' | (string & {}) | null;
			id?: number | null;
			username?: string | null;
			displayName?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			url?: string | null;
			occupation?: string | null;
			company?: string | null;
			website?: string | null;
			location?: Location | null;
			createdAt?: string | null;
			joinedAt?: string | null;
			featuredAt?: string | null;
			verified?: boolean | null;
			inviteOnly?: boolean | null;
			bannerUrl?: string | null;
			images?: Array<{
				url?: string | null;
				width?: number | null;
				type?: string | null;
			}> | null;
			stats?: Stat | null;
			about?: Array<{
				title?: string | null;
				value?: string | null;
			}> | null;
			socialLinks?: Array<{
				service?: string | null;
				url?: string | null;
				verified?: boolean | null;
				verification?: {
					name?: string | null;
					company?: string | null;
					jobTitle?: string | null;
					verifiedOn?: string | null;
				} | null;
			}> | null;
			links?: Array<{
				title?: string | null;
				url?: string | null;
			}> | null;
			workExperience?: Array<{
				position?: string | null;
				organization?: string | null;
				location?: string | null;
			}> | null;
			availability?: {
				freelance?: boolean | null;
				fullTime?: boolean | null;
				remote?: boolean | null;
				relocation?: boolean | null;
				timeline?: string | null;
				budgetMin?: number | null;
				compensationMin?: number | null;
				currency?: string | null;
				enforceMinBudget?: boolean | null;
			} | null;
			tools?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			teams?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
				location?: string | null;
				imageUrl?: string | null;
			}> | null;
			features?: Array<{
				name?: string | null;
				url?: string | null;
				numOfProjects?: number | null;
				projects?: Array<{
					id?: number | null;
					featuredOn?: string | null;
				}> | null;
			}> | null;
			fields?: Array<Field> | null;
			milestones?: Array<{
				type?: string | null;
				title?: string | null;
			}> | null;
			freelance?: Freelance | null;
			creatorPro?: {
				active?: boolean | null;
				since?: string | null;
			} | null;
			featuredFreelancer?: boolean | null;
			sections?: Array<{
				title?: string | null;
				hasContent?: boolean | null;
			}> | null;
			members?: Array<{
				id?: number | null;
				username?: string | null;
				displayName?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				occupation?: string | null;
				url?: string | null;
				website?: string | null;
				createdAt?: string | null;
				location?: Location | null;
				images?: Array<{
					url?: string | null;
					width?: number | null;
					type?: string | null;
				}> | null;
				stats?: Stat | null;
				fields?: Array<Field> | null;
			}> | null;
			projects?: Array<Project> | null;
			projectsHasMore?: boolean | null;
		} | null;
	}>;
	'behance.getProject': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		project?: {
			id?: number | null;
			name?: string | null;
			url?: string | null;
			slug?: string | null;
			hasMatureContent?: boolean | null;
			color?: {
				r?: number | null;
				g?: number | null;
				b?: number | null;
			} | null;
			covers?: Array<{
				url?: string | null;
				width?: number | null;
				type?: string | null;
			}> | null;
			owners?: Array<Owner> | null;
			sourceFiles?: Array<SourceFile> | null;
			linkedAssets?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			embedAllowed?: boolean | null;
			isPrivate?: boolean | null;
			isPublished?: boolean | null;
		} | null;
	}>;
	'behance.getTag': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		tag?: {
			id?: number | null;
			title?: string | null;
			category?: number | null;
		} | null;
		isEmpty?: boolean | null;
		projects?: Array<Project> | null;
		relatedTags?: Array<{
			id?: number | null;
			title?: string | null;
			category?: number | null;
		}> | null;
		services?: Array<{
			id?: number | null;
			title?: string | null;
			description?: string | null;
			unitAmount?: number | null;
			deliveryTime?: string | null;
			revisions?: number | null;
			concepts?: number | null;
			url?: string | null;
			categories?: Array<{
				id?: number | null;
			}> | null;
			examples?: Array<{
				id?: number | null;
				projectId?: number | null;
				src?: string | null;
				url?: string | null;
				project?: {
					name?: string | null;
					covers?: Array<{
						url?: string | null;
						width?: number | null;
						type?: string | null;
					}> | null;
				} | null;
			}> | null;
			seller?: {
				id?: number | null;
				displayName?: string | null;
				country?: string | null;
				location?: string | null;
				url?: string | null;
				isResponsiveToHiring?: boolean | null;
				images?: Array<{
					url?: string | null;
					width?: number | null;
					type?: string | null;
				}> | null;
				freelance?: Freelance | null;
				creatorPro?: {
					active?: boolean | null;
					since?: string | null;
				} | null;
			} | null;
		}> | null;
	}>;
	'behance.listFeatured': SocialfetchResult<{
		projects?: Array<Project2> | null;
	}>;
	'behance.listFreelanceBriefs': SocialfetchResult<{
		briefs?: Array<{
			id?: number | null;
			url?: string | null;
			slug?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'behance.listProfileProjects': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		displayName?: string | null;
		projects?: Array<Project2> | null;
		hasMore?: boolean | null;
	}>;
	'behance.listProjectsRecent': SocialfetchResult<{
		projects?: Array<{
			id?: number | null;
			url?: string | null;
			slug?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'behance.listTags': SocialfetchResult<{
		tags?: Array<{
			tag?: string | null;
			url?: string | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
