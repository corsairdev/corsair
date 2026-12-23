import { revalidatePath, revalidateTag } from 'next/cache';
import { after } from 'next/server';

import { BLOG_CACHE_TAG } from '@/lib/blog';
import { blogPostIndexNowUrls, submitToIndexNow } from '@/lib/indexnow';

/** Rebuilds every page that shows this post, and tells search engines about it. */
export function refreshBlogPost(slug: string | undefined) {
	revalidateTag(BLOG_CACHE_TAG);
	revalidatePath('/blog');
	revalidatePath('/llms-full.txt');

	if (slug) {
		revalidatePath(`/blog/${slug}`);
		revalidatePath(`/blog-md/${slug}`);
	}

	// A preview has no public pages to announce.
	if (process.env.VERCEL_ENV !== 'production') return;
	// Tell Bing and IndexNow engines the post changed, after the response.
	after(() => submitToIndexNow(blogPostIndexNowUrls(slug)));
}
