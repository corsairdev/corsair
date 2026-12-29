import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

import { refreshBlogPost } from '@/lib/blog-refresh';

type SanityWebhookPayload = {
	_type: string;
	slug?: {
		current?: string;
	};
};

export async function POST(request: NextRequest) {
	const secret = process.env.SANITY_REVALIDATE_SECRET;

	if (!secret) {
		return NextResponse.json(
			{ message: 'Missing SANITY_REVALIDATE_SECRET' },
			{ status: 500 },
		);
	}

	try {
		const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
			request,
			secret,
		);

		if (!isValidSignature) {
			return NextResponse.json(
				{ message: 'Invalid signature' },
				{ status: 401 },
			);
		}

		if (body?._type === 'post') {
			refreshBlogPost(body.slug?.current);
		}

		return NextResponse.json({ revalidated: true, now: Date.now() });
	} catch {
		return NextResponse.json(
			{ message: 'Failed to revalidate' },
			{ status: 500 },
		);
	}
}
