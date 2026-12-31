import { get as accountGet } from './account';
import {
	create as draftsCreate,
	list as draftsList,
	schedule as draftsSchedule,
} from './drafts';
import { get as jobsGet } from './jobs';
import {
	get as postsGet,
	listPublished as postsListPublished,
	listScheduled as postsListScheduled,
	schedule as postsSchedule,
	unschedule as postsUnschedule,
} from './posts';
import { list as socialSetsList } from './social-sets';

export const Account = { get: accountGet };
export const SocialSets = { list: socialSetsList };
export const Posts = {
	listScheduled: postsListScheduled,
	listPublished: postsListPublished,
	get: postsGet,
	schedule: postsSchedule,
	unschedule: postsUnschedule,
};
export const Drafts = {
	list: draftsList,
	create: draftsCreate,
	schedule: draftsSchedule,
};
export const Jobs = { get: jobsGet };

export * from './types';
