export function CompareHtmlContent({ html }: { html: string }) {
	return (
		<div
			className="[&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/20 [&_a]:underline-offset-2 hover:[&_a]:decoration-primary [&_p+p]:mt-4"
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
