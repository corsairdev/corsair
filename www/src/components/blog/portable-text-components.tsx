import type {
	PortableTextBlockComponent,
	PortableTextComponents,
} from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import Image from 'next/image';
import { BlogCodeBlock } from '@/components/blog/blog-code-block';
import { blockText, headingId } from '@/lib/blog-outline';
import { urlForImage } from '@/lib/sanity/client';

type CodeBlockValue = {
	_type: 'codeBlock';
	code?: string;
	filename?: string;
	language?: string;
};

type SanityImageValue = {
	_type: 'image';
	asset?: {
		_ref?: string;
	};
	alt?: string;
	caption?: string;
};

// Type, spacing and colour come from .reading-prose (reading.css), so a
// post reads like every other reading page.
function blockComponents(
	headingIds: ReadonlyMap<string, string>,
): Record<string, PortableTextBlockComponent> {
	return {
		h2: ({ children, value }) => (
			<h2 id={headingIds.get(value._key ?? '') ?? headingId(blockText(value))}>
				{children}
			</h2>
		),
		h3: ({ children }) => <h3>{children}</h3>,
		blockquote: ({ children }) => <blockquote>{children}</blockquote>,
		normal: ({ children }) => <p>{children}</p>,
	};
}

/** The components, with H2 ids from the post's outline (unique per page). */
export function makePortableTextComponents(
	headingIds: ReadonlyMap<string, string> = new Map(),
): PortableTextComponents {
	return { ...baseComponents, block: blockComponents(headingIds) };
}

const baseComponents: PortableTextComponents = {
	list: {
		bullet: ({ children }) => <ul>{children}</ul>,
		number: ({ children }) => <ol>{children}</ol>,
	},
	marks: {
		strong: ({ children }) => <strong>{children}</strong>,
		em: ({ children }) => <em>{children}</em>,
		code: ({ children }) => <code translate="no">{children}</code>,
		link: ({ children, value }) => {
			const href = typeof value?.href === 'string' ? value.href : '#';

			return (
				<a
					href={href}
					rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
					target={href.startsWith('http') ? '_blank' : undefined}
				>
					{children}
				</a>
			);
		},
	},
	types: {
		codeBlock: ({ value }) => {
			const block = value as CodeBlockValue | undefined;

			if (!block?.code) {
				return null;
			}

			return (
				<BlogCodeBlock
					code={block.code}
					filename={block.filename}
					language={block.language}
				/>
			);
		},
		image: ({ value }) => {
			const imageValue = value as SanityImageValue | undefined;

			if (!imageValue?.asset?._ref) {
				return null;
			}

			const imageUrl = urlForImage(imageValue).width(1200).auto('format').url();
			const alt = imageValue.alt ?? '';

			return (
				<figure>
					<Image
						src={imageUrl}
						alt={alt}
						width={1200}
						height={675}
						className="h-auto w-full rounded-[2px] border border-border"
						sizes="(max-width: 768px) 100vw, 768px"
					/>
					{imageValue.caption ? (
						<figcaption>{imageValue.caption}</figcaption>
					) : alt ? (
						<figcaption>{alt}</figcaption>
					) : null}
				</figure>
			);
		},
	},
};

export const portableTextComponents: PortableTextComponents =
	makePortableTextComponents();

export type BlogPortableTextProps = {
	value: PortableTextBlock[];
};
