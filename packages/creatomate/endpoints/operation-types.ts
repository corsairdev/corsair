// Generated from Creatomate's API reference (https://creatomate.com/docs/api/reference/introduction
// and https://creatomate.com/llms/api.md, fetched 2026-12-08; Creatomate publishes
// no OpenAPI spec); creatomate-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CreatomateJsonValue =
	| null
	| boolean
	| number
	| string
	| CreatomateJsonValue[]
	| { [key: string]: CreatomateJsonValue | undefined };

export const CREATOMATE_OPERATION_IDS = [
	'feeds.get',
	'feeds.getSample',
	'feeds.list',
	'renders.create',
	'renders.createForTags',
	'renders.get',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
] as const;

export type CreatomateOperationId = (typeof CREATOMATE_OPERATION_IDS)[number];

export type CreatomateOperationInputs = {
	'feeds.get': {
		/** The feed ID. */
		id: string;
	};
	'feeds.getSample': {
		/** The feed ID. */
		id: string;
	};
	'feeds.list': Record<string, never>;
	'renders.create': {
		/** ID of a template in the project. Leave out to render RenderScript sent at the top level. */
		template_id?: string;
		/** Changes to apply to the template before rendering, keyed by element name (its main property: text or source) or `Element.property`, e.g. {"Title": "New text", "Title.fill_color": "#ff0000"}. Template-level keys such as width and height work too… */
		modifications?: Record<string, CreatomateJsonValue>;
		/** Scale to render at; 1 (default) is the template resolution, 0.5 half the width and height. Output never exceeds 3840 px on either side, and the free plan caps it at 480 px. */
		render_scale?: number;
		/** Scale the output so its width never exceeds this many pixels. When set, render_scale is ignored. */
		max_width?: number;
		/** Scale the output so its height never exceeds this many pixels. When set, render_scale is ignored. */
		max_height?: number;
		/** A URL Creatomate POSTs the render to when it succeeds or fails. Overrides the project default webhook. */
		webhook_url?: string;
		/** A value passed through to the webhook and the render, such as a campaign ID. */
		metadata?: string;
		/** true validates the request without rendering: no credits, nothing queued. */
		dry_run?: boolean;
		/** RenderScript: output format. The default is jpg, so set mp4 for a video. */
		output_format?: 'mp4' | 'jpg' | 'png' | 'gif';
		/** RenderScript: output width in pixels. */
		width?: number | null;
		/** RenderScript: output height in pixels. */
		height?: number | null;
		/** RenderScript: frames per second, at most 60 (a GIF renders at 15 at most). */
		frame_rate?: number | null;
		/** RenderScript: video length in seconds, a percentage, "x fr" or "media"; null works it out from the elements. */
		duration?: (number | string) | null;
		/** RenderScript: canvas background, a color, or an array of {offset, color} stops for a gradient. Default black. */
		fill_color?:
			| string
			| Array<{
					offset?: number | string;
					color?: string;
			  }>;
		/** RenderScript: gradient type for an array fill_color. */
		fill_mode?: 'solid' | 'linear' | 'radial' | null;
		/** RenderScript: gradient start x, in % of the canvas. */
		fill_x0?: number | string;
		/** RenderScript: gradient start y, in % of the canvas. */
		fill_y0?: number | string;
		/** RenderScript: gradient end x, in % of the canvas. */
		fill_x1?: number | string;
		/** RenderScript: gradient end y, in % of the canvas. */
		fill_y1?: number | string;
		/** RenderScript: radial gradient radius, in % of the larger canvas side. */
		fill_radius?: number | string;
		/** RenderScript: loop a GIF output. */
		loop?: boolean;
		/** RenderScript: best builds a color palette for the GIF (better, slower). */
		gif_quality?: 'fast' | 'best' | null;
		/** RenderScript: lossy GIF compression, 0-200. */
		gif_compression?: number | null;
		/** RenderScript: second of the video to export as a JPEG snapshot (snapshot_url). */
		snapshot_time?: number | null;
		/** RenderScript: also write the snapshot frame into the video as its first or last frame. */
		snapshot_location?: 'start' | 'end' | null;
		/** RenderScript: emoji design used throughout the render. */
		emoji_style?: 'facebook' | 'google' | 'twitter' | 'apple';
		/** RenderScript: custom fonts (OTF, TTF, WOFF), one entry per font file. */
		fonts?: Array<{
			/** Name text elements use for this font. */
			family: string;
			/** Weight the file holds (default 400). */
			weight?: number;
			/** Style the file holds. */
			style?: 'normal' | 'italic';
			/** URL of the font file, or the ID of an uploaded file. */
			source: string;
		}>;
		/** RenderScript: the elements that make up the video or image. Each needs a type: text, image, video, audio, shape or composition (https://creatomate.com/docs/api/render-script/json-structure). */
		elements?: Array<{
			type: 'text' | 'image' | 'video' | 'audio' | 'shape' | 'composition';
			/** Element-specific RenderScript properties: text, source, fill_color, x, y... */
			[property: string]: CreatomateJsonValue;
		}>;
	};
	'renders.createForTags': {
		/** Render every template in the project that carries these tags. */
		tags?: Array<string>;
		/** ID of one template to render. */
		template_id?: string;
		/** Changes to apply to the template before rendering, keyed by element name (its main property: text or source) or `Element.property`, e.g. {"Title": "New text", "Title.fill_color": "#ff0000"}. Template-level keys such as width and height work too… */
		modifications?: Record<string, CreatomateJsonValue>;
		/** Scale to render at; 1 (default) is the template resolution, 0.5 half the width and height. Output never exceeds 3840 px on either side, and the free plan caps it at 480 px. */
		render_scale?: number;
		/** Scale the output so its width never exceeds this many pixels. When set, render_scale is ignored. */
		max_width?: number;
		/** Scale the output so its height never exceeds this many pixels. When set, render_scale is ignored. */
		max_height?: number;
		/** A URL Creatomate POSTs the render to when it succeeds or fails. Overrides the project default webhook. */
		webhook_url?: string;
		/** A value passed through to the webhook and the render, such as a campaign ID. */
		metadata?: string;
	};
	'renders.get': {
		/** The render ID. */
		id: string;
	};
	'templates.create': {
		/** Template name. */
		name: string;
		/** The template's RenderScript: its dimensions, elements and animations. */
		source: Record<string, CreatomateJsonValue>;
		/** Text labels for filtering templates and rendering by tag. */
		tags?: Array<string>;
	};
	'templates.delete': {
		/** The template ID. */
		id: string;
	};
	'templates.get': {
		/** The template ID. */
		id: string;
	};
	'templates.list': {
		/** Comma-separated tags, e.g. `Product,Marketing`: returns only templates carrying any of them. */
		tags?: string;
	};
	'templates.update': {
		/** The template ID. */
		id: string;
		/** New template name. */
		name?: string;
		/** New RenderScript that replaces the current source. */
		source?: Record<string, CreatomateJsonValue>;
		/** New tags that replace the current tags. */
		tags?: Array<string>;
	};
};

export type CreatomateOperationOutputs = {
	'feeds.get': Record<string, CreatomateJsonValue>;
	'feeds.getSample': Array<Record<string, CreatomateJsonValue>>;
	'feeds.list': Array<Record<string, CreatomateJsonValue>>;
	'renders.create': {
		/** Unique render ID, used to track the render and get its result. */
		id?: string | null;
		/** planned (queued), waiting (waiting for a third-party integration), transcribing (generating subtitles), rendering, succeeded or failed. */
		status?: string | null;
		/** Why the render failed. */
		error_message?: string | null;
		/** Download URL of the file. It links to the finished file only once status is succeeded; files are hosted for up to 30 days. */
		url?: string | null;
		/** A JPEG still of a video or GIF render, present only when a snapshot time is set. */
		snapshot_url?: string | null;
		/** ID of the template the render used; left out for a RenderScript render. */
		template_id?: string | null;
		/** Name of the template the render used. */
		template_name?: string | null;
		/** Tags of the template the render used. */
		template_tags?: Array<string> | null;
		/** mp4, jpg, png or gif. */
		output_format?: string | null;
		/** Scale applied to the template resolution (1 = 100%). */
		render_scale?: number | null;
		/** Width of the rendered file in pixels. */
		width?: number | null;
		/** Height of the rendered file in pixels. */
		height?: number | null;
		/** Frames per second (videos only). */
		frame_rate?: number | null;
		/** Length in seconds (videos only). */
		duration?: number | null;
		/** Size of the rendered file in bytes. */
		file_size?: number | null;
		/** The modifications applied to the template. */
		modifications?: Record<string, CreatomateJsonValue> | null;
		/** The URL notified when the render finished. */
		webhook_url?: string | null;
		/** The value passed as metadata when the render was created. */
		metadata?: string | null;
		/** Problems in the request that will make the render fail, such as a value outside its range. */
		errors?: Array<string> | null;
		/** Parts of the request that are ignored, such as a modification that matches no element. */
		warnings?: Array<string> | null;
		/** Dry run only: true when the render would load and start. It does not check that asset URLs resolve. */
		valid?: boolean | null;
		/** Dry run only: the effective RenderScript, the template with the modifications applied. */
		source?: Record<string, CreatomateJsonValue> | null;
	};
	'renders.createForTags': Array<{
		/** Unique render ID, used to track the render and get its result. */
		id?: string | null;
		/** planned (queued), waiting (waiting for a third-party integration), transcribing (generating subtitles), rendering, succeeded or failed. */
		status?: string | null;
		/** Why the render failed. */
		error_message?: string | null;
		/** Download URL of the file. It links to the finished file only once status is succeeded; files are hosted for up to 30 days. */
		url?: string | null;
		/** A JPEG still of a video or GIF render, present only when a snapshot time is set. */
		snapshot_url?: string | null;
		/** ID of the template the render used; left out for a RenderScript render. */
		template_id?: string | null;
		/** Name of the template the render used. */
		template_name?: string | null;
		/** Tags of the template the render used. */
		template_tags?: Array<string> | null;
		/** mp4, jpg, png or gif. */
		output_format?: string | null;
		/** Scale applied to the template resolution (1 = 100%). */
		render_scale?: number | null;
		/** Width of the rendered file in pixels. */
		width?: number | null;
		/** Height of the rendered file in pixels. */
		height?: number | null;
		/** Frames per second (videos only). */
		frame_rate?: number | null;
		/** Length in seconds (videos only). */
		duration?: number | null;
		/** Size of the rendered file in bytes. */
		file_size?: number | null;
		/** The modifications applied to the template. */
		modifications?: Record<string, CreatomateJsonValue> | null;
		/** The URL notified when the render finished. */
		webhook_url?: string | null;
		/** The value passed as metadata when the render was created. */
		metadata?: string | null;
		/** Problems in the request that will make the render fail, such as a value outside its range. */
		errors?: Array<string> | null;
		/** Parts of the request that are ignored, such as a modification that matches no element. */
		warnings?: Array<string> | null;
	}>;
	'renders.get': {
		/** Unique render ID, used to track the render and get its result. */
		id?: string | null;
		/** planned (queued), waiting (waiting for a third-party integration), transcribing (generating subtitles), rendering, succeeded or failed. */
		status?: string | null;
		/** Why the render failed. */
		error_message?: string | null;
		/** Download URL of the file. It links to the finished file only once status is succeeded; files are hosted for up to 30 days. */
		url?: string | null;
		/** A JPEG still of a video or GIF render, present only when a snapshot time is set. */
		snapshot_url?: string | null;
		/** ID of the template the render used; left out for a RenderScript render. */
		template_id?: string | null;
		/** Name of the template the render used. */
		template_name?: string | null;
		/** Tags of the template the render used. */
		template_tags?: Array<string> | null;
		/** mp4, jpg, png or gif. */
		output_format?: string | null;
		/** Scale applied to the template resolution (1 = 100%). */
		render_scale?: number | null;
		/** Width of the rendered file in pixels. */
		width?: number | null;
		/** Height of the rendered file in pixels. */
		height?: number | null;
		/** Frames per second (videos only). */
		frame_rate?: number | null;
		/** Length in seconds (videos only). */
		duration?: number | null;
		/** Size of the rendered file in bytes. */
		file_size?: number | null;
		/** The modifications applied to the template. */
		modifications?: Record<string, CreatomateJsonValue> | null;
		/** The URL notified when the render finished. */
		webhook_url?: string | null;
		/** The value passed as metadata when the render was created. */
		metadata?: string | null;
		/** Problems in the request that will make the render fail, such as a value outside its range. */
		errors?: Array<string> | null;
		/** Parts of the request that are ignored, such as a modification that matches no element. */
		warnings?: Array<string> | null;
	};
	'templates.create': {
		/** Template ID. */
		id?: string | null;
		/** Template name. */
		name?: string | null;
		/** Text labels on the template. */
		tags?: Array<string> | null;
		/** When the template was created (ISO 8601). */
		created_at?: string | null;
		/** When the template was last updated (ISO 8601). */
		updated_at?: string | null;
		/** The template's RenderScript. Key order inside objects may differ from how it was saved. */
		source?: Record<string, CreatomateJsonValue> | null;
		/** Parts of the saved RenderScript the engine would ignore, such as a misspelled property name. */
		warnings?: Array<string> | null;
	};
	'templates.delete': {
		/** Creatomate accepted the call; it answered with no body. */
		success: true;
	};
	'templates.get': {
		/** Template ID. */
		id?: string | null;
		/** Template name. */
		name?: string | null;
		/** Text labels on the template. */
		tags?: Array<string> | null;
		/** When the template was created (ISO 8601). */
		created_at?: string | null;
		/** When the template was last updated (ISO 8601). */
		updated_at?: string | null;
		/** The template's RenderScript. Key order inside objects may differ from how it was saved. */
		source?: Record<string, CreatomateJsonValue> | null;
		/** Parts of the saved RenderScript the engine would ignore, such as a misspelled property name. */
		warnings?: Array<string> | null;
	};
	'templates.list': Array<{
		/** Template ID. */
		id?: string | null;
		/** Template name. */
		name?: string | null;
		/** Text labels on the template. */
		tags?: Array<string> | null;
		/** When the template was created (ISO 8601). */
		created_at?: string | null;
		/** When the template was last updated (ISO 8601). */
		updated_at?: string | null;
	}>;
	'templates.update': {
		/** Template ID. */
		id?: string | null;
		/** Template name. */
		name?: string | null;
		/** Text labels on the template. */
		tags?: Array<string> | null;
		/** When the template was created (ISO 8601). */
		created_at?: string | null;
		/** When the template was last updated (ISO 8601). */
		updated_at?: string | null;
		/** The template's RenderScript. Key order inside objects may differ from how it was saved. */
		source?: Record<string, CreatomateJsonValue> | null;
		/** Parts of the saved RenderScript the engine would ignore, such as a misspelled property name. */
		warnings?: Array<string> | null;
	};
};
