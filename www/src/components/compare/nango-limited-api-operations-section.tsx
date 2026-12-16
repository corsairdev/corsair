'use client';

import { CompareHtmlContent } from '@/components/compare/compare-html-content';

export function NangoLimitedApiOperationsSection({
	bodyHtml,
}: {
	bodyHtml: string;
}) {
	return <CompareHtmlContent html={bodyHtml} />;
}
