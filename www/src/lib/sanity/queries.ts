import { defineQuery } from 'next-sanity';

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
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ${postMetaFields},
    "updatedAt": contentUpdatedAt
  }
`);

export const allPostsWithBodyQuery = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ${postFields},
    "updatedAt": contentUpdatedAt
  }
`);

export const postBySlugQuery = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0] {
    ${postFields},
    "updatedAt": contentUpdatedAt,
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
  *[_type == "post" && defined(slug.current)]
    | order(publishedAt desc)[0...4] {
    title,
    "slug": slug.current,
    description,
    author,
    publishedAt
  }
`);

export const allPostSlugsQuery = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] {
    "slug": slug.current
  }
`);
