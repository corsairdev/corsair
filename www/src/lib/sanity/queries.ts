import { defineQuery } from 'next-sanity';

export const postFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  description,
  author,
  publishedAt,
  body
`;

export const allPostsQuery = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ${postFields},
    "updatedAt": _updatedAt
  }
`);

export const postBySlugQuery = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0] {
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

/** Titles for "Keep reading": no bodies, the current post left out. */
export const relatedPostsQuery = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current) && slug.current != $slug]
    | order(publishedAt desc)[0...3] {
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
