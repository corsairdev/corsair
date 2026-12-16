// Generated from Circleback's OpenAPI spec (https://circleback.ai/docs/api/openapi.json,
// fetched 2026-12-11); circleback-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CirclebackJsonValue =
	| null
	| boolean
	| number
	| string
	| CirclebackJsonValue[]
	| { [key: string]: CirclebackJsonValue | undefined };

export const CIRCLEBACK_OPERATION_IDS = [
	'account.getCurrent',
	'actionItems.create',
	'actionItems.delete',
	'actionItems.list',
	'actionItems.update',
	'calendar.listEvents',
	'calendar.updateMeeting',
	'companies.get',
	'companies.list',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.share',
	'folders.update',
	'meetings.delete',
	'meetings.get',
	'meetings.getTranscript',
	'meetings.import',
	'meetings.list',
	'meetings.search',
	'meetings.share',
	'meetings.update',
	'people.get',
	'people.list',
	'tags.create',
	'tags.delete',
	'tags.list',
	'tags.update',
] as const;

export type CirclebackOperationId = (typeof CIRCLEBACK_OPERATION_IDS)[number];

export type CirclebackOperationInputs = {
	'account.getCurrent': Record<string, never>;
	'actionItems.create': {
		/** The title of the action item. */
		title: string;
		/** The detailed description of the action item. */
		description?: string;
	};
	'actionItems.delete': {
		/** The unique identifier of the action item. */
		actionItemId: number;
	};
	'actionItems.list': {
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** The assignee type to filter by. Defaults to Me, or to MyWorkspace when `assigneeTeamId` is set. Ignored when `assigneeProfileId` is set. */
		assigneeType?:
			| 'Me'
			| 'NotMe'
			| 'MyWorkspace'
			| 'OutsideMyWorkspace'
			| 'Unassigned'
			| 'Anyone';
		/** Profile ID of the assignee to filter by. Takes precedence over `assigneeType`. */
		assigneeProfileId?: number;
		/** Team ID to narrow MyWorkspace to one team. Implies MyWorkspace when `assigneeType` is not set, and is ignored for other types. */
		assigneeTeamId?: number;
		/** Completion status to filter by. Defaults to incomplete action items. */
		status?: string;
		/** Attendee email domains to filter by. Returns action items from meetings with an attendee from any of the domains. */
		attendeeDomains?: Array<string>;
		/** Tag IDs to filter by. */
		tagIds?: Array<number>;
		/** Profile IDs of meeting attendees to filter by. */
		attendeeProfileIds?: Array<number>;
	};
	'actionItems.update': {
		/** The unique identifier of the action item. */
		actionItemId: number;
		/** The title of the action item. */
		title?: string;
		/** The detailed description of the action item. */
		description?: string;
		/** The ID of the profile to assign the action item to, or null to remove the assignee. */
		assigneeProfileId?: number | null;
		/** The completion status of the action item. */
		status?: 'PENDING' | 'DONE';
	};
	'calendar.listEvents': {
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** Set to true to include calendar meetings that have no meeting link and only one attendee. */
		includeOfflineSingleAttendee?: boolean;
		/** How many hours in the past to include calendar meetings from, based on their start time. */
		startTimeLookbackHours?: number;
		/** How many hours in the future to include calendar meetings from, based on their start time. */
		startTimeLookaheadHours?: number;
		/** The direction calendar meetings are sorted in by start time. Defaults to ascending. */
		sortDirection?: 'ascending' | 'descending';
	};
	'calendar.updateMeeting': {
		/** The ID of the calendar meeting. */
		calendarMeetingId: string;
		/** Your private notes for the meeting in Markdown. Replaces your current private notes, so include any existing content you want to keep. */
		privateNotes?: string;
		/** The IDs of the tags to set on the meeting. Replaces the meeting's current tags, so include the IDs of any tags you want to keep. Pass an empty array to remove all tags. */
		tagIds?: Array<number>;
	};
	'companies.get': {
		/** The domain of the company to fetch. */
		domain: string;
	};
	'companies.list': {
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** Filter companies to those with meetings that have these tag IDs. */
		tagIds?: Array<number>;
	};
	'folders.create': {
		name: string;
		/** The icon color. */
		color?:
			| 'bg-tag-neutral'
			| 'bg-tag-red'
			| 'bg-tag-rose'
			| 'bg-tag-orange'
			| 'bg-tag-amber'
			| 'bg-tag-emerald'
			| 'bg-tag-sky'
			| 'bg-tag-blue'
			| 'bg-tag-indigo'
			| 'bg-tag-purple'
			| null;
		/** Hidden folders are listed only to members and admins. */
		visibility?: 'Workspace' | 'Hidden' | 'Closed' | 'Private';
		/** The ID of the workspace to create the folder in. */
		workspaceId: number;
		icon?:
			| (
					| 'folder'
					| 'briefcase'
					| 'users'
					| 'announcement'
					| 'chart'
					| 'trending-up'
					| 'dollar'
					| 'building'
					| 'message'
					| 'help-circle'
					| 'code'
					| 'virus'
					| 'box'
					| 'settings'
					| 'cpu'
					| 'sparkles'
					| 'bolt'
					| 'paintbucket'
					| 'layers'
					| 'book'
					| 'badge'
					| 'shield-tick'
					| 'globe'
					| 'flag'
					| 'star'
					| 'heart'
					| 'target'
					| 'gift'
					| 'calendar'
					| 'send'
					| 'music'
					| 'sun'
					| '12hr-clock'
					| '16-plus'
					| '18-plus'
					| '24hr-clock'
					| '2m-distance'
					| '3d-rectangle'
					| '3d-rotate'
					| '4g'
					| '4k'
					| '5g'
					| '90-degrees'
					| 'a-z-sort'
					| 'accessibility'
					| 'acorn'
					| 'activity'
					| 'add-video'
					| 'aerial'
					| 'aerosol'
					| 'ai'
					| 'ai-bot'
					| 'ai-document'
					| 'ai-image'
					| 'ai-image-2'
					| 'ai-text'
					| 'air-traffic-control'
					| 'airplay-to-tv'
					| 'airpods'
					| 'airpods-case'
					| 'alarm'
					| 'alarm-warning'
					| 'alert'
					| 'alien'
					| 'alien-2'
					| 'align-arrow-down'
					| 'align-arrow-left'
					| 'align-arrow-right'
					| 'align-arrow-up'
					| 'align-bottom'
					| 'align-centre-horizontal'
					| 'align-centre-vertical'
					| 'align-horizontal-center'
					| 'align-left'
					| 'align-right'
					| 'align-top'
					| 'align-vertical-center'
					| 'alt-key'
					| 'anchor'
					| 'angle'
					| 'animation-enter'
					| 'animation-exit'
					| 'annotation'
					| 'annotation-dots'
					| 'annotation-warning'
					| 'app-store'
					| 'apple'
					| 'apple-2'
					| 'apple-pay'
					| 'apple-watch'
					| 'apple-watch-ultra'
					| 'apps'
					| 'aquarius'
					| 'ar-cube-dashed-border'
					| 'archery-arrow'
					| 'archive'
					| 'archive-arrow-down'
					| 'archive-arrow-up'
					| 'archive-check'
					| 'archive-minus'
					| 'archive-plus'
					| 'archive-stack'
					| 'aries'
					| 'armchair'
					| 'arrow-bottom-left-corner'
					| 'arrow-bottom-left-square'
					| 'arrow-bottom-right-corner'
					| 'arrow-bottom-right-square'
					| 'arrow-down'
					| 'arrow-down-circle'
					| 'arrow-down-in-circle'
					| 'arrow-down-left'
					| 'arrow-down-left-circle'
					| 'arrow-down-percentage'
					| 'arrow-down-right'
					| 'arrow-down-right-circle'
					| 'arrow-left'
					| 'arrow-left-circle'
					| 'arrow-right'
					| 'arrow-right-circle'
					| 'arrow-top-left-corner'
					| 'arrow-top-left-square'
					| 'arrow-top-right-corner'
					| 'arrow-top-right-square'
					| 'arrow-up'
					| 'arrow-up-circle'
					| 'arrow-up-in-circle'
					| 'arrow-up-left'
					| 'arrow-up-left-circle'
					| 'arrow-up-percentage'
					| 'arrow-up-right'
					| 'arrow-up-right-circle'
					| 'arrows'
					| 'aspect-ratio'
					| 'asterisk'
					| 'astronomy'
					| 'at-sign'
					| 'avatar-check-square'
					| 'avatar-hexagonal'
					| 'avatar-square'
					| 'award'
					| 'axe'
					| 'axes'
					| 'back'
					| 'backpack'
					| 'bacteria'
					| 'badge-2'
					| 'baguette'
					| 'baht'
					| 'balance-sheet'
					| 'ball'
					| 'ball-rolling'
					| 'ball-rolling-fast'
					| 'balloon'
					| 'balloons'
					| 'ballot'
					| 'ballot-box'
					| 'banana'
					| 'band-aid'
					| 'bandages'
					| 'bank'
					| 'bank-note'
					| 'barcode'
					| 'barcode-2'
					| 'baseball'
					| 'baseball-helmet'
					| 'bath'
					| 'battery'
					| 'battery-charging'
					| 'battery-error'
					| 'battery-full'
					| 'battery-low'
					| 'battery-medium'
					| 'bbq'
					| 'beach'
					| 'beach-2'
					| 'bed'
					| 'beer'
					| 'bell'
					| 'bell-check'
					| 'bell-cross'
					| 'bell-off'
					| 'bell-ringing'
					| 'bell-snooze'
					| 'bezier'
					| 'bezier-control-points'
					| 'bezier-curve'
					| 'bezier-curve-2'
					| 'bezier-plus'
					| 'bicycle'
					| 'binary'
					| 'binoculars'
					| 'bird'
					| 'bird-2'
					| 'bird-house'
					| 'bitcoin'
					| 'blinds-closed'
					| 'blinds-open'
					| 'block-inside'
					| 'block-outside'
					| 'blockquote'
					| 'bluetooth'
					| 'boat'
					| 'bold'
					| 'bolt-auto'
					| 'bone'
					| 'bonfire'
					| 'book-2'
					| 'book-open'
					| 'bookmark'
					| 'bookmark-2'
					| 'books'
					| 'border-bottom'
					| 'border-centre'
					| 'border-left'
					| 'border-radius-bottom-left'
					| 'border-radius-bottom-right'
					| 'border-radius-top-left'
					| 'border-radius-top-right'
					| 'border-right'
					| 'border-top'
					| 'borders'
					| 'bottle'
					| 'bottom-left-dotted-squares'
					| 'bottom-right-dotted-squares'
					| 'bounce-left'
					| 'bounce-right'
					| 'bowl'
					| 'bowling'
					| 'box-check'
					| 'box-cross'
					| 'box-sparkle'
					| 'box-sparkle-2'
					| 'boxes'
					| 'braces'
					| 'braces-with-dots'
					| 'brain'
					| 'bread'
					| 'brick-wall'
					| 'bridge'
					| 'briefcase-2'
					| 'briefcase-checkmark'
					| 'briefcase-cross'
					| 'brightness-high'
					| 'brightness-low'
					| 'brightness-medium'
					| 'bring-forward'
					| 'broadcast'
					| 'broom-sparkles'
					| 'browser'
					| 'browser-cursor'
					| 'browser-error'
					| 'browser-history'
					| 'browser-sparkle'
					| 'browser-tabs'
					| 'bug'
					| 'bug-2'
					| 'building-01'
					| 'building-2'
					| 'building-monument'
					| 'building-store'
					| 'buildings'
					| 'buildings-3'
					| 'bulb-check'
					| 'bulb-cross'
					| 'bunting'
					| 'bunting-2'
					| 'burger'
					| 'bus'
					| 'butterfly'
					| 'cabinet'
					| 'cabinet-2'
					| 'cabinet-3'
					| 'cable-car'
					| 'cactus'
					| 'cake'
					| 'cake-slice'
					| 'calculator'
					| 'calculator-2'
					| 'calendar-check'
					| 'calendar-cross'
					| 'calendar-minus'
					| 'calendar-plus'
					| 'calendar-timer'
					| 'camera'
					| 'camera-error'
					| 'camera-error-2'
					| 'camera-grid'
					| 'camera-minus'
					| 'camera-off'
					| 'camera-plus'
					| 'camera-tripod'
					| 'camera-x'
					| 'cancer'
					| 'candle'
					| 'candlestick-chart'
					| 'capricorn'
					| 'captions'
					| 'car'
					| 'car-2'
					| 'car-battery'
					| 'car-dashboard'
					| 'car-door'
					| 'car-engine'
					| 'car-gear-stick'
					| 'carat-down'
					| 'carat-left'
					| 'carat-right'
					| 'carat-up'
					| 'card-holder'
					| 'cards'
					| 'cards-2'
					| 'cart'
					| 'cassette'
					| 'cat'
					| 'cat-paw'
					| 'cctv'
					| 'celsius'
					| 'cent'
					| 'center'
					| 'chart-2'
					| 'chart-3'
					| 'chart-decrease'
					| 'chart-increase'
					| 'chart-left-arrow-up'
					| 'chart-middle-arrow-up'
					| 'chart-right-arrow-up'
					| 'check'
					| 'check-2'
					| 'check-circle'
					| 'check-circle-2'
					| 'checklist'
					| 'checklist-2'
					| 'checkmark'
					| 'checkmark-cards'
					| 'cheese'
					| 'chefs-hat'
					| 'chemical-bottle'
					| 'chemical-tube'
					| 'chemical-tube-2'
					| 'cherry'
					| 'chevron-down'
					| 'chevron-down-large'
					| 'chevron-down-square'
					| 'chevron-left'
					| 'chevron-left-large'
					| 'chevron-left-square'
					| 'chevron-right'
					| 'chevron-right-large'
					| 'chevron-right-square'
					| 'chevron-triangle-down-small'
					| 'chevron-triangle-left-small'
					| 'chevron-triangle-right-small'
					| 'chevron-triangle-up-small'
					| 'chevron-up'
					| 'chevron-up-large'
					| 'chevron-up-square'
					| 'chicken'
					| 'chilli'
					| 'christmas-tree'
					| 'circle'
					| 'circle-dotted'
					| 'circle-intersect'
					| 'circle-left-half-full'
					| 'circle-minus'
					| 'circle-plus'
					| 'circle-two-points'
					| 'citrus'
					| 'clean'
					| 'clean-power'
					| 'click-pulse'
					| 'clickable-area'
					| 'clipboard'
					| 'clock'
					| 'clock-dotted-line'
					| 'clockwise-refresh-strikethrough'
					| 'close'
					| 'close-circle'
					| 'closed-captions'
					| 'closed-captions-off'
					| 'closet'
					| 'cloud'
					| 'cloud-off'
					| 'clubs'
					| 'coat-hanger'
					| 'cocktail'
					| 'code-2'
					| 'code-3'
					| 'coffee'
					| 'coffee-machine'
					| 'coffin'
					| 'cog'
					| 'coins'
					| 'coins-minus'
					| 'coins-plus'
					| 'color-swatch'
					| 'columns'
					| 'columns-2'
					| 'columns-horizontal'
					| 'columns-vertical'
					| 'command'
					| 'comment-check'
					| 'comment-love'
					| 'compass'
					| 'components'
					| 'cone'
					| 'cone-2'
					| 'cone-3'
					| 'construction'
					| 'contacts'
					| 'contract'
					| 'contrast'
					| 'cookie'
					| 'copy'
					| 'corner-flag'
					| 'cracked-egg'
					| 'credit-card'
					| 'credit-card-check'
					| 'credit-card-lock'
					| 'credit-card-plus'
					| 'crop'
					| 'crosshair'
					| 'crosshair-2'
					| 'crowd'
					| 'crown'
					| 'crown-2'
					| 'crown-glow'
					| 'crucifix'
					| 'css'
					| 'cube-shape'
					| 'cup-straw'
					| 'cursor'
					| 'cursor-blocked'
					| 'cursor-click'
					| 'cursor-dotted-line'
					| 'cursor-list'
					| 'cursor-spinner'
					| 'cursor-text'
					| 'cylinder'
					| 'dashboard'
					| 'data-transfer'
					| 'data-transfer-check'
					| 'data-transfer-error'
					| 'database'
					| 'database-check'
					| 'database-cross'
					| 'database-error'
					| 'database-minus'
					| 'database-plus'
					| 'deathstar'
					| 'deer'
					| 'delete'
					| 'devices'
					| 'devices-2'
					| 'dial-pad'
					| 'diamond'
					| 'diamonds'
					| 'dice-1'
					| 'dice-2'
					| 'dice-3'
					| 'dice-4'
					| 'dice-5'
					| 'dice-6'
					| 'dice-cube'
					| 'dimensions'
					| 'directions'
					| 'director-chair'
					| 'disability'
					| 'disability-2'
					| 'discord'
					| 'dna'
					| 'dna-2'
					| 'do-not-disturb'
					| 'doc'
					| 'document-shield'
					| 'document-sparkle'
					| 'dog'
					| 'dog-2'
					| 'dogecoin'
					| 'dogecoin-2'
					| 'dollar-2'
					| 'door'
					| 'door-enter'
					| 'door-exit'
					| 'door-lock'
					| 'door-open'
					| 'dot-grid-vertical-1x3'
					| 'dot-grid-vertical-2x3'
					| 'dot-grid-vertical-3x3'
					| 'dots'
					| 'dots-horizontal'
					| 'dots-horizontal-circle'
					| 'dots-vertical'
					| 'dots-vertical-circle'
					| 'dotted-circle-left'
					| 'dotted-circle-right'
					| 'double-bed'
					| 'double-chat-bubble'
					| 'double-chevron-down'
					| 'double-chevron-left'
					| 'double-chevron-right'
					| 'double-chevron-up'
					| 'double-chevron-up-down'
					| 'download'
					| 'download-cloud'
					| 'downstairs'
					| 'dress'
					| 'dribbble'
					| 'drill'
					| 'drink'
					| 'drone'
					| 'dropbox'
					| 'dropdown'
					| 'droplet'
					| 'droplet-off'
					| 'droplets'
					| 'drums'
					| 'drums-2'
					| 'dumbell'
					| 'ear'
					| 'ear-off'
					| 'ease-in-control'
					| 'ease-out-control'
					| 'east'
					| 'edit'
					| 'edit-shape'
					| 'education'
					| 'egg-timer'
					| 'electric-bike'
					| 'electric-scooter'
					| 'elevator'
					| 'email-error'
					| 'email-minus'
					| 'email-plus'
					| 'emoji-angry'
					| 'emoji-error'
					| 'emoji-happy'
					| 'emoji-minus'
					| 'emoji-neutral'
					| 'emoji-plus'
					| 'emoji-sad'
					| 'emoji-x-eyes'
					| 'enter-key'
					| 'eraser'
					| 'esc-key'
					| 'escalator-down'
					| 'escalator-up'
					| 'ethereum'
					| 'euro'
					| 'export'
					| 'eye'
					| 'eye-closed'
					| 'eye-dashed-border'
					| 'eye-dropper'
					| 'eye-lock'
					| 'eye-minus'
					| 'eye-off'
					| 'eye-plus'
					| 'face'
					| 'face-angel'
					| 'face-big-smile'
					| 'face-big-smile-2'
					| 'face-check'
					| 'face-cry'
					| 'face-id'
					| 'face-id-error'
					| 'face-laughing'
					| 'face-love'
					| 'face-sad'
					| 'face-sad-2'
					| 'face-shock'
					| 'face-smile'
					| 'face-straight'
					| 'face-sweat'
					| 'face-upside-down'
					| 'face-whistle'
					| 'face-yawn'
					| 'facebook'
					| 'fahrenheit'
					| 'fan'
					| 'fan-2'
					| 'fast-forward'
					| 'fast-train'
					| 'faucet'
					| 'feather'
					| 'female'
					| 'female-2'
					| 'figma'
					| 'file'
					| 'file-2'
					| 'file-checkmark'
					| 'file-code'
					| 'file-download-2'
					| 'file-error'
					| 'file-important'
					| 'file-minus'
					| 'file-minus-2'
					| 'file-plus'
					| 'file-plus-2'
					| 'file-scan'
					| 'file-search'
					| 'file-share'
					| 'file-text'
					| 'file-text-2'
					| 'file-user'
					| 'files'
					| 'film'
					| 'filter'
					| 'filter-2'
					| 'filters'
					| 'filters-2'
					| 'finder'
					| 'finger-cross'
					| 'finger-heart'
					| 'finger-point'
					| 'finger-swipe'
					| 'finger-tap'
					| 'finger-tap-2'
					| 'fingernail'
					| 'fingerprint'
					| 'fingerprint-2'
					| 'fire'
					| 'fish'
					| 'fishes'
					| 'flag-priority'
					| 'flag-priority-2'
					| 'flag-priority-3'
					| 'flashlight'
					| 'flip-horizontal'
					| 'flip-horizontally'
					| 'flip-vertical'
					| 'flip-vertically'
					| 'float-center'
					| 'float-left'
					| 'float-right'
					| 'floorplan'
					| 'floppy-disc'
					| 'flower'
					| 'flower-2'
					| 'flowers'
					| 'folder-check'
					| 'folder-cross'
					| 'folder-down'
					| 'folder-important'
					| 'folder-minus'
					| 'folder-open'
					| 'folder-open-2'
					| 'folder-open-check'
					| 'folder-open-sparkle'
					| 'folder-person'
					| 'folder-plus'
					| 'folder-search'
					| 'folder-share'
					| 'folder-star'
					| 'folder-up'
					| 'folder-zip'
					| 'font-family'
					| 'font-size'
					| 'food-can'
					| 'forbid'
					| 'forbid-2'
					| 'fork'
					| 'fork-2'
					| 'forward'
					| 'fountain-pen'
					| 'frame'
					| 'frame-2'
					| 'framer'
					| 'frying-pan'
					| 'fullscreen'
					| 'fx-off'
					| 'gallery-horizontal'
					| 'gallery-vertical'
					| 'gallery-view'
					| 'game-pad'
					| 'gaming'
					| 'garage'
					| 'garden-hose'
					| 'gauge'
					| 'gavel'
					| 'gbp'
					| 'gemini'
					| 'generate-ai'
					| 'ghost'
					| 'gif'
					| 'git-branch'
					| 'git-commit'
					| 'git-diff'
					| 'git-fork'
					| 'git-merge'
					| 'git-pull-request'
					| 'github'
					| 'giving'
					| 'giving-money'
					| 'glass-spill'
					| 'globe-leaf'
					| 'gmail'
					| 'golden-gate-bridge'
					| 'golf'
					| 'golf-ball'
					| 'google'
					| 'google-drive'
					| 'gpt'
					| 'gradient'
					| 'grapes'
					| 'gravestone'
					| 'grid'
					| 'grid-2'
					| 'grid-3'
					| 'grid-masonry'
					| 'grid-masonry-2'
					| 'guitar'
					| 'gun'
					| 'h1'
					| 'h2'
					| 'h3'
					| 'hair-clippers'
					| 'hair-pin'
					| 'hairdryer'
					| 'half-circle-bottom'
					| 'half-circle-top'
					| 'hammer'
					| 'hand'
					| 'hand-home'
					| 'hand-important'
					| 'hand-lock'
					| 'hand-minus'
					| 'hand-plus'
					| 'hand-slash'
					| 'handshake'
					| 'hard-drive'
					| 'hard-drive-2'
					| 'hard-drive-storage'
					| 'hashtag'
					| 'hat'
					| 'hd'
					| 'head-to-head'
					| 'heading'
					| 'headphones'
					| 'headphones-2'
					| 'headphones-3'
					| 'headset'
					| 'health'
					| 'heart-lock'
					| 'heart-minus'
					| 'heart-plus'
					| 'heart-rate'
					| 'heart-sparkle'
					| 'heart-strikethrough'
					| 'hearts'
					| 'height'
					| 'helicopter'
					| 'help'
					| 'hexagon'
					| 'hide-keyboard'
					| 'highlighter'
					| 'highlighter-2'
					| 'home'
					| 'home-2'
					| 'home-wifi'
					| 'hook'
					| 'hourglass'
					| 'hubspot'
					| 'humidity-high'
					| 'humidity-low'
					| 'humidity-sensor'
					| 'ice'
					| 'ice-cream'
					| 'ice-cream-2'
					| 'id-card'
					| 'id-card-2'
					| 'image-avatar-sparkle'
					| 'image-loading-sparkle'
					| 'image-rotate-left'
					| 'image-rotate-right'
					| 'inbox'
					| 'incognito'
					| 'indent-left'
					| 'indent-right'
					| 'infinity'
					| 'information'
					| 'ingredients'
					| 'input-check'
					| 'input-cross'
					| 'input-cursor'
					| 'input-field'
					| 'insert-column'
					| 'insert-row'
					| 'instagram'
					| 'iphone'
					| 'iphone-2'
					| 'iphone-3'
					| 'iphone-dual-camera'
					| 'iphone-pro-camera'
					| 'iron'
					| 'italic'
					| 'jetski'
					| 'journal'
					| 'jpg'
					| 'kanban'
					| 'kanban-plus'
					| 'kerning'
					| 'kettle'
					| 'kettle-2'
					| 'key'
					| 'key-square'
					| 'keyboard'
					| 'keyboard-2'
					| 'keyhole'
					| 'keys'
					| 'kiosk'
					| 'knife'
					| 'knife-2'
					| 'ladder'
					| 'ladder-2'
					| 'lamp'
					| 'lamp-ceiling'
					| 'landscape'
					| 'landscape-expand'
					| 'language'
					| 'language-2'
					| 'languages'
					| 'laptop'
					| 'laptop-2'
					| 'laptop-and-phone'
					| 'laptop-check'
					| 'laptop-error'
					| 'lasso'
					| 'lawnmower'
					| 'layer-1'
					| 'layer-2'
					| 'layer-3'
					| 'layer-minus'
					| 'layer-plus'
					| 'layers-down-arrow'
					| 'layers-up-arrow'
					| 'layout-bottom'
					| 'layout-left'
					| 'layout-right'
					| 'layout-top'
					| 'leaderboard'
					| 'leaf'
					| 'leaf-2'
					| 'leaf-3'
					| 'lego'
					| 'leo'
					| 'letter-a-circle'
					| 'letter-b-circle'
					| 'letter-c-circle'
					| 'letter-spacing'
					| 'libra'
					| 'life-jacket'
					| 'light-bulb'
					| 'light-ceiling'
					| 'light-off'
					| 'light-switch'
					| 'lightning'
					| 'line-height'
					| 'line-height-2'
					| 'link'
					| 'link-break'
					| 'linked'
					| 'linkedin'
					| 'livestream'
					| 'loading'
					| 'location'
					| 'lock'
					| 'lock-border'
					| 'lock-unlocked'
					| 'log-in'
					| 'log-out'
					| 'love'
					| 'luggage-carousel'
					| 'lungs'
					| 'magic-hat'
					| 'magic-mouse'
					| 'magic-wand'
					| 'magnet'
					| 'magnet-bolt'
					| 'mail'
					| 'mail-open'
					| 'mail-open-attachment'
					| 'mail-open-cross'
					| 'mail-open-sparkles'
					| 'mail-open-tick'
					| 'mailbox'
					| 'male'
					| 'male-2'
					| 'map'
					| 'map-2'
					| 'map-plus'
					| 'mask'
					| 'mask-2'
					| 'maximize'
					| 'maximize-2'
					| 'medical'
					| 'menu'
					| 'menu-2'
					| 'merge'
					| 'mic-error'
					| 'mic-minus'
					| 'mic-plus'
					| 'microchip'
					| 'microphone'
					| 'microphone-2'
					| 'microphone-mute'
					| 'microscope'
					| 'microwave'
					| 'milk'
					| 'mini-fridge'
					| 'minimize'
					| 'minimize-2'
					| 'minus'
					| 'minus-circle'
					| 'mirror'
					| 'mirror-2'
					| 'mirror-horizontal'
					| 'money'
					| 'money-bag'
					| 'monitor'
					| 'monitor-2'
					| 'moon'
					| 'moon-2'
					| 'motion-sensor'
					| 'mountain'
					| 'mouse'
					| 'move'
					| 'mug'
					| 'mug-2'
					| 'mug-3'
					| 'multiple-folders'
					| 'music-note'
					| 'music-note-sparkle'
					| 'navigation'
					| 'needle'
					| 'network'
					| 'new'
					| 'new-hire'
					| 'new-window'
					| 'new-with-lines'
					| 'newspaper'
					| 'nintendo-switch'
					| 'no-avatar'
					| 'no-avatar-square'
					| 'no-bluetooth'
					| 'no-bugs'
					| 'no-location'
					| 'no-parking'
					| 'no-pin'
					| 'no-smoking'
					| 'no-weed'
					| 'nordvpn'
					| 'north'
					| 'nose'
					| 'nose-bleed'
					| 'notebook'
					| 'nuclear'
					| 'numbered-list'
					| 'nut'
					| 'octagon'
					| 'one-finger'
					| 'onion'
					| 'open-pane'
					| 'option'
					| 'orbit'
					| 'ordered-list'
					| 'package'
					| 'padding'
					| 'page-flip'
					| 'paintbrush'
					| 'paintbrush-2'
					| 'paintbrush-3'
					| 'paintbucket-2'
					| 'paintbucket-3'
					| 'panoramic'
					| 'paperclip'
					| 'parenthesis'
					| 'parking'
					| 'party'
					| 'passport'
					| 'password'
					| 'pause'
					| 'pawn'
					| 'pdf'
					| 'peace'
					| 'pen'
					| 'pen-sparkles'
					| 'pen-tool'
					| 'pen-tool-2'
					| 'pencil'
					| 'pencil-2'
					| 'pencil-book'
					| 'pencil-in-circle'
					| 'pencil-wifi'
					| 'people'
					| 'pepper'
					| 'percentage'
					| 'periodic-table'
					| 'person'
					| 'person-check'
					| 'person-cross'
					| 'person-heart'
					| 'person-laptop'
					| 'person-laptop-bubble'
					| 'person-sauna'
					| 'person-speech-bubble'
					| 'person-walking'
					| 'person-walking-stick'
					| 'person-with-luggage'
					| 'petrol'
					| 'pharmacy'
					| 'phone'
					| 'phone-call'
					| 'phone-call-cross'
					| 'phone-call-forward'
					| 'phone-call-hang-up'
					| 'phone-call-incoming'
					| 'phone-call-outgoing'
					| 'phone-check'
					| 'phone-signal'
					| 'photo'
					| 'photo-error'
					| 'photo-film'
					| 'photo-frame'
					| 'photo-hide'
					| 'photo-lens'
					| 'photo-minus'
					| 'photo-plus'
					| 'photoshop'
					| 'piano-keys'
					| 'picture-in-picture'
					| 'pie-chart'
					| 'pie-chart-3'
					| 'piggybank'
					| 'pill'
					| 'pill-2'
					| 'pills'
					| 'pin'
					| 'pin-circle'
					| 'pin-on-map'
					| 'pin-tack'
					| 'pin-tack-2'
					| 'pin-tack-3'
					| 'pipe'
					| 'pisces'
					| 'pizza'
					| 'pizza-2'
					| 'plane'
					| 'plane-2'
					| 'plane-landing'
					| 'plane-take-off'
					| 'planet'
					| 'play'
					| 'plug'
					| 'plug-in'
					| 'plug-off'
					| 'plug-on'
					| 'plus'
					| 'plus-circle'
					| 'plus-minus'
					| 'png'
					| 'pokeball'
					| 'polaroids'
					| 'poll'
					| 'polywork'
					| 'poo'
					| 'popcorn'
					| 'portrait'
					| 'portrait-expand'
					| 'pot'
					| 'pot-2'
					| 'power'
					| 'power-plant'
					| 'pram'
					| 'presentation'
					| 'press'
					| 'print'
					| 'private-wifi'
					| 'projector'
					| 'projector-2'
					| 'puzzle'
					| 'pyramid'
					| 'pyramid-2'
					| 'qr-code'
					| 'qr-code-2'
					| 'qr-scan'
					| 'question-mark'
					| 'question-mark-circle'
					| 'quote'
					| 'radiation'
					| 'radio'
					| 'rail-symbol'
					| 'rain'
					| 'razor'
					| 'receipt'
					| 'receipt-percentage'
					| 'receive-money'
					| 'rectangle-face'
					| 'rectangle-speaker'
					| 'reddit'
					| 'redo'
					| 'refresh'
					| 'refresh-2'
					| 'refresh-3'
					| 'repeat'
					| 'reply'
					| 'reports-chart'
					| 'resize'
					| 'rewind'
					| 'robot'
					| 'robot-border'
					| 'robotic-arm'
					| 'rocket'
					| 'rocking-chair'
					| 'rollercoaster'
					| 'rotate'
					| 'rotate-2'
					| 'rotate-anti-clockwise'
					| 'rotate-clockwise'
					| 'rounded-corners-bl'
					| 'rounded-corners-br'
					| 'rounded-corners-tl'
					| 'rounded-corners-tr'
					| 'route'
					| 'router'
					| 'rows'
					| 'rows-2'
					| 'rss-feed'
					| 'rucksack'
					| 'ruler'
					| 'ruler-2'
					| 'ruler-add'
					| 'ruler-minus'
					| 'rupee'
					| 'safe'
					| 'safe-flash'
					| 'safety-pin'
					| 'sagittarius'
					| 'salesforce'
					| 'salt'
					| 'satellite'
					| 'satellite-2'
					| 'scale'
					| 'scale-tool'
					| 'scales'
					| 'scan'
					| 'scan-minus'
					| 'scan-plus'
					| 'scissors'
					| 'scissors-dashed-border'
					| 'scooter'
					| 'screw'
					| 'screwdriver'
					| 'scroll'
					| 'scrubber'
					| 'sd'
					| 'sd-card'
					| 'search'
					| 'search-area'
					| 'search-field'
					| 'search-globe'
					| 'search-window'
					| 'seat'
					| 'section'
					| 'seedlings'
					| 'seeds'
					| 'select-frame'
					| 'send-money'
					| 'send-money-2'
					| 'send-to-back'
					| 'send-to-back-2'
					| 'send-to-front'
					| 'server'
					| 'service-bell'
					| 'settings-2'
					| 'settings-sliders'
					| 'sewer'
					| 'shape'
					| 'shape-rotate'
					| 'shapes'
					| 'share'
					| 'share-2'
					| 'share-3'
					| 'shield'
					| 'shield-cross'
					| 'shield-lock'
					| 'shield-sparkle'
					| 'shield-unlock'
					| 'shield-warning'
					| 'shipment'
					| 'shipment-arrow-down'
					| 'shipment-arrow-up'
					| 'shipment-check'
					| 'shipment-cross'
					| 'shirt'
					| 'shirt-1'
					| 'shirt-folded'
					| 'shop-sign'
					| 'shopping-bag'
					| 'shopping-basket'
					| 'shopping-basket-check'
					| 'shopping-basket-cross'
					| 'shopping-cart'
					| 'shorts'
					| 'shouting'
					| 'shower'
					| 'shower-2'
					| 'shuffle'
					| 'side-profile'
					| 'sidebar'
					| 'sidebar-2'
					| 'sign'
					| 'signage'
					| 'signature'
					| 'single-bed'
					| 'skateboard'
					| 'sketch'
					| 'skew'
					| 'ski-mask'
					| 'skip-back'
					| 'skip-forward'
					| 'skull'
					| 'slash'
					| 'slice'
					| 'slide-menu'
					| 'sliders-horizontal'
					| 'sliders-vertical'
					| 'slideshow'
					| 'slideshow-2'
					| 'small-shapes'
					| 'smartphone'
					| 'smoking'
					| 'snail'
					| 'snapchat'
					| 'sneaker'
					| 'snorkel'
					| 'snow-mobile'
					| 'soap-pump'
					| 'soccer-pitch'
					| 'solar-panels'
					| 'sombrero'
					| 'sort-ascending'
					| 'sort-descending'
					| 'sos'
					| 'soundcloud'
					| 'south'
					| 'spacial'
					| 'spacing-horizontal'
					| 'spades'
					| 'sparkles-2'
					| 'speaker'
					| 'speaker-2'
					| 'speaker-mute'
					| 'speaker-mute-2'
					| 'speaker-off'
					| 'speaker-volume-high'
					| 'speaker-volume-low'
					| 'spectacles'
					| 'spectacles-2'
					| 'speech-bubble'
					| 'speech-bubble-minus'
					| 'speech-bubble-plus'
					| 'speech-important'
					| 'speed-fast'
					| 'speed-gauge'
					| 'speed-slow'
					| 'sphere'
					| 'sphere-dotted-lines'
					| 'sphere-split'
					| 'spider'
					| 'spinner'
					| 'split-cells-horizontal'
					| 'split-cells-vertical'
					| 'spoon'
					| 'spoon-2'
					| 'spotify'
					| 'spray-paint'
					| 'spreadsheet'
					| 'square'
					| 'square-check'
					| 'square-cross'
					| 'square-frame'
					| 'square-interface'
					| 'square-intersect'
					| 'square-minus'
					| 'square-plus'
					| 'stack-overflow'
					| 'stairs'
					| 'stairs-2'
					| 'stamp'
					| 'steering-wheel'
					| 'stethoscope'
					| 'sticker'
					| 'sticky-note'
					| 'stiletto'
					| 'stop'
					| 'stream-to-tv'
					| 'stream-to-tv-2'
					| 'strikethrough'
					| 'subscription'
					| 'substitute'
					| 'sunrise'
					| 'sunrise-2'
					| 'swap'
					| 'sweep'
					| 'swimsuit'
					| 'swiss-army-knife'
					| 'switch'
					| 'switch-2'
					| 't-shirt'
					| 'table-columns'
					| 'table-rows'
					| 'tablet'
					| 'tablet-drawing'
					| 'tag'
					| 'tag-2'
					| 'tag-add'
					| 'tap-left'
					| 'tap-right'
					| 'taurus'
					| 'teacher'
					| 'telegram'
					| 'telescope'
					| 'temperature'
					| 'temperature-high'
					| 'temperature-low'
					| 'tent'
					| 'tepee'
					| 'tetrahedron'
					| 'tetris'
					| 'text'
					| 'text-align-center'
					| 'text-align-justified'
					| 'text-align-left'
					| 'text-align-right'
					| 'text-capitalise'
					| 'text-lowercase'
					| 'text-sparkle-shape'
					| 'text-to-speech'
					| 'text-uppercase'
					| 'three-circle-intersect'
					| 'three-fingers'
					| 'thumbs-down'
					| 'thumbs-up'
					| 'ticket'
					| 'tickets'
					| 'tie'
					| 'tiktok'
					| 'timer'
					| 'timer-2'
					| 'timer-3'
					| 'timer-4'
					| 'timer-checkmark'
					| 'timer-snooze'
					| 'toggle-left'
					| 'toggle-right'
					| 'toilet-roll'
					| 'tomahawk'
					| 'toolbox'
					| 'tooth'
					| 'tooth-pain'
					| 'toothbrush'
					| 'top-hat'
					| 'top-left-dotted-squares'
					| 'top-right-dotted-squares'
					| 'toys'
					| 'traffic-lights'
					| 'trailer'
					| 'train'
					| 'train-arriving'
					| 'train-departing'
					| 'trampoline'
					| 'transform'
					| 'trash'
					| 'trash-2'
					| 'trash-can'
					| 'tree'
					| 'tree-2'
					| 'tree-3'
					| 'trees'
					| 'trending-down'
					| 'triangle'
					| 'triangle-circle'
					| 'triangle-circle-2'
					| 'triangle-ruler'
					| 'trolly'
					| 'trophy'
					| 'trousers'
					| 'truck'
					| 'truck-2'
					| 'turn-volume-high'
					| 'turn-volume-low'
					| 'turntable'
					| 'twitch'
					| 'twitter'
					| 'two-checkmarks'
					| 'two-chillis'
					| 'two-fingers'
					| 'two-hearts'
					| 'uae-dirham'
					| 'ufo'
					| 'ufo-2'
					| 'ui-bottom'
					| 'umbrella'
					| 'umbrella-2'
					| 'underline'
					| 'undo'
					| 'union'
					| 'union-mask'
					| 'unordered-list'
					| 'unpin'
					| 'unread-message'
					| 'upload'
					| 'upload-cloud'
					| 'upstairs'
					| 'usb'
					| 'user'
					| 'user-check'
					| 'user-circle'
					| 'user-circle-check'
					| 'user-circle-cross'
					| 'user-circle-minus'
					| 'user-circle-plus'
					| 'user-cross'
					| 'user-edit'
					| 'user-minus'
					| 'user-plus'
					| 'user-sparkle'
					| 'users-check'
					| 'users-cross'
					| 'users-minus'
					| 'users-plus'
					| 'vaccine'
					| 'vanity'
					| 'vase'
					| 'vegan'
					| 'verified'
					| 'vest'
					| 'vga-cable'
					| 'vibrate'
					| 'vice-grip'
					| 'video'
					| 'video-camera'
					| 'video-camera-2'
					| 'video-camera-off'
					| 'video-camera-off-2'
					| 'virgo'
					| 'vision-pro'
					| 'voice-id'
					| 'voice-id-2'
					| 'voicemail'
					| 'volcano'
					| 'vpn'
					| 'vr'
					| 'vr-2'
					| 'waist'
					| 'wall-socket-uk'
					| 'wall-socket-usa'
					| 'wallet'
					| 'wallpaper'
					| 'wand'
					| 'warning-triangle'
					| 'washer'
					| 'waves'
					| 'waves-2'
					| 'waves-3'
					| 'weed'
					| 'west'
					| 'wheat'
					| 'wheel'
					| 'wheelie-bin'
					| 'whistle'
					| 'width'
					| 'wifi'
					| 'wifi-high'
					| 'wifi-low'
					| 'wifi-medium'
					| 'wifi-no-connection'
					| 'wind'
					| 'wind-power'
					| 'window-cross'
					| 'window-error'
					| 'window-expand'
					| 'window-lock'
					| 'window-minimise'
					| 'windows'
					| 'wine'
					| 'wink'
					| 'wiper'
					| 'wireless-headphones'
					| 'wish-list'
					| 'world'
					| 'wrap-text'
					| 'wrench'
					| 'wrench-2'
					| 'write-cheque'
					| 'write-note'
					| 'www'
					| 'x-axis'
					| 'xls'
					| 'y-axis'
					| 'yen'
					| 'yin-yang'
					| 'zip-file'
					| 'zip-file-2'
					| 'zoom-in'
					| 'zoom-out'
					| string
			  )
			| null;
		/** The rules that file new meetings into the folder. A meeting matches when any group matches, and a group matches when all its conditions do. */
		ruleGroups?: Array<{
			conditions: Array<{
				/** Each type allows only some operators. */
				operator:
					| 'Include'
					| 'DoNotInclude'
					| 'AreAll'
					| 'AreNotAll'
					| 'Is'
					| 'IsNot'
					| 'Contains'
					| 'DoesNotContain'
					| 'GreaterThan'
					| 'LessThan';
				type:
					| 'Tags'
					| 'MeetingName'
					| 'Participants'
					| 'InviteeEmails'
					| 'InviteeEmailDomains'
					| 'NumberOfInvitees'
					| 'EveryMeeting';
				/** For Tags, a tag ID. */
				value: string;
			}>;
		}>;
	};
	'folders.delete': {
		/** The unique identifier of the folder. */
		folderId: string;
	};
	'folders.get': {
		/** The unique identifier of the folder. */
		folderId: string;
	};
	'folders.list': Record<string, never>;
	'folders.share': {
		/** The unique identifier of the folder. */
		folderId: string;
		/** The people, teams, workspaces, or link to share with, up to 50. Targets that fail are listed in errors; the rest still apply. */
		targets: Array<
			| {
					/** The access level to grant to the folder's meetings, or `NoAccess` to keep them in the folder without access. Set to null to remove them. New grants get Editor. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | 'NoAccess' | null;
					/** The email address to share the folder with. */
					email: string;
					/** Whether the folder's rules file their matching meetings. People in the folder's workspace can add their meetings by hand either way; people outside it need this. New grants don't contribute. */
					isContributor?: boolean;
					/** Whether they own the folder. Only people in its workspace can. */
					isOwner?: boolean;
			  }
			| {
					/** The ID of the person to share the folder with. */
					profileId: number;
					/** The access level to grant to the folder's meetings, or `NoAccess` to keep them in the folder without access. Set to null to remove them. New grants get Editor. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | 'NoAccess' | null;
					/** Whether the folder's rules file their matching meetings. People in the folder's workspace can add their meetings by hand either way; people outside it need this. New grants don't contribute. */
					isContributor?: boolean;
					/** Whether they own the folder. Only people in its workspace can. */
					isOwner?: boolean;
			  }
			| {
					/** The access level to grant to the folder's meetings, or `NoAccess` to keep them in the folder without access. Set to null to remove them. New grants get Editor. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | 'NoAccess' | null;
					/** Whether the folder's rules file their matching meetings. People in the folder's workspace can add their meetings by hand either way; people outside it need this. New grants don't contribute. */
					isContributor?: boolean;
					/** The unique identifier of the team to share the folder with. */
					teamId: number;
			  }
			| {
					/** The access level to grant to the folder's meetings, or `NoAccess` to keep them in the folder without access. Set to null to remove them. New grants get Editor. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | 'NoAccess' | null;
					/** Whether the folder's rules file their matching meetings. People in the folder's workspace can add their meetings by hand either way; people outside it need this. New grants don't contribute. */
					isContributor?: boolean;
					/** The unique identifier of the workspace to share the folder with. */
					workspaceId: number;
			  }
			| {
					/** The access level for anyone with the folder link. Set to null for members only. */
					linkAccess: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
			  }
		>;
	};
	'folders.update': {
		/** The unique identifier of the folder. */
		folderId: string;
		name?: string;
		/** Plain text. Links are written in Markdown, as `[text](url)`. */
		description?: string | null;
		/** The icon color. */
		color?:
			| 'bg-tag-neutral'
			| 'bg-tag-red'
			| 'bg-tag-rose'
			| 'bg-tag-orange'
			| 'bg-tag-amber'
			| 'bg-tag-emerald'
			| 'bg-tag-sky'
			| 'bg-tag-blue'
			| 'bg-tag-indigo'
			| 'bg-tag-purple'
			| null;
		/** Hidden folders are listed only to members and admins. */
		visibility?: 'Workspace' | 'Hidden' | 'Closed' | 'Private';
		icon?:
			| (
					| 'folder'
					| 'briefcase'
					| 'users'
					| 'announcement'
					| 'chart'
					| 'trending-up'
					| 'dollar'
					| 'building'
					| 'message'
					| 'help-circle'
					| 'code'
					| 'virus'
					| 'box'
					| 'settings'
					| 'cpu'
					| 'sparkles'
					| 'bolt'
					| 'paintbucket'
					| 'layers'
					| 'book'
					| 'badge'
					| 'shield-tick'
					| 'globe'
					| 'flag'
					| 'star'
					| 'heart'
					| 'target'
					| 'gift'
					| 'calendar'
					| 'send'
					| 'music'
					| 'sun'
					| '12hr-clock'
					| '16-plus'
					| '18-plus'
					| '24hr-clock'
					| '2m-distance'
					| '3d-rectangle'
					| '3d-rotate'
					| '4g'
					| '4k'
					| '5g'
					| '90-degrees'
					| 'a-z-sort'
					| 'accessibility'
					| 'acorn'
					| 'activity'
					| 'add-video'
					| 'aerial'
					| 'aerosol'
					| 'ai'
					| 'ai-bot'
					| 'ai-document'
					| 'ai-image'
					| 'ai-image-2'
					| 'ai-text'
					| 'air-traffic-control'
					| 'airplay-to-tv'
					| 'airpods'
					| 'airpods-case'
					| 'alarm'
					| 'alarm-warning'
					| 'alert'
					| 'alien'
					| 'alien-2'
					| 'align-arrow-down'
					| 'align-arrow-left'
					| 'align-arrow-right'
					| 'align-arrow-up'
					| 'align-bottom'
					| 'align-centre-horizontal'
					| 'align-centre-vertical'
					| 'align-horizontal-center'
					| 'align-left'
					| 'align-right'
					| 'align-top'
					| 'align-vertical-center'
					| 'alt-key'
					| 'anchor'
					| 'angle'
					| 'animation-enter'
					| 'animation-exit'
					| 'annotation'
					| 'annotation-dots'
					| 'annotation-warning'
					| 'app-store'
					| 'apple'
					| 'apple-2'
					| 'apple-pay'
					| 'apple-watch'
					| 'apple-watch-ultra'
					| 'apps'
					| 'aquarius'
					| 'ar-cube-dashed-border'
					| 'archery-arrow'
					| 'archive'
					| 'archive-arrow-down'
					| 'archive-arrow-up'
					| 'archive-check'
					| 'archive-minus'
					| 'archive-plus'
					| 'archive-stack'
					| 'aries'
					| 'armchair'
					| 'arrow-bottom-left-corner'
					| 'arrow-bottom-left-square'
					| 'arrow-bottom-right-corner'
					| 'arrow-bottom-right-square'
					| 'arrow-down'
					| 'arrow-down-circle'
					| 'arrow-down-in-circle'
					| 'arrow-down-left'
					| 'arrow-down-left-circle'
					| 'arrow-down-percentage'
					| 'arrow-down-right'
					| 'arrow-down-right-circle'
					| 'arrow-left'
					| 'arrow-left-circle'
					| 'arrow-right'
					| 'arrow-right-circle'
					| 'arrow-top-left-corner'
					| 'arrow-top-left-square'
					| 'arrow-top-right-corner'
					| 'arrow-top-right-square'
					| 'arrow-up'
					| 'arrow-up-circle'
					| 'arrow-up-in-circle'
					| 'arrow-up-left'
					| 'arrow-up-left-circle'
					| 'arrow-up-percentage'
					| 'arrow-up-right'
					| 'arrow-up-right-circle'
					| 'arrows'
					| 'aspect-ratio'
					| 'asterisk'
					| 'astronomy'
					| 'at-sign'
					| 'avatar-check-square'
					| 'avatar-hexagonal'
					| 'avatar-square'
					| 'award'
					| 'axe'
					| 'axes'
					| 'back'
					| 'backpack'
					| 'bacteria'
					| 'badge-2'
					| 'baguette'
					| 'baht'
					| 'balance-sheet'
					| 'ball'
					| 'ball-rolling'
					| 'ball-rolling-fast'
					| 'balloon'
					| 'balloons'
					| 'ballot'
					| 'ballot-box'
					| 'banana'
					| 'band-aid'
					| 'bandages'
					| 'bank'
					| 'bank-note'
					| 'barcode'
					| 'barcode-2'
					| 'baseball'
					| 'baseball-helmet'
					| 'bath'
					| 'battery'
					| 'battery-charging'
					| 'battery-error'
					| 'battery-full'
					| 'battery-low'
					| 'battery-medium'
					| 'bbq'
					| 'beach'
					| 'beach-2'
					| 'bed'
					| 'beer'
					| 'bell'
					| 'bell-check'
					| 'bell-cross'
					| 'bell-off'
					| 'bell-ringing'
					| 'bell-snooze'
					| 'bezier'
					| 'bezier-control-points'
					| 'bezier-curve'
					| 'bezier-curve-2'
					| 'bezier-plus'
					| 'bicycle'
					| 'binary'
					| 'binoculars'
					| 'bird'
					| 'bird-2'
					| 'bird-house'
					| 'bitcoin'
					| 'blinds-closed'
					| 'blinds-open'
					| 'block-inside'
					| 'block-outside'
					| 'blockquote'
					| 'bluetooth'
					| 'boat'
					| 'bold'
					| 'bolt-auto'
					| 'bone'
					| 'bonfire'
					| 'book-2'
					| 'book-open'
					| 'bookmark'
					| 'bookmark-2'
					| 'books'
					| 'border-bottom'
					| 'border-centre'
					| 'border-left'
					| 'border-radius-bottom-left'
					| 'border-radius-bottom-right'
					| 'border-radius-top-left'
					| 'border-radius-top-right'
					| 'border-right'
					| 'border-top'
					| 'borders'
					| 'bottle'
					| 'bottom-left-dotted-squares'
					| 'bottom-right-dotted-squares'
					| 'bounce-left'
					| 'bounce-right'
					| 'bowl'
					| 'bowling'
					| 'box-check'
					| 'box-cross'
					| 'box-sparkle'
					| 'box-sparkle-2'
					| 'boxes'
					| 'braces'
					| 'braces-with-dots'
					| 'brain'
					| 'bread'
					| 'brick-wall'
					| 'bridge'
					| 'briefcase-2'
					| 'briefcase-checkmark'
					| 'briefcase-cross'
					| 'brightness-high'
					| 'brightness-low'
					| 'brightness-medium'
					| 'bring-forward'
					| 'broadcast'
					| 'broom-sparkles'
					| 'browser'
					| 'browser-cursor'
					| 'browser-error'
					| 'browser-history'
					| 'browser-sparkle'
					| 'browser-tabs'
					| 'bug'
					| 'bug-2'
					| 'building-01'
					| 'building-2'
					| 'building-monument'
					| 'building-store'
					| 'buildings'
					| 'buildings-3'
					| 'bulb-check'
					| 'bulb-cross'
					| 'bunting'
					| 'bunting-2'
					| 'burger'
					| 'bus'
					| 'butterfly'
					| 'cabinet'
					| 'cabinet-2'
					| 'cabinet-3'
					| 'cable-car'
					| 'cactus'
					| 'cake'
					| 'cake-slice'
					| 'calculator'
					| 'calculator-2'
					| 'calendar-check'
					| 'calendar-cross'
					| 'calendar-minus'
					| 'calendar-plus'
					| 'calendar-timer'
					| 'camera'
					| 'camera-error'
					| 'camera-error-2'
					| 'camera-grid'
					| 'camera-minus'
					| 'camera-off'
					| 'camera-plus'
					| 'camera-tripod'
					| 'camera-x'
					| 'cancer'
					| 'candle'
					| 'candlestick-chart'
					| 'capricorn'
					| 'captions'
					| 'car'
					| 'car-2'
					| 'car-battery'
					| 'car-dashboard'
					| 'car-door'
					| 'car-engine'
					| 'car-gear-stick'
					| 'carat-down'
					| 'carat-left'
					| 'carat-right'
					| 'carat-up'
					| 'card-holder'
					| 'cards'
					| 'cards-2'
					| 'cart'
					| 'cassette'
					| 'cat'
					| 'cat-paw'
					| 'cctv'
					| 'celsius'
					| 'cent'
					| 'center'
					| 'chart-2'
					| 'chart-3'
					| 'chart-decrease'
					| 'chart-increase'
					| 'chart-left-arrow-up'
					| 'chart-middle-arrow-up'
					| 'chart-right-arrow-up'
					| 'check'
					| 'check-2'
					| 'check-circle'
					| 'check-circle-2'
					| 'checklist'
					| 'checklist-2'
					| 'checkmark'
					| 'checkmark-cards'
					| 'cheese'
					| 'chefs-hat'
					| 'chemical-bottle'
					| 'chemical-tube'
					| 'chemical-tube-2'
					| 'cherry'
					| 'chevron-down'
					| 'chevron-down-large'
					| 'chevron-down-square'
					| 'chevron-left'
					| 'chevron-left-large'
					| 'chevron-left-square'
					| 'chevron-right'
					| 'chevron-right-large'
					| 'chevron-right-square'
					| 'chevron-triangle-down-small'
					| 'chevron-triangle-left-small'
					| 'chevron-triangle-right-small'
					| 'chevron-triangle-up-small'
					| 'chevron-up'
					| 'chevron-up-large'
					| 'chevron-up-square'
					| 'chicken'
					| 'chilli'
					| 'christmas-tree'
					| 'circle'
					| 'circle-dotted'
					| 'circle-intersect'
					| 'circle-left-half-full'
					| 'circle-minus'
					| 'circle-plus'
					| 'circle-two-points'
					| 'citrus'
					| 'clean'
					| 'clean-power'
					| 'click-pulse'
					| 'clickable-area'
					| 'clipboard'
					| 'clock'
					| 'clock-dotted-line'
					| 'clockwise-refresh-strikethrough'
					| 'close'
					| 'close-circle'
					| 'closed-captions'
					| 'closed-captions-off'
					| 'closet'
					| 'cloud'
					| 'cloud-off'
					| 'clubs'
					| 'coat-hanger'
					| 'cocktail'
					| 'code-2'
					| 'code-3'
					| 'coffee'
					| 'coffee-machine'
					| 'coffin'
					| 'cog'
					| 'coins'
					| 'coins-minus'
					| 'coins-plus'
					| 'color-swatch'
					| 'columns'
					| 'columns-2'
					| 'columns-horizontal'
					| 'columns-vertical'
					| 'command'
					| 'comment-check'
					| 'comment-love'
					| 'compass'
					| 'components'
					| 'cone'
					| 'cone-2'
					| 'cone-3'
					| 'construction'
					| 'contacts'
					| 'contract'
					| 'contrast'
					| 'cookie'
					| 'copy'
					| 'corner-flag'
					| 'cracked-egg'
					| 'credit-card'
					| 'credit-card-check'
					| 'credit-card-lock'
					| 'credit-card-plus'
					| 'crop'
					| 'crosshair'
					| 'crosshair-2'
					| 'crowd'
					| 'crown'
					| 'crown-2'
					| 'crown-glow'
					| 'crucifix'
					| 'css'
					| 'cube-shape'
					| 'cup-straw'
					| 'cursor'
					| 'cursor-blocked'
					| 'cursor-click'
					| 'cursor-dotted-line'
					| 'cursor-list'
					| 'cursor-spinner'
					| 'cursor-text'
					| 'cylinder'
					| 'dashboard'
					| 'data-transfer'
					| 'data-transfer-check'
					| 'data-transfer-error'
					| 'database'
					| 'database-check'
					| 'database-cross'
					| 'database-error'
					| 'database-minus'
					| 'database-plus'
					| 'deathstar'
					| 'deer'
					| 'delete'
					| 'devices'
					| 'devices-2'
					| 'dial-pad'
					| 'diamond'
					| 'diamonds'
					| 'dice-1'
					| 'dice-2'
					| 'dice-3'
					| 'dice-4'
					| 'dice-5'
					| 'dice-6'
					| 'dice-cube'
					| 'dimensions'
					| 'directions'
					| 'director-chair'
					| 'disability'
					| 'disability-2'
					| 'discord'
					| 'dna'
					| 'dna-2'
					| 'do-not-disturb'
					| 'doc'
					| 'document-shield'
					| 'document-sparkle'
					| 'dog'
					| 'dog-2'
					| 'dogecoin'
					| 'dogecoin-2'
					| 'dollar-2'
					| 'door'
					| 'door-enter'
					| 'door-exit'
					| 'door-lock'
					| 'door-open'
					| 'dot-grid-vertical-1x3'
					| 'dot-grid-vertical-2x3'
					| 'dot-grid-vertical-3x3'
					| 'dots'
					| 'dots-horizontal'
					| 'dots-horizontal-circle'
					| 'dots-vertical'
					| 'dots-vertical-circle'
					| 'dotted-circle-left'
					| 'dotted-circle-right'
					| 'double-bed'
					| 'double-chat-bubble'
					| 'double-chevron-down'
					| 'double-chevron-left'
					| 'double-chevron-right'
					| 'double-chevron-up'
					| 'double-chevron-up-down'
					| 'download'
					| 'download-cloud'
					| 'downstairs'
					| 'dress'
					| 'dribbble'
					| 'drill'
					| 'drink'
					| 'drone'
					| 'dropbox'
					| 'dropdown'
					| 'droplet'
					| 'droplet-off'
					| 'droplets'
					| 'drums'
					| 'drums-2'
					| 'dumbell'
					| 'ear'
					| 'ear-off'
					| 'ease-in-control'
					| 'ease-out-control'
					| 'east'
					| 'edit'
					| 'edit-shape'
					| 'education'
					| 'egg-timer'
					| 'electric-bike'
					| 'electric-scooter'
					| 'elevator'
					| 'email-error'
					| 'email-minus'
					| 'email-plus'
					| 'emoji-angry'
					| 'emoji-error'
					| 'emoji-happy'
					| 'emoji-minus'
					| 'emoji-neutral'
					| 'emoji-plus'
					| 'emoji-sad'
					| 'emoji-x-eyes'
					| 'enter-key'
					| 'eraser'
					| 'esc-key'
					| 'escalator-down'
					| 'escalator-up'
					| 'ethereum'
					| 'euro'
					| 'export'
					| 'eye'
					| 'eye-closed'
					| 'eye-dashed-border'
					| 'eye-dropper'
					| 'eye-lock'
					| 'eye-minus'
					| 'eye-off'
					| 'eye-plus'
					| 'face'
					| 'face-angel'
					| 'face-big-smile'
					| 'face-big-smile-2'
					| 'face-check'
					| 'face-cry'
					| 'face-id'
					| 'face-id-error'
					| 'face-laughing'
					| 'face-love'
					| 'face-sad'
					| 'face-sad-2'
					| 'face-shock'
					| 'face-smile'
					| 'face-straight'
					| 'face-sweat'
					| 'face-upside-down'
					| 'face-whistle'
					| 'face-yawn'
					| 'facebook'
					| 'fahrenheit'
					| 'fan'
					| 'fan-2'
					| 'fast-forward'
					| 'fast-train'
					| 'faucet'
					| 'feather'
					| 'female'
					| 'female-2'
					| 'figma'
					| 'file'
					| 'file-2'
					| 'file-checkmark'
					| 'file-code'
					| 'file-download-2'
					| 'file-error'
					| 'file-important'
					| 'file-minus'
					| 'file-minus-2'
					| 'file-plus'
					| 'file-plus-2'
					| 'file-scan'
					| 'file-search'
					| 'file-share'
					| 'file-text'
					| 'file-text-2'
					| 'file-user'
					| 'files'
					| 'film'
					| 'filter'
					| 'filter-2'
					| 'filters'
					| 'filters-2'
					| 'finder'
					| 'finger-cross'
					| 'finger-heart'
					| 'finger-point'
					| 'finger-swipe'
					| 'finger-tap'
					| 'finger-tap-2'
					| 'fingernail'
					| 'fingerprint'
					| 'fingerprint-2'
					| 'fire'
					| 'fish'
					| 'fishes'
					| 'flag-priority'
					| 'flag-priority-2'
					| 'flag-priority-3'
					| 'flashlight'
					| 'flip-horizontal'
					| 'flip-horizontally'
					| 'flip-vertical'
					| 'flip-vertically'
					| 'float-center'
					| 'float-left'
					| 'float-right'
					| 'floorplan'
					| 'floppy-disc'
					| 'flower'
					| 'flower-2'
					| 'flowers'
					| 'folder-check'
					| 'folder-cross'
					| 'folder-down'
					| 'folder-important'
					| 'folder-minus'
					| 'folder-open'
					| 'folder-open-2'
					| 'folder-open-check'
					| 'folder-open-sparkle'
					| 'folder-person'
					| 'folder-plus'
					| 'folder-search'
					| 'folder-share'
					| 'folder-star'
					| 'folder-up'
					| 'folder-zip'
					| 'font-family'
					| 'font-size'
					| 'food-can'
					| 'forbid'
					| 'forbid-2'
					| 'fork'
					| 'fork-2'
					| 'forward'
					| 'fountain-pen'
					| 'frame'
					| 'frame-2'
					| 'framer'
					| 'frying-pan'
					| 'fullscreen'
					| 'fx-off'
					| 'gallery-horizontal'
					| 'gallery-vertical'
					| 'gallery-view'
					| 'game-pad'
					| 'gaming'
					| 'garage'
					| 'garden-hose'
					| 'gauge'
					| 'gavel'
					| 'gbp'
					| 'gemini'
					| 'generate-ai'
					| 'ghost'
					| 'gif'
					| 'git-branch'
					| 'git-commit'
					| 'git-diff'
					| 'git-fork'
					| 'git-merge'
					| 'git-pull-request'
					| 'github'
					| 'giving'
					| 'giving-money'
					| 'glass-spill'
					| 'globe-leaf'
					| 'gmail'
					| 'golden-gate-bridge'
					| 'golf'
					| 'golf-ball'
					| 'google'
					| 'google-drive'
					| 'gpt'
					| 'gradient'
					| 'grapes'
					| 'gravestone'
					| 'grid'
					| 'grid-2'
					| 'grid-3'
					| 'grid-masonry'
					| 'grid-masonry-2'
					| 'guitar'
					| 'gun'
					| 'h1'
					| 'h2'
					| 'h3'
					| 'hair-clippers'
					| 'hair-pin'
					| 'hairdryer'
					| 'half-circle-bottom'
					| 'half-circle-top'
					| 'hammer'
					| 'hand'
					| 'hand-home'
					| 'hand-important'
					| 'hand-lock'
					| 'hand-minus'
					| 'hand-plus'
					| 'hand-slash'
					| 'handshake'
					| 'hard-drive'
					| 'hard-drive-2'
					| 'hard-drive-storage'
					| 'hashtag'
					| 'hat'
					| 'hd'
					| 'head-to-head'
					| 'heading'
					| 'headphones'
					| 'headphones-2'
					| 'headphones-3'
					| 'headset'
					| 'health'
					| 'heart-lock'
					| 'heart-minus'
					| 'heart-plus'
					| 'heart-rate'
					| 'heart-sparkle'
					| 'heart-strikethrough'
					| 'hearts'
					| 'height'
					| 'helicopter'
					| 'help'
					| 'hexagon'
					| 'hide-keyboard'
					| 'highlighter'
					| 'highlighter-2'
					| 'home'
					| 'home-2'
					| 'home-wifi'
					| 'hook'
					| 'hourglass'
					| 'hubspot'
					| 'humidity-high'
					| 'humidity-low'
					| 'humidity-sensor'
					| 'ice'
					| 'ice-cream'
					| 'ice-cream-2'
					| 'id-card'
					| 'id-card-2'
					| 'image-avatar-sparkle'
					| 'image-loading-sparkle'
					| 'image-rotate-left'
					| 'image-rotate-right'
					| 'inbox'
					| 'incognito'
					| 'indent-left'
					| 'indent-right'
					| 'infinity'
					| 'information'
					| 'ingredients'
					| 'input-check'
					| 'input-cross'
					| 'input-cursor'
					| 'input-field'
					| 'insert-column'
					| 'insert-row'
					| 'instagram'
					| 'iphone'
					| 'iphone-2'
					| 'iphone-3'
					| 'iphone-dual-camera'
					| 'iphone-pro-camera'
					| 'iron'
					| 'italic'
					| 'jetski'
					| 'journal'
					| 'jpg'
					| 'kanban'
					| 'kanban-plus'
					| 'kerning'
					| 'kettle'
					| 'kettle-2'
					| 'key'
					| 'key-square'
					| 'keyboard'
					| 'keyboard-2'
					| 'keyhole'
					| 'keys'
					| 'kiosk'
					| 'knife'
					| 'knife-2'
					| 'ladder'
					| 'ladder-2'
					| 'lamp'
					| 'lamp-ceiling'
					| 'landscape'
					| 'landscape-expand'
					| 'language'
					| 'language-2'
					| 'languages'
					| 'laptop'
					| 'laptop-2'
					| 'laptop-and-phone'
					| 'laptop-check'
					| 'laptop-error'
					| 'lasso'
					| 'lawnmower'
					| 'layer-1'
					| 'layer-2'
					| 'layer-3'
					| 'layer-minus'
					| 'layer-plus'
					| 'layers-down-arrow'
					| 'layers-up-arrow'
					| 'layout-bottom'
					| 'layout-left'
					| 'layout-right'
					| 'layout-top'
					| 'leaderboard'
					| 'leaf'
					| 'leaf-2'
					| 'leaf-3'
					| 'lego'
					| 'leo'
					| 'letter-a-circle'
					| 'letter-b-circle'
					| 'letter-c-circle'
					| 'letter-spacing'
					| 'libra'
					| 'life-jacket'
					| 'light-bulb'
					| 'light-ceiling'
					| 'light-off'
					| 'light-switch'
					| 'lightning'
					| 'line-height'
					| 'line-height-2'
					| 'link'
					| 'link-break'
					| 'linked'
					| 'linkedin'
					| 'livestream'
					| 'loading'
					| 'location'
					| 'lock'
					| 'lock-border'
					| 'lock-unlocked'
					| 'log-in'
					| 'log-out'
					| 'love'
					| 'luggage-carousel'
					| 'lungs'
					| 'magic-hat'
					| 'magic-mouse'
					| 'magic-wand'
					| 'magnet'
					| 'magnet-bolt'
					| 'mail'
					| 'mail-open'
					| 'mail-open-attachment'
					| 'mail-open-cross'
					| 'mail-open-sparkles'
					| 'mail-open-tick'
					| 'mailbox'
					| 'male'
					| 'male-2'
					| 'map'
					| 'map-2'
					| 'map-plus'
					| 'mask'
					| 'mask-2'
					| 'maximize'
					| 'maximize-2'
					| 'medical'
					| 'menu'
					| 'menu-2'
					| 'merge'
					| 'mic-error'
					| 'mic-minus'
					| 'mic-plus'
					| 'microchip'
					| 'microphone'
					| 'microphone-2'
					| 'microphone-mute'
					| 'microscope'
					| 'microwave'
					| 'milk'
					| 'mini-fridge'
					| 'minimize'
					| 'minimize-2'
					| 'minus'
					| 'minus-circle'
					| 'mirror'
					| 'mirror-2'
					| 'mirror-horizontal'
					| 'money'
					| 'money-bag'
					| 'monitor'
					| 'monitor-2'
					| 'moon'
					| 'moon-2'
					| 'motion-sensor'
					| 'mountain'
					| 'mouse'
					| 'move'
					| 'mug'
					| 'mug-2'
					| 'mug-3'
					| 'multiple-folders'
					| 'music-note'
					| 'music-note-sparkle'
					| 'navigation'
					| 'needle'
					| 'network'
					| 'new'
					| 'new-hire'
					| 'new-window'
					| 'new-with-lines'
					| 'newspaper'
					| 'nintendo-switch'
					| 'no-avatar'
					| 'no-avatar-square'
					| 'no-bluetooth'
					| 'no-bugs'
					| 'no-location'
					| 'no-parking'
					| 'no-pin'
					| 'no-smoking'
					| 'no-weed'
					| 'nordvpn'
					| 'north'
					| 'nose'
					| 'nose-bleed'
					| 'notebook'
					| 'nuclear'
					| 'numbered-list'
					| 'nut'
					| 'octagon'
					| 'one-finger'
					| 'onion'
					| 'open-pane'
					| 'option'
					| 'orbit'
					| 'ordered-list'
					| 'package'
					| 'padding'
					| 'page-flip'
					| 'paintbrush'
					| 'paintbrush-2'
					| 'paintbrush-3'
					| 'paintbucket-2'
					| 'paintbucket-3'
					| 'panoramic'
					| 'paperclip'
					| 'parenthesis'
					| 'parking'
					| 'party'
					| 'passport'
					| 'password'
					| 'pause'
					| 'pawn'
					| 'pdf'
					| 'peace'
					| 'pen'
					| 'pen-sparkles'
					| 'pen-tool'
					| 'pen-tool-2'
					| 'pencil'
					| 'pencil-2'
					| 'pencil-book'
					| 'pencil-in-circle'
					| 'pencil-wifi'
					| 'people'
					| 'pepper'
					| 'percentage'
					| 'periodic-table'
					| 'person'
					| 'person-check'
					| 'person-cross'
					| 'person-heart'
					| 'person-laptop'
					| 'person-laptop-bubble'
					| 'person-sauna'
					| 'person-speech-bubble'
					| 'person-walking'
					| 'person-walking-stick'
					| 'person-with-luggage'
					| 'petrol'
					| 'pharmacy'
					| 'phone'
					| 'phone-call'
					| 'phone-call-cross'
					| 'phone-call-forward'
					| 'phone-call-hang-up'
					| 'phone-call-incoming'
					| 'phone-call-outgoing'
					| 'phone-check'
					| 'phone-signal'
					| 'photo'
					| 'photo-error'
					| 'photo-film'
					| 'photo-frame'
					| 'photo-hide'
					| 'photo-lens'
					| 'photo-minus'
					| 'photo-plus'
					| 'photoshop'
					| 'piano-keys'
					| 'picture-in-picture'
					| 'pie-chart'
					| 'pie-chart-3'
					| 'piggybank'
					| 'pill'
					| 'pill-2'
					| 'pills'
					| 'pin'
					| 'pin-circle'
					| 'pin-on-map'
					| 'pin-tack'
					| 'pin-tack-2'
					| 'pin-tack-3'
					| 'pipe'
					| 'pisces'
					| 'pizza'
					| 'pizza-2'
					| 'plane'
					| 'plane-2'
					| 'plane-landing'
					| 'plane-take-off'
					| 'planet'
					| 'play'
					| 'plug'
					| 'plug-in'
					| 'plug-off'
					| 'plug-on'
					| 'plus'
					| 'plus-circle'
					| 'plus-minus'
					| 'png'
					| 'pokeball'
					| 'polaroids'
					| 'poll'
					| 'polywork'
					| 'poo'
					| 'popcorn'
					| 'portrait'
					| 'portrait-expand'
					| 'pot'
					| 'pot-2'
					| 'power'
					| 'power-plant'
					| 'pram'
					| 'presentation'
					| 'press'
					| 'print'
					| 'private-wifi'
					| 'projector'
					| 'projector-2'
					| 'puzzle'
					| 'pyramid'
					| 'pyramid-2'
					| 'qr-code'
					| 'qr-code-2'
					| 'qr-scan'
					| 'question-mark'
					| 'question-mark-circle'
					| 'quote'
					| 'radiation'
					| 'radio'
					| 'rail-symbol'
					| 'rain'
					| 'razor'
					| 'receipt'
					| 'receipt-percentage'
					| 'receive-money'
					| 'rectangle-face'
					| 'rectangle-speaker'
					| 'reddit'
					| 'redo'
					| 'refresh'
					| 'refresh-2'
					| 'refresh-3'
					| 'repeat'
					| 'reply'
					| 'reports-chart'
					| 'resize'
					| 'rewind'
					| 'robot'
					| 'robot-border'
					| 'robotic-arm'
					| 'rocket'
					| 'rocking-chair'
					| 'rollercoaster'
					| 'rotate'
					| 'rotate-2'
					| 'rotate-anti-clockwise'
					| 'rotate-clockwise'
					| 'rounded-corners-bl'
					| 'rounded-corners-br'
					| 'rounded-corners-tl'
					| 'rounded-corners-tr'
					| 'route'
					| 'router'
					| 'rows'
					| 'rows-2'
					| 'rss-feed'
					| 'rucksack'
					| 'ruler'
					| 'ruler-2'
					| 'ruler-add'
					| 'ruler-minus'
					| 'rupee'
					| 'safe'
					| 'safe-flash'
					| 'safety-pin'
					| 'sagittarius'
					| 'salesforce'
					| 'salt'
					| 'satellite'
					| 'satellite-2'
					| 'scale'
					| 'scale-tool'
					| 'scales'
					| 'scan'
					| 'scan-minus'
					| 'scan-plus'
					| 'scissors'
					| 'scissors-dashed-border'
					| 'scooter'
					| 'screw'
					| 'screwdriver'
					| 'scroll'
					| 'scrubber'
					| 'sd'
					| 'sd-card'
					| 'search'
					| 'search-area'
					| 'search-field'
					| 'search-globe'
					| 'search-window'
					| 'seat'
					| 'section'
					| 'seedlings'
					| 'seeds'
					| 'select-frame'
					| 'send-money'
					| 'send-money-2'
					| 'send-to-back'
					| 'send-to-back-2'
					| 'send-to-front'
					| 'server'
					| 'service-bell'
					| 'settings-2'
					| 'settings-sliders'
					| 'sewer'
					| 'shape'
					| 'shape-rotate'
					| 'shapes'
					| 'share'
					| 'share-2'
					| 'share-3'
					| 'shield'
					| 'shield-cross'
					| 'shield-lock'
					| 'shield-sparkle'
					| 'shield-unlock'
					| 'shield-warning'
					| 'shipment'
					| 'shipment-arrow-down'
					| 'shipment-arrow-up'
					| 'shipment-check'
					| 'shipment-cross'
					| 'shirt'
					| 'shirt-1'
					| 'shirt-folded'
					| 'shop-sign'
					| 'shopping-bag'
					| 'shopping-basket'
					| 'shopping-basket-check'
					| 'shopping-basket-cross'
					| 'shopping-cart'
					| 'shorts'
					| 'shouting'
					| 'shower'
					| 'shower-2'
					| 'shuffle'
					| 'side-profile'
					| 'sidebar'
					| 'sidebar-2'
					| 'sign'
					| 'signage'
					| 'signature'
					| 'single-bed'
					| 'skateboard'
					| 'sketch'
					| 'skew'
					| 'ski-mask'
					| 'skip-back'
					| 'skip-forward'
					| 'skull'
					| 'slash'
					| 'slice'
					| 'slide-menu'
					| 'sliders-horizontal'
					| 'sliders-vertical'
					| 'slideshow'
					| 'slideshow-2'
					| 'small-shapes'
					| 'smartphone'
					| 'smoking'
					| 'snail'
					| 'snapchat'
					| 'sneaker'
					| 'snorkel'
					| 'snow-mobile'
					| 'soap-pump'
					| 'soccer-pitch'
					| 'solar-panels'
					| 'sombrero'
					| 'sort-ascending'
					| 'sort-descending'
					| 'sos'
					| 'soundcloud'
					| 'south'
					| 'spacial'
					| 'spacing-horizontal'
					| 'spades'
					| 'sparkles-2'
					| 'speaker'
					| 'speaker-2'
					| 'speaker-mute'
					| 'speaker-mute-2'
					| 'speaker-off'
					| 'speaker-volume-high'
					| 'speaker-volume-low'
					| 'spectacles'
					| 'spectacles-2'
					| 'speech-bubble'
					| 'speech-bubble-minus'
					| 'speech-bubble-plus'
					| 'speech-important'
					| 'speed-fast'
					| 'speed-gauge'
					| 'speed-slow'
					| 'sphere'
					| 'sphere-dotted-lines'
					| 'sphere-split'
					| 'spider'
					| 'spinner'
					| 'split-cells-horizontal'
					| 'split-cells-vertical'
					| 'spoon'
					| 'spoon-2'
					| 'spotify'
					| 'spray-paint'
					| 'spreadsheet'
					| 'square'
					| 'square-check'
					| 'square-cross'
					| 'square-frame'
					| 'square-interface'
					| 'square-intersect'
					| 'square-minus'
					| 'square-plus'
					| 'stack-overflow'
					| 'stairs'
					| 'stairs-2'
					| 'stamp'
					| 'steering-wheel'
					| 'stethoscope'
					| 'sticker'
					| 'sticky-note'
					| 'stiletto'
					| 'stop'
					| 'stream-to-tv'
					| 'stream-to-tv-2'
					| 'strikethrough'
					| 'subscription'
					| 'substitute'
					| 'sunrise'
					| 'sunrise-2'
					| 'swap'
					| 'sweep'
					| 'swimsuit'
					| 'swiss-army-knife'
					| 'switch'
					| 'switch-2'
					| 't-shirt'
					| 'table-columns'
					| 'table-rows'
					| 'tablet'
					| 'tablet-drawing'
					| 'tag'
					| 'tag-2'
					| 'tag-add'
					| 'tap-left'
					| 'tap-right'
					| 'taurus'
					| 'teacher'
					| 'telegram'
					| 'telescope'
					| 'temperature'
					| 'temperature-high'
					| 'temperature-low'
					| 'tent'
					| 'tepee'
					| 'tetrahedron'
					| 'tetris'
					| 'text'
					| 'text-align-center'
					| 'text-align-justified'
					| 'text-align-left'
					| 'text-align-right'
					| 'text-capitalise'
					| 'text-lowercase'
					| 'text-sparkle-shape'
					| 'text-to-speech'
					| 'text-uppercase'
					| 'three-circle-intersect'
					| 'three-fingers'
					| 'thumbs-down'
					| 'thumbs-up'
					| 'ticket'
					| 'tickets'
					| 'tie'
					| 'tiktok'
					| 'timer'
					| 'timer-2'
					| 'timer-3'
					| 'timer-4'
					| 'timer-checkmark'
					| 'timer-snooze'
					| 'toggle-left'
					| 'toggle-right'
					| 'toilet-roll'
					| 'tomahawk'
					| 'toolbox'
					| 'tooth'
					| 'tooth-pain'
					| 'toothbrush'
					| 'top-hat'
					| 'top-left-dotted-squares'
					| 'top-right-dotted-squares'
					| 'toys'
					| 'traffic-lights'
					| 'trailer'
					| 'train'
					| 'train-arriving'
					| 'train-departing'
					| 'trampoline'
					| 'transform'
					| 'trash'
					| 'trash-2'
					| 'trash-can'
					| 'tree'
					| 'tree-2'
					| 'tree-3'
					| 'trees'
					| 'trending-down'
					| 'triangle'
					| 'triangle-circle'
					| 'triangle-circle-2'
					| 'triangle-ruler'
					| 'trolly'
					| 'trophy'
					| 'trousers'
					| 'truck'
					| 'truck-2'
					| 'turn-volume-high'
					| 'turn-volume-low'
					| 'turntable'
					| 'twitch'
					| 'twitter'
					| 'two-checkmarks'
					| 'two-chillis'
					| 'two-fingers'
					| 'two-hearts'
					| 'uae-dirham'
					| 'ufo'
					| 'ufo-2'
					| 'ui-bottom'
					| 'umbrella'
					| 'umbrella-2'
					| 'underline'
					| 'undo'
					| 'union'
					| 'union-mask'
					| 'unordered-list'
					| 'unpin'
					| 'unread-message'
					| 'upload'
					| 'upload-cloud'
					| 'upstairs'
					| 'usb'
					| 'user'
					| 'user-check'
					| 'user-circle'
					| 'user-circle-check'
					| 'user-circle-cross'
					| 'user-circle-minus'
					| 'user-circle-plus'
					| 'user-cross'
					| 'user-edit'
					| 'user-minus'
					| 'user-plus'
					| 'user-sparkle'
					| 'users-check'
					| 'users-cross'
					| 'users-minus'
					| 'users-plus'
					| 'vaccine'
					| 'vanity'
					| 'vase'
					| 'vegan'
					| 'verified'
					| 'vest'
					| 'vga-cable'
					| 'vibrate'
					| 'vice-grip'
					| 'video'
					| 'video-camera'
					| 'video-camera-2'
					| 'video-camera-off'
					| 'video-camera-off-2'
					| 'virgo'
					| 'vision-pro'
					| 'voice-id'
					| 'voice-id-2'
					| 'voicemail'
					| 'volcano'
					| 'vpn'
					| 'vr'
					| 'vr-2'
					| 'waist'
					| 'wall-socket-uk'
					| 'wall-socket-usa'
					| 'wallet'
					| 'wallpaper'
					| 'wand'
					| 'warning-triangle'
					| 'washer'
					| 'waves'
					| 'waves-2'
					| 'waves-3'
					| 'weed'
					| 'west'
					| 'wheat'
					| 'wheel'
					| 'wheelie-bin'
					| 'whistle'
					| 'width'
					| 'wifi'
					| 'wifi-high'
					| 'wifi-low'
					| 'wifi-medium'
					| 'wifi-no-connection'
					| 'wind'
					| 'wind-power'
					| 'window-cross'
					| 'window-error'
					| 'window-expand'
					| 'window-lock'
					| 'window-minimise'
					| 'windows'
					| 'wine'
					| 'wink'
					| 'wiper'
					| 'wireless-headphones'
					| 'wish-list'
					| 'world'
					| 'wrap-text'
					| 'wrench'
					| 'wrench-2'
					| 'write-cheque'
					| 'write-note'
					| 'www'
					| 'x-axis'
					| 'xls'
					| 'y-axis'
					| 'yen'
					| 'yin-yang'
					| 'zip-file'
					| 'zip-file-2'
					| 'zoom-in'
					| 'zoom-out'
					| string
			  )
			| null;
		/** The rules that file new meetings into the folder. A meeting matches when any group matches, and a group matches when all its conditions do. */
		ruleGroups?: Array<{
			conditions: Array<{
				/** Each type allows only some operators. */
				operator:
					| 'Include'
					| 'DoNotInclude'
					| 'AreAll'
					| 'AreNotAll'
					| 'Is'
					| 'IsNot'
					| 'Contains'
					| 'DoesNotContain'
					| 'GreaterThan'
					| 'LessThan';
				type:
					| 'Tags'
					| 'MeetingName'
					| 'Participants'
					| 'InviteeEmails'
					| 'InviteeEmailDomains'
					| 'NumberOfInvitees'
					| 'EveryMeeting';
				/** For Tags, a tag ID. */
				value: string;
			}>;
		}>;
	};
	'meetings.delete': {
		/** The unique identifier of the meeting. */
		meetingId: string;
	};
	'meetings.get': {
		/** The unique identifier of the meeting. */
		meetingId: string;
	};
	'meetings.getTranscript': {
		/** The unique identifier of the meeting. */
		meetingId: string;
		/** The cursor a previous response returned, to get only the segments after it. With `follow`, where the stream starts; on reconnect, `Last-Event-ID` takes its place. */
		cursor?: string;
	};
	'meetings.import': {
		/** Meeting name. */
		name: string;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. Defaults to now. */
		createdAt?: string;
		/** Tags to add to the meeting. */
		tags?: Array<{
			/** The display name of the tag. */
			name: string;
			/** A description of the tag. */
			description?: string | null;
		}>;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The person's full name. */
			name?: string;
			/** The person's email address. */
			email: string;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean;
		}>;
		/** Meeting notes with Markdown formatting. */
		notes: string;
		/** The segments of the transcript. Provide text and timestamp, or a words array with optional word-level timestamps. */
		transcript?: Array<{
			/** The language code of the speech in the segment, if the language was detected. */
			language?: string;
			/** The name of the speaker in the segment. */
			speaker: string;
			/** Words spoken. */
			text?: string;
			/** Timestamp in seconds that marks the beginning of the segment. */
			timestamp?: number;
			/** The words spoken in the segment. Use this instead of text when word-level timestamps are available. */
			words?: Array<{
				/** The time the word ends at, in seconds from the beginning of the meeting. */
				endTimestamp?: number;
				/** The time the word starts at, in seconds from the beginning of the meeting. */
				startTimestamp?: number;
				/** The text of the word. */
				text: string;
			}>;
		}>;
		/** People to share the meeting with. */
		sharedWith?: Array<{
			/** The access level to grant. */
			access: 'Editor' | 'Viewer' | 'LimitedViewer';
			/** The email address to share the meeting with. */
			email: string;
		}>;
	};
	'meetings.list': {
		/** Mine (the default) for meetings the user owns, Shared for meetings shared with the user, or All for both. */
		ownership?: 'All' | 'Mine' | 'Shared';
		/** Meeting statuses to filter by. */
		statuses?: Array<string>;
		/** Earliest meeting creation time to include, as an ISO 8601 timestamp. */
		createdAtGte?: string;
		/** Latest meeting creation time to include, as an ISO 8601 timestamp. */
		createdAtLte?: string;
		/** Folder ID to filter by. */
		folderId?: string;
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** Tag IDs to filter by. */
		tagIds?: Array<number>;
		/** Profile IDs of attendees to filter by. */
		attendeeProfileIds?: Array<number>;
		/** Attendee email domains to filter by. Returns meetings with an attendee from any of the domains. */
		attendeeDomains?: Array<string>;
	};
	'meetings.search': {
		/** The text to search for across meeting names and content. */
		searchTerm?: string;
		/** Restrict the search to the meetings with these IDs. */
		meetingIds?: Array<string>;
		/** Restrict the search to meetings with these tag IDs. */
		tagIds?: Array<number>;
		/** Restrict the search to meetings in these statuses. Defaults to READY. Meetings being recorded now (BOT_RECORDING, LOCAL_RECORDING) match only when searchTerm is omitted. */
		statuses?: Array<
			| 'UPCOMING'
			| 'BOT_IN_WAITING_ROOM'
			| 'BOT_RECORDING'
			| 'LOCAL_RECORDING'
			| 'PROCESSING_TRANSCRIPT'
			| 'PROCESSING_SUMMARY'
			| 'PROCESSING_NAME'
			| 'UPDATING_DATABASE'
			| 'READY'
			| 'ERROR'
			| 'TRANSCRIPT_NOT_FOUND'
			| 'JOIN_REQUEST_DENIED'
		>;
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** Restrict the search to meetings attended by the people with these profile IDs. */
		attendeeProfileIds?: Array<number>;
	};
	'meetings.share': {
		/** The unique identifier of the meeting. */
		meetingId: string;
		/** The people, teams, workspaces, or link to share with, up to 50. Targets that fail are listed in errors; the rest still apply. */
		targets: Array<
			| {
					/** The access level to grant. Set to null to remove access. */
					access: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
					/** The email address to share the meeting with. */
					email: string;
					/** Set to true to email the people the meeting is shared with. */
					sendEmail?: boolean;
			  }
			| {
					/** The ID of the person to share the meeting with. */
					profileId: number;
					/** The access level to grant. Set to null to remove access. */
					access: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
					/** Set to true to email the people the meeting is shared with. */
					sendEmail?: boolean;
			  }
			| {
					/** The access level to grant. Set to null to remove access. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
					/** Set to true to email the people the meeting is shared with. */
					sendEmail?: boolean;
					/** The unique identifier of the team to share the meeting with. */
					teamId: number;
			  }
			| {
					/** The access level to grant. Set to null to remove access. */
					access?: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
					/** Set to true to email the people the meeting is shared with. */
					sendEmail?: boolean;
					/** The unique identifier of the workspace to share the meeting with. */
					workspaceId: number;
			  }
			| {
					/** The access level for anyone with the meeting link. Set to null to turn off the link. */
					linkAccess: 'Editor' | 'Viewer' | 'LimitedViewer' | null;
			  }
		>;
	};
	'meetings.update': {
		/** The unique identifier of the meeting. */
		meetingId: string;
		/** The meeting's name. Replaces the current name. */
		name?: string;
		/** The meeting's notes in Markdown. Replaces the current notes, so include any existing content you want to keep. */
		notes?: string;
		/** Your private notes for the meeting in Markdown. Replaces your current private notes, so include any existing content you want to keep. */
		privateNotes?: string;
		/** The IDs of the folders to put the meeting in. Replaces the meeting's current folders, so start from its folderIds in ReadMeetings and include any you want to keep. Use ListFolders to find folder IDs. Folders that can't be added are listed in folderErrors; the rest still apply and nothing is removed. */
		folderIds?: Array<string>;
		/** The IDs of the tags to set on the meeting. Replaces the meeting's current tags, so include the IDs of any tags you want to keep. Pass an empty array to remove all tags. */
		tagIds?: Array<number>;
	};
	'people.get': {
		/** The unique identifier of the person's profile. */
		profileId: number;
	};
	'people.list': {
		/** Cursor for the next page. Omit for the first page (RFC 8288). */
		cursor?: string;
		/** Filter people to those associated with any of these company domains. */
		domains?: Array<string>;
		/** The maximum number of people to return. */
		limit?: number;
		/** Filter people to attendees of meetings with these tag IDs. */
		tagIds?: Array<number>;
	};
	'tags.create': {
		/** The display name of the tag. */
		name: string;
		/** A description of the tag. */
		description?: string | null;
	};
	'tags.delete': {
		/** The ID of the tag. */
		tagId: number;
	};
	'tags.list': Record<string, never>;
	'tags.update': {
		/** The ID of the tag. */
		tagId: number;
		/** The display name of the tag. */
		name?: string;
		/** A description of the tag. */
		description?: string | null;
	};
};

export type CirclebackOperationOutputs = {
	'account.getCurrent': {
		apiKeyName?: string | null;
		email?: string | null;
	};
	'actionItems.create': {
		/** The unique identifier of the action item. */
		id?: number | null;
		/** The title of the action item. */
		title?: string | null;
		/** The detailed description of the action item. */
		description?: string | null;
		/** Action item assignee, or null if unassigned. */
		assignee?: {
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** The person's full name. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** The person's email address. */
			email?: string | null;
		} | null;
		canEditActionItem?: boolean | null;
		/** The time the action item was marked as done, or null if it is not completed. */
		completedAt?: string | null;
		/** The completion status of the action item. */
		status?: string | null;
		/** The IDs of the associated meetings you can access. Empty if the action item has no accessible meetings. */
		meetingIds?: Array<string> | null;
		meetings?: Array<{
			/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
			id?: string | null;
			/** Meeting name. */
			name?: string | null;
			/** Meeting creation date, formatted as an ISO 8601 timestamp. */
			createdAt?: string | null;
		}> | null;
	};
	'actionItems.delete': {
		/** The unique identifier of the action item. */
		id?: number | null;
		/** The title of the action item. */
		title?: string | null;
		/** The detailed description of the action item. */
		description?: string | null;
		/** The time the action item was marked as done, or null if it is not completed. */
		completedAt?: string | null;
		/** The completion status of the action item. */
		status?: string | null;
		/** The IDs of the associated meetings you can access. Empty if the action item has no accessible meetings. */
		meetingIds?: Array<string> | null;
	};
	'actionItems.list': {
		/** This page of results. */
		items: Array<{
			/** The unique identifier of the action item. */
			id?: number | null;
			/** The title of the action item. */
			title?: string | null;
			/** The detailed description of the action item. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			canEditActionItem?: boolean | null;
			/** The time the action item was marked as done, or null if it is not completed. */
			completedAt?: string | null;
			/** The completion status of the action item. */
			status?: string | null;
			/** The IDs of the associated meetings you can access. Empty if the action item has no accessible meetings. */
			meetingIds?: Array<string> | null;
			meetings?: Array<{
				/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
				id?: string | null;
				/** Meeting name. */
				name?: string | null;
				/** Meeting creation date, formatted as an ISO 8601 timestamp. */
				createdAt?: string | null;
			}> | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'actionItems.update': {
		/** The unique identifier of the action item. */
		id?: number | null;
		/** The title of the action item. */
		title?: string | null;
		/** The detailed description of the action item. */
		description?: string | null;
		/** The time the action item was marked as done, or null if it is not completed. */
		completedAt?: string | null;
		/** The completion status of the action item. */
		status?: string | null;
		/** The IDs of the associated meetings you can access. Empty if the action item has no accessible meetings. */
		meetingIds?: Array<string> | null;
	};
	'calendar.listEvents': {
		/** This page of results. */
		items: Array<{
			/** The unique identifier of the calendar meeting. */
			id?: string | null;
			/** The title of the calendar meeting. */
			title?: string | null;
			/** The iCalendar UID of the calendar event. */
			icalUid?: string | null;
			/** The attendees invited to the calendar meeting. */
			attendees?: Array<{
				/** The name of the attendee. */
				name?: string | null;
				/** The email address of the attendee. */
				email?: string | null;
				/** Whether the attendee organized the calendar meeting. */
				isOrganizer?: boolean | null;
				/** The attendee's response to the calendar meeting invitation. */
				status?: string | null;
			}> | null;
			/** The description of the calendar event. */
			calendarDescription?: string | null;
			/** The calendar provider the meeting was synced from. */
			calendarPlatform?: string | null;
			/** When the calendar meeting ends, as an ISO 8601 timestamp. */
			endTime?: string | null;
			/** Whether the meeting includes attendees from more than one email domain. */
			isExternal?: boolean | null;
			/** Whether the current user organized the calendar meeting. */
			isHostedByMe?: boolean | null;
			/** The location of the calendar meeting. */
			location?: string | null;
			/** The Circleback meeting associated with the calendar meeting, when one exists. */
			meetingId?: string | null;
			/** The conferencing platform hosting the meeting, when detected. */
			meetingPlatform?: string | null;
			/** The email address of the meeting organizer. */
			organizerEmail?: string | null;
			/** Whether the user manually overrode the automatic recording decision, or null when no override is set. */
			overrideShouldRecord?: boolean | null;
			/** The conferencing platform hosting the meeting, when detected. Alias of meetingPlatform. */
			platform?: string | null;
			/** The identifier of the recurring event series the meeting belongs to. */
			recurringEventId?: string | null;
			/** When the calendar meeting starts, as an ISO 8601 timestamp. */
			startTime?: string | null;
			/** Whether the notetaker will join and record the meeting. */
			willRecord?: boolean | null;
			/** A human-readable explanation of why the meeting will or will not be recorded. */
			willRecordReason?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'calendar.updateMeeting': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Meeting duration in seconds. */
		duration?: number | null;
		/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
		url?: string | null;
		/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
		recordingUrl?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Unique identifier of the calendar event associated with the meeting. */
		icalUid?: string | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** The authenticated user's private notes for the meeting. */
		privateNotes?: string | null;
		/** Action items created for the meeting. */
		actionItems?: Array<{
			/** Circleback action item ID. */
			id?: number | null;
			/** Action item title. */
			title?: string | null;
			/** Action item description. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			/** Action item status, one of 'PENDING' or 'DONE'. */
			status?: string | null;
		}> | null;
		/** Insight results for the meeting, keyed by the name of the user-created insight. */
		insights?: Record<
			string,
			Array<{
				/** Speaker the insight is associated with, if any. */
				speaker?: string | null;
				/** Timestamp in seconds the insight is associated with, if any. */
				timestamp?: number | null;
				/** The insight result. A string, or an object when the insight has custom fields. */
				insight?:
					| (string | Record<string, (string | number | boolean) | null>)
					| null;
			}>
		> | null;
		/** Who can access the meeting through its shareable link. */
		linkAccess?: string | null;
		calendarEvent?: {
			/** The unique identifier of the calendar event. */
			id?: number | null;
			/** The iCalendar unique identifier of the event. */
			icalUid?: string | null;
			/** The description of the calendar event. */
			description?: string | null;
			/** The calendar provider the event comes from. */
			platform?: string | null;
			/** The unique identifier of the event on the calendar platform. */
			platformId?: string | null;
		} | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'companies.get': {
		/** The company's name. */
		name?: string | null;
		/** The URL of the company's logo image. */
		avatarUrl?: string | null;
		/** The company's website domain. */
		domain?: string | null;
		/** Links to the company on external platforms and connected integrations. */
		externalLinks?: Array<{
			/** The URL of the external resource. */
			url?: string | null;
			/** Whether the link refers to a person or a company. */
			objectType?: string | null;
			/** The platform or integration the link points to. */
			type?: string | null;
		}> | null;
		/** People at the company you have met with. */
		people?: Array<{
			/** The unique identifier of the person. */
			id?: number | null;
			/** The person's job title. */
			title?: string | null;
			/** The unique identifier of the company the person belongs to. */
			companyId?: number | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** The person's email address. */
			email?: string | null;
			/** The person's first name. */
			firstName?: string | null;
			/** The person's last name. */
			lastName?: string | null;
		}> | null;
	};
	'companies.list': {
		/** This page of results. */
		items: Array<{
			/** The unique identifier of the company. */
			id?: number | null;
			/** The company's name. */
			name?: string | null;
			/** The URL of the company's logo image. */
			avatarUrl?: string | null;
			/** The company's website domain. */
			domain?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'folders.create': {
		/** The unique identifier of the folder. */
		id?: string | null;
		/** The display name of the folder. */
		name?: string | null;
		/** The link to the folder in Circleback. */
		url?: string | null;
		/** The color of the folder icon, or null for the default. */
		color?: string | null;
		/** The icon shown for the folder. */
		icon?: string | null;
		/** Who can find the folder. Workspace folders are listed to everyone in the workspace, and Hidden folders only to their members and workspace admins. Null for the Workspace folder. */
		visibility?: string | null;
		/** The unique identifier of the workspace the folder belongs to. */
		workspaceId?: number | null;
	};
	'folders.delete': {
		success?: boolean | null;
	};
	'folders.get': {
		/** The unique identifier of the folder. */
		id?: string | null;
		/** The display name of the folder. */
		name?: string | null;
		/** The link to the folder in Circleback. */
		url?: string | null;
		/** Whether you can change the folder, its rules, and its members. */
		canManage?: boolean | null;
		/** The color of the folder icon, or null for the default. */
		color?: string | null;
		/** The icon shown for the folder. */
		icon?: string | null;
		/** Who can access the folder through its link, or null for members only. */
		linkAccess?: string | null;
		/** Who can find the folder. Workspace folders are listed to everyone in the workspace, and Hidden folders only to their members and workspace admins. Null for the Workspace folder. */
		visibility?: string | null;
		/** The unique identifier of the workspace the folder belongs to. */
		workspaceId?: number | null;
		/** People invited to add their meetings who have not accepted yet, with the access accepting gives them. Only listed to people who manage the folder. */
		invitations?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** People without an account who were added by email, with the access they get when they sign up. Only listed to people who manage the folder. */
		invitedPeople?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address they were invited at. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
		}> | null;
		/** People who asked to join the folder. Only listed to people who manage the folder. */
		joinRequests?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** The people who can read or add to the folder. */
		members?: Array<{
			/** The unique identifier of the member profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** Whether they own the folder and can manage it. */
			isOwner?: boolean | null;
			/** The unique identifier of the user. */
			userId?: number | null;
			/** The teams that give the member access. */
			teamIds?: Array<number> | null;
			/** The workspaces that give the member access. */
			workspaceIds?: Array<number> | null;
		}> | null;
		/** The rules that file new meetings into the folder. A meeting matches when any group matches, and a group matches when all its conditions do. */
		ruleGroups?: Array<{
			conditions?: Array<{
				/** Each type allows only some operators. */
				operator?: string | null;
				type?: string | null;
				/** For Tags, a tag ID. */
				value?: string | null;
			}> | null;
		}> | null;
		/** The teams that can read or add to the folder. */
		teams?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the team. */
			teamId?: number | null;
		}> | null;
		/** The workspaces whose active members can read or add to the folder. */
		workspaces?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the workspace. */
			workspaceId?: number | null;
		}> | null;
	};
	'folders.list': Array<{
		/** The unique identifier of the folder. */
		id?: string | null;
		/** The display name of the folder. */
		name?: string | null;
		/** The link to the folder in Circleback. */
		url?: string | null;
		/** The access you get to the folder's meetings, or `NoAccess` when you can't read them. */
		access?: string | null;
		/** Whether your meetings can be filed into the folder. */
		canAddMeetings?: boolean | null;
		/** Whether you can read the folder's meetings. */
		canReadMeetings?: boolean | null;
		/** The color of the folder icon, or null for the default. */
		color?: string | null;
		/** The icon shown for the folder. */
		icon?: string | null;
		/** Whether you were invited to the folder and have not answered yet. */
		isInvited?: boolean | null;
		/** Whether you are a member of the folder, directly or through a team. */
		isMember?: boolean | null;
		/** Whether you asked to join the folder and are waiting for an answer. */
		isRequestingToJoin?: boolean | null;
		/** Who can find the folder. Workspace folders are listed to everyone in the workspace, and Hidden folders only to their members and workspace admins. Null for the Workspace folder. */
		visibility?: string | null;
		/** The unique identifier of the workspace the folder belongs to. */
		workspaceId?: number | null;
	}>;
	'folders.share': {
		/** The unique identifier of the folder. */
		id?: string | null;
		/** The display name of the folder. */
		name?: string | null;
		/** The link to the folder in Circleback. */
		url?: string | null;
		/** Whether you can change the folder, its rules, and its members. */
		canManage?: boolean | null;
		/** The color of the folder icon, or null for the default. */
		color?: string | null;
		/** The icon shown for the folder. */
		icon?: string | null;
		/** Who can access the folder through its link, or null for members only. */
		linkAccess?: string | null;
		/** Who can find the folder. Workspace folders are listed to everyone in the workspace, and Hidden folders only to their members and workspace admins. Null for the Workspace folder. */
		visibility?: string | null;
		/** The unique identifier of the workspace the folder belongs to. */
		workspaceId?: number | null;
		/** Targets that could not be shared. Omitted when all succeed. */
		errors?: Array<{
			/** Why the target could not be shared. */
			error?: string | null;
			/** The position of the target in the request. */
			index?: number | null;
		}> | null;
		/** People invited to add their meetings who have not accepted yet, with the access accepting gives them. Only listed to people who manage the folder. */
		invitations?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** People without an account who were added by email, with the access they get when they sign up. Only listed to people who manage the folder. */
		invitedPeople?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address they were invited at. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
		}> | null;
		/** People who asked to join the folder. Only listed to people who manage the folder. */
		joinRequests?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** The people who can read or add to the folder. */
		members?: Array<{
			/** The unique identifier of the member profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** Whether they own the folder and can manage it. */
			isOwner?: boolean | null;
			/** The unique identifier of the user. */
			userId?: number | null;
			/** The teams that give the member access. */
			teamIds?: Array<number> | null;
			/** The workspaces that give the member access. */
			workspaceIds?: Array<number> | null;
		}> | null;
		/** The rules that file new meetings into the folder. A meeting matches when any group matches, and a group matches when all its conditions do. */
		ruleGroups?: Array<{
			conditions?: Array<{
				/** Each type allows only some operators. */
				operator?: string | null;
				type?: string | null;
				/** For Tags, a tag ID. */
				value?: string | null;
			}> | null;
		}> | null;
		/** The teams that can read or add to the folder. */
		teams?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the team. */
			teamId?: number | null;
		}> | null;
		/** The workspaces whose active members can read or add to the folder. */
		workspaces?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the workspace. */
			workspaceId?: number | null;
		}> | null;
	};
	'folders.update': {
		/** The unique identifier of the folder. */
		id?: string | null;
		/** The display name of the folder. */
		name?: string | null;
		/** The link to the folder in Circleback. */
		url?: string | null;
		/** Whether you can change the folder, its rules, and its members. */
		canManage?: boolean | null;
		/** The color of the folder icon, or null for the default. */
		color?: string | null;
		/** The icon shown for the folder. */
		icon?: string | null;
		/** Who can access the folder through its link, or null for members only. */
		linkAccess?: string | null;
		/** Who can find the folder. Workspace folders are listed to everyone in the workspace, and Hidden folders only to their members and workspace admins. Null for the Workspace folder. */
		visibility?: string | null;
		/** The unique identifier of the workspace the folder belongs to. */
		workspaceId?: number | null;
		/** People invited to add their meetings who have not accepted yet, with the access accepting gives them. Only listed to people who manage the folder. */
		invitations?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** People without an account who were added by email, with the access they get when they sign up. Only listed to people who manage the folder. */
		invitedPeople?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address they were invited at. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
		}> | null;
		/** People who asked to join the folder. Only listed to people who manage the folder. */
		joinRequests?: Array<{
			/** The unique identifier of their profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The email address of the user. */
			email?: string | null;
		}> | null;
		/** The people who can read or add to the folder. */
		members?: Array<{
			/** The unique identifier of the member profile. */
			profileId?: number | null;
			/** The name of the user. */
			name?: string | null;
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** The email address of the user. */
			email?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** Whether they own the folder and can manage it. */
			isOwner?: boolean | null;
			/** The unique identifier of the user. */
			userId?: number | null;
			/** The teams that give the member access. */
			teamIds?: Array<number> | null;
			/** The workspaces that give the member access. */
			workspaceIds?: Array<number> | null;
		}> | null;
		/** The rules that file new meetings into the folder. A meeting matches when any group matches, and a group matches when all its conditions do. */
		ruleGroups?: Array<{
			conditions?: Array<{
				/** Each type allows only some operators. */
				operator?: string | null;
				type?: string | null;
				/** For Tags, a tag ID. */
				value?: string | null;
			}> | null;
		}> | null;
		/** The teams that can read or add to the folder. */
		teams?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the team. */
			teamId?: number | null;
		}> | null;
		/** The workspaces whose active members can read or add to the folder. */
		workspaces?: Array<{
			/** The access they get to the folder's meetings, or `NoAccess` when they can't read them. */
			access?: string | null;
			/** Whether the folder's rules file their matching meetings, for people in the folder's workspace. People outside it need this to add their meetings by hand; people inside can add theirs either way. */
			isContributor?: boolean | null;
			/** The unique identifier of the workspace. */
			workspaceId?: number | null;
		}> | null;
	};
	'meetings.delete': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Meeting duration in seconds. */
		duration?: number | null;
		/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
		url?: string | null;
		/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
		recordingUrl?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Unique identifier of the calendar event associated with the meeting. */
		icalUid?: string | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** The authenticated user's private notes for the meeting. */
		privateNotes?: string | null;
		/** Action items created for the meeting. */
		actionItems?: Array<{
			/** Circleback action item ID. */
			id?: number | null;
			/** Action item title. */
			title?: string | null;
			/** Action item description. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			/** Action item status, one of 'PENDING' or 'DONE'. */
			status?: string | null;
		}> | null;
		/** Insight results for the meeting, keyed by the name of the user-created insight. */
		insights?: Record<
			string,
			Array<{
				/** Speaker the insight is associated with, if any. */
				speaker?: string | null;
				/** Timestamp in seconds the insight is associated with, if any. */
				timestamp?: number | null;
				/** The insight result. A string, or an object when the insight has custom fields. */
				insight?:
					| (string | Record<string, (string | number | boolean) | null>)
					| null;
			}>
		> | null;
		/** Who can access the meeting through its shareable link. */
		linkAccess?: string | null;
		calendarEvent?: {
			/** The unique identifier of the calendar event. */
			id?: number | null;
			/** The iCalendar unique identifier of the event. */
			icalUid?: string | null;
			/** The description of the calendar event. */
			description?: string | null;
			/** The calendar provider the event comes from. */
			platform?: string | null;
			/** The unique identifier of the event on the calendar platform. */
			platformId?: string | null;
		} | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'meetings.get': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Meeting duration in seconds. */
		duration?: number | null;
		/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
		url?: string | null;
		/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
		recordingUrl?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Unique identifier of the calendar event associated with the meeting. */
		icalUid?: string | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** The authenticated user's private notes for the meeting. */
		privateNotes?: string | null;
		/** Action items created for the meeting. */
		actionItems?: Array<{
			/** Circleback action item ID. */
			id?: number | null;
			/** Action item title. */
			title?: string | null;
			/** Action item description. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			/** Action item status, one of 'PENDING' or 'DONE'. */
			status?: string | null;
		}> | null;
		/** Insight results for the meeting, keyed by the name of the user-created insight. */
		insights?: Record<
			string,
			Array<{
				/** Speaker the insight is associated with, if any. */
				speaker?: string | null;
				/** Timestamp in seconds the insight is associated with, if any. */
				timestamp?: number | null;
				/** The insight result. A string, or an object when the insight has custom fields. */
				insight?:
					| (string | Record<string, (string | number | boolean) | null>)
					| null;
			}>
		> | null;
		/** Who can access the meeting through its shareable link. */
		linkAccess?: string | null;
		calendarEvent?: {
			/** The unique identifier of the calendar event. */
			id?: number | null;
			/** The iCalendar unique identifier of the event. */
			icalUid?: string | null;
			/** The description of the calendar event. */
			description?: string | null;
			/** The calendar provider the event comes from. */
			platform?: string | null;
			/** The unique identifier of the event on the calendar platform. */
			platformId?: string | null;
		} | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'meetings.getTranscript': {
		/** Seconds until the next poll, or null when the transcript is final. */
		retryAfterSeconds: number | null;
		/** This page of results. */
		segments: Array<{
			/** Speaker name. */
			speaker?: string | null;
			/** Words spoken. */
			text?: string | null;
			/** Timestamp in seconds that marks the beginning of the segment. */
			timestamp?: number | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'meetings.import': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'meetings.list': {
		/** This page of results. */
		items: Array<{
			/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
			id?: string | null;
			/** Meeting name. */
			name?: string | null;
			/** Meeting creation date, formatted as an ISO 8601 timestamp. */
			createdAt?: string | null;
			/** When the meeting was last updated. */
			updatedAt?: string | null;
			/** Meeting duration in seconds. */
			duration?: number | null;
			/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
			url?: string | null;
			/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
			recordingUrl?: string | null;
			/** Tags added to the meeting. */
			tags?: Array<{
				/** The unique identifier of the tag. */
				id?: number | null;
				/** The display name of the tag. */
				name?: string | null;
				/** A description of the tag. */
				description?: string | null;
			}> | null;
			/** Unique identifier of the calendar event associated with the meeting. */
			icalUid?: string | null;
			/** Meeting attendees. */
			attendees?: Array<{
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** Calendar event invitee email if associated with a calendar event. */
				email?: string | null;
				/** Whether the attendee organized the calendar event. */
				isCalendarEventOrganizer?: boolean | null;
				/** Whether the attendee was invited on the calendar event. */
				isCalendarInvitee?: boolean | null;
			}> | null;
			/** Circleback meeting notes with Markdown formatting. */
			notes?: string | null;
			/** The authenticated user's private notes for the meeting. */
			privateNotes?: string | null;
			/** Action items created for the meeting. */
			actionItems?: Array<{
				/** Circleback action item ID. */
				id?: number | null;
				/** Action item title. */
				title?: string | null;
				/** Action item description. */
				description?: string | null;
				/** Action item assignee, or null if unassigned. */
				assignee?: {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The person's job title. */
					title?: string | null;
					/** The name of the company the person belongs to. */
					companyName?: string | null;
					/** The person's email address. */
					email?: string | null;
				} | null;
				/** Action item status, one of 'PENDING' or 'DONE'. */
				status?: string | null;
			}> | null;
			/** Insight results for the meeting, keyed by the name of the user-created insight. */
			insights?: Record<
				string,
				Array<{
					/** Speaker the insight is associated with, if any. */
					speaker?: string | null;
					/** Timestamp in seconds the insight is associated with, if any. */
					timestamp?: number | null;
					/** The insight result. A string, or an object when the insight has custom fields. */
					insight?:
						| (string | Record<string, (string | number | boolean) | null>)
						| null;
				}>
			> | null;
			/** Who can access the meeting through its shareable link. */
			linkAccess?: string | null;
			calendarEvent?: {
				/** The unique identifier of the calendar event. */
				id?: number | null;
				/** The iCalendar unique identifier of the event. */
				icalUid?: string | null;
				/** The description of the calendar event. */
				description?: string | null;
				/** The calendar provider the event comes from. */
				platform?: string | null;
				/** The unique identifier of the event on the calendar platform. */
				platformId?: string | null;
			} | null;
			/** People, teams, and workspaces with access to the meeting. */
			sharedWith?: Array<
				| {
						/** The unique identifier of the person's profile. */
						profileId?: number | null;
						/** The person's full name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The person's email address. */
						email?: string | null;
				  }
				| {
						/** The team's name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The unique identifier of the team. */
						teamId?: number | null;
				  }
				| {
						/** The workspace's name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The unique identifier of the workspace. */
						workspaceId?: number | null;
				  }
			> | null;
			/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
			status?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'meetings.search': {
		/** This page of results. */
		items: Array<{
			/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
			id?: string | null;
			/** Meeting name. */
			name?: string | null;
			/** Meeting creation date, formatted as an ISO 8601 timestamp. */
			createdAt?: string | null;
			/** When the meeting was last updated. */
			updatedAt?: string | null;
			/** Meeting duration in seconds. */
			duration?: number | null;
			/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
			url?: string | null;
			/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
			recordingUrl?: string | null;
			/** Tags added to the meeting. */
			tags?: Array<{
				/** The unique identifier of the tag. */
				id?: number | null;
				/** The display name of the tag. */
				name?: string | null;
				/** A description of the tag. */
				description?: string | null;
			}> | null;
			/** Unique identifier of the calendar event associated with the meeting. */
			icalUid?: string | null;
			/** Meeting attendees. */
			attendees?: Array<{
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** Calendar event invitee email if associated with a calendar event. */
				email?: string | null;
				/** Whether the attendee organized the calendar event. */
				isCalendarEventOrganizer?: boolean | null;
				/** Whether the attendee was invited on the calendar event. */
				isCalendarInvitee?: boolean | null;
			}> | null;
			/** Circleback meeting notes with Markdown formatting. */
			notes?: string | null;
			/** The authenticated user's private notes for the meeting. */
			privateNotes?: string | null;
			/** Action items created for the meeting. */
			actionItems?: Array<{
				/** Circleback action item ID. */
				id?: number | null;
				/** Action item title. */
				title?: string | null;
				/** Action item description. */
				description?: string | null;
				/** Action item assignee, or null if unassigned. */
				assignee?: {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The person's job title. */
					title?: string | null;
					/** The name of the company the person belongs to. */
					companyName?: string | null;
					/** The person's email address. */
					email?: string | null;
				} | null;
				/** Action item status, one of 'PENDING' or 'DONE'. */
				status?: string | null;
			}> | null;
			/** Insight results for the meeting, keyed by the name of the user-created insight. */
			insights?: Record<
				string,
				Array<{
					/** Speaker the insight is associated with, if any. */
					speaker?: string | null;
					/** Timestamp in seconds the insight is associated with, if any. */
					timestamp?: number | null;
					/** The insight result. A string, or an object when the insight has custom fields. */
					insight?:
						| (string | Record<string, (string | number | boolean) | null>)
						| null;
				}>
			> | null;
			/** Who can access the meeting through its shareable link. */
			linkAccess?: string | null;
			calendarEvent?: {
				/** The unique identifier of the calendar event. */
				id?: number | null;
				/** The iCalendar unique identifier of the event. */
				icalUid?: string | null;
				/** The description of the calendar event. */
				description?: string | null;
				/** The calendar provider the event comes from. */
				platform?: string | null;
				/** The unique identifier of the event on the calendar platform. */
				platformId?: string | null;
			} | null;
			/** Transcript excerpts from this meeting that match `searchTerm`. Empty on later pages and when `searchTerm` is omitted. */
			moments?: Array<{
				/** The ID of the transcript excerpt. */
				id?: number | null;
				/** The text of the transcript excerpt. */
				text?: string | null;
				/** Start time in seconds from the beginning of the recording. */
				timestamp?: number | null;
			}> | null;
			/** People, teams, and workspaces with access to the meeting. */
			sharedWith?: Array<
				| {
						/** The unique identifier of the person's profile. */
						profileId?: number | null;
						/** The person's full name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The person's email address. */
						email?: string | null;
				  }
				| {
						/** The team's name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The unique identifier of the team. */
						teamId?: number | null;
				  }
				| {
						/** The workspace's name. */
						name?: string | null;
						/** The access level granted. */
						access?: string | null;
						/** The unique identifier of the workspace. */
						workspaceId?: number | null;
				  }
			> | null;
			/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
			status?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'meetings.share': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Meeting duration in seconds. */
		duration?: number | null;
		/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
		url?: string | null;
		/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
		recordingUrl?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Unique identifier of the calendar event associated with the meeting. */
		icalUid?: string | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** The authenticated user's private notes for the meeting. */
		privateNotes?: string | null;
		/** Action items created for the meeting. */
		actionItems?: Array<{
			/** Circleback action item ID. */
			id?: number | null;
			/** Action item title. */
			title?: string | null;
			/** Action item description. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			/** Action item status, one of 'PENDING' or 'DONE'. */
			status?: string | null;
		}> | null;
		/** Insight results for the meeting, keyed by the name of the user-created insight. */
		insights?: Record<
			string,
			Array<{
				/** Speaker the insight is associated with, if any. */
				speaker?: string | null;
				/** Timestamp in seconds the insight is associated with, if any. */
				timestamp?: number | null;
				/** The insight result. A string, or an object when the insight has custom fields. */
				insight?:
					| (string | Record<string, (string | number | boolean) | null>)
					| null;
			}>
		> | null;
		/** Who can access the meeting through its shareable link. */
		linkAccess?: string | null;
		calendarEvent?: {
			/** The unique identifier of the calendar event. */
			id?: number | null;
			/** The iCalendar unique identifier of the event. */
			icalUid?: string | null;
			/** The description of the calendar event. */
			description?: string | null;
			/** The calendar provider the event comes from. */
			platform?: string | null;
			/** The unique identifier of the event on the calendar platform. */
			platformId?: string | null;
		} | null;
		/** Targets that could not be shared. Omitted when all succeed. */
		errors?: Array<{
			/** Why the target could not be shared. */
			error?: string | null;
			/** The position of the target in the request. */
			index?: number | null;
		}> | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'meetings.update': {
		/** Circleback meeting ID. Can be used to generate a link to the meeting (`https://circleback.ai/meetings/${id}`). */
		id?: string | null;
		/** Meeting name. */
		name?: string | null;
		/** Meeting creation date, formatted as an ISO 8601 timestamp. */
		createdAt?: string | null;
		/** When the meeting was last updated. */
		updatedAt?: string | null;
		/** Meeting duration in seconds. */
		duration?: number | null;
		/** URL of the virtual meeting (Zoom, Google Meet, or Microsoft Teams). */
		url?: string | null;
		/** URL of the meeting recording file. Only valid for 24 hours, and only available if saving meeting recordings is enabled in settings. */
		recordingUrl?: string | null;
		/** Tags added to the meeting. */
		tags?: Array<{
			/** The unique identifier of the tag. */
			id?: number | null;
			/** The display name of the tag. */
			name?: string | null;
			/** A description of the tag. */
			description?: string | null;
		}> | null;
		/** Unique identifier of the calendar event associated with the meeting. */
		icalUid?: string | null;
		/** Meeting attendees. */
		attendees?: Array<{
			/** The unique identifier of the person's profile. */
			profileId?: number | null;
			/** Calendar event invitee name if associated with a calendar event, or the name of the meeting participant. */
			name?: string | null;
			/** The person's job title. */
			title?: string | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** Calendar event invitee email if associated with a calendar event. */
			email?: string | null;
			/** Whether the attendee organized the calendar event. */
			isCalendarEventOrganizer?: boolean | null;
			/** Whether the attendee was invited on the calendar event. */
			isCalendarInvitee?: boolean | null;
		}> | null;
		/** Circleback meeting notes with Markdown formatting. */
		notes?: string | null;
		/** The authenticated user's private notes for the meeting. */
		privateNotes?: string | null;
		/** Action items created for the meeting. */
		actionItems?: Array<{
			/** Circleback action item ID. */
			id?: number | null;
			/** Action item title. */
			title?: string | null;
			/** Action item description. */
			description?: string | null;
			/** Action item assignee, or null if unassigned. */
			assignee?: {
				/** The unique identifier of the person's profile. */
				profileId?: number | null;
				/** The person's full name. */
				name?: string | null;
				/** The person's job title. */
				title?: string | null;
				/** The name of the company the person belongs to. */
				companyName?: string | null;
				/** The person's email address. */
				email?: string | null;
			} | null;
			/** Action item status, one of 'PENDING' or 'DONE'. */
			status?: string | null;
		}> | null;
		/** Insight results for the meeting, keyed by the name of the user-created insight. */
		insights?: Record<
			string,
			Array<{
				/** Speaker the insight is associated with, if any. */
				speaker?: string | null;
				/** Timestamp in seconds the insight is associated with, if any. */
				timestamp?: number | null;
				/** The insight result. A string, or an object when the insight has custom fields. */
				insight?:
					| (string | Record<string, (string | number | boolean) | null>)
					| null;
			}>
		> | null;
		/** Who can access the meeting through its shareable link. */
		linkAccess?: string | null;
		calendarEvent?: {
			/** The unique identifier of the calendar event. */
			id?: number | null;
			/** The iCalendar unique identifier of the event. */
			icalUid?: string | null;
			/** The description of the calendar event. */
			description?: string | null;
			/** The calendar provider the event comes from. */
			platform?: string | null;
			/** The unique identifier of the event on the calendar platform. */
			platformId?: string | null;
		} | null;
		/** Folder changes that couldn't be made. Omitted when all succeed. */
		folderErrors?: Array<{
			error?: string | null;
			folderId?: string | null;
		}> | null;
		/** People, teams, and workspaces with access to the meeting. */
		sharedWith?: Array<
			| {
					/** The unique identifier of the person's profile. */
					profileId?: number | null;
					/** The person's full name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The person's email address. */
					email?: string | null;
			  }
			| {
					/** The team's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the team. */
					teamId?: number | null;
			  }
			| {
					/** The workspace's name. */
					name?: string | null;
					/** The access level granted. */
					access?: string | null;
					/** The unique identifier of the workspace. */
					workspaceId?: number | null;
			  }
		> | null;
		/** The meeting's status, in the values the meeting list filters by: `BOT_RECORDING` or `LOCAL_RECORDING` while it's recorded, `READY` when done, and any other value while it isn't `READY`, such as `PROCESSING_TRANSCRIPT` while its transcript is generated. */
		status?: string | null;
	};
	'people.get': {
		/** The unique identifier of the person. */
		id?: number | null;
		/** The person's job title. */
		title?: string | null;
		/** The unique identifier of the company the person belongs to. */
		companyId?: number | null;
		/** The name of the company the person belongs to. */
		companyName?: string | null;
		/** The person's email address. */
		email?: string | null;
		/** The person's first name. */
		firstName?: string | null;
		/** The person's last name. */
		lastName?: string | null;
		/** Links to the person on external platforms and connected integrations. */
		externalLinks?: Array<{
			/** The URL of the external resource. */
			url?: string | null;
			/** Whether the link refers to a person or a company. */
			objectType?: string | null;
			/** The platform or integration the link points to. */
			type?: string | null;
		}> | null;
	};
	'people.list': {
		/** This page of results. */
		items: Array<{
			/** The unique identifier of the person. */
			id?: number | null;
			/** The person's job title. */
			title?: string | null;
			/** The unique identifier of the company the person belongs to. */
			companyId?: number | null;
			/** The name of the company the person belongs to. */
			companyName?: string | null;
			/** The person's email address. */
			email?: string | null;
			/** The person's first name. */
			firstName?: string | null;
			/** The person's last name. */
			lastName?: string | null;
		}>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'tags.create': {
		/** The unique identifier of the tag. */
		id?: number | null;
		/** The display name of the tag. */
		name?: string | null;
		/** A description of the tag. */
		description?: string | null;
	};
	'tags.delete': {
		/** The unique identifier of the tag. */
		id?: number | null;
		/** The display name of the tag. */
		name?: string | null;
		/** A description of the tag. */
		description?: string | null;
	};
	'tags.list': Array<{
		/** The unique identifier of the tag. */
		id?: number | null;
		/** The display name of the tag. */
		name?: string | null;
		/** A description of the tag. */
		description?: string | null;
	}>;
	'tags.update': {
		/** The unique identifier of the tag. */
		id?: number | null;
		/** The display name of the tag. */
		name?: string | null;
		/** A description of the tag. */
		description?: string | null;
	};
};
