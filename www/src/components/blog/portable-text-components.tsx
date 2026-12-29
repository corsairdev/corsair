import type {
	PortableTextBlockComponent,
	PortableTextComponents,
} from '@portabletext/react';
import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import Image from 'next/image';
import { BlogCodeBlock } from '@/components/blog/blog-code-block';
import type { CodeBlock, ImageBlock, TableBlock } from '@/lib/blog-blocks';
import { blockText, headingId } from '@/lib/blog-outline';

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

function Table({ rows: [header = [], ...rows] }: Pick<TableBlock, 'rows'>) {
	const text = (cell: PortableTextBlock) => (
		<PortableText
			components={{
				marks: baseComponents.marks,
				block: ({ children }) => <>{children}</>,
			}}
			value={cell}
		/>
	);

	return (
		<div className="reading-table-scroll">
			<table
				className="reading-table"
				// Past a phone's width the table scrolls instead of crushing words.
				style={{ minWidth: `${header.length * 7}rem` }}
			>
				<thead>
					<tr>
						{header.map((cell) => (
							<th key={cell._key} scope="col">
								{cell.children.length ? (
									text(cell)
								) : (
									<span className="sr-only">Compared on</span>
								)}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map(([name, ...cells]) => (
						<tr key={name?._key}>
							{name && <th scope="row">{text(name)}</th>}
							{cells.map((cell) => (
								<td key={cell._key}>{text(cell)}</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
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
			const block = value as Partial<CodeBlock> | undefined;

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
		table: ({ value }) => <Table rows={(value as TableBlock).rows} />,
		image: ({ value, index }) => {
			const image = value as Partial<ImageBlock> | undefined;

			if (!image?.src) {
				return null;
			}

			const alt = image.alt ?? '';

			return (
				<figure>
					<Image
						src={image.src}
						alt={alt}
						width={1200}
						height={675}
						className="h-auto w-full rounded-[2px] border border-border"
						sizes="(max-width: 768px) 100vw, 768px"
						// A picture that opens the post is on the first screen.
						priority={index === 0}
					/>
					{image.caption ? (
						<figcaption>{image.caption}</figcaption>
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
