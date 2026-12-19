import { defineQuery } from 'next-sanity';
import { RETIRED_POSTS } from '@/lib/retired-posts';

/** A listed post: has a slug and is not retired (src/lib/retired-posts.ts). */
const listedPost = /* groq */ `_type == "post" && defined(slug.current) && !(slug.current in ${JSON.stringify(Object.keys(RETIRED_POSTS))})`;

const postMetaFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  description,
  author,
  publishedAt
`;

export const postFields = /* groq */ `
  ${postMetaFields},
  body
`;

/** No bodies: with them the reply is over 2 MB, which Next doesn't cache. */
export const allPostsQuery = defineQuery(/* groq */ `
  *[${listedPost}] | order(publishedAt desc) {
    ${postMetaFields},
    "updatedAt": _updatedAt
  }
`);

export const allPostsWithBodyQuery = defineQuery(/* groq */ `
  *[${listedPost}] | order(publishedAt desc) {
    ${postFields},
    "updatedAt": _updatedAt
  }
`);

export const postBySlugQuery = defineQuery(/* groq */ `
  *[${listedPost} && slug.current == $slug][0] {
    ${postFields},
    "updatedAt": _updatedAt,
    metaTitle,
    metaDescription,
    targetKeywords,
    coverImage,
    socialShareImage,
    faqs[]{ _key, question, answer },
    jsonLd
  }
`);

/**
 * Titles for "Keep reading", no bodies: three posts, plus one in case the
 * current post is among them. The same query for every post, so it is read once.
 */
export const recentPostsQuery = defineQuery(/* groq */ `
  *[${listedPost}]
    | order(publishedAt desc)[0...4] {
    title,
    "slug": slug.current,
    description,
    author,
    publishedAt
  }
`);

export const allPostSlugsQuery = defineQuery(/* groq */ `
  *[${listedPost}] {
    "slug": slug.current
  }
`);
