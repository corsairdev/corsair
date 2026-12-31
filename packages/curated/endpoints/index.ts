import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { CuratedContext } from '..';
import {
	articleUrl,
	curatedRequest,
	projectCategories,
	projectCreated,
	projectIssues,
	projectPublications,
	projectSubscribers,
	publicationId,
} from '../client';
import {
	CategoryOutput,
	CreatedOutput,
	EmptyInput,
	IssueListInput,
	IssueListOutput,
	LinkInput,
	PublicationOutput,
	SubscriberListInput,
	SubscriberListOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	CuratedContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: CuratedContext,
	args: Omit<Parameters<typeof curatedRequest<T>>[0], 'key'>,
): Promise<T> {
	return curatedRequest<T>({ ...args, key: ctx.key });
}

function pageQuery(page?: number, perPage?: number): Record<string, string> {
	return {
		...(page === undefined ? {} : { page: String(page) }),
		...(perPage === undefined ? {} : { per_page: String(perPage) }),
	};
}

const listPublications: Endpoint<
	typeof EmptyInput,
	typeof PublicationOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v3/publications',
		// This call names no publication, so only the key can be unknown.
		notFound: 'Invalid API key, Curated has no account for it',
	});
	return PublicationOutput.parse(projectPublications(body));
};

const listIssues: Endpoint<
	typeof IssueListInput,
	typeof IssueListOutput
> = async (ctx, raw) => {
	const parsed = IssueListInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v3/publications/${publicationId(parsed.publication_id)}/issues`,
		query: {
			...pageQuery(parsed.page, parsed.per_page),
			state: parsed.state,
		},
	});
	return IssueListOutput.parse(projectIssues(body));
};

const createIssue: Endpoint<
	z.ZodObject<{ publication_id: z.ZodString }>,
	typeof CreatedOutput
> = async (ctx, raw) => {
	const parsed = IssueListInput.pick({ publication_id: true }).parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: `/api/v3/publications/${publicationId(parsed.publication_id)}/issues/`,
	});
	return CreatedOutput.parse(projectCreated(body));
};

const listCategories: Endpoint<
	z.ZodObject<{ publication_id: z.ZodString }>,
	typeof CategoryOutput
> = async (ctx, raw) => {
	const parsed = IssueListInput.pick({ publication_id: true }).parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v3/publications/${publicationId(parsed.publication_id)}/categories`,
	});
	return CategoryOutput.parse(projectCategories(body));
};

const listSubscribers: Endpoint<
	typeof SubscriberListInput,
	typeof SubscriberListOutput
> = async (ctx, raw) => {
	const parsed = SubscriberListInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: `/api/v3/publications/${publicationId(parsed.publication_id)}/email_subscribers`,
		query: pageQuery(parsed.page, parsed.per_page),
	});
	return SubscriberListOutput.parse(projectSubscribers(body));
};

const createLink: Endpoint<typeof LinkInput, typeof CreatedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = LinkInput.parse(raw);
	if (
		parsed.category &&
		!/^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/.test(parsed.category)
	) {
		throw new Error('curated: invalid category');
	}
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: `/api/v3/publications/${publicationId(parsed.publication_id)}/links`,
		query: {
			url: articleUrl(parsed.url),
			title: parsed.title,
			description: parsed.description,
			category: parsed.category,
		},
	});
	return CreatedOutput.parse(projectCreated(body));
};

export const curatedEndpointsNested = {
	publications: { list: listPublications },
	issues: { list: listIssues, create: createIssue },
	categories: { list: listCategories },
	subscribers: { list: listSubscribers },
	links: { create: createLink },
} as const;
