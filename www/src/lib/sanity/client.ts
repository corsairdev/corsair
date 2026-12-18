import createImageUrlBuilder from '@sanity/image-url';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import type { SanityClient } from 'next-sanity';
import { createClient } from 'next-sanity';

import {
	sanityApiVersion,
	sanityDataset,
	sanityProjectId,
} from '../../../sanity/env';

const projectId = sanityProjectId ?? '';

let readClient: SanityClient | undefined;
let writeClient: SanityClient | undefined;

export function getSanityClient(): SanityClient | null {
	if (!projectId) {
		return null;
	}

	if (!readClient) {
		readClient = createClient({
			projectId,
			dataset: sanityDataset,
			apiVersion: sanityApiVersion,
			// On the running site, not the CDN: Next's data cache holds these reads
			// under the 'blog' tag, and the Sanity webhook revalidates that tag on
			// publish. The CDN can still serve the old result a few seconds after a
			// publish, which would re-cache stale data until the next publish.
			// A build has no publish to race, and one reads every post: the CDN has
			// its own, larger allowance, and a used-up API one fails every deploy.
			useCdn: process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD,
		});
	}

	return readClient;
}

export function getSanityWriteClient(): SanityClient | null {
	if (!projectId || !process.env.SANITY_API_WRITE_TOKEN) {
		return null;
	}

	if (!writeClient) {
		writeClient = createClient({
			projectId,
			dataset: sanityDataset,
			apiVersion: sanityApiVersion,
			useCdn: false,
			token: process.env.SANITY_API_WRITE_TOKEN,
		});
	}

	return writeClient;
}

export function urlForImage(
	source: Parameters<ReturnType<typeof createImageUrlBuilder>['image']>[0],
) {
	if (!projectId) {
		throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID');
	}

	const imageBuilder = createImageUrlBuilder({
		projectId,
		dataset: sanityDataset,
	});

	return imageBuilder.image(source);
}
