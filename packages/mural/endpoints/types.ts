import { z } from 'zod';

// Request components use strict objects, while response components strip
// undocumented additive properties so provider response growth stays safe.
const MuralInputSchema_RoomId = z
	.number()
	.int()
	.min(1)
	.describe('ID of a room.');
const MuralInputSchema_Color = z.string().regex(new RegExp('^#[0-9A-F]{8}?$'));
const MuralInputSchema_MuralFolderId = z
	.string()
	.describe('The UUID of the folder this mural belongs to.');
const MuralInputSchema_MuralInfinite = z
	.boolean()
	.describe(
		'When true, this indicates that the mural canvas is borderless and grows as you add widgets to it.\n',
	);
const MuralInputSchema_ExpiresOn = z
	.number()
	.nullable()
	.describe(
		'The Unix timestamp in milliseconds, after which the visitor link becomes invalid. When null, the visitor link does not expire.',
	);
const MuralInputSchema_WorkspaceId = z
	.string()
	.min(5)
	.max(34)
	.describe('ID of a workspace.');
const MuralInputSchema_MuralId = z
	.string()
	.min(7)
	.max(50)
	.describe('ID of a mural.');
const MuralInputSchema_SharingPermissions = z
	.union([z.literal('read'), z.literal('write'), z.literal('none')])
	.describe('The permissions for a collaborator on a mural.');
const MuralInputSchema_BaseMuralSharingSettings = z
	.object({
		confidential: z
			.boolean()
			.describe(
				'When true, the mural is confidential. Confidential murals do not allow a share link and cannot be duplicated or moved to other workspaces.\n',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_Timestamp = z
	.number()
	.describe('Timestamp in milliseconds.');
const MuralInputSchema_UserId = z
	.string()
	.min(25)
	.max(27)
	.describe('ID of a user.');
const MuralInputSchema_RequestBodyMuralAccessInfo = z
	.object({
		muralState: z
			.string()
			.describe('The state used to authorize anonymous visitors.'),
	})
	.strict();
const MuralInputSchema_MuralExport = z
	.object({
		downloadFormat: z.string().describe('The file extension to be exported.'),
	})
	.strict();
const MuralInputSchema_Export = z
	.object({
		exportId: z.string().describe('The ID of the export process.'),
	})
	.strict();
const MuralInputSchema_MuralsStatus = z
	.union([z.literal('active'), z.literal('archived')])
	.describe(
		'The filters available for lists of murals. Current options are active status or archived status.',
	);
const MuralInputSchema_MuralsSort = z
	.union([
		z.literal('lastCreated'),
		z.literal('lastModified'),
		z.literal('oldest'),
	])
	.describe(
		'Sort order:\n  * lastCreated - Descending, from most recent to least recent.\n  * lastModified - Descending, from most recent to least recent.\n  * oldest - Ascending, from least recent to most recent.\n',
	);
const MuralInputSchema_List = z
	.object({
		value: z
			.array(
				/* passthrough because OpenAPI documents Mural input List.value as an extensible object. */ z
					.object({})
					.passthrough(),
			)
			.describe('An array of entities.')
			.optional(),
	})
	.strict();
const MuralInputSchema_MuralAsset = z
	.object({
		assetType: z
			.union([z.literal('image'), z.literal('file')])
			.describe(
				"The asset's type to be uploaded. If not specified, 'file' will be used.",
			)
			.optional(),
		fileExtension: z.string().describe('The file extension to be uploaded.'),
	})
	.strict();
const MuralInputSchema_FileAssetHeader = z
	.object({
		'x-ms-blob-type': z
			.literal('BlockBlob')
			.describe('The blob type to be used for upload the file.'),
	})
	.strict();
const MuralInputSchema_RequestBodyPrivateMode = z
	.object({
		hideAuthors: z.boolean().describe('If true, hide authors of the content.'),
	})
	.strict();
const MuralInputSchema_PrivateModeActive = z
	.object({
		active: z.boolean().describe('If true, the private mode is active.'),
		initialTimestamp: z
			.number()
			.describe('The timestamp when private mode started.'),
		startedBy: z
			.string()
			.describe('The user who started the private mode.')
			.optional(),
		hideAuthors: z
			.boolean()
			.describe('If true, the authors of the content will be hidden.')
			.optional(),
	})
	.strict();
const MuralInputSchema_PrivateModeInactive = z
	.object({
		active: z.boolean().describe('If true, the private mode is active.'),
		hideAuthors: z
			.boolean()
			.describe('If true, the authors of the content will be hidden.')
			.optional(),
	})
	.strict();
const MuralInputSchema_FontSize = z.number().min(1).describe('Text size.');
const MuralInputSchema_VotingSession = z
	.object({
		id: z.string().describe('The ID of the voting session.').optional(),
		title: z.string().describe('The title of the voting session.').optional(),
	})
	.strict();
const MuralInputSchema_Timer = z
	.object({
		duration: z.number().describe('Timer duration in seconds.'),
		initialTimestamp: z
			.number()
			.describe('The initial timestamp of the timer in ms.'),
		now: z.number().describe('The current timestamp of the timer in ms.'),
		pausedTimestamp: z
			.number()
			.describe(
				'The paused timestamp of the timer in ms. Null if no pause action was performed.',
			),
		remainingSeconds: z
			.number()
			.describe('Timer remaining seconds.')
			.optional(),
		serverTimestamp: z
			.number()
			.describe('Server timestamp when `remainingSeconds` was calculated.')
			.optional(),
		soundEnabled: z
			.boolean()
			.describe('If true, the timer will play a sound when it ends.'),
	})
	.strict();
const MuralInputSchema_RequestBodyStartTimer = z
	.object({
		duration: z
			.number()
			.min(1)
			.max(5400)
			.describe('Timer duration in seconds.'),
		soundEnabled: z
			.boolean()
			.describe('If true, the timer will play a sound when it ends.'),
	})
	.strict();
const MuralInputSchema_VotingSessionResult = z
	.object({
		widgetId: z.string().describe('Unique identifier of a widget.').optional(),
		totalVotes: z
			.number()
			.describe('The total number of votes for the widget.')
			.optional(),
		uniqueVoters: z
			.number()
			.describe('The number of unique collaborators that voted for the widget.')
			.optional(),
	})
	.strict();
const MuralInputSchema_WidgetsFilter = z.array(
	z.union([
		z.literal('areas'),
		z.literal('arrows'),
		z.literal('comments'),
		z.literal('files'),
		z.literal('sticky notes'),
		z.literal('texts'),
		z.literal('icons'),
		z.literal('images'),
		z.literal('shapes'),
	]),
);
const MuralInputSchema_WidgetId = z
	.string()
	.min(1)
	.max(36)
	.describe('ID of a widget.');
const MuralInputSchema_WidgetX = z
	.number()
	.describe(
		'The horizontal position of the widget in px. This is the distance from the left of the parent widget, such as an area. If the widget has no parent widget, this is the distance from the left of the mural.',
	);
const MuralInputSchema_WidgetY = z
	.number()
	.describe(
		'The vertical position of the widget in px. This is the distance from the top of the parent widget, such as an area. If the widget has no parent widget, this is the distance from the top of the mural.',
	);
const MuralInputSchema_WidgetAiAttribution = z
	.object({
		aiUsed: z.literal(true).describe('Always `true` when present.'),
	})
	.strict()
	.describe(
		'Indicates that an AI marker was recorded for this widget because AI created or changed it. The field remains if a collaborator later edits the widget, and copies of the widget keep it. If the field is absent, no AI marker was recorded; this does not mean AI never created or changed the widget.',
	);
const MuralInputSchema_WidgetVisitorInfo = z
	.object({
		id: z.string().describe('Unique ID of the one-time visitor.').optional(),
		alias: z.string().describe('Alias of the one-time visitor.').optional(),
	})
	.strict();
const MuralInputSchema_WidgetHidden = z
	.boolean()
	.describe(
		'If true, the widget is hidden from non-facilitators. Applies only when the widget is in the outline.\n',
	);
const MuralInputSchema_WidgetHideEditor = z
	.boolean()
	.describe(
		'If true, the name of the collaborator who updated the widget is not recorded (because Private Mode is enabled).',
	);
const MuralInputSchema_WidgetHideOwner = z
	.boolean()
	.describe(
		'If true, the name of the collaborator who created the widget is not recorded (because Private Mode is enabled).',
	);
const MuralInputSchema_WidgetInstruction = z
	.string()
	.describe(
		'The instructions for a section of the outline. This text can only be added and modified by a facilitator.',
	);
const MuralInputSchema_WidgetLocked = z
	.boolean()
	.describe(
		'If true, the widget is locked and cannot be updated by a non-facilitator. Any collaborator can unlock a locked widget.',
	);
const MuralInputSchema_WidgetLockedByFacilitator = z
	.boolean()
	.describe(
		'If true, the widget is locked by a facilitator. Only a facilitator can unlock it.',
	);
const MuralInputSchema_WidgetParentId = z
	.string()
	.describe('The ID of the area widget that contains the widget.');
const MuralInputSchema_WidgetPresentationIndex = z
	.number()
	.describe('The list order of the widget in the outline.');
const MuralInputSchema_WidgetTitleFontSize = z
	.number()
	.min(1)
	.describe('The font size of the title of the widget.');
const MuralInputSchema_WidgetLayout = z
	.union([z.literal('free'), z.literal('column'), z.literal('row')])
	.describe('The area layout type.');
const MuralInputSchema_WidgetShowTitle = z
	.boolean()
	.describe('If true, the title is displayed.');
const MuralInputSchema_WidgetArrowType = z
	.union([z.literal('straight'), z.literal('curved'), z.literal('orthogonal')])
	.describe('The type of the arrow line.');
const MuralInputSchema_WidgetArrowTip = z
	.union([z.literal('no tip'), z.literal('single'), z.literal('double')])
	.describe('The type of the arrow tip.');
const MuralInputSchema_WidgetStackable = z
	.boolean()
	.describe('If true, the widget is stackable.');
const MuralInputSchema_WidgetPoints = z
	.array(
		z
			.object({
				x: z.number().optional(),
				y: z.number().optional(),
			})
			.strict()
			.describe('An array containing objects with x and y coordinates.'),
	)
	.min(2);
const MuralInputSchema_WidgetStartRefId = z
	.string()
	.describe('The ID of the widget that the start point is connected to.');
const MuralInputSchema_WidgetEndRefId = z
	.string()
	.describe('The ID of the widget that the end point is connected to.');
const MuralInputSchema_TextFont = z
	.union([
		z.literal('adelle'),
		z.literal('blambot-casual'),
		z.literal('blambot-pro'),
		z.literal('lint-mccree'),
		z.literal('marker-felt'),
		z.literal('museo-slab'),
		z.literal('proxima-nova'),
		z.literal('shark-water'),
	])
	.describe('Font-family of the text.');
const MuralInputSchema_WidgetTitle = z
	.string()
	.describe('The title of the widget in the outline.');
const MuralInputSchema_WidgetCommentMessage = z
	.string()
	.describe('The message text of the comment widget.');
const MuralInputSchema_Hyperlink = z.string().url().min(0).max(1024);
const MuralInputSchema_WidgetTextHtmlText = z
	.string()
	.describe(
		'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item. \\\nWhen set, the `htmlText` property takes priority over the `text` property. \\\nWhen using htmlText, the inline HTML tags override style properties such as bold, italic, strike, and underline.\n',
	);
const MuralInputSchema_WidgetStrokeSize = z.number().min(1).max(7);
const MuralInputSchema_Bold = z.boolean().describe('If true, text is bold.');
const MuralInputSchema_Italic = z
	.boolean()
	.describe('If true, text is italic.');
const MuralInputSchema_Underline = z
	.boolean()
	.describe('If true, text is underlined.');
const MuralInputSchema_Strike = z
	.boolean()
	.describe('If true, text is striked.');
const MuralInputSchema_TextAlign = z
	.union([z.literal('left'), z.literal('center'), z.literal('right')])
	.describe('The alignment of the text.');
const MuralInputSchema_WidgetText = z
	.string()
	.describe('The text in the widget.');
const MuralInputSchema_HyperlinkTitle = z.string();
const MuralInputSchema_WidgetTags = z
	.array(z.string())
	.describe('Unique identifiers of the tags in the widget.');
const MuralInputSchema_RequestBodyUpdateTimer = z
	.object({
		delta: z
			.number()
			.describe('Add +/- extra time to the running timer in seconds.')
			.optional(),
		paused: z.boolean().describe('If true, the timer will pause.').optional(),
		soundEnabled: z
			.boolean()
			.describe('If true, the timer will play a sound when it ends.')
			.optional(),
	})
	.strict();
const MuralInputSchema_WidgetHeight = z
	.number()
	.describe('The height of the widget in px.');
const MuralInputSchema_WidgetStackingOrder = z
	.number()
	.describe('The z-index stacking order of the widget.');
const MuralInputSchema_WidgetStrokeWidth = z
	.number()
	.min(1)
	.max(7)
	.describe('The stroke width of the widget.');
const MuralInputSchema_WidgetWidth = z
	.number()
	.describe('The width of the widget in px.');
const MuralInputSchema_WidgetRotation = z
	.number()
	.min(0)
	.lt(360)
	.describe('The angle of widget rotation in degrees.');
const MuralInputSchema_WidgetFileHeight = z
	.number()
	.describe(
		'The height of the widget in px. This value will be overwritten if the file has a preview from which the final value will be extracted.',
	);
const MuralInputSchema_WidgetFileName = z
	.string()
	.describe('The name of the file.');
const MuralInputSchema_WidgetFileTitle = z
	.string()
	.describe('The title in the file widget and in the outline.');
const MuralInputSchema_WidgetFileWidth = z
	.number()
	.describe(
		'The width of the widget in px. This value will be overwritten if the file has a preview from which the final value will be extracted.',
	);
const MuralInputSchema_RequestBodyStartVotingSession = z
	.object({
		title: z.string().describe('The title of the voting session.'),
		numberOfVotes: z
			.number()
			.min(1)
			.max(100)
			.describe('The number of votes allowed in the session.'),
		widgetTypes: z
			.array(
				z.union([
					z.literal('area'),
					z.literal('file'),
					z.literal('icon'),
					z.literal('image'),
					z.literal('shape'),
					z.literal('sticky'),
					z.literal('textbox'),
				]),
			)
			.describe('The types of widgets that can be voted on in this session.')
			.optional(),
		anyoneCanEnd: z
			.boolean()
			.describe('If true, anyone can end the voting session.')
			.optional(),
		area: z
			.object({
				top: z.number().describe('The top coordinate of the area.'),
				left: z.number().describe('The left coordinate of the area.'),
				width: z.number().describe('The width of the area.'),
				height: z.number().describe('The height of the area.'),
			})
			.strict()
			.describe(
				'The area on the mural where the voting session will take place.',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_WidgetBorder = z
	.boolean()
	.describe('If true, a black border is displayed around the widget.');
const MuralInputSchema_WidgetCaption = z
	.string()
	.describe('The caption and outline title of the image widget.');
const MuralInputSchema_WidgetDescription = z
	.string()
	.describe('The caption description text of the image widget.');
const MuralInputSchema_WidgetImageName = z
	.string()
	.describe(
		'The name of the image. The allowed image formats are: bmp, ico, gif, jpeg, jpg, png, webp.',
	);
const MuralInputSchema_WidgetShowCaption = z
	.boolean()
	.describe('When true, captions will be displayed for the image widget.');
const MuralInputSchema_TextOrientation = z
	.union([
		z.literal('horizontal'),
		z.literal('vertical-left'),
		z.literal('vertical-right'),
	])
	.describe('The orientation of the text content.');
const MuralInputSchema_VerticalAlign = z
	.union([z.literal('top'), z.literal('middle'), z.literal('bottom')])
	.describe('The vertical alignment of the text.');
const MuralInputSchema_WidgetHtmlText = z
	.string()
	.describe(
		'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<span style=”color: #000000”></span>` - color of the text in the widget.\n',
	);
const MuralInputSchema_WidgetCommentResolved = z
	.boolean()
	.describe('If true, the comment is marked as resolved.');
const MuralInputSchema_WidgetCommentReferenceWidgetId = z
	.string()
	.describe(
		'The ID of the reference widget the comment widget is associated with.',
	);
const MuralInputSchema_WidgetCommentReplies = z.array(
	z.string().describe('The text of new replies.'),
);
const MuralInputSchema_BaseEntity = z
	.object({
		id: z.string(),
	})
	.strict();
const MuralInputSchema_MuralMemberPermissions = z
	.object({
		owner: z
			.boolean()
			.describe('When true, the user is the owner of the mural.\n')
			.optional(),
		facilitator: z
			.boolean()
			.describe('When true, the user is the facilitator of the mural.\n')
			.optional(),
	})
	.strict();
const MuralInputSchema_UpdateMuralMemberPermissions = z
	.object({
		owner: z
			.boolean()
			.describe('A flag to make a member an owner of the mural.')
			.optional(),
		facilitator: z
			.boolean()
			.describe('A flag to make a member a facilitator of the mural.\n')
			.optional(),
		roleId: z
			.union([
				z.literal('mural#admin'),
				z.literal('mural#facilitator'),
				z.literal('mural#editor'),
				z.literal('mural#viewer'),
			])
			.describe(
				'The mural role to assign. Mutually exclusive with the legacy permission flags.\n',
			)
			.optional(),
	})
	.strict()
	.describe(
		'Permissions for a single mural member. Provide either `roleId` or the legacy permission flags (`owner`, `facilitator`) — never both. A request that combines them is rejected with `INVALID_ROLE_PERMISSION_MIX`, and in a workspace where role-based access control is enabled a request that only carries the legacy flags is rejected with `ROLE_BASED_PERMISSIONS_REQUIRED`.\n',
	);
const MuralInputSchema_MuralInvitation = z
	.object({
		editPermission: z
			.union([z.literal('view'), z.literal('edit')])
			.describe('The edit permissions for the invited user.')
			.optional(),
		email: z
			.string()
			.describe('The email address of the invited user.')
			.optional(),
		username: z
			.string()
			.describe('The username of the invited user.')
			.optional(),
	})
	.strict();
const MuralInputSchema_MuralInvitationResult = z
	.object({
		email: z.string().describe("User's email."),
		refCode: z.string().describe("The mural's invitation code.").optional(),
		rejected: z
			.boolean()
			.describe('When true, the invitation process was rejected.')
			.optional(),
		reason: z.string().describe('Reason for the rejection.').optional(),
		username: z
			.string()
			.describe('Returned when the user is added as member or guest.')
			.optional(),
	})
	.strict();
const MuralInputSchema_RemoveUsers = z
	.object({
		emails: z
			.array(z.string())
			.describe("The array of users' emails to be removed.")
			.optional(),
	})
	.strict();
const MuralInputSchema_RemoveUsersResult = z
	.object({
		email: z.string().describe("User's email."),
		rejected: z
			.boolean()
			.describe(
				'If true, the email deletion process was rejected; if false, the email deletion process was successful.',
			)
			.optional(),
		reason: z.string().describe('Reason for the rejection.').optional(),
	})
	.strict();
const MuralInputSchema_RoomInvitation = z
	.object({
		email: z
			.string()
			.describe('The email address of the invited user.')
			.optional(),
		username: z
			.string()
			.describe('The username of the invited user.')
			.optional(),
	})
	.strict();
const MuralInputSchema_RoomInvitationResult = z
	.object({
		email: z.string().describe("User's email.").optional(),
		refCode: z.string().describe("The room's invitation code.").optional(),
		rejected: z
			.boolean()
			.describe('When true, the invitation process was rejected.')
			.optional(),
		reason: z.string().describe('Reason for the rejection.').optional(),
		username: z
			.string()
			.describe('Returned when the user is added as member or guest.')
			.optional(),
	})
	.strict();
const MuralInputSchema_CompanyId = z
	.string()
	.min(1)
	.max(50)
	.describe('ID of a company.');
const MuralInputSchema_CompanyName = z
	.string()
	.min(1)
	.max(50)
	.describe('Name of a company.');
const MuralInputSchema_WorkspaceInvitation = z
	.object({
		email: z.string().describe('The email address of the invited user.'),
	})
	.strict();
const MuralInputSchema_WorkspaceInvitationResult = z
	.object({
		email: z.string().describe('Email address of the invited user.').optional(),
		refCode: z
			.string()
			.describe('The unique invitation code for this workspace.')
			.optional(),
		rejected: z
			.boolean()
			.describe('When true, the invitation process failed.')
			.optional(),
		reason: z.string().describe('Reason for the rejection.').optional(),
		username: z
			.string()
			.describe(
				'Username that corresponds with the email address of the person invited.',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_RoomSharingSettings = z
	.object({
		link: z
			.string()
			.url()
			.describe(
				'Link that a member with an account can use to access a room.\n',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_UpdateRoom = z
	.object({
		description: z.string().describe('The description of the room.').optional(),
		favorite: z
			.boolean()
			.describe(
				'If true, the room will be set as a favorite for the currently authorized user.',
			)
			.optional(),
		name: z.string().describe('The name of the room.').optional(),
		type: z
			.union([z.literal('open'), z.literal('private')])
			.describe(
				'If a room is private, it can only be accessed by invitation. If a room is open, it can be accessed by collaborators who have access to the workspace this room is part of.',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateFolder = z
	.object({
		name: z.string().describe('The name of the folder.'),
		parentId: z
			.string()
			.describe("The UUID of the parent's folder.")
			.optional(),
	})
	.strict();
export type MuralInputShape_Folder = {
	children: Array<MuralInputShape_Folder>;
	id: string;
	name: string;
};
const MuralInputSchema_Folder: z.ZodType<MuralInputShape_Folder> = z
	.object({
		children: z
			.array(z.lazy(() => MuralInputSchema_Folder))
			.describe('Array of children folders.'),
		id: z.string().describe('The UUID of the folder.'),
		name: z.string().describe('The name of the folder.'),
	})
	.strict();
const MuralInputSchema_TemplateId = z
	.string()
	.min(1)
	.max(36)
	.describe('ID of a template.');
const MuralInputSchema_CreateMuralFromTemplate = z
	.object({
		title: z.string().describe('The title of the mural.\n'),
		roomId: z.number().describe('Unique identifier of a room.\n'),
		folderId: z.string().describe('Unique identifier of a folder.').optional(),
	})
	.strict();
const MuralInputSchema_WorkspaceName = z
	.string()
	.describe('Name of the workspace.');
const MuralInputSchema_WorkspaceSharingSettings = z
	.object({
		link: z
			.string()
			.url()
			.describe(
				'Link that a member with an account can use to access a workspace.\n',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_Datestring = z.string();
const MuralInputSchema_RequestBodyBaseMural = z
	.object({
		title: z.string().describe('The title of the mural.\n').optional(),
		roomId: MuralInputSchema_RoomId,
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the mural.',
		).optional(),
		folderId: MuralInputSchema_MuralFolderId.optional(),
		height: z.number().describe('The height of the mural in px.').optional(),
		infinite: MuralInputSchema_MuralInfinite.optional(),
		width: z.number().describe('The width of the mural in px.').optional(),
		visitorsSettings: z
			.object({
				expiresOn: MuralInputSchema_ExpiresOn.optional(),
			})
			.strict()
			.optional(),
		timerSoundTheme: z
			.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
			.describe('The timer sound theme for the mural.')
			.optional(),
		visitorAvatarTheme: z
			.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
			.describe('The visitor avatar theme for the mural.')
			.optional(),
	})
	.strict();
const MuralInputSchema_BaseMural = z
	.object({
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the mural.',
		).optional(),
		height: z
			.number()
			.int()
			.min(3000)
			.max(60000)
			.describe('Height of the mural in px.\n')
			.optional(),
		title: z.string().describe('The title of the mural.\n').optional(),
		roomId: MuralInputSchema_RoomId.describe(
			'The ID of the room containing the mural.\n',
		),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'The unique ID of the workspace containing the mural.\n',
		),
		width: z
			.number()
			.int()
			.min(3000)
			.max(60000)
			.describe('Width of the mural in px.\n')
			.optional(),
		timerSoundTheme: z
			.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
			.describe('The timer sound theme for the mural.')
			.optional(),
		visitorAvatarTheme: z
			.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
			.describe('The visitor avatar theme for the mural.')
			.optional(),
	})
	.strict();
const MuralInputSchema_BaseMuralVisitorSettings = z
	.object({
		visitors: MuralInputSchema_SharingPermissions,
		workspaceMembers: MuralInputSchema_SharingPermissions,
	})
	.strict();
const MuralInputSchema_MuralSharingSettings = z.intersection(
	MuralInputSchema_BaseMuralSharingSettings,
	z
		.object({
			link: z
				.string()
				.url()
				.describe(
					'Link that a member with an account can use to access a mural.\n',
				)
				.optional(),
		})
		.strict(),
);
const MuralInputSchema_UserInfo = z
	.object({
		firstName: z
			.string()
			.describe('First name of the collaborator.')
			.optional(),
		lastName: z.string().describe('Last name of the collaborator.').optional(),
		id: MuralInputSchema_UserId.optional(),
	})
	.strict();
const MuralInputSchema_UpdateMural = z
	.object({
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the mural.',
		).optional(),
		favorite: z
			.boolean()
			.describe(
				'A flag indicating that a mural is in the Favorite list for the logged in user.\n',
			)
			.optional(),
		folderId: MuralInputSchema_MuralFolderId.optional(),
		height: z
			.number()
			.int()
			.min(3000)
			.max(60000)
			.describe('Height of the mural in px.\n')
			.optional(),
		infinite: MuralInputSchema_MuralInfinite.optional(),
		width: z
			.number()
			.int()
			.min(3000)
			.max(60000)
			.describe('Width of the mural in px.\n')
			.optional(),
		title: z.string().describe('The title of the mural.\n').optional(),
		status: z
			.union([z.literal('active'), z.literal('archived')])
			.describe('The status of the mural.')
			.optional(),
		timerSoundTheme: z
			.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
			.describe('The timer sound theme for the mural.')
			.optional(),
		visitorAvatarTheme: z
			.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
			.describe('The visitor avatar theme for the mural.')
			.optional(),
		visitorsPermission: MuralInputSchema_SharingPermissions.optional(),
		workspaceMembersPermission: MuralInputSchema_SharingPermissions.optional(),
	})
	.strict();
const MuralInputSchema_MuralAccessInfo = z
	.object({
		visitors: MuralInputSchema_SharingPermissions,
		workspaceMembers: MuralInputSchema_SharingPermissions,
	})
	.strict();
const MuralInputSchema_DuplicateMural = z
	.object({
		roomId: z
			.number()
			.describe(
				'Unique identifier of the room where the mural will be created.\n',
			),
		folderId: z
			.string()
			.describe('Optional target folder where the mural will be created.\n')
			.optional(),
		infinite: MuralInputSchema_MuralInfinite.optional(),
		title: z.string().describe('The title of the mural.\n'),
	})
	.strict();
const MuralInputSchema_MuralExportUrl = z
	.object({
		createdOn: MuralInputSchema_Timestamp.describe(
			'Timestamp in milliseconds of the file creation.',
		).optional(),
		expireOn: MuralInputSchema_Timestamp.describe(
			'The Unix timestamp in milliseconds, after which the download link becomes invalid.',
		),
		exportId: z.string().describe('The ID of the export process.'),
		muralId: MuralInputSchema_MuralId.describe('Unique ID of the mural.'),
		url: z.string().describe('The URL where the file will be downloaded.'),
	})
	.strict();
const MuralInputSchema_PaginatedList = z.intersection(
	MuralInputSchema_List,
	z
		.object({
			next: z
				.string()
				.describe('The token to get the next page of items.')
				.optional(),
		})
		.strict(),
);
const MuralInputSchema_UserInfoBrief = z
	.object({
		firstName: z
			.string()
			.describe('First name of the collaborator.')
			.optional(),
		lastName: z.string().describe('Last name of the collaborator.').optional(),
		id: MuralInputSchema_UserId.optional(),
	})
	.strict();
const MuralInputSchema_FileAsset = z
	.object({
		name: z
			.string()
			.describe('The path of the workspace followed by the file name.'),
		url: z.string().describe('The URL where the file will be uploaded.'),
		headers: MuralInputSchema_FileAssetHeader,
	})
	.strict();
const MuralInputSchema_Tag = z
	.object({
		id: z.string().describe('The ID of the tag.'),
		text: z.string().describe('The text in the tag.'),
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the tag in hex with alpha format.',
		).optional(),
		borderColor: MuralInputSchema_Color.describe(
			'The border color of the tag in hex with alpha format.',
		).optional(),
		color: MuralInputSchema_Color.describe(
			'The text color of the tag in hex with alpha format.',
		).optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateTag = z
	.object({
		text: z.string().max(25).describe('The text in the tag.'),
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the tag in hex with alpha format.',
		).optional(),
		borderColor: MuralInputSchema_Color.describe(
			'The border color of the tag in hex with alpha format.',
		).optional(),
		color: MuralInputSchema_Color.describe(
			'The text color of the tag in hex with alpha format.',
		).optional(),
		widgets: z
			.array(
				z
					.object({
						id: z
							.string()
							.min(1)
							.max(36)
							.describe('The unique ID of the widget to add the new tag to.'),
						fontSize: MuralInputSchema_FontSize.optional(),
					})
					.strict(),
			)
			.describe('The widgets to add the new tag to.')
			.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateTag = z
	.object({
		text: z.string().max(25).describe('The text in the tag.').optional(),
		backgroundColor: MuralInputSchema_Color.describe(
			'The background color of the tag in hex with alpha format.',
		)
			.nullable()
			.optional(),
		borderColor: MuralInputSchema_Color.describe(
			'The border color of the tag in hex with alpha format.',
		)
			.nullable()
			.optional(),
		color: MuralInputSchema_Color.describe(
			'The text color of the tag in hex with alpha format.',
		)
			.nullable()
			.optional(),
	})
	.strict();
const MuralInputSchema_WidgetMemberInfo = z
	.object({
		id: MuralInputSchema_UserId.optional(),
		firstName: z
			.string()
			.describe('First name of the collaborator.')
			.optional(),
		lastName: z.string().describe('Last name of the collaborator.').optional(),
	})
	.strict();
const MuralInputSchema_ArrowLabel = z
	.object({
		format: z
			.object({
				color: MuralInputSchema_Color,
				fontFamily: MuralInputSchema_TextFont,
				bold: z
					.boolean()
					.describe('If true, the text of the label on the connector is bold.'),
				italic: z
					.boolean()
					.describe(
						'If true, the text of the label on the connector is italic.',
					),
				textAlign: z
					.union([z.literal('left'), z.literal('center'), z.literal('right')])
					.describe('The alignment of the text of the label on the connector.'),
				fontSize: z
					.number()
					.describe('The font size of the text of the label on the connector.'),
			})
			.strict(),
		labels: z
			.array(
				z
					.object({
						x: z
							.number()
							.describe(
								'The horizontal position of the label on the connector in px.',
							),
						y: z
							.number()
							.describe(
								'The vertical position of the label on the connector in px.',
							),
						height: z
							.number()
							.describe('The height of the label on the connector in px.'),
						width: z
							.number()
							.describe('The width of the label on the connector in px.'),
						text: z
							.string()
							.describe('The text of the label on the connector.'),
					})
					.strict(),
			)
			.describe('The array of labels.'),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateAreaWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		layout: MuralInputSchema_WidgetLayout.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		showTitle: MuralInputSchema_WidgetShowTitle.optional(),
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				borderColor: MuralInputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				).optional(),
				borderStyle: z
					.union([z.literal('solid'), z.literal('dotted')])
					.describe('The border style of the widget.')
					.optional(),
				borderWidth: MuralInputSchema_WidgetStrokeWidth.optional(),
				titleFontSize: MuralInputSchema_WidgetTitleFontSize.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateAreaWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		layout: MuralInputSchema_WidgetLayout.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				borderColor: MuralInputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				).optional(),
				borderStyle: z
					.union([
						z.literal('solid'),
						z.literal('dashed'),
						z.literal('dotted-spaced'),
						z.literal('dotted'),
					])
					.describe('The border style of the widget.')
					.optional(),
				borderWidth: MuralInputSchema_WidgetStrokeWidth.optional(),
				titleFontSize: MuralInputSchema_WidgetTitleFontSize.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		showTitle: MuralInputSchema_WidgetShowTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateFileWidget = z
	.object({
		height: MuralInputSchema_WidgetFileHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		name: MuralInputSchema_WidgetFileName,
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		title: MuralInputSchema_WidgetFileTitle.optional(),
		width: MuralInputSchema_WidgetFileWidth.optional(),
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateFileWidget = z
	.object({
		height: MuralInputSchema_WidgetFileHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		title: MuralInputSchema_WidgetFileTitle.optional(),
		width: MuralInputSchema_WidgetFileWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateImageWidget = z
	.object({
		border: MuralInputSchema_WidgetBorder.optional(),
		caption: MuralInputSchema_WidgetCaption.optional(),
		description: MuralInputSchema_WidgetDescription.optional(),
		height: MuralInputSchema_WidgetHeight,
		hidden: MuralInputSchema_WidgetHidden.optional(),
		hyperlink: MuralInputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		name: MuralInputSchema_WidgetImageName,
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		showCaption: MuralInputSchema_WidgetShowCaption.optional(),
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		width: MuralInputSchema_WidgetWidth,
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateImageWidget = z
	.object({
		border: MuralInputSchema_WidgetBorder.optional(),
		caption: MuralInputSchema_WidgetCaption.optional(),
		description: MuralInputSchema_WidgetDescription.optional(),
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		hyperlink: MuralInputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		showCaption: MuralInputSchema_WidgetShowCaption.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateShapeWidget = z
	.array(
		z
			.object({
				height: MuralInputSchema_WidgetHeight.optional(),
				hidden: MuralInputSchema_WidgetHidden.optional(),
				htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
				instruction: MuralInputSchema_WidgetInstruction.optional(),
				parentId: MuralInputSchema_WidgetParentId.optional(),
				presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
				rotation: MuralInputSchema_WidgetRotation.optional(),
				shape: z
					.union([
						z.literal('circle'),
						z.literal('diamond'),
						z.literal('hexagon'),
						z.literal('pentagon'),
						z.literal('square'),
						z.literal('triangle'),
						z.literal('arrow_down'),
						z.literal('arrow_left_right'),
						z.literal('arrow_left'),
						z.literal('arrow_right'),
						z.literal('arrow_top'),
						z.literal('badge'),
						z.literal('brace_left'),
						z.literal('brace_right'),
						z.literal('chonk_unicorn'),
						z.literal('cloud'),
						z.literal('connector'),
						z.literal('cross'),
						z.literal('data'),
						z.literal('database'),
						z.literal('decision'),
						z.literal('delay'),
						z.literal('direct_data'),
						z.literal('display'),
						z.literal('document'),
						z.literal('ellipse'),
						z.literal('end'),
						z.literal('hexagon_smart'),
						z.literal('internal_storage'),
						z.literal('manual_input'),
						z.literal('manual_loop'),
						z.literal('merge'),
						z.literal('multiple_documents'),
						z.literal('note_left'),
						z.literal('note_right'),
						z.literal('octagon'),
						z.literal('off_page_connector'),
						z.literal('or'),
						z.literal('papertape'),
						z.literal('pentagon_smart'),
						z.literal('porongo'),
						z.literal('predefined_process'),
						z.literal('preparation'),
						z.literal('process'),
						z.literal('rectangle'),
						z.literal('rhombus_smart'),
						z.literal('ribbon'),
						z.literal('right_triangle'),
						z.literal('rounded_square'),
						z.literal('simple_ribbon'),
						z.literal('speech_bubble_center'),
						z.literal('speech_bubble_left'),
						z.literal('speech_bubble_right'),
						z.literal('star'),
						z.literal('start'),
						z.literal('step'),
						z.literal('stored_data'),
						z.literal('summing_junction'),
						z.literal('teardrop_bubble'),
						z.literal('terminator'),
						z.literal('thinking_bubble_left'),
						z.literal('thinking_bubble_right'),
						z.literal('trapezoid'),
						z.literal('triangle_smart'),
					])
					.describe(
						'The shape of the shape widget.\nThe following shapes are deprecated:\n  - `circle` (legacy, use `ellipse`)\n  - `diamond` (legacy, use `rhombus_smart`)\n  - `hexagon` (legacy, use `hexagon_smart`)\n  - `pentagon` (legacy, use `pentagon_smart`)\n  - `square` (legacy, use `rectangle`)\n  - `triangle` (legacy, use `triangle_smart`)\n',
					),
				stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
				style: z
					.object({
						backgroundColor: MuralInputSchema_Color.describe(
							'The background color of the widget in hex with alpha format.',
						).optional(),
						borderColor: MuralInputSchema_Color.describe(
							'The border color of the widget in hex with alpha format.',
						).optional(),
						borderStyle: z
							.union([z.literal('solid'), z.literal('dotted')])
							.describe('The border style of the widget.')
							.optional(),
						borderWidth: MuralInputSchema_WidgetStrokeSize.describe(
							'The border width of the widget.',
						).optional(),
						fontColor: MuralInputSchema_Color.describe(
							'The font color of the widget.',
						).optional(),
					})
					.strict()
					.describe('Style properties of the widget.')
					.optional(),
				text: MuralInputSchema_WidgetText.optional(),
				title: MuralInputSchema_WidgetTitle.optional(),
				width: MuralInputSchema_WidgetWidth.optional(),
				x: MuralInputSchema_WidgetX,
				y: MuralInputSchema_WidgetY,
			})
			.strict(),
	)
	.describe('The array of shapes to be created.');
const MuralInputSchema_RequestBodyUpdateShapeWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				borderColor: MuralInputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				).optional(),
				borderStyle: z
					.union([z.literal('solid'), z.literal('dotted')])
					.describe('The border style of the widget.')
					.optional(),
				borderWidth: MuralInputSchema_WidgetStrokeSize.describe(
					'The border width of the widget.',
				).optional(),
				fontColor: MuralInputSchema_Color.describe(
					'The font color of the widget in hex with alpha format.',
				).optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralInputSchema_WidgetText.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateStickyNoteWidget = z
	.array(
		z
			.object({
				height: MuralInputSchema_WidgetHeight.optional(),
				hidden: MuralInputSchema_WidgetHidden.optional(),
				htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
				hyperlink: MuralInputSchema_Hyperlink.describe(
					'The URL used in the widget.',
				).optional(),
				hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
					'Text displayed on the hyperlink button.',
				).optional(),
				instruction: MuralInputSchema_WidgetInstruction.optional(),
				parentId: MuralInputSchema_WidgetParentId.optional(),
				presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
				rotation: MuralInputSchema_WidgetRotation.optional(),
				shape: z
					.union([z.literal('circle'), z.literal('rectangle')])
					.describe('The shape of the sticky note widget.'),
				style: z
					.object({
						backgroundColor: MuralInputSchema_Color.describe(
							'The background color of the widget in hex with alpha format.',
						).optional(),
						bold: MuralInputSchema_Bold.optional(),
						italic: MuralInputSchema_Italic.optional(),
						underline: MuralInputSchema_Underline.optional(),
						strike: MuralInputSchema_Strike.optional(),
						font: MuralInputSchema_TextFont.optional(),
						fontSize: MuralInputSchema_FontSize.optional(),
						textAlign: MuralInputSchema_TextAlign.optional(),
						border: MuralInputSchema_WidgetBorder.optional(),
					})
					.strict()
					.describe('Style properties of the widget.')
					.optional(),
				stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
				tags: MuralInputSchema_WidgetTags.optional(),
				text: MuralInputSchema_WidgetText.optional(),
				title: MuralInputSchema_WidgetTitle.optional(),
				width: MuralInputSchema_WidgetWidth.optional(),
				x: MuralInputSchema_WidgetX,
				y: MuralInputSchema_WidgetY,
			})
			.strict(),
	)
	.describe('The array of sticky notes to be created.');
const MuralInputSchema_RequestBodyUpdateStickyNoteWidget = z
	.object({
		htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		hyperlink: MuralInputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
			'Text displayed on the hyperlink button.',
		).optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				bold: MuralInputSchema_Bold.optional(),
				italic: MuralInputSchema_Italic.optional(),
				underline: MuralInputSchema_Underline.optional(),
				strike: MuralInputSchema_Strike.optional(),
				font: MuralInputSchema_TextFont.optional(),
				fontSize: MuralInputSchema_FontSize.optional(),
				textAlign: MuralInputSchema_TextAlign.optional(),
				border: MuralInputSchema_WidgetBorder.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		tags: MuralInputSchema_WidgetTags.optional(),
		text: MuralInputSchema_WidgetText.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateTableCellWidget = z
	.object({
		colSpan: z
			.number()
			.describe('Number of columns a cell can span.')
			.optional(),
		columnId: z.string().describe('The ID of the column.'),
		height: MuralInputSchema_WidgetHeight,
		rotation: MuralInputSchema_WidgetRotation.optional(),
		rowId: z.string().describe('The ID of the row.'),
		rowSpan: z.number().describe('Number of rows a cell can span.').optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The backgroud color of the cell in hex with alpha format.',
				).optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		textContent: z
			.object({
				fontFamily: MuralInputSchema_TextFont,
				fontSize: MuralInputSchema_FontSize,
				orientation: MuralInputSchema_TextOrientation,
				padding: z.number().describe('Padding of the text content.').optional(),
				text: z
					.string()
					.describe(
						'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item.\n',
					),
				textAlign: MuralInputSchema_TextAlign,
				verticalAlign: MuralInputSchema_VerticalAlign,
			})
			.strict()
			.nullable()
			.describe('textContent properties of the widget.')
			.optional(),
		width: MuralInputSchema_WidgetWidth,
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict();
const MuralInputSchema_RequestBodyCreateTitleWidget = z
	.array(
		z
			.object({
				height: MuralInputSchema_WidgetHeight.optional(),
				hidden: MuralInputSchema_WidgetHidden.optional(),
				hyperlink: MuralInputSchema_Hyperlink.describe(
					'The URL used in the widget.',
				).optional(),
				hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
					'Text displayed on the hyperlink button.',
				).optional(),
				instruction: MuralInputSchema_WidgetInstruction.optional(),
				parentId: MuralInputSchema_WidgetParentId.optional(),
				presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
				rotation: MuralInputSchema_WidgetRotation.optional(),
				stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
				style: z
					.object({
						backgroundColor: MuralInputSchema_Color.describe(
							'The background color of the widget in hex with alpha format.',
						).optional(),
						font: MuralInputSchema_TextFont.optional(),
						fontSize: MuralInputSchema_FontSize.optional(),
						textAlign: MuralInputSchema_TextAlign.optional(),
					})
					.strict()
					.describe('Style properties of the widget.')
					.optional(),
				text: MuralInputSchema_WidgetHtmlText.optional(),
				title: MuralInputSchema_WidgetTitle.optional(),
				width: MuralInputSchema_WidgetWidth.optional(),
				x: MuralInputSchema_WidgetX.optional(),
				y: MuralInputSchema_WidgetY.optional(),
			})
			.strict(),
	)
	.describe('The array of titles to be created.');
const MuralInputSchema_RequestBodyUpdateTitleWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		hyperlink: MuralInputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
			'Text displayed on the hyperlink button.',
		).optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				font: MuralInputSchema_TextFont.optional(),
				fontSize: MuralInputSchema_FontSize.optional(),
				textAlign: MuralInputSchema_TextAlign.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralInputSchema_WidgetText.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateTextboxWidget = z
	.array(
		z
			.object({
				height: MuralInputSchema_WidgetHeight.optional(),
				hidden: MuralInputSchema_WidgetHidden.optional(),
				hyperlink: MuralInputSchema_Hyperlink.describe(
					'The URL used in the widget.',
				).optional(),
				hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
					'Text displayed on the hyperlink button.',
				).optional(),
				instruction: MuralInputSchema_WidgetInstruction.optional(),
				parentId: MuralInputSchema_WidgetParentId.optional(),
				presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
				rotation: MuralInputSchema_WidgetRotation.optional(),
				stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
				style: z
					.object({
						backgroundColor: MuralInputSchema_Color.describe(
							'The background color of the widget in hex with alpha format.',
						).optional(),
						font: MuralInputSchema_TextFont.optional(),
						fontSize: MuralInputSchema_FontSize.optional(),
						textAlign: MuralInputSchema_TextAlign.optional(),
					})
					.strict()
					.describe('Style properties of the widget.')
					.optional(),
				text: MuralInputSchema_WidgetHtmlText.optional(),
				title: MuralInputSchema_WidgetTitle.optional(),
				width: MuralInputSchema_WidgetWidth.optional(),
				x: MuralInputSchema_WidgetX.optional(),
				y: MuralInputSchema_WidgetY.optional(),
			})
			.strict(),
	)
	.describe('The array of text boxes to be created.');
const MuralInputSchema_RequestBodyUpdateTextboxWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		hyperlink: MuralInputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
			'Text displayed on the hyperlink button.',
		).optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		style: z
			.object({
				backgroundColor: MuralInputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				font: MuralInputSchema_TextFont.optional(),
				fontSize: MuralInputSchema_FontSize.optional(),
				textAlign: MuralInputSchema_TextAlign.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralInputSchema_WidgetText.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateCommentWidget = z
	.object({
		resolved: MuralInputSchema_WidgetCommentResolved.optional(),
		referenceWidgetId:
			MuralInputSchema_WidgetCommentReferenceWidgetId.optional(),
		message: MuralInputSchema_WidgetCommentMessage,
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateCommentWidget = z
	.object({
		resolved: MuralInputSchema_WidgetCommentResolved.optional(),
		referenceWidgetId:
			MuralInputSchema_WidgetCommentReferenceWidgetId.optional(),
		message: MuralInputSchema_WidgetCommentMessage.optional(),
		replies: MuralInputSchema_WidgetCommentReplies.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_BaseMemberOrGuest = z.intersection(
	MuralInputSchema_BaseEntity,
	z
		.object({
			id: MuralInputSchema_UserId.optional(),
			email: z.string().email().describe("The member's email.").optional(),
			avatar: z
				.string()
				.url()
				.describe('The URL for the avatar of the member.'),
			firstName: z.string().describe('The first name of the member.'),
			lastName: z.string().describe('The last name of the member.'),
		})
		.strict(),
);
const MuralInputSchema_InviteUsersToMural = z
	.object({
		message: z
			.string()
			.describe('The custom message to be sent in the email invitation.')
			.optional(),
		invitations: z
			.array(MuralInputSchema_MuralInvitation)
			.describe('Array of invitations'),
		sendEmail: z
			.boolean()
			.describe(
				'Indicates if the invitation will or will not be emailed. Default value is true.',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_RemoveUsersResponse = z
	.object({
		value: z
			.array(MuralInputSchema_RemoveUsersResult)
			.describe('Array of resolved/rejected emails')
			.optional(),
	})
	.strict();
const MuralInputSchema_UpdateRoomMemberPermissions = z
	.object({
		createMurals: z
			.boolean()
			.describe('A flag to allow a member to create murals.')
			.optional(),
		duplicateRoom: z
			.boolean()
			.describe('A flag to allow a member to duplicate the room.')
			.optional(),
		inviteOthers: z
			.boolean()
			.describe('A flag to allow a member to invite other users to the room.')
			.optional(),
		owner: z
			.boolean()
			.describe('A flag to make a member an admin of the room.')
			.optional(),
		roleId: z
			.union([
				z.literal('room#admin'),
				z.literal('room#editor'),
				z.literal('room#viewer'),
			])
			.describe(
				'The room role to assign. Mutually exclusive with the legacy permission flags.\n',
			)
			.optional(),
		username: MuralInputSchema_UserId.optional(),
		refCode: z
			.string()
			.describe(
				"The room's invitation code in case the invitation is still pending.",
			)
			.optional(),
	})
	.strict()
	.describe(
		'Permissions for a single room member or pending invitation. Provide either `roleId` or the legacy permission flags (`createMurals`, `duplicateRoom`, `inviteOthers`, `owner`) — never both. A request that combines them is rejected with `INVALID_ROLE_PERMISSION_MIX`, and in a workspace where role-based access control is enabled a request that only carries the legacy flags is rejected with `ROLE_BASED_PERMISSIONS_REQUIRED`.\n',
	);
const MuralInputSchema_InviteUsersToRoom = z
	.object({
		message: z
			.string()
			.describe('The custom message to be sent in the email invitation.')
			.optional(),
		invitations: z
			.array(MuralInputSchema_RoomInvitation)
			.describe('Array of invitations'),
		sendEmail: z
			.boolean()
			.describe(
				'Indicates if the invitation will or will not be emailed. Default value is true.',
			)
			.optional(),
	})
	.strict();
const MuralInputSchema_InviteUsersToWorkspace = z
	.object({
		message: z
			.string()
			.describe('The custom message to be sent in the email invitation.')
			.optional(),
		invitations: z
			.array(MuralInputSchema_WorkspaceInvitation)
			.describe(
				"A list of invitations, each containing the invitee's email and an 'invite as guest' flag.",
			),
	})
	.strict();
const MuralInputSchema_CreateRoom = z
	.object({
		confidential: z
			.boolean()
			.describe(
				'When true, the room will be marked as confidential. A share link cannot be\ngenerated for confidential rooms. Confidential rooms are for enterprise customers only.\n',
			)
			.optional(),
		description: z.string().describe('The description of the room.').optional(),
		name: z.string().describe('The name of the room.'),
		type: z
			.union([z.literal('open'), z.literal('private')])
			.describe(
				"When set to 'open', any member of a workspace may join the room.\nWhen set to 'private', only members that are invited may join the room.\n",
			),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'Unique identifier of the Workspace',
		),
	})
	.strict();
const MuralInputSchema_BaseTemplate = z
	.object({
		id: MuralInputSchema_TemplateId.describe(
			'Unique identifier of the template.',
		).optional(),
		name: z.string().describe('The name of the template.'),
		description: z
			.string()
			.describe('The description of the template.')
			.optional(),
		createdOn: MuralInputSchema_Timestamp.optional(),
		createdBy: MuralInputSchema_UserId.optional(),
		updatedBy: MuralInputSchema_UserId.optional(),
		updatedOn: MuralInputSchema_Timestamp.optional(),
		type: z
			.union([z.literal('default'), z.literal('custom')])
			.describe(
				'Default templates are created by MURAL and are available in all workspaces.\nCustom templates are created by workspace members and are only available in the workspace they were created in.\n',
			),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'Unique ID of the workspace.',
		),
		thumbUrl: z
			.string()
			.url()
			.describe(
				'A link pointing to the thumbnail for a template. This thumbnail may be blank while it is being created.\n',
			)
			.optional(),
		viewLink: z
			.string()
			.url()
			.describe('A link to open a template in MURAL.')
			.optional(),
	})
	.strict();
const MuralInputSchema_CreateTemplateFromMural = z
	.object({
		title: z.string().describe('The title of the mural.\n'),
		muralId: MuralInputSchema_MuralId.describe('Unique ID of the mural.'),
		description: z
			.string()
			.describe('The description of the template.')
			.optional(),
	})
	.strict();
const MuralInputSchema_WorkspaceBrief = z
	.object({
		id: MuralInputSchema_WorkspaceId,
		name: MuralInputSchema_WorkspaceName,
		description: z.string().describe('Description of the workspace.'),
		sharingSettings: MuralInputSchema_WorkspaceSharingSettings,
		locked: z.boolean().describe('When true, the workspace is locked.'),
		suspended: z
			.boolean()
			.describe('When true, the workspace has beeen suspended.'),
		companyId: MuralInputSchema_CompanyId.describe(
			'Unique ID of the company.',
		).optional(),
		createdOn: MuralInputSchema_Timestamp.describe(
			'Timestamp in milliseconds of the workspace creation.',
		),
		trialEnds: MuralInputSchema_Datestring.describe(
			'Date on which the trial ended. Formatted as YYYY-MM-DD.',
		).optional(),
		trialExtended: z
			.boolean()
			.describe('When true, the trial has been extended.')
			.optional(),
	})
	.strict();
const MuralInputSchema_MuralSummary = z
	.object({
		id: MuralInputSchema_MuralId.describe('Unique ID of the mural.'),
		roomId: MuralInputSchema_RoomId.describe(
			'The ID of the room containing the mural.\n',
		),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'The unique ID of the workspace containing the mural.\n',
		),
		workspaceName: MuralInputSchema_WorkspaceName,
		createdBy: MuralInputSchema_UserId.optional(),
		createdOn: MuralInputSchema_Timestamp,
		updatedBy: MuralInputSchema_UserId,
		status: z
			.union([z.literal('active'), z.literal('archived')])
			.describe(
				"Whether the current mural has been 'archived' or if it is 'active'.\n",
			),
		thumbnailUrl: z
			.string()
			.url()
			.describe('A link pointing to the thumbnail for a mural.\n')
			.optional(),
		title: z
			.string()
			.describe(
				'The title of the mural. The API returns blank titles as "". In the MURAL UI, blank titles display as "Untitled".\n',
			),
		viewLink: z.string().url().describe('A link to open the mural.'),
	})
	.strict();
const MuralInputSchema_RoomSummary = z
	.object({
		id: MuralInputSchema_RoomId.describe('Unique ID of the room.').optional(),
		name: z.string().describe('Name of the room.'),
		description: z.string().describe('Description of the room.'),
		type: z
			.union([z.literal('open'), z.literal('private')])
			.describe(
				'A room can either be open (anyone can join) or private (by invitation only).',
			),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'Unique ID of the workspace the room belongs to.',
		),
	})
	.strict();
const MuralInputSchema_TemplateSummary = z
	.object({
		id: MuralInputSchema_TemplateId.describe('The unique ID of the template.'),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'The unique ID of the workspace containing the template.\n',
		),
		createdOn: MuralInputSchema_Timestamp,
		thumbUrl: z
			.string()
			.url()
			.describe('A link pointing to the thumbnail for a template.\n'),
		viewLink: z.string().url().describe('A link to open a template in MURAL.'),
		type: z
			.union([z.literal('custom'), z.literal('default')])
			.describe(
				'The type of the template.\nDefault templates are created by MURAL and are available in all workspaces.\nCustom templates are created by workspace members and are only available in the workspace they were created in.\n',
			),
		name: z.string().describe('The name of the template.\n'),
	})
	.strict();
const MuralInputSchema_MuralVisitorSettings = z.intersection(
	MuralInputSchema_BaseMuralVisitorSettings,
	z
		.object({
			link: z
				.string()
				.url()
				.describe('Link that a visitor can use to access a mural.')
				.optional(),
			expiresOn: MuralInputSchema_ExpiresOn.optional(),
		})
		.strict(),
);
const MuralInputSchema_UpdateMuralVisitorSettings = z.intersection(
	MuralInputSchema_BaseMuralVisitorSettings,
	z
		.object({
			expiresOn: MuralInputSchema_ExpiresOn.optional(),
			password: z
				.string()
				.describe('Password to access murals shared via visitor link.\n')
				.optional(),
		})
		.strict(),
);
const MuralInputSchema_BaseWidget = z
	.object({
		id: MuralInputSchema_WidgetId,
		height: z.number().describe('The height of the widget in px.').optional(),
		width: z.number().describe('The width of the widget in px.'),
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
		aiAttribution: MuralInputSchema_WidgetAiAttribution.optional(),
		invisible: z
			.boolean()
			.describe(
				'Indicates whether the widget is invisible, defaults to `false`.',
			)
			.optional(),
		contentEditedOn: MuralInputSchema_Timestamp.optional(),
		contentEditedBy: z
			.union([
				MuralInputSchema_WidgetMemberInfo,
				MuralInputSchema_WidgetVisitorInfo,
			])
			.describe('The collaborator who last edited content on the widget.')
			.optional(),
		createdOn: MuralInputSchema_Timestamp,
		createdBy: z
			.union([
				MuralInputSchema_WidgetMemberInfo,
				MuralInputSchema_WidgetVisitorInfo,
			])
			.describe('The collaborator who created the widget.'),
		updatedOn: MuralInputSchema_Timestamp.optional(),
		updatedBy: z
			.union([
				MuralInputSchema_WidgetMemberInfo,
				MuralInputSchema_WidgetVisitorInfo,
			])
			.describe('The collaborator who last updated the widget.')
			.optional(),
		rotation: z.number().describe('The angle of widget rotation, in degrees.'),
		stackingOrder: z
			.number()
			.describe('The z-index stacking order of the widget.'),
		hidden: MuralInputSchema_WidgetHidden,
		hideEditor: MuralInputSchema_WidgetHideEditor,
		hideOwner: MuralInputSchema_WidgetHideOwner,
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		locked: MuralInputSchema_WidgetLocked,
		lockedByFacilitator: MuralInputSchema_WidgetLockedByFacilitator,
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		viewLink: z
			.string()
			.url()
			.describe('A link to open the mural to the widget.'),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateArrowWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight,
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		arrowType: MuralInputSchema_WidgetArrowType.optional(),
		endRefId: MuralInputSchema_WidgetEndRefId.optional(),
		label: MuralInputSchema_ArrowLabel.optional(),
		points: MuralInputSchema_WidgetPoints,
		rotation: MuralInputSchema_WidgetRotation.optional(),
		stackable: MuralInputSchema_WidgetStackable.optional(),
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		startRefId: MuralInputSchema_WidgetStartRefId.optional(),
		style: z
			.object({
				strokeColor: MuralInputSchema_Color.describe(
					'The stroke color of the connector.',
				).optional(),
				strokeStyle: z
					.union([
						z.literal('solid'),
						z.literal('dashed'),
						z.literal('dotted-spaced'),
						z.literal('dotted'),
					])
					.describe('The stroke style of the connector.')
					.optional(),
				strokeWidth: MuralInputSchema_WidgetStrokeWidth.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		tip: MuralInputSchema_WidgetArrowTip.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth,
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict();
const MuralInputSchema_RequestBodyUpdateArrowWidget = z
	.object({
		height: MuralInputSchema_WidgetHeight.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		arrowType: MuralInputSchema_WidgetArrowType.optional(),
		endRefId: MuralInputSchema_WidgetEndRefId.optional(),
		label: MuralInputSchema_ArrowLabel.optional(),
		points: MuralInputSchema_WidgetPoints.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		stackable: MuralInputSchema_WidgetStackable.optional(),
		startRefId: MuralInputSchema_WidgetStartRefId.optional(),
		style: z
			.object({
				strokeColor: MuralInputSchema_Color.describe(
					'The stroke color of the connector.',
				).optional(),
				strokeStyle: z
					.union([
						z.literal('solid'),
						z.literal('dashed'),
						z.literal('dotted-spaced'),
						z.literal('dotted'),
					])
					.describe('The stroke style of the connector.')
					.optional(),
				strokeWidth: MuralInputSchema_WidgetStrokeWidth.optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		tip: MuralInputSchema_WidgetArrowTip.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX.optional(),
		y: MuralInputSchema_WidgetY.optional(),
	})
	.strict();
const MuralInputSchema_RequestBodyCreateTableWidget = z
	.object({
		autoResize: z
			.boolean()
			.describe(
				'If true, the widget will automatically resize to fit its content.',
			)
			.optional(),
		cells: z
			.array(MuralInputSchema_RequestBodyCreateTableCellWidget)
			.describe('The array of table cells.'),
		columns: z
			.array(
				z
					.object({
						columnId: z.string().describe('The ID of the column.'),
						width: z.number().describe('The width of the column.'),
					})
					.strict(),
			)
			.describe('The array of columns definition.'),
		height: MuralInputSchema_WidgetHeight.optional(),
		hidden: MuralInputSchema_WidgetHidden.optional(),
		instruction: MuralInputSchema_WidgetInstruction.optional(),
		parentId: MuralInputSchema_WidgetParentId.optional(),
		presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralInputSchema_WidgetRotation.optional(),
		rows: z
			.array(
				z
					.object({
						height: z.number().describe('The height of the row.'),
						minHeight: z
							.number()
							.describe('The min height of the row.')
							.optional(),
						rowId: z.string().describe('The ID of the row.'),
					})
					.strict(),
			)
			.describe('The array of rows definition.'),
		stackingOrder: MuralInputSchema_WidgetStackingOrder.optional(),
		style: z
			.object({
				borderColor: MuralInputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				).optional(),
				borderWidth: z.number().optional(),
			})
			.strict()
			.describe('Style properties of the widget.')
			.optional(),
		title: MuralInputSchema_WidgetTitle.optional(),
		width: MuralInputSchema_WidgetWidth.optional(),
		x: MuralInputSchema_WidgetX,
		y: MuralInputSchema_WidgetY,
	})
	.strict()
	.describe('The table to be created.');
const MuralInputSchema_Member = z.intersection(
	MuralInputSchema_BaseMemberOrGuest,
	z
		.object({
			type: z.literal('member').optional(),
		})
		.strict(),
);
const MuralInputSchema_Guest = z.intersection(
	MuralInputSchema_BaseMemberOrGuest,
	z
		.object({
			type: z.literal('guest').optional(),
		})
		.strict(),
);
const MuralInputSchema_UpdateRoomMembersPermissions = z
	.object({
		members: z
			.array(MuralInputSchema_UpdateRoomMemberPermissions)
			.describe('Array of member permissions.')
			.optional(),
	})
	.strict();
const MuralInputSchema_MeResponse = z.intersection(
	MuralInputSchema_BaseMemberOrGuest,
	z
		.object({
			createdOn: MuralInputSchema_Timestamp.optional(),
			companyId: MuralInputSchema_CompanyId.describe(
				'The unique identifier of the company the member belongs to.',
			).optional(),
			companyName: MuralInputSchema_CompanyName.describe(
				'The name of the company the member belongs to.',
			).optional(),
			type: z.literal('member').optional(),
			lastActiveWorkspace: z
				.string()
				.min(5)
				.max(34)
				.describe('ID of a workspace.')
				.optional(),
		})
		.strict(),
);
const MuralInputSchema_BaseRoom = z
	.object({
		id: MuralInputSchema_RoomId.describe('Unique ID of the room.').optional(),
		name: z.string().describe('Name of the room.'),
		description: z.string().describe('Description of the room.'),
		favorite: z
			.boolean()
			.describe('When true, the room has been marked as a favorite.')
			.optional(),
		createdOn: MuralInputSchema_Timestamp.describe(
			'Timestamp in milliseconds of the room creation.',
		),
		createdBy: MuralInputSchema_UserInfo.describe(
			'Member information for the creator of the room.',
		),
		updatedBy: MuralInputSchema_UserInfo.describe(
			'Collaborator information for the last user that made a change to the room.',
		),
		updatedOn: MuralInputSchema_Timestamp.describe(
			'Timestamp in milliseconds of the last room update.',
		),
		type: z
			.union([z.literal('open'), z.literal('private')])
			.describe('Whether anyone can join the room or not.'),
		confidential: z
			.boolean()
			.describe(
				'When true, the room is confidential. Confidential product feature is for enterprise clients only. A share link cannot be generated for confidential rooms.\n',
			),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'Unique ID of the workspace the room belongs to.',
		),
		isMember: z
			.boolean()
			.describe('When true, the user is a member of the room.'),
	})
	.strict();
const MuralInputSchema_TemplateDefault = MuralInputSchema_BaseTemplate;
const MuralInputSchema_TemplateCustom = z.intersection(
	MuralInputSchema_BaseTemplate,
	z
		.object({
			muralId: MuralInputSchema_MuralId.describe(
				'Unique ID of the mural.',
			).optional(),
			type: z.literal('custom').optional(),
		})
		.strict(),
);
const MuralInputSchema_Workspace = z.intersection(
	MuralInputSchema_WorkspaceBrief,
	z
		.object({
			createdBy: MuralInputSchema_UserInfo.describe(
				'Member information about the creator of the workspace.',
			).optional(),
		})
		.strict(),
);
const MuralInputSchema_Mural = z.intersection(
	MuralInputSchema_BaseMural,
	z
		.object({
			id: MuralInputSchema_MuralId.describe('Unique ID of the mural.'),
			visitorsSettings: MuralInputSchema_MuralVisitorSettings.optional(),
			sharingSettings: MuralInputSchema_MuralSharingSettings.optional(),
			createdOn: MuralInputSchema_Timestamp,
			createdBy: MuralInputSchema_UserInfo.optional(),
			folderId: MuralInputSchema_MuralFolderId.optional(),
			updatedOn: MuralInputSchema_Timestamp.describe(
				"The last time the mural was updated in milliseconds. If no change,\nthis will be the same value as 'createdOn'.\n",
			),
			updatedBy: MuralInputSchema_UserInfo.describe(
				'The last collaborator who updated the mural.\n',
			).optional(),
			thumbnailUrl: z
				.string()
				.url()
				.describe(
					'A URL pointing to the latest thumbnail generated for this Mural. By default,\nit points to our generic BLANK thumbnail.\n',
				)
				.optional(),
			embedLink: z
				.string()
				.describe(
					'A URL pointing to the mural that can be embedded in a blog or any public web page\n',
				)
				.optional(),
			favorite: z
				.boolean()
				.describe(
					'When true, this indicates that the mural is in the Favorite list for the currently authenticated user.\n',
				)
				.optional(),
			infinite: MuralInputSchema_MuralInfinite.optional(),
			state: z
				.string()
				.describe('Value used to authorize anonymous visitors.\n')
				.optional(),
			status: z
				.union([z.literal('active'), z.literal('archived')])
				.describe(
					"Whether the current mural has been 'archived' or if it is 'active'.\n",
				),
			viewOnly: z
				.boolean()
				.describe(
					'When true, the mural is in view-only mode and collaborators cannot edit content.\n',
				)
				.optional(),
		})
		.strict(),
);
const MuralInputSchema_MuralBrief = z
	.object({
		id: MuralInputSchema_MuralId.describe('Unique ID of the mural.'),
		visitorsSettings: MuralInputSchema_MuralVisitorSettings.optional(),
		sharingSettings: MuralInputSchema_MuralSharingSettings.optional(),
		createdOn: MuralInputSchema_Timestamp,
		createdBy: MuralInputSchema_UserInfoBrief.optional(),
		folderId: MuralInputSchema_MuralFolderId.optional(),
		updatedOn: MuralInputSchema_Timestamp.describe(
			"The last time the mural was updated in milliseconds. If no change,\nthis will be the same value as 'createdOn'.\n",
		),
		updatedBy: MuralInputSchema_UserInfoBrief.describe(
			'The last collaborator who updated the mural.\n',
		).optional(),
		thumbnailUrl: z
			.string()
			.url()
			.describe(
				'A URL pointing to the latest thumbnail generated for this Mural. By default,\nit points to our generic BLANK thumbnail.\n',
			)
			.optional(),
		favorite: z
			.boolean()
			.describe(
				'When true, this indicates that the mural is in the Favorite list for the currently authenticated user.\n',
			)
			.optional(),
		infinite: MuralInputSchema_MuralInfinite.optional(),
		state: z
			.string()
			.describe('Value used to authorize anonymous visitors.\n')
			.optional(),
		status: z
			.union([z.literal('active'), z.literal('archived')])
			.describe(
				"Whether the current mural has been 'archived' or if it is 'active'.\n",
			),
		title: z.string().describe('The title of the mural.\n'),
		roomId: MuralInputSchema_RoomId.describe(
			'The ID of the room containing the mural.\n',
		),
		workspaceId: MuralInputSchema_WorkspaceId.describe(
			'The unique ID of the workspace containing the mural.\n',
		),
	})
	.strict();
const MuralInputSchema_AreaWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('area').describe('The type of the widget (`area`).'),
			style: z
				.object({
					backgroundColor: MuralInputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					),
					borderColor: MuralInputSchema_Color.describe(
						'The border color of the widget in hex with alpha format.',
					),
					borderStyle: z
						.union([
							z.literal('solid'),
							z.literal('dashed'),
							z.literal('dotted-spaced'),
							z.literal('dotted'),
						])
						.describe('The border style of the widget.'),
					borderWidth: z.number().describe('The border width of the widget.'),
					titleFontSize: MuralInputSchema_WidgetTitleFontSize,
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			layout: MuralInputSchema_WidgetLayout,
			showTitle: MuralInputSchema_WidgetShowTitle,
			title: z
				.string()
				.describe('The title in the area widget and in the outline.'),
		})
		.strict(),
);
const MuralInputSchema_ArrowWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('arrow').describe('The type of the widget (`arrow`).'),
			arrowType: MuralInputSchema_WidgetArrowType,
			tip: MuralInputSchema_WidgetArrowTip,
			stackable: MuralInputSchema_WidgetStackable,
			points: MuralInputSchema_WidgetPoints,
			style: z
				.object({
					strokeColor: MuralInputSchema_Color.describe(
						'The stroke color of the connector in hex with alpha format.',
					),
					strokeStyle: z
						.union([
							z.literal('solid'),
							z.literal('dashed'),
							z.literal('dotted-spaced'),
							z.literal('dotted'),
						])
						.describe('The stroke style of the connector.'),
					strokeWidth: z
						.number()
						.describe('The stroke width of the connector.'),
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			startRefId: MuralInputSchema_WidgetStartRefId.optional(),
			endRefId: MuralInputSchema_WidgetEndRefId.optional(),
			label: MuralInputSchema_ArrowLabel.optional(),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_CommentWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z
				.literal('comment')
				.describe('The type of the widget (`comment`).'),
			message: MuralInputSchema_WidgetCommentMessage,
			replies: z.array(
				z
					.object({
						created: z
							.number()
							.describe('The timestamp of the reply in milliseconds.')
							.optional(),
						message: z.string().describe('The text of the reply.').optional(),
						user: z
							.union([
								MuralInputSchema_WidgetMemberInfo,
								MuralInputSchema_WidgetVisitorInfo,
							])
							.describe('The collaborator who created the reply.')
							.optional(),
					})
					.strict(),
			),
			timestamp: z
				.number()
				.describe(
					'The timestamp for the creation of the comment in milliseconds.',
				)
				.optional(),
			referenceWidgetId: z
				.string()
				.describe('The reference ID of the widget that the comment points to.')
				.optional(),
			resolvedBy: z
				.union([
					MuralInputSchema_WidgetMemberInfo,
					MuralInputSchema_WidgetVisitorInfo,
				])
				.describe('The collaborator who resolved the comment.')
				.optional(),
			resolvedOn: z
				.number()
				.describe(
					'The timestamp when the comment was resolved, in milliseconds.',
				)
				.optional(),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_FileWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('file').describe('The type of the widget (`file`).'),
			expiresInMinutes: z
				.number()
				.nullable()
				.describe(
					'The number of minutes after which the file URL expires.\nMay be null when download restriction is enabled.\n',
				)
				.optional(),
			link: MuralInputSchema_Hyperlink.describe(
				'The link to the file widget on a mural.',
			).optional(),
			url: MuralInputSchema_Hyperlink.describe(
				'The download URL of the file. This URL has expiration time.\nMay be null when download restriction is enabled.\n',
			).nullable(),
			scanning: z
				.boolean()
				.describe('Indicates that file was scanned by antivirus.'),
			previewUrl: z
				.string()
				.describe('The URL of the file preview.')
				.optional(),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_IconWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('icon').describe('The type of the widget (`icon`).'),
			name: z.string().describe('The name of the icon.'),
			style: z
				.object({
					color: MuralInputSchema_Color.describe(
						'The color of the icon in hex with alpha format.',
					),
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_ImageWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('image').describe('The type of the widget (`image`).'),
			aspectRatio: z
				.number()
				.describe('The aspect ratio of the image.')
				.optional(),
			border: z
				.boolean()
				.describe('If true, a border is displayed around the image.'),
			caption: z.string().describe('The caption of the image.'),
			description: z.string().describe('The description of the image.'),
			expiresInMinutes: z
				.number()
				.nullable()
				.describe(
					'The number of minutes after which the image URL may expire.\nMay be null when download restriction is enabled.\n',
				),
			link: MuralInputSchema_Hyperlink.describe('The URL of the image link.')
				.nullable()
				.optional(),
			mask: z
				.object({
					top: z
						.number()
						.describe(
							'The vertical offset of the cropping mask from the upper-left corner of the image.',
						)
						.optional(),
					left: z
						.number()
						.describe(
							'The horizontal offset of the cropping mask from the upper-left corner of the image.',
						)
						.optional(),
					height: z
						.number()
						.describe('The height of the cropping mask.')
						.optional(),
					width: z
						.number()
						.describe('The width of the cropping mask.')
						.optional(),
				})
				.strict()
				.optional(),
			naturalHeight: z.number().describe('The uncropped height of the image.'),
			naturalWidth: z.number().describe('The uncropped width of the image.'),
			showCaption: z
				.boolean()
				.describe('If true, the caption and description are visible.'),
			thumbnailUrl: MuralInputSchema_Hyperlink.describe(
				'The URL of the image thumbnail.',
			),
			url: MuralInputSchema_Hyperlink.describe(
				'The download URL of the image. This URL has expiration time.\nMay be null when download restriction is enabled.\n',
			).nullable(),
		})
		.strict(),
);
const MuralInputSchema_ShapeWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
			type: z.literal('shape').describe('The type of the widget (`shape`).'),
			shape: z
				.union([
					z.literal('circle'),
					z.literal('diamond'),
					z.literal('hexagon'),
					z.literal('pentagon'),
					z.literal('square'),
					z.literal('triangle'),
					z.literal('document_shape'),
					z.literal('event_shape'),
					z.literal('loop_limit'),
					z.literal('off_page_reference'),
					z.literal('off_page_reference_incoming'),
					z.literal('arrow_down'),
					z.literal('arrow_left_right'),
					z.literal('arrow_left'),
					z.literal('arrow_right'),
					z.literal('arrow_top'),
					z.literal('badge'),
					z.literal('brace_left'),
					z.literal('brace_right'),
					z.literal('chonk_unicorn'),
					z.literal('cloud'),
					z.literal('connector'),
					z.literal('cross'),
					z.literal('data'),
					z.literal('database'),
					z.literal('decision'),
					z.literal('delay'),
					z.literal('direct_data'),
					z.literal('display'),
					z.literal('document'),
					z.literal('ellipse'),
					z.literal('end'),
					z.literal('hexagon_smart'),
					z.literal('internal_storage'),
					z.literal('manual_input'),
					z.literal('manual_loop'),
					z.literal('merge'),
					z.literal('multiple_documents'),
					z.literal('note_left'),
					z.literal('note_right'),
					z.literal('octagon'),
					z.literal('off_page_connector'),
					z.literal('or'),
					z.literal('papertape'),
					z.literal('pentagon_smart'),
					z.literal('porongo'),
					z.literal('predefined_process'),
					z.literal('preparation'),
					z.literal('process'),
					z.literal('rectangle'),
					z.literal('rhombus_smart'),
					z.literal('ribbon'),
					z.literal('right_triangle'),
					z.literal('rounded_square'),
					z.literal('simple_ribbon'),
					z.literal('speech_bubble_center'),
					z.literal('speech_bubble_left'),
					z.literal('speech_bubble_right'),
					z.literal('star'),
					z.literal('start'),
					z.literal('step'),
					z.literal('stored_data'),
					z.literal('summing_junction'),
					z.literal('teardrop_bubble'),
					z.literal('terminator'),
					z.literal('thinking_bubble_left'),
					z.literal('thinking_bubble_right'),
					z.literal('trapezoid'),
					z.literal('triangle_smart'),
				])
				.describe('The type of shape of the shape widget.'),
			style: z
				.object({
					backgroundColor: MuralInputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					),
					borderColor: MuralInputSchema_Color.describe(
						'The border color of the widget in hex with alpha format.',
					),
					borderStyle: z
						.union([z.literal('solid'), z.literal('dotted')])
						.describe('The border style of the widget.'),
					borderWidth: MuralInputSchema_WidgetStrokeSize.describe(
						'The border width of the widget.',
					),
					bold: MuralInputSchema_Bold,
					italic: MuralInputSchema_Italic,
					underline: MuralInputSchema_Underline,
					strike: MuralInputSchema_Strike,
					font: MuralInputSchema_TextFont,
					fontColor: MuralInputSchema_Color.describe(
						'The font color of the widget in hex with alpha format.',
					),
					fontSize: MuralInputSchema_FontSize,
					textAlign: MuralInputSchema_TextAlign,
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralInputSchema_WidgetText,
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_StickyNoteWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			htmlText: MuralInputSchema_WidgetTextHtmlText.optional(),
			type: z
				.literal('sticky note')
				.describe('The type of the widget (`sticky note`).'),
			shape: z
				.union([z.literal('circle'), z.literal('rectangle')])
				.describe('The shape of the sticky note widget.'),
			style: z
				.object({
					backgroundColor: MuralInputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					),
					bold: MuralInputSchema_Bold,
					border: z
						.boolean()
						.describe(
							'If true, a black border is displayed around the widget.',
						),
					italic: MuralInputSchema_Italic,
					underline: MuralInputSchema_Underline,
					strike: MuralInputSchema_Strike,
					font: MuralInputSchema_TextFont,
					fontSize: MuralInputSchema_FontSize,
					textAlign: MuralInputSchema_TextAlign,
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralInputSchema_WidgetText.optional(),
			hyperlink: MuralInputSchema_Hyperlink.describe(
				'The URL used in the widget.',
			).optional(),
			hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
				'Text displayed on the hyperlink button.',
			).optional(),
			minLines: z
				.number()
				.describe('The minimum number of lines in the sticky note widget.')
				.optional(),
			tags: MuralInputSchema_WidgetTags.optional(),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_TextWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z.literal('text').describe('The type of the widget (`text`).'),
			style: z
				.object({
					backgroundColor: MuralInputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					).optional(),
					font: MuralInputSchema_TextFont.optional(),
					fontSize: MuralInputSchema_FontSize.optional(),
					textAlign: MuralInputSchema_TextAlign.optional(),
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralInputSchema_WidgetText.optional(),
			hyperlink: MuralInputSchema_Hyperlink.describe(
				'The URL used in the widget.',
			).optional(),
			hyperlinkTitle: MuralInputSchema_HyperlinkTitle.describe(
				'Text displayed on the hyperlink button.',
			).optional(),
			fixedWidth: z
				.boolean()
				.describe(
					'When true, the text wraps to fit the widget. When false, the widget grows to fit the text. True when widget is created as a textbox and false when widget is created as a title.\n',
				),
			title: MuralInputSchema_WidgetTitle,
		})
		.strict(),
);
const MuralInputSchema_TableWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z
				.literal('table')
				.describe('The type of the widget (`table`).')
				.optional(),
			autoResize: z
				.boolean()
				.describe(
					'If true, the widget will automatically resize to fit its content.',
				),
			columns: z
				.array(
					z
						.object({
							columnId: z.string().describe('The ID of the column.'),
							width: z.number().describe('The width of the column.'),
						})
						.strict(),
				)
				.describe('The array of columns definition.'),
			rows: z
				.array(
					z
						.object({
							height: z.number().describe('The height of the row.'),
							minHeight: z
								.number()
								.describe('The min height of the row.')
								.optional(),
							rowId: z.string().describe('The ID of the row.'),
						})
						.strict(),
				)
				.describe('The array of rows definition.'),
			style: z
				.object({
					borderColor: MuralInputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					),
					borderWidth: z
						.number()
						.describe(
							'If true, a black border is displayed around the widget.',
						),
				})
				.strict()
				.describe('Style properties of the widget.'),
			title: MuralInputSchema_WidgetTitle.optional(),
		})
		.strict(),
);
const MuralInputSchema_TableCellWidget = z.intersection(
	MuralInputSchema_BaseWidget,
	z
		.object({
			type: z
				.literal('table cell')
				.describe('The type of the widget (`table cell`).')
				.optional(),
			colSpan: z
				.number()
				.describe('Number of columns a cell can span.')
				.optional(),
			columnId: z.string().describe('The ID of the column.'),
			height: MuralInputSchema_WidgetHeight,
			hidden: MuralInputSchema_WidgetHidden.optional(),
			instruction: MuralInputSchema_WidgetInstruction.optional(),
			presentationIndex: MuralInputSchema_WidgetPresentationIndex.optional(),
			rotation: MuralInputSchema_WidgetRotation.optional(),
			rowId: z.string().describe('The ID of the row.'),
			rowSpan: z
				.number()
				.describe('Number of rows a cell can span.')
				.optional(),
			style: z
				.object({
					backgroundColor: MuralInputSchema_Color.describe(
						'The backgroud color of the cell in hex with alpha format.',
					).optional(),
				})
				.strict()
				.describe('Style properties of the widget.')
				.optional(),
			textContent: z
				.object({
					fontFamily: MuralInputSchema_TextFont,
					fontSize: MuralInputSchema_FontSize,
					text: z
						.string()
						.describe(
							'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item.\n',
						),
					textAlign: MuralInputSchema_TextAlign,
					verticalAlign: MuralInputSchema_VerticalAlign,
				})
				.strict()
				.nullable()
				.describe('textContent properties of the widget.')
				.optional(),
			title: MuralInputSchema_WidgetTitle.optional(),
			width: MuralInputSchema_WidgetWidth,
			x: MuralInputSchema_WidgetX,
			y: MuralInputSchema_WidgetY,
		})
		.strict(),
);
const MuralInputSchema_User = z.intersection(
	z.union([MuralInputSchema_Member, MuralInputSchema_Guest]),
	z
		.object({
			permissions: MuralInputSchema_MuralMemberPermissions.optional(),
		})
		.strict(),
);
const MuralInputSchema_RoomMember = z.union([
	MuralInputSchema_Member,
	MuralInputSchema_Guest,
]);
const MuralInputSchema_RoomForOwner = z.intersection(
	MuralInputSchema_BaseRoom,
	z
		.object({
			sharingSettings: MuralInputSchema_RoomSharingSettings.optional(),
		})
		.strict(),
);
const MuralInputSchema_RoomForMember = MuralInputSchema_BaseRoom;
const MuralInputSchema_Template = z.union([
	MuralInputSchema_TemplateCustom,
	MuralInputSchema_TemplateDefault,
]);
const MuralInputSchema_Widget = z.union([
	MuralInputSchema_AreaWidget,
	MuralInputSchema_ArrowWidget,
	MuralInputSchema_CommentWidget,
	MuralInputSchema_FileWidget,
	MuralInputSchema_IconWidget,
	MuralInputSchema_ImageWidget,
	MuralInputSchema_ShapeWidget,
	MuralInputSchema_StickyNoteWidget,
	MuralInputSchema_TextWidget,
]);

const MuralOutputSchema_RoomId = z
	.number()
	.int()
	.min(1)
	.describe('ID of a room.');
const MuralOutputSchema_Color = z.string().regex(new RegExp('^#[0-9A-F]{8}?$'));
const MuralOutputSchema_MuralFolderId = z
	.string()
	.describe('The UUID of the folder this mural belongs to.');
const MuralOutputSchema_MuralInfinite = z
	.boolean()
	.describe(
		'When true, this indicates that the mural canvas is borderless and grows as you add widgets to it.\n',
	);
const MuralOutputSchema_ExpiresOn = z
	.number()
	.nullable()
	.describe(
		'The Unix timestamp in milliseconds, after which the visitor link becomes invalid. When null, the visitor link does not expire.',
	);
const MuralOutputSchema_WorkspaceId = z
	.string()
	.min(5)
	.max(34)
	.describe('ID of a workspace.');
const MuralOutputSchema_MuralId = z
	.string()
	.min(7)
	.max(50)
	.describe('ID of a mural.');
const MuralOutputSchema_SharingPermissions = z
	.union([z.literal('read'), z.literal('write'), z.literal('none')])
	.describe('The permissions for a collaborator on a mural.');
const MuralOutputSchema_BaseMuralSharingSettings = z.object({
	confidential: z
		.boolean()
		.describe(
			'When true, the mural is confidential. Confidential murals do not allow a share link and cannot be duplicated or moved to other workspaces.\n',
		)
		.optional(),
});
const MuralOutputSchema_Timestamp = z
	.number()
	.describe('Timestamp in milliseconds.');
const MuralOutputSchema_UserId = z
	.string()
	.min(25)
	.max(27)
	.describe('ID of a user.');
const MuralOutputSchema_RequestBodyMuralAccessInfo = z.object({
	muralState: z
		.string()
		.describe('The state used to authorize anonymous visitors.'),
});
const MuralOutputSchema_MuralExport = z.object({
	downloadFormat: z.string().describe('The file extension to be exported.'),
});
const MuralOutputSchema_Export = z.object({
	exportId: z.string().describe('The ID of the export process.'),
});
const MuralOutputSchema_MuralsStatus = z
	.union([z.literal('active'), z.literal('archived')])
	.describe(
		'The filters available for lists of murals. Current options are active status or archived status.',
	);
const MuralOutputSchema_MuralsSort = z
	.union([
		z.literal('lastCreated'),
		z.literal('lastModified'),
		z.literal('oldest'),
	])
	.describe(
		'Sort order:\n  * lastCreated - Descending, from most recent to least recent.\n  * lastModified - Descending, from most recent to least recent.\n  * oldest - Ascending, from least recent to most recent.\n',
	);
const MuralOutputSchema_List = z.object({
	value: z
		.array(
			/* passthrough because OpenAPI documents Mural output List.value as an extensible object. */ z
				.object({})
				.passthrough(),
		)
		.describe('An array of entities.')
		.optional(),
});
const MuralOutputSchema_MuralAsset = z.object({
	assetType: z
		.union([z.literal('image'), z.literal('file')])
		.describe(
			"The asset's type to be uploaded. If not specified, 'file' will be used.",
		)
		.optional(),
	fileExtension: z.string().describe('The file extension to be uploaded.'),
});
const MuralOutputSchema_FileAssetHeader = z.object({
	'x-ms-blob-type': z
		.literal('BlockBlob')
		.describe('The blob type to be used for upload the file.'),
});
const MuralOutputSchema_RequestBodyPrivateMode = z.object({
	hideAuthors: z.boolean().describe('If true, hide authors of the content.'),
});
const MuralOutputSchema_PrivateModeActive = z.object({
	active: z.boolean().describe('If true, the private mode is active.'),
	initialTimestamp: z
		.number()
		.describe('The timestamp when private mode started.'),
	startedBy: z
		.string()
		.describe('The user who started the private mode.')
		.optional(),
	hideAuthors: z
		.boolean()
		.describe('If true, the authors of the content will be hidden.')
		.optional(),
});
const MuralOutputSchema_PrivateModeInactive = z.object({
	active: z.boolean().describe('If true, the private mode is active.'),
	hideAuthors: z
		.boolean()
		.describe('If true, the authors of the content will be hidden.')
		.optional(),
});
const MuralOutputSchema_FontSize = z.number().min(1).describe('Text size.');
const MuralOutputSchema_VotingSession = z.object({
	id: z.string().describe('The ID of the voting session.').optional(),
	title: z.string().describe('The title of the voting session.').optional(),
});
const MuralOutputSchema_Timer = z.object({
	duration: z.number().describe('Timer duration in seconds.'),
	initialTimestamp: z
		.number()
		.describe('The initial timestamp of the timer in ms.'),
	now: z.number().describe('The current timestamp of the timer in ms.'),
	pausedTimestamp: z
		.number()
		.describe(
			'The paused timestamp of the timer in ms. Null if no pause action was performed.',
		),
	remainingSeconds: z.number().describe('Timer remaining seconds.').optional(),
	serverTimestamp: z
		.number()
		.describe('Server timestamp when `remainingSeconds` was calculated.')
		.optional(),
	soundEnabled: z
		.boolean()
		.describe('If true, the timer will play a sound when it ends.'),
});
const MuralOutputSchema_RequestBodyStartTimer = z.object({
	duration: z.number().min(1).max(5400).describe('Timer duration in seconds.'),
	soundEnabled: z
		.boolean()
		.describe('If true, the timer will play a sound when it ends.'),
});
const MuralOutputSchema_VotingSessionResult = z.object({
	widgetId: z.string().describe('Unique identifier of a widget.').optional(),
	totalVotes: z
		.number()
		.describe('The total number of votes for the widget.')
		.optional(),
	uniqueVoters: z
		.number()
		.describe('The number of unique collaborators that voted for the widget.')
		.optional(),
});
const MuralOutputSchema_WidgetsFilter = z.array(
	z.union([
		z.literal('areas'),
		z.literal('arrows'),
		z.literal('comments'),
		z.literal('files'),
		z.literal('sticky notes'),
		z.literal('texts'),
		z.literal('icons'),
		z.literal('images'),
		z.literal('shapes'),
	]),
);
const MuralOutputSchema_WidgetId = z
	.string()
	.min(1)
	.max(36)
	.describe('ID of a widget.');
const MuralOutputSchema_WidgetX = z
	.number()
	.describe(
		'The horizontal position of the widget in px. This is the distance from the left of the parent widget, such as an area. If the widget has no parent widget, this is the distance from the left of the mural.',
	);
const MuralOutputSchema_WidgetY = z
	.number()
	.describe(
		'The vertical position of the widget in px. This is the distance from the top of the parent widget, such as an area. If the widget has no parent widget, this is the distance from the top of the mural.',
	);
const MuralOutputSchema_WidgetAiAttribution = z
	.object({
		aiUsed: z.literal(true).describe('Always `true` when present.'),
	})
	.describe(
		'Indicates that an AI marker was recorded for this widget because AI created or changed it. The field remains if a collaborator later edits the widget, and copies of the widget keep it. If the field is absent, no AI marker was recorded; this does not mean AI never created or changed the widget.',
	);
const MuralOutputSchema_WidgetVisitorInfo = z.object({
	id: z.string().describe('Unique ID of the one-time visitor.').optional(),
	alias: z.string().describe('Alias of the one-time visitor.').optional(),
});
const MuralOutputSchema_WidgetHidden = z
	.boolean()
	.describe(
		'If true, the widget is hidden from non-facilitators. Applies only when the widget is in the outline.\n',
	);
const MuralOutputSchema_WidgetHideEditor = z
	.boolean()
	.describe(
		'If true, the name of the collaborator who updated the widget is not recorded (because Private Mode is enabled).',
	);
const MuralOutputSchema_WidgetHideOwner = z
	.boolean()
	.describe(
		'If true, the name of the collaborator who created the widget is not recorded (because Private Mode is enabled).',
	);
const MuralOutputSchema_WidgetInstruction = z
	.string()
	.describe(
		'The instructions for a section of the outline. This text can only be added and modified by a facilitator.',
	);
const MuralOutputSchema_WidgetLocked = z
	.boolean()
	.describe(
		'If true, the widget is locked and cannot be updated by a non-facilitator. Any collaborator can unlock a locked widget.',
	);
const MuralOutputSchema_WidgetLockedByFacilitator = z
	.boolean()
	.describe(
		'If true, the widget is locked by a facilitator. Only a facilitator can unlock it.',
	);
const MuralOutputSchema_WidgetParentId = z
	.string()
	.describe('The ID of the area widget that contains the widget.');
const MuralOutputSchema_WidgetPresentationIndex = z
	.number()
	.describe('The list order of the widget in the outline.');
const MuralOutputSchema_WidgetTitleFontSize = z
	.number()
	.min(1)
	.describe('The font size of the title of the widget.');
const MuralOutputSchema_WidgetLayout = z
	.union([z.literal('free'), z.literal('column'), z.literal('row')])
	.describe('The area layout type.');
const MuralOutputSchema_WidgetShowTitle = z
	.boolean()
	.describe('If true, the title is displayed.');
const MuralOutputSchema_WidgetArrowType = z
	.union([z.literal('straight'), z.literal('curved'), z.literal('orthogonal')])
	.describe('The type of the arrow line.');
const MuralOutputSchema_WidgetArrowTip = z
	.union([z.literal('no tip'), z.literal('single'), z.literal('double')])
	.describe('The type of the arrow tip.');
const MuralOutputSchema_WidgetStackable = z
	.boolean()
	.describe('If true, the widget is stackable.');
const MuralOutputSchema_WidgetPoints = z
	.array(
		z
			.object({
				x: z.number().optional(),
				y: z.number().optional(),
			})
			.describe('An array containing objects with x and y coordinates.'),
	)
	.min(2);
const MuralOutputSchema_WidgetStartRefId = z
	.string()
	.describe('The ID of the widget that the start point is connected to.');
const MuralOutputSchema_WidgetEndRefId = z
	.string()
	.describe('The ID of the widget that the end point is connected to.');
const MuralOutputSchema_TextFont = z
	.union([
		z.literal('adelle'),
		z.literal('blambot-casual'),
		z.literal('blambot-pro'),
		z.literal('lint-mccree'),
		z.literal('marker-felt'),
		z.literal('museo-slab'),
		z.literal('proxima-nova'),
		z.literal('shark-water'),
	])
	.describe('Font-family of the text.');
const MuralOutputSchema_WidgetTitle = z
	.string()
	.describe('The title of the widget in the outline.');
const MuralOutputSchema_WidgetCommentMessage = z
	.string()
	.describe('The message text of the comment widget.');
const MuralOutputSchema_Hyperlink = z.string().url().min(0).max(1024);
const MuralOutputSchema_WidgetTextHtmlText = z
	.string()
	.describe(
		'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item. \\\nWhen set, the `htmlText` property takes priority over the `text` property. \\\nWhen using htmlText, the inline HTML tags override style properties such as bold, italic, strike, and underline.\n',
	);
const MuralOutputSchema_WidgetStrokeSize = z.number().min(1).max(7);
const MuralOutputSchema_Bold = z.boolean().describe('If true, text is bold.');
const MuralOutputSchema_Italic = z
	.boolean()
	.describe('If true, text is italic.');
const MuralOutputSchema_Underline = z
	.boolean()
	.describe('If true, text is underlined.');
const MuralOutputSchema_Strike = z
	.boolean()
	.describe('If true, text is striked.');
const MuralOutputSchema_TextAlign = z
	.union([z.literal('left'), z.literal('center'), z.literal('right')])
	.describe('The alignment of the text.');
const MuralOutputSchema_WidgetText = z
	.string()
	.describe('The text in the widget.');
const MuralOutputSchema_HyperlinkTitle = z.string();
const MuralOutputSchema_WidgetTags = z
	.array(z.string())
	.describe('Unique identifiers of the tags in the widget.');
const MuralOutputSchema_RequestBodyUpdateTimer = z.object({
	delta: z
		.number()
		.describe('Add +/- extra time to the running timer in seconds.')
		.optional(),
	paused: z.boolean().describe('If true, the timer will pause.').optional(),
	soundEnabled: z
		.boolean()
		.describe('If true, the timer will play a sound when it ends.')
		.optional(),
});
const MuralOutputSchema_WidgetHeight = z
	.number()
	.describe('The height of the widget in px.');
const MuralOutputSchema_WidgetStackingOrder = z
	.number()
	.describe('The z-index stacking order of the widget.');
const MuralOutputSchema_WidgetStrokeWidth = z
	.number()
	.min(1)
	.max(7)
	.describe('The stroke width of the widget.');
const MuralOutputSchema_WidgetWidth = z
	.number()
	.describe('The width of the widget in px.');
const MuralOutputSchema_WidgetRotation = z
	.number()
	.min(0)
	.lt(360)
	.describe('The angle of widget rotation in degrees.');
const MuralOutputSchema_WidgetFileHeight = z
	.number()
	.describe(
		'The height of the widget in px. This value will be overwritten if the file has a preview from which the final value will be extracted.',
	);
const MuralOutputSchema_WidgetFileName = z
	.string()
	.describe('The name of the file.');
const MuralOutputSchema_WidgetFileTitle = z
	.string()
	.describe('The title in the file widget and in the outline.');
const MuralOutputSchema_WidgetFileWidth = z
	.number()
	.describe(
		'The width of the widget in px. This value will be overwritten if the file has a preview from which the final value will be extracted.',
	);
const MuralOutputSchema_RequestBodyStartVotingSession = z.object({
	title: z.string().describe('The title of the voting session.'),
	numberOfVotes: z
		.number()
		.min(1)
		.max(100)
		.describe('The number of votes allowed in the session.'),
	widgetTypes: z
		.array(
			z.union([
				z.literal('area'),
				z.literal('file'),
				z.literal('icon'),
				z.literal('image'),
				z.literal('shape'),
				z.literal('sticky'),
				z.literal('textbox'),
			]),
		)
		.describe('The types of widgets that can be voted on in this session.')
		.optional(),
	anyoneCanEnd: z
		.boolean()
		.describe('If true, anyone can end the voting session.')
		.optional(),
	area: z
		.object({
			top: z.number().describe('The top coordinate of the area.'),
			left: z.number().describe('The left coordinate of the area.'),
			width: z.number().describe('The width of the area.'),
			height: z.number().describe('The height of the area.'),
		})
		.describe('The area on the mural where the voting session will take place.')
		.optional(),
});
const MuralOutputSchema_WidgetBorder = z
	.boolean()
	.describe('If true, a black border is displayed around the widget.');
const MuralOutputSchema_WidgetCaption = z
	.string()
	.describe('The caption and outline title of the image widget.');
const MuralOutputSchema_WidgetDescription = z
	.string()
	.describe('The caption description text of the image widget.');
const MuralOutputSchema_WidgetImageName = z
	.string()
	.describe(
		'The name of the image. The allowed image formats are: bmp, ico, gif, jpeg, jpg, png, webp.',
	);
const MuralOutputSchema_WidgetShowCaption = z
	.boolean()
	.describe('When true, captions will be displayed for the image widget.');
const MuralOutputSchema_TextOrientation = z
	.union([
		z.literal('horizontal'),
		z.literal('vertical-left'),
		z.literal('vertical-right'),
	])
	.describe('The orientation of the text content.');
const MuralOutputSchema_VerticalAlign = z
	.union([z.literal('top'), z.literal('middle'), z.literal('bottom')])
	.describe('The vertical alignment of the text.');
const MuralOutputSchema_WidgetHtmlText = z
	.string()
	.describe(
		'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<span style=”color: #000000”></span>` - color of the text in the widget.\n',
	);
const MuralOutputSchema_WidgetCommentResolved = z
	.boolean()
	.describe('If true, the comment is marked as resolved.');
const MuralOutputSchema_WidgetCommentReferenceWidgetId = z
	.string()
	.describe(
		'The ID of the reference widget the comment widget is associated with.',
	);
const MuralOutputSchema_WidgetCommentReplies = z.array(
	z.string().describe('The text of new replies.'),
);
const MuralOutputSchema_BaseEntity = z.object({
	id: z.string(),
});
const MuralOutputSchema_MuralMemberPermissions = z.object({
	owner: z
		.boolean()
		.describe('When true, the user is the owner of the mural.\n')
		.optional(),
	facilitator: z
		.boolean()
		.describe('When true, the user is the facilitator of the mural.\n')
		.optional(),
});
const MuralOutputSchema_UpdateMuralMemberPermissions = z
	.object({
		owner: z
			.boolean()
			.describe('A flag to make a member an owner of the mural.')
			.optional(),
		facilitator: z
			.boolean()
			.describe('A flag to make a member a facilitator of the mural.\n')
			.optional(),
		roleId: z
			.union([
				z.literal('mural#admin'),
				z.literal('mural#facilitator'),
				z.literal('mural#editor'),
				z.literal('mural#viewer'),
			])
			.describe(
				'The mural role to assign. Mutually exclusive with the legacy permission flags.\n',
			)
			.optional(),
	})
	.describe(
		'Permissions for a single mural member. Provide either `roleId` or the legacy permission flags (`owner`, `facilitator`) — never both. A request that combines them is rejected with `INVALID_ROLE_PERMISSION_MIX`, and in a workspace where role-based access control is enabled a request that only carries the legacy flags is rejected with `ROLE_BASED_PERMISSIONS_REQUIRED`.\n',
	);
const MuralOutputSchema_MuralInvitation = z.object({
	editPermission: z
		.union([z.literal('view'), z.literal('edit')])
		.describe('The edit permissions for the invited user.')
		.optional(),
	email: z
		.string()
		.describe('The email address of the invited user.')
		.optional(),
	username: z.string().describe('The username of the invited user.').optional(),
});
const MuralOutputSchema_MuralInvitationResult = z.object({
	email: z.string().describe("User's email."),
	refCode: z.string().describe("The mural's invitation code.").optional(),
	rejected: z
		.boolean()
		.describe('When true, the invitation process was rejected.')
		.optional(),
	reason: z.string().describe('Reason for the rejection.').optional(),
	username: z
		.string()
		.describe('Returned when the user is added as member or guest.')
		.optional(),
});
const MuralOutputSchema_RemoveUsers = z.object({
	emails: z
		.array(z.string())
		.describe("The array of users' emails to be removed.")
		.optional(),
});
const MuralOutputSchema_RemoveUsersResult = z.object({
	email: z.string().describe("User's email."),
	rejected: z
		.boolean()
		.describe(
			'If true, the email deletion process was rejected; if false, the email deletion process was successful.',
		)
		.optional(),
	reason: z.string().describe('Reason for the rejection.').optional(),
});
const MuralOutputSchema_RoomInvitation = z.object({
	email: z
		.string()
		.describe('The email address of the invited user.')
		.optional(),
	username: z.string().describe('The username of the invited user.').optional(),
});
const MuralOutputSchema_RoomInvitationResult = z.object({
	email: z.string().describe("User's email.").optional(),
	refCode: z.string().describe("The room's invitation code.").optional(),
	rejected: z
		.boolean()
		.describe('When true, the invitation process was rejected.')
		.optional(),
	reason: z.string().describe('Reason for the rejection.').optional(),
	username: z
		.string()
		.describe('Returned when the user is added as member or guest.')
		.optional(),
});
const MuralOutputSchema_CompanyId = z
	.string()
	.min(1)
	.max(50)
	.describe('ID of a company.');
const MuralOutputSchema_CompanyName = z
	.string()
	.min(1)
	.max(50)
	.describe('Name of a company.');
const MuralOutputSchema_WorkspaceInvitation = z.object({
	email: z.string().describe('The email address of the invited user.'),
});
const MuralOutputSchema_WorkspaceInvitationResult = z.object({
	email: z.string().describe('Email address of the invited user.').optional(),
	refCode: z
		.string()
		.describe('The unique invitation code for this workspace.')
		.optional(),
	rejected: z
		.boolean()
		.describe('When true, the invitation process failed.')
		.optional(),
	reason: z.string().describe('Reason for the rejection.').optional(),
	username: z
		.string()
		.describe(
			'Username that corresponds with the email address of the person invited.',
		)
		.optional(),
});
const MuralOutputSchema_RoomSharingSettings = z.object({
	link: z
		.string()
		.url()
		.describe('Link that a member with an account can use to access a room.\n')
		.optional(),
});
const MuralOutputSchema_UpdateRoom = z.object({
	description: z.string().describe('The description of the room.').optional(),
	favorite: z
		.boolean()
		.describe(
			'If true, the room will be set as a favorite for the currently authorized user.',
		)
		.optional(),
	name: z.string().describe('The name of the room.').optional(),
	type: z
		.union([z.literal('open'), z.literal('private')])
		.describe(
			'If a room is private, it can only be accessed by invitation. If a room is open, it can be accessed by collaborators who have access to the workspace this room is part of.',
		)
		.optional(),
});
const MuralOutputSchema_RequestBodyCreateFolder = z.object({
	name: z.string().describe('The name of the folder.'),
	parentId: z.string().describe("The UUID of the parent's folder.").optional(),
});
export type MuralOutputShape_Folder = {
	children: Array<MuralOutputShape_Folder>;
	id: string;
	name: string;
};
const MuralOutputSchema_Folder: z.ZodType<MuralOutputShape_Folder> = z.object({
	children: z
		.array(z.lazy(() => MuralOutputSchema_Folder))
		.describe('Array of children folders.'),
	id: z.string().describe('The UUID of the folder.'),
	name: z.string().describe('The name of the folder.'),
});
const MuralOutputSchema_TemplateId = z
	.string()
	.min(1)
	.max(36)
	.describe('ID of a template.');
const MuralOutputSchema_CreateMuralFromTemplate = z.object({
	title: z.string().describe('The title of the mural.\n'),
	roomId: z.number().describe('Unique identifier of a room.\n'),
	folderId: z.string().describe('Unique identifier of a folder.').optional(),
});
const MuralOutputSchema_WorkspaceName = z
	.string()
	.describe('Name of the workspace.');
const MuralOutputSchema_WorkspaceSharingSettings = z.object({
	link: z
		.string()
		.url()
		.describe(
			'Link that a member with an account can use to access a workspace.\n',
		)
		.optional(),
});
const MuralOutputSchema_Datestring = z.string();
const MuralOutputSchema_RequestBodyBaseMural = z.object({
	title: z.string().describe('The title of the mural.\n').optional(),
	roomId: MuralOutputSchema_RoomId,
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the mural.',
	).optional(),
	folderId: MuralOutputSchema_MuralFolderId.optional(),
	height: z.number().describe('The height of the mural in px.').optional(),
	infinite: MuralOutputSchema_MuralInfinite.optional(),
	width: z.number().describe('The width of the mural in px.').optional(),
	visitorsSettings: z
		.object({
			expiresOn: MuralOutputSchema_ExpiresOn.optional(),
		})
		.optional(),
	timerSoundTheme: z
		.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
		.describe('The timer sound theme for the mural.')
		.optional(),
	visitorAvatarTheme: z
		.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
		.describe('The visitor avatar theme for the mural.')
		.optional(),
});
const MuralOutputSchema_BaseMural = z.object({
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the mural.',
	).optional(),
	height: z
		.number()
		.int()
		.min(3000)
		.max(60000)
		.describe('Height of the mural in px.\n')
		.optional(),
	title: z.string().describe('The title of the mural.\n').optional(),
	roomId: MuralOutputSchema_RoomId.describe(
		'The ID of the room containing the mural.\n',
	),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'The unique ID of the workspace containing the mural.\n',
	),
	width: z
		.number()
		.int()
		.min(3000)
		.max(60000)
		.describe('Width of the mural in px.\n')
		.optional(),
	timerSoundTheme: z
		.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
		.describe('The timer sound theme for the mural.')
		.optional(),
	visitorAvatarTheme: z
		.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
		.describe('The visitor avatar theme for the mural.')
		.optional(),
});
const MuralOutputSchema_BaseMuralVisitorSettings = z.object({
	visitors: MuralOutputSchema_SharingPermissions,
	workspaceMembers: MuralOutputSchema_SharingPermissions,
});
const MuralOutputSchema_MuralSharingSettings = z.intersection(
	MuralOutputSchema_BaseMuralSharingSettings,
	z.object({
		link: z
			.string()
			.url()
			.describe(
				'Link that a member with an account can use to access a mural.\n',
			)
			.optional(),
	}),
);
const MuralOutputSchema_UserInfo = z.object({
	firstName: z.string().describe('First name of the collaborator.').optional(),
	lastName: z.string().describe('Last name of the collaborator.').optional(),
	id: MuralOutputSchema_UserId.optional(),
});
const MuralOutputSchema_UpdateMural = z.object({
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the mural.',
	).optional(),
	favorite: z
		.boolean()
		.describe(
			'A flag indicating that a mural is in the Favorite list for the logged in user.\n',
		)
		.optional(),
	folderId: MuralOutputSchema_MuralFolderId.optional(),
	height: z
		.number()
		.int()
		.min(3000)
		.max(60000)
		.describe('Height of the mural in px.\n')
		.optional(),
	infinite: MuralOutputSchema_MuralInfinite.optional(),
	width: z
		.number()
		.int()
		.min(3000)
		.max(60000)
		.describe('Width of the mural in px.\n')
		.optional(),
	title: z.string().describe('The title of the mural.\n').optional(),
	status: z
		.union([z.literal('active'), z.literal('archived')])
		.describe('The status of the mural.')
		.optional(),
	timerSoundTheme: z
		.union([z.literal('airplane'), z.literal('cello'), z.literal('cuckoo')])
		.describe('The timer sound theme for the mural.')
		.optional(),
	visitorAvatarTheme: z
		.union([z.literal('animals'), z.literal('music'), z.literal('travel')])
		.describe('The visitor avatar theme for the mural.')
		.optional(),
	visitorsPermission: MuralOutputSchema_SharingPermissions.optional(),
	workspaceMembersPermission: MuralOutputSchema_SharingPermissions.optional(),
});
const MuralOutputSchema_MuralAccessInfo = z.object({
	visitors: MuralOutputSchema_SharingPermissions,
	workspaceMembers: MuralOutputSchema_SharingPermissions,
});
const MuralOutputSchema_DuplicateMural = z.object({
	roomId: z
		.number()
		.describe(
			'Unique identifier of the room where the mural will be created.\n',
		),
	folderId: z
		.string()
		.describe('Optional target folder where the mural will be created.\n')
		.optional(),
	infinite: MuralOutputSchema_MuralInfinite.optional(),
	title: z.string().describe('The title of the mural.\n'),
});
const MuralOutputSchema_MuralExportUrl = z.object({
	createdOn: MuralOutputSchema_Timestamp.describe(
		'Timestamp in milliseconds of the file creation.',
	).optional(),
	expireOn: MuralOutputSchema_Timestamp.describe(
		'The Unix timestamp in milliseconds, after which the download link becomes invalid.',
	),
	exportId: z.string().describe('The ID of the export process.'),
	muralId: MuralOutputSchema_MuralId.describe('Unique ID of the mural.'),
	url: z.string().describe('The URL where the file will be downloaded.'),
});
const MuralOutputSchema_PaginatedList = z.intersection(
	MuralOutputSchema_List,
	z.object({
		next: z
			.string()
			.describe('The token to get the next page of items.')
			.optional(),
	}),
);
const MuralOutputSchema_UserInfoBrief = z.object({
	firstName: z.string().describe('First name of the collaborator.').optional(),
	lastName: z.string().describe('Last name of the collaborator.').optional(),
	id: MuralOutputSchema_UserId.optional(),
});
const MuralOutputSchema_FileAsset = z.object({
	name: z
		.string()
		.describe('The path of the workspace followed by the file name.'),
	url: z.string().describe('The URL where the file will be uploaded.'),
	headers: MuralOutputSchema_FileAssetHeader,
});
const MuralOutputSchema_Tag = z.object({
	id: z.string().describe('The ID of the tag.'),
	text: z.string().describe('The text in the tag.'),
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the tag in hex with alpha format.',
	).optional(),
	borderColor: MuralOutputSchema_Color.describe(
		'The border color of the tag in hex with alpha format.',
	).optional(),
	color: MuralOutputSchema_Color.describe(
		'The text color of the tag in hex with alpha format.',
	).optional(),
});
const MuralOutputSchema_RequestBodyCreateTag = z.object({
	text: z.string().max(25).describe('The text in the tag.'),
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the tag in hex with alpha format.',
	).optional(),
	borderColor: MuralOutputSchema_Color.describe(
		'The border color of the tag in hex with alpha format.',
	).optional(),
	color: MuralOutputSchema_Color.describe(
		'The text color of the tag in hex with alpha format.',
	).optional(),
	widgets: z
		.array(
			z.object({
				id: z
					.string()
					.min(1)
					.max(36)
					.describe('The unique ID of the widget to add the new tag to.'),
				fontSize: MuralOutputSchema_FontSize.optional(),
			}),
		)
		.describe('The widgets to add the new tag to.')
		.optional(),
});
const MuralOutputSchema_RequestBodyUpdateTag = z.object({
	text: z.string().max(25).describe('The text in the tag.').optional(),
	backgroundColor: MuralOutputSchema_Color.describe(
		'The background color of the tag in hex with alpha format.',
	)
		.nullable()
		.optional(),
	borderColor: MuralOutputSchema_Color.describe(
		'The border color of the tag in hex with alpha format.',
	)
		.nullable()
		.optional(),
	color: MuralOutputSchema_Color.describe(
		'The text color of the tag in hex with alpha format.',
	)
		.nullable()
		.optional(),
});
const MuralOutputSchema_WidgetMemberInfo = z.object({
	id: MuralOutputSchema_UserId.optional(),
	firstName: z.string().describe('First name of the collaborator.').optional(),
	lastName: z.string().describe('Last name of the collaborator.').optional(),
});
const MuralOutputSchema_ArrowLabel = z.object({
	format: z.object({
		color: MuralOutputSchema_Color,
		fontFamily: MuralOutputSchema_TextFont,
		bold: z
			.boolean()
			.describe('If true, the text of the label on the connector is bold.'),
		italic: z
			.boolean()
			.describe('If true, the text of the label on the connector is italic.'),
		textAlign: z
			.union([z.literal('left'), z.literal('center'), z.literal('right')])
			.describe('The alignment of the text of the label on the connector.'),
		fontSize: z
			.number()
			.describe('The font size of the text of the label on the connector.'),
	}),
	labels: z
		.array(
			z.object({
				x: z
					.number()
					.describe(
						'The horizontal position of the label on the connector in px.',
					),
				y: z
					.number()
					.describe(
						'The vertical position of the label on the connector in px.',
					),
				height: z
					.number()
					.describe('The height of the label on the connector in px.'),
				width: z
					.number()
					.describe('The width of the label on the connector in px.'),
				text: z.string().describe('The text of the label on the connector.'),
			}),
		)
		.describe('The array of labels.'),
});
const MuralOutputSchema_RequestBodyCreateAreaWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	layout: MuralOutputSchema_WidgetLayout.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	showTitle: MuralOutputSchema_WidgetShowTitle.optional(),
	stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			borderColor: MuralOutputSchema_Color.describe(
				'The border color of the widget in hex with alpha format.',
			).optional(),
			borderStyle: z
				.union([z.literal('solid'), z.literal('dotted')])
				.describe('The border style of the widget.')
				.optional(),
			borderWidth: MuralOutputSchema_WidgetStrokeWidth.optional(),
			titleFontSize: MuralOutputSchema_WidgetTitleFontSize.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyUpdateAreaWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	layout: MuralOutputSchema_WidgetLayout.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			borderColor: MuralOutputSchema_Color.describe(
				'The border color of the widget in hex with alpha format.',
			).optional(),
			borderStyle: z
				.union([
					z.literal('solid'),
					z.literal('dashed'),
					z.literal('dotted-spaced'),
					z.literal('dotted'),
				])
				.describe('The border style of the widget.')
				.optional(),
			borderWidth: MuralOutputSchema_WidgetStrokeWidth.optional(),
			titleFontSize: MuralOutputSchema_WidgetTitleFontSize.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	showTitle: MuralOutputSchema_WidgetShowTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateFileWidget = z.object({
	height: MuralOutputSchema_WidgetFileHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	name: MuralOutputSchema_WidgetFileName,
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
	title: MuralOutputSchema_WidgetFileTitle.optional(),
	width: MuralOutputSchema_WidgetFileWidth.optional(),
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
});
const MuralOutputSchema_RequestBodyUpdateFileWidget = z.object({
	height: MuralOutputSchema_WidgetFileHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	title: MuralOutputSchema_WidgetFileTitle.optional(),
	width: MuralOutputSchema_WidgetFileWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateImageWidget = z.object({
	border: MuralOutputSchema_WidgetBorder.optional(),
	caption: MuralOutputSchema_WidgetCaption.optional(),
	description: MuralOutputSchema_WidgetDescription.optional(),
	height: MuralOutputSchema_WidgetHeight,
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	hyperlink: MuralOutputSchema_Hyperlink.describe(
		'The URL used in the widget.',
	).optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	name: MuralOutputSchema_WidgetImageName,
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	showCaption: MuralOutputSchema_WidgetShowCaption.optional(),
	stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
	width: MuralOutputSchema_WidgetWidth,
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
});
const MuralOutputSchema_RequestBodyUpdateImageWidget = z.object({
	border: MuralOutputSchema_WidgetBorder.optional(),
	caption: MuralOutputSchema_WidgetCaption.optional(),
	description: MuralOutputSchema_WidgetDescription.optional(),
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	hyperlink: MuralOutputSchema_Hyperlink.describe(
		'The URL used in the widget.',
	).optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	showCaption: MuralOutputSchema_WidgetShowCaption.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateShapeWidget = z
	.array(
		z.object({
			height: MuralOutputSchema_WidgetHeight.optional(),
			hidden: MuralOutputSchema_WidgetHidden.optional(),
			htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
			instruction: MuralOutputSchema_WidgetInstruction.optional(),
			parentId: MuralOutputSchema_WidgetParentId.optional(),
			presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
			rotation: MuralOutputSchema_WidgetRotation.optional(),
			shape: z
				.union([
					z.literal('circle'),
					z.literal('diamond'),
					z.literal('hexagon'),
					z.literal('pentagon'),
					z.literal('square'),
					z.literal('triangle'),
					z.literal('arrow_down'),
					z.literal('arrow_left_right'),
					z.literal('arrow_left'),
					z.literal('arrow_right'),
					z.literal('arrow_top'),
					z.literal('badge'),
					z.literal('brace_left'),
					z.literal('brace_right'),
					z.literal('chonk_unicorn'),
					z.literal('cloud'),
					z.literal('connector'),
					z.literal('cross'),
					z.literal('data'),
					z.literal('database'),
					z.literal('decision'),
					z.literal('delay'),
					z.literal('direct_data'),
					z.literal('display'),
					z.literal('document'),
					z.literal('ellipse'),
					z.literal('end'),
					z.literal('hexagon_smart'),
					z.literal('internal_storage'),
					z.literal('manual_input'),
					z.literal('manual_loop'),
					z.literal('merge'),
					z.literal('multiple_documents'),
					z.literal('note_left'),
					z.literal('note_right'),
					z.literal('octagon'),
					z.literal('off_page_connector'),
					z.literal('or'),
					z.literal('papertape'),
					z.literal('pentagon_smart'),
					z.literal('porongo'),
					z.literal('predefined_process'),
					z.literal('preparation'),
					z.literal('process'),
					z.literal('rectangle'),
					z.literal('rhombus_smart'),
					z.literal('ribbon'),
					z.literal('right_triangle'),
					z.literal('rounded_square'),
					z.literal('simple_ribbon'),
					z.literal('speech_bubble_center'),
					z.literal('speech_bubble_left'),
					z.literal('speech_bubble_right'),
					z.literal('star'),
					z.literal('start'),
					z.literal('step'),
					z.literal('stored_data'),
					z.literal('summing_junction'),
					z.literal('teardrop_bubble'),
					z.literal('terminator'),
					z.literal('thinking_bubble_left'),
					z.literal('thinking_bubble_right'),
					z.literal('trapezoid'),
					z.literal('triangle_smart'),
				])
				.describe(
					'The shape of the shape widget.\nThe following shapes are deprecated:\n  - `circle` (legacy, use `ellipse`)\n  - `diamond` (legacy, use `rhombus_smart`)\n  - `hexagon` (legacy, use `hexagon_smart`)\n  - `pentagon` (legacy, use `pentagon_smart`)\n  - `square` (legacy, use `rectangle`)\n  - `triangle` (legacy, use `triangle_smart`)\n',
				),
			stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
			style: z
				.object({
					backgroundColor: MuralOutputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					).optional(),
					borderColor: MuralOutputSchema_Color.describe(
						'The border color of the widget in hex with alpha format.',
					).optional(),
					borderStyle: z
						.union([z.literal('solid'), z.literal('dotted')])
						.describe('The border style of the widget.')
						.optional(),
					borderWidth: MuralOutputSchema_WidgetStrokeSize.describe(
						'The border width of the widget.',
					).optional(),
					fontColor: MuralOutputSchema_Color.describe(
						'The font color of the widget.',
					).optional(),
				})
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralOutputSchema_WidgetText.optional(),
			title: MuralOutputSchema_WidgetTitle.optional(),
			width: MuralOutputSchema_WidgetWidth.optional(),
			x: MuralOutputSchema_WidgetX,
			y: MuralOutputSchema_WidgetY,
		}),
	)
	.describe('The array of shapes to be created.');
const MuralOutputSchema_RequestBodyUpdateShapeWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			borderColor: MuralOutputSchema_Color.describe(
				'The border color of the widget in hex with alpha format.',
			).optional(),
			borderStyle: z
				.union([z.literal('solid'), z.literal('dotted')])
				.describe('The border style of the widget.')
				.optional(),
			borderWidth: MuralOutputSchema_WidgetStrokeSize.describe(
				'The border width of the widget.',
			).optional(),
			fontColor: MuralOutputSchema_Color.describe(
				'The font color of the widget in hex with alpha format.',
			).optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	text: MuralOutputSchema_WidgetText.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateStickyNoteWidget = z
	.array(
		z.object({
			height: MuralOutputSchema_WidgetHeight.optional(),
			hidden: MuralOutputSchema_WidgetHidden.optional(),
			htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
			hyperlink: MuralOutputSchema_Hyperlink.describe(
				'The URL used in the widget.',
			).optional(),
			hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
				'Text displayed on the hyperlink button.',
			).optional(),
			instruction: MuralOutputSchema_WidgetInstruction.optional(),
			parentId: MuralOutputSchema_WidgetParentId.optional(),
			presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
			rotation: MuralOutputSchema_WidgetRotation.optional(),
			shape: z
				.union([z.literal('circle'), z.literal('rectangle')])
				.describe('The shape of the sticky note widget.'),
			style: z
				.object({
					backgroundColor: MuralOutputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					).optional(),
					bold: MuralOutputSchema_Bold.optional(),
					italic: MuralOutputSchema_Italic.optional(),
					underline: MuralOutputSchema_Underline.optional(),
					strike: MuralOutputSchema_Strike.optional(),
					font: MuralOutputSchema_TextFont.optional(),
					fontSize: MuralOutputSchema_FontSize.optional(),
					textAlign: MuralOutputSchema_TextAlign.optional(),
					border: MuralOutputSchema_WidgetBorder.optional(),
				})
				.describe('Style properties of the widget.')
				.optional(),
			stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
			tags: MuralOutputSchema_WidgetTags.optional(),
			text: MuralOutputSchema_WidgetText.optional(),
			title: MuralOutputSchema_WidgetTitle.optional(),
			width: MuralOutputSchema_WidgetWidth.optional(),
			x: MuralOutputSchema_WidgetX,
			y: MuralOutputSchema_WidgetY,
		}),
	)
	.describe('The array of sticky notes to be created.');
const MuralOutputSchema_RequestBodyUpdateStickyNoteWidget = z.object({
	htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	hyperlink: MuralOutputSchema_Hyperlink.describe(
		'The URL used in the widget.',
	).optional(),
	hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
		'Text displayed on the hyperlink button.',
	).optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			bold: MuralOutputSchema_Bold.optional(),
			italic: MuralOutputSchema_Italic.optional(),
			underline: MuralOutputSchema_Underline.optional(),
			strike: MuralOutputSchema_Strike.optional(),
			font: MuralOutputSchema_TextFont.optional(),
			fontSize: MuralOutputSchema_FontSize.optional(),
			textAlign: MuralOutputSchema_TextAlign.optional(),
			border: MuralOutputSchema_WidgetBorder.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	tags: MuralOutputSchema_WidgetTags.optional(),
	text: MuralOutputSchema_WidgetText.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateTableCellWidget = z.object({
	colSpan: z.number().describe('Number of columns a cell can span.').optional(),
	columnId: z.string().describe('The ID of the column.'),
	height: MuralOutputSchema_WidgetHeight,
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	rowId: z.string().describe('The ID of the row.'),
	rowSpan: z.number().describe('Number of rows a cell can span.').optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The backgroud color of the cell in hex with alpha format.',
			).optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	textContent: z
		.object({
			fontFamily: MuralOutputSchema_TextFont,
			fontSize: MuralOutputSchema_FontSize,
			orientation: MuralOutputSchema_TextOrientation,
			padding: z.number().describe('Padding of the text content.').optional(),
			text: z
				.string()
				.describe(
					'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item.\n',
				),
			textAlign: MuralOutputSchema_TextAlign,
			verticalAlign: MuralOutputSchema_VerticalAlign,
		})
		.nullable()
		.describe('textContent properties of the widget.')
		.optional(),
	width: MuralOutputSchema_WidgetWidth,
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
});
const MuralOutputSchema_RequestBodyCreateTitleWidget = z
	.array(
		z.object({
			height: MuralOutputSchema_WidgetHeight.optional(),
			hidden: MuralOutputSchema_WidgetHidden.optional(),
			hyperlink: MuralOutputSchema_Hyperlink.describe(
				'The URL used in the widget.',
			).optional(),
			hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
				'Text displayed on the hyperlink button.',
			).optional(),
			instruction: MuralOutputSchema_WidgetInstruction.optional(),
			parentId: MuralOutputSchema_WidgetParentId.optional(),
			presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
			rotation: MuralOutputSchema_WidgetRotation.optional(),
			stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
			style: z
				.object({
					backgroundColor: MuralOutputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					).optional(),
					font: MuralOutputSchema_TextFont.optional(),
					fontSize: MuralOutputSchema_FontSize.optional(),
					textAlign: MuralOutputSchema_TextAlign.optional(),
				})
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralOutputSchema_WidgetHtmlText.optional(),
			title: MuralOutputSchema_WidgetTitle.optional(),
			width: MuralOutputSchema_WidgetWidth.optional(),
			x: MuralOutputSchema_WidgetX.optional(),
			y: MuralOutputSchema_WidgetY.optional(),
		}),
	)
	.describe('The array of titles to be created.');
const MuralOutputSchema_RequestBodyUpdateTitleWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	hyperlink: MuralOutputSchema_Hyperlink.describe(
		'The URL used in the widget.',
	).optional(),
	hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
		'Text displayed on the hyperlink button.',
	).optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			font: MuralOutputSchema_TextFont.optional(),
			fontSize: MuralOutputSchema_FontSize.optional(),
			textAlign: MuralOutputSchema_TextAlign.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	text: MuralOutputSchema_WidgetText.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateTextboxWidget = z
	.array(
		z.object({
			height: MuralOutputSchema_WidgetHeight.optional(),
			hidden: MuralOutputSchema_WidgetHidden.optional(),
			hyperlink: MuralOutputSchema_Hyperlink.describe(
				'The URL used in the widget.',
			).optional(),
			hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
				'Text displayed on the hyperlink button.',
			).optional(),
			instruction: MuralOutputSchema_WidgetInstruction.optional(),
			parentId: MuralOutputSchema_WidgetParentId.optional(),
			presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
			rotation: MuralOutputSchema_WidgetRotation.optional(),
			stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
			style: z
				.object({
					backgroundColor: MuralOutputSchema_Color.describe(
						'The background color of the widget in hex with alpha format.',
					).optional(),
					font: MuralOutputSchema_TextFont.optional(),
					fontSize: MuralOutputSchema_FontSize.optional(),
					textAlign: MuralOutputSchema_TextAlign.optional(),
				})
				.describe('Style properties of the widget.')
				.optional(),
			text: MuralOutputSchema_WidgetHtmlText.optional(),
			title: MuralOutputSchema_WidgetTitle.optional(),
			width: MuralOutputSchema_WidgetWidth.optional(),
			x: MuralOutputSchema_WidgetX.optional(),
			y: MuralOutputSchema_WidgetY.optional(),
		}),
	)
	.describe('The array of text boxes to be created.');
const MuralOutputSchema_RequestBodyUpdateTextboxWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	hidden: MuralOutputSchema_WidgetHidden.optional(),
	hyperlink: MuralOutputSchema_Hyperlink.describe(
		'The URL used in the widget.',
	).optional(),
	hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
		'Text displayed on the hyperlink button.',
	).optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	style: z
		.object({
			backgroundColor: MuralOutputSchema_Color.describe(
				'The background color of the widget in hex with alpha format.',
			).optional(),
			font: MuralOutputSchema_TextFont.optional(),
			fontSize: MuralOutputSchema_FontSize.optional(),
			textAlign: MuralOutputSchema_TextAlign.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	text: MuralOutputSchema_WidgetText.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateCommentWidget = z.object({
	resolved: MuralOutputSchema_WidgetCommentResolved.optional(),
	referenceWidgetId:
		MuralOutputSchema_WidgetCommentReferenceWidgetId.optional(),
	message: MuralOutputSchema_WidgetCommentMessage,
	stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
});
const MuralOutputSchema_RequestBodyUpdateCommentWidget = z.object({
	resolved: MuralOutputSchema_WidgetCommentResolved.optional(),
	referenceWidgetId:
		MuralOutputSchema_WidgetCommentReferenceWidgetId.optional(),
	message: MuralOutputSchema_WidgetCommentMessage.optional(),
	replies: MuralOutputSchema_WidgetCommentReplies.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_BaseMemberOrGuest = z.intersection(
	MuralOutputSchema_BaseEntity,
	z.object({
		id: MuralOutputSchema_UserId.optional(),
		email: z.string().email().describe("The member's email.").optional(),
		avatar: z.string().url().describe('The URL for the avatar of the member.'),
		firstName: z.string().describe('The first name of the member.'),
		lastName: z.string().describe('The last name of the member.'),
	}),
);
const MuralOutputSchema_InviteUsersToMural = z.object({
	message: z
		.string()
		.describe('The custom message to be sent in the email invitation.')
		.optional(),
	invitations: z
		.array(MuralOutputSchema_MuralInvitation)
		.describe('Array of invitations'),
	sendEmail: z
		.boolean()
		.describe(
			'Indicates if the invitation will or will not be emailed. Default value is true.',
		)
		.optional(),
});
const MuralOutputSchema_RemoveUsersResponse = z.object({
	value: z
		.array(MuralOutputSchema_RemoveUsersResult)
		.describe('Array of resolved/rejected emails')
		.optional(),
});
const MuralOutputSchema_UpdateRoomMemberPermissions = z
	.object({
		createMurals: z
			.boolean()
			.describe('A flag to allow a member to create murals.')
			.optional(),
		duplicateRoom: z
			.boolean()
			.describe('A flag to allow a member to duplicate the room.')
			.optional(),
		inviteOthers: z
			.boolean()
			.describe('A flag to allow a member to invite other users to the room.')
			.optional(),
		owner: z
			.boolean()
			.describe('A flag to make a member an admin of the room.')
			.optional(),
		roleId: z
			.union([
				z.literal('room#admin'),
				z.literal('room#editor'),
				z.literal('room#viewer'),
			])
			.describe(
				'The room role to assign. Mutually exclusive with the legacy permission flags.\n',
			)
			.optional(),
		username: MuralOutputSchema_UserId.optional(),
		refCode: z
			.string()
			.describe(
				"The room's invitation code in case the invitation is still pending.",
			)
			.optional(),
	})
	.describe(
		'Permissions for a single room member or pending invitation. Provide either `roleId` or the legacy permission flags (`createMurals`, `duplicateRoom`, `inviteOthers`, `owner`) — never both. A request that combines them is rejected with `INVALID_ROLE_PERMISSION_MIX`, and in a workspace where role-based access control is enabled a request that only carries the legacy flags is rejected with `ROLE_BASED_PERMISSIONS_REQUIRED`.\n',
	);
const MuralOutputSchema_InviteUsersToRoom = z.object({
	message: z
		.string()
		.describe('The custom message to be sent in the email invitation.')
		.optional(),
	invitations: z
		.array(MuralOutputSchema_RoomInvitation)
		.describe('Array of invitations'),
	sendEmail: z
		.boolean()
		.describe(
			'Indicates if the invitation will or will not be emailed. Default value is true.',
		)
		.optional(),
});
const MuralOutputSchema_InviteUsersToWorkspace = z.object({
	message: z
		.string()
		.describe('The custom message to be sent in the email invitation.')
		.optional(),
	invitations: z
		.array(MuralOutputSchema_WorkspaceInvitation)
		.describe(
			"A list of invitations, each containing the invitee's email and an 'invite as guest' flag.",
		),
});
const MuralOutputSchema_CreateRoom = z.object({
	confidential: z
		.boolean()
		.describe(
			'When true, the room will be marked as confidential. A share link cannot be\ngenerated for confidential rooms. Confidential rooms are for enterprise customers only.\n',
		)
		.optional(),
	description: z.string().describe('The description of the room.').optional(),
	name: z.string().describe('The name of the room.'),
	type: z
		.union([z.literal('open'), z.literal('private')])
		.describe(
			"When set to 'open', any member of a workspace may join the room.\nWhen set to 'private', only members that are invited may join the room.\n",
		),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'Unique identifier of the Workspace',
	),
});
const MuralOutputSchema_BaseTemplate = z.object({
	id: MuralOutputSchema_TemplateId.describe(
		'Unique identifier of the template.',
	).optional(),
	name: z.string().describe('The name of the template.'),
	description: z
		.string()
		.describe('The description of the template.')
		.optional(),
	createdOn: MuralOutputSchema_Timestamp.optional(),
	createdBy: MuralOutputSchema_UserId.optional(),
	updatedBy: MuralOutputSchema_UserId.optional(),
	updatedOn: MuralOutputSchema_Timestamp.optional(),
	type: z
		.union([z.literal('default'), z.literal('custom')])
		.describe(
			'Default templates are created by MURAL and are available in all workspaces.\nCustom templates are created by workspace members and are only available in the workspace they were created in.\n',
		),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'Unique ID of the workspace.',
	),
	thumbUrl: z
		.string()
		.url()
		.describe(
			'A link pointing to the thumbnail for a template. This thumbnail may be blank while it is being created.\n',
		)
		.optional(),
	viewLink: z
		.string()
		.url()
		.describe('A link to open a template in MURAL.')
		.optional(),
});
const MuralOutputSchema_CreateTemplateFromMural = z.object({
	title: z.string().describe('The title of the mural.\n'),
	muralId: MuralOutputSchema_MuralId.describe('Unique ID of the mural.'),
	description: z
		.string()
		.describe('The description of the template.')
		.optional(),
});
const MuralOutputSchema_WorkspaceBrief = z.object({
	id: MuralOutputSchema_WorkspaceId,
	name: MuralOutputSchema_WorkspaceName,
	description: z.string().describe('Description of the workspace.'),
	sharingSettings: MuralOutputSchema_WorkspaceSharingSettings,
	locked: z.boolean().describe('When true, the workspace is locked.'),
	suspended: z
		.boolean()
		.describe('When true, the workspace has beeen suspended.'),
	companyId: MuralOutputSchema_CompanyId.describe(
		'Unique ID of the company.',
	).optional(),
	createdOn: MuralOutputSchema_Timestamp.describe(
		'Timestamp in milliseconds of the workspace creation.',
	),
	trialEnds: MuralOutputSchema_Datestring.describe(
		'Date on which the trial ended. Formatted as YYYY-MM-DD.',
	).optional(),
	trialExtended: z
		.boolean()
		.describe('When true, the trial has been extended.')
		.optional(),
});
const MuralOutputSchema_MuralSummary = z.object({
	id: MuralOutputSchema_MuralId.describe('Unique ID of the mural.'),
	roomId: MuralOutputSchema_RoomId.describe(
		'The ID of the room containing the mural.\n',
	),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'The unique ID of the workspace containing the mural.\n',
	),
	workspaceName: MuralOutputSchema_WorkspaceName,
	createdBy: MuralOutputSchema_UserId.optional(),
	createdOn: MuralOutputSchema_Timestamp,
	updatedBy: MuralOutputSchema_UserId,
	status: z
		.union([z.literal('active'), z.literal('archived')])
		.describe(
			"Whether the current mural has been 'archived' or if it is 'active'.\n",
		),
	thumbnailUrl: z
		.string()
		.url()
		.describe('A link pointing to the thumbnail for a mural.\n')
		.optional(),
	title: z
		.string()
		.describe(
			'The title of the mural. The API returns blank titles as "". In the MURAL UI, blank titles display as "Untitled".\n',
		),
	viewLink: z.string().url().describe('A link to open the mural.'),
});
const MuralOutputSchema_RoomSummary = z.object({
	id: MuralOutputSchema_RoomId.describe('Unique ID of the room.').optional(),
	name: z.string().describe('Name of the room.'),
	description: z.string().describe('Description of the room.'),
	type: z
		.union([z.literal('open'), z.literal('private')])
		.describe(
			'A room can either be open (anyone can join) or private (by invitation only).',
		),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'Unique ID of the workspace the room belongs to.',
	),
});
const MuralOutputSchema_TemplateSummary = z.object({
	id: MuralOutputSchema_TemplateId.describe('The unique ID of the template.'),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'The unique ID of the workspace containing the template.\n',
	),
	createdOn: MuralOutputSchema_Timestamp,
	thumbUrl: z
		.string()
		.url()
		.describe('A link pointing to the thumbnail for a template.\n'),
	viewLink: z.string().url().describe('A link to open a template in MURAL.'),
	type: z
		.union([z.literal('custom'), z.literal('default')])
		.describe(
			'The type of the template.\nDefault templates are created by MURAL and are available in all workspaces.\nCustom templates are created by workspace members and are only available in the workspace they were created in.\n',
		),
	name: z.string().describe('The name of the template.\n'),
});
const MuralOutputSchema_MuralVisitorSettings = z.intersection(
	MuralOutputSchema_BaseMuralVisitorSettings,
	z.object({
		link: z
			.string()
			.url()
			.describe('Link that a visitor can use to access a mural.')
			.optional(),
		expiresOn: MuralOutputSchema_ExpiresOn.optional(),
	}),
);
const MuralOutputSchema_UpdateMuralVisitorSettings = z.intersection(
	MuralOutputSchema_BaseMuralVisitorSettings,
	z.object({
		expiresOn: MuralOutputSchema_ExpiresOn.optional(),
		password: z
			.string()
			.describe('Password to access murals shared via visitor link.\n')
			.optional(),
	}),
);
const MuralOutputSchema_BaseWidget = z.object({
	id: MuralOutputSchema_WidgetId,
	height: z.number().describe('The height of the widget in px.').optional(),
	width: z.number().describe('The width of the widget in px.'),
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
	aiAttribution: MuralOutputSchema_WidgetAiAttribution.optional(),
	invisible: z
		.boolean()
		.describe('Indicates whether the widget is invisible, defaults to `false`.')
		.optional(),
	contentEditedOn: MuralOutputSchema_Timestamp.optional(),
	contentEditedBy: z
		.union([
			MuralOutputSchema_WidgetMemberInfo,
			MuralOutputSchema_WidgetVisitorInfo,
		])
		.describe('The collaborator who last edited content on the widget.')
		.optional(),
	createdOn: MuralOutputSchema_Timestamp,
	createdBy: z
		.union([
			MuralOutputSchema_WidgetMemberInfo,
			MuralOutputSchema_WidgetVisitorInfo,
		])
		.describe('The collaborator who created the widget.'),
	updatedOn: MuralOutputSchema_Timestamp.optional(),
	updatedBy: z
		.union([
			MuralOutputSchema_WidgetMemberInfo,
			MuralOutputSchema_WidgetVisitorInfo,
		])
		.describe('The collaborator who last updated the widget.')
		.optional(),
	rotation: z.number().describe('The angle of widget rotation, in degrees.'),
	stackingOrder: z
		.number()
		.describe('The z-index stacking order of the widget.'),
	hidden: MuralOutputSchema_WidgetHidden,
	hideEditor: MuralOutputSchema_WidgetHideEditor,
	hideOwner: MuralOutputSchema_WidgetHideOwner,
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	locked: MuralOutputSchema_WidgetLocked,
	lockedByFacilitator: MuralOutputSchema_WidgetLockedByFacilitator,
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	viewLink: z
		.string()
		.url()
		.describe('A link to open the mural to the widget.'),
});
const MuralOutputSchema_RequestBodyCreateArrowWidget = z.object({
	height: MuralOutputSchema_WidgetHeight,
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	arrowType: MuralOutputSchema_WidgetArrowType.optional(),
	endRefId: MuralOutputSchema_WidgetEndRefId.optional(),
	label: MuralOutputSchema_ArrowLabel.optional(),
	points: MuralOutputSchema_WidgetPoints,
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	stackable: MuralOutputSchema_WidgetStackable.optional(),
	stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
	startRefId: MuralOutputSchema_WidgetStartRefId.optional(),
	style: z
		.object({
			strokeColor: MuralOutputSchema_Color.describe(
				'The stroke color of the connector.',
			).optional(),
			strokeStyle: z
				.union([
					z.literal('solid'),
					z.literal('dashed'),
					z.literal('dotted-spaced'),
					z.literal('dotted'),
				])
				.describe('The stroke style of the connector.')
				.optional(),
			strokeWidth: MuralOutputSchema_WidgetStrokeWidth.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	tip: MuralOutputSchema_WidgetArrowTip.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth,
	x: MuralOutputSchema_WidgetX,
	y: MuralOutputSchema_WidgetY,
});
const MuralOutputSchema_RequestBodyUpdateArrowWidget = z.object({
	height: MuralOutputSchema_WidgetHeight.optional(),
	instruction: MuralOutputSchema_WidgetInstruction.optional(),
	parentId: MuralOutputSchema_WidgetParentId.optional(),
	presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
	arrowType: MuralOutputSchema_WidgetArrowType.optional(),
	endRefId: MuralOutputSchema_WidgetEndRefId.optional(),
	label: MuralOutputSchema_ArrowLabel.optional(),
	points: MuralOutputSchema_WidgetPoints.optional(),
	rotation: MuralOutputSchema_WidgetRotation.optional(),
	stackable: MuralOutputSchema_WidgetStackable.optional(),
	startRefId: MuralOutputSchema_WidgetStartRefId.optional(),
	style: z
		.object({
			strokeColor: MuralOutputSchema_Color.describe(
				'The stroke color of the connector.',
			).optional(),
			strokeStyle: z
				.union([
					z.literal('solid'),
					z.literal('dashed'),
					z.literal('dotted-spaced'),
					z.literal('dotted'),
				])
				.describe('The stroke style of the connector.')
				.optional(),
			strokeWidth: MuralOutputSchema_WidgetStrokeWidth.optional(),
		})
		.describe('Style properties of the widget.')
		.optional(),
	tip: MuralOutputSchema_WidgetArrowTip.optional(),
	title: MuralOutputSchema_WidgetTitle.optional(),
	width: MuralOutputSchema_WidgetWidth.optional(),
	x: MuralOutputSchema_WidgetX.optional(),
	y: MuralOutputSchema_WidgetY.optional(),
});
const MuralOutputSchema_RequestBodyCreateTableWidget = z
	.object({
		autoResize: z
			.boolean()
			.describe(
				'If true, the widget will automatically resize to fit its content.',
			)
			.optional(),
		cells: z
			.array(MuralOutputSchema_RequestBodyCreateTableCellWidget)
			.describe('The array of table cells.'),
		columns: z
			.array(
				z.object({
					columnId: z.string().describe('The ID of the column.'),
					width: z.number().describe('The width of the column.'),
				}),
			)
			.describe('The array of columns definition.'),
		height: MuralOutputSchema_WidgetHeight.optional(),
		hidden: MuralOutputSchema_WidgetHidden.optional(),
		instruction: MuralOutputSchema_WidgetInstruction.optional(),
		parentId: MuralOutputSchema_WidgetParentId.optional(),
		presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralOutputSchema_WidgetRotation.optional(),
		rows: z
			.array(
				z.object({
					height: z.number().describe('The height of the row.'),
					minHeight: z
						.number()
						.describe('The min height of the row.')
						.optional(),
					rowId: z.string().describe('The ID of the row.'),
				}),
			)
			.describe('The array of rows definition.'),
		stackingOrder: MuralOutputSchema_WidgetStackingOrder.optional(),
		style: z
			.object({
				borderColor: MuralOutputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				).optional(),
				borderWidth: z.number().optional(),
			})
			.describe('Style properties of the widget.')
			.optional(),
		title: MuralOutputSchema_WidgetTitle.optional(),
		width: MuralOutputSchema_WidgetWidth.optional(),
		x: MuralOutputSchema_WidgetX,
		y: MuralOutputSchema_WidgetY,
	})
	.describe('The table to be created.');
const MuralOutputSchema_Member = z.intersection(
	MuralOutputSchema_BaseMemberOrGuest,
	z.object({
		type: z.literal('member').optional(),
	}),
);
const MuralOutputSchema_Guest = z.intersection(
	MuralOutputSchema_BaseMemberOrGuest,
	z.object({
		type: z.literal('guest').optional(),
	}),
);
const MuralOutputSchema_UpdateRoomMembersPermissions = z.object({
	members: z
		.array(MuralOutputSchema_UpdateRoomMemberPermissions)
		.describe('Array of member permissions.')
		.optional(),
});
const MuralOutputSchema_MeResponse = z.intersection(
	MuralOutputSchema_BaseMemberOrGuest,
	z.object({
		createdOn: MuralOutputSchema_Timestamp.optional(),
		companyId: MuralOutputSchema_CompanyId.describe(
			'The unique identifier of the company the member belongs to.',
		).optional(),
		companyName: MuralOutputSchema_CompanyName.describe(
			'The name of the company the member belongs to.',
		).optional(),
		type: z.literal('member').optional(),
		lastActiveWorkspace: z
			.string()
			.min(5)
			.max(34)
			.describe('ID of a workspace.')
			.optional(),
	}),
);
const MuralOutputSchema_BaseRoom = z.object({
	id: MuralOutputSchema_RoomId.describe('Unique ID of the room.').optional(),
	name: z.string().describe('Name of the room.'),
	description: z.string().describe('Description of the room.'),
	favorite: z
		.boolean()
		.describe('When true, the room has been marked as a favorite.')
		.optional(),
	createdOn: MuralOutputSchema_Timestamp.describe(
		'Timestamp in milliseconds of the room creation.',
	),
	createdBy: MuralOutputSchema_UserInfo.describe(
		'Member information for the creator of the room.',
	),
	updatedBy: MuralOutputSchema_UserInfo.describe(
		'Collaborator information for the last user that made a change to the room.',
	),
	updatedOn: MuralOutputSchema_Timestamp.describe(
		'Timestamp in milliseconds of the last room update.',
	),
	type: z
		.union([z.literal('open'), z.literal('private')])
		.describe('Whether anyone can join the room or not.'),
	confidential: z
		.boolean()
		.describe(
			'When true, the room is confidential. Confidential product feature is for enterprise clients only. A share link cannot be generated for confidential rooms.\n',
		),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'Unique ID of the workspace the room belongs to.',
	),
	isMember: z
		.boolean()
		.describe('When true, the user is a member of the room.'),
});
const MuralOutputSchema_TemplateDefault = MuralOutputSchema_BaseTemplate;
const MuralOutputSchema_TemplateCustom = z.intersection(
	MuralOutputSchema_BaseTemplate,
	z.object({
		muralId: MuralOutputSchema_MuralId.describe(
			'Unique ID of the mural.',
		).optional(),
		type: z.literal('custom').optional(),
	}),
);
const MuralOutputSchema_Workspace = z.intersection(
	MuralOutputSchema_WorkspaceBrief,
	z.object({
		createdBy: MuralOutputSchema_UserInfo.describe(
			'Member information about the creator of the workspace.',
		).optional(),
	}),
);
const MuralOutputSchema_Mural = z.intersection(
	MuralOutputSchema_BaseMural,
	z.object({
		id: MuralOutputSchema_MuralId.describe('Unique ID of the mural.'),
		visitorsSettings: MuralOutputSchema_MuralVisitorSettings.optional(),
		sharingSettings: MuralOutputSchema_MuralSharingSettings.optional(),
		createdOn: MuralOutputSchema_Timestamp,
		createdBy: MuralOutputSchema_UserInfo.optional(),
		folderId: MuralOutputSchema_MuralFolderId.optional(),
		updatedOn: MuralOutputSchema_Timestamp.describe(
			"The last time the mural was updated in milliseconds. If no change,\nthis will be the same value as 'createdOn'.\n",
		),
		updatedBy: MuralOutputSchema_UserInfo.describe(
			'The last collaborator who updated the mural.\n',
		).optional(),
		thumbnailUrl: z
			.string()
			.url()
			.describe(
				'A URL pointing to the latest thumbnail generated for this Mural. By default,\nit points to our generic BLANK thumbnail.\n',
			)
			.optional(),
		embedLink: z
			.string()
			.describe(
				'A URL pointing to the mural that can be embedded in a blog or any public web page\n',
			)
			.optional(),
		favorite: z
			.boolean()
			.describe(
				'When true, this indicates that the mural is in the Favorite list for the currently authenticated user.\n',
			)
			.optional(),
		infinite: MuralOutputSchema_MuralInfinite.optional(),
		state: z
			.string()
			.describe('Value used to authorize anonymous visitors.\n')
			.optional(),
		status: z
			.union([z.literal('active'), z.literal('archived')])
			.describe(
				"Whether the current mural has been 'archived' or if it is 'active'.\n",
			),
		viewOnly: z
			.boolean()
			.describe(
				'When true, the mural is in view-only mode and collaborators cannot edit content.\n',
			)
			.optional(),
	}),
);
const MuralOutputSchema_MuralBrief = z.object({
	id: MuralOutputSchema_MuralId.describe('Unique ID of the mural.'),
	visitorsSettings: MuralOutputSchema_MuralVisitorSettings.optional(),
	sharingSettings: MuralOutputSchema_MuralSharingSettings.optional(),
	createdOn: MuralOutputSchema_Timestamp,
	createdBy: MuralOutputSchema_UserInfoBrief.optional(),
	folderId: MuralOutputSchema_MuralFolderId.optional(),
	updatedOn: MuralOutputSchema_Timestamp.describe(
		"The last time the mural was updated in milliseconds. If no change,\nthis will be the same value as 'createdOn'.\n",
	),
	updatedBy: MuralOutputSchema_UserInfoBrief.describe(
		'The last collaborator who updated the mural.\n',
	).optional(),
	thumbnailUrl: z
		.string()
		.url()
		.describe(
			'A URL pointing to the latest thumbnail generated for this Mural. By default,\nit points to our generic BLANK thumbnail.\n',
		)
		.optional(),
	favorite: z
		.boolean()
		.describe(
			'When true, this indicates that the mural is in the Favorite list for the currently authenticated user.\n',
		)
		.optional(),
	infinite: MuralOutputSchema_MuralInfinite.optional(),
	state: z
		.string()
		.describe('Value used to authorize anonymous visitors.\n')
		.optional(),
	status: z
		.union([z.literal('active'), z.literal('archived')])
		.describe(
			"Whether the current mural has been 'archived' or if it is 'active'.\n",
		),
	title: z.string().describe('The title of the mural.\n'),
	roomId: MuralOutputSchema_RoomId.describe(
		'The ID of the room containing the mural.\n',
	),
	workspaceId: MuralOutputSchema_WorkspaceId.describe(
		'The unique ID of the workspace containing the mural.\n',
	),
});
const MuralOutputSchema_AreaWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('area').describe('The type of the widget (`area`).'),
		style: z
			.object({
				backgroundColor: MuralOutputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				),
				borderColor: MuralOutputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				),
				borderStyle: z
					.union([
						z.literal('solid'),
						z.literal('dashed'),
						z.literal('dotted-spaced'),
						z.literal('dotted'),
					])
					.describe('The border style of the widget.'),
				borderWidth: z.number().describe('The border width of the widget.'),
				titleFontSize: MuralOutputSchema_WidgetTitleFontSize,
			})
			.describe('Style properties of the widget.')
			.optional(),
		layout: MuralOutputSchema_WidgetLayout,
		showTitle: MuralOutputSchema_WidgetShowTitle,
		title: z
			.string()
			.describe('The title in the area widget and in the outline.'),
	}),
);
const MuralOutputSchema_ArrowWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('arrow').describe('The type of the widget (`arrow`).'),
		arrowType: MuralOutputSchema_WidgetArrowType,
		tip: MuralOutputSchema_WidgetArrowTip,
		stackable: MuralOutputSchema_WidgetStackable,
		points: MuralOutputSchema_WidgetPoints,
		style: z
			.object({
				strokeColor: MuralOutputSchema_Color.describe(
					'The stroke color of the connector in hex with alpha format.',
				),
				strokeStyle: z
					.union([
						z.literal('solid'),
						z.literal('dashed'),
						z.literal('dotted-spaced'),
						z.literal('dotted'),
					])
					.describe('The stroke style of the connector.'),
				strokeWidth: z.number().describe('The stroke width of the connector.'),
			})
			.describe('Style properties of the widget.')
			.optional(),
		startRefId: MuralOutputSchema_WidgetStartRefId.optional(),
		endRefId: MuralOutputSchema_WidgetEndRefId.optional(),
		label: MuralOutputSchema_ArrowLabel.optional(),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_CommentWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('comment').describe('The type of the widget (`comment`).'),
		message: MuralOutputSchema_WidgetCommentMessage,
		replies: z.array(
			z.object({
				created: z
					.number()
					.describe('The timestamp of the reply in milliseconds.')
					.optional(),
				message: z.string().describe('The text of the reply.').optional(),
				user: z
					.union([
						MuralOutputSchema_WidgetMemberInfo,
						MuralOutputSchema_WidgetVisitorInfo,
					])
					.describe('The collaborator who created the reply.')
					.optional(),
			}),
		),
		timestamp: z
			.number()
			.describe(
				'The timestamp for the creation of the comment in milliseconds.',
			)
			.optional(),
		referenceWidgetId: z
			.string()
			.describe('The reference ID of the widget that the comment points to.')
			.optional(),
		resolvedBy: z
			.union([
				MuralOutputSchema_WidgetMemberInfo,
				MuralOutputSchema_WidgetVisitorInfo,
			])
			.describe('The collaborator who resolved the comment.')
			.optional(),
		resolvedOn: z
			.number()
			.describe('The timestamp when the comment was resolved, in milliseconds.')
			.optional(),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_FileWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('file').describe('The type of the widget (`file`).'),
		expiresInMinutes: z
			.number()
			.nullable()
			.describe(
				'The number of minutes after which the file URL expires.\nMay be null when download restriction is enabled.\n',
			)
			.optional(),
		link: MuralOutputSchema_Hyperlink.describe(
			'The link to the file widget on a mural.',
		).optional(),
		url: MuralOutputSchema_Hyperlink.describe(
			'The download URL of the file. This URL has expiration time.\nMay be null when download restriction is enabled.\n',
		).nullable(),
		scanning: z
			.boolean()
			.describe('Indicates that file was scanned by antivirus.'),
		previewUrl: z.string().describe('The URL of the file preview.').optional(),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_IconWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('icon').describe('The type of the widget (`icon`).'),
		name: z.string().describe('The name of the icon.'),
		style: z
			.object({
				color: MuralOutputSchema_Color.describe(
					'The color of the icon in hex with alpha format.',
				),
			})
			.describe('Style properties of the widget.')
			.optional(),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_ImageWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('image').describe('The type of the widget (`image`).'),
		aspectRatio: z
			.number()
			.describe('The aspect ratio of the image.')
			.optional(),
		border: z
			.boolean()
			.describe('If true, a border is displayed around the image.'),
		caption: z.string().describe('The caption of the image.'),
		description: z.string().describe('The description of the image.'),
		expiresInMinutes: z
			.number()
			.nullable()
			.describe(
				'The number of minutes after which the image URL may expire.\nMay be null when download restriction is enabled.\n',
			),
		link: MuralOutputSchema_Hyperlink.describe('The URL of the image link.')
			.nullable()
			.optional(),
		mask: z
			.object({
				top: z
					.number()
					.describe(
						'The vertical offset of the cropping mask from the upper-left corner of the image.',
					)
					.optional(),
				left: z
					.number()
					.describe(
						'The horizontal offset of the cropping mask from the upper-left corner of the image.',
					)
					.optional(),
				height: z
					.number()
					.describe('The height of the cropping mask.')
					.optional(),
				width: z
					.number()
					.describe('The width of the cropping mask.')
					.optional(),
			})
			.optional(),
		naturalHeight: z.number().describe('The uncropped height of the image.'),
		naturalWidth: z.number().describe('The uncropped width of the image.'),
		showCaption: z
			.boolean()
			.describe('If true, the caption and description are visible.'),
		thumbnailUrl: MuralOutputSchema_Hyperlink.describe(
			'The URL of the image thumbnail.',
		),
		url: MuralOutputSchema_Hyperlink.describe(
			'The download URL of the image. This URL has expiration time.\nMay be null when download restriction is enabled.\n',
		).nullable(),
	}),
);
const MuralOutputSchema_ShapeWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
		type: z.literal('shape').describe('The type of the widget (`shape`).'),
		shape: z
			.union([
				z.literal('circle'),
				z.literal('diamond'),
				z.literal('hexagon'),
				z.literal('pentagon'),
				z.literal('square'),
				z.literal('triangle'),
				z.literal('document_shape'),
				z.literal('event_shape'),
				z.literal('loop_limit'),
				z.literal('off_page_reference'),
				z.literal('off_page_reference_incoming'),
				z.literal('arrow_down'),
				z.literal('arrow_left_right'),
				z.literal('arrow_left'),
				z.literal('arrow_right'),
				z.literal('arrow_top'),
				z.literal('badge'),
				z.literal('brace_left'),
				z.literal('brace_right'),
				z.literal('chonk_unicorn'),
				z.literal('cloud'),
				z.literal('connector'),
				z.literal('cross'),
				z.literal('data'),
				z.literal('database'),
				z.literal('decision'),
				z.literal('delay'),
				z.literal('direct_data'),
				z.literal('display'),
				z.literal('document'),
				z.literal('ellipse'),
				z.literal('end'),
				z.literal('hexagon_smart'),
				z.literal('internal_storage'),
				z.literal('manual_input'),
				z.literal('manual_loop'),
				z.literal('merge'),
				z.literal('multiple_documents'),
				z.literal('note_left'),
				z.literal('note_right'),
				z.literal('octagon'),
				z.literal('off_page_connector'),
				z.literal('or'),
				z.literal('papertape'),
				z.literal('pentagon_smart'),
				z.literal('porongo'),
				z.literal('predefined_process'),
				z.literal('preparation'),
				z.literal('process'),
				z.literal('rectangle'),
				z.literal('rhombus_smart'),
				z.literal('ribbon'),
				z.literal('right_triangle'),
				z.literal('rounded_square'),
				z.literal('simple_ribbon'),
				z.literal('speech_bubble_center'),
				z.literal('speech_bubble_left'),
				z.literal('speech_bubble_right'),
				z.literal('star'),
				z.literal('start'),
				z.literal('step'),
				z.literal('stored_data'),
				z.literal('summing_junction'),
				z.literal('teardrop_bubble'),
				z.literal('terminator'),
				z.literal('thinking_bubble_left'),
				z.literal('thinking_bubble_right'),
				z.literal('trapezoid'),
				z.literal('triangle_smart'),
			])
			.describe('The type of shape of the shape widget.'),
		style: z
			.object({
				backgroundColor: MuralOutputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				),
				borderColor: MuralOutputSchema_Color.describe(
					'The border color of the widget in hex with alpha format.',
				),
				borderStyle: z
					.union([z.literal('solid'), z.literal('dotted')])
					.describe('The border style of the widget.'),
				borderWidth: MuralOutputSchema_WidgetStrokeSize.describe(
					'The border width of the widget.',
				),
				bold: MuralOutputSchema_Bold,
				italic: MuralOutputSchema_Italic,
				underline: MuralOutputSchema_Underline,
				strike: MuralOutputSchema_Strike,
				font: MuralOutputSchema_TextFont,
				fontColor: MuralOutputSchema_Color.describe(
					'The font color of the widget in hex with alpha format.',
				),
				fontSize: MuralOutputSchema_FontSize,
				textAlign: MuralOutputSchema_TextAlign,
			})
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralOutputSchema_WidgetText,
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_StickyNoteWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		htmlText: MuralOutputSchema_WidgetTextHtmlText.optional(),
		type: z
			.literal('sticky note')
			.describe('The type of the widget (`sticky note`).'),
		shape: z
			.union([z.literal('circle'), z.literal('rectangle')])
			.describe('The shape of the sticky note widget.'),
		style: z
			.object({
				backgroundColor: MuralOutputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				),
				bold: MuralOutputSchema_Bold,
				border: z
					.boolean()
					.describe('If true, a black border is displayed around the widget.'),
				italic: MuralOutputSchema_Italic,
				underline: MuralOutputSchema_Underline,
				strike: MuralOutputSchema_Strike,
				font: MuralOutputSchema_TextFont,
				fontSize: MuralOutputSchema_FontSize,
				textAlign: MuralOutputSchema_TextAlign,
			})
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralOutputSchema_WidgetText.optional(),
		hyperlink: MuralOutputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
			'Text displayed on the hyperlink button.',
		).optional(),
		minLines: z
			.number()
			.describe('The minimum number of lines in the sticky note widget.')
			.optional(),
		tags: MuralOutputSchema_WidgetTags.optional(),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_TextWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z.literal('text').describe('The type of the widget (`text`).'),
		style: z
			.object({
				backgroundColor: MuralOutputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				).optional(),
				font: MuralOutputSchema_TextFont.optional(),
				fontSize: MuralOutputSchema_FontSize.optional(),
				textAlign: MuralOutputSchema_TextAlign.optional(),
			})
			.describe('Style properties of the widget.')
			.optional(),
		text: MuralOutputSchema_WidgetText.optional(),
		hyperlink: MuralOutputSchema_Hyperlink.describe(
			'The URL used in the widget.',
		).optional(),
		hyperlinkTitle: MuralOutputSchema_HyperlinkTitle.describe(
			'Text displayed on the hyperlink button.',
		).optional(),
		fixedWidth: z
			.boolean()
			.describe(
				'When true, the text wraps to fit the widget. When false, the widget grows to fit the text. True when widget is created as a textbox and false when widget is created as a title.\n',
			),
		title: MuralOutputSchema_WidgetTitle,
	}),
);
const MuralOutputSchema_TableWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z
			.literal('table')
			.describe('The type of the widget (`table`).')
			.optional(),
		autoResize: z
			.boolean()
			.describe(
				'If true, the widget will automatically resize to fit its content.',
			),
		columns: z
			.array(
				z.object({
					columnId: z.string().describe('The ID of the column.'),
					width: z.number().describe('The width of the column.'),
				}),
			)
			.describe('The array of columns definition.'),
		rows: z
			.array(
				z.object({
					height: z.number().describe('The height of the row.'),
					minHeight: z
						.number()
						.describe('The min height of the row.')
						.optional(),
					rowId: z.string().describe('The ID of the row.'),
				}),
			)
			.describe('The array of rows definition.'),
		style: z
			.object({
				borderColor: MuralOutputSchema_Color.describe(
					'The background color of the widget in hex with alpha format.',
				),
				borderWidth: z
					.number()
					.describe('If true, a black border is displayed around the widget.'),
			})
			.describe('Style properties of the widget.'),
		title: MuralOutputSchema_WidgetTitle.optional(),
	}),
);
const MuralOutputSchema_TableCellWidget = z.intersection(
	MuralOutputSchema_BaseWidget,
	z.object({
		type: z
			.literal('table cell')
			.describe('The type of the widget (`table cell`).')
			.optional(),
		colSpan: z
			.number()
			.describe('Number of columns a cell can span.')
			.optional(),
		columnId: z.string().describe('The ID of the column.'),
		height: MuralOutputSchema_WidgetHeight,
		hidden: MuralOutputSchema_WidgetHidden.optional(),
		instruction: MuralOutputSchema_WidgetInstruction.optional(),
		presentationIndex: MuralOutputSchema_WidgetPresentationIndex.optional(),
		rotation: MuralOutputSchema_WidgetRotation.optional(),
		rowId: z.string().describe('The ID of the row.'),
		rowSpan: z.number().describe('Number of rows a cell can span.').optional(),
		style: z
			.object({
				backgroundColor: MuralOutputSchema_Color.describe(
					'The backgroud color of the cell in hex with alpha format.',
				).optional(),
			})
			.describe('Style properties of the widget.')
			.optional(),
		textContent: z
			.object({
				fontFamily: MuralOutputSchema_TextFont,
				fontSize: MuralOutputSchema_FontSize,
				text: z
					.string()
					.describe(
						'The text in the widget. It supports inline formatting using HTML tags. \\\n`<b>` - bold text \\\n`<i>` - italic text \\\n`<u>` - underline text \\\n`<s>` - strike text \\\n`<ul>` - unordered list of items \\\n`<ol>` - ordered list of items \\\n`<li>` - list item.\n',
					),
				textAlign: MuralOutputSchema_TextAlign,
				verticalAlign: MuralOutputSchema_VerticalAlign,
			})
			.nullable()
			.describe('textContent properties of the widget.')
			.optional(),
		title: MuralOutputSchema_WidgetTitle.optional(),
		width: MuralOutputSchema_WidgetWidth,
		x: MuralOutputSchema_WidgetX,
		y: MuralOutputSchema_WidgetY,
	}),
);
const MuralOutputSchema_User = z.intersection(
	z.union([MuralOutputSchema_Member, MuralOutputSchema_Guest]),
	z.object({
		permissions: MuralOutputSchema_MuralMemberPermissions.optional(),
	}),
);
const MuralOutputSchema_RoomMember = z.union([
	MuralOutputSchema_Member,
	MuralOutputSchema_Guest,
]);
const MuralOutputSchema_RoomForOwner = z.intersection(
	MuralOutputSchema_BaseRoom,
	z.object({
		sharingSettings: MuralOutputSchema_RoomSharingSettings.optional(),
	}),
);
const MuralOutputSchema_RoomForMember = MuralOutputSchema_BaseRoom;
const MuralOutputSchema_Template = z.union([
	MuralOutputSchema_TemplateCustom,
	MuralOutputSchema_TemplateDefault,
]);
const MuralOutputSchema_Widget = z.union([
	MuralOutputSchema_AreaWidget,
	MuralOutputSchema_ArrowWidget,
	MuralOutputSchema_CommentWidget,
	MuralOutputSchema_FileWidget,
	MuralOutputSchema_IconWidget,
	MuralOutputSchema_ImageWidget,
	MuralOutputSchema_ShapeWidget,
	MuralOutputSchema_StickyNoteWidget,
	MuralOutputSchema_TextWidget,
]);

export const MuralEndpointInputSchemas = {
	createMural: z
		.object({
			path: z.object({}).strict().optional(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyBaseMural.optional(),
		})
		.strict(),
	getMuralById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	deleteMuralById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateMuralById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_UpdateMural.optional(),
		})
		.strict(),
	muralAccessInfo: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyMuralAccessInfo.optional(),
		})
		.strict(),
	duplicateMural: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_DuplicateMural.optional(),
		})
		.strict(),
	exportMural: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_MuralExport.optional(),
		})
		.strict(),
	exportURLMural: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					exportId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspaceMurals: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					status: MuralInputSchema_MuralsStatus.optional(),
					sortBy: MuralInputSchema_MuralsSort.optional(),
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	sendRequestAccessToMural: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspaceRecentMurals: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getRoomMurals: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z
				.object({
					folderId: z.string().optional(),
					status: MuralInputSchema_MuralsStatus.optional(),
					sortBy: MuralInputSchema_MuralsSort.optional(),
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateMuralVisitorSettings: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_UpdateMuralVisitorSettings.optional(),
		})
		.strict(),
	resetVisitorLink: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	createAsset: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_MuralAsset.optional(),
		})
		.strict(),
	getMuralTags: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	startPrivateMode: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyPrivateMode.optional(),
		})
		.strict(),
	createMuralTag: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateTag.optional(),
		})
		.strict(),
	getPrivateMode: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getTagById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					tagId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	stopPrivateMode: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateTagById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					tagId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateTag.optional(),
		})
		.strict(),
	deleteTagById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					tagId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getMuralVotingSessions: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getMuralTimer: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getMuralVotingSessionById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					votingSessionId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	startMuralTimer: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyStartTimer.optional(),
		})
		.strict(),
	getMuralVotingSessionResults: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					votingSessionId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	stopMuralTimer: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getMuralWidgets: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z
				.object({
					type: MuralInputSchema_WidgetsFilter.optional(),
					parentId: z.string().optional(),
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateMuralTimer: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateTimer.optional(),
		})
		.strict(),
	getMuralFileWidgets: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getMuralWidget: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	deleteWidgetById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	createArea: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateAreaWidget.optional(),
		})
		.strict(),
	updateArea: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateAreaWidget.optional(),
		})
		.strict(),
	createArrow: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateArrowWidget.optional(),
		})
		.strict(),
	deleteMuralVotingSessionById: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					votingSessionId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateArrow: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateArrowWidget.optional(),
		})
		.strict(),
	voteWidgetMuralVotingSession: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	createFile: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateFileWidget.optional(),
		})
		.strict(),
	updateFile: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateFileWidget.optional(),
		})
		.strict(),
	startMuralVotingSession: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyStartVotingSession.optional(),
		})
		.strict(),
	createImage: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateImageWidget.optional(),
		})
		.strict(),
	endMuralVotingSession: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateImage: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateImageWidget.optional(),
		})
		.strict(),
	createShapeWidget: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateShapeWidget.optional(),
		})
		.strict(),
	updateShapeWidget: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateShapeWidget.optional(),
		})
		.strict(),
	createStickyNote: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateStickyNoteWidget.optional(),
		})
		.strict(),
	updateStickyNote: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateStickyNoteWidget.optional(),
		})
		.strict(),
	createTable: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateTableWidget.optional(),
		})
		.strict(),
	createTitle: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateTitleWidget.optional(),
		})
		.strict(),
	updateTitle: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateTitleWidget.optional(),
		})
		.strict(),
	createTextbox: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateTextboxWidget.optional(),
		})
		.strict(),
	updateTextbox: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateTextboxWidget.optional(),
		})
		.strict(),
	createComment: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateCommentWidget.optional(),
		})
		.strict(),
	updateComment: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					widgetId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyUpdateCommentWidget.optional(),
		})
		.strict(),
	getMuralUsers: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateMuralMemberPermissions: z
		.object({
			path: z
				.object({
					muralId: z.string(),
					userId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_UpdateMuralMemberPermissions.optional(),
		})
		.strict(),
	inviteUsersToMural: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_InviteUsersToMural.optional(),
		})
		.strict(),
	removeMuralUsers: z
		.object({
			path: z
				.object({
					muralId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RemoveUsers.optional(),
		})
		.strict(),
	getRoomMembers: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateRoomMemberPermissions: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_UpdateRoomMembersPermissions.optional(),
		})
		.strict(),
	inviteUsersToRoom: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_InviteUsersToRoom.optional(),
		})
		.strict(),
	removeRoomUsers: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RemoveUsers.optional(),
		})
		.strict(),
	getCurrentMember: z
		.object({
			path: z.object({}).strict().optional(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	inviteUsersToWorkspace: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_InviteUsersToWorkspace.optional(),
		})
		.strict(),
	createRoom: z
		.object({
			path: z.object({}).strict().optional(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_CreateRoom.optional(),
		})
		.strict(),
	getRoomInfoById: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	deleteRoomById: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	updateRoomById: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_UpdateRoom.optional(),
		})
		.strict(),
	createRoomFolder: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_RequestBodyCreateFolder.optional(),
		})
		.strict(),
	getRoomFolders: z
		.object({
			path: z
				.object({
					roomId: z.number(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	deleteFolderById: z
		.object({
			path: z
				.object({
					roomId: z.number(),
					folderId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspaceRooms: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspaceOpenRooms: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getDefaultTemplates: z
		.object({
			path: z.object({}).strict().optional(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	createCustomTemplate: z
		.object({
			path: z.object({}).strict().optional(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_CreateTemplateFromMural.optional(),
		})
		.strict(),
	deleteTemplateById: z
		.object({
			path: z
				.object({
					templateId: MuralInputSchema_TemplateId,
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	createMuralFromTemplate: z
		.object({
			path: z
				.object({
					templateId: MuralInputSchema_TemplateId,
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: MuralInputSchema_CreateMuralFromTemplate.optional(),
		})
		.strict(),
	getTemplatesByWorkspace: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
					withoutDefault: z.boolean().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getRecentTemplates: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
					withoutDefault: z.boolean().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspaces: z
		.object({
			path: z.object({}).strict().optional(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	getWorkspace: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z.object({}).strict().optional(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	searchMurals: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
					q: z.string().min(1),
					roomId: z.number().optional(),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	searchRooms: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
					q: z.string().min(1),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
	searchTemplates: z
		.object({
			path: z
				.object({
					workspaceId: z.string(),
				})
				.strict(),
			query: z
				.object({
					limit: z.number().int().optional(),
					next: z.string().optional(),
					q: z.string().min(1),
				})
				.strict(),
			body: z.object({}).strict().optional(),
		})
		.strict(),
} as const;

export const MuralEndpointOutputSchemas = {
	createMural: z.object({
		value: MuralOutputSchema_Mural.optional(),
	}),
	getMuralById: z.object({
		value: MuralOutputSchema_Mural.optional(),
	}),
	deleteMuralById: z.null(),
	updateMuralById: z.object({
		value: MuralOutputSchema_Mural.optional(),
	}),
	muralAccessInfo: z.object({
		value: MuralOutputSchema_MuralAccessInfo.optional(),
	}),
	duplicateMural: z.object({
		value: MuralOutputSchema_Mural.optional(),
	}),
	exportMural: z.object({
		value: MuralOutputSchema_Export.optional(),
	}),
	exportURLMural: z.object({
		value: MuralOutputSchema_MuralExportUrl.optional(),
	}),
	getWorkspaceMurals: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_MuralBrief)
				.describe('Array of murals returned.')
				.optional(),
		}),
	),
	sendRequestAccessToMural: z.null(),
	getWorkspaceRecentMurals: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_MuralBrief)
				.describe('The array of murals returned.')
				.optional(),
		}),
	),
	getRoomMurals: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_MuralBrief)
				.describe('Array of murals returned.')
				.optional(),
		}),
	),
	updateMuralVisitorSettings: z.object({
		value: MuralOutputSchema_MuralVisitorSettings.optional(),
	}),
	resetVisitorLink: z.object({
		value: MuralOutputSchema_MuralVisitorSettings.optional(),
	}),
	createAsset: z.object({
		value: MuralOutputSchema_FileAsset.optional(),
	}),
	getMuralTags: z.object({
		value: z
			.array(MuralOutputSchema_Tag)
			.describe('The array of tags returned.')
			.optional(),
	}),
	startPrivateMode: z.object({
		value: z
			.union([
				MuralOutputSchema_PrivateModeActive,
				MuralOutputSchema_PrivateModeInactive,
			])
			.optional(),
	}),
	createMuralTag: z.object({
		value: MuralOutputSchema_Tag.optional(),
	}),
	getPrivateMode: z.object({
		value: z
			.union([
				MuralOutputSchema_PrivateModeActive,
				MuralOutputSchema_PrivateModeInactive,
			])
			.optional(),
	}),
	getTagById: z.object({
		value: MuralOutputSchema_Tag.optional(),
	}),
	stopPrivateMode: z.null(),
	updateTagById: z.object({
		value: MuralOutputSchema_Tag.optional(),
	}),
	deleteTagById: z.null(),
	getMuralVotingSessions: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_VotingSession)
				.describe('The array of voting sessions returned.')
				.optional(),
		}),
	),
	getMuralTimer: z.object({
		value: MuralOutputSchema_Timer.optional(),
	}),
	getMuralVotingSessionById: z.object({
		value: MuralOutputSchema_VotingSession.optional(),
	}),
	startMuralTimer: z.object({
		value: MuralOutputSchema_Timer.optional(),
	}),
	getMuralVotingSessionResults: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_VotingSessionResult)
				.describe('The array of voting session results returned.')
				.optional(),
		}),
	),
	stopMuralTimer: z.null(),
	getMuralWidgets: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_Widget)
				.describe('The array of widgets returned.')
				.optional(),
		}),
	),
	updateMuralTimer: z.object({
		value: MuralOutputSchema_Timer.optional(),
	}),
	getMuralFileWidgets: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_FileWidget)
				.describe('The array of widgets returned.')
				.optional(),
		}),
	),
	getMuralWidget: z.object({
		value: MuralOutputSchema_Widget.optional(),
	}),
	deleteWidgetById: z.null(),
	createArea: z.object({
		value: MuralOutputSchema_AreaWidget.optional(),
	}),
	updateArea: z.object({
		value: MuralOutputSchema_AreaWidget.optional(),
	}),
	createArrow: z.object({
		value: MuralOutputSchema_ArrowWidget.optional(),
	}),
	deleteMuralVotingSessionById: z.null(),
	updateArrow: z.object({
		value: MuralOutputSchema_ArrowWidget.optional(),
	}),
	voteWidgetMuralVotingSession: z.null(),
	createFile: z.object({
		value: MuralOutputSchema_FileWidget.optional(),
	}),
	updateFile: z.object({
		value: MuralOutputSchema_FileWidget.optional(),
	}),
	startMuralVotingSession: z.object({
		value: MuralOutputSchema_VotingSession.optional(),
	}),
	createImage: z.object({
		value: MuralOutputSchema_ImageWidget.optional(),
	}),
	endMuralVotingSession: z.null(),
	updateImage: z.object({
		value: MuralOutputSchema_ImageWidget.optional(),
	}),
	createShapeWidget: z.object({
		value: z
			.array(MuralOutputSchema_ShapeWidget)
			.describe('The array of shapes created.')
			.optional(),
	}),
	updateShapeWidget: z.object({
		value: MuralOutputSchema_ShapeWidget.optional(),
	}),
	createStickyNote: z.object({
		value: z
			.array(MuralOutputSchema_StickyNoteWidget)
			.describe('The array of sticky notes created.')
			.optional(),
	}),
	updateStickyNote: z.object({
		value: MuralOutputSchema_StickyNoteWidget.optional(),
	}),
	createTable: z.object({
		value: z
			.array(
				z
					.union([
						MuralOutputSchema_TableWidget,
						MuralOutputSchema_TableCellWidget,
					])
					.describe('The table and cells widgets created.'),
			)
			.describe('The array of table and table cells created.')
			.optional(),
	}),
	createTitle: z.object({
		value: z
			.array(MuralOutputSchema_TextWidget)
			.describe('The array of titles created.')
			.optional(),
	}),
	updateTitle: z.object({
		value: MuralOutputSchema_TextWidget.optional(),
	}),
	createTextbox: z.object({
		value: z
			.array(MuralOutputSchema_TextWidget)
			.describe('The array of text boxes created.')
			.optional(),
	}),
	updateTextbox: z.object({
		value: MuralOutputSchema_TextWidget.optional(),
	}),
	createComment: z.object({
		value: MuralOutputSchema_CommentWidget.optional(),
	}),
	updateComment: z.object({
		value: MuralOutputSchema_CommentWidget.optional(),
	}),
	getMuralUsers: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_User)
				.describe('The array of collaborators returned.')
				.optional(),
		}),
	),
	updateMuralMemberPermissions: z.null(),
	inviteUsersToMural: z.object({
		value: z
			.array(MuralOutputSchema_MuralInvitationResult)
			.describe('Array of invitations')
			.optional(),
	}),
	removeMuralUsers: MuralOutputSchema_RemoveUsersResponse,
	getRoomMembers: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_RoomMember)
				.describe('Array of team members returned')
				.optional(),
		}),
	),
	updateRoomMemberPermissions: z.null(),
	inviteUsersToRoom: z.object({
		value: z
			.array(MuralOutputSchema_RoomInvitationResult)
			.describe('Array of invitations')
			.optional(),
	}),
	removeRoomUsers: MuralOutputSchema_RemoveUsersResponse,
	getCurrentMember: z.object({
		value: MuralOutputSchema_MeResponse.optional(),
	}),
	inviteUsersToWorkspace: z.object({
		value: z
			.array(MuralOutputSchema_WorkspaceInvitationResult)
			.describe('Array of invitations')
			.optional(),
	}),
	createRoom: z.object({
		value: MuralOutputSchema_BaseRoom.optional(),
	}),
	getRoomInfoById: z.union([
		MuralOutputSchema_RoomForOwner,
		MuralOutputSchema_RoomForMember,
	]),
	deleteRoomById: z.null(),
	updateRoomById: z.object({
		value: MuralOutputSchema_BaseRoom.optional(),
	}),
	createRoomFolder: z.object({
		value: MuralOutputSchema_Folder.optional(),
	}),
	getRoomFolders: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_Folder)
				.describe('Array of folders returned')
				.optional(),
		}),
	),
	deleteFolderById: z.null(),
	getWorkspaceRooms: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(
					z.union([
						MuralOutputSchema_RoomForOwner,
						MuralOutputSchema_RoomForMember,
					]),
				)
				.describe('Array of rooms returned.')
				.optional(),
		}),
	),
	getWorkspaceOpenRooms: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(
					z.union([
						MuralOutputSchema_RoomForOwner,
						MuralOutputSchema_RoomForMember,
					]),
				)
				.describe('Array of rooms returned.')
				.optional(),
		}),
	),
	getDefaultTemplates: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_TemplateDefault)
				.describe('The array of default templates returned.')
				.optional(),
		}),
	),
	createCustomTemplate: z.object({
		value: MuralOutputSchema_TemplateCustom.optional(),
	}),
	deleteTemplateById: z.null(),
	createMuralFromTemplate: z.object({
		value: MuralOutputSchema_Mural.optional(),
	}),
	getTemplatesByWorkspace: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_Template)
				.describe('Array of default and custom templates returned.')
				.optional(),
		}),
	),
	getRecentTemplates: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_Template)
				.describe('Array of the recent templates returned.')
				.optional(),
		}),
	),
	getWorkspaces: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_WorkspaceBrief)
				.describe('Array of workspaces returned.')
				.optional(),
		}),
	),
	getWorkspace: z.object({
		value: z
			.intersection(
				MuralOutputSchema_Workspace,
				/* passthrough because OpenAPI documents getWorkspace response.value as an extensible object. */ z
					.object({})
					.passthrough()
					.describe('Workspace returned'),
			)
			.optional(),
	}),
	searchMurals: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_MuralSummary)
				.describe('The array of murals returned.')
				.optional(),
		}),
	),
	searchRooms: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_RoomSummary)
				.describe('The array of rooms returned.')
				.optional(),
		}),
	),
	searchTemplates: z.intersection(
		MuralOutputSchema_PaginatedList,
		z.object({
			value: z
				.array(MuralOutputSchema_TemplateSummary)
				.describe('The array of custom and default templates returned.')
				.optional(),
		}),
	),
} as const;

export type MuralOperationId = keyof typeof MuralEndpointInputSchemas;
export type MuralEndpointInputs = {
	[K in MuralOperationId]: z.infer<(typeof MuralEndpointInputSchemas)[K]>;
};
export type MuralEndpointOutputs = {
	[K in MuralOperationId]: z.infer<(typeof MuralEndpointOutputSchemas)[K]>;
};

export type CreateMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.createMural
>;
export type CreateMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createMural
>;

export type GetMuralByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralById
>;
export type GetMuralByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralById
>;

export type DeleteMuralByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteMuralById
>;
export type DeleteMuralByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteMuralById
>;

export type UpdateMuralByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.updateMuralById
>;
export type UpdateMuralByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateMuralById
>;

export type MuralAccessInfoInput = z.infer<
	typeof MuralEndpointInputSchemas.muralAccessInfo
>;
export type MuralAccessInfoOutput = z.infer<
	typeof MuralEndpointOutputSchemas.muralAccessInfo
>;

export type DuplicateMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.duplicateMural
>;
export type DuplicateMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.duplicateMural
>;

export type ExportMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.exportMural
>;
export type ExportMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.exportMural
>;

export type ExportURLMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.exportURLMural
>;
export type ExportURLMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.exportURLMural
>;

export type GetWorkspaceMuralsInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspaceMurals
>;
export type GetWorkspaceMuralsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspaceMurals
>;

export type SendRequestAccessToMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.sendRequestAccessToMural
>;
export type SendRequestAccessToMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.sendRequestAccessToMural
>;

export type GetWorkspaceRecentMuralsInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspaceRecentMurals
>;
export type GetWorkspaceRecentMuralsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspaceRecentMurals
>;

export type GetRoomMuralsInput = z.infer<
	typeof MuralEndpointInputSchemas.getRoomMurals
>;
export type GetRoomMuralsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getRoomMurals
>;

export type UpdateMuralVisitorSettingsInput = z.infer<
	typeof MuralEndpointInputSchemas.updateMuralVisitorSettings
>;
export type UpdateMuralVisitorSettingsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateMuralVisitorSettings
>;

export type ResetVisitorLinkInput = z.infer<
	typeof MuralEndpointInputSchemas.resetVisitorLink
>;
export type ResetVisitorLinkOutput = z.infer<
	typeof MuralEndpointOutputSchemas.resetVisitorLink
>;

export type CreateAssetInput = z.infer<
	typeof MuralEndpointInputSchemas.createAsset
>;
export type CreateAssetOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createAsset
>;

export type GetMuralTagsInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralTags
>;
export type GetMuralTagsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralTags
>;

export type StartPrivateModeInput = z.infer<
	typeof MuralEndpointInputSchemas.startPrivateMode
>;
export type StartPrivateModeOutput = z.infer<
	typeof MuralEndpointOutputSchemas.startPrivateMode
>;

export type CreateMuralTagInput = z.infer<
	typeof MuralEndpointInputSchemas.createMuralTag
>;
export type CreateMuralTagOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createMuralTag
>;

export type GetPrivateModeInput = z.infer<
	typeof MuralEndpointInputSchemas.getPrivateMode
>;
export type GetPrivateModeOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getPrivateMode
>;

export type GetTagByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.getTagById
>;
export type GetTagByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getTagById
>;

export type StopPrivateModeInput = z.infer<
	typeof MuralEndpointInputSchemas.stopPrivateMode
>;
export type StopPrivateModeOutput = z.infer<
	typeof MuralEndpointOutputSchemas.stopPrivateMode
>;

export type UpdateTagByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.updateTagById
>;
export type UpdateTagByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateTagById
>;

export type DeleteTagByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteTagById
>;
export type DeleteTagByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteTagById
>;

export type GetMuralVotingSessionsInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralVotingSessions
>;
export type GetMuralVotingSessionsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralVotingSessions
>;

export type GetMuralTimerInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralTimer
>;
export type GetMuralTimerOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralTimer
>;

export type GetMuralVotingSessionByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralVotingSessionById
>;
export type GetMuralVotingSessionByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralVotingSessionById
>;

export type StartMuralTimerInput = z.infer<
	typeof MuralEndpointInputSchemas.startMuralTimer
>;
export type StartMuralTimerOutput = z.infer<
	typeof MuralEndpointOutputSchemas.startMuralTimer
>;

export type GetMuralVotingSessionResultsInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralVotingSessionResults
>;
export type GetMuralVotingSessionResultsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralVotingSessionResults
>;

export type StopMuralTimerInput = z.infer<
	typeof MuralEndpointInputSchemas.stopMuralTimer
>;
export type StopMuralTimerOutput = z.infer<
	typeof MuralEndpointOutputSchemas.stopMuralTimer
>;

export type GetMuralWidgetsInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralWidgets
>;
export type GetMuralWidgetsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralWidgets
>;

export type UpdateMuralTimerInput = z.infer<
	typeof MuralEndpointInputSchemas.updateMuralTimer
>;
export type UpdateMuralTimerOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateMuralTimer
>;

export type GetMuralFileWidgetsInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralFileWidgets
>;
export type GetMuralFileWidgetsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralFileWidgets
>;

export type GetMuralWidgetInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralWidget
>;
export type GetMuralWidgetOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralWidget
>;

export type DeleteWidgetByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteWidgetById
>;
export type DeleteWidgetByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteWidgetById
>;

export type CreateAreaInput = z.infer<
	typeof MuralEndpointInputSchemas.createArea
>;
export type CreateAreaOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createArea
>;

export type UpdateAreaInput = z.infer<
	typeof MuralEndpointInputSchemas.updateArea
>;
export type UpdateAreaOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateArea
>;

export type CreateArrowInput = z.infer<
	typeof MuralEndpointInputSchemas.createArrow
>;
export type CreateArrowOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createArrow
>;

export type DeleteMuralVotingSessionByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteMuralVotingSessionById
>;
export type DeleteMuralVotingSessionByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteMuralVotingSessionById
>;

export type UpdateArrowInput = z.infer<
	typeof MuralEndpointInputSchemas.updateArrow
>;
export type UpdateArrowOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateArrow
>;

export type VoteWidgetMuralVotingSessionInput = z.infer<
	typeof MuralEndpointInputSchemas.voteWidgetMuralVotingSession
>;
export type VoteWidgetMuralVotingSessionOutput = z.infer<
	typeof MuralEndpointOutputSchemas.voteWidgetMuralVotingSession
>;

export type CreateFileInput = z.infer<
	typeof MuralEndpointInputSchemas.createFile
>;
export type CreateFileOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createFile
>;

export type UpdateFileInput = z.infer<
	typeof MuralEndpointInputSchemas.updateFile
>;
export type UpdateFileOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateFile
>;

export type StartMuralVotingSessionInput = z.infer<
	typeof MuralEndpointInputSchemas.startMuralVotingSession
>;
export type StartMuralVotingSessionOutput = z.infer<
	typeof MuralEndpointOutputSchemas.startMuralVotingSession
>;

export type CreateImageInput = z.infer<
	typeof MuralEndpointInputSchemas.createImage
>;
export type CreateImageOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createImage
>;

export type EndMuralVotingSessionInput = z.infer<
	typeof MuralEndpointInputSchemas.endMuralVotingSession
>;
export type EndMuralVotingSessionOutput = z.infer<
	typeof MuralEndpointOutputSchemas.endMuralVotingSession
>;

export type UpdateImageInput = z.infer<
	typeof MuralEndpointInputSchemas.updateImage
>;
export type UpdateImageOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateImage
>;

export type CreateShapeWidgetInput = z.infer<
	typeof MuralEndpointInputSchemas.createShapeWidget
>;
export type CreateShapeWidgetOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createShapeWidget
>;

export type UpdateShapeWidgetInput = z.infer<
	typeof MuralEndpointInputSchemas.updateShapeWidget
>;
export type UpdateShapeWidgetOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateShapeWidget
>;

export type CreateStickyNoteInput = z.infer<
	typeof MuralEndpointInputSchemas.createStickyNote
>;
export type CreateStickyNoteOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createStickyNote
>;

export type UpdateStickyNoteInput = z.infer<
	typeof MuralEndpointInputSchemas.updateStickyNote
>;
export type UpdateStickyNoteOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateStickyNote
>;

export type CreateTableInput = z.infer<
	typeof MuralEndpointInputSchemas.createTable
>;
export type CreateTableOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createTable
>;

export type CreateTitleInput = z.infer<
	typeof MuralEndpointInputSchemas.createTitle
>;
export type CreateTitleOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createTitle
>;

export type UpdateTitleInput = z.infer<
	typeof MuralEndpointInputSchemas.updateTitle
>;
export type UpdateTitleOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateTitle
>;

export type CreateTextboxInput = z.infer<
	typeof MuralEndpointInputSchemas.createTextbox
>;
export type CreateTextboxOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createTextbox
>;

export type UpdateTextboxInput = z.infer<
	typeof MuralEndpointInputSchemas.updateTextbox
>;
export type UpdateTextboxOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateTextbox
>;

export type CreateCommentInput = z.infer<
	typeof MuralEndpointInputSchemas.createComment
>;
export type CreateCommentOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createComment
>;

export type UpdateCommentInput = z.infer<
	typeof MuralEndpointInputSchemas.updateComment
>;
export type UpdateCommentOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateComment
>;

export type GetMuralUsersInput = z.infer<
	typeof MuralEndpointInputSchemas.getMuralUsers
>;
export type GetMuralUsersOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getMuralUsers
>;

export type UpdateMuralMemberPermissionsInput = z.infer<
	typeof MuralEndpointInputSchemas.updateMuralMemberPermissions
>;
export type UpdateMuralMemberPermissionsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateMuralMemberPermissions
>;

export type InviteUsersToMuralInput = z.infer<
	typeof MuralEndpointInputSchemas.inviteUsersToMural
>;
export type InviteUsersToMuralOutput = z.infer<
	typeof MuralEndpointOutputSchemas.inviteUsersToMural
>;

export type RemoveMuralUsersInput = z.infer<
	typeof MuralEndpointInputSchemas.removeMuralUsers
>;
export type RemoveMuralUsersOutput = z.infer<
	typeof MuralEndpointOutputSchemas.removeMuralUsers
>;

export type GetRoomMembersInput = z.infer<
	typeof MuralEndpointInputSchemas.getRoomMembers
>;
export type GetRoomMembersOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getRoomMembers
>;

export type UpdateRoomMemberPermissionsInput = z.infer<
	typeof MuralEndpointInputSchemas.updateRoomMemberPermissions
>;
export type UpdateRoomMemberPermissionsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateRoomMemberPermissions
>;

export type InviteUsersToRoomInput = z.infer<
	typeof MuralEndpointInputSchemas.inviteUsersToRoom
>;
export type InviteUsersToRoomOutput = z.infer<
	typeof MuralEndpointOutputSchemas.inviteUsersToRoom
>;

export type RemoveRoomUsersInput = z.infer<
	typeof MuralEndpointInputSchemas.removeRoomUsers
>;
export type RemoveRoomUsersOutput = z.infer<
	typeof MuralEndpointOutputSchemas.removeRoomUsers
>;

export type GetCurrentMemberInput = z.infer<
	typeof MuralEndpointInputSchemas.getCurrentMember
>;
export type GetCurrentMemberOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getCurrentMember
>;

export type InviteUsersToWorkspaceInput = z.infer<
	typeof MuralEndpointInputSchemas.inviteUsersToWorkspace
>;
export type InviteUsersToWorkspaceOutput = z.infer<
	typeof MuralEndpointOutputSchemas.inviteUsersToWorkspace
>;

export type CreateRoomInput = z.infer<
	typeof MuralEndpointInputSchemas.createRoom
>;
export type CreateRoomOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createRoom
>;

export type GetRoomInfoByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.getRoomInfoById
>;
export type GetRoomInfoByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getRoomInfoById
>;

export type DeleteRoomByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteRoomById
>;
export type DeleteRoomByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteRoomById
>;

export type UpdateRoomByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.updateRoomById
>;
export type UpdateRoomByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.updateRoomById
>;

export type CreateRoomFolderInput = z.infer<
	typeof MuralEndpointInputSchemas.createRoomFolder
>;
export type CreateRoomFolderOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createRoomFolder
>;

export type GetRoomFoldersInput = z.infer<
	typeof MuralEndpointInputSchemas.getRoomFolders
>;
export type GetRoomFoldersOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getRoomFolders
>;

export type DeleteFolderByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteFolderById
>;
export type DeleteFolderByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteFolderById
>;

export type GetWorkspaceRoomsInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspaceRooms
>;
export type GetWorkspaceRoomsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspaceRooms
>;

export type GetWorkspaceOpenRoomsInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspaceOpenRooms
>;
export type GetWorkspaceOpenRoomsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspaceOpenRooms
>;

export type GetDefaultTemplatesInput = z.infer<
	typeof MuralEndpointInputSchemas.getDefaultTemplates
>;
export type GetDefaultTemplatesOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getDefaultTemplates
>;

export type CreateCustomTemplateInput = z.infer<
	typeof MuralEndpointInputSchemas.createCustomTemplate
>;
export type CreateCustomTemplateOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createCustomTemplate
>;

export type DeleteTemplateByIdInput = z.infer<
	typeof MuralEndpointInputSchemas.deleteTemplateById
>;
export type DeleteTemplateByIdOutput = z.infer<
	typeof MuralEndpointOutputSchemas.deleteTemplateById
>;

export type CreateMuralFromTemplateInput = z.infer<
	typeof MuralEndpointInputSchemas.createMuralFromTemplate
>;
export type CreateMuralFromTemplateOutput = z.infer<
	typeof MuralEndpointOutputSchemas.createMuralFromTemplate
>;

export type GetTemplatesByWorkspaceInput = z.infer<
	typeof MuralEndpointInputSchemas.getTemplatesByWorkspace
>;
export type GetTemplatesByWorkspaceOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getTemplatesByWorkspace
>;

export type GetRecentTemplatesInput = z.infer<
	typeof MuralEndpointInputSchemas.getRecentTemplates
>;
export type GetRecentTemplatesOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getRecentTemplates
>;

export type GetWorkspacesInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspaces
>;
export type GetWorkspacesOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspaces
>;

export type GetWorkspaceInput = z.infer<
	typeof MuralEndpointInputSchemas.getWorkspace
>;
export type GetWorkspaceOutput = z.infer<
	typeof MuralEndpointOutputSchemas.getWorkspace
>;

export type SearchMuralsInput = z.infer<
	typeof MuralEndpointInputSchemas.searchMurals
>;
export type SearchMuralsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.searchMurals
>;

export type SearchRoomsInput = z.infer<
	typeof MuralEndpointInputSchemas.searchRooms
>;
export type SearchRoomsOutput = z.infer<
	typeof MuralEndpointOutputSchemas.searchRooms
>;

export type SearchTemplatesInput = z.infer<
	typeof MuralEndpointInputSchemas.searchTemplates
>;
export type SearchTemplatesOutput = z.infer<
	typeof MuralEndpointOutputSchemas.searchTemplates
>;
