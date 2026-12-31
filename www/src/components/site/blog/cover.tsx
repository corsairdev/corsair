import Image from 'next/image';
import { StoryArt } from '../drawing/prints/illustration';
import './cover.css';

/** A post's own picture, or a drawing when it has none. */
export function Cover({
	post: { slug, images },
	first = false,
}: {
	post: { slug: string; images: string[] };
	// It is on the first screen of the page.
	first?: boolean;
}) {
	const [cover] = images;
	if (!cover) return <StoryArt slug={slug} />;
	return (
		<Image
			className="jn-cover"
			src={cover}
			// The title is next to it.
			alt=""
			width={1200}
			height={675}
			sizes={
				first
					? '(max-width: 900px) 90vw, 760px'
					: '(max-width: 620px) 80vw, 430px'
			}
			priority={first}
		/>
	);
}
