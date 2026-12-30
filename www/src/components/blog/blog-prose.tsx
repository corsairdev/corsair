import { PortableText } from '@portabletext/react';
import type { BlogPortableTextProps } from '@/components/blog/portable-text-components';
import { makePortableTextComponents } from '@/components/blog/portable-text-components';
import { blogOutline } from '@/lib/blog-outline';

export function BlogProse({ value }: BlogPortableTextProps) {
	return (
		<div className="blog-prose">
			<PortableText
				components={makePortableTextComponents(
					new Map(blogOutline(value).map((item) => [item.key, item.id])),
				)}
				value={value}
			/>
		</div>
	);
}
