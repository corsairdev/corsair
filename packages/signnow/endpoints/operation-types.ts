// Generated from SignNow's OpenAPI spec (https://docs.signnow.com/api/openapi.json,
// fetched 2026-12-08); signnow-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SignNowJsonValue =
	| null
	| boolean
	| number
	| string
	| SignNowJsonValue[]
	| { [key: string]: SignNowJsonValue | undefined };

export const SIGNNOW_OPERATION_IDS = [
	'applications.brand.delete',
	'applications.brand.get',
	'applications.brand.update',
	'brands.create',
	'brands.delete',
	'brands.get',
	'brands.list',
	'brands.resourcesEditor.delete',
	'brands.resourcesEditor.get',
	'brands.resourcesEditor.update',
	'brands.resourcesEmailCcInvite.delete',
	'brands.resourcesEmailCcInvite.get',
	'brands.resourcesEmailCcInvite.update',
	'brands.resourcesEmailCcInviteCompleted.delete',
	'brands.resourcesEmailCcInviteCompleted.get',
	'brands.resourcesEmailCcInviteCompleted.update',
	'brands.resourcesEmailCcInviteReassign.delete',
	'brands.resourcesEmailCcInviteReassign.get',
	'brands.resourcesEmailCcInviteReassign.update',
	'brands.resourcesEmailCcInviteSigned.delete',
	'brands.resourcesEmailCcInviteSigned.get',
	'brands.resourcesEmailCcInviteSigned.update',
	'brands.resourcesEmailCcInviteStepCompleted.delete',
	'brands.resourcesEmailCcInviteStepCompleted.get',
	'brands.resourcesEmailCcInviteStepCompleted.update',
	'brands.resourcesEmailGeneral.delete',
	'brands.resourcesEmailGeneral.get',
	'brands.resourcesEmailGeneral.update',
	'brands.resourcesEmailInvite.delete',
	'brands.resourcesEmailInvite.get',
	'brands.resourcesEmailInvite.update',
	'brands.resourcesEmailInviteCanceled.delete',
	'brands.resourcesEmailInviteCanceled.get',
	'brands.resourcesEmailInviteCanceled.update',
	'brands.resourcesEmailInviteCompleted.delete',
	'brands.resourcesEmailInviteCompleted.get',
	'brands.resourcesEmailInviteCompleted.update',
	'brands.resourcesEmailInviteReassign.delete',
	'brands.resourcesEmailInviteReassign.get',
	'brands.resourcesEmailInviteReassign.update',
	'brands.resourcesEmailInviteReminder.delete',
	'brands.resourcesEmailInviteReminder.get',
	'brands.resourcesEmailInviteReminder.update',
	'brands.resourcesEmailLogo.create',
	'brands.resourcesEmailLogo.delete',
	'brands.resourcesEmailLogo.get',
	'brands.resourcesEmailLogo.update',
	'brands.resourcesGeneral.delete',
	'brands.resourcesGeneral.get',
	'brands.resourcesGeneral.update',
	'brands.resourcesLogo.create',
	'brands.resourcesLogo.delete',
	'brands.resourcesLogo.get',
	'brands.resourcesLogo.update',
	'brands.resourcesSendInvite.delete',
	'brands.resourcesSendInvite.get',
	'brands.resourcesSendInvite.update',
	'brands.templateFile.get',
	'brands.update',
	'brands.uploadFile.create',
	'crm.contacts.create',
	'crm.contacts.delete',
	'crm.contacts.get',
	'crm.contacts.import',
	'crm.contacts.list',
	'crm.contacts.update',
	'crm.contactsGroups.list',
	'crm.contactsUsers.delete',
	'crm.contactsUsers.get',
	'crm.contactsUsers.update',
	'crm.groups.create',
	'crm.groups.delete',
	'crm.groups.get',
	'crm.groups.list',
	'crm.groups.update',
	'crm.groupsContacts.delete',
	'crm.groupsContacts.get',
	'crm.groupsContacts.update',
	'crm.users.list',
	'documentGenerations.status.get',
	'documentGenerations.upload',
	'documentGenerations.url.create',
	'documentGroupTemplates.copies.get',
	'documentGroupTemplates.copy',
	'documentGroupTemplates.create',
	'documentGroupTemplates.documentGroup.create',
	'documentGroupTemplates.get',
	'documentGroupTemplates.move',
	'documentGroupTemplates.recipients.get',
	'documentGroupTemplates.recipients.update',
	'documentGroupTemplates.roles.create',
	'documentGroupTemplates.roles.delete',
	'documentGroupTemplates.roles.deleteMany',
	'documentGroupTemplates.roles.get',
	'documentGroupTemplates.roles.update',
	'documentGroupTemplates.templates.create',
	'documentGroupTemplates.update',
	'documentGroups.brand.delete',
	'documentGroups.brand.get',
	'documentGroups.brand.update',
	'documentGroups.copy',
	'documentGroups.create',
	'documentGroups.delete',
	'documentGroups.documentGroupTemplate.create',
	'documentGroups.downloadall.create',
	'documentGroups.embeddedEditor.create',
	'documentGroups.embeddedInvites.create',
	'documentGroups.embeddedInvites.delete',
	'documentGroups.embeddedInvitesLink.create',
	'documentGroups.embeddedSending.create',
	'documentGroups.embeddedView.create',
	'documentGroups.favorites.create',
	'documentGroups.favorites.delete',
	'documentGroups.freeFormInvites.cancel',
	'documentGroups.freeFormInvites.create',
	'documentGroups.freeFormInvitesDocuments.get',
	'documentGroups.freeFormInvitesUsers.cancel',
	'documentGroups.freeFormInvitesUsers.resend',
	'documentGroups.getDocumentGroup',
	'documentGroups.getDocumentGroupInfoV2',
	'documentGroups.groupinvite.create',
	'documentGroups.groupinvite.get',
	'documentGroups.groupinviteCancelinvite.create',
	'documentGroups.groupinviteInvitestepEmails.get',
	'documentGroups.groupinviteInvitestepUpdate.create',
	'documentGroups.groupinvitePendinginvites.get',
	'documentGroups.groupinviteResendinvites.create',
	'documentGroups.historyfull.get',
	'documentGroups.inviteCorrection.create',
	'documentGroups.invitesFullDecline.create',
	'documentGroups.metadata.delete',
	'documentGroups.metadata.get',
	'documentGroups.metadata.update',
	'documentGroups.move',
	'documentGroups.prefillTexts.update',
	'documentGroups.recipients.get',
	'documentGroups.recipients.update',
	'documentGroups.roles.create',
	'documentGroups.roles.delete',
	'documentGroups.roles.deleteMany',
	'documentGroups.roles.get',
	'documentGroups.roles.update',
	'documentGroups.scheduledInvite.create',
	'documentGroups.scheduledInvite.delete',
	'documentGroups.scheduledInvite.send',
	'documentGroups.scheduledInvite.update',
	'documentGroups.send',
	'documentGroups.sendEmail.create',
	'documentGroups.signingLinks.create',
	'documentGroups.updateEditDocumentGroup',
	'documentGroups.updateRenameDocumentGroup',
	'documents.attachment.download',
	'documents.brand.delete',
	'documents.brand.get',
	'documents.brand.update',
	'documents.customHistoryEvent.create',
	'documents.delete',
	'documents.download',
	'documents.downloadLink.create',
	'documents.embeddedEditor.create',
	'documents.embeddedInvites.create',
	'documents.embeddedInvites.delete',
	'documents.embeddedInvitesLink.create',
	'documents.embeddedSending.create',
	'documents.embeddedView.create',
	'documents.favorites.create',
	'documents.favorites.delete',
	'documents.fieldInvitesFullDecline.create',
	'documents.fieldInvitesFullDecline.get',
	'documents.fieldextract.create',
	'documents.fieldinvitecancel.update',
	'documents.fields.get',
	'documents.freeFormInvites.get',
	'documents.get',
	'documents.historyfull.get',
	'documents.integrationObjectSmartfields.create',
	'documents.integrationObjects.create',
	'documents.integrationObjects.delete',
	'documents.integrationObjects.get',
	'documents.invites.send',
	'documents.merge',
	'documents.metadata.get',
	'documents.metadata.update',
	'documents.move',
	'documents.prefillTexts.update',
	'documents.roles.delete',
	'documents.roles.deleteMany',
	'documents.roles.get',
	'documents.scheduledInvite.create',
	'documents.scheduledInvite.delete',
	'documents.scheduledInvite.send',
	'documents.scheduledInvite.update',
	'documents.templateRoutingDetail.get',
	'documents.templateRoutingDetail.update',
	'documents.triggerFieldinvite.create',
	'documents.update',
	'documents.upload',
	'documents.url.create',
	'favorites.get',
	'faxes.send',
	'fieldInvite.create',
	'fieldInvite.delete',
	'fieldinvite.resend',
	'folders.documentTemplatesPinned.get',
	'folders.documents.update',
	'folders.get',
	'import.documentTemplates.create',
	'invites.cancel',
	'link.create',
	'merchantAccounts.create',
	'merchantAccounts.delete',
	'merchantAccounts.get',
	'organizations.activity.get',
	'organizations.admins.create',
	'organizations.admins.delete',
	'organizations.admins.list',
	'organizations.admins.update',
	'organizations.adminsAccept.create',
	'organizations.adminsDecline.create',
	'organizations.allowedTeamAdmins.create',
	'organizations.allowedTeamAdmins.get',
	'organizations.allowedTeamAdmins.update',
	'organizations.brand.delete',
	'organizations.brand.get',
	'organizations.brand.update',
	'organizations.brands.create',
	'organizations.brands.delete',
	'organizations.brands.getOrganizationBrand',
	'organizations.brands.getOrganizationBrands',
	'organizations.brands.update',
	'organizations.brandsResourcesEditor.delete',
	'organizations.brandsResourcesEditor.get',
	'organizations.brandsResourcesEditor.update',
	'organizations.brandsResourcesEmailGeneral.delete',
	'organizations.brandsResourcesEmailGeneral.get',
	'organizations.brandsResourcesEmailGeneral.update',
	'organizations.brandsResourcesEmailInvite.delete',
	'organizations.brandsResourcesEmailInvite.get',
	'organizations.brandsResourcesEmailInvite.update',
	'organizations.brandsResourcesEmailInviteCanceled.delete',
	'organizations.brandsResourcesEmailInviteCanceled.get',
	'organizations.brandsResourcesEmailInviteCanceled.update',
	'organizations.brandsResourcesEmailInviteCompleted.delete',
	'organizations.brandsResourcesEmailInviteCompleted.get',
	'organizations.brandsResourcesEmailInviteCompleted.update',
	'organizations.brandsResourcesEmailInviteReassign.delete',
	'organizations.brandsResourcesEmailInviteReassign.get',
	'organizations.brandsResourcesEmailInviteReassign.update',
	'organizations.brandsResourcesEmailInviteReminder.delete',
	'organizations.brandsResourcesEmailInviteReminder.get',
	'organizations.brandsResourcesEmailInviteReminder.update',
	'organizations.brandsResourcesGeneral.delete',
	'organizations.brandsResourcesGeneral.get',
	'organizations.brandsResourcesGeneral.update',
	'organizations.brandsResourcesLogo.create',
	'organizations.brandsResourcesLogo.delete',
	'organizations.brandsResourcesLogo.get',
	'organizations.create',
	'organizations.delete',
	'organizations.documents.search',
	'organizations.get',
	'organizations.logo.create',
	'organizations.logo.delete',
	'organizations.members.create',
	'organizations.members.delete',
	'organizations.members.list',
	'organizations.membersAccept.create',
	'organizations.membersDecline.create',
	'organizations.membersLastLogins.export',
	'organizations.membersLastLogins.get',
	'organizations.merchantaccount.create',
	'organizations.merchantaccount.delete',
	'organizations.merchantaccount.get',
	'organizations.move',
	'organizations.settings.get',
	'organizations.settings.update',
	'organizations.update',
	'organizations.usersActivity.export',
	'organizations.usersActivity.get',
	'paidRequestLogs.export',
	'paidRequestLogs.get',
	'paidRequestMonthlyTotals.get',
	'paidRequestTotals.get',
	'requestLogs.getLogs',
	'requestLogs.getRequestLog',
	'search.get',
	'sharedEntities.create',
	'signingSessionSettings.create',
	'signingSessionSettings.delete',
	'signingSessionSettings.get',
	'teams.admin.create',
	'teams.admin.delete',
	'teams.admins.get',
	'teams.create',
	'teams.delete',
	'teams.getTeam',
	'teams.getUserSTeams',
	'teams.members.get',
	'teams.request.create',
	'teams.request.get',
	'teams.request.updateAcceptOrDeclineInvitationToATeam',
	'teams.request.updateTeamInviteStatus',
	'teams.sharedDocumentFolder.create',
	'teams.sharedDocumentFolder.delete',
	'teams.transferownership.create',
	'teams.update',
	'teams.user.delete',
	'templates.bulkinvite.create',
	'templates.copies.list',
	'templates.copyDocumentFromTemplate',
	'templates.copyDuplicateATemplate',
	'templates.create',
	'templates.roles.create',
	'templates.roles.delete',
	'templates.roles.get',
	'templates.roles.update',
	'trash.delete',
	'users.documentgroupTemplates.get',
	'users.documentgroups.get',
	'users.folder.create',
	'users.folder.delete',
	'users.folder.list',
	'users.folder.update',
	'users.getCurrent',
	'users.update',
	'webhookSubscriptions.activate',
	'webhookSubscriptions.callbacks.get',
	'webhookSubscriptions.callbacks.listListOfCallbacks',
	'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription',
	'webhookSubscriptions.callbacks.resend',
	'webhookSubscriptions.create',
	'webhookSubscriptions.deactivate',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type SignNowOperationId = (typeof SIGNNOW_OPERATION_IDS)[number];

export type SignNowOperationInputs = {
	'applications.brand.delete': {
		/** ID of the application. */
		application_id: SignNowJsonValue;
	};
	'applications.brand.get': {
		/** Retrieve branding assigned specifically to the application with or without branding of its parent organization. Possible values: `true` - show organization branding if no specific branding is assigned to the application; `false` - show only the branding specifically assigned to the application… */
		use_hierarchy?: SignNowJsonValue;
		/** ID of the application. */
		application_id: SignNowJsonValue;
	};
	'applications.brand.update': {
		/** ID of the application. */
		application_id: SignNowJsonValue;
		/** ID of the brand that will be assigned. */
		brand_id: string;
	};
	'brands.create': {
		/** Name of the brand. */
		title: string;
	};
	'brands.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.list': Record<string, never>;
	'brands.resourcesEditor.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEditor.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEditor.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Settings of the fields panel on the left sidebar. Available for embedded sending, embedded editor, and FreeForm invite. */
		fields?: {
			/** Whether to show the date field in the fields panel. */
			date?: {
				visibility?: boolean;
			};
			/** Whether to show the text field in the fields panel. */
			text?: {
				visibility?: boolean;
			};
			/** Whether to show the email field in the fields panel. */
			email?: {
				visibility?: boolean;
			};
			/** Whether to show the stamp field in the fields panel. */
			stamp?: {
				visibility?: boolean;
			};
			/** Whether to show the formula field in the fields panel. */
			formula?: {
				visibility?: boolean;
			};
			/** Whether to show the checkbox field in the fields panel. */
			checkbox?: {
				visibility?: boolean;
			};
			/** Whether to show the dropdown field in the fields panel. */
			dropdown?: {
				visibility?: boolean;
			};
			/** Whether to show the fullname field in the fields panel. */
			fullname?: {
				visibility?: boolean;
			};
			/** Whether to show the initials field in the fields panel. */
			initials?: {
				visibility?: boolean;
			};
			/** Whether to show the hyperlink field in the fields panel. */
			hyperlink?: {
				visibility?: boolean;
			};
			/** Whether to show the signature field in the fields panel. */
			signature?: {
				visibility?: boolean;
			};
			/** Whether to show the attachment field in the fields panel. */
			attachment?: {
				visibility?: boolean;
			};
			/** Whether to show the radiobutton field in the fields panel. */
			radiobutton?: {
				visibility?: boolean;
			};
		};
		sidebar?: {
			/** Background color for a signing session sidebar in HEX color code. */
			background?: string;
			/** Whether the sidebar should be visible or not. */
			visibility?: boolean;
		};
		/** Configuration of the toolbar in the header. Available for embedded sending and embedded editor. */
		toolbar?: {
			/** Background color of the toolbar in HEX color code. */
			background?: string;
			/** Whether to show the toolbar in the header. */
			visibility?: boolean;
		};
		/** Settings object that contains attributes for the **More Actions** dropdown button. */
		settings?: {
			/** Whether to show or hide the **More Actions** button. */
			visibility?: boolean;
		};
		/** An object that customizes the authentication page for invites protected by two-factor authentication, including phone calls, SMS, and passwords set by the sender. The `auth-page` is available for document and document group field invites, as well as embedded document and document group invites. */
		'auth-page'?: {
			/** Customizes text prompting the signer to enter the password. */
			'check-pin'?: {
				/** Customizes text for phone/SMS-protected invites. */
				phone?: {
					/** Custom text displayed for phone/SMS-protected invites. */
					'body-text'?: {
						/** Custom text in English. */
						en?: string;
						/** Custom text in Spanish. */
						es?: string;
						/** Custom text in French. */
						fr?: string;
					};
				};
				/** Customizes text for password-protected invites. */
				password?: {
					/** Custom text displayed for password-protected invites. */
					'body-text'?: {
						/** Custom text in English. */
						en?: string;
						/** Custom text in Spanish. */
						es?: string;
						/** Custom text in French. */
						fr?: string;
					};
				};
			};
			/** Customizes a header text displayed to the signer on the two-factor authentication page. */
			'header-text'?: {
				/** Custom header text in English. Placeholders `{sender_email}` and `{document_name}` are available. */
				en?: string;
				/** Custom header text in Spanish. Placeholders `{sender_email}` and `{document_name}` are available. */
				es?: string;
				/** Custom header text in French. Placeholders `{sender_email}` and `{document_name}` are available. */
				fr?: string;
			};
			/** Customizes text with instructions for obtaining a password via voice call or SMS. Displayed only for phone/SMS-protected invites. */
			'request-pin'?: {
				/** Custom text displayed to the signer with instructions for obtaining a password. */
				'body-text'?: {
					/** Custom text with instructions in English. */
					en?: string;
					/** Custom text with instructions in Spanish. */
					es?: string;
					/** Custom text with instructions in French. */
					fr?: string;
				};
			};
		};
		/** Navigation object that contains attributes for the navigation elements. */
		navigation?: {
			/** Whether to show or hide the navigation elements. */
			visibility?: boolean;
		};
		'sender-info'?: {
			/** Whether the **Contact Sender** option on the **More Actions** menu should be visible or not. */
			visibility?: boolean;
			/** The name of the sender that should appear if a signer clicks **Contact Sender**. */
			'contact-name'?: string;
			/** The email of the sender that should appear if a signer clicks **Contact Sender**. */
			'contact-email'?: string;
		};
		/** Object that defines the visibility and text for the closing options. */
		'close-button'?: {
			/** Localized text for the closing options in signing session, embedded sending and editor modes. */
			title?: {
				/** Customizes text of the **Save and Close** button in the editor. Available for the embedded editor and embedded sending mode. */
				editor?: {
					/** Button title in English. */
					en?: string;
					/** Button title in Spanish. */
					es?: string;
					/** Button title in French. */
					fr?: string;
				};
				/** Customizes text of the **Save Progress and Finish Later** option during the signing session. */
				signing?: {
					/** Text in English for signing session. */
					en?: string;
					/** Text in Spanish for signing session. */
					es?: string;
					/** Text in French for signing session. */
					fr?: string;
				};
			};
			/** Whether the **Close** button (in the header in view mode) or **Save progress and Finish Later** option (in the **More Actions** menu during the signing session) should be visible. */
			visibility?: boolean;
		};
		/** Progress bar object that contains attributes for the progress bar elements. */
		'progress-bar'?: {
			/** Default color of the progress bar. */
			'default-color'?: string;
			/** Progress bar color when the signer has completed or partially completed the invite to sign. */
			'completed-color'?: string;
		};
		'support-chat'?: {
			/** Whether the support chat icon should be visible or not. */
			visibility?: string;
		};
		/** Accessibility object that contains attributes for the accessibility button. */
		accessibility?: {
			/** Text color of the button in HEX color code. */
			color?: string;
			/** Border color of the button in HEX color code. */
			border?: string;
			/** Whether to enable or disable the accessibility mode. By default accessibility is off. */
			enabled?: boolean;
			/** Background color of the button in HEX color code. */
			background?: string;
			/** Whether to show or hide the accessibility option in the **More Actions** menu. */
			visibility?: boolean;
			/** Text color of the button in HEX color code when the accessibility button is hovered over. */
			'hover-color'?: string;
			/** Text color of the button in HEX color code when accessibility is on. */
			'active-color'?: string;
			/** Border button color in HEX color code when the accessibility button is hovered over. */
			'hover-border'?: string;
			/** Border button color in HEX color code when accessibility is on. */
			'active-border'?: string;
			/** Background button color in HEX color code when the accessibility button is hovered over. */
			'hover-background'?: string;
			/** Background button color in HEX color code when accessibility is on. */
			'active-background'?: string;
		};
		/** Customization of the page that opens after a document is signed or declined. */
		'complete-page'?: {
			/** Custom text that appears on the page after a signer confirms declining a document. */
			decline?: {
				'body-text'?: {
					/** Decline main text in English. */
					en?: string;
					/** Decline main text in Spanish. */
					es?: string;
					/** Decline main text in French. */
					fr?: string;
				};
				'header-text'?: {
					/** Decline header text in English. */
					en?: string;
					/** Decline header text in Spanish. */
					es?: string;
					/** Decline header text in French. */
					fr?: string;
				};
			};
			/** Custom text that appears on the page after a signer completes a document. */
			success?: {
				'body-text'?: {
					/** Success main text in English. */
					en?: string;
					/** Success main text in Spanish. */
					es?: string;
					/** Success main text in French. */
					fr?: string;
				};
				'header-text'?: {
					/** Success header text in English. */
					en?: string;
					/** Success header text in Spanish. */
					es?: string;
					/** Success header text in French. */
					fr?: string;
				};
			};
			registration?: {
				/** Whether the registration button on the completion page should be visible or not for new users. */
				visibility?: boolean;
			};
			'button-download'?: {
				/** Whether the button to download a document on the completion page should be visible or not. */
				visibility?: boolean;
			};
			'button-to-signnow'?: {
				/** Whether the button with a link to signNow on the completion page should be visible or not. */
				visibility?: boolean;
			};
		};
		/** Configuration of the document name. Available for embedded signing, embedded sending (in the editor), embedded editor, FreeForm invite, and embedded view. */
		'document-name'?: {
			/** Whether to show the document name in the header. */
			visibility?: boolean;
		};
		/** Configuration of the left-side editing tools panel. Available for embedded sending, embedded editor, and FreeForm invite. */
		'editing-tools'?: {
			/** Background color of the editing tools panel in HEX color code. */
			background?: string;
		};
		/** An object that determines the availability of the decline option to the recipient. */
		'decline-button'?: {
			/** Whether the **Decline** option should be visible in the **More Actions** menu. */
			visibility?: boolean;
		};
		/** Configuration of the Default fields tab. Available for embedded sending and embedded editor. */
		'default-fields'?: {
			/** Whether to show the Default fields tab in the left sidebar. When set to `false`, the Custom fields tab becomes the only tab and the Default / Custom fields tab switcher disappears. The default value is `true`. */
			visibility?: boolean;
		};
		/** Configuration of the Element settings in the right sidebar. The Element settings allows users to customize field settings. Available for embedded sending and embedded editor. */
		'field-settings'?: {
			/** Whether to show the Element settings button on the right side of the header. The default value is `true`. */
			visibility?: boolean;
		};
		'page-dimension'?: {
			/** The dimension of the signing session page when it is opened in percents. */
			percent?: number;
		};
		/** Configuration of the Open Preview button in the toolbar. Available for embedded sending and embedded editor. */
		'preview-button'?: {
			/** Whether to show the Open Preview button in the toolbar. */
			visibility?: boolean;
		};
		'complete-footer'?: {
			/** Whether the footer about completion of all the required fields should be visible or not. */
			visibility?: boolean;
			'custom-text'?: {
				/** Footer text in English. */
				en?: string;
				/** Footer text in Spanish. */
				es?: string;
				/** Footer text in French. */
				fr?: string;
			};
		};
		/** Configuration of the Continue button. Available for embedded sending. */
		'continue-button'?: {
			/** Whether to show the Continue button in the header. */
			visibility?: boolean;
		};
		/** An object that defines the download options for the recipient. */
		'download-button'?: {
			/** Defines the visibility of the **Download** and **History** buttons during the signing session and **Download**, **Download With History** and **Document History** buttons in view mode. */
			visibility?: boolean;
		};
		/** Configuration of the request payment option in the editor. Available for embedded sending and embedded editor. */
		'request-payment'?: {
			/** Whether to show the Payment Request option in the settings dropdown. */
			visibility?: boolean;
		};
		/** Settings configured for the signing experience. */
		'signing-settings'?: {
			/** Whether to guide signers through required fields only. `true` - the **Go Through Required Fields** checkbox is checked in **More Actions**; the signer will be guided only through required fields; `false` – the **Go Through Required Fields** checkbox is not checked in **More Actions**; the signer… */
			'guide-signers-only-through-required-fields'?: boolean;
			/** Whether to offer a signer to automatically apply signature and initials to all corresponding empty fields in a document after filling out the first field. `true` – the signer will be prompted to automatically fill all empty signature and initials fields after completing the first one; `false` –… */
			'auto-apply-signatures-and-initials-to-document-fields'?: boolean;
		};
		/** Configuration of the Manage Recipients link. Available for embedded sending and embedded editor. */
		'manage-recipients'?: {
			/** Whether to show the Manage Recipients link. */
			visibility?: boolean;
		};
		/** Configuration of the steps progress bar. Available for embedded sending and embedded editor. */
		'step-progress-bar'?: {
			/** Whether to show the steps progress bar in the header. */
			visibility?: boolean;
		};
		/** Configuration of the Thumbnails button in the toolbar. Available for embedded sending and embedded editor. */
		'thumbnails-button'?: {
			/** Whether to show the Thumbnails button in the toolbar. */
			visibility?: boolean;
		};
		/** Custom message in the pop-up that appears when a signer clicks the **Decline** button. The signer needs to confirm declining the document. */
		'decline-invite-text'?: {
			/** Custom welcome message in English that can be updated. Placeholders {invite_owner_email} and {document_name} are available. */
			en?: string;
			/** Custom welcome message in Spanish that can be updated. Placeholders {invite_owner_email} and {document_name} are available. */
			es?: string;
			/** Custom welcome message in French that can be updated. Placeholders {invite_owner_email} and {document_name} are available. */
			fr?: string;
		};
	};
	'brands.resourcesEmailCcInvite.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInvite.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInvite.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{sender_email}` is available. */
			subject?: string;
			/** Email header text. Placeholder `{sender_email}` is available. */
			body_header?: string;
			/** Custom CC message text. Placeholder `{cc_emails}` that lists other recipients of CC emails is available. */
			ccd_message?: string;
			/** Email body text. Placeholders `{document_name}`, `{sender_email}`, and `{signer_email}` are available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`,… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailCcInviteCompleted.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteCompleted.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteCompleted.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. Placeholder `{document_name}` is available. */
			body_header?: string;
			/** Custom CC message text. Placeholder `{cc_emails}` that lists other recipients of CC emails is available. */
			ccd_message?: string;
			/** Email body text. Placeholders `{document_name}` and `{sender_email}` are available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailCcInviteReassign.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteReassign.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteReassign.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{sender_email}` is available. */
			subject?: string;
			/** Email header text. */
			body_header?: string;
			/** Custom CC message text. Placeholder `{cc_emails}` that lists other recipients of CC emails is available. */
			ccd_message?: string;
			/** Email body text. Placeholders `{document_name}`, `{sender_email}`, `{old_signer_email}`, and `{new_signer_email}` are available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailCcInviteSigned.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteSigned.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteSigned.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{signer_email}` is available. */
			subject?: string;
			/** Email header text. Placeholder `{signer_email}` is available. */
			body_header?: string;
			/** Custom CC message text. Placeholder `{cc_emails}` that lists other recipients of CC emails is available. */
			ccd_message?: string;
			/** Email body text. Placeholders `{signer_email}`, `{document_name}`, and `{sender_email}` are available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`,… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailCcInviteStepCompleted.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteStepCompleted.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailCcInviteStepCompleted.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. Placeholder `{step_number}` is available. */
			body_header?: string;
			/** Custom CC message text. Placeholder `{cc_emails}` that lists other recipients of CC emails is available. */
			ccd_message?: string;
			/** Email body text. Placeholders `{step_number}` and `{document_name}` are available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailGeneral.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailGeneral.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailGeneral.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** CCD section of the invite emails. */
		ccd?: {
			/** Whether or not to show the list of CCD emails in the invite emails. */
			visibility?: boolean;
		};
		/** Logo object in the email. */
		logo?: {
			/** Logo position on the page. Possible values: left, middle, right. */
			position?: string;
		};
		/** **View Document** button object. */
		buttons?: {
			/** **View Document** button text color in HEX color code. */
			color?: string;
			/** **View Document** button background color in HEX color code. */
			background?: string;
		};
		/** Email address that will be prefilled in the to field when user clicks the **Contact Sender** button and an email service opens. */
		sender_email?: string;
		/** Contact sender section of the emails. */
		contact_sender?: {
			/** Whether or not to show the Contact Sender section in the emails. */
			visibility?: boolean;
		};
		/** **Contact Sender** button object. */
		secondary_buttons?: {
			/** **Contact Sender** button text color in HEX color code. */
			color?: string;
			/** **Contact Sender** button background color in HEX color code. */
			background?: string;
		};
		/** Whether or not to show links to SignNow mobile apps. */
		signnow_references?: boolean;
		/** When a signer completes a document, whether to show or hide an image instruction on how to download the completed document. */
		hide_download_image?: boolean;
	};
	'brands.resourcesEmailInvite.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInvite.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInvite.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailInviteCanceled.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteCanceled.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteCanceled.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailInviteCompleted.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteCompleted.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteCompleted.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailInviteReassign.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteReassign.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteReassign.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
			/** Email message from the signer who forwarded the email. Placeholder {email_from} is available. */
			forward_message?: string;
		};
	};
	'brands.resourcesEmailInviteReminder.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteReminder.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailInviteReminder.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'brands.resourcesEmailLogo.create': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Logo image file for emails. */
		logo?: SignNowJsonValue;
	};
	'brands.resourcesEmailLogo.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailLogo.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesEmailLogo.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Public URL of the email logo image. SignNow downloads the image from this URL. */
		url: string;
	};
	'brands.resourcesGeneral.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesGeneral.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesGeneral.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Icons object that contains attributes for all icons in the resource. */
		icons?: {
			/** Text color in HEX color code. */
			color?: string;
			/** Border color in HEX color code. */
			border?: string;
			/** Background color in HEX color code. */
			background?: string;
			/** Text color in HEX color code when the button is hovered over. */
			'hover-color'?: string;
			/** Border color in HEX color code when the button is hovered over. */
			'hover-border'?: string;
			/** Background color in HEX color code when the button is hovered over. */
			'hover-background'?: string;
		};
		/** Text object that contains attributes for texts in the resource. */
		texts?: {
			/** Text color in the HEX color code. */
			color?: string;
		};
		/** Header object. Contains attributes for headers. */
		header?: {
			/** Background color in HEX color code. */
			background?: string;
		};
		/** Button object that contains `primary`, `secondary`, `default`, and `dropdown` button attributes. */
		buttons?: {
			/** Default button object. */
			default?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Primary button object. */
			primary?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Dropdown button object. */
			dropdown?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Secondary button object. */
			secondary?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
		};
		/** Defines hyperlink colors for default, hover, and active (clicked) states. Available for embedded sending and embedded editor. */
		hyperlink?: {
			/** Default color of the hyperlink text in HEX color code. */
			color?: string;
			/** Color of the hyperlink text when hovered in HEX color code. */
			'hover-color'?: string;
			/** Color of the hyperlink text when clicked in HEX color code. */
			'active-color'?: string;
		};
		'help-center'?: {
			/** Whether the button with a link to signNow help center should be visible or not. */
			visibility?: boolean;
		};
		/** Consent text object that contains attributes for consent text that appears when a signer opens the document. Consent text appears if sender is in organization and consent text is enabled for the organization. */
		'consent-text'?: {
			/** Custom consent text in English that can be updated. Placeholder {sender_email} is available. */
			en?: string;
			/** Custom consent text in Spanish that can be updated. Placeholder {sender_email} is available. */
			es?: string;
			/** Custom consent text in French that can be updated. Placeholder {sender_email} is available. */
			fr?: string;
		};
		/** Main background color in HEX color code. */
		'main-background'?: string;
		/** Welcome message object that contains attributes for a welcome message that appears when a signer opens the document or clicks the notification icon on the header. */
		'welcome-message'?: {
			/** Custom welcome message. */
			'body-text'?: {
				/** Custom welcome message in English that can be updated. Placeholder {sender_email} is available. */
				en?: string;
				/** Custom welcome message in Spanish that can be updated. Placeholder {sender_email} is available. */
				es?: string;
				/** Custom welcome message in French that can be updated. Placeholder {sender_email} is available. */
				fr?: string;
			};
			/** Whether a welcome message should appear or not. */
			visibility?: boolean;
			/** Custom text displayed in the welcome message header. */
			'header-text'?: {
				/** Custom header text in English. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				en?: string;
				/** Custom header text in Spanish. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				es?: string;
				/** Custom header text in French. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				fr?: string;
			};
		};
	};
	'brands.resourcesLogo.create': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Logo image file. */
		logo: SignNowJsonValue;
	};
	'brands.resourcesLogo.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesLogo.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesLogo.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Link address to the logo file. */
		url: string;
	};
	'brands.resourcesSendInvite.delete': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesSendInvite.get': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'brands.resourcesSendInvite.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Configuration of the From field. */
		from?: {
			/** Whether to show the From field. */
			visibility?: boolean;
		};
		/** Configuration of the header. */
		header?: {
			/** Whether to show the header. */
			visibility?: boolean;
		};
		/** Configuration of the settings button (gear icon). */
		settings?: {
			/** Whether to show the settings (gear icon). */
			visibility?: boolean;
		};
		/** Configuration of the CC recipients field. */
		'cc-recipients'?: {
			/** Whether to show the CC recipients field. */
			visibility?: boolean;
		};
		/** Configuration of the preview panel. */
		'preview-panel'?: {
			/** Background color of the preview panel in HEX color code. */
			background?: string;
			/** Whether to show the preview panel. */
			visibility?: boolean;
		};
		/** Configuration of the settings panel. */
		'settings-panel'?: {
			/** Background color of the settings panel in HEX color code. */
			background?: string;
		};
		/** Configuration of the Add Payment Request link and Request a Payment option. */
		'request-payment'?: {
			/** Whether to show the Add Payment Request link on the Send Invite page and the Request a Payment toggle in Advanced Options (More > Advanced Options). */
			visibility?: boolean;
		};
		/** Configuration of the Customize Message button. */
		'customize-message'?: {
			/** Whether to show the Customize Message button. */
			visibility?: boolean;
		};
	};
	'brands.templateFile.get': Record<string, never>;
	'brands.update': {
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** The name of the brand. */
		title: string;
	};
	'brands.uploadFile.create': {
		/** @/path/to/your/file.json */
		file: SignNowJsonValue;
	};
	'crm.contacts.create': {
		/** The new contact email address. */
		email: string;
		/** Object that holds details of the phone number. */
		phone?: {
			/** Contact phone number. Must be 10 or 16 characters. */
			number?: string;
			/** Contact country code. Must be 2 characters. */
			country_code?: string;
		};
		/** Object that holds details about the contact address. */
		address?: {
			/** The city where the contact is located. Maximum 128 characters. */
			city?: string;
			/** The state where the contact is located (only for United States). Maximum 128 characters. */
			state?: string;
			/** The street where the contact is located. Maximum 255 characters. */
			street?: string;
			/** The country where the contact is located. Required when `zip_code` parameters is specified. */
			country?: string;
			/** Zip code of the area where the contact is located. Maximum 10 characters. */
			zip_code?: string;
			/** The apartment office where the contact is located. Maximum 255 characters. */
			apartment?: string;
		};
		/** Object that holds details about the company that this contact represents. */
		company?: {
			/** The name of the company. Maximum 128 characters. */
			name?: string;
			/** Job title of the contact in this company. Maximum 128 characters. */
			job_title?: string;
		};
		/** The new contact last name. Maximum 128 characters. */
		last_name?: string;
		/** The new contact first name. Maximum 128 characters. */
		first_name?: string;
		/** Contact description. Maximum 408 characters. */
		description?: string;
	};
	'crm.contacts.delete': {
		/** The ID of the CRM contact. */
		contact_id: SignNowJsonValue;
	};
	'crm.contacts.get': {
		/** The ID of the CRM contact. */
		contact_id: SignNowJsonValue;
	};
	'crm.contacts.import': {
		/** CSV file to import. Maximum size: 5 MB. Maximum rows: 3000 (excluding header). */
		file: FileInput;
		/** Duplicate handling strategy. Allowed values: `skip`, `replace`. If omitted, the request returns `409 Conflict` when contacts with matching emails already exist. */
		duplicates?: string;
		/** Maps the contact email to a CSV column. The value is the column header name in your CSV. Required. Email values in the column must be valid and cannot end with `@no.reply`. Example value: `Email`. */
		'mapping[email]': string;
		/** Maps the contact first name to a CSV column. The value is the column header name. Maximum 128 characters. Example value: `First Name`. */
		'mapping[first_name]'?: string;
		/** Maps the contact last name to a CSV column. The value is the column header name. Maximum 128 characters. Example value: `Last Name`. */
		'mapping[last_name]'?: string;
		/** Maps the contact description to a CSV column. The value is the column header name. Maximum 408 characters. Example value: `Description`. */
		'mapping[description]'?: string;
		/** Maps the contact phone number to a CSV column. The value is the column header name. Phone values must contain 10–15 digits; country code is auto-detected from the format. Example value: `Phone`. */
		'mapping[phone]'?: string;
		/** Maps the company name to a CSV column. The value is the column header name. Maximum 128 characters. Example value: `Company Name`. */
		'mapping[company][name]'?: string;
		/** Maps the contact job title to a CSV column. The value is the column header name. Maximum 128 characters. Example value: `Job Title`. */
		'mapping[company][job_title]'?: string;
		/** Maps the contact country to a CSV column. The value is the column header name. Country values must use ISO 2-character codes. Required when `mapping[address][zip_code]` is provided. Example value: `Country`. */
		'mapping[address][country]'?: string;
		/** Maps the street address to a CSV column. The value is the column header name. Maximum 255 characters. Example value: `Street Address`. */
		'mapping[address][street]'?: string;
		/** Maps the apartment / unit to a CSV column. The value is the column header name. Maximum 255 characters. Example value: `Apartment`. */
		'mapping[address][apartment]'?: string;
		/** Maps the city to a CSV column. The value is the column header name. Maximum 128 characters. Example value: `City`. */
		'mapping[address][city]'?: string;
		/** Maps the state to a CSV column. The value is the column header name. United States only. Maximum 128 characters. Example value: `State`. */
		'mapping[address][state]'?: string;
		/** Maps the zip code to a CSV column. The value is the column header name. Maximum 10 characters. Requires `mapping[address][country]` to be provided. Example value: `ZIP Code`. */
		'mapping[address][zip_code]'?: string;
	};
	'crm.contacts.list': {
		/** Default value: `sort[last_interaction_at] = 'desc'`. Allowed values: `asc` - ascending order.; `desc` - descending order. */
		sort?: SignNowJsonValue;
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'crm.contacts.update': {
		/** The ID of the CRM contact. */
		contact_id: SignNowJsonValue;
		/** The new contact email address. */
		email: string;
		/** Object that holds details of the phone number. */
		phone?: {
			/** Contact phone number. Must be 10 or 16 characters. */
			number?: string;
			/** Contact country code. Must be 2 characters. */
			country_code?: string;
		};
		/** Object that holds details about the contact address. */
		address?: {
			/** The city where the contact is located. Maximum 128 characters. */
			city?: string;
			/** The state where the contact is located (only for United States). Maximum 128 characters. */
			state?: string;
			/** The street where the contact is located. Maximum 255 characters. */
			street?: string;
			/** The country where the contact is located. Required when `zip_code` parameters is specified. */
			country?: string;
			/** Zip code of the area where the contact is located. Maximum 10 characters. */
			zip_code?: string;
			/** The apartment office where the contact is located. Maximum 255 characters. */
			apartment?: string;
		};
		/** Object that holds details about the company that this contact represents. */
		company?: {
			/** The name of the company. Maximum 128 characters. */
			name?: string;
			/** Job title of the contact in this company. Maximum 128 characters. */
			job_title?: string;
		};
		/** The new contact last name. Maximum 128 characters. */
		last_name?: string;
		/** The new contact first name. Maximum 128 characters. */
		first_name?: string;
		/** Contact description. Maximum 408 characters. */
		description?: string;
	};
	'crm.contactsGroups.list': {
		/** Contact ID. */
		contact_id: SignNowJsonValue;
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
	};
	'crm.contactsUsers.delete': {
		/** The user ID to revoke access from. */
		user_id: SignNowJsonValue;
		/** The shared CRM Contact ID. */
		contact_id: SignNowJsonValue;
	};
	'crm.contactsUsers.get': {
		/** ID of the CRM contact. */
		contact_id: SignNowJsonValue;
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
	};
	'crm.contactsUsers.update': {
		/** ID of the CRM contact. */
		contact_id: SignNowJsonValue;
		/** The object that holds contact items to be shared. Maximum 100 items. */
		data: Array<{
			/** Email address of the CRM contact that will be shared. */
			email: string;
			/** Must be `view_only`. */
			permission: string;
		}>;
	};
	'crm.groups.create': {
		/** The new contact group name. */
		name: string;
	};
	'crm.groups.delete': {
		/** ID of the contact group. */
		group_id: SignNowJsonValue;
	};
	'crm.groups.get': {
		/** ID of the contact group. */
		group_id: SignNowJsonValue;
	};
	'crm.groups.list': {
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'crm.groups.update': {
		/** ID of the contact group. */
		group_id: SignNowJsonValue;
		/** The updated group name. */
		name: string;
	};
	'crm.groupsContacts.delete': {
		/** ID of the contact. */
		contact_id: SignNowJsonValue;
		/** ID of the contact group. */
		group_id: SignNowJsonValue;
	};
	'crm.groupsContacts.get': {
		/** ID of the group. */
		group_id: SignNowJsonValue;
		/** Format: `sort[last_interaction_at]="desc"`. Allowed values: `asc` for ascending order, `desc` for descending order. */
		sort?: SignNowJsonValue;
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filter?: string;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'crm.groupsContacts.update': {
		/** ID of the contact. */
		contact_id: SignNowJsonValue;
		/** ID of the contact group. */
		group_id: SignNowJsonValue;
	};
	'crm.users.list': {
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
	};
	'documentGenerations.status.get': {
		/** ID of the document generation process. */
		process_id: SignNowJsonValue;
	};
	'documentGenerations.upload': {
		/** The `.docx` file to upload. Maximum size: 10 MB. */
		file: FileInput;
		/** A JSON string containing variable mappings. Keys correspond to tag names in the `.docx` template; values are the pre-filled text for each tag. Supports arrays of objects for repeating sections, such as tables and lists. Example for a document with a Products table: `{"Products": [{"ItemPrice":… */
		data: string;
		/** If `true`, a single document is generated. If `false`, a document group is generated. */
		single_document?: boolean;
	};
	'documentGenerations.url.create': {
		/** An object containing variable mappings. Keys correspond to tag names in the `.docx` template; values are the pre-filled text for each tag. Supports arrays of objects for repeating sections (e.g., tables, lists). */
		data: Record<string, SignNowJsonValue>;
		/** Publicly accessible URL to the `.docx` file. */
		docx_url: string;
		/** If `true`, a single document is generated. If `false`, a document group is generated. */
		single_document?: boolean;
	};
	'documentGroupTemplates.copies.get': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** Sort results by the date of the last update, the creation date, or the document group name. Possible values: `updated`, `created`, and `document_group_name`. */
		sort_by?: SignNowJsonValue;
		/** Sort results in descending or ascending order. Possible values: `asc`, `desc`. */
		sort_order?: SignNowJsonValue;
		/** Page number to display in the results. For example, if `page=2` and `per_page=10`, you'll get results from 11 to 20. */
		page?: SignNowJsonValue;
		/** Number of document groups displayed per page. */
		per_page?: SignNowJsonValue;
		/** Filter results by document group template signing status. Possible values: `waiting-for-me`, `waiting-for-others`, `signed`, `pending`, `has-invites`, `expired`. */
		'filters[signing_status]'?: SignNowJsonValue;
		/** Search by key (word, part of word, or phrase). */
		search_key?: SignNowJsonValue;
		/** Specify where to look for the `search_key`. Possible values: `document-name`, `signer-email`, `inviter-email`, `document-text`, and `document-id`. */
		search_by?: SignNowJsonValue;
		/** Filter results by declined or undelivered document group templates. Possible values: `declined`, `undelivered`. */
		'filters[entity_labels]'?: SignNowJsonValue;
	};
	'documentGroupTemplates.copy': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** The name of the new document group template copy. */
		name: string;
		/** ID of the folder where the new doc group template copy must be saved. Must be saved to a Templates folder or any of its sub-folders. */
		folder_id?: string;
	};
	'documentGroupTemplates.create': {
		/** Document group template name. */
		name: string;
		/** ID of the templates folder that will be used to create a document group template. If provided, must refer to a valid and accessible folder of templates. */
		folder_id?: string;
	};
	'documentGroupTemplates.documentGroup.create': {
		/** Document group template unique ID. */
		unique_id: SignNowJsonValue;
		/** ID of the folder. */
		folder_id?: string;
		/** Name of the Document Group. */
		group_name: string;
		/** Timestamp of client. */
		client_timestamp?: string;
	};
	'documentGroupTemplates.get': {
		/** ID of the document group template. */
		document_group_template_id: SignNowJsonValue;
		/** Related resource to include in the response. */
		include?: 'documents.fields';
	};
	'documentGroupTemplates.move': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** ID of the destination folder. Accepts any folder within the team hierarchy (including nested subfolders), a personal `Templates` folder or subfolder, or the `Trash` folder. */
		folder_id: string;
		/** Whether to move active document groups that are based on the template. */
		with_templates?: boolean;
	};
	'documentGroupTemplates.recipients.get': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
	};
	'documentGroupTemplates.recipients.update': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** List of cc recipient emails. */
		cc?: Array<string>;
		/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
		order_type?:
			| 'at_the_same_time'
			| 'recipient_order'
			| 'advanced_order'
			| null;
		/** List of document group template recipients. Should contain at least one recipient. */
		recipients: Array<{
			/** Recipient's name. */
			name: string;
			/** Recipient's email address. */
			email?: string;
			/** Recipient's order of signing. */
			order: number;
			/** List of documents, recipient roles, and allowed actions. Should contain at least one document. */
			documents: Array<{
				/** Document ID. */
				id?: string;
				/** Recipient's role name. */
				role?: string;
				/** Allowed action with a document. Possible values: `view`, `sign`, `approve`. */
				action?: 'sign' | 'view' | 'approve';
			}>;
			/** Signature invite attributes. */
			attributes?: {
				/** Invite email message. */
				message?: string;
				/** Invite email subject. */
				subject?: string;
				/** Reminder email settings. Available for `sign` action. */
				reminder?: {
					/** Send the reminder email to the recipient after the set amount of days.`remind_after` must be less than `expiration_days`. */
					remind_after?: number;
					/** Send the reminder email to the recipient in a set amount of days before the invite expiration.`remind_before` must be less than `expiration_days`. */
					remind_before?: number;
					/** Send the reminder email to the recipient every set amount of days.`remind_repeat` must be less than `attributes.expiration_days`. */
					remind_repeat?: number;
				};
				/** The URL that opens after the recipient completes the document. */
				redirect_uri?: string;
				/** Recipient authentication settings. Available for recipients with `sign` and `approve` actions. Can not be used when `allow_forwarding` is set to `true`. */
				authentication?: {
					/** Type of the recipient authentication: `phone`, `password`, `sn_login` (the recipient signs in to SignNow), or `sso_login` (the recipient signs in through SSO; requires an active SSO configuration for the organization). */
					type?: string;
					/** The phone number for the recipient's authentication. Used with type `phone`. */
					phone?: string;
					/** The password to unlock the document group template. Used with type `password`. */
					value?: string;
					/** Authentication method. Used with type `phone`. Should be `sms` or `phone_call`. */
					method?: 'sms' | 'phone_call';
					/** Custom SMS message sent to the recipient, containing the {password} placeholder. Used with the `sms` method. Without this parameter, the signer receives a default SMS with an autogenerated password (unlock code): “SignNow document invite unlock code: 123456.” */
					sms_message?: string;
				};
				/** Set to `true` if the document sender is also a recipient. Available for `sign` action. */
				i_am_recipient?: boolean;
				/** Days until the invite expires. Available for `sign`and `approve` actions. */
				expiration_days?: number;
				/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
				redirect_target?: 'blank' | 'self';
				/** Whether recipients are allowed to reassign the invite to a different email address. Available for `sign` action. */
				allow_forwarding?: boolean;
				/** The link that opens when a signer clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. Available for `sign` action. */
				close_redirect_uri?: string;
				/** Whether to show the Decline button on signature fields. Available for `sign` action. */
				show_decline_button?: boolean;
				/** The URL that opens after the recipient declines the document. Available for `sign` action. */
				decline_redirect_uri?: string;
			};
		}>;
		/** Default `reminder` applied to all recipients in the invite. */
		general_reminder?: {
			/** Days after invite is sent before a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_after?: number;
			/** Days before expiration when a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_before?: number;
			/** Days between repeated reminders. */
			remind_repeat?: number;
		};
		/** List of recipients that are not assigned to documents in the document group template. */
		unmapped_documents?: Array<{
			/** Document ID. */
			id?: string;
			/** Recipient's role name. */
			role?: string;
			/** Allowed action with a document. Possible values: `view`, `sign`, `approve`. */
			action?: 'sign' | 'view' | 'approve';
		}>;
		/** Default `expiration_days` applied to all recipients in the invite. Min: `1`, Max: `180`. Default: `30`. */
		general_expiration_days?: number;
		/** List of recipients with unassigned documents that need to be filled out and completed. */
		allowed_unmapped_sign_documents?: Array<{
			/** Document ID. */
			id?: string;
			/** Recipient's role name. */
			role?: string;
			/** Recipient's name. */
			recipient?: string;
		}>;
	};
	'documentGroupTemplates.roles.create': {
		/** Document group template ID. */
		document_group_template_id: SignNowJsonValue;
		/** Role to assign. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
		/** Email address of the user to share with. */
		email: string;
		/** Custom message to include in the notification email. */
		message?: string;
	};
	'documentGroupTemplates.roles.delete': {
		/** Document group template ID. */
		document_group_template_id: SignNowJsonValue;
		/** ID of the user to unshare. */
		user_id: SignNowJsonValue;
	};
	'documentGroupTemplates.roles.deleteMany': {
		/** Document group template ID. */
		document_group_template_id: SignNowJsonValue;
	};
	'documentGroupTemplates.roles.get': {
		/** Document group template ID. */
		document_group_template_id: SignNowJsonValue;
		/** Number of items per page. Min: `1`, Max: `100`. Default: `15`. */
		per_page?: SignNowJsonValue;
		/** Page number. Min: `1`. Default: `1`. */
		page?: SignNowJsonValue;
	};
	'documentGroupTemplates.roles.update': {
		/** Document group template ID. */
		document_group_template_id: SignNowJsonValue;
		/** ID of the user whose role is being changed. */
		user_id: SignNowJsonValue;
		/** New role to assign. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
	};
	'documentGroupTemplates.templates.create': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** ID of the document to be added to the document group template. Only one parameter (`document_id` or `template_id`) should be provided per request. */
		document_id: string;
		/** ID of the template to be added to the document group template. Only one parameter (`document_id` or `template_id`) should be provided per request. */
		template_id: string;
	};
	'documentGroupTemplates.update': {
		/** ID of the document group template. */
		doc_group_template_id: SignNowJsonValue;
		/** List of document IDs in the document group template. */
		order?: Array<string>;
		/** Name of the document group template. */
		template_group_name?: string;
		/** Specifies the action to be taken upon invite completion. Allowed values: `documents_and_attachments`: Email documents and attachments to all parties. `documents_and_attachments_only_to_recipients`: Email documents and attachments only to recipients. `without_documents_and_attachments`: Do not… */
		email_action_on_complete?: string;
	};
	'documentGroups.brand.delete': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.brand.get': {
		/** Retrieve branding assigned specifically to the document group with or without branding of its parent application/organization. Possible values: `true` - show application/organization branding if no specific branding is assigned to the document group; `false` - show only the branding specifically… */
		use_hierarchy?: SignNowJsonValue;
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.brand.update': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the brand that will be assigned. */
		brand_id: string;
	};
	'documentGroups.copy': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** The timestamp in UNIX code. */
		client_timestamp?: number;
		/** The name of the new document group copy. */
		document_group_name: string;
	};
	'documentGroups.create': {
		/** Name of the document group. */
		group_name: string;
		/** IDs of the documents to add to the document group. */
		document_ids: Array<string>;
	};
	'documentGroups.delete': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.documentGroupTemplate.create': {
		/** ID of the document group. */
		doc_group_id: SignNowJsonValue;
		/** Name for a new Document group template. */
		name: string;
		/** The folder where to save the new Document group template. Must be saved to a Templates folder or any of its sub-folders. */
		folder_id?: string;
	};
	'documentGroups.downloadall.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Type of the download format. Allowed values: `zip`, `merged`, `certificate`, `email`. */
		type: string;
		/** Whether or not to attach document history to the download. Allowed values: `no`, `after_each_document`, `after_merged_pdf`. */
		with_history: string;
		/** The order of documents in the merged file. */
		document_order?: Array<string>;
	};
	'documentGroups.embeddedEditor.create': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** Optional: link that opens after the user has completed editing the document group. */
		redirect_uri?: string;
		/** 15 minutes by default. Can be set max to 43200 minutes by a user with Admin level of access. */
		link_expiration?: number;
		/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab, default value. */
		redirect_target?: 'blank' | 'self';
	};
	'documentGroups.embeddedInvites.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Array of invite objects that includes order and settings for different recipients. */
		invites: Array<{
			/** Order step. On "order": 1, all recipients of this step receive an email with the invite at the same time. Only when they complete all the actions, the "order": 2 emails are sent. */
			order: number;
			/** Array of recipient objects that must receive their invites at this step. Each object contains: recipient's email address, authentication method, documents they are assigned to, and the role assigned to them in the documents. */
			signers: Array<{
				/** Recipient's email to receive the invite. */
				email: string;
				/** Invite email message. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
				message?: string;
				/** Invite email subject. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
				subject?: string;
				/** Sets the language of the signing session for the recipient. Possible values: `en` for English, `es` for Spanish, `fr` for French. */
				language?: 'en' | 'es' | 'fr';
				/** Array of documents in the document group that the recipient is assigned to. For each document in the array, the document ID, role, and action are specified. */
				documents: Array<{
					/** ID of the document. */
					id: string;
					/** Recipient role in the document. */
					role: string;
					/** Action required in the document. Allowed values: `sign`, `view`, `approve`. */
					action: 'sign' | 'view' | 'approve';
				}>;
				/** Recipient's last name. */
				last_name?: string;
				/** This object is used to request QES signatures from signers. To create an embedded invite with QES, a user must be a member of an organization with QES settings enabled. If QES is specified, it must be used for all signers in the invite. */
				signature?: {
					/** Type of the QES. Allowed values are `eideasy`, `nom151`. For more information, see [QES user guide](/docs/qualified-electronic-signature). */
					type?: string;
				};
				/** Recipient's first name. */
				first_name?: string;
				/** Defines the method used to authenticate the recipient within the integrated application. Allowed values: `password`, `email`, `mfa`, `biometric`, `social`, `other`, `none`. */
				auth_method:
					| 'password'
					| 'email'
					| 'mfa'
					| 'social'
					| 'biometric'
					| 'other'
					| 'none';
				/** The link that opens after the signing session has been completed. Not applicable for `approve` action. */
				redirect_uri?: string;
				/** Authentication settings used to verify the recipient's identity. */
				authentication?: {
					/** Authentication type used for the recipient authentication during the signing session. Required inside `authentication` object. Allowed values: `phone`, `password`. */
					type?: string;
					/** Phone number used to authenticate the recipient. Required inside `authentication` object with the `phone` method. */
					phone?: string;
					/** Method of the `phone` authentication type. Required inside `authentication` object with the `phone` authentication type. Allowed values: `sms`, `phone_call`. */
					method?: 'sms' | 'phone_call';
					/** Password set for the recipient authentication. Required inside the `authentication` object with the `password` authentication type. */
					password?: string;
					/** Custom sms message sent to the recipient, containing the {password} placeholder. Used with the `sms` method. Without this parameter, the recipient receives a default sms with an autogenerated password (unlock code) - "SignNow document invite unlock code: 123456". */
					sms_message?: string;
				};
				/** Defines how the invite is sent. Allowed values: `email`, `link`. */
				'delivery_type '?: string;
				/** In how many minutes the email invite expires. Can be used only if `delivery_type`=`email`. */
				link_expiration?: number;
				/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Allowed values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. Not applicable for `approve` action. */
				redirect_target?: 'blank' | 'self';
				/** The link that opens when a recipient clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. Not applicable for `approve` action. */
				close_redirect_uri?: string;
				/** In how many minutes the signing session expires. If a link is generated for this invite, the session expiration is reset. Can be used only if `delivery_type=email` and only for sign actions. */
				session_expiration?: number;
				/** Defines whether the signer can use their saved signature or not. If set to 1, the signer has to add a new signature. If set to 0, the signer can use the saved signature. */
				force_new_signature?: number;
				/** The link that opens after the signing session has been declined by the recipient. Not applicable for `approve` action. */
				decline_redirect_uri?: string;
				/** The text displayed in the Signature field. The signer can edit this value. */
				prefill_signature_name?: string;
				/** The text displayed in the Signature field. The signer cannot edit this value. Cannot be used simultaneously with `prefill_signature_name` or `force_new_signature` for the same role. */
				required_preset_signature_name?: string;
			}>;
		}>;
		/** Use this attribute to customize the name that appears in email subject of the invite, reassign, reminder, and completed emails. Note: applicable when `delivery_type`=`email`. */
		from_name?: string;
		/** Use this attribute to customize the email address that appears: 1) in the invite, reassign, reminder, and completed emails: in email subject (part before @) and email body; when clicking Contact Sender, and in Reply-to; 2) in the signing session: when clicking the Contact Sender button in the… */
		from_email?: string;
	};
	'documentGroups.embeddedInvites.delete': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.embeddedInvitesLink.create': {
		/** ID of the embedded document group invite. */
		embedded_invite_id: SignNowJsonValue;
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** Recipient's email address. */
		email: string;
		/** Defines the method used to authenticate the recipient within the integrated application. Allowed values: `password`, `email`, `mfa`, `social`, `biometric`, `other`, `none`. Must match the value specified when creating the embedded invite. */
		auth_method:
			| 'password'
			| 'email'
			| 'mfa'
			| 'social'
			| 'biometric'
			| 'other'
			| 'none';
		/** Specifies how many minutes the link will remain active. The allowed range is 15 to 45 minutes. */
		link_expiration?: number;
		/** Specifies how many minutes the signing session will remain active. */
		session_expiration?: number;
	};
	'documentGroups.embeddedSending.create': {
		/** ID of the requested document group. */
		document_group_id: SignNowJsonValue;
		/** Specifies the sending step at which the embedded link should open: `manage` — opens the link on the Add documents to document group page (default); `edit`— opens the link in the editor; `send-invite` — opens the link on the Send Invite page. */
		type?: string;
		/** Use this attribute to customize the name that appears: 1) on the Send Invite page (From, Invite Email Subject, and Invite Email Message); 2) in the invite and reassign emails: in email subject and email body; 3) in the signing session: as the name in From in the header and on the detailed From card. */
		from_name?: string;
		/** Use this attribute to customize the email address that appears: 1) [part before @]on the Send Invite page (From, Invite Email Subject, and Invite Email Message) 2) in the invite and reassign emails: [part before @] in email subject and email body; when clicking Contact Sender and in Reply-to; 3)… */
		from_email?: string;
		/** The page that opens after embedded sending has been set up. Required if `redirect_target` is added. */
		redirect_uri?: string;
		/** Specifies how many minutes the link remains active. The allowed range is 15 to 45 minutes. */
		link_expiration?: number;
		/** Determines whether to open the redirect link in a new tab in the browser or in the same tab. Possible values: `blank` - opens the link in a new tab, `self` - opens the link in the same tab (default). */
		redirect_target?: 'blank' | 'self';
	};
	'documentGroups.embeddedView.create': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** The link that opens after a user clicks the **Close** button. If not set, the default page **You’ve viewed a document** page will be used. */
		redirect_uri?: string;
		/** Link expiration time in minutes. */
		link_expiration?: number;
		/** Specifies where to open the redirect link. Can only be used if `redirect_url` is set. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
		redirect_target?: 'blank' | 'self';
	};
	'documentGroups.favorites.create': {
		/** The ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.favorites.delete': {
		/** The ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.freeFormInvites.cancel': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group FreeForm invite. */
		dg_freeform_invite_id: SignNowJsonValue;
		/** Cancellation reason. */
		reason?: string;
		/** UNIX timestamp. */
		client_timestamp: number;
	};
	'documentGroups.freeFormInvites.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Array with the list of CC email addresses. */
		cc?: Array<{
			/** CC recipient's email address. */
			email?: string;
		}>;
		/** Array with the list of signers. */
		to: Array<{
			/** Signer's email address. **Note**: A FreeForm invite can be sent to the sender's own email address. */
			email: string;
			/** Sets the language of the signing session and notification emails for the signer. Possible values: `en` for English, `es` for Spanish, and `fr` for French. If not set, the language is determined by the language of your SignNow account. If emails are branded, you can set up [your… */
			language?: 'en' | 'es' | 'fr';
			/** The link that opens after a signer signs the document group. This field overrides the general `redirect_uri`. */
			redirect_uri?: string;
			/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
			redirect_target?: 'blank' | 'self';
			/** The link that opens after a signer selects the **Close** button. */
			close_redirect_uri?: string;
		}>;
		/** Email body message for all signers. Requires a paid API plan, an API free trial, or a Site License. Max `200` characters on a free trial or without a paid subscription. */
		message?: string;
		/** Email subject for all signers. Requires a paid API plan, an API free trial, or a Site License. Max `100` characters on a free trial or without a paid subscription. */
		subject?: string;
		/** When the document is signed, the signer is redirected to this URI. */
		redirect_uri?: string;
		/** UNIX timestamp. */
		client_timestamp: number;
	};
	'documentGroups.freeFormInvitesDocuments.get': {
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group FreeForm invite. */
		dg_freeform_invite_id: SignNowJsonValue;
	};
	'documentGroups.freeFormInvitesUsers.cancel': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group FreeForm invite. */
		dg_freeform_invite_id: SignNowJsonValue;
		/** ID of the signer. */
		user_id: SignNowJsonValue;
		/** Cancellation reason. */
		reason?: string;
		/** UNIX timestamp. */
		client_timestamp: number;
	};
	'documentGroups.freeFormInvitesUsers.resend': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the freeform invite. */
		freeform_invite_id: SignNowJsonValue;
		/** ID of the recipient to resend the invite to. */
		user_id: SignNowJsonValue;
	};
	'documentGroups.getDocumentGroup': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.getDocumentGroupInfoV2': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Related resource to include in the response. */
		include?:
			| 'document_group_attributes'
			| 'documents.fields'
			| 'documents.freeform_invites'
			| 'documents.signatures'
			| 'entity_labels'
			| 'origin_dgt'
			| 'recently_used'
			| 'reminder';
	};
	'documentGroups.groupinvite.create': {
		/** The ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Array of cc email addresses. */
		cc?: Array<string>;
		/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
		order_type?:
			| 'at_the_same_time'
			| 'recipient_order'
			| 'advanced_order'
			| null;
		/** Defines a signing group. Required if at least one step contains a signing group (`email_group`). You can use both an existing email group or create your own. */
		email_groups?: Array<{
			/** Signing group ID. If you created your own ID, make sure that it's 40 characters long. */
			id: string;
			/** Signing group name. */
			name: string;
			/** List all the email addresses that should receive an invite within a group, no matter if you are using an existing email group or a new one. */
			emails: Array<{
				/** Email address in the signing group. Must be unique within a group. */
				email: string;
			}>;
		}>;
		/** Steps of the document group invite. Every step contains the `order` number, `invite_emails` and `invite_actions` within this step. */
		invite_steps: Array<{
			/** Signing order step. All signers assigned to a specific order step (e.g., order: 1) receive the invite email simultaneously. Emails for the next order step (e.g., order: 2) are sent only after all actions in the previous order step are completed. */
			order: number;
			/** An array of recipient emails within this step. */
			invite_emails?: Array<{
				/** Recipient email address. */
				email: string;
			}>;
			/** An array of objects, where each object defines a recipient, their role, and the corresponding action for a document. */
			invite_actions: Array<{
				/** Recipient email address. */
				email?: string;
				/** The action required from the recipient in the document. Allowed values: `sign`, `view`, `approve`. */
				action?: 'sign' | 'view' | 'approve';
				/** Recipient role name. */
				role_name?: string;
				/** ID of the document on which the action is required. */
				document_id?: string;
				/** An object with the payment request configuration. */
				payment_request?: {
					/** The type of the payment request. Allowed values: `fixed`, `calculated`. */
					type: string;
					/** Payment amount. Required for the `fixed` payment type. */
					amount: string;
					/** Payment currency in ISO format. */
					currency: string;
					/** The ID of the field that defines the payment amount. Required for the `calculated` payment type. Can be found in the [Get document](/docs/document/operations/get-document) response. */
					field_id: string;
					/** IDs of connected payment service accounts. Can be found in the [Get merchant account](/docs/request-payments/operations/get-organizations-org-id-merchantaccount-merchant-account-id) response. */
					merchants: Array<string>;
					/** The name of the field that defines the payment amount. Used for the `calculated` payment type. Can be found in the [Get document](/docs/document/operations/get-document) response. */
					field_name?: string;
					/** The field type that defines the payment amount. Required for the `calculated` payment type. Allowed value is `text_fields`. */
					field_type: string;
				};
			}>;
		}>;
		/** If true, allows API user to send an invite which opens as merged document group in a single document. */
		sign_as_merged?: boolean;
		/** The timestamp of the document group invite. */
		client_timestamp?: number;
		/** Default `reminder` applied to all recipients in the invite. */
		general_reminder?: {
			/** Days after invite is sent before a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_after?: number;
			/** Days before expiration when a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_before?: number;
			/** Days between repeated reminders. */
			remind_repeat?: number;
		};
		/** Object that contains email addresses and custom settings for sending emails about completing the invite. */
		completion_emails?: Array<{
			/** Email address of the completion email recipient. */
			email?: string;
			/** Custom message for the completion email. Requires a paid API plan, an API free trial, or a Site License. */
			message?: string;
			/** Custom subject for the completion email. Requires a paid API plan, an API free trial, or a Site License. */
			subject?: string;
			/** Whether to disable sending document attachments with the completion email. Possible values: 0 - enable document attachment, 1 - disable document attachment. */
			disable_document_attachment?: number;
		}>;
		/** Default `expiration_days` applied to all recipients in the invite. Min: `1`, Max: `180`. Default: `30`. */
		general_expiration_days?: number;
		/** Default expiration timestamp (Unix time, seconds) applied to all recipients in the invite. */
		general_expiration_time?: number;
	};
	'documentGroups.groupinvite.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
	};
	'documentGroups.groupinviteCancelinvite.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
		/** Reason for canceling the invite. Included in the cancellation email to signers. Max: `1000` characters. Emoji and other 4-byte characters aren't supported. */
		reason?: string;
		/** If `true`, signers get a cancellation email and SMS. Set to `false` to cancel the invite without notifying them. Default: `true`. */
		notify_users?: boolean;
	};
	'documentGroups.groupinviteInvitestepEmails.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
		/** ID of a step in the invite. */
		step_id: SignNowJsonValue;
	};
	'documentGroups.groupinviteInvitestepUpdate.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
		/** ID of the invite step to update. */
		step_id: SignNowJsonValue;
		/** Settings for the new SMS recipient. Include when the updated recipient receives the invite by SMS. The `phone_invite` value must match `replace_with_this_phone_invite`. */
		invite_sms?: {
			/** Settings for sending automatic reminders. A reminder applies to the recipient's first invite in the step, not to each document. */
			reminder?: {
				/** Number of days after sending the invite when the recipient receives a reminder SMS. Must be less than `expiration_days`. */
				remind_after?: number;
				/** Number of days before the invite expires when the recipient receives a reminder SMS. Must be less than `expiration_days`. */
				remind_before?: number;
				/** Number of days between each reminder sent to the recipient. */
				remind_repeat?: number;
			};
			/** Phone number of the new SMS recipient in E.164 format (`+` followed by up to 13 digits, max 14 characters). Must match `replace_with_this_phone_invite`. */
			phone_invite: string;
			/** Number of days before the invite expires. Accepts `1` to `180`. `0` uses the organization's default invite-expiration setting (falls back to `30`). */
			expiration_days?: number;
		};
		/** Settings for the new email recipient. Include when the updated recipient receives the invite by email. The `email` value must match `replace_with_this_user`. */
		invite_email?: {
			/** Email address of the new recipient. Must match `replace_with_this_user`. */
			email: string;
			/** Settings for sending automatic reminders. A reminder applies to the recipient's first invite in the step, not to each document. */
			reminder?: {
				/** Number of days after sending the invite when the recipient receives a reminder. Must be less than `expiration_days`. */
				remind_after?: number;
				/** Number of days before the invite expires when the recipient receives a reminder. Must be less than `expiration_days`. */
				remind_before?: number;
				/** Number of days between each reminder sent to the recipient. */
				remind_repeat?: number;
			};
			/** Number of days before the invite expires. Accepts `1` to `180`. `0` uses the organization's default invite-expiration setting (falls back to `30`). */
			expiration_days?: number;
		};
		/** Current email recipient to update or replace, identified by email address. Provide either `user_to_update` or `phone_invite_to_update`, not both. */
		user_to_update?: string;
		/** Unix timestamp of the request. */
		client_timestamp?: number;
		/** Set to `true` for a short-link invite. Short-link invites cannot contain `replace_with_this_user` or `replace_with_this_phone_invite`, reminders, or SN Login authentication. */
		is_short_link_invite?: boolean;
		/** Current SMS recipient to update or replace, identified by phone number in E.164 format (`+` followed by up to 13 digits, max 14 characters). Source it from [Get doc group invite](/docs/doc-group-field-invite/operations/get-document-group-invite) and read `actions[].signer_phone_invite`. Provide… */
		phone_invite_to_update?: string;
		/** Email address of the new recipient that replaces the current one. Provide either `replace_with_this_user` or `replace_with_this_phone_invite`, not both. When provided, `invite_email.email` must equal this value. */
		replace_with_this_user?: string;
		/** Phone number (E.164) of the new SMS recipient that replaces the current one. Provide either `replace_with_this_user` or `replace_with_this_phone_invite`. When provided, `invite_sms.phone_invite` must equal this value. Cannot be combined with `allow_reassign`, or with the `CFR` or… */
		replace_with_this_phone_invite?: string;
		/** Optional per-document settings for the recipient being updated. If omitted, all documents the recipient has in the step are updated; if provided, only the listed `document_id`s are updated. */
		update_invite_action_attributes?: Array<{
			/** Language of the invite email or SMS. Allowed values: `en`, `es`, `fr`. Must be the same for one recipient. */
			language?: 'en' | 'es' | 'fr';
			/** 40-character ID of the CRM contact to associate with this recipient. */
			contact_id?: string;
			/** ID of the document within the document group to update for this recipient. */
			document_id: string;
			/** Allow the recipient to reassign the invite (`1`) or not (`0`). Cannot be used together with `replace_with_this_phone_invite`. */
			allow_reassign?: number;
			/** Signer's identity verification for this document. Replaces the current authentication settings. */
			authentication?: {
				/** Authentication type. Possible values: `password`, `phone`. `phone` is available on paid plans; on a free trial or without a paid subscription, use `password`. */
				type: 'password' | 'phone';
				/** Signer's phone number for the verification code. Required if `type` is `phone`. */
				phone?: string;
				/** Password the signer enters to open the document. Required if `type` is `password`. */
				value?: string;
				/** How the signer receives the verification code. Required if `type` is `phone`. Possible values: `sms`, `phone_call`. */
				method?: 'sms' | 'phone_call';
			};
			/** When a signer clicks a signature field, they can sign or decline the document group. Enabled (`1`) or disabled (`0`). */
			decline_by_signature?: string;
		}>;
	};
	'documentGroups.groupinvitePendinginvites.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
	};
	'documentGroups.groupinviteResendinvites.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		invite_id: SignNowJsonValue;
		email?: string;
	};
	'documentGroups.historyfull.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.inviteCorrection.create': {
		/** ID of the document group. */
		dg_id: SignNowJsonValue;
		/** ID of the document group invite. */
		dg_invite_id: SignNowJsonValue;
		/** The timestamp of when the correction mode has been initiated. */
		client_timestamp: number;
	};
	'documentGroups.invitesFullDecline.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the document group invite. */
		document_group_invite_id: SignNowJsonValue;
		/** The reason for decline. */
		decline: string;
		/** Unix timestamp of decline. */
		client_timestamp?: number;
	};
	'documentGroups.metadata.delete': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.metadata.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.metadata.update': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Array of the keys to be added to the metadata. */
		content?: {
			/** Any type of metadata that should be added to the document group. For example,`signer_id`. */
			key?: string;
			/** Any type of metadata that should be added to the document group. For example, `timestamp`. */
			key1?: string;
			/** Any type of metadata that should be added to the document group. For example, `document_group_owner_id`. */
			key2?: string;
		};
	};
	'documentGroups.move': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** ID of the folder to move the document group to. Allowed folder types: * Documents and custom folders * Archive and its custom folders * Shared Documents folders */
		folder_id: string;
		/** Whether to move shared documents that are in this document group. With this parameter, a document group can only be moved to trash. */
		with_shared_documents?: boolean;
	};
	'documentGroups.prefillTexts.update': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** Documents of the group to prefill. Min: `1`, Max: `300`. Each document `id` can appear only once. */
		documents: Array<{
			/** ID of a document in the document group. */
			id: string;
			/** Text fields to prefill in this document. */
			fields: Array<{
				/** Name of the text field, as returned in the `name` attribute of the field by `GET /document/{document_id}`. */
				field_name: string;
				/** Text to show in the field. Can be an empty string. 4-byte UTF-8 characters, such as emoji, are not supported. */
				prefilled_text: string;
			}>;
		}>;
	};
	'documentGroups.recipients.get': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.recipients.update': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** List of email addresses for CC recipients. */
		cc?: Array<string>;
		/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
		order_type?:
			| 'at_the_same_time'
			| 'recipient_order'
			| 'advanced_order'
			| null;
		/** List of document group recipients. Should contain at least one recipient. */
		recipients: Array<{
			/** Recipient's name. */
			name: string;
			/** Recipient's email address. */
			email?: string;
			/** Order of receiving the document group invite. */
			order: number;
			/** List of documents, recipient roles, and allowed actions. Should contain at least one document. */
			documents: Array<{
				/** Document ID. */
				id: string;
				/** Recipient's role name. */
				role: string;
				/** Allowed action with a document. Possible values: `view`, `sign`,`approve`. */
				action: 'sign' | 'view' | 'approve';
			}>;
			/** Signature invite attributes. */
			attributes?: {
				/** Invite email message. Supports {documentName} and {fullName} placeholders. */
				message?: string;
				/** Invite email subject. Supports {documentName} and {fullName} placeholders. */
				subject?: string;
				/** Reminder email settings. Available for `sign` action. */
				reminder?: {
					/** Send the reminder email to the recipient after the set amount of days. `remind_after` must be less than `expiration_days`. */
					remind_after?: number;
					/** Send the reminder email to the recipient in a set amount of days before the invite expiration. `remind_before` must be less than `expiration_days`. */
					remind_before?: number;
					/** Send the reminder email to the recipient every set amount of days. `remind_repeat` must be less than `expiration_days`. */
					remind_repeat?: number;
				};
				/** The link that opens after the signing session has been completed. */
				redirect_uri?: string;
				/** Recipient authentication settings. Available for recipients with `sign` and `approve` actions. Can not be used when `allow_forwarding`is set to true. */
				authentication?: {
					/** Type of the recipient authentication: `phone`, `password`, `sn_login` (the recipient signs in to SignNow), or `sso_login` (the recipient signs in through SSO; requires an active SSO configuration for the organization). Required inside the `authentication` object. */
					type?: string;
					/** The phone number for the recipient's authentication. Required with type `phone`. */
					phone?: string;
					/** The password to unlock the document group. Required inside the `authentication` object with the `password` authentication type. */
					value?: string;
					/** Phone authentication type. Required inside the `authentication` object with the `phone` authentication type. Allowed values: `sms`, `phone_call`. */
					method?: 'sms' | 'phone_call';
					/** Custom SMS message sent to the recipient, containing the {password} placeholder. Used with the `sms` method. Without this parameter, the signer receives a default SMS with an autogenerated password (unlock code): “SignNow document invite unlock code: 123456.” */
					sms_message?: string;
				};
				/** Set to `true` if the document sender is also a recipient. Available for `sign` action. */
				i_am_recipient?: boolean;
				/** Days until the invite expires. Available for `sign`and `approve` actions. */
				expiration_days?: number;
				/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
				redirect_target?: string;
				/** Whether recipients are allowed to reassign the invite to a different email address. Available for `sign` action. */
				allow_forwarding?: boolean;
				/** The link that opens when a signer clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. Available for `sign ` action. */
				close_redirect_uri?: string;
				/** Whether to show the Decline button on signature fields. Available for `sign` action. */
				show_decline_button?: boolean;
				/** The URL that opens after the recipient declines the document. Available for `sign` action. */
				decline_redirect_uri?: string;
			};
			/** Group of recipients, such as a [CRM Contact group](/docs/contact-groups/operations/post-v2-crm-groups). Use either `email` or `email_group`, but not both simultaneously. */
			email_group?: {
				/** ID of the email group. */
				id?: string;
			};
		}>;
		/** Default `reminder` applied to all recipients in the invite. */
		general_reminder?: {
			/** Days after invite is sent before a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_after?: number;
			/** Days before expiration when a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_before?: number;
			/** Days between repeated reminders. */
			remind_repeat?: number;
		};
		/** Default `expiration_days` applied to all recipients in the invite. Min: `1`, Max: `180`. Default: `30`. */
		general_expiration_days?: number;
	};
	'documentGroups.roles.create': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** Role to assign. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
		/** Email address of the user to share with. */
		email: string;
		/** Custom message to include in the notification email. */
		message?: string;
	};
	'documentGroups.roles.delete': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** ID of the user to unshare. */
		user_id: SignNowJsonValue;
	};
	'documentGroups.roles.deleteMany': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.roles.get': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** Number of items per page. Min: `1`, Max: `100`. Default: `15`. */
		per_page?: SignNowJsonValue;
		/** Page number. Min: `1`. Default: `1`. */
		page?: SignNowJsonValue;
	};
	'documentGroups.roles.update': {
		/** Document group ID. */
		document_group_id: SignNowJsonValue;
		/** ID of the user whose role is being changed. */
		user_id: SignNowJsonValue;
		/** New role to assign. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
	};
	'documentGroups.scheduledInvite.create': {
		/** ID of the document group for which the scheduled invite is created. */
		document_group_id: SignNowJsonValue;
		/** The full document group invite payload. The invite type is detected from the payload shape: * Send the same body as the [Create freeform document group invite](/docs/doc-group-freeform-invite/operations/post-v2-document-groups-document-group-id-free-form-invites) endpoint when the documents in… */
		invite_data: Record<string, SignNowJsonValue>;
		/** Unix timestamp (in seconds) of the moment when the prepared invite must be sent. Must be a positive integer that points to a moment in the future. */
		scheduled_timestamp: number;
	};
	'documentGroups.scheduledInvite.delete': {
		/** ID of the document group for which the scheduled invite is created. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.scheduledInvite.send': {
		/** ID of the document group whose scheduled invite is sent immediately. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.scheduledInvite.update': {
		/** ID of the document group for which the scheduled invite is created. */
		document_group_id: SignNowJsonValue;
		/** New Unix timestamp (in seconds) of the moment when the prepared invite must be sent. Must be a positive integer that points to a moment in the future. */
		scheduled_timestamp: number;
	};
	'documentGroups.send': {
		/** ID of the document group. */
		dg_id: SignNowJsonValue;
		/** ID of the document group invite. */
		dg_invite_id: SignNowJsonValue;
		/** An array of email addresses that should be in copy of the invite email. */
		cc?: Array<{
			/** An email address that should be in copy of the invite. */
			email?: string;
		}>;
		/** An array of objects with signing steps. Each step consists of an order number and a signers array with signers' email addresses and settings. */
		invites: Array<{
			/** An order of a signing step: <br> 1 - the recipient(s) sign the document group first, then the document group is sent to 2 and so on. */
			order: number;
			signers: Array<{
				/** Recipient's email address. Required unless `is_short_link_invite` is `true`. */
				email?: string;
				/** Custom email message for the recipient. */
				message?: string;
				/** Custom email subject for the recipient. */
				subject?: string;
				/** Whether or not to allow recipients to reassign this invite to another email address. Cannot be used along with authentication. */
				reassign?: boolean;
				/** When to send a reminder email to the recipient. */
				reminder?: {
					/** In how many days after sending an invite to send a reminder. */
					remind_after?: number;
					/** In how many days before expiration to send a reminder. */
					remind_before?: number;
					/** In how many dates after reminder email to send another reminder. */
					remind_repeat?: number;
				};
				/** An array of objects with documents that require action from the recipient. */
				documents: Array<{
					/** ID of the document on which actions are required from this recipient. */
					id: string;
					/** Recipient's role associated with one or more fields. Can be found in the response to the [Get document](/docs/document/operations/get-document) request. */
					role: string;
					/** What kind of action is required. Possible values `sign`,`view`, `approve`. */
					action: 'sign' | 'view' | 'approve';
				}>;
				/** When all the requested fields are completed and signed, the signer is redirected to this URI. */
				redirect_uri?: string;
				/** Object that contains the type of signer's identity verification: with password, phone call, SMS, or SSO login. */
				authentication?: {
					/** Authentication type. Possible values: `password`, `phone`, or `sso_login`. `phone` is available on paid plans; on a free trial or without a paid subscription, use `password`. `sso_login` requires an active SSO configuration for the organization. */
					type?: string;
					/** Required if `type=phone`. User's phone number. */
					phone?: string;
					/** Required if `type=phone`. Possible values: `phone_call` or `sms`. */
					method?: 'sms' | 'phone_call';
					/** Required if `type=password`. The password for user authentication. */
					password?: string;
					/** Use if `method=sms`. A custom SMS message. */
					sms_message?: string;
				};
				/** In how many days the invite expires. */
				expiration_days?: number;
				/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
				redirect_target?: 'blank' | 'self';
				/** The link that opens when a recipient clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. */
				close_redirect_uri?: string;
				/** Whether or not to allow recipients to decline the invite. */
				decline_by_signature?: boolean;
				/** After declining the invite, the signer is redirected to this URI. */
				decline_redirect_uri?: string;
				/** Set to `true` to invite the signer by a short link instead of email. Allowed in the first step (`order: 1`) only; omit `email`. After the correction is completed, the link is available in `short_link_url` of [Get document group info (v.2)](/docs/document-group/operations/get-document-group-info-v2). */
				is_short_link_invite?: boolean;
				/** Specifies whether the save progress redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
				is_close_redirect_canceled?: boolean;
				/** Specifies whether the completion redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
				is_finish_redirect_canceled?: boolean;
				/** Specifies whether the decline redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
				is_decline_redirect_canceled?: boolean;
			}>;
		}>;
		/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
		order_type?:
			| 'at_the_same_time'
			| 'recipient_order'
			| 'advanced_order'
			| null;
		/** Defines the `from` field of the invite to sign email and other emails that are connected to the invite (cc, reminder, forward, reassign, and cancel). Possible values: ‘default’ or an email address. To use an email address, first, you must connect it to the SignNow account at the UI. If set to… */
		mail_provider?: string;
		/** The timestamp of when the correction was completed. */
		client_timestamp: number;
		/** Default `reminder` applied to all recipients in the invite. */
		general_reminder?: {
			/** Days after invite is sent before a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_after?: number;
			/** Days before expiration when a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_before?: number;
			/** Days between repeated reminders. */
			remind_repeat?: number;
		};
		/** An array of objects that contain email addresses and custom settings for sending emails about completing the invite. */
		completion_emails?: Array<{
			/** Email address of the completion email recipient. */
			email?: string;
			/** Whether to send completion emails. */
			disabled?: boolean;
			/** Whether to send document attachments with the completion email. */
			disable_document_attachment?: boolean;
		}>;
		/** Default `expiration_days` applied to all recipients in the invite. Min: `1`, Max: `180`. Default: `30`. */
		general_expiration_days?: number;
		/** Default expiration timestamp (Unix time, seconds) applied to all recipients in the invite. */
		general_expiration_time?: number;
	};
	'documentGroups.sendEmail.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		to: Array<{
			email: string;
		}>;
		with_history: boolean;
		client_timestamp: number;
	};
	'documentGroups.signingLinks.create': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
	};
	'documentGroups.updateEditDocumentGroup': {
		/** ID of the document group. */
		document_group_id: SignNowJsonValue;
		/** List of document IDs in the group. */
		order?: Array<string>;
		/** Specifies the action to be taken upon invite completion. Allowed values: `documents_and_attachments`: Email documents and attachments to all parties. `documents_and_attachments_only_to_recipients`: Email documents and attachments only to recipients. `without_documents_and_attachments`: Do not… */
		email_action_on_complete?: string;
	};
	'documentGroups.updateRenameDocumentGroup': {
		/** The ID of a Document Group. */
		document_group_id: SignNowJsonValue;
		/** New name of the document group. Max: `255` characters. */
		group_name: string;
	};
	'documents.attachment.download': {
		/** Unique document id. */
		document_id: SignNowJsonValue;
		/** Unique ID of the attachment. You can find it in the response to `GET /document/{document_id}`. */
		attachment_id: SignNowJsonValue;
	};
	'documents.brand.delete': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.brand.get': {
		/** Retrieve branding assigned specifically to the document with or without branding of its parent application/organization. Possible values: `true` - show application/organization branding if no specific branding is assigned to the document; `false` - show only the branding specifically assigned to… */
		use_hierarchy?: SignNowJsonValue;
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.brand.update': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** ID of the brand that will be assigned. */
		brand_id: string;
	};
	'documents.customHistoryEvent.create': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** Name of the event to add to the document history. */
		event_type: string;
		/** Time of the event as a Unix timestamp, in seconds. */
		client_timestamp: number;
	};
	'documents.delete': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.download': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** Format of the download. Allowed values: `collapsed`, `zip`, `email`. If not set, the original PDF is returned. */
		type?: SignNowJsonValue;
		/** Set to `1` to include the document history in the download. Takes effect only together with `type`. */
		with_history?: SignNowJsonValue;
	};
	'documents.downloadLink.create': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.embeddedEditor.create': {
		/** ID of the document to open in the embedded editor. */
		document_id: SignNowJsonValue;
		/** The page that opens after the signing session ends. */
		redirect_uri?: string;
		/** 15 minutes by default. Can be set max to 43200 minutes by a user with Admin level of access. */
		link_expiration?: number;
		/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab, default value. */
		redirect_target?: 'blank' | 'self';
	};
	'documents.embeddedInvites.create': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** The object that holds the attributes of the invite. */
		invites?: Array<{
			/** Recipient's role name. */
			role?: string;
			/** Email address of the recipient. */
			email: string;
			/** The order of signing. */
			order: number;
			/** Invite email message. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
			message?: string;
			/** Invite email subject. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
			subject?: string;
			/** Sets the language of the signing session for the recipient. Possible values: `en` for English, `es` for Spanish, `fr` for French. */
			language?: 'en' | 'es' | 'fr';
			/** Signer's last name. */
			last_name?: string;
			/** This object is used to request QES signatures from signers. To create an embedded invite with QES, a user must be a member of an organization with QES settings enabled. If QES is specified, it must be used for all signers in the invite. */
			signature?: {
				/** Type of the QES. Allowed values are `eideasy`, `nom151`. For more information, see [QES user guide](/docs/qualified-electronic-signature). */
				type?: string;
			};
			/** Signer's first name. */
			first_name?: string;
			/** Defines the method used to authenticate the recipient within the integrated application. Allowed values: `password`, `email`, `mfa`, `biometric`, `social`, `other`, `none`. */
			auth_method:
				| 'password'
				| 'email'
				| 'mfa'
				| 'social'
				| 'biometric'
				| 'other'
				| 'none';
			/** The link that opens after the signing session has been completed. */
			redirect_uri?: string;
			/** Authentication settings used to verify the recipient identity. */
			authentication?: {
				/** Authentication type used for the recipient authentication during the signing session. Required inside `authentication` object. Allowed values: `phone`, `password`. */
				type?: string;
				/** Phone number used to authenticate the recipient. Required inside `authentication` object with the `phone` method. */
				phone?: string;
				/** Method of the `phone` authentication type. Required inside `authentication` object with the `phone` authentication type. Allowed values: `sms`, `phone_call`. */
				method?: 'sms' | 'phone_call';
				/** Password set for the recipient authentication. Required inside the `authentication` object with the `password` authentication type. */
				password?: string;
				/** Custom sms message sent to the recipient, containing the {password} placeholder. Used with the `sms` method. Without this parameter, the recipient receives a default sms with an autogenerated password (unlock code) - "SignNow document invite unlock code: 123456". */
				sms_message?: string;
			};
			/** Defines how the invite is sent. Allowed values: `email`, `link`. */
			'delivery_type '?: string;
			/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
			redirect_target?: 'blank' | 'self';
			/** In how many minutes the email invite expires. Can be used only if `delivery_type`=`email`. */
			'link_expiration '?: number;
			/** The link that opens when a signer clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. */
			close_redirect_uri?: string;
			/** In how many minutes the signing session expires. If a link is generated for this invite, the session expiration is reset. Can be used only if `delivery_type=email`. */
			session_expiration?: number;
			/** Defines whether the signer can use their saved signature or not. If set to `1`, the signer has to add a new signature. If set to `0`, the signer can use the saved signature. */
			force_new_signature?: number;
			/** The link that opens after the signing session has been declined by the signer. */
			decline_redirect_uri?: string;
			/** The text displayed in the Signature field. The signer can edit this value. */
			prefill_signature_name?: string;
			/** The text displayed in the Signature field. The signer cannot edit this value. Can not be used simultaneously with `prefill_signature_name` or `force_new_signature` for the same role. */
			required_preset_signature_name?: string;
		}>;
		/** The object that holds the attributes of the approver. Approvers review the document but do not sign or fill in fields. `order` values must be unique across `invites` and `approvers`. */
		approvers?: Array<{
			/** Approver's role name. Must be unique within `approvers`. */
			role: string;
			/** Email address of the approver. */
			email: string;
			/** The order of approval. Each `order` value in `approvers` must be unique within the array and must not be shared with signer roles. */
			order: number;
			/** Invite email message. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
			message?: string;
			/** Invite email subject. Available if the `delivery_type` = `email`. Overrides branding settings when sending emails. */
			subject?: string;
			/** Sets the language of the approval session for the approver. Possible values: `en` for English, `es` for Spanish, `fr` for French. */
			language?: 'en' | 'es' | 'fr';
			/** Approver's last name. */
			last_name?: string;
			/** Approver's first name. */
			first_name?: string;
			/** Defines the method used to authenticate the approver within the integrated application. Allowed values: `password`, `email`, `mfa`, `biometric`, `social`, `other`, `none`. */
			auth_method:
				| 'password'
				| 'email'
				| 'mfa'
				| 'social'
				| 'biometric'
				| 'other'
				| 'none';
			/** Defines how the invite is sent. Allowed values: `email`, `link`. */
			delivery_type?: string;
			/** Authentication settings used to verify the approver identity. */
			authentication?: {
				/** Authentication type used for the approver authentication during the approval session. Required inside `authentication` object. Allowed values: `phone`, `password`. */
				type?: string;
				/** Phone number used to authenticate the approver. Required inside `authentication` object with the `phone` method. */
				phone?: string;
				/** Method of the `phone` authentication type. Required inside `authentication` object with the `phone` authentication type. Allowed values: `sms`, `phone_call`. */
				method?: 'sms' | 'phone_call';
				/** Password set for the approver authentication. Required inside the `authentication` object with the `password` authentication type. */
				password?: string;
				/** Custom SMS message sent to the approver, containing the {password} placeholder. Used with the `sms` method. */
				sms_message?: string;
			};
			/** In how many minutes the email invite expires. Can be used only if `delivery_type`=`email`. */
			link_expiration?: number;
			/** In how many minutes the approval session expires. If a link is generated for this invite, the session expiration is reset. Can be used only if `delivery_type=email`. */
			session_expiration?: number;
		}>;
		/** Use this attribute to customize the name that appears in email subject of the invite, reassign, reminder, and completed emails. Note: applicable when `delivery_type`=`email`. */
		from_name?: string;
		/** Use this attribute to customize the email address that appears: 1) in the invite, reassign, reminder, and completed emails: in email subject (part before @) and email body; when clicking Contact Sender, and in Reply-to; 2) in the signing session: when clicking the Contact Sender button in the… */
		from_email?: string;
		/** Used to generate a completed document name based on `text_prefix` (can be any text) and field data (excluding signature fields). You can use up to 5 fields. */
		name_formula?: string;
	};
	'documents.embeddedInvites.delete': {
		/** Document ID. */
		document_id: SignNowJsonValue;
	};
	'documents.embeddedInvitesLink.create': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** ID of the embedded invite. */
		embedded_invite_id: SignNowJsonValue;
		/** Defines the method used to authenticate the recipient within the integrated application. Allowed values: `password`, `email`, `mfa`, `social`, `biometric`, `other`, `none`. Must match the value specified when creating the embedded invite. */
		auth_method:
			| 'password'
			| 'email'
			| 'mfa'
			| 'social'
			| 'biometric'
			| 'other'
			| 'none';
		/** Specifies how many minutes the link will remain active. The allowed range is 15 to 45 minutes. */
		link_expiration?: number;
		/** Specifies how many minutes the signing session will remain active. */
		session_expiration?: number;
	};
	'documents.embeddedSending.create': {
		/** ID of the requested document. */
		document_id: SignNowJsonValue;
		/** The type of invite settings available by the link. Possible values: `invite` - the Send Invite page opens for the document where user add the signer's address, email subject and message etc.; `document` - the document opens in the editor for adding fillable fields, and then the Send Invite page… */
		type: string;
		/** Use this attribute to customize the name that appears: 1) on the Send Invite page (From, Invite Email Subject, and Invite Email Message); 2) in the invite and reassign emails: in email subject and email body; 3) in the signing session: as the name in From in the header and on the detailed From card. */
		from_name?: string;
		/** Use this attribute to customize the email address that appears: 1) [part before @]on the Send Invite page (From, Invite Email Subject, and Invite Email Message) 2) in the invite and reassign emails: [part before @] in email subject and email body; when clicking Contact Sender and in Reply-to; 3)… */
		from_email?: string;
		/** The page that opens after the signing session ends. */
		redirect_uri?: string;
		/** Specifies how many minutes the link remains active. The allowed range is 15 to 45 minutes. */
		link_expiration?: number;
		/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab, default value. */
		redirect_target?: 'blank' | 'self';
	};
	'documents.embeddedView.create': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** The link that opens after a user clicks the **Close** button. If not set, the default page **You’ve viewed a document** page will be used. */
		redirect_uri?: string;
		/** Link expiration time in minutes. */
		link_expiration?: number;
		/** Specifies where to open the redirect link. Can only be used if `redirect_url` is set. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
		redirect_target?: 'blank' | 'self';
	};
	'documents.favorites.create': {
		/** The ID of the document (40 characters). */
		document_id: SignNowJsonValue;
	};
	'documents.favorites.delete': {
		/** The ID of the document (40 characters). */
		document_id: SignNowJsonValue;
	};
	'documents.fieldInvitesFullDecline.create': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** ID of the field invite. */
		field_invite_id: SignNowJsonValue;
		/** The reason for decline. */
		reason: string;
		/** Unix timestamp of decline. */
		client_timestamp?: number;
	};
	'documents.fieldInvitesFullDecline.get': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** ID of the field invite. */
		field_invite_id: SignNowJsonValue;
	};
	'documents.fieldextract.create': {
		/** @/path/to/your/file.pdf */
		file: FileInput;
		/** A JSON array of complex text tags in the document. Example: { "tag_name": "EmployeeName", "role": "Employee", "label": "Your name", "required": true, "type": "text", "width": 100, "height": 20 } */
		'Tags[]:'?: string;
		/** Determines the parse flow for document text tags. Possible values: `tag`, `adobe`, `all`, `default`. */
		parse_type?: string;
		/** Password to open a password-protected PDF. */
		password?: string;
	};
	'documents.fieldinvitecancel.update': {
		/** ID of the requested document. */
		document_id: SignNowJsonValue;
		/** The reason for cancellation. */
		reason: string;
	};
	'documents.fields.get': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.freeFormInvites.get': {
		/** How many search items to view per page. Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** How many pages to fit the results in. Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON encoded array of filters. */
		filters?: SignNowJsonValue;
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.get': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** Related resource to include in the response. */
		include?: 'document_attributes' | 'integration_objects';
	};
	'documents.historyfull.get': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.integrationObjectSmartfields.create': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		data: Array<{
			field_name1?: string;
			field_name2?: string;
		}>;
		client_timestamp: string;
	};
	'documents.integrationObjects.create': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** Array of Smart Field objects. */
		integration_objects: Array<{
			/** X coordinates of a pixel on the page where the smart field should be placed. */
			x: number;
			/** X coordinates of a pixel on the page where the smart field should be placed. */
			y: number;
			/** The name of the smart field. */
			data: string;
			/** Font for the text in the smart field. Possible values: `Arial`, `Times New Roman`, `Courier New`, `Tahoma`, and `Comic Sans MS`. */
			font: string;
			/** Font size for the text in the field. */
			size: number;
			/** Field width. */
			width?: number;
			/** Field height. */
			height?: number;
			/** The page in the document where the smart field should be placed. */
			page_number: number;
			/** Always set to `b98fc00add6b43a606bc527c81eee741bf16a7d8` */
			api_integration_id: string;
		}>;
	};
	'documents.integrationObjects.delete': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** Array of integration objects to be deleted. */
		integration_objects: Array<string>;
	};
	'documents.integrationObjects.get': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
	};
	'documents.invites.send': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** Signers and their invite settings. Identify each signer by exactly one of `email`, `phone_invite`, or `email_group`. */
		to: Array<{
			/** Signer's role name, for example `Signer 1`. Required unless `role_id` is specified. */
			role: string;
			/** Signer's email address for an email invite. Use exactly one of `email`, `phone_invite`, or `email_group` per signer. */
			email?: string;
			/** Order of signing: `1` - the signer signs the document first, then the document is sent to `2`, `3`, and so on. Several signers can have the same order. Min: `1`, Max: `127`. */
			order?: number;
			/** Phone number used to verify the signer. Required with `"authentication_type": "phone"`. */
			phone?: string;
			header?: string;
			/** Method of the `phone` authentication type. Required with `"authentication_type": "phone"`. Possible values: `sms`, `phone_call`. */
			method?: 'sms' | 'phone_call';
			/** Custom email message for the signer. Not allowed for signers invited by SMS. Requires a paid API plan, an API free trial, or a Site License. */
			message?: string;
			/** ID of the signer's role. Can be used instead of `role`. */
			role_id?: string;
			/** Custom email subject for the signer. Not allowed for signers invited by SMS. Requires a paid API plan, an API free trial, or a Site License. */
			subject?: string;
			/** Language of the signing session and notification emails for the signer. Possible values: `en`, `es`, `fr`. If not set, the language of your SignNow account is used. If emails are branded, you can set up [your own](/docs/branding-email-resources#language-branding) email texts in different languages. */
			language?: 'en' | 'es' | 'fr';
			/** Password used to verify the signer. Required with `"authentication_type": "password"`. */
			password?: string;
			/** Specifies whether the signer can forward the invite to another email address. `0` - signer cannot forward the invite, `1` - signer can forward the invite. Cannot be used with `email_group`. */
			reassign?: string;
			/** Reminder settings for the signer. */
			reminder?: {
				/** Days after the invite is sent before a reminder is delivered. Must be less than `expiration_days`. */
				remind_after?: number;
				/** Days before expiration when a reminder is delivered. Must be less than `expiration_days`. */
				remind_before?: number;
				/** Days between repeated reminders. */
				remind_repeat?: number;
			};
			/** This object is used to request QES signatures from signers. To use it, a user must be a member of an organization with QES settings enabled. If QES is used, it must be used for all signers in the invite.<br>For more information, see [QES user guide](/docs/qualified-electronic-signature). */
			signature?: {
				/** Type of QES signature. Possible values: `eideasy`,` eideasy-pdf`, and `nom151`. All signers in the invite must have the same signature type. */
				type?: string;
			};
			/** A group of users that should receive the invite. When one of the users signs the document, the document is completed. Must be used with the `email_groups` array. Use exactly one of `email`, `phone_invite`, or `email_group` per signer. Cannot be used with `reassign`. */
			email_group?: {
				/** A name of the email group. Must be defined in the `email_groups` array. */
				name?: string;
			};
			/** Custom text of the SMS invite, max `230` characters. Only GSM-7 characters are allowed. Supports the `{sender_email}` placeholder, which is replaced with the sender's email address. The link to the document and an opt-out notice are added at the end of the SMS automatically. Without this… */
			sms_message?: string;
			/** Signer's phone number for an SMS invite: `+` followed by digits, max `14` characters. Use exactly one of `email`, `phone_invite`, or `email_group` per signer. See [Invite to sign via SMS](/docs/document-field-invite/operations/post-document-document-id-for-sms-invite-send-invite-via-sms). */
			phone_invite?: string;
			/** When all the requested fields are completed and signed, the signer is redirected to this URI. */
			redirect_uri?: string;
			/** In how many days the invite expires. Min: `1`, Max: `180`. Default: `30`. */
			expiration_days?: number;
			/** Payment request settings. See [Send document invite with payment request](/docs/request-payments/operations/post-document-document-id-invite). */
			payment_request?: Record<string, SignNowJsonValue>;
			/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
			redirect_target?: 'blank' | 'self';
			/** The link that opens when a signer clicks **Save Progress and Finish Later** during a signing session or **Close** in view mode. */
			close_redirect_uri?: string;
			/** Type of signer's identity verification. Possible values: `password`, `phone`, `sn_login`, `sso_login`. `sso_login` cannot be used for signers invited by SMS. */
			authentication_type?: string;
			/** Whether or not the signer can use their saved signature. Possible values: 0 - signer can use a saved signature, 1 - signer has to add a new signature. */
			force_new_signature?: number;
			/** Specifies whether the signer can decline the invite by clicking a signature field. `0` - signer cannot decline, `1` - signer can decline. */
			decline_by_signature?: string;
			/** The link that opens after the signing session has been declined by the signer. */
			decline_redirect_uri?: string;
			is_short_link_invite?: boolean;
			signing_instructions?: string;
			/** The text displayed in the Signature field. The signer can edit this value. */
			prefill_signature_name?: string;
			id_verification_required?: string;
			/** Custom SMS message with the verification code, max `140` characters. Must contain the `{password}` placeholder. Used only with `"method": "sms"`. Without this parameter, the signer receives the default SMS: "SignNow document invite unlock code: 123456". Requires an API free trial, an active API… */
			authentication_sms_message?: string;
			/** Specifies whether the save progress redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
			is_close_redirect_canceled?: boolean;
			electronic_consent_required?: boolean;
			/** Specifies whether the completion redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
			is_finish_redirect_canceled?: boolean;
			/** Specifies whether the decline redirect setting is canceled for the organization.`true` – the redirect is canceled;`false` – the redirect remains active. */
			is_decline_redirect_canceled?: boolean;
			/** The text displayed in the Signature field. The signer cannot edit this value. Cannot be used simultaneously with `prefill_signature_name` or `force_new_signature` for the same role. */
			required_preset_signature_name?: string;
		}>;
		/** Sender's email address: you can use only the email address associated with your SignNow account (login email) as `from` address. */
		from: string;
		/** Email addresses of CC recipients. Each address must be unique. */
		cc?: Array<string>;
		notify?: {
			cc?: boolean;
			owner?: boolean;
		};
		/** Order and settings for sending CC emails. */
		cc_step?: Array<{
			/** Name of the step. */
			name?: string;
			/** The order of sending, starts from `1`. */
			step?: number;
			/** CC recipient's email address. */
			email?: string;
		}>;
		/** Email message for all signers invited by email. Not allowed when all signers are invited by SMS. Requires a paid API plan, an API free trial, or a Site License. */
		message?: string;
		/** Email subject for all signers invited by email. Not allowed when all signers are invited by SMS. Requires a paid API plan, an API free trial, or a Site License. */
		subject?: string;
		/** Recipients with read-only access to the document. Viewers receive the invite by email. */
		viewers?: Array<{
			/** Viewer's role name. */
			role?: string;
			/** Viewer's email address. */
			email?: string;
			/** The order of sending, starts from `1`. Min: `1`, Max: `127`. */
			order?: number;
			header?: string;
			/** Custom email message for the viewer. Requires a paid API plan, an API free trial, or a Site License. */
			message?: string;
			/** Custom email subject for the viewer. Requires a paid API plan, an API free trial, or a Site License. */
			subject?: string;
			email_group?: Record<string, SignNowJsonValue>;
			/** Determines whether to open the redirect link in a new tab or in the same tab. Possible values: `blank` - new tab, `self` - same tab. */
			redirect_target?: 'blank' | 'self';
			/** The link that opens after the viewer clicks **Close**. */
			close_redirect_uri?: string;
			is_short_link_invite?: boolean;
		}>;
		settings?: {
			pki_enabled?: boolean;
		};
		/** Recipients who review and approve the document. Approvers receive the invite by email. */
		approvers?: Array<{
			/** Approver's role name. */
			role?: string;
			/** Approver's email address. */
			email?: string;
			/** The order of receiving the invite. Min: `1`, Max: `127`. */
			order?: number;
			header?: string;
			/** Custom email message for the approver. Requires a paid API plan, an API free trial, or a Site License. */
			message?: string;
			/** Custom email subject for the approver. Requires a paid API plan, an API free trial, or a Site License. */
			subject?: string;
			/** Reminder settings for the approver. */
			reminder?: {
				/** Days after the invite is sent before a reminder is delivered. Must be less than `expiration_days`. */
				remind_after?: number;
				/** Days before expiration when a reminder is delivered. Must be less than `expiration_days`. */
				remind_before?: number;
				/** Days between repeated reminders. */
				remind_repeat?: number;
			};
			/** The URL that opens after the approver approves the document. */
			redirect_uri?: string;
			/** Approver's identity verification settings. */
			authentication?: {
				/** Type of verification. Possible values: `password`, `phone`, `sn_login`, `sso_login`. */
				type: string;
				/** Phone number used to verify the approver. Required with `"type": "phone"`. */
				phone?: string;
				/** Method of the `phone` verification type. Required with `"type": "phone"`. Possible values: `sms`, `phone_call`. */
				method?: 'sms' | 'phone_call';
				/** Password used to verify the approver. Required with `"type": "password"`. */
				password?: string;
				/** Custom SMS message with the verification code, max `140` characters. Used with `"method": "sms"`. */
				sms_message?: string;
			};
			/** Number of days before the invite expires. Min: `1`, Max: `180`. */
			expiration_days?: number;
			/** Determines whether to open the redirect link in the new tab in the browser, or in the same tab after the signing session. Possible values: `blank` - opens the link in the new tab, `self` - opens the link in the same tab. */
			redirect_target?: 'blank' | 'self';
			is_short_link_invite?: boolean;
		}>;
		/** CC email message for all CC recipients. */
		cc_message?: string;
		/** CC email subject for all CC recipients. */
		cc_subject?: string;
		compliance?: Record<string, SignNowJsonValue>;
		/** A group of users that should receive the invite. */
		email_groups?: Array<{
			/** An ID of an email group. A unique 40-character long ID that you need to create. */
			id?: string;
			/** A name of the group. Use it in the `to.email_group` array. */
			name?: string;
			/** Email addresses that should receive an invite. Must be unique within the group. */
			emails?: Array<{
				/** An email address of the group member. */
				email?: string;
			}>;
		}>;
		redirect_uri?: string;
		mail_provider?: string;
		client_timestamp?: number;
		/** Default `reminder` applied to all recipients in the invite. */
		general_reminder?: {
			/** Days after invite is sent before a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_after?: number;
			/** Days before expiration when a reminder is delivered. Must be less than `general_expiration_days`. */
			remind_before?: number;
			/** Days between repeated reminders. */
			remind_repeat?: number;
		};
		/** Default `expiration_days` applied to all recipients in the invite. Min: `1`, Max: `180`. Default: `30`. */
		general_expiration_days?: number;
	};
	'documents.merge': {
		/** Name of the merged document. */
		name?: string;
		/** IDs of the documents to be merged. */
		document_ids?: Array<string>;
		/** If false returns the merged document without further uploading into documents list. If true returns the merged document id with further uploading into documents list. */
		upload_document?: boolean;
	};
	'documents.metadata.get': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
	};
	'documents.metadata.update': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** Any type of metadata that should be added to the document. For example,`signer_id`. */
		key?: string;
		/** Any type of metadata that should be added to the document. For example, `timestamp`. */
		key1?: string;
		/** Any type of metadata that should be added to the document. For example, `document_owner_id`. */
		key2?: string;
		/** The object that uses this metadata. Allowed values: `webhook`. */
		source: string;
	};
	'documents.move': {
		/** ID of the document. */
		document_id: SignNowJsonValue;
		/** ID of the folder where you'd like to keep this document. */
		folder_id?: string;
	};
	'documents.prefillTexts.update': {
		/** ID of the requested document. */
		document_id: SignNowJsonValue;
		/** The array that contains field objects to add values to. Each field object is identified by the `field_name`. */
		fields: Array<{
			/** The unique field name that identifies the field. Can be found in the `name` parameter of the field in response from `GET /document/{document_id}`. */
			field_name: string;
			/** The value that should appear on the document. */
			prefilled_text: string;
		}>;
	};
	'documents.roles.delete': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** ID of the user to unshare. */
		user_id: SignNowJsonValue;
	};
	'documents.roles.deleteMany': {
		/** Document ID. */
		document_id: SignNowJsonValue;
	};
	'documents.roles.get': {
		/** Number of items per page. Min: `1`, Max: `100`. Default: `15`. */
		per_page?: SignNowJsonValue;
		/** Page number. Min: `1`. Default: `1`. */
		page?: SignNowJsonValue;
		/** Document ID. */
		document_id: SignNowJsonValue;
	};
	'documents.scheduledInvite.create': {
		/** ID of the document for which the scheduled invite is created. */
		document_id: SignNowJsonValue;
		/** The full document invite payload. The invite type is detected from the payload shape: * Send the same body as the [Create freeform invite](/docs/doc-freeform-invite/operations/post-freeform-document-id-invite) endpoint when the document does not contain fields. * Send the same body as the… */
		invite_data: Record<string, SignNowJsonValue>;
		/** Unix timestamp (in seconds) of the moment when the prepared invite must be sent. Must be a positive integer that points to a moment in the future. */
		scheduled_timestamp: number;
	};
	'documents.scheduledInvite.delete': {
		/** ID of the document for which the scheduled invite is created. */
		document_id: SignNowJsonValue;
	};
	'documents.scheduledInvite.send': {
		/** ID of the document whose scheduled invite is sent immediately. */
		document_id: SignNowJsonValue;
	};
	'documents.scheduledInvite.update': {
		/** ID of the document for which the scheduled invite is created. */
		document_id: SignNowJsonValue;
		/** New Unix timestamp (in seconds) of the moment when the prepared invite must be sent. Must be a positive integer that points to a moment in the future. */
		scheduled_timestamp: number;
	};
	'documents.templateRoutingDetail.get': {
		/** Template ID. */
		template_id: SignNowJsonValue;
	};
	'documents.templateRoutingDetail.update': {
		/** Template ID. */
		template_id: SignNowJsonValue;
		/** A list of email addresses that will receive a carbon copy of the document. */
		cc?: Array<string>;
		/** A list of CC recipients assigned to specific steps in the signing order. */
		cc_step?: Array<{
			/** The display name for the CC recipient. */
			name?: string;
			/** The specific step in the signing order when the email should be sent. */
			step?: number;
			/** The email address of the CC recipient. */
			email?: string;
		}>;
		/** A list of users with view-only permissions. */
		viewers?: Array<{
			/** The display name of the recipient role. */
			name?: string;
			/** The unique identifier of the contact (from Contacts) linked to the document. */
			contact_id?: string;
			/** If set to `true`, designates the document owner (current API user) as the recipient for this role. This corresponds to the 'I am recipient' setting in the UI. */
			inviter_role?: boolean;
			/** The email address of the viewer. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string;
			/** The step order for the viewer. */
			signing_order?: number;
		}>;
		/** A list of users required to approve the document. */
		approvers?: Array<{
			/** The display name of the recipient role. */
			name?: string;
			/** If set to `true`, designates the document owner (current API user) as the recipient for this role. This corresponds to the 'I am recipient' setting in the UI. */
			inviter_role?: boolean;
			/** The email address of the recipient. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string;
			/** The step order for the approver. */
			signing_order?: number;
			/** Number of days before the approval request expires. */
			expiration_days?: number;
		}>;
		/** General attributes regarding the document's completion settings and branding. */
		attributes?: {
			/** The unique identifier of the brand to apply. */
			brand_id?: string;
			/** The action to take when the document is completed. */
			on_complete?:
				| 'none'
				| 'document_only'
				| 'document_and_attachments'
				| 'document_attachment_only_for_signer';
			/** The URL to redirect users to after signing (max 2048 chars). */
			redirect_uri?: string;
		};
		/** A list of signers and their role configurations. */
		template_data?: Array<{
			/** The display name of the recipient role. */
			name?: string;
			/** The unique identifier of the role being updated. */
			role_id?: string;
			/** If set to `true`, designates the document owner (current API user) as the recipient for this role. This corresponds to the 'I am recipient' setting in the UI. */
			inviter_role?: boolean;
			/** The email address of the recipient. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string;
			/** The order in the signing workflow. */
			signing_order?: number;
		}>;
		/** Custom instructions to be displayed when the invite link is accessed. */
		invite_link_instructions?: string;
	};
	'documents.triggerFieldinvite.create': {
		/** ID of the document in the invite. */
		document_id: SignNowJsonValue;
	};
	'documents.update': {
		/** Document ID. */
		document_id: SignNowJsonValue;
		/** Array of field objects to add to the document. */
		fields: Array<{
			/** A horizontal position of the field in pixels. */
			x: number;
			/** A vertical position of the field in pixels. */
			y: number;
			/** A unique field name. */
			name?: string;
			/** Recipient role assigned to the field. */
			role: string;
			/** Field type. For the payment request field, the `type` is `text`. */
			type: string;
			/** Field width in pixels. */
			width: number;
			/** Field height in pixels. */
			height: number;
			/** Indicates whether the field is required. The field **must** be set to required to use it for the payment request. */
			required?: boolean;
			/** The page number where the field will be placed. Page numbering starts at 0 (corresponding to page 1). */
			page_number?: number;
			/** A string that adds format validation. To use the field for the payment request, you **must** use the following validators: `7ef095fd94ce63b670b52b2e83457d59ac796a39` (currency amount format 1) - comma for thousands, dot for decimals. Example: `8,100.00`;… */
			validator_id?: string;
			/** The amount in the specified format shown in the field when the signer opens the document. For the payment request field, only numbers should be used. */
			prefilled_text?: string;
		}>;
	};
	'documents.upload': {
		/** @/path/to/your/file.pdf */
		file: FileInput;
		/** If true, you can upload a document with simple text tags. For more information, see [Upload document with tags](/docs/document/operations/upload-document-with-text-tags). */
		check_fields?: boolean;
		/** Name of the document. Max: `255` characters. Default: the file name without the extension. */
		name?: string;
		/** ID of the user's folder to upload the document to. Default: the `Documents` folder. */
		folder_id?: string;
		/** Password to open a password-protected PDF. */
		password?: string;
	};
	'documents.url.create': {
		/** URL with the file to upload. The link to the file must be publicly accessible. */
		url: string;
		/** If true, you can upload a document with simple text tags. For more information, see [Upload document with tags](/docs/document/operations/upload-document-with-text-tags). */
		check_fields?: boolean;
	};
	'favorites.get': {
		/** Default value by page = 1. */
		page?: SignNowJsonValue;
		/** Number of documents per page. Default value = 15. */
		per_page?: SignNowJsonValue;
	};
	'faxes.send': {
		/** Fax message. */
		message?: string;
		/** Fax subject. */
		subject?: string;
		/** Array holding one or more document IDs. */
		documents: Array<string>;
		/** Recipient's name. */
		recipient_name?: string;
		/** UNIX timestamp. */
		client_timestamp?: number;
		/** Recipient's fax number. */
		recipient_number: string;
		/** Recipient's company name. */
		recipient_company?: string;
	};
	'fieldInvite.create': {
		/** New signer's email address. */
		email: string;
		/** Phone number requested for identity verification. Required if `"authentication_type": "phone"`. */
		phone: string;
		/** The role id for the new signer. You can find it in the response from `GET /document/{{document_id}}` request as the `role_id` parameter in the `field_invites` array. */
		role_id: string;
		/** Password requested for identity verification. Required if `"authentication_type": "password"`. */
		password: string;
		/** In how many days to send a reminder to the signer; 30 days max. */
		reminder?: number;
		/** Boolean: determines whether to use the subject, message, and order of signing specified in the invite to the previous signer. Possible values: `"true"` - yes, keep the subject, message, and order of signing from the previous signer's invite; `"false"` - use the subject, message, and the order of… */
		is_replace: boolean;
		/** In how many days the invite expires; 30 days max. */
		expiration_days?: number;
		/** Type of recipient's identity verification. Possible values: `"password"` or `"phone"`. `phone` is available on paid plans; on a free trial or without a paid subscription, use `password`. */
		authentication_type?: string;
		/** Adds the `Decline` button to the Signature field for the signer. Possible values: 0 - no `Decline` button, 1- add the `Decline` button. */
		decline_by_signature?: number;
	};
	'fieldInvite.delete': {
		/** Path parameter: ID of invite to sign the document. You can find it in the response from `GET /document/{{document_id}}` request as the `id` parameter in the `field_invites` array. */
		field_invite_id: SignNowJsonValue;
	};
	'fieldinvite.resend': {
		/** ID of the field request. Take it from `fields[].field_request_id` in the [Get document](/docs/document/operations/get-document) response. A `field_invites[].id` value returns `400 "could not resend"`. */
		field_request__id: SignNowJsonValue;
	};
	'folders.documentTemplatesPinned.get': {
		/** ID of the `Templates` folder or one of its subfolders. */
		folder_id: SignNowJsonValue;
	};
	'folders.documents.update': {
		/** ID of the target folder to move documents. */
		folder_unique_id: SignNowJsonValue;
		body?: Array<{
			/** ID of moving documents. Limit: 25 documents. */
			unique_id: string;
		}>;
	};
	'folders.get': {
		/** ID of the folder to return. */
		folder_id: SignNowJsonValue;
		/** Value for the filter set in `filters`. For `filters=signing-status`, one of: `signed`, `pending`, `waiting-for-me`, `waiting-for-others`, `unsent`, `expired`. For `filters=documents-created` or `filters=documents-updated`, a Unix timestamp: the response includes documents created or updated… */
		'filter-values'?: SignNowJsonValue;
		/** Field to sort documents by. Possible values: `updated`, `created`, `document-name`. */
		sortby?: SignNowJsonValue;
		/** Order of sorting. Can be used only with `sortby`. Possible values: `asc`, `desc`. */
		order?: SignNowJsonValue;
		/** Number of documents to skip before the returned page starts. */
		offset?: SignNowJsonValue;
		/** Maximum number of documents to return. Max: `100`. */
		limit?: SignNowJsonValue;
		/** Entities to include in the response. Possible values: `document-all` (documents, including documents in document groups), `document` (documents that aren't in document groups), `document-group` (document groups only), `template` (templates only), `dgt` (document group templates only), `all`… */
		entity_type?: SignNowJsonValue;
		/** Label to filter documents and document groups by. Possible values: `declined` (the invite was declined), `undelivered` (the invite email wasn't delivered). To use both, separate them with a comma: `declined,undelivered`. */
		entity_labels?: SignNowJsonValue;
		/** Filter to apply to the document list. Possible values: `signing-status`, `documents-created`, `documents-updated`. Use with `filter-values`. The `documents-created` and `documents-updated` filters exclude templates. */
		filters?: SignNowJsonValue;
		/** Whether to include subfolders to the response. Allowed values: `1`, `0`. */
		include_documents_subfolders?: SignNowJsonValue;
		/** Whether to display Team Documents folders. */
		with_team_documents?: SignNowJsonValue;
		/** Whether to show only favorite documents and document groups. */
		only_favorites?: SignNowJsonValue;
	};
	'import.documentTemplates.create': {
		/** @your-file.zip */
		file?: string;
	};
	'invites.cancel': {
		/** ID of the invite or signature request. */
		invite_id: SignNowJsonValue;
		/** The reason for canceling the invite. */
		reason?: string;
	};
	'link.create': {
		/** ID of the document or template to create the link for. */
		document_id: string;
		/** The URI that opens after the document is signed. Max: `1500` characters. */
		redirect_uri?: string;
	};
	'merchantAccounts.create': {
		/** The currency used for recipient transactions. */
		currency?: string;
		/** Secure API key (secret) given by Stripe. Required if `account_type` is `Stripe`. */
		secure_key?: string;
		/** Name of the new merchant account. */
		account_name: string;
		/** The type of payment service. Allowed values: `Stripe`, `StripeConnect`. */
		account_type: string;
		/** Publishable API key given by Stripe. Required if `account_type` is `Stripe`. */
		publishable_key?: string;
		/** Deprecated. Boolean indicating whether to display the ACH payment form by Stripe. If `account_type` is `Stripe`, the only accepted value is `false`. Omit this parameter. */
		display_ach_form?: boolean;
		/** Boolean indicating whether to display the credit card form by Stripe. Required if `account_type` is `Stripe`, and the only accepted value is `true`. Other account types ignore this parameter. */
		display_credit_card_form?: boolean;
	};
	'merchantAccounts.delete': {
		/** ID of the connected payment account. */
		merchant_account_id: SignNowJsonValue;
	};
	'merchantAccounts.get': {
		/** ID of the connected payment account. */
		merchant_account_id: SignNowJsonValue;
	};
	'organizations.activity.get': {
		/** Start of the period, as a Unix timestamp. The period between `date_from` and `date_to` must be shorter than `31` days. */
		date_from: SignNowJsonValue;
		/** End of the period, as a Unix timestamp. Must be less than `31` days after `date_from`. */
		date_to: SignNowJsonValue;
		/** ID of the organization where the organization activity is retrieved. */
		org_id: SignNowJsonValue;
	};
	'organizations.admins.create': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** User's type of access in the organization. Possible values: `moderator`, `admin`. */
		type: string;
		/** Email of the user invited. */
		email: string;
	};
	'organizations.admins.delete': {
		/** ID of the organization where the admin/moderator is removed. */
		org_id: SignNowJsonValue;
		/** ID of the user whose role is changed. */
		admin_id: SignNowJsonValue;
	};
	'organizations.admins.list': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.admins.update': {
		/** ID of the organization where the role is changed. */
		org_id: SignNowJsonValue;
		/** ID of the user whose role is changed. */
		user_id: SignNowJsonValue;
		/** The type of role that is assigned. Possible values: `moderator`, `admin`. */
		type: string;
	};
	'organizations.adminsAccept.create': {
		/** ID of the organization that sent the invitation. */
		org_id: SignNowJsonValue;
		/** ID of the invited user. Must match the owner of the access token. */
		user_id: SignNowJsonValue;
	};
	'organizations.adminsDecline.create': {
		/** ID of the organization that sent the invitation. */
		org_id: SignNowJsonValue;
		/** ID of the invited user. Must match the owner of the access token. */
		user_id: SignNowJsonValue;
	};
	'organizations.allowedTeamAdmins.create': {
		/** ID of the organization where the allowed admin is set. */
		org_id: SignNowJsonValue;
		/** Email address of the allowed team admin. */
		email: string;
	};
	'organizations.allowedTeamAdmins.get': {
		/** ID of the organization where the allowed admin is set. */
		org_id: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.allowedTeamAdmins.update': {
		/** ID of the organization where the allowed admin is set. */
		org_id: SignNowJsonValue;
		/** Email address of the allowed team admin. */
		email: string;
		/** Boolean. Activate or deactivate the allowed team admin. Possible values: `true` - activate, `false` - deactivate. */
		active: boolean;
	};
	'organizations.brand.delete': {
		/** ID of an organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand that should not be default anymore. */
		brand_id: string;
	};
	'organizations.brand.get': {
		/** ID of an organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
	};
	'organizations.brand.update': {
		/** ID of an organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand that should be default. */
		brand_id: string;
	};
	'organizations.brands.create': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** Brand name. */
		title: string;
	};
	'organizations.brands.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brands.getOrganizationBrand': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brands.getOrganizationBrands': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
	};
	'organizations.brands.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Brand name. */
		title: string;
	};
	'organizations.brandsResourcesEditor.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEditor.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEditor.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Settings of the fields panel on the left sidebar. Available for embedded sending, embedded editor, and FreeForm invite. */
		fields?: {
			/** Whether to show the date field in the fields panel. */
			date?: {
				visibility?: boolean;
			};
			/** Whether to show the text field in the fields panel. */
			text?: {
				visibility?: boolean;
			};
			/** Whether to show the email field in the fields panel. */
			email?: {
				visibility?: boolean;
			};
			/** Whether to show the stamp field in the fields panel. */
			stamp?: {
				visibility?: boolean;
			};
			/** Whether to show the formula field in the fields panel. */
			formula?: {
				visibility?: boolean;
			};
			/** Whether to show the checkbox field in the fields panel. */
			checkbox?: {
				visibility?: boolean;
			};
			/** Whether to show the dropdown field in the fields panel. */
			dropdown?: {
				visibility?: boolean;
			};
			/** Whether to show the fullname field in the fields panel. */
			fullname?: {
				visibility?: boolean;
			};
			/** Whether to show the initials field in the fields panel. */
			initials?: {
				visibility?: boolean;
			};
			/** Whether to show the hyperlink field in the fields panel. */
			hyperlink?: {
				visibility?: boolean;
			};
			/** Whether to show the signature field in the fields panel. */
			signature?: {
				visibility?: boolean;
			};
			/** Whether to show the attachment field in the fields panel. */
			attachment?: {
				visibility?: boolean;
			};
			/** Whether to show the radiobutton field in the fields panel. */
			radiobutton?: {
				visibility?: boolean;
			};
		};
		sidebar?: {
			/** Background color for a signing session sidebar in HEX color code. */
			background?: string;
			/** Whether the sidebar should be visible or not. */
			visibility?: boolean;
		};
		/** Configuration of the toolbar in the header. Available for embedded sending and embedded editor. */
		toolbar?: {
			/** Background color of the toolbar in HEX color code. */
			background?: string;
			/** Whether to show the toolbar in the header. */
			visibility?: boolean;
		};
		/** Settings object that contains attributes for the Settings dropdown button. */
		settings?: {
			/** Enable/disable the Settings button. Possible values: `true`, `false`. */
			visibility?: boolean;
		};
		/** An object that customizes the authentication page for invites protected by two-factor authentication, including phone calls, SMS, and passwords set by the sender. */
		'auth-page'?: {
			/** Customizes text prompting the signer to enter the password. */
			'check-pin'?: {
				/** Customizes text for phone/SMS-protected invites. */
				phone?: {
					/** Custom text displayed for phone/SMS-protected invites. */
					'body-text'?: {
						/** Custom text in English. */
						en?: string;
						/** Custom text in Spanish. */
						es?: string;
						/** Custom text in French. */
						fr?: string;
					};
				};
				/** Customizes text for password-protected invites. */
				password?: {
					/** Custom text displayed for password-protected invites. */
					'body-text'?: {
						/** Custom text in English. */
						en?: string;
						/** Custom text in Spanish. */
						es?: string;
						/** Custom text in French. */
						fr?: string;
					};
				};
			};
			/** Customizes a header text displayed to the signer on the two-factor authentication page. */
			'header-text'?: {
				/** Custom header text in English. Placeholders `{sender_email}` and `{document_name}` are available. */
				en?: string;
				/** Custom header text in Spanish. Placeholders `{sender_email}` and `{document_name}` are available. */
				es?: string;
				/** Custom header text in French. Placeholders `{sender_email}` and `{document_name}` are available. */
				fr?: string;
			};
			/** Customizes text with instructions for obtaining a password via voice call or SMS. Displayed only for phone/SMS-protected invites. */
			'request-pin'?: {
				/** Custom text displayed to the signer with instructions for obtaining a password. */
				'body-text'?: {
					/** Custom text with instructions in English. */
					en?: string;
					/** Custom text with instructions in Spanish. */
					es?: string;
					/** Custom text with instructions in French. */
					fr?: string;
				};
			};
		};
		/** Navigation object that contains attributes for the Navigation elements. */
		navigation?: {
			/** Enable/disable the Navigation elements. Possible values: `true`, `false`. */
			visibility?: string;
		};
		'sender-info'?: {
			/** Whether the **Contact Sender** option on the **More Actions** menu should be visible or not. */
			visibility?: boolean;
			/** The name of the sender that should appear if a signer clicks **Contact Sender**. */
			'contact-name'?: string;
			/** The email of the sender that should appear if a signer clicks **Contact Sender**. */
			'contact-email'?: string;
		};
		/** Object that defines the visibility and text for the closing options. */
		'close-button'?: {
			/** Localized text for the closing options in signing session, embedded sending and editor modes. */
			title?: {
				/** Customizes text of the **Save and Close** button in the editor. Available for the embedded editor and embedded sending mode. */
				editor?: {
					/** Button title in English. */
					en?: string;
					/** Button title in Spanish. */
					es?: string;
					/** Button title in French. */
					fr?: string;
				};
				/** Customizes text of the **Save Progress and Finish Later** option during the signing session. */
				signing?: {
					/** Text in English for signing session. */
					en?: string;
					/** Text in Spanish for signing session. */
					es?: string;
					/** Text in French for signing session. */
					fr?: string;
				};
			};
			/** Whether the **Close** button (in the header in view mode) or **Save progress and Finish Later** option (in the **More Actions** menu during the signing session) should be visible. */
			visibility?: boolean;
		};
		/** Progress bar object that contains attributes for the progress bar elements. */
		'progress-bar'?: {
			/** Default color of the progress bar. */
			'default-color'?: string;
			/** Progress bar color when the signer has completed the invite to sign. */
			'completed-color'?: string;
		};
		'support-chat'?: {
			/** Whether the support chat icon should be visible or not. */
			visibility?: string;
		};
		/** Accessibility object that contains attributes for the Accessibility button. */
		accessibility?: {
			/** Text color for the Accessibility button in hex color code. */
			color?: string;
			/** Border color for the Accessibility button in hex color code. */
			border?: string;
			/** Whether to enable or disable the accessibility mode. By default accessibility is off. */
			enabled?: boolean;
			/** Background color for the Accessibility button in hex color code. */
			background?: string;
			/** Whether to show or hide the accessibility option in the **More Actions** menu. */
			visibility?: boolean;
			/** Hover over text button color in hex color code. */
			'hover-color'?: string;
			/** Text button color in hex color code when active. */
			'active-color'?: string;
			/** Hover over border button color in hex color code. */
			'hover-border'?: string;
			/** Border button color in hex color code when active. */
			'active-border'?: string;
			/** Hover over background button color in hex color code. */
			'hover-background'?: string;
			/** Background button color in hex color code when active. */
			'active-background'?: string;
		};
		/** Customization of the page that opens after a document is signed or declined. */
		'complete-page'?: {
			/** Custom text that appears on the page after a signer confirms declining a document. */
			decline?: {
				'body-text'?: {
					/** Decline main text in English. */
					en?: string;
					/** Decline main text in Spanish. */
					es?: string;
					/** Decline main text in French. */
					fr?: string;
				};
				'header-text'?: {
					/** Decline header text in English. */
					en?: string;
					/** Decline header text in Spanish. */
					es?: string;
					/** Decline header text in French. */
					fr?: string;
				};
			};
			/** Custom text that appears on the page after a signer completes a document. */
			success?: {
				'body-text'?: {
					/** Success main text in English. */
					en?: string;
					/** Success main text in Spanish. */
					es?: string;
					/** Success main text in French. */
					fr?: string;
				};
				'header-text'?: {
					/** Success header text in English. */
					en?: string;
					/** Success header text in Spanish. */
					es?: string;
					/** Success header text in French. */
					fr?: string;
				};
			};
			registration?: {
				/** Whether the registration button on the completion page should be visible or not for new users. */
				visibility?: boolean;
			};
			'button-download'?: {
				/** Whether the button to download a document on the completion page should be visible or not. */
				visibility?: boolean;
			};
			'button-to-signnow'?: {
				/** Whether the button with a link to signNow on the completion page should be visible or not. */
				visibility?: boolean;
			};
		};
		/** Configuration of the document name. Available for embedded signing, embedded sending (in the editor), embedded editor, FreeForm invite, and embedded view. */
		'document-name'?: {
			/** Whether to show the document name in the header. */
			visibility?: boolean;
		};
		/** Configuration of the left-side editing tools panel. Available for embedded sending, embedded editor, and FreeForm invite. */
		'editing-tools'?: {
			/** Background color of the editing tools panel in HEX color code. */
			background?: string;
		};
		/** An object that determines the availability of the decline option to the recipient. */
		'decline-button'?: {
			/** Whether the **Decline** option should be visible in the **More Actions** menu. */
			visibility?: boolean;
		};
		/** Configuration of the Default fields tab. Available for embedded sending and embedded editor. */
		'default-fields'?: {
			/** Whether to show the Default fields tab in the left sidebar. When set to `false`, the Custom fields tab becomes the only tab and the Default / Custom fields tab switcher disappears. The default value is `true`. */
			visibility?: boolean;
		};
		/** Configuration of the Element settings in the right sidebar. The Element settings allows users to customize field settings. Available for embedded sending and embedded editor. */
		'field-settings'?: {
			/** Whether to show the Element settings button on the right side of the header. The default value is true. */
			visibility?: boolean;
		};
		'page-dimension'?: {
			/** The dimension of the signing session page when it is opened in percents. */
			percent?: number;
		};
		/** Configuration of the Open Preview button in the toolbar. Available for embedded sending and embedded editor. */
		'preview-button'?: {
			/** Whether to show the Open Preview button in the toolbar. */
			visibility?: boolean;
		};
		'complete-footer'?: {
			/** Whether the footer about completion of all the required fields should be visible or not. */
			visibility?: boolean;
			'custom-text'?: {
				/** Footer text in English. */
				en?: string;
				/** Footer text in Spanish. */
				es?: string;
				/** Footer text in French. */
				fr?: string;
			};
		};
		/** Configuration of the Continue button. Available for embedded sending. */
		'continue-button'?: {
			/** Whether to show the Continue button in the header. */
			visibility?: boolean;
		};
		/** An object that defines the download options for the recipient. */
		'download-button'?: {
			/** Defines the visibility of the **Download** and **History** buttons during the signing session and **Download**, **Download With History** and **Document History** buttons in view mode. */
			visibility?: boolean;
		};
		/** Configuration of the request payment option in the editor. Available for embedded sending and embedded editor. */
		'request-payment'?: {
			/** Whether to show the Payment Request option in the settings dropdown. */
			visibility?: boolean;
		};
		/** Settings configured for the signing experience. */
		'signing-settings'?: {
			/** Whether to guide signers through required fields only. `true` - the **Go Through Required Fields** checkbox is checked in **More Actions**; the signer will be guided only through required fields; `false` – the **Go Through Required Fields** checkbox is not checked in **More Actions**; the signer… */
			'guide-signers-only-through-required-fields'?: boolean;
			/** Whether to offer a signer to automatically apply signature and initials to all corresponding empty fields in a document after filling out the first field. `true` – the signer will be prompted to automatically fill all empty signature and initials fields after completing the first one; `false` –… */
			'auto-apply-signatures-and-initials-to-document-fields'?: boolean;
		};
		/** Configuration of the Manage Recipients link. Available for embedded sending and embedded editor. */
		'manage-recipients'?: {
			/** Whether to show the Manage Recipients link. */
			visibility?: boolean;
		};
		/** Configuration of the steps progress bar. Available for embedded sending and embedded editor. */
		'step-progress-bar'?: {
			/** Whether to show the steps progress bar in the header. */
			visibility?: boolean;
		};
		/** Configuration of the Thumbnails button in the toolbar. Available for embedded sending and embedded editor. */
		'thumbnails-button'?: {
			/** Whether to show the Thumbnails button in the toolbar. */
			visibility?: boolean;
		};
	};
	'organizations.brandsResourcesEmailGeneral.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailGeneral.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailGeneral.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** CCD section of the invite emails. */
		ccd?: {
			/** Whether or not to show the list of CCD emails in the invite emails. */
			visibility?: boolean;
		};
		/** Logo object in the email. */
		logo?: {
			/** Logo position on the page. Possible values: left, middle, right. */
			position?: string;
		};
		/** **View Document** button object. */
		buttons?: {
			/** **View Document** button text color in HEX color code. */
			color?: string;
			/** **View Document** button background color in HEX color code. */
			background?: string;
		};
		/** Email address that will be prefilled in the to field when user clicks the **Contact Sender** button and an email service opens. */
		sender_email?: string;
		/** Contact sender section of the emails. */
		contact_sender?: {
			/** Whether or not to show the Contact Sender section in the emails. */
			visibility?: boolean;
		};
		/** **Contact Sender** button object. */
		secondary_buttons?: {
			/** **Contact Sender** button text color in HEX color code. */
			color?: string;
			/** **Contact Sender** button background color in HEX color code. */
			background?: string;
		};
		/** Whether or not to show links to SignNow mobile apps. */
		signnow_references?: boolean;
		/** When a signer completes a document, whether to show or hide an image instruction on how to download the completed document. */
		hide_download_image?: boolean;
	};
	'organizations.brandsResourcesEmailInvite.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInvite.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInvite.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'organizations.brandsResourcesEmailInviteCanceled.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteCanceled.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteCanceled.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'organizations.brandsResourcesEmailInviteCompleted.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteCompleted.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteCompleted.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'organizations.brandsResourcesEmailInviteReassign.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteReassign.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteReassign.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
			/** Email message from the signer who forwarded the email. Placeholder {email_from} is available. */
			forward_message?: string;
		};
	};
	'organizations.brandsResourcesEmailInviteReminder.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteReminder.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesEmailInviteReminder.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Language of the email. Possible values: `en` for English, `es` for Spanish, and `fr` for French. You need to add translated texts. For more information, see [Language branding](/docs/branding-email-resources#language-branding). */
		en?: {
			/** Custom text indicating sender. */
			from?: string;
			/** Email subject text. Placeholder `{document_name}` is available. */
			subject?: string;
			/** Custom message text for expiration email. Placeholder `{days}` is available: data from the invite `expiration_days` parameter is used. */
			expiration?: string;
			/** Email header text. */
			body_header?: string;
			/** Email body text. Placeholder `{document_name}` is available. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly… */
			body_message?: string;
			/** Email footer text. You can format the text with the following HTML tags: `b`, `strong`, `i`, `em`, `u`, `s`, `br`, `p`, `hr`, `ul`, `ol`, `li`, `h1`–`h6`. Tags can't have attributes such as `style` or `class`, and every tag must be closed and correctly nested. Max length: `4096` characters,… */
			footer_message?: string;
		};
	};
	'organizations.brandsResourcesGeneral.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesGeneral.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesGeneral.update': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Icons object that contains attributes for all icons in the resource. */
		icons?: {
			/** Text color in HEX color code. */
			color?: string;
			/** Border color in HEX color code. */
			border?: string;
			/** Background color in HEX color code. */
			background?: string;
			/** Text color in HEX color code when the button is hovered over. */
			'hover-color'?: string;
			/** Border color in HEX color code when the button is hovered over. */
			'hover-border'?: string;
			/** Background color in HEX color code when the button is hovered over. */
			'hover-background'?: string;
		};
		/** Text object that contains attributes for texts in the resource. */
		texts?: {
			/** Text color in the HEX color code. */
			color?: string;
		};
		/** Header object. Contains attributes for headers. */
		header?: {
			/** Background color in HEX color code. */
			background?: string;
		};
		/** Button object that contains `primary`, `secondary`, `default`, and `dropdown` button attributes. */
		buttons?: {
			/** Default button object. */
			default?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Primary button object. */
			primary?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Dropdown button object. */
			dropdown?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
			/** Secondary button object. */
			secondary?: {
				/** Text color in HEX color code. */
				color?: string;
				/** Border color in HEX color code. */
				border?: string;
				/** Background color in HEX color code. */
				background?: string;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string;
				/** Text color in HEX color code when the button is active. */
				'active-color'?: string;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string;
				/** Border color in HEX color code when the button is active. */
				'active-border'?: string;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string;
				/** Background color in HEX color code when the button is active. */
				'active-background'?: string;
			};
		};
		/** Defines hyperlink colors for default, hover, and active (clicked) states. Available for embedded sending and embedded editor. */
		hyperlink?: {
			/** Default color of the hyperlink text in HEX color code. */
			color?: string;
			/** Color of the hyperlink text when hovered in HEX color code. */
			'hover-color'?: string;
			/** Color of the hyperlink text when clicked in HEX color code. */
			'active-color'?: string;
		};
		'help-center'?: {
			/** Whether the button with a link to signNow help center should be visible or not. */
			visibility?: boolean;
		};
		/** Consent text object that contains attributes for consent text that appears when a signer opens the document. Consent text appears if sender is in organization and consent text is enabled for the organization. */
		'consent-text'?: {
			/** Custom consent text in English that can be updated. Placeholder {sender_email} is available. */
			en?: string;
			/** Custom consent text in Spanish that can be updated. Placeholder {sender_email} is available. */
			es?: string;
			/** Custom consent text in French that can be updated. Placeholder {sender_email} is available. */
			fr?: string;
		};
		/** Main background color in HEX color code. */
		'main-background'?: string;
		/** Welcome message object that contains attributes for a welcome message that appears when a signer opens the document or clicks the notification icon on the header. */
		'welcome-message'?: {
			/** Custom welcome message. */
			'body-text'?: {
				/** Custom welcome message in English that can be updated. Placeholder {sender_email} is available. */
				en?: string;
				/** Custom welcome message in Spanish that can be updated. Placeholder {sender_email} is available. */
				es?: string;
				/** Custom welcome message in French that can be updated. Placeholder {sender_email} is available. */
				fr?: string;
			};
			/** Whether a welcome message should appear or not. */
			visibility?: boolean;
			/** Custom text displayed in the welcome message header. */
			'header-text'?: {
				/** Custom header text in English. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				en?: string;
				/** Custom header text in Spanish. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				es?: string;
				/** Custom header text in French. The placeholder `{signer_email}` is replaced with the recipient's name or email/phone number (for regular documents); name or email (for embedded invites); name or “Guest Signer” (for signing links); and “Guest Signer” (for document group signing links). */
				fr?: string;
			};
		};
	};
	'organizations.brandsResourcesLogo.create': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
		/** Logo file with image format. */
		logo: SignNowJsonValue;
	};
	'organizations.brandsResourcesLogo.delete': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.brandsResourcesLogo.get': {
		/** ID of the organization. Must match the pattern: [a-z0-9]{40}. */
		organization_id: SignNowJsonValue;
		/** ID of the brand. Must match the pattern: [a-z0-9]{40}. */
		brand_id: SignNowJsonValue;
	};
	'organizations.create': {
		/** Name of the organization. Max length: 255 chars. */
		name: string;
	};
	'organizations.delete': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
	};
	'organizations.documents.search': {
		/** Page number of the search results. Min: `1`. Example: `?page=3` */
		page?: SignNowJsonValue;
		/** Sorts documents by document name. Possible values: `asc`, `desc`. Example: `?sort[name]=asc` */
		sortName?: SignNowJsonValue;
		/** Sorts documents by the date they were added. Possible values: `asc`, `desc`. Example: `?sort[added]=asc` */
		sortAdded?: SignNowJsonValue;
		/** Sorts documents by the date they were last changed. Possible values: `asc`, `desc`. Example: `?sort[changed]=asc` */
		sortChanged?: SignNowJsonValue;
		/** Number of search results per page. Min: `1`. Example: `?per_page=12` */
		per_page?: SignNowJsonValue;
		/** ID of organization. */
		org_unique_id: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.get': {
		/** Allowed values: positive integers from 1 to 100. */
		per_page?: SignNowJsonValue;
		/** Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.logo.create': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** @/path/to/your/file.pdf */
		logo: string;
	};
	'organizations.logo.delete': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
	};
	'organizations.members.create': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** Email of the user invited. */
		email: string;
	};
	'organizations.members.delete': {
		/** ID of the organization where the member is removed. */
		org_id: SignNowJsonValue;
		/** ID of the member who is removed. */
		user_id: SignNowJsonValue;
	};
	'organizations.members.list': {
		/** Sort results in ascending or descending order. Possible values: asc/desc. Format: `?sort[email]=asc` */
		sortEmail?: SignNowJsonValue;
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.membersAccept.create': {
		/** ID of the organization the member is invited to. */
		org_id: SignNowJsonValue;
		/** ID of the member who is invited. */
		user_id: SignNowJsonValue;
	};
	'organizations.membersDecline.create': {
		/** ID of the organization the member is invited to. */
		org_id: SignNowJsonValue;
		/** ID of the member who is invited. */
		user_id: SignNowJsonValue;
	};
	'organizations.membersLastLogins.export': {
		/** A timestamp that defines the timeframe for the data collection (from). */
		date_from: SignNowJsonValue;
		/** A timestamp that defines the timeframe for the data collection (to). */
		date_to: SignNowJsonValue;
		/** ID of the organization. */
		organization_id: SignNowJsonValue;
	};
	'organizations.membersLastLogins.get': {
		/** Sort by email. Possible values: asc, desc. Format: `?sort[email]=asc` */
		sortEmail?: SignNowJsonValue;
		/** Sort by the time of updated. Possible values: asc, desc. Format: `?sort[updated]=asc` */
		sortUpdated?: SignNowJsonValue;
		/** ID of the organization. */
		org_id: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'organizations.merchantaccount.create': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** The currency used for recipient transactions. */
		currency?: string;
		/** Secure API key (secret) given by Stripe. Required if `account_type` is `Stripe`. */
		secure_key?: string;
		/** Name of the new merchant account. */
		account_name: string;
		/** The type of payment service. Allowed values: `Stripe`, `StripeConnect`. */
		account_type: string;
		/** Publishable API key given by Stripe. Required if `account_type` is `Stripe`. */
		publishable_key?: string;
		/** Deprecated. Boolean indicating whether to display the ACH payment form by Stripe. If `account_type` is `Stripe`, the only accepted value is `false`. Omit this parameter. */
		display_ach_form?: boolean;
		/** Boolean indicating whether to display the credit card form by Stripe. Required if `account_type` is `Stripe`, and the only accepted value is `true`. Other account types ignore this parameter. */
		display_credit_card_form?: boolean;
	};
	'organizations.merchantaccount.delete': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** ID of the merchant account to delete. */
		merchant_account_id: SignNowJsonValue;
	};
	'organizations.merchantaccount.get': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** The account ID of merchant account(s) to get details for. */
		merchant_account_id: SignNowJsonValue;
	};
	'organizations.move': {
		/** The ID of the organization the user is being transferred to. */
		destination_org_id: SignNowJsonValue;
		/** ID of the organization the user is being transferred from. */
		from?: string;
		/** Id of the user who is being transferred. */
		user_id?: string;
	};
	'organizations.settings.get': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
	};
	'organizations.settings.update': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** The new value of the setting. List of settings in the endpoint description. */
		value: string;
		/** The name of the setting that is changed. */
		setting_name: string;
	};
	'organizations.update': {
		/** ID of the requested organization. */
		org_id: SignNowJsonValue;
		/** Name of the organization. Max length: 255 chars. */
		name: string;
	};
	'organizations.usersActivity.export': {
		/** A timestamp that defines the timeframe for the data collection (from). */
		date_from: SignNowJsonValue;
		/** A timestamp that defines the timeframe for the data collection (to). */
		date_to: SignNowJsonValue;
		/** Sort results by email. Possible values: asc, desc. */
		sortEmail?: SignNowJsonValue;
		/** Filter results by email. Format: `&filters=[{"email":{"type":"=","value":"user@mail.com"}}]` */
		email?: SignNowJsonValue;
		/** Filter results by users that were banned from the organization or not. Format: `&filters=[{"ban":{"type": "=", "value": true/false}}]` */
		ban?: SignNowJsonValue;
		/** Filter results by subscription status. Possible values: active, not_active. Format: `&filters=[{"subscriptionStatus":{"type": "=", "value": active/not_active}}]` */
		subscriptionStatus?: SignNowJsonValue;
		/** ID of the organization. */
		organization_id: SignNowJsonValue;
	};
	'organizations.usersActivity.get': {
		/** Start of the period, as a Unix timestamp. The period between `date_from` and `date_to` must be shorter than `31` days. */
		date_from: SignNowJsonValue;
		/** End of the period, as a Unix timestamp. Must be less than `31` days after `date_from`. */
		date_to: SignNowJsonValue;
		/** ID of the organization where the users' activity is retrieved. */
		org_id: SignNowJsonValue;
	};
	'paidRequestLogs.export': {
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'paidRequestLogs.get': {
		/** Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'paidRequestMonthlyTotals.get': Record<string, never>;
	'paidRequestTotals.get': Record<string, never>;
	'requestLogs.getLogs': {
		/** Allowed values: any positive integer starting from 1. */
		per_page?: SignNowJsonValue;
		/** Allowed values: any positive integer starting from 1. */
		page?: SignNowJsonValue;
		/** Sort results in ascending or descending order. Possible values: asc/desc. Format: `?sort[email]=asc` */
		sortCreated?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'requestLogs.getRequestLog': {
		/** Can be retrieved from `GET /request-logs` request. */
		request_id: SignNowJsonValue;
	};
	'search.get': {
		/** Search phrase. Must be a non-empty string. */
		search_key: SignNowJsonValue;
		/** Comma-separated list of fields to search by. Possible values: `name`, `id`, `inviter-email`, `signer-email`, `document-text`. */
		search_by: SignNowJsonValue;
		/** Number of results per page. Possible values: 1–20. */
		per_page?: SignNowJsonValue;
		/** Page number. Must be greater than 0. */
		page?: SignNowJsonValue;
	};
	'sharedEntities.create': {
		/** Non-empty array of share requests. */
		data: Array<{
			/** Role to assign. Allowed values: `viewer`, `sender`, `editor`. */
			role: 'viewer' | 'sender' | 'editor';
			/** Valid email address of the recipient. */
			email: string;
			/** Custom message to include in the notification email. */
			message?: string;
			/** Document unique ID. */
			entity_id: string;
			/** Type of the entity to share. Allowed value: `document`. */
			entity_type: string;
		}>;
	};
	'signingSessionSettings.create': {
		/** Text of the welcome message. Min: `3`, Max: `200` characters. Allowed characters: letters `A-Z` and `a-z`, digits `0-9`, plain brackets `()`, dot `.`, dash `-`, space and comma `,`. */
		welcome_message: string;
	};
	'signingSessionSettings.delete': Record<string, never>;
	'signingSessionSettings.get': Record<string, never>;
	'teams.admin.create': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** Email address of the team member to grant admin permissions to. */
		email: string;
	};
	'teams.admin.delete': {
		/** If true, the user remains a member of the team and keeps access to shared folders. */
		downgrade_only?: SignNowJsonValue;
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
	};
	'teams.admins.get': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.create': {
		/** Name of the team. Up to `80` characters. */
		name: string;
		/** Team type: `VIEWABLE` or `SHAREABLE`. Default: `VIEWABLE`. */
		type?: string;
	};
	'teams.delete': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.getTeam': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.getUserSTeams': Record<string, never>;
	'teams.members.get': {
		/** Include users that declined an invitation to join the team. */
		with_declined_requests?: SignNowJsonValue;
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.request.create': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** Email addresses of the users to invite. */
		emails: Array<string>;
	};
	'teams.request.get': {
		/** ID of the team invite. */
		request_id: SignNowJsonValue;
	};
	'teams.request.updateAcceptOrDeclineInvitationToATeam': {
		/** ID of the team invite. */
		request_id: SignNowJsonValue;
		/** `true` to accept the invite, `false` to decline it. */
		accept: boolean;
	};
	'teams.request.updateTeamInviteStatus': {
		/** ID of the invite to join the team. */
		request_id: SignNowJsonValue;
		/** The updated status of the invite request. Possible values: `denied`, `declined`, `approved`. */
		request_status: string;
	};
	'teams.sharedDocumentFolder.create': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.sharedDocumentFolder.delete': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
	};
	'teams.transferownership.create': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
	};
	'teams.update': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** New name of the team. Up to `80` characters. */
		name: string;
	};
	'teams.user.delete': {
		/** ID of the team. */
		team_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
	};
	'templates.bulkinvite.create': {
		/** Unique ID of the template. */
		document_id: SignNowJsonValue;
		/** A CSV file with a list of roles, email addresses, and document names. */
		file: SignNowJsonValue;
		/** ID of the folder to store the documents in. To find the ID, use [`GET /user/folder`](/docs/folder/operations/get-all-folders). */
		folder_id: string;
		/** Custom email subject for all signers. */
		subject?: string;
		/** Custom email message for all signers. */
		email_message?: string;
		/** The timestamp in UNIX code. */
		client_timestamp?: number;
		/** Type of QES signature requested from signers. Possible values: `eideasy`, `eideasy-pdf`, `nom151`. Available to members of an organization with QES settings enabled. For more information, see the [QES user guide](/docs/qualified-electronic-signature). */
		signature_type?: string;
	};
	'templates.copies.list': {
		/** Field to sort documents by. Possible values: `updated`, `created`, `document_name`. */
		sort_by?: SignNowJsonValue;
		/** Sort the list in ascending or descending order. Possible values: `asc`, `desc`. */
		sort_order?: SignNowJsonValue;
		/** Page number to view. */
		page?: SignNowJsonValue;
		/** Number of documents per page. */
		per_page?: SignNowJsonValue;
		/** Signing status to filter documents by. Possible values: `waiting-for-me`, `waiting-for-others`, `signed`, `pending`, `has-invites`, `expired`. */
		'filters[signing_status]'?: SignNowJsonValue;
		/** Label to filter documents by. Possible values: `declined` (the invite was declined), `undelivered` (the invite email wasn't delivered). You can use both values together. */
		'filters[entity_labels]'?: SignNowJsonValue;
		/** Search by a key word, part of word, or phrase. */
		search_key?: SignNowJsonValue;
		/** Field to search by. Possible values: `document-name`, `signer-email`, `inviter-email`, `document-text`, `document-id`. */
		search_by?: SignNowJsonValue;
		/** Entities to exclude from the response. Possible value: `doc-from-dg` (documents that are in document groups). */
		exclude?: SignNowJsonValue;
		/** The ID of the template. */
		template_id: SignNowJsonValue;
	};
	'templates.copyDocumentFromTemplate': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** Name of the new document. */
		document_name?: string;
	};
	'templates.copyDuplicateATemplate': {
		/** ID of the source template. */
		template_id: SignNowJsonValue;
		/** ID of the folder where the new template copy must be saved. If not specified, the new template will be saved to a Template folder. */
		folder_id?: string;
		/** The new template name. */
		template_name: string;
		/** Whether or not to overwrite the recipients roles and actions in the template. `True` - yes, delete the recipients details from the template copy, `false` - no overwriting, use the recipients' details from the source template. */
		clear_recipient_details?: boolean;
	};
	'templates.create': {
		/** ID of the document to create the template from. */
		document_id: string;
		/** Name of the template. Max: `255` characters; longer names are cut to `255`. Default: the name of the source document. */
		document_name?: string;
	};
	'templates.roles.create': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** The role assigned to the user. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
		/** The email address of the user you want to share the template with. */
		email: string;
	};
	'templates.roles.delete': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
	};
	'templates.roles.get': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
	};
	'templates.roles.update': {
		/** ID of the template. */
		template_id: SignNowJsonValue;
		/** ID of the user. */
		user_id: SignNowJsonValue;
		/** The role assigned to the user. Allowed values: `viewer`, `sender`, `editor`. */
		role: 'viewer' | 'sender' | 'editor';
	};
	'trash.delete': Record<string, never>;
	'users.documentgroupTemplates.get': {
		/** The number of templates to get. */
		limit: SignNowJsonValue;
		/** The number of templates to skip from the first one. */
		offset?: SignNowJsonValue;
	};
	'users.documentgroups.get': {
		/** Number of document groups to return. Min: `1`, Max: `50`. */
		limit: SignNowJsonValue;
		/** Number of document groups to skip. Min: `0`. Default: `0`. */
		offset?: SignNowJsonValue;
	};
	'users.folder.create': {
		/** Name of the new folder. */
		name: string;
		/** ID of the folder to create the new folder in. */
		parent_id: string;
	};
	'users.folder.delete': {
		/** ID of the folder to delete. */
		folder_id: SignNowJsonValue;
	};
	'users.folder.list': {
		/** Filter to apply to the document list. Possible values: `signing-status`, `documents-created`, `documents-updated`. Set the filter value in `filter-values`. */
		filters?: SignNowJsonValue;
		/** Value for the filter set in `filters`. For `signing-status`: `signed`, `pending`, `waiting-for-me`, `waiting-for-others`, `unsent`. For `documents-created` and `documents-updated`: a Unix timestamp; documents created or updated from that time are returned. Date filters do not apply to templates. */
		'filter-values'?: SignNowJsonValue;
		/** Field to sort documents by. Possible values: `created`, `updated`, `recently_used`. `recently_used` sorts templates by the date the last invite was sent and applies to `Templates` folders. */
		sortby?: SignNowJsonValue;
		/** Sort order. Can be used only with `sortby`. Possible values: `desc`, `asc`. Default: `desc`. */
		order?: SignNowJsonValue;
		/** Maximum number of documents to return. Max: `100`. Larger values are reduced to `100`. */
		limit?: SignNowJsonValue;
		/** Number of documents to skip before the returned page starts. */
		offset?: SignNowJsonValue;
		/** Whether to include subfolders in the response. Possible values: `1`, `0`. Must be used with `include_documents_subfolders`. */
		'subfolder-data'?: SignNowJsonValue;
		/** Whether to include subfolders in the response. Possible values: `1`, `0`. Must be used with `subfolder-data`. */
		include_documents_subfolders?: SignNowJsonValue;
		/** Whether to include `Team Documents` folders. Possible values: `true`, `false`. */
		with_team_documents?: SignNowJsonValue;
		/** Whether to return only favorite documents and document groups. Possible values: `true`, `false`. Default: `false`. */
		only_favorites?: SignNowJsonValue;
		/** Entities counted in `document_count` and `template_count`. Possible values: `document-all` (default): only documents or only templates, depending on the folder type. `all`: all entity types in the folder. `document`: documents that are not in a document group; `Documents`, `Archive`, and `Trash… */
		entity_type?: SignNowJsonValue;
	};
	'users.folder.update': {
		/** ID of the folder to rename. */
		folder_id: SignNowJsonValue;
		/** New name of the folder. */
		name: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.update': {
		/** New password of the user. */
		password?: string;
		/** New last name of the user. */
		last_name?: string;
		/** New first name of the user. */
		first_name?: string;
		/** Defines which user tokens expire. Must be a string. * `"true"`: all user tokens with `scope=*` expire. * `"false"`: all user tokens except the current one expire. Default: `"true"`. */
		logout_all?: string;
		/** Current password of the user. Required if `password` is in the request body. */
		old_password?: string;
	};
	'webhookSubscriptions.activate': {
		/** ID of the subscription. Must match the pattern: [a-z0-9]{40}. */
		subscription_id: SignNowJsonValue;
	};
	'webhookSubscriptions.callbacks.get': {
		/** ID of the webhook. */
		callback_id: SignNowJsonValue;
		/** ID of the subscription. */
		subscription_id: SignNowJsonValue;
	};
	'webhookSubscriptions.callbacks.listListOfCallbacks': {
		/** Sort results by the end time. Possible values: asc, desc. Format: `?sort[end_time]=desc` */
		sortEndTime?: SignNowJsonValue;
		/** Sort results by the start type. Possible values: asc, desc. Format: `?sort[start_time]=desc` */
		sortStartTime?: SignNowJsonValue;
		/** Sort results by the response code. Possible values: asc, desc. Format: `?sort[code]=desc` */
		sortCode?: SignNowJsonValue;
		/** Sort results by the specific type of event (from A to Z). Possible values: asc, desc. Format: `?sort[event]=desc` */
		sortEvent?: SignNowJsonValue;
		/** Sort results by the application name (from A to Z). Possible values: asc, desc. Format: `?sort[application]=desc` */
		sortApplication?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription': {
		/** ID of the subscription. */
		subscription_id: SignNowJsonValue;
		/** Sort results by the end time. Possible values: asc, desc. Format: `?sort[end_time]=desc` */
		sortEndTime?: SignNowJsonValue;
		/** Sort results by the start time. Possible values: asc, desc. Format: `?sort[start_time]=desc` */
		sortStartTime?: SignNowJsonValue;
		/** Sort results by the response code. Possible values: asc, desc. Format: `?sort[code]=desc` */
		sortCode?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'webhookSubscriptions.callbacks.resend': {
		/** ID of the callback. */
		callback_id: SignNowJsonValue;
		/** ID of the event subscription. */
		subscription_id: SignNowJsonValue;
	};
	'webhookSubscriptions.create': {
		/** Event that triggers the subscription, for example `document.complete`. See the [list of events](/docs/guides-webhooks#entity-events). */
		event: string;
		/** Unique string ID of the entity (e.g., `document_id`, `user_id`, `document_group_id`). */
		entity_id: string;
		/** Configuration for the webhook callback. */
		attributes?: {
			/** Delay in seconds before the webhook is sent after the event triggers. */
			delay?: number;
			/** Custom HTTP headers to be sent with the callback request (e.g., Authorization tokens). */
			headers?: {
				/** Example integer header. */
				int_head?: number;
				/** Example boolean header. */
				bool_head?: boolean;
				/** Example float header. */
				float_head?: number;
				/** Example string header. */
				string_head?: string;
			};
			/** URL that receives the event callback. */
			callback: string;
			/** Secret key used to generate the HMAC signature for verifying request authenticity. */
			secret_key?: string;
			/** Whether TLS 1.2 should be used for the callback request. */
			use_tls_12?: boolean;
			/** Maximum number of retries if the webhook fails with a 5xx error. */
			retry_count?: number;
			/** Optional unique ID to identify the external system integration. */
			integration_id?: string;
			/** Whether the document ID is included as a query parameter in the callback URL. */
			docid_queryparam?: boolean;
			/** Whether document metadata is included in the callback payload. */
			include_metadata?: boolean;
			/** If `true`, the access token is removed from the webhook payload for security. Default is `true`. */
			delete_access_token?: boolean;
		};
	};
	'webhookSubscriptions.deactivate': {
		/** ID of the subscription. Must match the pattern: [a-z0-9]{40}. */
		subscription_id: SignNowJsonValue;
	};
	'webhookSubscriptions.delete': {
		/** ID of the subscription. Must match the pattern: [a-z0-9]{40}. */
		subscription_id: SignNowJsonValue;
	};
	'webhookSubscriptions.get': {
		/** ID of the subscription. Must match the pattern: [a-z0-9]{40}. */
		subscription_id: SignNowJsonValue;
		/** If set to `true`, `event_count` returns the number of `callback_response_log` entries. */
		include_event_count?: SignNowJsonValue;
	};
	'webhookSubscriptions.list': {
		/** In how many pages to display the response. */
		page?: SignNowJsonValue;
		/** Sort results by the date. Possible values: asc, desc. Format: `?sort[created]=desc` */
		sortCreated?: SignNowJsonValue;
		/** Sort results by the event type (from A to Z). Possible values: asc, desc. Format: `?sort[event]=desc` */
		sortEvent?: SignNowJsonValue;
		/** Sort results by the application name (from A to Z). Possible values: asc, desc. Format: `?sort[application]=desc` */
		sortApplication?: SignNowJsonValue;
		/** Include the number of events that triggered the webhook to the response. If set to `true`, the number is returned in the `event_count` field. */
		include_event_count?: SignNowJsonValue;
		/** JSON-encoded SignNow filter array. */
		filters?: string;
	};
	'webhookSubscriptions.update': {
		/** ID of the subscription. Must match the pattern: [a-z0-9]{40}. */
		subscription_id: SignNowJsonValue;
		/** Event that triggers the subscription, for example `document.complete`. See the [list of events](/docs/guides-webhooks#entity-events). */
		event: string;
		/** Always only "callback". */
		action?: string;
		/** ID of the entity that should trigger the subscription. */
		entity_id: string;
		attributes: {
			/** You can add any parameters to the "headers" array. */
			headers?: {
				int_head?: number;
				bool_head?: boolean;
				float_head?: number;
				string_head?: string;
			};
			/** URL that should receive the callback. */
			callback: string;
			/** Enables the HMAC security logic. */
			secret_key?: string;
			/** If true, the 1.2 TLS version will be used. If false, the default TLS version will be used. */
			use_tls_12?: boolean;
			/** External system ID. */
			integration_id?: string;
			/** If true, a JSON that is sent in a callback will contain document ID as a query string parameter and as a part of "callback_url" parameter. */
			docid_queryparam?: boolean;
			/** Whether the payload of the webhook should include metadata. */
			include_metadata?: boolean;
			/** Determines whether to keep access_token in the payload. If true, an access_token key id removed from the payload. If false, the access_token is kept in the payload attributes. */
			delete_access_token?: boolean;
		};
	};
};

export type SignNowOperationOutputs = {
	'applications.brand.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'applications.brand.get': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Level the brand is assigned at, for example `application` or `organization`. With `use_hierarchy=true`, shows which level the returned brand came from. */
			level?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'applications.brand.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'brands.create': {
		/** Brand unique ID. */
		id?: string | null;
	};
	'brands.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.get': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'brands.list': {
		/** List of brands. */
		data?: Array<{
			/** Link to retrieve the brand. */
			link?: string | null;
			/** Brand name. */
			title?: string | null;
			/** Brand resources. Empty array `[]` if no resources are configured. Object with resource type keys (`general`, `editor`, `email`, `logo`, `send-invite`, etc.) if resources exist. An empty array if the brand has no resources. */
			resources?: {
				/** Logo resource of the brand. Returned only if the resource is set. */
				logo?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the logo resource. */
					link?: string | null;
				} | null;
				/** Email resource of the brand. Returned only if the resource is set. */
				email?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the email resource. */
					link?: string | null;
				} | null;
				/** Editor resource of the brand. Returned only if the resource is set. */
				editor?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the editor resource. */
					link?: string | null;
				} | null;
				/** General resource of the brand. Returned only if the resource is set. */
				general?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the general resource. */
					link?: string | null;
				} | null;
				/** SMS invite resource of the brand. Returned only if the resource is set. */
				'sms-invite'?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the sMS invite resource. */
					link?: string | null;
				} | null;
				/** Email invite resource of the brand. Returned only if the resource is set. */
				'email-invite'?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the email invite resource. */
					link?: string | null;
				} | null;
				/** Email general resource of the brand. Returned only if the resource is set. */
				'email-general'?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the email general resource. */
					link?: string | null;
				} | null;
				/** Email invite resource for approvers of the brand. Returned only if the resource is set. */
				'email-invite-approver'?: {
					/** Content of the resource. `null` in the list; get the resource by `link` to see its content. */
					data?: string | null;
					/** URL to get the email invite resource for approvers. */
					link?: string | null;
				} | null;
			} | null;
			/** Brand unique ID. */
			unique_id?: string | null;
			/** Brand owner type. Allowed values: `common`, `organization`, `user`. */
			owner_type?: string | null;
		}> | null;
		/** Pagination metadata. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of brands on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of brands. */
				total?: number | null;
				/** Number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Current page number. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'brands.resourcesEditor.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEditor.get': {
		/** Editor resource of the brand. */
		data?: {
			/** Settings of the fields panel on the left sidebar. Available for embedded sending, embedded editor, and FreeForm invite. */
			fields?: {
				/** Configuration of the date field in the fields panel. */
				date?: {
					/** `true` if the date field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the text field in the fields panel. */
				text?: {
					/** `true` if the text field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the email field in the fields panel. */
				email?: {
					/** `true` if the email field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the stamp field in the fields panel. */
				stamp?: {
					/** `true` if the stamp field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the formula field in the fields panel. */
				formula?: {
					/** `true` if the formula field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the checkbox field in the fields panel. */
				checkbox?: {
					/** `true` if the checkbox field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the dropdown field in the fields panel. */
				dropdown?: {
					/** `true` if the dropdown field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the fullname field in the fields panel. */
				fullname?: {
					/** `true` if the full name field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the initials field in the fields panel. */
				initials?: {
					/** `true` if the initials field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the hyperlink field in the fields panel. */
				hyperlink?: {
					/** `true` if the hyperlink field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the signature field in the fields panel. */
				signature?: {
					/** `true` if the signature field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the attachment field in the fields panel. */
				attachment?: {
					/** `true` if the attachment field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the radiobutton field in the fields panel. */
				radiobutton?: {
					/** `true` if the radio button field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
			} | null;
			/** Configuration of the sidebar in the editor. */
			sidebar?: {
				/** Background color for a signing session sidebar in HEX color code. */
				background?: string | null;
				/** Whether the sidebar should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the toolbar in the header. Available for embedded sending and embedded editor. */
			toolbar?: {
				/** Background color of the toolbar in HEX color code. */
				background?: string | null;
				/** Whether to show the toolbar in the header. */
				visibility?: boolean | null;
			} | null;
			/** Settings object that contains attributes for the **More Actions** dropdown button. */
			settings?: {
				/** `true` if the **More Actions** button is shown. */
				visibility?: boolean | null;
			} | null;
			/** Text on the authentication page for invites protected by a password, a phone call, or an SMS. */
			'auth-page'?: {
				/** Text prompting the signer to enter the password. */
				'check-pin'?: {
					/** Text for phone/SMS-protected invites. */
					phone?: {
						/** Text displayed for phone/SMS-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							/** Text in English. */
							en?: string | null;
							/** Text in Spanish. */
							es?: string | null;
							/** Text in French. */
							fr?: string | null;
						} | null;
					} | null;
					/** Text for password-protected invites. */
					password?: {
						/** Text displayed for password-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							/** Text in English. */
							en?: string | null;
							/** Text in Spanish. */
							es?: string | null;
							/** Text in French. */
							fr?: string | null;
						} | null;
					} | null;
				} | null;
				/** Header text displayed to the signer on the authentication page. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'header-text'?: {
					/** Header text in English. */
					en?: string | null;
					/** Header text in Spanish. */
					es?: string | null;
					/** Header text in French. */
					fr?: string | null;
				} | null;
				/** Text with instructions for obtaining a password via voice call or SMS. Displayed only for phone/SMS-protected invites. */
				'request-pin'?: {
					/** Text displayed to the signer with instructions for obtaining a password. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
				} | null;
			} | null;
			/** Navigation object that contains attributes for the navigation elements. */
			navigation?: {
				/** Whether to show or hide the navigation elements. */
				visibility?: boolean | null;
			} | null;
			/** Sender contact details shown to the signer, and their visibility. */
			'sender-info'?: {
				/** Whether the **Contact Sender** option on the **More Actions** menu should be visible or not. */
				visibility?: boolean | null;
				/** The name of the sender that should appear if a signer clicks **Contact Sender**. */
				'contact-name'?: string | null;
				/** The email of the sender that should appear if a signer clicks **Contact Sender**. */
				'contact-email'?: string | null;
			} | null;
			/** Object that defines the visibility and text for the closing options. */
			'close-button'?: {
				/** Text for the closing options in the signing session, embedded sending, and embedded editor modes. */
				title?: {
					/** Text of the **Save and Close** button in the editor. Available for the embedded editor and embedded sending modes. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					editor?: {
						/** Button title in English. */
						en?: string | null;
						/** Button title in Spanish. */
						es?: string | null;
						/** Button title in French. */
						fr?: string | null;
					} | null;
					/** Text of the **Save Progress and Finish Later** option during the signing session. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					signing?: {
						/** Text in English for signing session. */
						en?: string | null;
						/** Text in Spanish for signing session. */
						es?: string | null;
						/** Text in French for signing session. */
						fr?: string | null;
					} | null;
				} | null;
				/** Whether the **Close** button (in the header in view mode) or **Save progress and Finish Later** option (in the **More Actions** menu during the signing session) should be visible. */
				visibility?: boolean | null;
			} | null;
			/** Progress bar object that contains attributes for the progress bar elements. */
			'progress-bar'?: {
				/** Default color of the progress bar. */
				'default-color'?: string | null;
				/** Progress bar color when the signer has completed or partially completed the invite to sign. */
				'completed-color'?: string | null;
			} | null;
			/** Configuration of the support chat in the editor. */
			'support-chat'?: {
				/** Whether the support chat icon should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Accessibility object that contains attributes for the accessibility button. */
			accessibility?: {
				/** Text color of the button in HEX color code. */
				color?: string | null;
				/** Border color of the button in HEX color code. */
				border?: string | null;
				/** Whether to enable or disable the accessibility mode. By default accessibility is off. */
				enabled?: boolean | null;
				/** Background color of the button in HEX color code. */
				background?: string | null;
				/** Whether to show or hide the accessibility option in the **More Actions** menu. */
				visibility?: boolean | null;
				/** Text color of the button in HEX color code when the accessibility button is hovered over. */
				'hover-color'?: string | null;
				/** Text color of the button in HEX color code when accessibility is on. */
				'active-color'?: string | null;
				/** Border button color in HEX color code when the accessibility button is hovered over. */
				'hover-border'?: string | null;
				/** Border button color in HEX color code when accessibility is on. */
				'active-border'?: string | null;
				/** Background button color in HEX color code when the accessibility button is hovered over. */
				'hover-background'?: string | null;
				/** Background button color in HEX color code when accessibility is on. */
				'active-background'?: string | null;
			} | null;
			/** Page that opens after a document is signed or declined. */
			'complete-page'?: {
				/** Text that appears on the page after a signer confirms declining a document. */
				decline?: {
					/** Body text of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
					/** Header of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						/** Header text in English. */
						en?: string | null;
						/** Header text in Spanish. */
						es?: string | null;
						/** Header text in French. */
						fr?: string | null;
					} | null;
				} | null;
				/** Text that appears on the page after a signer completes a document. */
				success?: {
					/** Body text of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
					/** Header of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						/** Header text in English. */
						en?: string | null;
						/** Header text in Spanish. */
						es?: string | null;
						/** Header text in French. */
						fr?: string | null;
					} | null;
				} | null;
				/** Configuration of the registration option on the completion page. */
				registration?: {
					/** Whether the registration button on the completion page should be visible or not for new users. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the download button on the completion page. */
				'button-download'?: {
					/** Whether the button to download a document on the completion page should be visible or not. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the button that takes the signer to SignNow from the completion page. */
				'button-to-signnow'?: {
					/** Whether the button with a link to signNow on the completion page should be visible or not. */
					visibility?: boolean | null;
				} | null;
			} | null;
			/** Configuration of the document name. Available for embedded signing, embedded sending (in the editor), embedded editor, FreeForm invite, and embedded view. */
			'document-name'?: {
				/** Whether to show the document name in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the left-side editing tools panel. Available for embedded sending, embedded editor, and FreeForm invite. */
			'editing-tools'?: {
				/** Background color of the editing tools panel in HEX color code. */
				background?: string | null;
			} | null;
			/** Configuration of the decline option available to the recipient. */
			'decline-button'?: {
				/** Whether the **Decline** option should be visible in the **More Actions** menu. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Default fields** tab. Available for embedded sending and embedded editor. */
			'default-fields'?: {
				/** Whether to show the Default fields tab in the left sidebar. When set to `false`, the Custom fields tab becomes the only tab and the Default / Custom fields tab switcher disappears. The default value is `true`. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Element settings** in the right sidebar, where users customize field settings. Available for embedded sending and embedded editor. */
			'field-settings'?: {
				/** Whether to show the Element settings button on the right side of the header. The default value is `true`. */
				visibility?: boolean | null;
			} | null;
			/** Default zoom level of document pages in the editor. */
			'page-dimension'?: {
				/** The dimension of the signing session page when it is opened in percents. */
				percent?: number | null;
			} | null;
			/** Configuration of the **Open Preview** button in the toolbar. Available for embedded sending and embedded editor. */
			'preview-button'?: {
				/** Whether to show the Open Preview button in the toolbar. */
				visibility?: boolean | null;
			} | null;
			/** Footer shown to the signer after all required fields are completed. */
			'complete-footer'?: {
				/** Whether the footer about completion of all the required fields should be visible or not. */
				visibility?: boolean | null;
				/** Text of the footer shown after all required fields are completed. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'custom-text'?: {
					/** Footer text in English. */
					en?: string | null;
					/** Footer text in Spanish. */
					es?: string | null;
					/** Footer text in French. */
					fr?: string | null;
				} | null;
			} | null;
			/** Configuration of the **Continue** button. Available for embedded sending. */
			'continue-button'?: {
				/** Whether to show the Continue button in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the download option for the recipient. */
			'download-button'?: {
				/** Defines the visibility of the **Download** and **History** buttons during the signing session and **Download**, **Download With History** and **Document History** buttons in view mode. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the request payment option in the editor. Available for embedded sending and embedded editor. */
			'request-payment'?: {
				/** `true` if the payment request option is shown. */
				visibility?: boolean | null;
			} | null;
			/** Settings configured for the signing experience. */
			'signing-settings'?: {
				/** Whether to guide signers through required fields only. `true` - the **Go Through Required Fields** checkbox is checked in **More Actions**; the signer will be guided only through required fields; `false` – the **Go Through Required Fields** checkbox is not checked in **More Actions**; the signer… */
				'guide-signers-only-through-required-fields'?: boolean | null;
				/** Whether to offer a signer to automatically apply signature and initials to all corresponding empty fields in a document after filling out the first field. `true` – the signer will be prompted to automatically fill all empty signature and initials fields after completing the first one; `false` –… */
				'auto-apply-signatures-and-initials-to-document-fields'?:
					| boolean
					| null;
			} | null;
			/** Configuration of the **Manage Recipients** link. Available for embedded sending and embedded editor. */
			'manage-recipients'?: {
				/** Whether to show the Manage Recipients link. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the steps progress bar. Available for embedded sending and embedded editor. */
			'step-progress-bar'?: {
				/** Whether to show the steps progress bar in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Thumbnails** button in the toolbar. Available for embedded sending and embedded editor. */
			'thumbnails-button'?: {
				/** Whether to show the Thumbnails button in the toolbar. */
				visibility?: boolean | null;
			} | null;
			/** Message in the pop-up that appears when a signer clicks the **Decline** button. The signer needs to confirm declining the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
			'decline-invite-text'?: {
				/** Decline confirmation message in English. */
				en?: string | null;
				/** Decline confirmation message in Spanish. */
				es?: string | null;
				/** Decline confirmation message in French. */
				fr?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEditor.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInvite.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInvite.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailCcInvite.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteCompleted.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteCompleted.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailCcInviteCompleted.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteReassign.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteReassign.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailCcInviteReassign.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteSigned.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteSigned.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailCcInviteSigned.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteStepCompleted.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailCcInviteStepCompleted.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Text that tells the recipient they were CC'd on the invitation. Can contain the `{cc_emails}` placeholder. */
				ccd_message?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailCcInviteStepCompleted.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailGeneral.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailGeneral.get': {
		/** General resource of the brand. */
		data?: {
			/** CCD section of the invite emails. */
			ccd?: {
				/** Whether or not to show the list of CCD emails in the invite emails. */
				visibility?: boolean | null;
			} | null;
			/** Logo object in the email. */
			logo?: {
				/** Logo position on the page. Possible values: left, middle, right. */
				position?: string | null;
			} | null;
			/** **View Document** button object. */
			buttons?: {
				/** **View Document** button text color in HEX color code. */
				color?: string | null;
				/** **View Document** button background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Email address that will be prefilled in the to field when user clicks the **Contact Sender** button and an email service opens. */
			sender_email?: string | null;
			/** Contact sender section of the emails. */
			contact_sender?: {
				/** Whether or not to show the Contact Sender section in the emails. */
				visibility?: boolean | null;
			} | null;
			/** **Contact Sender** button object. */
			secondary_buttons?: {
				/** **Contact Sender** button text color in HEX color code. */
				color?: string | null;
				/** **Contact Sender** button background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Whether or not to show links to SignNow mobile apps. */
			signnow_references?: boolean | null;
			/** When a signer completes a document, whether to show or hide an image instruction on how to download the completed document. */
			hide_download_image?: boolean | null;
		} | null;
	};
	'brands.resourcesEmailGeneral.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInvite.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInvite.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailInvite.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteCanceled.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteCanceled.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailInviteCanceled.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteCompleted.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteCompleted.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailInviteCompleted.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteReassign.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteReassign.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailInviteReassign.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteReminder.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailInviteReminder.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'brands.resourcesEmailInviteReminder.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailLogo.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailLogo.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesEmailLogo.get': FileOutput;
	'brands.resourcesEmailLogo.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesGeneral.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesGeneral.get': {
		/** General resource of the brand. */
		data?: {
			/** Icons object that contains attributes for all icons in the resource. */
			icons?: {
				/** Text color in HEX color code. */
				color?: string | null;
				/** Border color in HEX color code. */
				border?: string | null;
				/** Background color in HEX color code. */
				background?: string | null;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string | null;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string | null;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string | null;
			} | null;
			/** Text object that contains attributes for texts in the resource. */
			texts?: {
				/** Text color in the HEX color code. */
				color?: string | null;
			} | null;
			/** Header object. Contains attributes for headers. */
			header?: {
				/** Background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Button object that contains `primary`, `secondary`, `default`, and `dropdown` button attributes. */
			buttons?: {
				/** Default button object. */
				default?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Primary button object. */
				primary?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Dropdown button object. */
				dropdown?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Secondary button object. */
				secondary?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
			} | null;
			/** Hyperlink colors for default, hover, and active (clicked) states. Available for embedded sending and embedded editor. */
			hyperlink?: {
				/** Default color of the hyperlink text in HEX color code. */
				color?: string | null;
				/** Color of the hyperlink text when hovered in HEX color code. */
				'hover-color'?: string | null;
				/** Color of the hyperlink text when clicked in HEX color code. */
				'active-color'?: string | null;
			} | null;
			/** Configuration of the help center menu option. */
			'help-center'?: {
				/** Whether the button with a link to signNow help center should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Consent text that appears when a signer opens the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
			'consent-text'?: {
				/** Custom consent text in English that can be updated. Placeholder {sender_email} is available. */
				en?: string | null;
				/** Custom consent text in Spanish that can be updated. Placeholder {sender_email} is available. */
				es?: string | null;
				/** Custom consent text in French that can be updated. Placeholder {sender_email} is available. */
				fr?: string | null;
			} | null;
			/** Main background color in HEX color code. */
			'main-background'?: string | null;
			/** Welcome message that appears when a signer opens the document. */
			'welcome-message'?: {
				/** Welcome message text. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'body-text'?: {
					/** Text in English. */
					en?: string | null;
					/** Text in Spanish. */
					es?: string | null;
					/** Text in French. */
					fr?: string | null;
				} | null;
				/** Whether a welcome message should appear or not. */
				visibility?: boolean | null;
				/** Text displayed in the welcome message header. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'header-text'?: {
					/** Header text in English. */
					en?: string | null;
					/** Header text in Spanish. */
					es?: string | null;
					/** Header text in French. */
					fr?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'brands.resourcesGeneral.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesLogo.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesLogo.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesLogo.get': FileOutput;
	'brands.resourcesLogo.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesSendInvite.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.resourcesSendInvite.get': {
		/** Send Invite resource of the brand. */
		data?: {
			/** Configuration of the **From** field. */
			from?: {
				/** Whether to show the From field. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the header. */
			header?: {
				/** Whether to show the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the settings button (gear icon). */
			settings?: {
				/** `true` if the settings button (gear icon) is shown. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the CC recipients field. */
			'cc-recipients'?: {
				/** Whether to show the CC recipients field. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the preview panel. */
			'preview-panel'?: {
				/** Background color of the preview panel in HEX color code. */
				background?: string | null;
				/** Whether to show the preview panel. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the settings panel. */
			'settings-panel'?: {
				/** Background color of the settings panel in HEX color code. */
				background?: string | null;
			} | null;
			/** Configuration of the **Add Payment Request** link and **Request a Payment** option. */
			'request-payment'?: {
				/** `true` if the **Add Payment Request** link and **Request a Payment** option are shown. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Customize Message** button. */
			'customize-message'?: {
				/** Whether to show the Customize Message button. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Actions On Completion** advanced options. */
			'actions-on-completion'?: {
				/** `true` if the **Actions On Completion** options are shown. */
				visibility?: boolean | null;
			} | null;
		} | null;
	};
	'brands.resourcesSendInvite.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.templateFile.get': {
		/** Title of the brand. Replace the default value with your own when you create a brand from the file. */
		title?: string | null;
		/** Brand resources. Each object holds the SignNow default values for one resource. For what each resource customizes, see [About branding](/docs/guides-branding#what-you-can-customize). */
		resources?: {
			/** Logo resource. Logo for the signing session, completion and authentication pages, embedded sending, and embedded view. */
			logo?: {
				url?: string | null;
			} | null;
			/** Editor resource. Defines the look of the editor during the signing session and in embedded sending, embedded editor, and embedded view modes, the completion page, and the authentication page. */
			editor?: {
				/** Settings of the fields panel on the left sidebar. Available for embedded sending, embedded editor, and FreeForm invite. */
				fields?: {
					/** Configuration of the date field in the fields panel. */
					date?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the text field in the fields panel. */
					text?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the email field in the fields panel. */
					email?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the stamp field in the fields panel. */
					stamp?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the formula field in the fields panel. */
					formula?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the checkbox field in the fields panel. */
					checkbox?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the dropdown field in the fields panel. */
					dropdown?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the full name field in the fields panel. */
					fullname?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the initials field in the fields panel. */
					initials?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the hyperlink field in the fields panel. */
					hyperlink?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the signature field in the fields panel. */
					signature?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the attachment field in the fields panel. */
					attachment?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the radio button field in the fields panel. */
					radiobutton?: {
						visibility?: boolean | null;
					} | null;
				} | null;
				/** Configuration of the sidebar in the editor. */
				sidebar?: {
					background?: string | null;
					visibility?: boolean | null;
				} | null;
				/** Configuration of the toolbar in the header. Available for embedded sending and embedded editor. */
				toolbar?: {
					background?: string | null;
					visibility?: boolean | null;
				} | null;
				/** Settings object that contains attributes for the **More Actions** dropdown button. */
				settings?: {
					visibility?: boolean | null;
				} | null;
				/** Text on the authentication page for invites protected by a password, a phone call, or an SMS. */
				'auth-page'?: {
					/** Text prompting the signer to enter the password. */
					'check-pin'?: {
						/** Text for phone/SMS-protected invites. */
						phone?: {
							/** Text displayed for phone/SMS-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
							'body-text'?: {
								en?: string | null;
								es?: string | null;
								fr?: string | null;
							} | null;
						} | null;
						/** Text for password-protected invites. */
						password?: {
							/** Text displayed for password-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
							'body-text'?: {
								en?: string | null;
								es?: string | null;
								fr?: string | null;
							} | null;
						} | null;
					} | null;
					/** Header text displayed to the signer on the authentication page. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						en?: string | null;
						es?: string | null;
						fr?: string | null;
					} | null;
					/** Text with instructions for obtaining a password via voice call or SMS. Displayed only for phone/SMS-protected invites. */
					'request-pin'?: {
						/** Text displayed to the signer with instructions for obtaining a password. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
					} | null;
				} | null;
				/** Navigation object that contains attributes for the navigation elements. */
				navigation?: {
					visibility?: boolean | null;
				} | null;
				/** Sender contact details shown to the signer, and their visibility. */
				'sender-info'?: {
					visibility?: boolean | null;
					'contact-name'?: string | null;
					'contact-email'?: string | null;
				} | null;
				/** Object that defines the visibility and text for the closing options. */
				'close-button'?: {
					/** Text for the closing options in the signing session, embedded sending, and embedded editor modes. */
					title?: {
						/** Text of the **Save and Close** button in the editor. Available for the embedded editor and embedded sending modes. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						editor?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
						/** Text of the **Save Progress and Finish Later** option during the signing session. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						signing?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
					} | null;
					visibility?: boolean | null;
				} | null;
				/** Progress bar object that contains attributes for the progress bar elements. */
				'progress-bar'?: {
					'default-color'?: string | null;
					'completed-color'?: string | null;
				} | null;
				/** Configuration of the support chat in the editor. */
				'support-chat'?: {
					visibility?: boolean | null;
				} | null;
				/** Accessibility object that contains attributes for the accessibility button. */
				accessibility?: {
					color?: string | null;
					border?: string | null;
					enabled?: boolean | null;
					background?: string | null;
					visibility?: boolean | null;
					'hover-color'?: string | null;
					'active-color'?: string | null;
					'hover-border'?: string | null;
					'active-border'?: string | null;
					'hover-background'?: string | null;
					'active-background'?: string | null;
				} | null;
				/** Page that opens after a document is signed or declined. */
				'complete-page'?: {
					/** Text that appears on the page after a signer confirms declining a document. */
					decline?: {
						/** Body text of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
						/** Header of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'header-text'?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
					} | null;
					/** Text that appears on the page after a signer completes a document. */
					success?: {
						/** Body text of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
						/** Header of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'header-text'?: {
							en?: string | null;
							es?: string | null;
							fr?: string | null;
						} | null;
					} | null;
					/** Configuration of the registration option on the completion page. */
					registration?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the download button on the completion page. */
					'button-download'?: {
						visibility?: boolean | null;
					} | null;
					/** Configuration of the button that takes the signer to SignNow from the completion page. */
					'button-to-signnow'?: {
						visibility?: boolean | null;
					} | null;
				} | null;
				/** Configuration of the document name. Available for embedded signing, embedded sending (in the editor), embedded editor, FreeForm invite, and embedded view. */
				'document-name'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the left-side editing tools panel. Available for embedded sending, embedded editor, and FreeForm invite. */
				'editing-tools'?: {
					background?: string | null;
				} | null;
				/** Configuration of the decline option available to the recipient. */
				'decline-button'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the **Default fields** tab. Available for embedded sending and embedded editor. */
				'default-fields'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the **Element settings** in the right sidebar, where users customize field settings. Available for embedded sending and embedded editor. */
				'field-settings'?: {
					visibility?: boolean | null;
				} | null;
				/** Default zoom level of document pages in the editor. */
				'page-dimension'?: {
					percent?: number | null;
				} | null;
				/** Configuration of the **Open Preview** button in the toolbar. Available for embedded sending and embedded editor. */
				'preview-button'?: {
					visibility?: boolean | null;
				} | null;
				/** Footer shown to the signer after all required fields are completed. */
				'complete-footer'?: {
					visibility?: boolean | null;
					/** Text of the footer shown after all required fields are completed. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'custom-text'?: {
						en?: string | null;
						es?: string | null;
						fr?: string | null;
					} | null;
				} | null;
				/** Configuration of the **Continue** button. Available for embedded sending. */
				'continue-button'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the download option for the recipient. */
				'download-button'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the request payment option in the editor. Available for embedded sending and embedded editor. */
				'request-payment'?: {
					visibility?: boolean | null;
				} | null;
				/** Settings configured for the signing experience. */
				'signing-settings'?: {
					'guide-signers-only-through-required-fields'?: boolean | null;
					'auto-apply-signatures-and-initials-to-document-fields'?:
						| boolean
						| null;
				} | null;
				/** Configuration of the **Manage Recipients** link. Available for embedded sending and embedded editor. */
				'manage-recipients'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the steps progress bar. Available for embedded sending and embedded editor. */
				'step-progress-bar'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the **Thumbnails** button in the toolbar. Available for embedded sending and embedded editor. */
				'thumbnails-button'?: {
					visibility?: boolean | null;
				} | null;
				/** Message in the pop-up that appears when a signer clicks the **Decline** button. The signer needs to confirm declining the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'decline-invite-text'?: {
					en?: string | null;
					es?: string | null;
					fr?: string | null;
				} | null;
			} | null;
			/** General resource. Defines the color scheme, consent text, welcome message, and help center visibility of the signing session, and the color scheme for embedded editor, embedded sending, and embedded view. */
			general?: {
				/** Icons object that contains attributes for all icons in the resource. */
				icons?: {
					color?: string | null;
					border?: string | null;
					background?: string | null;
					'hover-color'?: string | null;
					'hover-border'?: string | null;
					'hover-background'?: string | null;
				} | null;
				/** Text object that contains attributes for texts in the resource. */
				texts?: {
					color?: string | null;
				} | null;
				/** Header object. Contains attributes for headers. */
				header?: {
					background?: string | null;
				} | null;
				/** Button object that contains `primary`, `secondary`, `default`, and `dropdown` button attributes. */
				buttons?: {
					/** Default button object. */
					default?: {
						color?: string | null;
						border?: string | null;
						background?: string | null;
						'hover-color'?: string | null;
						'active-color'?: string | null;
						'hover-border'?: string | null;
						'active-border'?: string | null;
						'hover-background'?: string | null;
						'active-background'?: string | null;
					} | null;
					/** Primary button object. */
					primary?: {
						color?: string | null;
						border?: string | null;
						background?: string | null;
						'hover-color'?: string | null;
						'active-color'?: string | null;
						'hover-border'?: string | null;
						'active-border'?: string | null;
						'hover-background'?: string | null;
						'active-background'?: string | null;
					} | null;
					/** Dropdown button object. */
					dropdown?: {
						color?: string | null;
						border?: string | null;
						background?: string | null;
						'hover-color'?: string | null;
						'active-color'?: string | null;
						'hover-border'?: string | null;
						'active-border'?: string | null;
						'hover-background'?: string | null;
						'active-background'?: string | null;
					} | null;
					/** Secondary button object. */
					secondary?: {
						color?: string | null;
						border?: string | null;
						background?: string | null;
						'hover-color'?: string | null;
						'active-color'?: string | null;
						'hover-border'?: string | null;
						'active-border'?: string | null;
						'hover-background'?: string | null;
						'active-background'?: string | null;
					} | null;
				} | null;
				/** Hyperlink colors for default, hover, and active (clicked) states. Available for embedded sending and embedded editor. */
				hyperlink?: {
					color?: string | null;
					'hover-color'?: string | null;
					'active-color'?: string | null;
				} | null;
				/** Configuration of the help center menu option. */
				'help-center'?: {
					visibility?: boolean | null;
				} | null;
				/** Consent text that appears when a signer opens the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'consent-text'?: {
					en?: string | null;
					es?: string | null;
					fr?: string | null;
				} | null;
				'main-background'?: string | null;
				/** Welcome message that appears when a signer opens the document. */
				'welcome-message'?: {
					/** Welcome message text. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						en?: string | null;
						es?: string | null;
						fr?: string | null;
					} | null;
					visibility?: boolean | null;
					/** Text displayed in the welcome message header. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						en?: string | null;
						es?: string | null;
						fr?: string | null;
					} | null;
				} | null;
			} | null;
			/** Email logo resource. Logo that appears in the emails. */
			'email-logo'?: {
				url?: string | null;
			} | null;
			/** Send Invite resource. Defines the **Send Invite** page for the embedded sending experience. */
			'send-invite'?: {
				/** Configuration of the **From** field. */
				from?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the header. */
				header?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the settings button (gear icon). */
				settings?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the CC recipients field. */
				'cc-recipients'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the preview panel. */
				'preview-panel'?: {
					background?: string | null;
					visibility?: boolean | null;
				} | null;
				/** Configuration of the settings panel. */
				'settings-panel'?: {
					background?: string | null;
				} | null;
				/** Configuration of the **Add Payment Request** link and **Request a Payment** option. */
				'request-payment'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the **Customize Message** button. */
				'customize-message'?: {
					visibility?: boolean | null;
				} | null;
				/** Configuration of the **Actions On Completion** advanced options. */
				'actions-on-completion'?: {
					visibility?: boolean | null;
				} | null;
			} | null;
			/** Email invite resource. Email text that notifies a signer that they have a pending invite. */
			'email-invite'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** Email general resource. General settings of email notifications. */
			'email-general'?: {
				/** CCD section of the invite emails. */
				ccd?: {
					visibility?: boolean | null;
				} | null;
				/** Logo object in the email. */
				logo?: {
					position?: string | null;
				} | null;
				/** **View Document** button object. */
				buttons?: {
					color?: string | null;
					background?: string | null;
				} | null;
				sender_email?: string | null;
				/** Contact sender section of the emails. */
				contact_sender?: {
					visibility?: boolean | null;
				} | null;
				/** **Contact Sender** button object. */
				secondary_buttons?: {
					color?: string | null;
					background?: string | null;
				} | null;
				signnow_references?: boolean | null;
				hide_download_image?: boolean | null;
			} | null;
			/** CC email for invite resource. Text of CC emails sent with invite emails. */
			'email-cc-invite'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** Email canceled resource. Email text that notifies a signer that the sender canceled their invite. */
			'email-invite-canceled'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** Email reassign resource. Email text that notifies a new signer that an invite to sign was reassigned to them. */
			'email-invite-reassign'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
					forward_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
					forward_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
					forward_message?: string | null;
				} | null;
			} | null;
			/** Email reminder resource. Email text that reminds a signer about a pending invite. */
			'email-invite-reminder'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					expiration?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** CC email FreeForm signed resource. Text of CC emails sent when a FreeForm invite is signed. */
			'email-cc-invite-signed'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** Email completed resource. Email text that notifies a signer that their invite was completed. */
			'email-invite-completed'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** CC email for reassign resource. Text of CC emails sent with reassign emails. */
			'email-cc-invite-reassign'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** CC email completed resource. Text of CC emails sent when an invite to sign is completed. */
			'email-cc-invite-completed'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
			/** CC email for step completed resource. Text of CC emails sent when a step of an invite is completed. */
			'email-cc-invite-step-completed'?: {
				/** English (`en`) version of the email text. */
				en?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** Spanish (`es`) version of the email text. */
				es?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
				/** French (`fr`) version of the email text. */
				fr?: {
					from?: string | null;
					subject?: string | null;
					body_header?: string | null;
					ccd_message?: string | null;
					body_message?: string | null;
					footer_message?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'brands.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'brands.uploadFile.create': {
		/** The created brand. */
		data?: {
			/** ID of the created brand. */
			id?: string | null;
		} | null;
	};
	'crm.contacts.create': {
		/** The created contact. */
		data?: {
			/** ID of the created contact. */
			id?: string | null;
		} | null;
	};
	'crm.contacts.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.contacts.get': {
		/** Contact details. */
		data?: {
			/** ID of the contact. */
			id?: string | null;
			/** Timestamps of the contact. */
			meta?: {
				/** Unix timestamp of when the contact was created. */
				created_at?: number | null;
				/** Unix timestamp of the last update. */
				updated_at?: number | null;
				/** Unix timestamp of the last interaction with the contact. */
				interacted_at?: number | null;
			} | null;
			/** Email address of the contact. */
			email?: string | null;
			/** Phone number of the contact. */
			phone?: {
				/** Phone number. */
				number?: string | null;
				/** Two-letter country code of the phone number, for example `US`. */
				country_code?: string | null;
			} | null;
			/** Address of the contact. */
			address?: {
				/** City. */
				city?: string | null;
				/** State or region. */
				state?: string | null;
				/** Street. */
				street?: string | null;
				/** Two-letter country code. */
				country?: string | null;
				/** ZIP or postal code. */
				zip_code?: string | null;
				/** Apartment. */
				apartment?: string | null;
			} | null;
			/** Company details of the contact. */
			company?: {
				/** Company name. */
				name?: string | null;
				/** Job title. */
				job_title?: string | null;
			} | null;
			/** Last name of the contact. */
			last_name?: string | null;
			/** First name of the contact. */
			first_name?: string | null;
			/** Notes about the contact. */
			description?: string | null;
		} | null;
	};
	'crm.contacts.import': {
		/** Results of the import. */
		data?: {
			/** Rows that could not be created due to a missing or incorrect email. */
			failed?: {
				/** Row numbers (starting at 2) of failed rows. */
				rows?: Array<number> | null;
				/** Number of failed rows. */
				count?: number | null;
			} | null;
			/** Number of contacts fully created (excludes partially created). */
			created?: number | null;
			/** Contacts created with some non-email fields set to `null` due to validation errors. */
			created_partial?: {
				/** Row numbers of the contacts created without some invalid fields, starting from `2`. */
				rows?: Array<number> | null;
				/** Number of contacts created without some invalid fields. */
				count?: number | null;
			} | null;
		} | null;
	};
	'crm.contacts.list': {
		/** List of contacts. */
		data?: Array<{
			/** ID of the contact. */
			id?: string | null;
			/** Timestamps of the contact. */
			meta?: {
				/** Unix timestamp of when the contact was created. */
				created_at?: number | null;
				/** Unix timestamp of the last update. */
				updated_at?: number | null;
				/** Unix timestamp of the last interaction with the contact. */
				interacted_at?: number | null;
			} | null;
			/** Email address of the contact. */
			email?: string | null;
			/** Phone number of the contact. */
			phone?: {
				/** Phone number. */
				number?: string | null;
				/** Two-letter country code of the phone number, for example `US`. */
				country_code?: string | null;
			} | null;
			/** Address of the contact. */
			address?: {
				/** City. */
				city?: string | null;
				/** State or region. */
				state?: string | null;
				/** Street. */
				street?: string | null;
				/** Two-letter country code. */
				country?: string | null;
				/** ZIP or postal code. */
				zip_code?: string | null;
				/** Apartment. */
				apartment?: string | null;
			} | null;
			/** Company details of the contact. */
			company?: {
				/** Company name. */
				name?: string | null;
				/** Job title. */
				job_title?: string | null;
			} | null;
			/** Last name of the contact. */
			last_name?: string | null;
			/** First name of the contact. */
			first_name?: string | null;
			/** Notes about the contact. */
			description?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'crm.contacts.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.contactsGroups.list': {
		/** List of contact groups. */
		data?: Array<{
			/** ID of the group. */
			id?: string | null;
			/** Name of the group. */
			name?: string | null;
			/** Unix timestamp of when the group was created. */
			created_at?: number | null;
			/** Unix timestamp of the last update. */
			updated_at?: number | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'crm.contactsUsers.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'crm.contactsUsers.get': {
		/** List of users. */
		data?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** The user's own contact record. Returned when the request includes `include=contacts`. */
			contacts?: {
				/** Contact record of the user. */
				data?: {
					/** ID of the contact. */
					id?: string | null;
					/** Timestamps of the contact. */
					meta?: {
						/** Unix timestamp of when the contact was created. */
						created_at?: number | null;
						/** Unix timestamp of the last update. */
						updated_at?: number | null;
						/** Unix timestamp of the last interaction with the contact. */
						interacted_at?: number | null;
					} | null;
					/** Email address of the contact. */
					email?: string | null;
					/** Phone number of the contact. */
					phone?: {
						/** Phone number. */
						number?: string | null;
						/** Two-letter country code of the phone number, for example `US`. */
						country_code?: string | null;
					} | null;
					/** Address of the contact. */
					address?: {
						/** City. */
						city?: string | null;
						/** State or region. */
						state?: string | null;
						/** Street. */
						street?: string | null;
						/** Two-letter country code. */
						country?: string | null;
						/** ZIP or postal code. */
						zip_code?: string | null;
						/** Apartment. */
						apartment?: string | null;
					} | null;
					/** Company details of the contact. */
					company?: {
						/** Company name. */
						name?: string | null;
						/** Job title. */
						job_title?: string | null;
					} | null;
					/** Last name of the contact. */
					last_name?: string | null;
					/** First name of the contact. */
					first_name?: string | null;
					/** Notes about the contact. */
					description?: string | null;
				} | null;
			} | null;
			/** Access of the user to the contact. */
			permission?: {
				/** Unix timestamp of when access was granted. */
				created_at?: number | null;
				/** Permission level, for example `owner` or `view_only`. */
				permission?: string | null;
				/** Unix timestamp of the last change of access. */
				updated_at?: number | null;
			} | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'crm.contactsUsers.update': {
		/** Result for each user in the request. */
		data?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Index of the user in the request array, starting from `0`. */
			item?: number | null;
			/** Email address of the user. */
			email?: string | null;
			/** Permission granted to the user, for example `view_only`. */
			permission?: string | null;
			/** Whether the user needs a subscription upgrade to access the contact. */
			requires_upsell?: boolean | null;
		}> | null;
	};
	'crm.groups.create': {
		/** The created contact group. */
		data?: {
			/** ID of the created contact group. */
			id?: string | null;
		} | null;
	};
	'crm.groups.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.groups.get': {
		/** Contact group details. */
		data?: {
			/** ID of the group. */
			id?: string | null;
			/** Name of the group. */
			name?: string | null;
			/** Unix timestamp of when the group was created. */
			created_at?: number | null;
			/** Unix timestamp of the last update. */
			updated_at?: number | null;
			/** Number of contacts in the group. */
			contacts_count?: number | null;
		} | null;
	};
	'crm.groups.list': {
		/** List of contact groups. */
		data?: Array<{
			/** ID of the group. */
			id?: string | null;
			/** Name of the group. */
			name?: string | null;
			/** Unix timestamp of when the group was created. */
			created_at?: number | null;
			/** Unix timestamp of the last update. */
			updated_at?: number | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'crm.groups.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.groupsContacts.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.groupsContacts.get': {
		/** List of contacts. */
		data?: Array<{
			/** ID of the contact. */
			id?: string | null;
			/** Timestamps of the contact. */
			meta?: {
				/** Unix timestamp of when the contact was created. */
				created_at?: number | null;
				/** Unix timestamp of the last update. */
				updated_at?: number | null;
				/** Unix timestamp of the last interaction with the contact. */
				interacted_at?: number | null;
			} | null;
			/** Email address of the contact. */
			email?: string | null;
			/** Phone number of the contact. */
			phone?: {
				/** Phone number. */
				number?: string | null;
				/** Two-letter country code of the phone number, for example `US`. */
				country_code?: string | null;
			} | null;
			/** Address of the contact. */
			address?: {
				/** City. */
				city?: string | null;
				/** State or region. */
				state?: string | null;
				/** Street. */
				street?: string | null;
				/** Two-letter country code. */
				country?: string | null;
				/** ZIP or postal code. */
				zip_code?: string | null;
				/** Apartment. */
				apartment?: string | null;
			} | null;
			/** Company details of the contact. */
			company?: {
				/** Company name. */
				name?: string | null;
				/** Job title. */
				job_title?: string | null;
			} | null;
			/** Last name of the contact. */
			last_name?: string | null;
			/** First name of the contact. */
			first_name?: string | null;
			/** Notes about the contact. */
			description?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'crm.groupsContacts.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'crm.users.list': {
		/** List of users. */
		data?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Name of the user as saved in contacts. Returned when the request includes `include=contact_names`. */
			contact_name?: {
				/** Last name. */
				last_name?: string | null;
				/** First name. */
				first_name?: string | null;
			} | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGenerations.status.get': {
		/** Status of the document generation process. */
		data?: {
			/** Current status of the document generation process. */
			status?: string | null;
			/** ID of the generated entity. Returns `null` while the process is in progress or failed. */
			entity_id?: string | null;
			/** ID of the document generation process. */
			process_id?: string | null;
			/** Type of the generated entity. Returns `null` while the process is in progress or failed. */
			entity_type?: string | null;
		} | null;
	};
	'documentGenerations.upload': {
		/** Document generation process. */
		data?: {
			/** Current status of the document generation process. */
			status?: string | null;
			/** ID of the document generation process. */
			process_id?: string | null;
		} | null;
	};
	'documentGenerations.url.create': {
		/** Document generation process. */
		data?: {
			/** Current status of the document generation process. */
			status?: string | null;
			/** ID of the document generation process. */
			process_id?: string | null;
		} | null;
	};
	'documentGroupTemplates.copies.get': {
		/** Document groups created from the document group template. */
		data?: Array<{
			/** ID of the document group. */
			id?: string | null;
			/** Email address of the document group owner. */
			owner?: string | null;
			/** State of the document group, for example `created`, `pending`, or `fulfilled`. */
			state?: string | null;
			/** Unix timestamp of when the document group was created. */
			created?: number | null;
			/** Invite actions of the document group invite, one per recipient and document. */
			invites?: Array<{
				/** ID of the invite action. `null` if not available. */
				id?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Step of the invite in which the recipient receives it. */
				order?: number | null;
				/** Action the recipient must perform: `sign`, `view`, or `approve`. */
				action?: string | null;
				/** Status of the invite action: `pending` or `fulfilled`. */
				status?: string | null;
				/** Unix timestamp of when the invite action was created. */
				created?: number | null;
				/** Unix timestamp of the last update of the invite action. */
				updated?: number | null;
				/** Compliance settings of the invite. */
				compliance?: {
					/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
					cfr?: string | null;
				} | null;
				/** ID of the document. */
				document_id?: string | null;
				/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
				email_group?: {
					/** ID of the email group. `null` if the invite was sent to a single recipient. */
					id?: string | null;
					/** Name of the email group. `null` if the invite was sent to a single recipient. */
					name?: string | null;
				} | null;
				/** `true` if the invite is an embedded invite. */
				is_embedded?: boolean | null;
				/** Name of the document. */
				document_name?: string | null;
				/** Authentication settings of the recipient. `null` if not set. */
				authentication?: string | null;
				/** Type of signature required from the recipient. `null` if not set. */
				signature_type?: string | null;
				/** Unix timestamp of when the invite expires. `null` if not set. */
				expiration_time?: number | null;
				/** `true` if the recipient saved a draft. */
				is_draft_exists?: boolean | null;
				/** Method used to deliver the invite password. Empty if no password is set. */
				password_method?: string | null;
				/** Payment request attached to the invite action. `null` if there is none. */
				payment_request?: string | null;
				/** `true` if the recipient declined the invite. */
				is_full_declined?: boolean | null;
				/** SMS delivery events of the invite. Empty for email invites. */
				sms_sent_statuses?: Array<SignNowJsonValue> | null;
				/** `"1"` if the document is locked for this recipient, otherwise `"0"`. */
				is_document_locked?: string | null;
				/** `"1"` if the invite is password-protected, otherwise `"0"`. */
				password_protected?: string | null;
				/** Email delivery events of the invite. Each object is one event. */
				email_sent_statuses?: Array<{
					/** Email delivery status, for example `sent` or `delivered`. */
					status?: string | null;
					/** Unix timestamp of when the event was recorded. */
					created_at?: number | null;
					/** Unix timestamp of the last update of the event. */
					last_reaction_at?: number | null;
				}> | null;
				/** Phone number the SMS invite was sent to. `null` for email invites. */
				signer_phone_invite?: string | null;
			}> | null;
			/** Unix timestamp of the last update of the document group. */
			updated?: number | null;
			/** ID of the document group owner. */
			user_id?: string | null;
			/** Documents in the document group. */
			documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the document. */
				name?: string | null;
				/** Roles assigned in the document. Empty if the document has no roles. */
				roles?: Array<string> | null;
				/** Unix timestamp of the last update of the document. */
				updated?: number | null;
				/** Settings of the document. */
				settings?: {
					/** `true` if the advanced signing flow is enabled for the document. */
					advanced_signing_flow?: boolean | null;
				} | null;
				/** Thumbnail URLs of the first page of the document. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** `true` if the document has fillable fields. */
				has_fields?: boolean | null;
				/** Number of pages in the document. */
				page_count?: number | null;
				/** Signatures added to the document. */
				signatures?: Array<SignNowJsonValue> | null;
			}> | null;
			/** ID of the active document group invite. `null` if no invite was sent. */
			invite_id?: string | null;
			/** ID of the folder that contains the document group. */
			parent_id?: string | null;
			/** `true` if the document group is marked as a favorite. */
			is_favorite?: boolean | null;
			/** Labels assigned to the document group, for example when an invite email could not be delivered. Empty if there are none. */
			entity_labels?: Array<SignNowJsonValue> | null;
			/** `true` if the document group was created from a merged document group template. */
			own_as_merged?: boolean | null;
			/** Unix timestamp of the last activity on the document group. */
			recently_used?: number | null;
			/** `true` if the documents in the group are signed as one merged document. */
			sign_as_merged?: boolean | null;
			/** FreeForm invite actions of the document group. */
			freeform_actions?: Array<Record<string, SignNowJsonValue>> | null;
			/** ID of the FreeForm invite. `null` if none was sent. */
			freeform_invite_id?: string | null;
			/** Name of the document group. */
			document_group_name?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGroupTemplates.copy': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroupTemplates.create': {
		/** Created document group template. */
		data?: {
			/** ID of the document group template. */
			id?: string | null;
		} | null;
	};
	'documentGroupTemplates.documentGroup.create': {
		/** Document group created from the template. */
		data?: {
			/** Name of the document group. */
			name?: string | null;
			/** Owner of the document group. */
			owner?: {
				/** ID of the owner. */
				id?: string | null;
				/** Email address of the owner. */
				email?: string | null;
				/** Organization the owner belongs to. */
				organization?: {
					/** ID of the organization. `null` if the owner is not in an organization. */
					id?: string | null;
				} | null;
			} | null;
			/** State of the document group. `created` for a new document group. */
			state?: string | null;
			/** Unix timestamp of when the document group was created. */
			created?: number | null;
			/** Documents in the document group. */
			documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Roles assigned in the document. Empty if the document has no roles. */
				roles?: Array<string> | null;
				/** Thumbnail URLs of the first page of the document. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** Name of the document. */
				document_name?: string | null;
				/** ID of the source document if this document was created as a copy. `null` otherwise. */
				origin_document_id?: string | null;
				/** `true` if the document has fields not assigned to any role. */
				has_unassigned_field?: boolean | null;
				/** `true` if the document has a credit card number field. */
				has_credit_card_number?: boolean | null;
			}> | null;
			/** ID of the active document group invite. `null` for a new document group. */
			invite_id?: string | null;
			/** ID of the document group. */
			unique_id?: string | null;
			/** Email address of the document group owner. */
			owner_email?: string | null;
			/** ID of the last invite sent for the document group. `null` for a new document group. */
			last_invite_id?: string | null;
		} | null;
	};
	'documentGroupTemplates.get': {
		/** Information about the document group template. */
		data?: {
			/** Unique identifier of the document group template. */
			id?: string | null;
			/** Name of the document group template. */
			name?: string | null;
			/** Owner of the document group template. */
			owner?: {
				/** Unique identifier of the owner. */
				id?: string | null;
				/** Email address of the owner. */
				email?: string | null;
			} | null;
			/** Unix timestamp (seconds) when the document group template was created. */
			created?: number | null;
			/** Unix timestamp (seconds) of the last update to the document group template. */
			updated?: number | null;
			/** Active documents in the template, in template order. */
			documents?: Array<{
				/** Unique identifier of the document. Can change when the template is converted, so don't store it as a permanent key. */
				id?: string | null;
				/** Active roles assigned to the document. An empty array if the document has no roles. */
				roles?: Array<{
					/** Name of the role, for example `Signer 1`. */
					name?: string | null;
				}> | null;
				/** Fields in the document. Returned only with `?include=documents.fields`. An empty array if the document has no fields. Each object has the same format as an item of the `fields` array returned by [`GET /document/{document_id}`](/docs/document/operations/get-document). Fields are listed by type in… */
				fields?: Array<{
					/** Unique identifier of the field. */
					id?: string | null;
					/** Name of the role the field is assigned to. */
					role?: string | null;
					/** Field type. */
					type?: string | null;
					/** For `radiobutton` fields only: the buttons in the radio group. */
					radio?: Array<{
						/** Horizontal position of the button, in pixels. */
						x?: number | null;
						/** Vertical position of the button, in pixels. */
						y?: number | null;
						/** Value of the button. */
						value?: string | null;
						/** Width of the button, in pixels. */
						width?: number | null;
						/** Height of the button, in pixels. */
						height?: number | null;
						/** `1` if the button is selected, `0` otherwise. */
						checked?: number | null;
						/** Unix timestamp when the button was created. */
						created?: number | null;
						/** Unique identifier of the radio button. */
						radio_id?: string | null;
						/** Zero-based number of the page the button is on. */
						page_number?: number | null;
						/** Additional button attributes. Empty array if none. */
						json_attributes?: Array<SignNowJsonValue> | null;
					}> | null;
					/** Unique identifier of the role the field is assigned to. Role IDs are unique per document: a role with the same name has a different `role_id` in each document of the template. To match roles across documents, use `role`. */
					role_id?: string | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					field_id?: string | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					fulfiller?: string | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					element_id?: string | null;
					/** Email address of the document group template owner. */
					originator?: string | null;
					/** Position, size, and settings of the field. The set of keys depends on the field type. */
					json_attributes?: {
						/** Horizontal position of the field on the page, in pixels. */
						x?: number | null;
						/** Vertical position of the field on the page, in pixels. */
						y?: number | null;
						/** `true` if the text is bold. */
						bold?: boolean | null;
						/** Font name, for example `Arial`. */
						font?: string | null;
						/** Name of the field. */
						name?: string | null;
						/** Font size in the SignNow editor scale, where the page is rendered `890` pixels wide. From `8` to `72`. */
						size?: number | null;
						/** Horizontal text alignment. */
						align?: string | null;
						/** Text color as a 6-character hex code without `#`, for example `000000`. */
						color?: string | null;
						/** Label of the field shown to the recipient. Returned only if a label is set. */
						label?: string | null;
						/** For `checkbox` fields: the checkbox label. */
						value?: string | null;
						/** Width of the field, in pixels. */
						width?: number | null;
						/** Height of the field, in pixels. */
						height?: number | null;
						/** `true` if the text is italic. */
						italic?: boolean | null;
						/** Vertical text alignment. */
						valign?: string | null;
						/** `true` if the recipient must fill in the field. */
						required?: boolean | null;
						/** Font size on the document page, in PDF points. The same size as `size`, converted to the page scale. */
						font_size?: number | null;
						/** Maximum number of characters the recipient can enter. From `0` to `999`; `0` means no limit. */
						max_chars?: number | null;
						/** Maximum number of lines the recipient can enter. From `0` to `99`; `0` means no limit. */
						max_lines?: number | null;
						/** `true` if the text is underlined. */
						underline?: boolean | null;
						/** How the text is laid out in the field. `none`: regular text. `cells`: one character per cell; `max_lines` is then `1`. */
						arrangement?: string | null;
						/** Zero-based number of the page the field is on. */
						page_number?: number | null;
						/** For `signature` fields: the ways the recipient can add a signature. Possible values: `type`, `draw`, `upload`. */
						allowed_types?: Array<string> | null;
						/** Default value of the field, set in the template. For `text` fields: the default text, returned only if set. For `checkbox` fields: `"0"` if the checkbox is not checked by default. */
						prefilled_text?: string | null;
						/** For `enumeration` (dropdown) fields: whether the recipient can enter their own value instead of choosing a listed option. An empty string or `false` means they can't. */
						custom_defined_option?: string | null;
					} | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					field_request_id?: string | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					template_field_id?: string | null;
					/** Always `null` for a document group template field. Kept for compatibility with `GET /document/{document_id}`. */
					field_request_canceled?: string | null;
				}> | null;
				/** Name of the document. */
				document_name?: string | null;
			}> | null;
		} | null;
	};
	'documentGroupTemplates.move':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroupTemplates.recipients.get': {
		/** Recipients of the document group, CC recipients, and documents not yet assigned to a recipient. */
		data?: {
			/** Email addresses of CC recipients. */
			cc?: Array<string> | null;
			/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
			order_type?: string | null;
			/** Recipients of the document group invite. */
			recipients?: Array<{
				/** Name of the recipient. */
				name?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Position of the recipient in the signing order. */
				order?: number | null;
				/** Documents the recipient receives, with the role and action for each. */
				documents?: Array<{
					/** ID of the document. */
					id?: string | null;
					/** Name of the recipient role in the document. */
					role?: string | null;
					/** Action the recipient must perform in the document: `sign`, `view`, or `approve`. */
					action?: string | null;
				}> | null;
				/** Invite settings of the recipient. */
				attributes?: {
					/** Message of the invite email. */
					message?: string | null;
					/** Subject of the invite email. */
					subject?: string | null;
					/** Reminder settings of the invite. */
					reminder?: {
						/** See the parent object. */
						remind_after?: number | null;
						/** See the parent object. */
						remind_before?: number | null;
						/** See the parent object. */
						remind_repeat?: number | null;
					} | null;
					/** Authentication settings of the recipient. */
					authentication?: {
						/** See the parent object. */
						type?: string | null;
						/** See the parent object. */
						phone?: string | null;
						/** See the parent object. */
						value?: string | null;
						/** See the parent object. */
						method?: string | null;
					} | null;
					/** `true` if the sender is also a recipient. */
					i_am_recipient?: boolean | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** `true` if the recipient can reassign the invite to another email address. */
					allow_forwarding?: boolean | null;
				} | null;
				/** Email group of the recipient. `id` is `null` if the recipient is not a group. */
				email_group?: {
					/** ID of the email group. `null` if the invite was sent to a single recipient. */
					id?: null;
				} | null;
				/** Phone number for an SMS invite. `null` for email invites. */
				phone_invite?: null;
			}> | null;
			/** Default `reminder` applied to all recipients in the invite. */
			general_reminder?: {
				/** Days after invite is sent before a reminder is delivered. */
				remind_after?: number | null;
				/** Days before expiration when a reminder is delivered. */
				remind_before?: number | null;
				/** Days between repeated reminders. */
				remind_repeat?: number | null;
			} | null;
			/** Documents and roles that are not assigned to any recipient. */
			unmapped_documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the unassigned role in the document. */
				role?: string | null;
				/** Action required in the document: `sign`, `view`, or `approve`. */
				action?: string | null;
			}> | null;
			/** Default `expiration_days` applied to all recipients in the invite. */
			general_expiration_days?: number | null;
			/** Documents with `sign` actions that are allowed to stay unassigned to a recipient. */
			allowed_unmapped_sign_documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the role in the document. */
				role?: string | null;
				/** Name of the recipient. */
				recipient?: string | null;
			}> | null;
		} | null;
	};
	'documentGroupTemplates.recipients.update': {
		/** Recipients of the document group, CC recipients, and documents not yet assigned to a recipient. */
		data?: {
			/** Email addresses of CC recipients. */
			cc?: Array<SignNowJsonValue> | null;
			/** Recipients of the document group invite. */
			recipients?: Array<{
				/** Name of the recipient. */
				name?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Position of the recipient in the signing order. */
				order?: number | null;
				/** Documents the recipient receives, with the role and action for each. */
				documents?: Array<{
					/** ID of the document. */
					id?: string | null;
					/** Name of the recipient role in the document. */
					role?: string | null;
					/** Action the recipient must perform in the document: `sign`, `view`, or `approve`. */
					action?: string | null;
				}> | null;
				/** Invite settings of the recipient. */
				attributes?: Record<string, SignNowJsonValue> | null;
				/** Email group of the recipient. `id` is `null` if the recipient is not a group. */
				email_group?: {
					/** ID of the email group. `null` if the invite was sent to a single recipient. */
					id?: string | null;
				} | null;
				/** Phone number for an SMS invite. `null` for email invites. */
				phone_invite?: string | null;
			}> | null;
			/** Default reminder settings applied to all recipients. `null` if not set. */
			general_reminder?: string | null;
			/** Default number of days before the invite expires, applied to all recipients. `null` if not set. */
			general_expiration_days?: string | null;
			/** Documents with `sign` actions that are allowed to stay unassigned to a recipient. */
			allowed_unmapped_sign_documents?: Array<SignNowJsonValue> | null;
		} | null;
	};
	'documentGroupTemplates.roles.create': {
		/** Unique identifier of the user. */
		id?: string | null;
		/** User's role in the document group template: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email address of the user. */
		email?: string | null;
	};
	'documentGroupTemplates.roles.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroupTemplates.roles.deleteMany': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroupTemplates.roles.get': {
		/** Roles in the document group template. */
		data?: Array<{
			/** Unique identifier of the user. */
			id?: string | null;
			/** User's role in the document group template: `owner`, `viewer`, `sender`, or `editor`. */
			role?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** URL of the user's avatar image. */
			avatar_url?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGroupTemplates.roles.update': {
		/** Unique identifier of the user. */
		id?: string | null;
		/** User's new role in the document group template: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email address of the user. */
		email?: string | null;
	};
	'documentGroupTemplates.templates.create': {
		/** Template added to the document group template. */
		data?: {
			/** ID of the template. */
			id?: string | null;
		} | null;
	};
	'documentGroupTemplates.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.brand.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.brand.get': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Level the brand is assigned at, for example `application` or `organization`. With `use_hierarchy=true`, shows which level the returned brand came from. */
			level?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'documentGroups.brand.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.copy': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.create': {
		/** ID of the new document group. */
		id?: string | null;
	};
	'documentGroups.delete': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documentGroups.documentGroupTemplate.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.downloadall.create': FileOutput;
	'documentGroups.embeddedEditor.create': {
		/** Embedded editor link. */
		data?: {
			/** URL that opens the document group in the editor. The URL contains an access token and expires after `link_expiration` minutes. */
			url?: string | null;
		} | null;
	};
	'documentGroups.embeddedInvites.create': {
		/** Data object with the invite ID. */
		data?: {
			/** ID of the created embedded invite. */
			id?: string | null;
		} | null;
	};
	'documentGroups.embeddedInvites.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.embeddedInvitesLink.create': {
		/** Embedded signing link. */
		data?: {
			/** Embedded signing link for the document group. */
			link?: string | null;
		} | null;
	};
	'documentGroups.embeddedSending.create': {
		/** Embedded sending link. */
		data?: {
			/** Embedded sending link for the document group. */
			url?: string | null;
		} | null;
	};
	'documentGroups.embeddedView.create': {
		/** Response data. */
		data?: {
			/** Embedded view link for the document group. The link contains a temporary access token and is valid for the time set in `link_expiration`. */
			link?: string | null;
		} | null;
	};
	'documentGroups.favorites.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.favorites.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.freeFormInvites.cancel':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.freeFormInvites.create': {
		/** The created freeform invite. */
		data?: {
			/** ID of the document group freeform invite. */
			id?: string | null;
		} | null;
	};
	'documentGroups.freeFormInvitesDocuments.get': {
		/** Documents of the freeform invite. */
		data?: Array<{
			/** ID of the document. */
			id?: string | null;
			/** Name of the document. */
			name?: string | null;
			/** Freeform invite for the document. */
			invite?: {
				/** ID of the document invite. */
				id?: string | null;
				/** Status of the invite, for example `pending` or `fulfilled`. */
				status?: string | null;
			} | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGroups.freeFormInvitesUsers.cancel':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.freeFormInvitesUsers.resend': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.getDocumentGroup': {
		/** Unique identifier of the document group. */
		id?: string | null;
		/** Current state of the document group. Possible values: `created` — the document group has been created; `pending` — an invite has been sent and is awaiting signing; `canceled` — the document group invite was canceled; `completed` — all signing steps are completed; `declined` — one of the signers… */
		state?: string | null;
		/** List of documents in the document group. */
		documents?: Array<{
			/** ID of the document. */
			id?: string | null;
			/** Roles assigned in the document. Empty if the document has no roles. */
			roles?: Array<string> | null;
			/** Settings of the document. */
			settings?: Array<Record<string, SignNowJsonValue>> | null;
			/** Thumbnail URLs of the first page of the document. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** Name of the document. */
			document_name?: string | null;
			/** Field invites sent for the document. */
			field_invites?: Array<{
				/** ID of the field invite. */
				id?: string | null;
				/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
				email_group?: {
					/** See the parent object. */
					id?: string | null;
					/** See the parent object. */
					name?: string | null;
				} | null;
				/** Short link to the invite. `null` if not generated. */
				short_link_url?: string | null;
				/** Type of signature required from the signer. `null` if not set. */
				signature_type?: string | null;
				/** Payment request attached to the invite. `null` if there is none. */
				payment_request?: string | null;
			}> | null;
			/** `true` if the document can be removed from the document group. */
			allowed_to_remove?: boolean | null;
			/** ID of the source document if this document was created as a copy. `null` otherwise. */
			origin_document_id?: string | null;
			/** `true` if the document has fields not assigned to any role. */
			has_unassigned_field?: boolean | null;
			/** `true` if the document has a credit card number field. */
			has_credit_card_number?: boolean | null;
		}> | null;
		/** Unique identifier of the folder that contains the document group, or `null` if the group is not in a folder. */
		folder_id?: string | null;
		/** Unique identifier of the active group invite, or `null` if no invite has been created. */
		invite_id?: string | null;
		/** Display name of the document group. */
		group_name?: string | null;
		/** Sharing information for the document group, including the requesting user's role. */
		share_info?: {
			/** Access level of the current user: `owner`, `sender`, or `viewer`. */
			role?: string | null;
			/** `true` if the item is shared with a team. */
			is_team_shared?: boolean | null;
			/** Role of the current user in the workspace. `null` if not applicable. */
			workspace_role?: string | null;
			/** `true` if the current user shared the item with other users. */
			is_personally_shared_to_others?: boolean | null;
		} | null;
		/** Mail provider used for sending invite emails. `null` if the default provider is used. */
		mail_provider?: null;
		/** Information about the FreeForm invite associated with this document group. The `id` is `null` if no FreeForm invite has been created. */
		freeform_invite?: {
			/** ID of the FreeForm invite. `null` if no FreeForm invite was sent. */
			id?: string | null;
		} | null;
		/** Information about a scheduled invite for the document group, or `null` if no invite is scheduled. */
		scheduled_invite?: null;
		/** Specifies how documents are emailed when the document group invite is completed. `null` if no action is configured. */
		email_action_on_complete?: null;
		/** Custom attributes of the document group, such as `from_email` and `from_name`. An empty array if none are set. */
		document_group_attributes?: {
			/** Sender name shown in the emails of the document group. */
			from_name?: string | null;
			/** Sender email address shown in the emails of the document group. */
			from_email?: string | null;
		} | null;
		/** Organization-level settings inherited from the document group owner's organization. */
		originator_organization_settings?: Array<{
			/** Value of the setting, as a string. */
			value?: string | null;
			/** Name of the setting. */
			setting?: string | null;
		}> | null;
	};
	'documentGroups.getDocumentGroupInfoV2': {
		/** Document group details. */
		data?: {
			/** Unique identifier of the document group. */
			id?: string | null;
			/** Display name of the document group. */
			name?: string | null;
			/** Information about the document group owner, including organization details. */
			owner?: {
				/** ID of the owner. */
				id?: string | null;
				/** Email address of the owner. */
				email?: string | null;
				/** Organization the owner belongs to. */
				organization?: {
					/** ID of the organization. `null` if the owner is not in an organization. */
					id?: string | null;
				} | null;
			} | null;
			/** Current state of the document group. Possible values: `created` — the document group has been created; `pending` — an invite has been sent and is awaiting signing; `canceled` — the document group invite was canceled; `completed` — all signing steps are completed; `declined` — one of the signers… */
			state?: string | null;
			/** Unix timestamp when the document group was created. */
			created?: number | null;
			/** Unix timestamp of the last update to the document group. */
			updated?: number | null;
			/** List of email addresses to be CC'd on invite emails. */
			cc_emails?: Array<string> | null;
			/** List of documents in the document group. */
			documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Owner of the document. */
				owner?: {
					/** ID of the owner. */
					id?: string | null;
					/** Email address of the owner. */
					email?: string | null;
				} | null;
				/** Roles assigned in the document. Empty if the document has no roles. */
				roles?: Array<string> | null;
				/** Fields in the document. Returned only with `?include=documents.fields`. An empty array if the document has no fields. Each object has the same format as an item of the `fields` array returned by [`GET /document/{document_id}`](/docs/document/operations/get-document). */
				fields?: Array<{
					/** Unique identifier of the field. */
					id?: string | null;
					/** Name of the role the field is assigned to. */
					role?: string | null;
					/** Field type. */
					type?: string | null;
					/** For `radiobutton` fields only: the buttons in the radio group. */
					radio?: Array<{
						/** Horizontal position of the button, in pixels. */
						x?: number | null;
						/** Vertical position of the button, in pixels. */
						y?: number | null;
						/** Value of the button. */
						value?: string | null;
						/** Width of the button, in pixels. */
						width?: number | null;
						/** Height of the button, in pixels. */
						height?: number | null;
						/** `1` if the button is selected, `0` otherwise. */
						checked?: number | null;
						/** Unix timestamp when the button was created. */
						created?: number | null;
						/** Unique identifier of the radio button. */
						radio_id?: string | null;
						/** Zero-based number of the page the button is on. */
						page_number?: number | null;
						/** Additional button attributes. Empty array if none. */
						json_attributes?: Array<SignNowJsonValue> | null;
					}> | null;
					/** Unique identifier of the role the field is assigned to. Role IDs are unique per document: a role with the same name has a different `role_id` in each document of the group. To match roles across documents, use `role`. */
					role_id?: string | null;
					/** Same value as `field_request_id`. Kept for compatibility with `GET /document/{document_id}`. */
					field_id?: string | null;
					/** Email address of the recipient the field is assigned to through an invite. `null` if no invite has been sent for the field. */
					fulfiller?: string | null;
					/** Unique identifier of the value the recipient entered in the field. `null` until the field is filled in. */
					element_id?: string | null;
					/** Email address of the document owner. */
					originator?: string | null;
					/** Position, size, and settings of the field. The set of keys depends on the field type. */
					json_attributes?: {
						/** Horizontal position of the field on the page, in pixels. */
						x?: number | null;
						/** Vertical position of the field on the page, in pixels. */
						y?: number | null;
						/** `true` if the text is bold. */
						bold?: boolean | null;
						/** Font name, for example `Arial`. */
						font?: string | null;
						/** Name of the field. */
						name?: string | null;
						/** Font size in the SignNow editor scale, where the page is rendered `890` pixels wide. From `8` to `72`. */
						size?: number | null;
						/** Horizontal text alignment. */
						align?: string | null;
						/** Text color as a 6-character hex code without `#`, for example `000000`. */
						color?: string | null;
						/** Label of the field shown to the recipient. Returned only if a label is set. */
						label?: string | null;
						/** For `checkbox` fields: the checkbox label. */
						value?: string | null;
						/** Width of the field, in pixels. */
						width?: number | null;
						/** Height of the field, in pixels. */
						height?: number | null;
						/** `true` if the text is italic. */
						italic?: boolean | null;
						/** Vertical text alignment. */
						valign?: string | null;
						/** `true` if the recipient must fill in the field. */
						required?: boolean | null;
						/** Font size on the document page, in PDF points. The same size as `size`, converted to the page scale. */
						font_size?: number | null;
						/** Maximum number of characters the recipient can enter. From `0` to `999`; `0` means no limit. */
						max_chars?: number | null;
						/** Maximum number of lines the recipient can enter. From `0` to `99`; `0` means no limit. */
						max_lines?: number | null;
						/** `true` if the text is underlined. */
						underline?: boolean | null;
						/** How the text is laid out in the field. `none`: regular text. `cells`: one character per cell; `max_lines` is then `1`. */
						arrangement?: string | null;
						/** Zero-based number of the page the field is on. */
						page_number?: number | null;
						/** For `signature` fields: the ways the recipient can add a signature. Possible values: `type`, `draw`, `upload`. */
						allowed_types?: Array<string> | null;
						/** For `checkbox` fields: `"0"` if the checkbox is not checked by default. For `text` fields: the prefilled value, if set. */
						prefilled_text?: string | null;
						/** For `enumeration` (dropdown) fields: whether the recipient can enter their own value instead of choosing a listed option. An empty string or `false` means they can't. */
						custom_defined_option?: string | null;
					} | null;
					/** Unique identifier of the field request created when the invite was sent. If the field has several field requests, the fulfilled one is returned, otherwise the one for the requesting user or the first one. `null` if no invite has been sent for the field. */
					field_request_id?: string | null;
					/** Unique identifier of the template field this field was created from. `null` if the field was not created from a template. */
					template_field_id?: string | null;
					/** Always `null`. Kept for compatibility with `GET /document/{document_id}`. */
					field_request_canceled?: string | null;
				}> | null;
				/** Unix timestamp of the last update of the document. */
				updated?: number | null;
				/** Settings of the document. */
				settings?: Array<Record<string, SignNowJsonValue>> | null;
				/** ID of the folder that contains the document. */
				folder_id?: string | null;
				/** Thumbnail URLs of the first page of the document. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** `true` if the document has fillable fields. */
				has_fields?: boolean | null;
				/** Number of pages in the document. */
				page_count?: number | null;
				/** Signatures added to the document. Returned only with `?include=documents.signatures`. */
				signatures?: Array<{
					/** Unique identifier of the signature. */
					id?: string | null;
					/** Unix timestamp when the signature was added, as a string. */
					created?: string | null;
					/** Unique identifier of the user who added the signature. */
					user_id?: string | null;
				}> | null;
				/** Name of the document. */
				document_name?: string | null;
				/** Field invites sent for the document. */
				field_invites?: Array<{
					/** ID of the field invite. */
					id?: string | null;
					/** Name of the recipient role. */
					role?: string | null;
					/** Action the recipient must perform: `sign`, `view`, or `approve`. */
					action?: string | null;
					/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
					status?: string | null;
					/** Unix timestamp of when the invite was created. */
					created?: number | null;
					/** Message of the invite email. */
					message?: string | null;
					/** Unix timestamp of the last update of the invite. */
					updated?: number | null;
					/** Language of the signing session and notification emails: `en`, `es`, or `fr`. `null` if not set. */
					language?: string | null;
					/** Compliance settings of the invite. */
					compliance?: {
						/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
						cfr?: string | null;
					} | null;
					/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
					email_group?: {
						/** ID of the email group. `null` if the invite was sent to a single recipient. */
						id?: string | null;
						/** Name of the email group. `null` if the invite was sent to a single recipient. */
						name?: string | null;
					} | null;
					/** Email address of the recipient. */
					signer_email?: string | null;
					/** Position of the recipient in the signing order. */
					signing_order?: number | null;
					/** List of email delivery events recorded for this invite. Each object represents one event. The array is empty (`[]`) if no email events have been recorded yet. */
					email_statuses?: Array<{
						/** Email delivery event status. Possible values: `sent` — email was successfully sent to the recipient; `mail_open` — email was opened by the recipient; `bounce` — email bounced, delivery failed (e.g. invalid address); `mail_click` — a link in the email was clicked by the recipient; `reminder_sent`… */
						status?: string | null;
						/** Unix timestamp when the event was recorded. */
						created_at?: number | null;
						/** Unix timestamp of the last status update. */
						last_reaction_at?: number | null;
					}> | null;
					/** Short link to the invite. `null` if not generated. */
					short_link_url?: string | null;
					/** Type of signature required from the signer. `null` if not set. */
					signature_type?: string | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** Unix timestamp of when the invite expires. */
					expiration_time?: number | null;
					/** Payment request attached to the invite. `null` if there is none. */
					payment_request?: string | null;
					/** `true` if the recipient declined the invite. */
					is_full_declined?: boolean | null;
					/** Unix timestamp of the next reminder. `null` if no reminder is scheduled. */
					next_reminder_at?: number | null;
					/** SMS delivery events of the invite. Empty for email invites. */
					sms_sent_statuses?: Array<Record<string, SignNowJsonValue>> | null;
					/** `"1"` if the invite is password-protected, otherwise `"0"`. */
					password_protected?: string | null;
					/** Phone number the SMS invite was sent to. `null` for email invites. */
					signer_phone_invite?: string | null;
				}> | null;
				/** `true` if the document can be removed from the document group. */
				allow_to_remove?: boolean | null;
				/** FreeForm invites sent for the document. Returned only with `?include=documents.freeform_invites`. Canceled invites are not returned. */
				freeform_invites?: Array<{
					/** Unique identifier of the FreeForm invite (signature request). */
					id?: string | null;
					/** Email address of the recipient. */
					email?: string | null;
					/** Status of the invite, for example `pending` or `fulfilled`. */
					status?: string | null;
					/** Language of the invite email, for example `en`. `null` if not set. */
					language?: string | null;
					/** List of email delivery events recorded for this FreeForm invite. Each object represents one event. The array is empty (`[]`) if no email events have been recorded yet. */
					email_statuses?: Array<{
						/** Email delivery event status for this FreeForm invite. Possible values: `sent` — email was successfully sent to the recipient; `mail_open` — email was opened by the recipient; `bounce` — email bounced, delivery failed (e.g. invalid address); `mail_click` — a link in the email was clicked by the… */
						status?: string | null;
						/** Unix timestamp when the event was recorded. */
						created_at?: number | null;
						/** Unix timestamp of the last status update. */
						last_reaction_at?: number | null;
					}> | null;
				}> | null;
				/** ID of the team the document is shared with. `null` if not shared. */
				shared_with_team?: string | null;
				/** ID of the source document if this document was created as a copy. `null` otherwise. */
				origin_document_id?: string | null;
				/** `true` if the document has fields not assigned to any role. */
				has_unassigned_field?: boolean | null;
				/** `true` if the document has a credit card number field. */
				has_credit_card_number?: boolean | null;
			}> | null;
			/** Unique identifier of the folder that contains the document group, or `null` if the group is not in a folder. */
			folder_id?: string | null;
			/** Unique identifier of the active group invite, or `null` if no invite has been created. */
			invite_id?: string | null;
			/** Unix timestamp (Unix time, seconds) of the soonest expiration among pending field invites, including embedded invites, while the document group is in the `pending` or `correction` state. Unlike `general_expiration_time`, it is returned without `?include=reminder`. `null` for FreeForm invites,… */
			expires_at?: number | null;
			/** Document group template the document group was created from. Returned only with `?include=origin_dgt`. `null` if the group was not created from a template. */
			origin_dgt?: {
				/** Unique identifier of the document group template. */
				id?: string | null;
				/** Unique identifier of the template owner. */
				owner_id?: string | null;
				/** Name of the document group template. */
				template_group_name?: string | null;
			} | null;
			/** Sharing information for the document group, including team-level and personal sharing flags and the requesting user's role. */
			share_info?: {
				/** Access level of the current user: `owner`, `sender`, or `viewer`. */
				role?: string | null;
				/** `true` if the item is shared with a team. */
				is_team_shared?: boolean | null;
				/** Role of the current user in the workspace. `null` if not applicable. */
				workspace_role?: string | null;
				/** `true` if the current user shared the item with other users. */
				is_personally_shared_to_others?: boolean | null;
			} | null;
			/** Email address of the document group owner. */
			owner_email?: string | null;
			/** Display name of the user who sent the most recent invite for this document group. */
			sender_name?: string | null;
			/** Unix timestamp (Unix time, seconds) when the document group reached the `completed` state. `null` in any other state. */
			completed_at?: number | null;
			/** Email address of the user who sent the most recent invite for this document group. */
			sender_email?: string | null;
			/** Active labels assigned to the document group, for example when an invite email can't be delivered or a recipient declines to sign. Returned only with `?include=entity_labels`. An empty array if the group has no labels. */
			entity_labels?: Array<{
				/** Unix timestamp (seconds) when the label was last updated. */
				updated?: number | null;
				/** `true` if SignNow assigned the label automatically. */
				is_system?: boolean | null;
				/** Name of the label, for example `undelivered` or `declined`. */
				label_name?: string | null;
			}> | null;
			/** Mail provider used for sending invite emails. `null` if the default provider is used. */
			mail_provider?: string | null;
			/** Unix timestamp of the last activity on the document group in the owner's folder. If not available, the same value as `updated`. Returned only with `?include=recently_used`. */
			recently_used?: number | null;
			/** Unique identifier of the most recent invite sent for this document group. */
			last_invite_id?: string | null;
			/** `true` if the documents in the group are signed as a single merged document; `false` if signed individually. */
			sign_as_merged?: boolean | null;
			/** Information about the FreeForm invite associated with this document group. The `id`, `last_id`, and `message` are `null` if no FreeForm invite has been created. */
			freeform_invite?: {
				/** ID of the FreeForm invite. `null` if no FreeForm invite was sent. */
				id?: string | null;
				/** ID of the last FreeForm invite. `null` if no FreeForm invite was sent. */
				last_id?: string | null;
				/** Message of the FreeForm invite email. `null` if not set. */
				message?: string | null;
			} | null;
			/** Unique identifier of the current pending step in the signing flow, or `null` if no step is pending. */
			pending_step_id?: string | null;
			/** Default `reminder` applied to all recipients in the invite. Returned only with `?include=reminder`. */
			general_reminder?: {
				/** Days after invite is sent before a reminder is delivered. */
				remind_after?: number | null;
				/** Days before expiration when a reminder is delivered. */
				remind_before?: number | null;
				/** Days between repeated reminders. */
				remind_repeat?: number | null;
			} | null;
			/** Information about a scheduled invite for the document group, or `null` if no invite is scheduled. */
			scheduled_invite?: string | null;
			/** Default `expiration_days` applied to all recipients in the invite. Returned only with `?include=reminder`. */
			general_expiration_days?: number | null;
			/** Default expiration timestamp (Unix time, seconds) applied to all recipients in the invite. Returned only with `?include=reminder`. */
			general_expiration_time?: number | null;
			/** Specifies how documents are emailed when the document group invite is completed. `null` if no action is configured. */
			email_action_on_complete?: string | null;
			/** Custom attributes for the document group, such as the sender email and sender name used for invites. */
			document_group_attributes?: {
				/** Sender name shown in the subject of the invite, reassign, reminder, and completed emails of the document group. */
				from_name?: string | null;
				/** Sender email address shown in the invite, reassign, reminder, and completed emails of the document group. */
				from_email?: string | null;
			} | null;
			/** Organization-level settings inherited from the document group owner's organization. */
			originator_organization_settings?: Array<{
				/** Value of the setting, as a string. */
				value?: string | null;
				/** Name of the setting. */
				setting?: string | null;
			}> | null;
		} | null;
	};
	'documentGroups.groupinvite.create': {
		/** ID of the created document group invite. */
		id?: string | null;
		/** Link for signers with pending invites. */
		pending_invite_link?: string | null;
	};
	'documentGroups.groupinvite.get': {
		/** The document group invite. */
		invite?: {
			/** ID of the document group invite. */
			id?: string | null;
			/** Ordered list of invite steps in the document group invite. */
			steps?: Array<{
				/** ID of the invite step. */
				id?: string | null;
				/** Position of the step in the signing order, starting at `1`. */
				order?: number | null;
				/** Status of the step. One of `created`, `pending`, `fulfilled`, `correction`, or `canceled`. */
				status?: string | null;
				/** Recipients and the actions assigned to them within this step. */
				actions?: Array<{
					/** Email address of the recipient. `null` when the recipient is invited by SMS (see `signer_phone_invite`). */
					email?: string | null;
					/** Action assigned to the recipient. One of `sign`, `approve`, or `view`. */
					action?: string | null;
					/** Status of the action. One of `created`, `pending`, `fulfilled`, `correction`, or `canceled`. */
					status?: string | null;
					/** Name of the recipient's role in the document. */
					role_name?: string | null;
					/** ID of the document within the document group this action applies to. */
					document_id?: string | null;
					/** Phone number of the recipient invited by SMS, in E.164 format (`+` followed by up to 13 digits). `null` when the recipient is invited by email. Use this value as `phone_invite_to_update` when calling [Update doc group invite](/docs/doc-group-field-invite/operations/update-document-group-invite). */
					signer_phone_invite?: string | null;
				}> | null;
			}> | null;
			/** Status of the document group invite. One of `created`, `pending`, `fulfilled`, `correction`, or `canceled`. */
			status?: string | null;
		} | null;
	};
	'documentGroups.groupinviteCancelinvite.create': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documentGroups.groupinviteInvitestepEmails.get': {
		/** Email settings of each recipient in the invite step. */
		emails?: Array<{
			/** Email address of the recipient. */
			email?: string | null;
			/** Message of the invite email. */
			message?: string | null;
			/** Subject of the invite email. */
			subject?: string | null;
			/** `"1"` if invite emails are not sent to the recipient. `null` if not set. */
			disabled?: string | null;
			/** Reminder settings of the invite. */
			reminder?: {
				/** Number of days after the invite is sent before the first reminder. */
				remind_after?: number | null;
				/** Number of days before expiration to send a reminder. */
				remind_before?: number | null;
				/** Number of days between repeated reminders. */
				remind_repeat?: number | null;
			} | null;
			/** `true` if the recipient can reassign the invite. */
			allow_reassign?: boolean | null;
			/** Number of days before the invite expires. */
			expiration_days?: number | null;
			/** `true` if the recipient can decline the invite. */
			decline_by_signature?: boolean | null;
		}> | null;
	};
	'documentGroups.groupinviteInvitestepUpdate.create': {
		/** Result of the operation. */
		status?: string | null;
	};
	'documentGroups.groupinvitePendinginvites.get': {
		/** Pending invite actions. */
		invites?: Array<{
			/** Link that opens the document in the signing session. */
			link?: string | null;
			/** Action the recipient is invited to perform: `sign`, `approve`, or `view`. */
			action?: string | null;
			/** Status of the invite action: `pending` or `fulfilled`. */
			status?: string | null;
			/** ID of the invite step the action belongs to. */
			step_id?: string | null;
			/** Thumbnail URLs of the first page of the document. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** ID of the document in the group. */
			document_id?: string | null;
			/** Access token for the signing session of this document. */
			access_token?: string | null;
			/** URL-encoded address the recipient is redirected to after the signing session. */
			redirect_uri?: string | null;
			/** Name of the document. */
			document_name?: string | null;
			/** Email address of the user who sent the invite. */
			inviter_email?: string | null;
			/** Payment request attached to the invite action. `null` if there is none. */
			payment_request?: Record<string, SignNowJsonValue> | null;
		}> | null;
		/** Whether the documents are signed as a single merged document. */
		sign_as_merged?: boolean | null;
		/** Name of the document group. */
		document_group_name?: string | null;
		/** ID of the organization of the document group owner. */
		owner_organization_id?: string | null;
	};
	'documentGroups.groupinviteResendinvites.create': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documentGroups.historyfull.get': {
		/** History events of the document group. */
		data?: Array<{
			/** Email address of the user who performed the action. */
			email?: string | null;
			/** Name of the event, for example `document_group_created`. */
			event?: string | null;
			/** Unix timestamp of the event. */
			created?: number | null;
			/** ID of the user who performed the action. */
			user_id?: string | null;
			/** ID of the history event. */
			unique_id?: string | null;
			/** IP address the action was performed from. Same as `ip_address`. */
			id_address?: string | null;
			/** IP address the action was performed from. */
			ip_address?: string | null;
			/** ID of the session the action was performed in. `null` if not available. */
			session_id?: number | null;
			/** Name of the application the action was performed in. */
			client_app_name?: string | null;
			/** Additional details of the event. The content depends on the event. `null` if there are none. */
			json_attributes?: {
				/** Signers of the invite step. */
				signers?: Array<string> | null;
				/** Viewers of the invite step. */
				viewers?: Array<string> | null;
				/** Approvers of the invite step. */
				approvers?: Array<SignNowJsonValue> | null;
				/** Phone number used for two-factor authentication. Returned for phone authentication events. */
				phone_number_2fa?: string | null;
				/** Authentication type used by the signer. Returned for authentication events. */
				authentication_type?: string | null;
				/** IDs of the documents the event relates to. */
				document_unique_ids?: Array<string> | null;
				/** ID of the document group invite. */
				group_invite_unique_id?: string | null;
			} | null;
			/** Unix timestamp of the action on the client side. `0` if not available. */
			client_timestamp?: number | null;
			/** ID of the document group. */
			document_group_id?: string | null;
			/** Phone number of the signer for SMS invites. `null` for email invites. */
			signer_phone_invite?: string | null;
		}> | null;
		/** Pagination details and a summary of the document group. */
		meta?: {
			/** Summary of the document group. */
			summary?: {
				/** Email address of the sender. */
				sender?: string | null;
				/** Unix timestamp of when the document group was created. */
				created?: number | null;
				/** Signers of the document group invite. */
				signers?: Array<{
					/** Email address of the signer. */
					email?: string | null;
					/** Last name of the signer. */
					last_name?: string | null;
					/** First name of the signer. */
					first_name?: string | null;
				}> | null;
				/** Email addresses of CC recipients. */
				cc_emails?: Array<string> | null;
				/** Unix timestamp of when the document group invite was sent. */
				group_sent?: number | null;
				/** Recipients of the document group invite. */
				recipients?: Array<string> | null;
				/** Status of the document group invite, for example `pending`. */
				group_status?: string | null;
				/** Unix timestamp of the last update of the document group. */
				last_updated?: number | null;
				/** Total number of pages in the document group. */
				amount_of_pages?: number | null;
			} | null;
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGroups.inviteCorrection.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.invitesFullDecline.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.metadata.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.metadata.get': {
		/** Metadata of the document group. */
		data?: {
			/** Metadata as key-value pairs. */
			content?: { [key: string]: string } | null;
			/** Unix timestamp of when the metadata was added. */
			created?: number | null;
			/** Unix timestamp of the last update. */
			updated?: number | null;
			/** ID of the application that added the metadata. */
			application_id?: string | null;
		} | null;
	};
	'documentGroups.metadata.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.move':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.prefillTexts.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.recipients.get': {
		/** Recipients of the document group, CC recipients, and documents not yet assigned to a recipient. */
		data?: {
			/** Email addresses of CC recipients. */
			cc?: Array<string> | null;
			/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
			order_type?: string | null;
			/** Recipients of the document group invite. */
			recipients?: Array<{
				/** Name of the recipient. */
				name?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Position of the recipient in the signing order. */
				order?: number | null;
				/** Documents the recipient receives, with the role and action for each. */
				documents?: Array<{
					/** ID of the document. */
					id?: string | null;
					/** Name of the recipient role in the document. */
					role?: string | null;
					/** Action the recipient must perform in the document: `sign`, `view`, or `approve`. */
					action?: string | null;
				}> | null;
				/** Invite settings of the recipient. */
				attributes?: {
					/** Email address of the recipient. `null` if not set. */
					email?: string | null;
					/** Message of the invite email. */
					message?: string | null;
					/** Subject of the invite email. */
					subject?: string | null;
					/** Reminder settings of the invite. */
					reminder?: {
						/** Number of days after the invite is sent before the first reminder. */
						remind_after?: number | null;
						/** Number of days before expiration to send a reminder. */
						remind_before?: number | null;
						/** Number of days between repeated reminders. */
						remind_repeat?: number | null;
					} | null;
					/** ID of the document. `null` if not set. */
					document_id?: string | null;
					/** URL the recipient is redirected to after completing the signing session. */
					redirect_uri?: string | null;
					/** `"1"` if the recipient can reassign the invite, otherwise `"0"`. */
					allow_reassign?: string | null;
					/** Authentication settings of the recipient. */
					authentication?: {
						/** Authentication type of the recipient, for example `password` or `phone`. */
						type?: string | null;
						/** Password the recipient must enter to open the documents. */
						value?: string | null;
					} | null;
					/** `true` if the sender is also a recipient. */
					i_am_recipient?: boolean | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** Where the redirect URL opens: `self` for the same tab or `blank` for a new tab. */
					redirect_target?: string | null;
					/** `true` if the recipient can reassign the invite to another email address. */
					allow_forwarding?: boolean | null;
					/** URL the recipient is redirected to after selecting **Save Progress and Finish Later**. */
					close_redirect_uri?: string | null;
					/** `true` if the **Decline** button is shown on signature fields. */
					show_decline_button?: boolean | null;
					/** `1` if the recipient can decline the invite, otherwise `0`. */
					decline_by_signature?: number | null;
					/** URL the recipient is redirected to after declining the documents. */
					decline_redirect_uri?: string | null;
				} | null;
				/** Email group of the recipient. `id` is `null` if the recipient is not a group. */
				email_group?: {
					/** ID of the email group. `null` if the invite was sent to a single recipient. */
					id?: null;
				} | null;
				/** Phone number for an SMS invite. `null` for email invites. */
				phone_invite?: null;
			}> | null;
			/** Default `reminder` applied to all recipients in the invite. */
			general_reminder?: {
				/** Days after invite is sent before a reminder is delivered. */
				remind_after?: number | null;
				/** Days before expiration when a reminder is delivered. */
				remind_before?: number | null;
				/** Days between repeated reminders. */
				remind_repeat?: number | null;
			} | null;
			/** Documents and roles that are not assigned to any recipient. */
			unmapped_documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the unassigned role in the document. */
				role?: string | null;
				/** Action required in the document: `sign`, `view`, or `approve`. */
				action?: string | null;
			}> | null;
			/** Default `expiration_days` applied to all recipients in the invite. */
			general_expiration_days?: number | null;
			/** Documents with `sign` actions that are allowed to stay unassigned to a recipient. */
			allowed_unmapped_sign_documents?: Array<
				Record<string, SignNowJsonValue>
			> | null;
		} | null;
	};
	'documentGroups.recipients.update': {
		/** Recipients of the document group, CC recipients, and documents not yet assigned to a recipient. */
		data?: {
			/** Email addresses of CC recipients. */
			cc?: Array<string> | null;
			/** Recipient routing rule applied to all recipients in the invite. `at_the_same_time` - all at once; `recipient_order` - sequential by `order` parameter; `advanced_order` - advanced rules. */
			order_type?: string | null;
			/** Recipients of the document group invite. */
			recipients?: Array<{
				/** Name of the recipient. */
				name?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Position of the recipient in the signing order. */
				order?: number | null;
				/** Documents the recipient receives, with the role and action for each. */
				documents?: Array<{
					/** ID of the document. */
					id?: string | null;
					/** Name of the recipient role in the document. */
					role?: string | null;
					/** Action the recipient must perform in the document: `sign`, `view`, or `approve`. */
					action?: string | null;
				}> | null;
				/** Invite settings of the recipient. */
				attributes?: {
					/** Message of the invite email. */
					message?: string | null;
					/** Subject of the invite email. */
					subject?: string | null;
					/** Reminder settings of the invite. */
					reminder?: {
						/** Number of days after the invite is sent before the first reminder. */
						remind_after?: number | null;
						/** Number of days before expiration to send a reminder. */
						remind_before?: number | null;
						/** Number of days between repeated reminders. */
						remind_repeat?: number | null;
					} | null;
					/** URL the recipient is redirected to after completing the signing session. */
					redirect_uri?: string | null;
					/** Authentication settings of the recipient. */
					authentication?: {
						/** Authentication type of the recipient, for example `password` or `phone`. */
						type?: string | null;
						/** Phone number used to authenticate the recipient. `null` if not set. */
						phone?: string | null;
						/** Password the recipient must enter to open the documents. */
						value?: string | null;
						/** Delivery method of the password for `phone` authentication: `sms` or `phone_call`. `null` if not set. */
						method?: string | null;
					} | null;
					/** `true` if the sender is also a recipient. */
					i_am_recipient?: boolean | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** `true` if the recipient can reassign the invite to another email address. */
					allow_forwarding?: boolean | null;
					/** URL the recipient is redirected to after selecting **Save Progress and Finish Later**. */
					close_redirect_uri?: string | null;
					/** `true` if the **Decline** button is shown on signature fields. */
					show_decline_button?: boolean | null;
					/** URL the recipient is redirected to after declining the documents. */
					decline_redirect_uri?: string | null;
				} | null;
				/** Email group of the recipient. `id` is `null` if the recipient is not a group. */
				email_group?: {
					/** ID of the email group. `null` if the invite was sent to a single recipient. */
					id?: string | null;
				} | null;
				/** Phone number for an SMS invite. `null` for email invites. */
				phone_invite?: string | null;
			}> | null;
			/** Default `reminder` applied to all recipients in the invite. */
			general_reminder?: {
				/** Days after invite is sent before a reminder is delivered. */
				remind_after?: number | null;
				/** Days before expiration when a reminder is delivered. */
				remind_before?: number | null;
				/** Days between repeated reminders. */
				remind_repeat?: number | null;
			} | null;
			/** Default `expiration_days` applied to all recipients in the invite. */
			general_expiration_days?: number | null;
			/** Documents with `sign` actions that are allowed to stay unassigned to a recipient. */
			allowed_unmapped_sign_documents?: Array<
				Record<string, SignNowJsonValue>
			> | null;
		} | null;
	};
	'documentGroups.roles.create': {
		/** Unique identifier of the user. */
		id?: string | null;
		/** User's role in the document group: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email address of the user. */
		email?: string | null;
	};
	'documentGroups.roles.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.roles.deleteMany': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.roles.get': {
		/** Roles in the document group. */
		data?: Array<{
			/** Unique identifier of the user. */
			id?: string | null;
			/** User's role in the document group: `owner`, `viewer`, `sender`, or `editor`. */
			role?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** URL of the user's avatar image. */
			avatar_url?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details for the response. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documentGroups.roles.update': {
		/** Unique identifier of the user. */
		id?: string | null;
		/** User's new role in the document group: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email address of the user. */
		email?: string | null;
	};
	'documentGroups.scheduledInvite.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.scheduledInvite.delete': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'documentGroups.scheduledInvite.send': {
		/** Field invite only. ID of the document group invite. */
		id?: string | null;
		/** Freeform invite only. The created freeform invite. */
		data?: {
			/** ID of the document group freeform invite. */
			id?: string | null;
		} | null;
		/** Field invite only. Link to sign the documents if the sender is also the first signer; otherwise `null`. */
		pending_invite_link?: string | null;
	};
	'documentGroups.scheduledInvite.update': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'documentGroups.send':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.sendEmail.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documentGroups.signingLinks.create': {
		/** Signing link. */
		data?: {
			/** ID of the signing link. */
			id?: string | null;
			/** Full signing link. */
			url?: string | null;
			/** Short code of the signing link. */
			hash?: string | null;
			/** Unix timestamp of when the link was created. */
			created?: number | null;
			/** Short signing link. */
			short_url?: string | null;
			/** Additional settings of the link. */
			json_attributes?: {
				/** ID of the brand applied to the signing session. `null` if none. */
				brand_id?: string | null;
				/** Recipient settings of the link. `null` if none. */
				recipients?: Record<string, SignNowJsonValue> | null;
			} | null;
		} | null;
	};
	'documentGroups.updateEditDocumentGroup': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documentGroups.updateRenameDocumentGroup': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.attachment.download': FileOutput;
	'documents.brand.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documents.brand.get': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Level the brand is assigned at, for example `application` or `organization`. With `use_hierarchy=true`, shows which level the returned brand came from. */
			level?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'documents.brand.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.customHistoryEvent.create': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.delete': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.download': FileOutput;
	'documents.downloadLink.create': {
		/** One-time link to download the document as a PDF. */
		link?: string | null;
	};
	'documents.embeddedEditor.create': {
		/** Embedded editor link. */
		data?: {
			/** Embedded editor link for the document. */
			url?: string | null;
		} | null;
	};
	'documents.embeddedInvites.create': {
		/** Data object with the embedded invite info. */
		data?: Array<{
			/** ID of the created embedded invite. */
			id?: string | null;
			/** Embedded signing link. Returned only for some invite settings. */
			link?: string | null;
			/** Email address of the signer. */
			email?: string | null;
			/** Position of the signer in the signing order. */
			order?: number | null;
			/** Status of the embedded invite. `pending` for a new invite. */
			status?: string | null;
			/** ID of the signer role. */
			role_id?: string | null;
			/** Unix timestamp of when the embedded signing link expires. Returned together with `link`. */
			expires_at?: number | null;
			/** URL the signer is redirected to after signing. Returned only for some invite settings. */
			redirect_uri?: string | null;
			/** Where the redirect URL opens: `self` or `blank`. Returned only for some invite settings. */
			redirect_target?: string | null;
			/** URL the signer is redirected to after declining the document. Returned only for some invite settings. */
			decline_redirect_uri?: string | null;
		}> | null;
	};
	'documents.embeddedInvites.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.embeddedInvitesLink.create': {
		/** Embedded signing link. */
		data?: {
			/** Embedded signing link for the document. */
			link?: string | null;
		} | null;
	};
	'documents.embeddedSending.create': {
		/** Embedded sending link. */
		data?: {
			/** Embedded sending link for the document. */
			url?: string | null;
		} | null;
	};
	'documents.embeddedView.create': {
		/** Response data. */
		data?: {
			/** Embedded view link for the document. The link contains a temporary access token and is valid for the time set in `link_expiration`. */
			link?: string | null;
		} | null;
	};
	'documents.favorites.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.favorites.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documents.fieldInvitesFullDecline.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documents.fieldInvitesFullDecline.get': {
		/** Decline details. */
		data?: {
			/** Email address of the recipient who declined the invite. */
			email?: string | null;
			/** Reason for declining, as entered by the recipient. */
			reason?: string | null;
			/** Unix timestamp of when the invite was declined. */
			created?: number | null;
		} | null;
	};
	'documents.fieldextract.create': {
		/** ID of the uploaded document. */
		id?: string | null;
	};
	'documents.fieldinvitecancel.update': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.fields.get': {
		/** List of fields. */
		data?: Array<{
			/** ID of the field. */
			id?: string | null;
			/** Name of the field. */
			name?: string | null;
			/** Type of the field, for example `text` or `enumeration`. */
			type?: string | null;
			/** Value of the field. `null` if the field was not filled in. */
			value?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documents.freeFormInvites.get': {
		/** FreeForm invites sent for the document. */
		data?: Array<{
			/** ID of the FreeForm invite. */
			id?: string | null;
			/** Email address of the recipient. */
			email?: string | null;
			/** Status of the invite, for example `pending` or `fulfilled`. */
			status?: string | null;
			/** Unix timestamp of when the invite was created. */
			created?: number | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documents.get': {
		/** Unique identifier of the document. */
		id?: string | null;
		/** List of tags assigned to the document. */
		tags?: Array<{
			/** Name of the tag. */
			name?: string | null;
			/** Type of the tag, for example `system`. */
			type?: string | null;
		}> | null;
		/** List of line elements drawn on the document. */
		lines?: Array<Record<string, SignNowJsonValue>> | null;
		/** Email address of the document owner. */
		owner?: string | null;
		/** List of document page images with size metadata. */
		pages?: Array<{
			/** URL of the page image. */
			src?: string | null;
			/** Size of the page. */
			size?: {
				/** Width of the page, in pixels. */
				width?: number | null;
				/** Height of the page, in pixels. */
				height?: number | null;
			} | null;
		}> | null;
		/** List of signer roles defined for the document. */
		roles?: Array<{
			/** Name of the role, for example `Signer 1`. */
			name?: string | null;
			/** ID of the role. */
			unique_id?: string | null;
			/** Position of the role in the signing order. */
			signing_order?: string | null;
		}> | null;
		/** List of applied seal elements on the document. */
		seals?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of text elements added to the document. */
		texts?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of checkmark elements added to the document. */
		checks?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of fillable fields defined on the document. */
		fields?: Array<{
			/** ID of the field. */
			id?: string | null;
			/** Name of the role the field is assigned to. */
			role?: string | null;
			/** Field type, for example `text`, `signature`, or `checkbox`. */
			type?: string | null;
			/** ID of the role the field is assigned to. */
			role_id?: string | null;
			/** ID of the field. */
			field_id?: string | null;
			/** Email address of the recipient who filled in the field. `null` if not filled in. */
			fulfiller?: string | null;
			/** ID of the element that holds the field value. `null` if the field is empty. */
			element_id?: string | null;
			/** Email address of the document owner. */
			originator?: string | null;
			/** Position, size, and settings of the field. The set of keys depends on the field type. */
			json_attributes?: {
				/** Horizontal position of the field on the page, in pixels. */
				x?: number | null;
				/** Vertical position of the field on the page, in pixels. */
				y?: number | null;
				/** `true` if the text is bold. */
				bold?: boolean | null;
				/** Font name, for example `Arial`. */
				font?: string | null;
				/** Name of the field. */
				name?: string | null;
				/** Font size in the SignNow editor scale. */
				size?: number | null;
				/** Horizontal text alignment: `left`, `center`, or `right`. */
				align?: string | null;
				/** Text color as a 6-character hex code without `#`, for example `000000`. */
				color?: string | null;
				/** Label of the field shown to the recipient. Returned only if a label is set. */
				label?: string | null;
				/** Width of the field, in pixels. */
				width?: number | null;
				/** Height of the field, in pixels. */
				height?: number | null;
				/** `true` if the text is italic. */
				italic?: boolean | null;
				/** Vertical text alignment: `top`, `middle`, or `bottom`. */
				valign?: string | null;
				/** `true` if the recipient must fill in the field. */
				required?: boolean | null;
				/** Font size on the document page, in PDF points. */
				font_size?: number | null;
				/** Maximum number of characters the recipient can enter. `0` means no limit. */
				max_chars?: number | null;
				/** Maximum number of lines the recipient can enter. `0` means no limit. */
				max_lines?: number | null;
				/** `true` if the text is underlined. */
				underline?: boolean | null;
				/** How the text is laid out in the field, for example `none`. */
				arrangement?: string | null;
				/** Zero-based number of the page the field is on. */
				page_number?: number | null;
				/** How the field resizes to fit its content, for example `fixed`. */
				stretch_mode?: string | null;
				/** ID of the validator applied to the field. */
				validator_id?: string | null;
				/** For signature fields: the ways the recipient can add a signature, for example `type` or `draw`. */
				allowed_types?: Array<string> | null;
				/** Prefilled value of the field. `null` if not set. */
				prefilled_text?: string | null;
				/** For date fields: `true` if the field is filled with the signing date and cannot be changed. */
				lock_to_sign_date?: boolean | null;
				/** `true` if the recipient cannot change the prefilled value. */
				lock_to_sign_prefill?: boolean | null;
			} | null;
			/** ID of the field request. Use it to resend the invite with `PUT /fieldinvite/{field_request_id}/resend`. */
			field_request_id?: string | null;
			/** ID of the corresponding field in the source template. `null` if the document was not created from a template. */
			template_field_id?: string | null;
			/** `"1"` if the field request was canceled. `null` otherwise. */
			field_request_canceled?: string | null;
		}> | null;
		/** Unix timestamp when the document was created. */
		created?: string | null;
		/** List of text inserts added to the document. */
		inserts?: Array<Record<string, SignNowJsonValue>> | null;
		/** Unix timestamp of the last document update. */
		updated?: string | null;
		/** Unique identifier of the document owner. */
		user_id?: string | null;
		/** List of payment requests attached to the document. */
		payments?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of document requests. */
		requests?: Array<Record<string, SignNowJsonValue>> | null;
		/** Document-level settings and feature flags. */
		settings?: { [key: string]: boolean } | null;
		/** Indicates whether the document is a template. `true` if it is a template, `false` otherwise. */
		template?: boolean | null;
		/** Identifier of the parent document. */
		parent_id?: string | null;
		/** Links to the document thumbnail images in `small`, `medium`, and `large` sizes. */
		thumbnail?: {
			/** URL of the large thumbnail. */
			large?: string | null;
			/** URL of the small thumbnail. */
			small?: string | null;
			/** URL of the medium thumbnail. */
			medium?: string | null;
		} | null;
		/** List of hyperlink elements on the document. */
		hyperlinks?: Array<Record<string, SignNowJsonValue>> | null;
		/** Display name of the document owner. */
		owner_name?: string | null;
		/** Number of pages in the document, as a string. */
		page_count?: string | null;
		/** Document sharing information (team sharing and personal sharing). */
		share_info?: {
			/** Access level of the current user: `owner`, `sender`, or `viewer`. */
			role?: string | null;
			/** `true` if the item is shared with a team. */
			is_team_shared?: boolean | null;
			/** Role of the current user in the workspace. `null` if not applicable. */
			workspace_role?: string | null;
			/** `true` if the current user shared the item with other users. */
			is_personally_shared_to_others?: boolean | null;
		} | null;
		/** List of applied signature elements on the document. */
		signatures?: Array<{
			/** Horizontal position of the signature on the page, in pixels. */
			x?: string | null;
			/** Vertical position of the signature on the page, in pixels. */
			y?: string | null;
			/** ID of the signature. */
			id?: string | null;
			/** Image of the signature, Base64-encoded. */
			data?: string | null;
			/** Email address of the user who added the signature. */
			email?: string | null;
			/** Width of the signature, in pixels. */
			width?: string | null;
			/** Height of the signature, in pixels. */
			height?: string | null;
			/** Unix timestamp of when the signature was added. */
			created?: string | null;
			/** ID of the user who added the signature. */
			user_id?: string | null;
			/** Zero-based number of the page the signature is on. */
			page_number?: string | null;
		}> | null;
		/** List of file attachments on the document. */
		attachments?: Array<{
			/** Horizontal position of the attachment field on the page, in pixels. */
			x?: string | null;
			/** Vertical position of the attachment field on the page, in pixels. */
			y?: string | null;
			/** ID of the attachment field. */
			id?: string | null;
			/** Width of the attachment field, in pixels. */
			width?: string | null;
			/** Height of the attachment field, in pixels. */
			height?: string | null;
			/** Unix timestamp of when the attachment was added. */
			created?: string | null;
			/** ID of the user who added the attachment. */
			user_id?: string | null;
			/** Name under which the attached file is stored. */
			filename?: string | null;
			/** Size of the attached file, in bytes. */
			file_size?: string | null;
			/** Type of the attached file. */
			file_type?: string | null;
			/** MIME type of the attached file, for example `jpeg`. */
			mime_type?: string | null;
			/** Line height of the attachment field, in pixels. */
			line_height?: string | null;
			/** Zero-based number of the page the attachment field is on. */
			page_number?: string | null;
			/** `true` if the recipient can replace the attached file. */
			allow_editing?: boolean | null;
			/** Additional attributes of the attachment field. `null` if none. */
			json_attributes?: string | null;
			/** Original name of the attached file. */
			original_attachment_name?: string | null;
		}> | null;
		/** List of destinations to which the document has been exported. */
		exported_to?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of third-party integrations associated with the document. */
		integrations?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of radio button groups on the document. */
		radiobuttons?: Array<Record<string, SignNowJsonValue>> | null;
		/** Unix timestamp of the document version. */
		version_time?: string | null;
		/** List of viewer roles defined for the document. */
		viewer_roles?: Array<Record<string, SignNowJsonValue>> | null;
		/** Name of the document. */
		document_name?: string | null;
		/** List of signer field invites for the document. */
		field_invites?: Array<{
			/** ID of the field invite. */
			id?: string | null;
			/** Name of the recipient role. */
			role?: string | null;
			/** Email address of the signer. For an SMS invite, a generated placeholder address. */
			email?: string | null;
			/** ID of the payment request. `null` if there is no payment request. */
			pfrid?: string | null;
			/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
			status?: string | null;
			/** Unix timestamp of when the invite was created. */
			created?: string | null;
			/** Message of the invite email. */
			message?: string | null;
			/** Type of the payment request, for example `fixed`. `null` if there is no payment request. */
			pfrtype?: string | null;
			/** ID of the recipient role. */
			role_id?: string | null;
			/** Unix timestamp of the last update of the invite. */
			updated?: string | null;
			/** Decline details. Empty if the signer has not declined. */
			declined?: Array<Record<string, SignNowJsonValue>> | null;
			/** Language of the signing session and notification emails: `en`, `es`, or `fr`. `null` if not set. */
			language?: string | null;
			/** `"1"` if the signer can reassign the invite, otherwise `"0"`. */
			reassign?: string | null;
			/** `"1"` if reminders are enabled for the invite, otherwise `"0"`. */
			reminder?: string | null;
			/** Amount of the payment request. `null` if there is no payment request. */
			pframount?: string | null;
			/** Status of the payment request. `null` if there is no payment request. */
			pfrstatus?: string | null;
			/** Compliance settings of the invite. */
			compliance?: {
				/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
				cfr?: string | null;
			} | null;
			/** Unix timestamp of when the payment request was created. `null` if there is no payment request. */
			pfrcreated?: string | null;
			/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
			email_group?: {
				/** ID of the email group. `null` if the invite was sent to a single recipient. */
				id?: string | null;
				/** Name of the email group. `null` if the invite was sent to a single recipient. */
				name?: string | null;
			} | null;
			/** ID verification status of the signer, for example `UNVERIFIED`. */
			id_verified?: string | null;
			/** `true` if the invite is an embedded invite. */
			is_embedded?: boolean | null;
			/** Name of the user who sent the invite. */
			sender_name?: string | null;
			/** Text of the SMS with the invite password. `null` if not set. */
			sms_message?: string | null;
			/** URL the signer is redirected to after signing. */
			redirect_uri?: string | null;
			/** Email address of the user who sent the invite. */
			sender_email?: string | null;
			/** How the invite is delivered: `email` or `sms`. */
			delivery_type?: string | null;
			/** Type of the invite password. Empty if no password is set. */
			password_type?: string | null;
			/** List of email delivery events recorded for this invite. Each object represents one event. The array is empty (`[]`) if no email events have been recorded yet. */
			email_statuses?: Array<{
				/** Email delivery event status. Possible values: `sent` — email was successfully sent to the recipient; `mail_open` — email was opened by the recipient; `bounce` — email bounced, delivery failed (e.g. invalid address); `mail_click` — a link in the email was clicked by the recipient; `reminder_sent`… */
				status?: string | null;
				/** Unix timestamp when the event was recorded. */
				created_at?: number | null;
				/** Unix timestamp of the last status update. */
				last_reaction_at?: number | null;
			}> | null;
			/** ID of the merchant account. `null` if there is no payment request. */
			pfrmerchant_id?: string | null;
			/** Short link to the invite. `null` if not generated. */
			short_link_url?: string | null;
			/** Type of signature required from the signer. `null` if not set. */
			signature_type?: string | null;
			/** ID of the signer user. */
			signer_user_id?: string | null;
			/** Embedded signer details. Empty if the invite is not embedded. */
			embedded_signer?: Array<SignNowJsonValue> | null;
			/** Unix timestamp of when the invite expires. */
			expiration_time?: string | null;
			/** `"1"` if the signer has saved a draft, otherwise `"0"`. */
			is_draft_exists?: string | null;
			/** Method used to deliver the invite password. Empty if no password is set. */
			password_method?: string | null;
			/** Payment request attached to the invite. `null` if there is none. */
			payment_request?: string | null;
			/** Where the redirect URL opens: `self` for the same tab or `blank` for a new tab. */
			redirect_target?: string | null;
			/** `true` if the recipient declined the invite. */
			is_full_declined?: boolean | null;
			/** Currency of the payment request. `null` if there is no payment request. */
			pfrcurrency_name?: string | null;
			/** Type of the merchant account, for example `Stripe`. `null` if there is no payment request. */
			pfrmerchant_type?: string | null;
			/** Maximum time the signing session can stay inactive. `null` if not set. */
			max_inactive_time?: string | null;
			/** SMS delivery events of the invite. Empty for email invites. */
			sms_sent_statuses?: Array<SignNowJsonValue> | null;
			/** Type of signer verification. `null` if not set. */
			verification_type?: string | null;
			/** URL the signer is redirected to after selecting **Close**. */
			close_redirect_uri?: string | null;
			/** `"1"` if the document is locked for this signer, otherwise `"0"`. */
			is_document_locked?: string | null;
			/** `"1"` if the invite is password-protected, otherwise `"0"`. */
			password_protected?: string | null;
			/** Additional attributes of the payment request. `null` if there is no payment request. */
			pfrjson_attributes?: string | null;
			/** `1` if the signer must create a new signature instead of reusing a saved one. `null` if not set. */
			force_new_signature?: number | null;
			/** Phone number the SMS invite was sent to. `null` for email invites. */
			signer_phone_invite?: string | null;
			/** `"1"` if the signer can decline the invite, otherwise `"0"`. `null` if not set. */
			decline_by_signature?: string | null;
			/** URL the signer is redirected to after declining the document. */
			decline_redirect_uri?: string | null;
			/** Instructions shown to the signer. `null` if not set. */
			signing_instructions?: string | null;
			/** ID of the electronic consent the signer accepted. `null` if not accepted. */
			electronic_consent_id?: string | null;
			/** Name prefilled in the signature field. `null` if not set. */
			prefill_signature_name?: string | null;
			/** Whether ID verification is required, for example `NO`. */
			id_verification_required?: string | null;
			/** Name of the merchant account that receives the payment. `null` if there is no payment request. */
			pfrmerchant_account_name?: string | null;
			/** ID of the payment transaction. `null` until the payment is made. */
			pfrpayment_transaction_id?: string | null;
			/** `true` if the organization redirect after **Close** is turned off for this invite. */
			is_close_redirect_canceled?: boolean | null;
			/** `1` if the signer must accept the electronic consent before signing, otherwise `0`. */
			electronic_consent_required?: number | null;
			/** `true` if the organization redirect after completion is turned off for this invite. */
			is_finish_redirect_canceled?: boolean | null;
			/** URL the signer is redirected to when the signing session expires. `null` if not set. */
			expired_session_redirect_uri?: string | null;
			/** `true` if the organization redirect after declining is turned off for this invite. */
			is_decline_redirect_canceled?: boolean | null;
			/** Name the signer must use in the signature. `null` if not set. */
			required_preset_signature_name?: string | null;
			/** `"1"` if a Stripe ACH bank account is connected for the payment request, otherwise `"0"`. */
			stripe_ach_bank_account_present?: string | null;
			/** `"1"` if the Stripe ACH bank account is verified, otherwise `"0"`. */
			stripe_ach_bank_account_verified?: string | null;
		}> | null;
		/** List of approver roles defined for the document. */
		approver_roles?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of notary invites on the document. */
		notary_invites?: Array<Record<string, SignNowJsonValue>> | null;
		/** Identifier of the user who owns the source document. Can be `null`. */
		origin_user_id?: string | null;
		/** List of checkbox group definitions on the document. */
		checkbox_groups?: Array<Record<string, SignNowJsonValue>> | null;
		/** URL reference to the document originator's logo. */
		originator_logo?: string | null;
		/** Invite routing configuration, including signer order, `cc` recipients, and invite link instructions. */
		routing_details?: Array<{
			/** Email addresses that receive a copy of the completed document. */
			cc?: Array<Record<string, SignNowJsonValue>> | null;
			/** ID of the routing details. */
			id?: string | null;
			/** Signer roles and their invite settings. */
			data?: Array<{
				/** Name of the role. */
				name?: string | null;
				/** ID of the role. */
				role_id?: string | null;
				/** `true` if the document owner is the recipient for this role. */
				inviter_role?: boolean | null;
				/** Default email address of the recipient for this role. Empty if not set. */
				default_email?: string | null;
				/** How the invite is delivered: `email` or `sms`. */
				delivery_type?: string | null;
				/** Position of the role in the signing order. */
				signing_order?: number | null;
			}> | null;
			/** Steps after which CC recipients are notified. */
			cc_step?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of when the routing details were created. */
			created?: string | null;
			/** Unix timestamp of the last update of the routing details. */
			updated?: string | null;
			/** Viewer roles and their invite settings. Empty if there are no viewers. */
			viewers?: Array<SignNowJsonValue> | null;
			/** Approver roles and their invite settings. Empty if there are no approvers. */
			approvers?: Array<SignNowJsonValue> | null;
			/** Additional routing attributes. Empty if there are none. */
			attributes?: Array<SignNowJsonValue> | null;
			/** Instructions shown with the invite link. Empty if not set. */
			invite_link_instructions?: string | null;
		}> | null;
		/** List of field validation rules. */
		field_validators?: Array<{
			/** ID of the validator. */
			id?: string | null;
			/** Name of the validator. */
			name?: string | null;
			/** Scope of the validator. `system` for built-in validators. */
			scope?: string | null;
			/** Description of the expected value. */
			description?: string | null;
			/** Message shown when the value does not match. */
			error_message?: string | null;
			/** Regular expression the value must match. */
			regex_expression?: string | null;
			/** `"1"` if the validator can be used in formula fields, otherwise `"0"`. */
			formula_calculation?: string | null;
			/** Display settings of the validator in the SignNow web app. */
			display_json_attributes?: {
				/** `true` if the validator is in the common list. */
				common?: boolean | null;
				/** `true` if the validator is disabled. */
				disabled?: boolean | null;
				/** Localization key of the validator. */
				web_locale_key?: string | null;
				/** Short name shown in the web app. */
				web_short_name?: string | null;
				/** Description shown in the web app. */
				web_description?: string | null;
				/** Position of the validator in the date and time list. */
				date_time_field_order?: number | null;
			} | null;
		}> | null;
		/** Scheduled invite configuration. Can be `null` if no invite is scheduled. */
		scheduled_invite?: Record<string, SignNowJsonValue> | null;
		/** Original filename of the uploaded document. */
		original_filename?: string | null;
		/** Identifier of the source document if this document was created as a copy. Can be `null`. */
		origin_document_id?: string | null;
		/** Additional document attributes such as `from_email` and `from_name`. */
		document_attributes?: {
			/** Sender name shown in the subject of the invite, reassign, reminder, and completed emails. */
			from_name?: string | null;
			/** Sender email address shown in the invite, reassign, reminder, and completed emails. */
			from_email?: string | null;
		} | null;
		/** Document group information if this document belongs to a group. */
		document_group_info?: {
			/** State of the document group. `null` if the document is not in a group. */
			state?: string | null;
			/** ID of the document group invite. `null` if no invite has been sent. */
			invite_id?: string | null;
			/** Status of the document group invite. `null` if no invite has been sent. */
			invite_status?: string | null;
			/** `true` if the documents in the group are signed as one merged document. */
			sign_as_merged?: boolean | null;
			/** FreeForm invite of the document group. */
			freeform_invite?: {
				/** ID of the FreeForm invite. `null` if no FreeForm invite was sent. */
				id?: string | null;
			} | null;
			/** ID of the document group. `null` if the document is not in a group. */
			document_group_id?: string | null;
			/** Number of documents in the document group. `0` if the document is not in a group. */
			doc_count_in_group?: number | null;
			/** Name of the document group. `null` if the document is not in a group. */
			document_group_name?: string | null;
		} | null;
		/** List of enumeration options for dropdown fields. */
		enumeration_options?: Array<Record<string, SignNowJsonValue>> | null;
		/** Smart fields added to the document. Returned only if the document has smart fields. */
		integration_objects?: Array<{
			/** See the parent object. */
			x?: string | null;
			/** See the parent object. */
			y?: string | null;
			/** See the parent object. */
			id?: string | null;
			/** See the parent object. */
			data?: string | null;
			/** See the parent object. */
			font?: string | null;
			/** See the parent object. */
			size?: string | null;
			/** See the parent object. */
			email?: string | null;
			/** See the parent object. */
			created?: string | null;
			/** See the parent object. */
			user_id?: string | null;
			/** See the parent object. */
			line_height?: string | null;
			/** See the parent object. */
			page_number?: string | null;
			/** See the parent object. */
			allow_editing?: boolean | null;
			/** See the parent object. */
			json_attributes?: {
				/** See the parent object. */
				bold?: boolean | null;
				/** See the parent object. */
				color?: string | null;
				/** See the parent object. */
				italic?: boolean | null;
				/** See the parent object. */
				underline?: boolean | null;
			} | null;
			/** See the parent object. */
			api_integration_id?: string | null;
		}> | null;
		/** List of viewer field invites for the document. */
		viewer_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
		/** List of approver field invites for the document. */
		approver_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
		/** Settings applied to the signing session, such as `welcome_message`. */
		signing_session_settings?: {
			/** Welcome message shown at the start of the signing session. `null` if not set. */
			welcome_message?: string | null;
		} | null;
		/** Active document group templates that include this document. Empty if the document isn't part of any document group template. */
		document_group_template_info?: Array<{
			/** Whether the document group template is shared with a team: `1` if shared, `0` if not. */
			shared?: number | null;
			/** ID of the document group template. */
			document_group_template_id?: string | null;
			/** Name of the document group template. */
			document_group_template_name?: string | null;
		}> | null;
		/** Organization-level settings that apply to the document's originator. Each item has a `setting` name and its `value`. */
		originator_organization_settings?: Array<{
			/** Value of the setting, as a string. */
			value?: string | null;
			/** Name of the setting. */
			setting?: string | null;
		}> | null;
	};
	'documents.historyfull.get': Array<{
		/** Email address of the user who performed the action. */
		email?: string | null;
		/** Name of the event, for example `created_document` or `signed_document`. */
		event?: string | null;
		/** Origin of the event, for example `original`. */
		origin?: string | null;
		/** Unix timestamp of the event. */
		created?: number | null;
		/** ID of the user who performed the action. `null` for actions not performed by a user. */
		user_id?: string | null;
		/** ID of the field the action relates to. `null` if the action is not related to a field. */
		field_id?: string | null;
		/** ID of the history event. */
		unique_id?: string | null;
		/** ID of the element the action relates to. `null` if the action is not related to an element. */
		element_id?: string | null;
		/** IP address the action was performed from. */
		ip_address?: string | null;
		/** ID of the document. */
		document_id?: string | null;
		/** Name of the application the action was performed in. */
		client_app_name?: string | null;
		/** Additional details of the event. The content depends on the event. `null` if there are none. */
		json_attributes?: SignNowJsonValue | null;
		/** Unix timestamp of the action on the client side. `null` if not available. */
		client_timestamp?: number | null;
	}>;
	'documents.integrationObjectSmartfields.create': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.integrationObjects.create': {
		/** IDs of the added smart fields. */
		ids?: Array<string> | null;
	};
	'documents.integrationObjects.delete': {
		/** Result of the request. Always `Success`. */
		Result?: string | null;
	};
	'documents.integrationObjects.get': {
		/** Array of integration objects (smart fields) in the template. */
		integration_objects?: Array<{
			/** X coordinates of the field on the page. */
			x?: string | null;
			/** Y coordinates of the field on the page. */
			y?: string | null;
			/** ID of the smart field. */
			id?: string | null;
			/** Name of the field. */
			data?: string | null;
			/** Font type of the text in the field. */
			font?: string | null;
			/** Font size of the text in the field. */
			size?: string | null;
			/** Email address of the user who added the smart field. */
			email?: string | null;
			/** Timestamp of when the field was created. */
			created?: string | null;
			/** User ID of the user who added the field. */
			user_id?: string | null;
			/** ID of the template. */
			document_id?: string | null;
			/** Line height of the field (in pixels) */
			line_height?: string | null;
			/** The page number in the template where the smart field is located. */
			page_number?: number | null;
			/** Text attributes. */
			json_attributes?: {
				/** Whether the text in the field is bold. */
				bold?: boolean | null;
				/** Color of the field. */
				color?: string | null;
				/** Whether the text in the field is italicized. */
				italic?: boolean | null;
				/** Whether the text in the field is underlined. */
				underline?: boolean | null;
			} | null;
			/** Identifies whether it's a smart field or a Salesforce field. */
			api_integration_id?: string | null;
		}> | null;
	};
	'documents.invites.send': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.merge': {
		/** ID of the merged document. */
		document_id?: string | null;
	};
	'documents.metadata.get': {
		/** Metadata as key-value pairs. */
		content?: { [key: string]: string } | null;
		/** Unix timestamp of the last update, as a string. `0` if the metadata was never updated. */
		updated?: string | null;
		/** Internal ID of the application that added the metadata. */
		application_id?: string | null;
	};
	'documents.metadata.update': {
		/** Result of the request. Always `true`. */
		success?: boolean | null;
	};
	'documents.move': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'documents.prefillTexts.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'documents.roles.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.roles.deleteMany': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.roles.get': {
		/** Roles in the document. */
		data?: Array<{
			/** Unique identifier of the user. */
			id?: string | null;
			/** User's role in the document: `owner`, `viewer`, `sender`, or `editor`. */
			role?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** URL of the user's avatar image. */
			avatar_url?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details for the response. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'documents.scheduledInvite.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'documents.scheduledInvite.delete': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'documents.scheduledInvite.send': {
		/** Freeform invite only. ID of the freeform invite. */
		id?: string | null;
		/** Freeform invite only. Result of the request. Always `success`. */
		result?: string | null;
		/** Field invite only. Result of the request. Always `success`. */
		status?: string | null;
		/** Freeform invite only. Callback URL of the invite. `none` when no callback is set. */
		callback_url?: string | null;
	};
	'documents.scheduledInvite.update': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'documents.templateRoutingDetail.get': {
		/** A list of email addresses that will receive a carbon copy of the document. */
		cc?: Array<string> | null;
		/** A list of CC recipients assigned to specific steps in the signing order. */
		cc_step?: Array<{
			/** The display name for the CC recipient. */
			name?: string | null;
			/** The specific step in the signing order when the email should be sent. */
			step?: number | null;
			/** The email address of the CC recipient. */
			email?: string | null;
		}> | null;
		/** A list of users with view-only permissions. */
		viewers?: Array<{
			/** The display name of the viewer. */
			name?: string | null;
			/** The unique identifier of the contact linked to the document. */
			contact_id?: string | null;
			/** If true, the viewer can invite others. */
			inviter_role?: boolean | null;
			/** The email address of the viewer. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string | null;
			/** The step order for the viewer. */
			signing_order?: number | null;
		}> | null;
		/** A list of users required to approve the document. */
		approvers?: Array<{
			/** The display name of the approver. */
			name?: string | null;
			/** If true, the approver can invite others. */
			inviter_role?: boolean | null;
			/** The email address of the approver. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string | null;
			/** The step order for the approver. */
			signing_order?: number | null;
			/** Authentication settings used to verify the recipient identity. */
			authentication?: {
				/** Authentication type used for the recipient authentication during the signing session. */
				type?: string | null;
				/** Phone number used to authenticate the recipient. Required inside `authentication` object with the `phone` method. */
				phone?: string | null;
				/** Method of the `phone` authentication type. Required inside `authentication` object with the `phone` authentication type. */
				method?: string | null;
				/** Password set for the recipient authentication. Required inside the `authentication` object with the `password` authentication type. */
				password?: string | null;
				/** Custom sms message sent to the recipient, containing the `{password}` placeholder. Used with the `sms` method. Without this parameter, the recipient receives a default sms with an autogenerated password. */
				sms_message?: string | null;
			} | null;
			/** Number of days before the approval request expires. */
			expiration_days?: number | null;
		}> | null;
		/** General attributes regarding the document's completion settings and branding. */
		attributes?: {
			/** The unique identifier of the brand to apply. */
			brand_id?: string | null;
			/** The action to take when the document is completed. */
			on_complete?: string | null;
			/** The URL to redirect users to after signing. */
			redirect_uri?: string | null;
		} | null;
		/** A list of signers and their role configurations. */
		routing_details?: Array<{
			/** The display name of the recipient role. */
			name?: string | null;
			/** The unique identifier of the role. */
			role_id?: string | null;
			/** If set to `true`, designates the document owner (current API user) as the recipient for this role. This corresponds to the 'I am recipient' setting in the UI. */
			inviter_role?: boolean | null;
			/** The email address of the recipient. Note: If `inviter_role` is `true`, this defaults to the document owner's email (retrieved from `GET /user`) and the email input will be locked in the UI. */
			default_email?: string | null;
			/** The order in the signing workflow. */
			signing_order?: number | null;
		}> | null;
		/** Custom instructions to be displayed when the invite link is accessed. */
		invite_link_instructions?: string | null;
	};
	'documents.templateRoutingDetail.update': {
		/** Email addresses of CC recipients. */
		cc?: Array<string> | null;
		/** ID of the routing details. */
		id?: string | null;
		/** Signer roles and their invite settings. */
		data?: Array<{
			/** Name of the signer role. */
			name?: string | null;
			/** ID of the signer role. */
			role_id?: string | null;
			/** `true` if the template owner is the signer. */
			inviter_role?: boolean | null;
			/** Default email address of the signer. Empty if not set. */
			default_email?: string | null;
			/** Position of the signer in the signing order. */
			signing_order?: number | null;
			/** `true` if the signer can decline to sign. */
			decline_by_signature?: boolean | null;
		}> | null;
		/** Steps after which CC recipients are notified. */
		cc_step?: Array<{
			/** Name of the CC recipient. */
			name?: string | null;
			/** Step after which the CC recipient is notified, starting from `1`. */
			step?: number | null;
			/** Email address of the CC recipient. */
			email?: string | null;
		}> | null;
		/** Viewer roles and their invite settings. */
		viewers?: Array<{
			/** Name of the viewer role. */
			name?: string | null;
			/** ID of the contact linked to the viewer. */
			contact_id?: string | null;
			/** `true` if the template owner is the viewer. */
			inviter_role?: boolean | null;
			/** Default email address of the viewer. */
			default_email?: string | null;
			/** Position of the viewer in the signing order. */
			signing_order?: number | null;
		}> | null;
		/** Approver roles and their invite settings. */
		approvers?: Array<{
			/** Name of the approver role. */
			name?: string | null;
			/** `true` if the template owner is the approver. */
			inviter_role?: boolean | null;
			/** Default email address of the approver. */
			default_email?: string | null;
			/** Position of the approver in the signing order. */
			signing_order?: number | null;
			/** Number of days before the invite expires. */
			expiration_days?: number | null;
		}> | null;
		/** Additional invite settings. */
		attributes?: {
			/** ID of the brand applied to the invite. */
			brand_id?: string | null;
			/** What to send when the document is completed, for example `document_only`. */
			on_complete?: string | null;
			/** URL the recipient is redirected to after completing the signing session. */
			redirect_uri?: string | null;
		} | null;
		/** ID of the template. */
		document_id?: string | null;
		/** Instructions shown with the invite link. */
		invite_link_instructions?: string | null;
	};
	'documents.triggerFieldinvite.create': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'documents.update': {
		/** ID of the document. */
		id?: string | null;
		/** Line elements on the document. */
		lines?: Array<Record<string, SignNowJsonValue>> | null;
		/** Text elements on the document. */
		texts?: Array<Record<string, SignNowJsonValue>> | null;
		/** View elements on the document. */
		views?: Array<SignNowJsonValue> | null;
		/** Checkmark elements on the document. */
		checks?: Array<Record<string, SignNowJsonValue>> | null;
		/** Hyperlink elements on the document. */
		hyperlinks?: Array<Record<string, SignNowJsonValue>> | null;
		/** Signature elements on the document. */
		signatures?: Array<Record<string, SignNowJsonValue>> | null;
		/** Attachment elements on the document. */
		attachments?: Array<Record<string, SignNowJsonValue>> | null;
		/** Radio button elements on the document. */
		radiobuttons?: Array<Record<string, SignNowJsonValue>> | null;
	};
	'documents.upload': {
		/** ID of the uploaded document. */
		id?: string | null;
	};
	'documents.url.create': {
		/** ID of the uploaded document. */
		id?: string | null;
	};
	'favorites.get': {
		/** Favorite items. */
		data?: Array<{
			/** ID of the document or document group. */
			id?: string | null;
			/** Type of the item: `document` or `document-group`. */
			entity_type?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'faxes.send':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'fieldInvite.create': {
		/** ID of the new field invite. */
		id?: string | null;
	};
	'fieldInvite.delete': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'fieldinvite.resend': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'folders.documentTemplatesPinned.get': {
		/** Pinned templates. */
		data?: Array<{
			/** ID of the template. */
			id?: string | null;
			/** Tags assigned to the template. */
			tags?: Array<{
				/** Name of the tag. */
				name?: string | null;
				/** Type of the tag, for example `system`. */
				type?: string | null;
				/** ID of the tag. */
				unique_id?: string | null;
			}> | null;
			/** Email address of the template owner. */
			owner?: string | null;
			/** Signer roles defined in the template. */
			roles?: Array<{
				/** Name of the role. */
				name?: string | null;
				/** ID of the role. */
				unique_id?: string | null;
				/** Position of the role in the signing order. */
				signing_order?: number | null;
			}> | null;
			/** Unix timestamp of when the template was created. */
			created?: number | null;
			/** Unix timestamp of the last template update. */
			updated?: number | null;
			/** ID of the template owner. */
			user_id?: string | null;
			/** Links to the template thumbnail images. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** Number of pages in the template. */
			page_count?: number | null;
			/** Signatures applied to the template. */
			signatures?: Array<Record<string, SignNowJsonValue>> | null;
			/** File attachments in the template. */
			attachments?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of the template version. */
			version_time?: number | null;
			/** Viewer roles defined in the template. */
			viewer_roles?: Array<{
				/** Name of the role. */
				name?: string | null;
				/** ID of the role. */
				unique_id?: string | null;
				/** Position of the role in the signing order. */
				signing_order?: number | null;
			}> | null;
			/** Name of the template. */
			document_name?: string | null;
			/** Unix timestamp of when the template was last used to send an invite. */
			recently_used?: number | null;
			/** Invite routing configuration saved in the template. */
			routing_details?: Array<{
				/** Email addresses that receive a copy of the completed document. */
				cc?: Array<string> | null;
				/** ID of the routing details record. */
				id?: string | null;
				/** Signer roles and their invite settings. */
				data?: Array<{
					/** Name of the role. */
					name?: string | null;
					/** ID of the role. */
					role_id?: string | null;
					/** Additional attributes of the role. */
					attributes?: Array<Record<string, SignNowJsonValue>> | null;
					/** `true` if the template owner is the recipient for this role. */
					inviter_role?: boolean | null;
					/** Default email address of the recipient for this role. Empty if not set. */
					default_email?: string | null;
					/** Position of the role in the signing order. */
					signing_order?: number | null;
					/** Whether the recipient can decline by signature. */
					decline_by_signature?: boolean | null;
				}> | null;
				/** Steps after which `cc` recipients are notified. */
				cc_step?: Array<Record<string, SignNowJsonValue>> | null;
				/** Unix timestamp of when the routing details were created. */
				created?: number | null;
				/** Unix timestamp of the last update. */
				updated?: number | null;
				/** Viewer roles and their invite settings. */
				viewers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Approver roles and their invite settings. */
				approvers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Instructions shown with the invite link. Can be `null`. */
				invite_link_instructions?: string | null;
			}> | null;
			/** Original filename of the uploaded file. */
			original_filename?: string | null;
			/** Document group templates that include this template. */
			document_group_template_info?: Array<
				Record<string, SignNowJsonValue>
			> | null;
		}> | null;
		/** Response metadata. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of templates on this page. */
				count?: number | null;
				/** Links to other pages. Empty if there is one page. */
				links?: Array<Record<string, SignNowJsonValue>> | null;
				/** Total number of pinned templates. */
				total?: number | null;
				/** Maximum number of templates per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'folders.documents.update': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'folders.get': {
		/** ID of the folder. */
		id?: string | null;
		/** Name of the folder. */
		name?: string | null;
		/** Whether the folder is shared. */
		shared?: boolean | null;
		/** Folder creation time as a Unix timestamp. */
		created?: string | null;
		/** Subfolders of the folder. Empty if the folder has no subfolders. */
		folders?: Array<{
			/** ID of the subfolder. */
			id?: string | null;
			/** Name of the subfolder. */
			name?: string | null;
			/** Whether the subfolder is shared. */
			shared?: boolean | null;
			/** Unix timestamp of when the subfolder was created, as a string. */
			created?: string | null;
			/** ID of the team. Team folders only. */
			team_id?: string | null;
			/** ID of the subfolder owner. */
			user_id?: string | null;
			/** Name of the team. Team folders only. */
			team_name?: string | null;
			/** Access type of the team folder, for example `VIEWABLE`. Team folders only. */
			team_type?: string | null;
			/** Number of subfolders inside the subfolder, as a string. */
			folder_count?: string | null;
			/** Number of documents in the subfolder, as a string. */
			document_count?: string | null;
			/** Number of templates in the subfolder, as a string. */
			template_count?: string | null;
		}> | null;
		/** ID of the team. Team folders only. */
		team_id?: string | null;
		/** ID of the folder owner. */
		user_id?: string | null;
		/** Entities in the folder, limited by `limit` and `offset`. Depending on `entity_type`, the array can contain documents, templates, document groups, and document group templates. Fields marked as documents-only or groups-only appear only for that entity type. */
		documents?: Array<{
			/** ID of the document, template, document group, or document group template. */
			id?: string | null;
			/** List of tags assigned to the document. Documents and templates only. */
			tags?: Array<{
				/** Name of the tag. */
				name?: string | null;
				/** Type of the tag, for example `system`. */
				type?: string | null;
			}> | null;
			/** List of line elements drawn on the document. Documents and templates only. */
			lines?: Array<Record<string, SignNowJsonValue>> | null;
			/** Email address of the owner. */
			owner?: string | null;
			/** List of signer roles defined for the document. Documents and templates only. */
			roles?: Array<{
				/** Name of the role, for example `Signer 1`. */
				name?: string | null;
				/** ID of the role. */
				unique_id?: string | null;
				/** Position of the role in the signing order, as a string. */
				signing_order?: string | null;
			}> | null;
			/** List of applied seal elements on the document. Documents and templates only. */
			seals?: Array<Record<string, SignNowJsonValue>> | null;
			/** State of the document group, such as `created`, `pending`, or `completed`. Can be `null` for document group templates. Document groups and document group templates only. */
			state?: string | null;
			/** List of text elements added to the document. Documents and templates only. */
			texts?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of checkmark elements added to the document. Documents and templates only. */
			checks?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of fillable fields defined on the document. Documents and templates only. */
			fields?: Array<{
				/** ID of the field. */
				id?: string | null;
				/** Name of the role the field is assigned to. */
				role?: string | null;
				/** Field type, for example `text`, `signature`, `initials`, `checkbox`, or `enumeration`. */
				type?: string | null;
				/** ID of the role the field is assigned to. */
				role_id?: string | null;
				/** ID of the field the element belongs to. Can be `null`. */
				field_id?: string | null;
				/** Email address of the user who filled in the field. `null` until the field is filled. */
				fulfiller?: string | null;
				/** ID of the element that fills the field. `null` until the field is filled. */
				element_id?: string | null;
				/** Email address of the document owner. */
				originator?: string | null;
				/** Position, size, and settings of the field. The set of keys depends on the field type. */
				json_attributes?: {
					/** Horizontal position of the field on the page, in pixels. */
					x?: number | null;
					/** Vertical position of the field on the page, in pixels. */
					y?: number | null;
					/** `true` if the text is bold. */
					bold?: boolean | null;
					/** Font name, for example `Arial`. */
					font?: string | null;
					/** Name of the field. */
					name?: string | null;
					/** Font size in the SignNow editor scale. */
					size?: number | null;
					/** Horizontal text alignment, for example `left`. */
					align?: string | null;
					/** Text color as a 6-character hex code without `#`, for example `000000`. */
					color?: string | null;
					/** Label of the field shown to the recipient. Returned only if a label is set. */
					label?: string | null;
					/** Width of the field, in pixels. */
					width?: number | null;
					/** Height of the field, in pixels. */
					height?: number | null;
					/** `true` if the text is italic. */
					italic?: boolean | null;
					/** Vertical text alignment, for example `top`. */
					valign?: string | null;
					/** `true` if the recipient must fill in the field. */
					required?: boolean | null;
					/** Font size on the document page, in PDF points. */
					font_size?: number | null;
					/** Maximum number of characters. `0` means no limit. */
					max_chars?: number | null;
					/** Maximum number of lines. `0` means no limit. */
					max_lines?: number | null;
					/** `true` if the text is underlined. */
					underline?: boolean | null;
					/** How the text is laid out in the field. `none`: regular text. `cells`: one character per cell. */
					arrangement?: string | null;
					/** Zero-based number of the page the field is on. */
					page_number?: number | null;
					/** How the field resizes to fit its content, for example `fixed`. */
					stretch_mode?: string | null;
					/** ID of the validator applied to the field. See `field_validators`. */
					validator_id?: string | null;
					/** For `signature` fields: the ways the recipient can add a signature. Possible values: `type`, `draw`, `upload`. */
					allowed_types?: Array<string> | null;
					/** Default value of the field. Returned only if set. */
					prefilled_text?: string | null;
					/** For date fields: `true` if the field is filled with the signing date and cannot be changed. */
					lock_to_sign_date?: boolean | null;
					/** `true` if the prefilled value cannot be changed by the recipient. */
					lock_to_sign_prefill?: boolean | null;
				} | null;
				/** ID of the field invite the field belongs to. Can be `null`. */
				field_request_id?: string | null;
				/** ID of the corresponding field in the source template. Can be `null`. */
				template_field_id?: string | null;
				/** Whether the field request was canceled. Can be `null`. */
				field_request_canceled?: string | null;
			}> | null;
			/** Whether the entity is pinned. */
			pinned?: boolean | null;
			/** Status of the document group. Document groups only. */
			status?: string | null;
			/** Unix timestamp of when the entity was created. A string for documents and templates, an integer for document groups and document group templates. */
			created?: SignNowJsonValue | null;
			/** List of text inserts added to the document. Documents and templates only. */
			inserts?: Array<Record<string, SignNowJsonValue>> | null;
			/** Invites sent for the document group. Document groups and document group templates only. */
			invites?: Array<{
				/** ID of the invite. */
				id?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Step of the invite in the signing order. */
				order?: number | null;
				/** Action requested from the recipient. */
				action?: string | null;
				/** Status of the invite. */
				status?: string | null;
				/** Unix timestamp of when the invite was created. */
				created?: number | null;
				/** Unix timestamp of the last invite update. */
				updated?: number | null;
				/** Compliance settings of the invite. */
				compliance?: {
					/** 21 CFR Part 11 settings. Can be `null`. */
					cfr?: SignNowJsonValue | null;
				} | null;
				/** ID of the document. */
				document_id?: string | null;
				/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
				email_group?: {
					/** ID of the email group. Can be `null`. */
					id?: string | null;
					/** Name of the email group. Can be `null`. */
					name?: string | null;
				} | null;
				/** Whether the invite is an embedded invite. */
				is_embedded?: boolean | null;
				/** Name of the document. */
				document_name?: string | null;
				/** Authentication method required from the recipient, for example `password`. `null` if none. */
				authentication?: string | null;
				/** Type of signature required from the recipient. Can be `null`. */
				signature_type?: SignNowJsonValue | null;
				/** Unix timestamp of when the invite expires. Can be `null`. */
				expiration_time?: number | null;
				/** Whether the recipient has saved a draft. */
				is_draft_exists?: SignNowJsonValue | null;
				/** Method used to deliver the invite password. Empty if no password is set. */
				password_method?: string | null;
				/** Payment request attached to the invite. Can be `null`. */
				payment_request?: SignNowJsonValue | null;
				/** Whether the recipient declined the invite. */
				is_full_declined?: boolean | null;
				/** SMS delivery events for the invite. Empty for email invites. */
				sms_sent_statuses?: Array<Record<string, SignNowJsonValue>> | null;
				/** `"1"` if the document is locked for this recipient, otherwise `"0"`. */
				is_document_locked?: string | null;
				/** `"1"` if the invite is password-protected, otherwise `"0"`. */
				password_protected?: string | null;
				/** Delivery statuses of the invite email. */
				email_sent_statuses?: Array<{
					/** Delivery status. */
					status?: string | null;
					/** Unix timestamp of when the status was first recorded. */
					created_at?: number | null;
					/** Unix timestamp of the latest status update. */
					last_reaction_at?: number | null;
				}> | null;
				/** Phone number the SMS invite was sent to. `null` for email invites. */
				signer_phone_invite?: string | null;
			}> | null;
			/** Unix timestamp of the last update. A string for documents and templates, an integer for document groups and document group templates. */
			updated?: SignNowJsonValue | null;
			/** ID of the owner. */
			user_id?: string | null;
			/** List of document requests. Documents and templates only. */
			requests?: Array<Record<string, SignNowJsonValue>> | null;
			/** Account and organization settings that apply to the document, keyed by setting name, for example `require_drawn_signatures` or `restrict_download`. The set of keys depends on the account and can change. Documents and templates only. Can be `null`. */
			settings?: Record<string, SignNowJsonValue> | null;
			/** Indicates whether the document is a template. `true` if it is a template, `false` otherwise. Documents and templates only. */
			template?: boolean | null;
			/** Documents in the group. Document groups and document group templates only. */
			documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the document. */
				name?: string | null;
				/** Names of the roles in the document. */
				roles?: Array<string> | null;
				/** Unix timestamp of the last document update. */
				updated?: number | null;
				/** Settings of the document in the group, for example `advanced_signing_flow`. Can be `null`. */
				settings?: Record<string, SignNowJsonValue> | null;
				/** Links to the document thumbnail images. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** Whether the document has fillable fields. */
				has_fields?: boolean | null;
				/** Number of pages in the document. Can be `null` for templates in a document group template. */
				page_count?: number | null;
				/** Signatures applied to the document. */
				signatures?: Array<{
					/** ID of the signature. */
					id?: string | null;
					/** Unix timestamp of when the signature was added. */
					created?: string | null;
					/** ID of the signer. */
					user_id?: string | null;
				}> | null;
			}> | null;
			/** ID of the document group invite. Can be `null`. Document groups and document group templates only. */
			invite_id?: string | null;
			/** ID of the folder that contains the entity. */
			parent_id?: string | null;
			/** Links to the document thumbnail images in `small`, `medium`, and `large` sizes. Documents and templates only. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** Number of pages in the document, as a string. Documents and templates only. */
			page_count?: string | null;
			/** Sharing information. Templates only. */
			share_info?: {
				/** Access level of the current user. Possible values: `sender`, `viewer`, `owner`. */
				role?: string | null;
			} | null;
			/** List of applied signature elements on the document. Documents and templates only. */
			signatures?: Array<{
				/** Horizontal position of the signature, in pixels, as a string. */
				x?: string | null;
				/** Vertical position of the signature, in pixels, as a string. */
				y?: string | null;
				/** ID of the signature. */
				id?: string | null;
				/** Base64-encoded image of the signature. */
				data?: string | null;
				/** Email address of the user who added the signature. */
				email?: string | null;
				/** Width of the signature, in pixels, as a string. */
				width?: string | null;
				/** Height of the signature, in pixels, as a string. */
				height?: string | null;
				/** Unix timestamp of when the signature was added, as a string. */
				created?: string | null;
				/** ID of the user who added the signature. */
				user_id?: string | null;
				/** Zero-based number of the page the signature is on, as a string. */
				page_number?: string | null;
			}> | null;
			/** List of file attachments on the document. Documents and templates only. */
			attachments?: Array<Record<string, SignNowJsonValue>> | null;
			/** Type of the entity. Possible values: `document`, `template`, `document-group`, `dgt`. */
			entity_type?: string | null;
			/** Whether the entity is marked as a favorite. */
			is_favorite?: boolean | null;
			/** List of third-party integrations associated with the document. Documents and templates only. */
			integrations?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of radio button groups on the document. Documents and templates only. */
			radiobuttons?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of the document version. Documents and templates only. */
			version_time?: string | null;
			/** List of viewer roles defined for the document. Documents and templates only. */
			viewer_roles?: Array<Record<string, SignNowJsonValue>> | null;
			/** Name of the document. Documents and templates only. */
			document_name?: string | null;
			/** System labels assigned to the entity, such as `declined` or `undelivered`. */
			entity_labels?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of signer field invites for the document. Documents and templates only. */
			field_invites?: Array<{
				/** ID of the field invite. */
				id?: string | null;
				/** Name of the signer role. */
				role?: string | null;
				/** Email address of the signer. For an SMS invite, a generated placeholder address. */
				email?: string | null;
				/** ID of the payment request. */
				pfrid?: string | null;
				/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
				status?: string | null;
				/** Unix timestamp of when the invite was created, as a string. */
				created?: string | null;
				/** Type of the payment request. */
				pfrtype?: string | null;
				/** ID of the signer role. */
				role_id?: string | null;
				/** Unix timestamp of the last invite update, as a string. */
				updated?: string | null;
				/** Decline details. Empty if the signer has not declined. */
				declined?: Array<Record<string, SignNowJsonValue>> | null;
				/** `"1"` if the signer can reassign the invite, otherwise `"0"`. */
				reassign?: string | null;
				/** `"1"` if reminders are enabled for the invite, otherwise `"0"`. */
				reminder?: string | null;
				/** Amount of the payment request. */
				pframount?: string | null;
				/** Status of the payment request. */
				pfrstatus?: string | null;
				/** Compliance settings of the invite. */
				compliance?: {
					/** 21 CFR Part 11 settings. Can be `null`. */
					cfr?: Record<string, SignNowJsonValue> | null;
				} | null;
				/** Unix timestamp of when the payment request was created. */
				pfrcreated?: string | null;
				/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
				email_group?: {
					/** ID of the email group. Can be `null`. */
					id?: string | null;
					/** Name of the email group. Can be `null`. */
					name?: string | null;
				} | null;
				/** ID verification status of the signer, for example `UNVERIFIED`. */
				id_verified?: string | null;
				/** Whether the invite is an embedded invite. */
				is_embedded?: boolean | null;
				/** URL the signer is redirected to after signing. */
				redirect_uri?: string | null;
				/** How the invite is delivered. Possible values: `email`, `sms`. */
				delivery_type?: string | null;
				/** Type of the invite password. Empty if no password is set. */
				password_type?: string | null;
				/** ID of the merchant account. */
				pfrmerchant_id?: string | null;
				/** Type of signature required from the signer. Can be `null`. */
				signature_type?: string | null;
				/** ID of the signer user. */
				signer_user_id?: string | null;
				/** Unix timestamp of when the invite expires, as a string. */
				expiration_time?: string | null;
				/** `"1"` if the signer has saved a draft, otherwise `"0"`. */
				is_draft_exists?: string | null;
				/** Method used to deliver the invite password. Empty if no password is set. */
				password_method?: string | null;
				/** Payment request attached to the invite. Can be `null`. */
				payment_request?: string | null;
				/** Whether the signer declined the invite. */
				is_full_declined?: boolean | null;
				/** Currency of the payment request. */
				pfrcurrency_name?: string | null;
				/** Type of the merchant account. */
				pfrmerchant_type?: string | null;
				/** SMS delivery events for the invite. Empty for email invites. */
				sms_sent_statuses?: Array<{
					/** SMS delivery status, for example `sent`. */
					status?: string | null;
					/** Unix timestamp of when the event was recorded. */
					created_at?: number | null;
					/** Unix timestamp of the last status update. */
					updated_at?: number | null;
				}> | null;
				/** Type of signer verification. */
				verification_type?: string | null;
				/** `"1"` if the document is locked for this signer, otherwise `"0"`. */
				is_document_locked?: string | null;
				/** `"1"` if the invite is password-protected, otherwise `"0"`. */
				password_protected?: string | null;
				/** Additional attributes of the payment request. */
				pfrjson_attributes?: string | null;
				/** List of email delivery events recorded for this invite. Each object represents one event. The array is empty (`[]`) if no email events have been recorded yet. */
				email_sent_statuses?: Array<{
					/** Email delivery event status. Possible values: `sent` — email was successfully sent to the recipient; `mail_open` — email was opened by the recipient; `bounce` — email bounced, delivery failed (e.g. invalid address); `mail_click` — a link in the email was clicked by the recipient; `reminder_sent`… */
					status?: string | null;
					/** Unix timestamp when the event was recorded. */
					created_at?: number | null;
					/** Unix timestamp of the last status update. */
					last_reaction_at?: number | null;
				}> | null;
				/** `1` if the signer must create a new signature instead of reusing a saved one. Can be `null`. */
				force_new_signature?: number | null;
				/** Phone number the SMS invite was sent to. `null` for email invites. */
				signer_phone_invite?: string | null;
				/** Whether the signer can decline by signature. Can be `null`. */
				decline_by_signature?: boolean | null;
				/** Instructions shown to the signer. Can be `null`. */
				signing_instructions?: string | null;
				/** ID of the electronic consent the signer accepted. Can be `null`. */
				electronic_consent_id?: string | null;
				/** Name prefilled in the signature field. Can be `null`. */
				prefill_signature_name?: string | null;
				/** Whether ID verification is required, for example `NO`. */
				id_verification_required?: string | null;
				/** Name of the merchant account that receives the payment. */
				pfrmerchant_account_name?: string | null;
				/** ID of the payment transaction. */
				pfrpayment_transaction_id?: string | null;
				/** `1` if the signer must accept the electronic consent before signing, otherwise `0`. */
				electronic_consent_required?: number | null;
				/** Name the signer must use in the signature. Can be `null`. */
				required_preset_signature_name?: string | null;
				/** Whether a Stripe ACH bank account is connected for the payment request. */
				stripe_ach_bank_account_present?: string | null;
				/** Whether the Stripe ACH bank account is verified. */
				stripe_ach_bank_account_verified?: string | null;
			}> | null;
			/** Whether the document group template has merged status: `true` if merged, `false` if not. Document groups and document group templates only. */
			own_as_merged?: boolean | null;
			/** Unix timestamp of when the entity was last used. A string for documents and templates, an integer for document groups and document group templates. */
			recently_used?: SignNowJsonValue | null;
			/** List of approver roles defined for the document. Documents and templates only. */
			approver_roles?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of notary invites on the document. Documents and templates only. */
			notary_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** Identifier of the user who owns the source document. Can be `null`. Documents and templates only. */
			origin_user_id?: string | null;
			/** Whether the documents in the group are signed as one merged document. Document groups and document group templates only. */
			sign_as_merged?: boolean | null;
			/** Invite routing configuration, including signer order, `cc` recipients, and invite link instructions. Documents and templates only. */
			routing_details?: Array<{
				/** Email addresses that receive a copy of the completed document. */
				cc?: Array<Record<string, SignNowJsonValue>> | null;
				/** ID of the routing details record. */
				id?: string | null;
				/** Signer roles and their invite settings. */
				data?: Array<{
					/** Name of the role. */
					name?: string | null;
					/** ID of the role. */
					role_id?: string | null;
					/** Whether the recipient can reassign the invite. */
					reassign?: boolean | null;
					/** Reminder settings for the invite. */
					reminder?: {
						/** Days after the invite is sent to send the first reminder. `0` means no reminder. */
						remind_after?: number | null;
						/** Days before expiration to send a reminder. `0` means no reminder. */
						remind_before?: number | null;
						/** Interval in days between repeated reminders. `0` means no repeat. */
						remind_repeat?: number | null;
					} | null;
					/** Additional attributes of the role. */
					attributes?: Array<Record<string, SignNowJsonValue>> | null;
					/** `true` if the document owner is the recipient for this role. */
					inviter_role?: boolean | null;
					/** Phone number for SMS delivery. Can be `null`. */
					phone_invite?: string | null;
					/** Default email address of the recipient for this role. Empty if not set. */
					default_email?: string | null;
					/** How the invite is delivered. Possible values: `email`, `sms`. */
					delivery_type?: string | null;
					/** Position of the role in the signing order. */
					signing_order?: number | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** Whether the recipient can decline by signature. */
					decline_by_signature?: boolean | null;
				}> | null;
				/** Steps after which `cc` recipients are notified. */
				cc_step?: Array<Record<string, SignNowJsonValue>> | null;
				/** Unix timestamp of when the routing details were created, as a string. */
				created?: string | null;
				/** Unix timestamp of the last update, as a string. */
				updated?: string | null;
				/** Viewer roles and their invite settings. Empty if the document has no viewers. */
				viewers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Approver roles and their invite settings. Empty if the document has no approvers. */
				approvers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Additional routing attributes. Can be `null`. */
				attributes?: Record<string, SignNowJsonValue> | null;
				/** Instructions shown with the invite link. Can be `null`. */
				invite_link_instructions?: string | null;
			}> | null;
			/** List of field validation rules. Documents and templates only. */
			field_validators?: Array<{
				/** ID of the validator. */
				id?: string | null;
				/** Name of the validator. */
				name?: string | null;
				/** Scope of the validator. `system` for built-in validators. */
				scope?: string | null;
				/** Description of the expected value. */
				description?: string | null;
				/** Message shown when the value does not match. */
				error_message?: string | null;
				/** Regular expression the value must match. */
				regex_expression?: string | null;
				/** Display settings of the validator in the SignNow web app. */
				display_json_attributes?: {
					/** Whether the validator is shown in the common list. */
					common?: boolean | null;
					/** Whether the validator is disabled. */
					disabled?: boolean | null;
					/** Localization key of the validator. */
					web_locale_key?: string | null;
					/** Short name shown in the web app. */
					web_short_name?: string | null;
					/** Description shown in the web app. */
					web_description?: string | null;
					/** Order of the validator in the date and time list. */
					date_time_field_order?: number | null;
				} | null;
			}> | null;
			/** Freeform invite actions. Document groups and document group templates only. */
			freeform_actions?: Array<{
				/** ID of the action. */
				id?: string | null;
				/** Email address of the recipient. */
				email?: string | null;
				/** Status of the action. */
				status?: string | null;
				/** Unix timestamp of when the action was created. */
				created?: number | null;
				/** ID of the recipient. */
				user_id?: string | null;
				/** ID of the document. */
				document_id?: string | null;
				/** Delivery statuses of the invite email. */
				email_sent_statuses?: Array<{
					/** Delivery status, for example `sent`. */
					status?: string | null;
					/** Unix timestamp of when the status was first recorded. */
					created_at?: number | null;
					/** Unix timestamp of the latest status update. */
					last_reaction_at?: number | null;
				}> | null;
			}> | null;
			/** Scheduled invite configuration. Can be `null` if no invite is scheduled. Documents and templates only. */
			scheduled_invite?: Record<string, SignNowJsonValue> | null;
			/** Original filename of the uploaded document. Documents and templates only. */
			original_filename?: string | null;
			/** ID of the freeform invite. Can be `null`. Document groups and document group templates only. */
			freeform_invite_id?: string | null;
			/** Identifier of the source document if this document was created as a copy. Can be `null`. Documents and templates only. */
			origin_document_id?: string | null;
			/** Document group information if this document belongs to a group. Documents and templates only. */
			document_group_info?: {
				/** State of the document group, for example `created` or `pending`. `null` if the document is not in a group. */
				state?: string | null;
				/** ID of the document group invite. `null` if no invite has been sent. */
				invite_id?: string | null;
				/** Status of the document group invite. `null` if no invite has been sent. */
				invite_status?: string | null;
				/** `true` if the documents in the group are signed as a single merged document. */
				sign_as_merged?: boolean | null;
				/** Freeform invite sent for the document group. */
				freeform_invite?: {
					/** ID of the freeform invite. `null` if no freeform invite has been sent. */
					id?: string | null;
				} | null;
				/** ID of the document group. `null` if the document is not in a group. */
				document_group_id?: string | null;
				/** Number of documents in the document group. `0` if the document is not in a group. */
				doc_count_in_group?: number | null;
				/** Name of the document group. `null` if the document is not in a group. */
				document_group_name?: string | null;
			} | null;
			/** Name of the document group or document group template. Document groups and document group templates only. */
			document_group_name?: string | null;
			/** List of enumeration options for dropdown fields. Documents and templates only. */
			enumeration_options?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of viewer field invites for the document. Documents and templates only. */
			viewer_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of approver field invites for the document. Documents and templates only. */
			approver_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** Email action to perform when the group is completed. Can be `null`. Document groups and document group templates only. */
			email_action_on_complete?: string | null;
			/** Active document group templates that include this document. Empty if the document isn't part of any document group template. */
			document_group_template_info?: Array<{
				/** Always `0` in this response. To check whether a document group template is shared with a team, use [`GET /document/{document_id}`](/docs/document/operations/get-document). */
				shared?: number | null;
				/** Whether the document group template has merged status: `true` if the template is merged, `false` if not. */
				own_as_merged?: boolean | null;
				/** ID of the document group template. */
				document_group_template_id?: string | null;
				/** Name of the document group template. */
				document_group_template_name?: string | null;
			}> | null;
			/** Organization-level settings that apply to the document's originator. Each item has a `setting` name and its `value`. */
			originator_organization_settings?: Array<{
				/** Value of the setting, as a string. */
				value?: string | null;
				/** Name of the organization setting. */
				setting?: string | null;
			}> | null;
		}> | null;
		/** ID of the parent folder. */
		parent_id?: string | null;
		/** Name of the team. Team folders only. */
		team_name?: string | null;
		/** Type of the team. Team folders only. */
		team_type?: string | null;
		/** Whether the folder is a system folder, such as `Documents` or `Templates`. */
		system_folder?: boolean | null;
		/** Total number of documents in the folder, across all pages. */
		total_documents?: number | null;
	};
	'import.documentTemplates.create': Array<{
		/** Size of the template file, in bytes. `null` if the import failed. */
		file_size?: number | null;
		/** ID of the imported template. `null` if the import failed. */
		document_id?: string | null;
		/** Name of the template. */
		document_name?: string | null;
		/** Error that stopped the template from being imported. Returned only if the import failed. */
		processing_error?: string | null;
	}>;
	'invites.cancel': {
		/** ID of the cancelled freeform invite. */
		id?: string | null;
	};
	'link.create': {
		/** Signing link to the document for registered users. */
		url?: string | null;
		/** URL of the QR code of the signing link. */
		url_qrcode?: string | null;
		/** Signing link to the document for users without a SignNow account. */
		url_no_signup?: string | null;
		/** URL of the QR code of the signing link for users without a SignNow account. */
		url_no_signup_qrcode?: string | null;
	};
	'merchantAccounts.create': {
		/** Connected merchant account. */
		data?: {
			/** ID of the merchant account. */
			id?: string | null;
		} | null;
	};
	'merchantAccounts.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'merchantAccounts.get': {
		/** Personal merchant account. */
		data?: {
			/** ID of the merchant account. */
			id?: string | null;
			/** `true` if the merchant account is active. */
			active?: boolean | null;
			/** Unix timestamp of when the merchant account was connected. */
			created?: number | null;
			/** Unix timestamp of the last update of the merchant account. */
			updated?: number | null;
			/** Currency of payments, in ISO 4217 format. */
			currency?: string | null;
			/** Secret key of the Stripe account, masked. */
			secure_key?: string | null;
			/** Owner type of the merchant account. `user` for a personal account. */
			entity_type?: string | null;
			/** Name of the currency. */
			currency_name?: string | null;
			/** Payment provider of the merchant account, for example `Stripe`. */
			merchant_type?: string | null;
			/** Publishable key of the Stripe account, masked. */
			publishable_key?: string | null;
			/** `true` if the Stripe ACH payment form is shown to the recipient. */
			display_ach_form?: boolean | null;
			/** Name of the merchant account. */
			merchant_account_name?: string | null;
			/** `true` if the Stripe credit card form is shown to the recipient. */
			display_credit_card_form?: boolean | null;
		} | null;
	};
	'organizations.activity.get': {
		/** Activity statistics of the organization for the requested period. */
		data?: {
			/** Number of users who sent documents. */
			senders?: number | null;
			/** Number of signers. */
			signers?: number | null;
			/** Number of documents created. */
			documents?: number | null;
			/** Number of recipients. */
			recipients?: number | null;
			/** Number of active users. */
			active_users?: number | null;
			/** Number of documents sent for signing. */
			sent_documents?: number | null;
			/** Number of signed documents. */
			signed_documents?: number | null;
			/** Average time to complete a document, in `H:M:S` format. */
			average_complete_time?: string | null;
		} | null;
	};
	'organizations.admins.create': {
		/** User added as an admin or moderator. */
		data?: {
			/** ID of the user. */
			id?: string | null;
			/** Type of the user: `admin` or `moderator`. */
			type?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Status of the invite. `pending` until the user accepts it. */
			status?: string | null;
		} | null;
	};
	'organizations.admins.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.admins.list': {
		/** Admins and moderators of the organization. */
		data?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Type of the user: `admin` or `moderator`. */
			type?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Status of the user in the organization, for example `active`. */
			status?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** Subscription of the user. */
			subscription?: {
				/** Type of the subscription, for example `seat` or `self-paid`. */
				type?: string | null;
				/** Status of the subscription, for example `active`. */
				status?: string | null;
			} | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.admins.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.adminsAccept.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.adminsDecline.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.allowedTeamAdmins.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.allowedTeamAdmins.get': {
		/** Users allowed to be team admins in the organization. */
		data?: Array<{
			/** Email address of the user. */
			email?: string | null;
			/** `true` if the user is currently allowed to be a team admin. */
			active?: boolean | null;
			/** Unix timestamp of when the user was added to the list. */
			created?: number | null;
			/** Unix timestamp of the last update. */
			updated?: number | null;
			/** ID of the user. */
			user_id?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.allowedTeamAdmins.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brand.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brand.get': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Level the brand is assigned at, for example `application` or `organization`. With `use_hierarchy=true`, shows which level the returned brand came from. */
			level?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'organizations.brand.update': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.brands.create': {
		/** Response data. */
		data?: {
			/** ID of the created brand. Use it to add brand resources and to assign the brand to the organization. */
			id?: string | null;
		} | null;
	};
	'organizations.brands.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brands.getOrganizationBrand': {
		/** Brand. An empty array when no brand is assigned. */
		data?: {
			/** URL of the brand. */
			link?: string | null;
			/** Title of the brand. */
			title?: string | null;
			/** Brand resources, keyed by resource name: `general`, `editor`, `send-invite`, `logo`, `email-general`, `email-invite`, `email-invite-reminder`, `email-invite-reassign`, `email-invite-approver`, `sms-invite`. Only resources set for the brand are returned. */
			resources?: {
				[key: string]: {
					/** Settings of the resource. The fields depend on the resource type. */
					data?: Record<string, SignNowJsonValue> | null;
					/** URL of the resource. */
					link?: string | null;
				};
			} | null;
			/** ID of the brand. */
			unique_id?: string | null;
			/** Owner of the brand: `user` or `organization`. */
			owner_type?: string | null;
		} | null;
	};
	'organizations.brands.getOrganizationBrands': {
		/** List of organization brands. */
		data?: Array<{
			/** Link to retrieve the brand. */
			link?: string | null;
			/** Brand name. */
			title?: string | null;
			/** Brand resources. Empty array `[]` if no resources are configured. Object with resource type keys (`general`, `editor`, `email`, `logo`, etc.) if resources exist. An empty array if the brand has no resources. */
			resources?: {
				[key: string]: {
					/** Resource data. `null` if not yet configured. */
					data?: Record<string, SignNowJsonValue> | null;
					/** Link to retrieve the resource. */
					link?: string | null;
				};
			} | null;
			/** Brand unique ID. */
			unique_id?: string | null;
			/** Brand owner type. Allowed values: `common`, `organization`. */
			owner_type?: string | null;
		}> | null;
		/** Pagination metadata. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of brands on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of brands. */
				total?: number | null;
				/** Number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Current page number. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.brands.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEditor.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEditor.get': {
		/** Editor resource of the organization brand. */
		data?: {
			/** Settings of the fields panel on the left sidebar. Available for embedded sending, embedded editor, and FreeForm invite. */
			fields?: {
				/** Configuration of the date field in the fields panel. */
				date?: {
					/** `true` if the date field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the text field in the fields panel. */
				text?: {
					/** `true` if the text field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the email field in the fields panel. */
				email?: {
					/** `true` if the email field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the stamp field in the fields panel. */
				stamp?: {
					/** `true` if the stamp field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the formula field in the fields panel. */
				formula?: {
					/** `true` if the formula field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the checkbox field in the fields panel. */
				checkbox?: {
					/** `true` if the checkbox field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the dropdown field in the fields panel. */
				dropdown?: {
					/** `true` if the dropdown field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the fullname field in the fields panel. */
				fullname?: {
					/** `true` if the full name field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the initials field in the fields panel. */
				initials?: {
					/** `true` if the initials field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the hyperlink field in the fields panel. */
				hyperlink?: {
					/** `true` if the hyperlink field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the signature field in the fields panel. */
				signature?: {
					/** `true` if the signature field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the attachment field in the fields panel. */
				attachment?: {
					/** `true` if the attachment field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the radiobutton field in the fields panel. */
				radiobutton?: {
					/** `true` if the radio button field is shown in the fields panel. */
					visibility?: boolean | null;
				} | null;
			} | null;
			/** Configuration of the sidebar in the editor. */
			sidebar?: {
				/** Background color for a signing session sidebar in HEX color code. */
				background?: string | null;
				/** Whether the sidebar should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the toolbar in the header. Available for embedded sending and embedded editor. */
			toolbar?: {
				/** Background color of the toolbar in HEX color code. */
				background?: string | null;
				/** Whether to show the toolbar in the header. */
				visibility?: boolean | null;
			} | null;
			/** Settings object that contains attributes for the **More Actions** dropdown button. */
			settings?: {
				/** `true` if the **More Actions** button is shown. */
				visibility?: boolean | null;
			} | null;
			/** Text on the authentication page for invites protected by a password, a phone call, or an SMS. */
			'auth-page'?: {
				/** Text prompting the signer to enter the password. */
				'check-pin'?: {
					/** Text for phone/SMS-protected invites. */
					phone?: {
						/** Text displayed for phone/SMS-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							/** Text in English. */
							en?: string | null;
							/** Text in Spanish. */
							es?: string | null;
							/** Text in French. */
							fr?: string | null;
						} | null;
					} | null;
					/** Text for password-protected invites. */
					password?: {
						/** Text displayed for password-protected invites. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
						'body-text'?: {
							/** Text in English. */
							en?: string | null;
							/** Text in Spanish. */
							es?: string | null;
							/** Text in French. */
							fr?: string | null;
						} | null;
					} | null;
				} | null;
				/** Header text displayed to the signer on the authentication page. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'header-text'?: {
					/** Header text in English. */
					en?: string | null;
					/** Header text in Spanish. */
					es?: string | null;
					/** Header text in French. */
					fr?: string | null;
				} | null;
				/** Text with instructions for obtaining a password via voice call or SMS. Displayed only for phone/SMS-protected invites. */
				'request-pin'?: {
					/** Text displayed to the signer with instructions for obtaining a password. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
				} | null;
			} | null;
			/** Navigation object that contains attributes for the navigation elements. */
			navigation?: {
				/** Enable/disable the Navigation elements. Possible values: `true`, `false`. */
				visibility?: boolean | null;
			} | null;
			/** Sender contact details shown to the signer, and their visibility. */
			'sender-info'?: {
				/** Whether the **Contact Sender** option on the **More Actions** menu should be visible or not. */
				visibility?: boolean | null;
				/** The name of the sender that should appear if a signer clicks **Contact Sender**. */
				'contact-name'?: string | null;
				/** The email of the sender that should appear if a signer clicks **Contact Sender**. */
				'contact-email'?: string | null;
			} | null;
			/** Object that defines the visibility and text for the closing options. */
			'close-button'?: {
				/** Text for the closing options in the signing session, embedded sending, and embedded editor modes. */
				title?: {
					/** Text of the **Save and Close** button in the editor. Available for the embedded editor and embedded sending modes. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					editor?: {
						/** Button title in English. */
						en?: string | null;
						/** Button title in Spanish. */
						es?: string | null;
						/** Button title in French. */
						fr?: string | null;
					} | null;
					/** Text of the **Save Progress and Finish Later** option during the signing session. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					signing?: {
						/** Text in English for signing session. */
						en?: string | null;
						/** Text in Spanish for signing session. */
						es?: string | null;
						/** Text in French for signing session. */
						fr?: string | null;
					} | null;
				} | null;
				/** Whether the **Close** button (in the header in view mode) or **Save progress and Finish Later** option (in the **More Actions** menu during the signing session) should be visible. */
				visibility?: boolean | null;
			} | null;
			/** Progress bar object that contains attributes for the progress bar elements. */
			'progress-bar'?: {
				/** Default color of the progress bar. */
				'default-color'?: string | null;
				/** Progress bar color when the signer has completed the invite to sign. */
				'completed-color'?: string | null;
			} | null;
			/** Configuration of the support chat in the editor. */
			'support-chat'?: {
				/** Whether the support chat icon should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Accessibility object that contains attributes for the accessibility button. */
			accessibility?: {
				/** Text color for the Accessibility button in hex color code. */
				color?: string | null;
				/** Border color for the Accessibility button in hex color code. */
				border?: string | null;
				/** Whether to enable or disable the accessibility mode. By default accessibility is off. */
				enabled?: boolean | null;
				/** Background color for the Accessibility button in hex color code. */
				background?: string | null;
				/** Whether to show or hide the accessibility option in the **More Actions** menu. */
				visibility?: boolean | null;
				/** Hover over text button color in hex color code. */
				'hover-color'?: string | null;
				/** Text button color in hex color code when active. */
				'active-color'?: string | null;
				/** Hover over border button color in hex color code. */
				'hover-border'?: string | null;
				/** Border button color in hex color code when active. */
				'active-border'?: string | null;
				/** Hover over background button color in hex color code. */
				'hover-background'?: string | null;
				/** Background button color in hex color code when active. */
				'active-background'?: string | null;
			} | null;
			/** Page that opens after a document is signed or declined. */
			'complete-page'?: {
				/** Text that appears on the page after a signer confirms declining a document. */
				decline?: {
					/** Body text of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
					/** Header of the page shown after a signer declines a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						/** Header text in English. */
						en?: string | null;
						/** Header text in Spanish. */
						es?: string | null;
						/** Header text in French. */
						fr?: string | null;
					} | null;
				} | null;
				/** Text that appears on the page after a signer completes a document. */
				success?: {
					/** Body text of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'body-text'?: {
						/** Text in English. */
						en?: string | null;
						/** Text in Spanish. */
						es?: string | null;
						/** Text in French. */
						fr?: string | null;
					} | null;
					/** Header of the page shown after a signer completes a document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
					'header-text'?: {
						/** Header text in English. */
						en?: string | null;
						/** Header text in Spanish. */
						es?: string | null;
						/** Header text in French. */
						fr?: string | null;
					} | null;
				} | null;
				/** Configuration of the registration option on the completion page. */
				registration?: {
					/** Whether the registration button on the completion page should be visible or not for new users. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the download button on the completion page. */
				'button-download'?: {
					/** Whether the button to download a document on the completion page should be visible or not. */
					visibility?: boolean | null;
				} | null;
				/** Configuration of the button that takes the signer to SignNow from the completion page. */
				'button-to-signnow'?: {
					/** Whether the button with a link to signNow on the completion page should be visible or not. */
					visibility?: boolean | null;
				} | null;
			} | null;
			/** Configuration of the document name. Available for embedded signing, embedded sending (in the editor), embedded editor, FreeForm invite, and embedded view. */
			'document-name'?: {
				/** Whether to show the document name in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the left-side editing tools panel. Available for embedded sending, embedded editor, and FreeForm invite. */
			'editing-tools'?: {
				/** Background color of the editing tools panel in HEX color code. */
				background?: string | null;
			} | null;
			/** Configuration of the decline option available to the recipient. */
			'decline-button'?: {
				/** Whether the **Decline** option should be visible in the **More Actions** menu. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Default fields** tab. Available for embedded sending and embedded editor. */
			'default-fields'?: {
				/** Whether to show the Default fields tab in the left sidebar. When set to `false`, the Custom fields tab becomes the only tab and the Default / Custom fields tab switcher disappears. The default value is `true`. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Element settings** in the right sidebar, where users customize field settings. Available for embedded sending and embedded editor. */
			'field-settings'?: {
				/** Whether to show the Element settings button on the right side of the header. The default value is true. */
				visibility?: boolean | null;
			} | null;
			/** Default zoom level of document pages in the editor. */
			'page-dimension'?: {
				/** The dimension of the signing session page when it is opened in percents. */
				percent?: number | null;
			} | null;
			/** Configuration of the **Open Preview** button in the toolbar. Available for embedded sending and embedded editor. */
			'preview-button'?: {
				/** Whether to show the Open Preview button in the toolbar. */
				visibility?: boolean | null;
			} | null;
			/** Footer shown to the signer after all required fields are completed. */
			'complete-footer'?: {
				/** Whether the footer about completion of all the required fields should be visible or not. */
				visibility?: boolean | null;
				/** Text of the footer shown after all required fields are completed. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'custom-text'?: {
					/** Footer text in English. */
					en?: string | null;
					/** Footer text in Spanish. */
					es?: string | null;
					/** Footer text in French. */
					fr?: string | null;
				} | null;
			} | null;
			/** Configuration of the **Continue** button. Available for embedded sending. */
			'continue-button'?: {
				/** Whether to show the Continue button in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the download option for the recipient. */
			'download-button'?: {
				/** Defines the visibility of the **Download** and **History** buttons during the signing session and **Download**, **Download With History** and **Document History** buttons in view mode. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the request payment option in the editor. Available for embedded sending and embedded editor. */
			'request-payment'?: {
				/** `true` if the payment request option is shown. */
				visibility?: boolean | null;
			} | null;
			/** Settings configured for the signing experience. */
			'signing-settings'?: {
				/** Whether to guide signers through required fields only. `true` - the **Go Through Required Fields** checkbox is checked in **More Actions**; the signer will be guided only through required fields; `false` – the **Go Through Required Fields** checkbox is not checked in **More Actions**; the signer… */
				'guide-signers-only-through-required-fields'?: boolean | null;
				/** Whether to offer a signer to automatically apply signature and initials to all corresponding empty fields in a document after filling out the first field. `true` – the signer will be prompted to automatically fill all empty signature and initials fields after completing the first one; `false` –… */
				'auto-apply-signatures-and-initials-to-document-fields'?:
					| boolean
					| null;
			} | null;
			/** Configuration of the **Manage Recipients** link. Available for embedded sending and embedded editor. */
			'manage-recipients'?: {
				/** Whether to show the Manage Recipients link. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the steps progress bar. Available for embedded sending and embedded editor. */
			'step-progress-bar'?: {
				/** Whether to show the steps progress bar in the header. */
				visibility?: boolean | null;
			} | null;
			/** Configuration of the **Thumbnails** button in the toolbar. Available for embedded sending and embedded editor. */
			'thumbnails-button'?: {
				/** Whether to show the Thumbnails button in the toolbar. */
				visibility?: boolean | null;
			} | null;
			/** Message in the pop-up that appears when a signer clicks the **Decline** button. The signer needs to confirm declining the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
			'decline-invite-text'?: {
				/** Decline confirmation message in English. */
				en?: string | null;
				/** Decline confirmation message in Spanish. */
				es?: string | null;
				/** Decline confirmation message in French. */
				fr?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEditor.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailGeneral.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailGeneral.get': {
		/** General resource of the brand. */
		data?: {
			/** CCD section of the invite emails. */
			ccd?: {
				/** Whether or not to show the list of CCD emails in the invite emails. */
				visibility?: boolean | null;
			} | null;
			/** Logo object in the email. */
			logo?: {
				/** Logo position on the page. Possible values: left, middle, right. */
				position?: string | null;
			} | null;
			/** **View Document** button object. */
			buttons?: {
				/** **View Document** button text color in HEX color code. */
				color?: string | null;
				/** **View Document** button background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Email address that will be prefilled in the to field when user clicks the **Contact Sender** button and an email service opens. */
			sender_email?: string | null;
			/** Contact sender section of the emails. */
			contact_sender?: {
				/** Whether or not to show the Contact Sender section in the emails. */
				visibility?: boolean | null;
			} | null;
			/** **Contact Sender** button object. */
			secondary_buttons?: {
				/** **Contact Sender** button text color in HEX color code. */
				color?: string | null;
				/** **Contact Sender** button background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Whether or not to show links to SignNow mobile apps. */
			signnow_references?: boolean | null;
			/** When a signer completes a document, whether to show or hide an image instruction on how to download the completed document. */
			hide_download_image?: boolean | null;
		} | null;
	};
	'organizations.brandsResourcesEmailGeneral.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInvite.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInvite.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEmailInvite.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteCanceled.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteCanceled.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEmailInviteCanceled.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteCompleted.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteCompleted.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEmailInviteCompleted.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteReassign.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteReassign.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
				/** Text that tells the new signer the invite was forwarded to them by the previous signer. */
				forward_message?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEmailInviteReassign.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteReminder.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesEmailInviteReminder.get': {
		/** Email branding by language. Keys are language codes: `en`, `es`, `fr`. */
		data?: {
			/** Email branding in English. */
			en?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in Spanish. */
			es?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
			/** Email branding in French. */
			fr?: {
				/** Sender name shown in the `From` field of the email. */
				from?: string | null;
				/** Email subject line. Can contain placeholders such as `{document_name}`. */
				subject?: string | null;
				/** Text about the invite expiration date, shown in the email footer. */
				expiration?: string | null;
				/** Header text at the top of the email body. */
				body_header?: string | null;
				/** Main message text of the email body. */
				body_message?: string | null;
				/** Additional text in the email footer. */
				footer_message?: string | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesEmailInviteReminder.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesGeneral.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesGeneral.get': {
		/** General resource of the organization brand. */
		data?: {
			/** Icons object that contains attributes for all icons in the resource. */
			icons?: {
				/** Text color in HEX color code. */
				color?: string | null;
				/** Border color in HEX color code. */
				border?: string | null;
				/** Background color in HEX color code. */
				background?: string | null;
				/** Text color in HEX color code when the button is hovered over. */
				'hover-color'?: string | null;
				/** Border color in HEX color code when the button is hovered over. */
				'hover-border'?: string | null;
				/** Background color in HEX color code when the button is hovered over. */
				'hover-background'?: string | null;
			} | null;
			/** Text object that contains attributes for texts in the resource. */
			texts?: {
				/** Text color in the HEX color code. */
				color?: string | null;
			} | null;
			/** Header object. Contains attributes for headers. */
			header?: {
				/** Background color in HEX color code. */
				background?: string | null;
			} | null;
			/** Button object that contains `primary`, `secondary`, `default`, and `dropdown` button attributes. */
			buttons?: {
				/** Default button object. */
				default?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Primary button object. */
				primary?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Dropdown button object. */
				dropdown?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
				/** Secondary button object. */
				secondary?: {
					/** Text color in HEX color code. */
					color?: string | null;
					/** Border color in HEX color code. */
					border?: string | null;
					/** Background color in HEX color code. */
					background?: string | null;
					/** Text color in HEX color code when the button is hovered over. */
					'hover-color'?: string | null;
					/** Text color in HEX color code when the button is active. */
					'active-color'?: string | null;
					/** Border color in HEX color code when the button is hovered over. */
					'hover-border'?: string | null;
					/** Border color in HEX color code when the button is active. */
					'active-border'?: string | null;
					/** Background color in HEX color code when the button is hovered over. */
					'hover-background'?: string | null;
					/** Background color in HEX color code when the button is active. */
					'active-background'?: string | null;
				} | null;
			} | null;
			/** Hyperlink colors for default, hover, and active (clicked) states. Available for embedded sending and embedded editor. */
			hyperlink?: {
				/** Default color of the hyperlink text in HEX color code. */
				color?: string | null;
				/** Color of the hyperlink text when hovered in HEX color code. */
				'hover-color'?: string | null;
				/** Color of the hyperlink text when clicked in HEX color code. */
				'active-color'?: string | null;
			} | null;
			/** Configuration of the help center menu option. */
			'help-center'?: {
				/** Whether the button with a link to signNow help center should be visible or not. */
				visibility?: boolean | null;
			} | null;
			/** Consent text that appears when a signer opens the document. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
			'consent-text'?: {
				/** Custom consent text in English that can be updated. Placeholder {sender_email} is available. */
				en?: string | null;
				/** Custom consent text in Spanish that can be updated. Placeholder {sender_email} is available. */
				es?: string | null;
				/** Custom consent text in French that can be updated. Placeholder {sender_email} is available. */
				fr?: string | null;
			} | null;
			/** Main background color in HEX color code. */
			'main-background'?: string | null;
			/** Welcome message that appears when a signer opens the document. */
			'welcome-message'?: {
				/** Welcome message text. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'body-text'?: {
					/** Text in English. */
					en?: string | null;
					/** Text in Spanish. */
					es?: string | null;
					/** Text in French. */
					fr?: string | null;
				} | null;
				/** Whether a welcome message should appear or not. */
				visibility?: boolean | null;
				/** Text displayed in the welcome message header. Localized in English (`en`), Spanish (`es`), and French (`fr`). */
				'header-text'?: {
					/** Header text in English. */
					en?: string | null;
					/** Header text in Spanish. */
					es?: string | null;
					/** Header text in French. */
					fr?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'organizations.brandsResourcesGeneral.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesLogo.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesLogo.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.brandsResourcesLogo.get': FileOutput;
	'organizations.create': {
		/** ID of the new organization. */
		id?: string | null;
	};
	'organizations.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.documents.search': {
		/** Documents that match the search filters. */
		data?: Array<{
			/** Unique identifier of the document. */
			id?: string | null;
			/** List of tags assigned to the document. */
			tags?: Array<{
				/** Name of the tag. */
				name?: string | null;
				/** Type of the tag, for example `system`. */
				type?: string | null;
			}> | null;
			/** List of line elements drawn on the document. */
			lines?: Array<Record<string, SignNowJsonValue>> | null;
			/** Email address of the document owner. */
			owner?: string | null;
			/** List of document page images with size metadata. */
			pages?: Array<{
				/** URL of the page image. */
				src?: string | null;
				/** Size of the page. */
				size?: {
					/** Width of the page, in pixels. */
					width?: number | null;
					/** Height of the page, in pixels. */
					height?: number | null;
				} | null;
			}> | null;
			/** List of signer roles defined for the document. */
			roles?: Array<{
				/** Name of the role, for example `Signer 1`. */
				name?: string | null;
				/** ID of the role. */
				unique_id?: string | null;
				/** Position of the role in the signing order. */
				signing_order?: string | null;
			}> | null;
			/** List of applied seal elements on the document. */
			seals?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of text elements added to the document. */
			texts?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of checkmark elements added to the document. */
			checks?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of fillable fields defined on the document. */
			fields?: Array<{
				/** ID of the field. */
				id?: string | null;
				/** Name of the role the field is assigned to. */
				role?: string | null;
				/** Field type, for example `text`, `signature`, or `checkbox`. */
				type?: string | null;
				/** ID of the role the field is assigned to. */
				role_id?: string | null;
				/** ID of the field. */
				field_id?: string | null;
				/** Email address of the recipient who filled in the field. `null` if not filled in. */
				fulfiller?: string | null;
				/** ID of the element that holds the field value. `null` if the field is empty. */
				element_id?: string | null;
				/** Email address of the document owner. */
				originator?: string | null;
				/** Position, size, and settings of the field. The set of keys depends on the field type. */
				json_attributes?: {
					/** Horizontal position of the field on the page, in pixels. */
					x?: number | null;
					/** Vertical position of the field on the page, in pixels. */
					y?: number | null;
					/** Name of the field. */
					name?: string | null;
					/** Width of the field, in pixels. */
					width?: number | null;
					/** Height of the field, in pixels. */
					height?: number | null;
					/** `true` if the recipient must fill in the field. */
					required?: boolean | null;
					/** Zero-based number of the page the field is on. */
					page_number?: number | null;
					/** For signature fields: the ways the recipient can add a signature, for example `type` or `draw`. */
					allowed_types?: Array<string> | null;
				} | null;
				/** ID of the field request. Use it to resend the invite with `PUT /fieldinvite/{field_request_id}/resend`. */
				field_request_id?: string | null;
				/** ID of the corresponding field in the source template. `null` if the document was not created from a template. */
				template_field_id?: null;
				/** `"1"` if the field request was canceled. `null` otherwise. */
				field_request_canceled?: null;
			}> | null;
			/** Unix timestamp when the document was created. */
			created?: string | null;
			/** List of text inserts added to the document. */
			inserts?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of the last document update. */
			updated?: string | null;
			/** Unique identifier of the document owner. */
			user_id?: string | null;
			/** List of payment requests attached to the document. */
			payments?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of document requests. */
			requests?: Array<Record<string, SignNowJsonValue>> | null;
			/** Document-level settings and feature flags. */
			settings?: { [key: string]: boolean } | null;
			/** Indicates whether the document is a template. `true` if it is a template, `false` otherwise. */
			template?: boolean | null;
			/** Identifier of the parent document. */
			parent_id?: string | null;
			/** Links to the document thumbnail images in `small`, `medium`, and `large` sizes. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** List of hyperlink elements on the document. */
			hyperlinks?: Array<Record<string, SignNowJsonValue>> | null;
			/** Display name of the document owner. */
			owner_name?: string | null;
			/** Number of pages in the document, as a string. */
			page_count?: string | null;
			/** List of applied signature elements on the document. */
			signatures?: Array<{
				/** Horizontal position of the signature on the page, in pixels. */
				x?: string | null;
				/** Vertical position of the signature on the page, in pixels. */
				y?: string | null;
				/** ID of the signature. */
				id?: string | null;
				/** Image of the signature, Base64-encoded. */
				data?: string | null;
				/** Email address of the user who added the signature. */
				email?: string | null;
				/** Width of the signature, in pixels. */
				width?: string | null;
				/** Height of the signature, in pixels. */
				height?: string | null;
				/** Unix timestamp of when the signature was added. */
				created?: string | null;
				/** Subtype of the element, for example `signature` or `initials`. */
				subtype?: string | null;
				/** ID of the user who added the signature. */
				user_id?: string | null;
				/** Zero-based number of the page the signature is on. */
				page_number?: string | null;
				/** ID of the signature request. `null` if not applicable. */
				signature_request_id?: null;
			}> | null;
			/** List of file attachments on the document. */
			attachments?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of destinations to which the document has been exported. */
			exported_to?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of third-party integrations associated with the document. */
			integrations?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of radio button groups on the document. */
			radiobuttons?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of the document version. */
			version_time?: string | null;
			/** List of viewer roles defined for the document. */
			viewer_roles?: Array<Record<string, SignNowJsonValue>> | null;
			/** Name of the document. */
			document_name?: string | null;
			/** List of signer field invites for the document. */
			field_invites?: Array<{
				/** ID of the field invite. */
				id?: string | null;
				/** Name of the recipient role. */
				role?: string | null;
				/** Email address of the signer. For an SMS invite, a generated placeholder address. */
				email?: string | null;
				/** ID of the payment request. `null` if there is no payment request. */
				pfrid?: null;
				/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
				status?: string | null;
				/** Unix timestamp of when the invite was created. */
				created?: string | null;
				/** Type of the payment request, for example `fixed`. `null` if there is no payment request. */
				pfrtype?: null;
				/** ID of the recipient role. */
				role_id?: string | null;
				/** Unix timestamp of the last update of the invite. */
				updated?: string | null;
				/** Decline details. Empty if the signer has not declined. */
				declined?: Array<Record<string, SignNowJsonValue>> | null;
				/** `"1"` if the signer can reassign the invite, otherwise `"0"`. */
				reassign?: string | null;
				/** `"1"` if reminders are enabled for the invite, otherwise `"0"`. */
				reminder?: string | null;
				/** Amount of the payment request. `null` if there is no payment request. */
				pframount?: null;
				/** Status of the payment request. `null` if there is no payment request. */
				pfrstatus?: null;
				/** Unix timestamp of when the payment request was created. `null` if there is no payment request. */
				pfrcreated?: null;
				/** ID verification status of the signer, for example `UNVERIFIED`. */
				id_verified?: string | null;
				/** `true` if the invite is an embedded invite. */
				is_embedded?: boolean | null;
				/** URL the signer is redirected to after signing. */
				redirect_uri?: null;
				/** How the invite is delivered: `email` or `sms`. */
				delivery_type?: string | null;
				/** Type of the invite password. Empty if no password is set. */
				password_type?: string | null;
				/** Email delivery events of the invite. Each object is one event. */
				email_statuses?: Array<Record<string, SignNowJsonValue>> | null;
				/** ID of the merchant account. `null` if there is no payment request. */
				pfrmerchant_id?: null;
				/** ID of the signer user. */
				signer_user_id?: string | null;
				/** Embedded signer details. Empty if the invite is not embedded. */
				embedded_signer?: Array<Record<string, SignNowJsonValue>> | null;
				/** Unix timestamp of when the invite expires. */
				expiration_time?: string | null;
				/** `"1"` if the signer has saved a draft, otherwise `"0"`. */
				is_draft_exists?: string | null;
				/** Method used to deliver the invite password. Empty if no password is set. */
				password_method?: string | null;
				/** Payment request attached to the invite. `null` if there is none. */
				payment_request?: null;
				/** `true` if the recipient declined the invite. */
				is_full_declined?: boolean | null;
				/** Currency of the payment request. `null` if there is no payment request. */
				pfrcurrency_name?: null;
				/** Type of the merchant account, for example `Stripe`. `null` if there is no payment request. */
				pfrmerchant_type?: null;
				/** `"1"` if the document is locked for this signer, otherwise `"0"`. */
				is_document_locked?: string | null;
				/** `"1"` if the invite is password-protected, otherwise `"0"`. */
				password_protected?: string | null;
				/** Additional attributes of the payment request. `null` if there is no payment request. */
				pfrjson_attributes?: null;
				/** `1` if the signer must create a new signature instead of reusing a saved one. `null` if not set. */
				force_new_signature?: null;
				/** Phone number the SMS invite was sent to. `null` for email invites. */
				signer_phone_invite?: null;
				/** `"1"` if the signer can decline the invite, otherwise `"0"`. `null` if not set. */
				decline_by_signature?: string | null;
				/** Instructions shown to the signer. `null` if not set. */
				signing_instructions?: null;
				/** ID of the electronic consent the signer accepted. `null` if not accepted. */
				electronic_consent_id?: string | null;
				/** Name prefilled in the signature field. `null` if not set. */
				prefill_signature_name?: null;
				/** Whether ID verification is required, for example `NO`. */
				id_verification_required?: string | null;
				/** Name of the merchant account that receives the payment. `null` if there is no payment request. */
				pfrmerchant_account_name?: null;
				/** ID of the payment transaction. `null` until the payment is made. */
				pfrpayment_transaction_id?: null;
				/** `1` if the signer must accept the electronic consent before signing, otherwise `0`. */
				electronic_consent_required?: number | null;
				/** Name the signer must use in the signature. `null` if not set. */
				required_preset_signature_name?: null;
				/** `"1"` if a Stripe ACH bank account is connected for the payment request, otherwise `"0"`. */
				stripe_ach_bank_account_present?: string | null;
				/** `"1"` if the Stripe ACH bank account is verified, otherwise `"0"`. */
				stripe_ach_bank_account_verified?: string | null;
			}> | null;
			/** List of notary invites on the document. */
			notary_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** Identifier of the user who owns the source document. Can be `null`. */
			origin_user_id?: null;
			/** URL reference to the document originator's logo. */
			originator_logo?: string | null;
			/** Invite routing configuration, including signer order, `cc` recipients, and invite link instructions. */
			routing_details?: Array<{
				/** Email addresses that receive a copy of the completed document. */
				cc?: Array<Record<string, SignNowJsonValue>> | null;
				/** ID of the routing details. */
				id?: string | null;
				/** Signer roles and their invite settings. */
				data?: Array<{
					/** Name of the role. */
					name?: string | null;
					/** ID of the role. */
					role_id?: string | null;
					/** `true` if the document owner is the recipient for this role. */
					inviter_role?: boolean | null;
					/** Default email address of the recipient for this role. Empty if not set. */
					default_email?: string | null;
					/** How the invite is delivered: `email` or `sms`. */
					delivery_type?: string | null;
					/** Position of the role in the signing order. */
					signing_order?: number | null;
				}> | null;
				/** Steps after which CC recipients are notified. */
				cc_step?: Array<Record<string, SignNowJsonValue>> | null;
				/** Unix timestamp of when the routing details were created. */
				created?: string | null;
				/** Unix timestamp of the last update of the routing details. */
				updated?: string | null;
				/** Viewer roles and their invite settings. Empty if there are no viewers. */
				viewers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Instructions shown with the invite link. Empty if not set. */
				invite_link_instructions?: null;
			}> | null;
			/** List of field validation rules. */
			field_validators?: Array<Record<string, SignNowJsonValue>> | null;
			/** Original filename of the uploaded document. */
			original_filename?: string | null;
			/** Identifier of the source document if this document was created as a copy. Can be `null`. */
			origin_document_id?: null;
			/** Document group information if this document belongs to a group. */
			document_group_info?: {
				/** ID of the document group invite. `null` if no invite has been sent. */
				invite_id?: null;
				/** Status of the document group invite. `null` if no invite has been sent. */
				invite_status?: null;
				/** `true` if the documents in the group are signed as one merged document. */
				sign_as_merged?: boolean | null;
				/** ID of the document group. `null` if the document is not in a group. */
				document_group_id?: null;
				/** Number of documents in the document group. `0` if the document is not in a group. */
				doc_count_in_group?: number | null;
				/** Name of the document group. `null` if the document is not in a group. */
				document_group_name?: null;
			} | null;
			/** List of enumeration options for dropdown fields. */
			enumeration_options?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of viewer field invites for the document. */
			viewer_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** Settings applied to the signing session, such as `welcome_message`. */
			signing_session_settings?: {
				/** Welcome message shown at the start of the signing session. `null` if not set. */
				welcome_message?: null;
			} | null;
			/** Active document group templates that include this document. Empty if the document isn't part of any document group template. */
			document_group_template_info?: Array<
				Record<string, SignNowJsonValue>
			> | null;
			/** Organization-level settings that apply to the document's originator. Each item has a `setting` name and its `value`. */
			originator_organization_settings?: Array<{
				/** Value of the setting, as a string. */
				value?: string | null;
				/** Name of the setting. */
				setting?: string | null;
			}> | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.get': {
		/** Organizations in which the user is an admin or moderator. */
		data?: Array<{
			/** ID of the organization. */
			id?: string | null;
			/** Logo of the organization. `null` if no logo is set. */
			logo?: SignNowJsonValue | null;
			/** Name of the organization. */
			name?: string | null;
			/** `true` if the organization is active. */
			active?: boolean | null;
			/** `true` if the organization has an admin. */
			has_admin?: boolean | null;
			/** ID of the user who created the organization. */
			creator_id?: string | null;
			/** Membership of the current user in the organization. */
			membership?: Array<{
				/** Role of the current user in the organization. */
				role?: {
					/** Name of the role, for example `admin`. */
					name?: string | null;
					/** ID of the role. */
					unique_id?: string | null;
					/** Permissions of the role. */
					capabilities?: {
						/** `true` if the role can edit documents. */
						edit?: boolean | null;
						/** `true` if the role can send documents for signing. */
						send?: boolean | null;
						/** `true` if the role can view documents. */
						view?: boolean | null;
						/** `true` if the role can request to invite users. */
						invite_request?: boolean | null;
						/** `true` if the role can manage documents of other members. */
						documents_manage?: boolean | null;
						/** `true` if the role can create workspaces. */
						workspace_create?: boolean | null;
						/** `true` if the role can manage workspace users. */
						workspace_users_manage?: boolean | null;
						/** `true` if the role can manage workspace settings. */
						workspace_settings_manage?: boolean | null;
					} | null;
				} | null;
				/** Membership type of the current user, for example `admin`. */
				type?: string | null;
				/** Status of the membership, for example `active`. */
				status?: string | null;
				/** User who invited the current user to the organization. */
				invited_by?: {
					/** ID of the user who sent the invite. */
					id?: string | null;
					/** Email address of the user who sent the invite. */
					email?: string | null;
				} | null;
			}> | null;
			/** `true` if the organization is a workspace. */
			is_workspace?: boolean | null;
			/** `true` if the organization is the default workspace of the user. */
			is_default_workspace?: boolean | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.logo.create':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.logo.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.members.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.members.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.members.list': {
		/** Members of the organization. */
		data?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Email address of the user. */
			email?: string | null;
			/** Ban status of the member. `null` if the member is not banned. */
			banned?: string | null;
			/** Status of the user in the organization, for example `active`. */
			status?: string | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** Details of the last login of the member. */
			last_login?: {
				/** IP address the member logged in from. */
				ip?: string | null;
				/** Unix timestamp of when the login record was created. */
				created_at?: number | null;
				/** Unix timestamp of the last login. */
				last_login?: number | null;
				/** User agent of the browser or client used to log in. */
				user_agent?: string | null;
				/** Application the member logged in to. */
				application?: string | null;
			} | null;
			/** Subscription of the user. */
			subscription?: {
				/** Type of the subscription, for example `seat` or `self-paid`. */
				type?: string | null;
				/** Status of the subscription, for example `active`. */
				status?: string | null;
			} | null;
			/** Access rights of the member. `null` if not set. */
			access_rights?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.membersAccept.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.membersDecline.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.membersLastLogins.export':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.membersLastLogins.get': {
		/** Last logins of the organization members. */
		data?: Array<{
			/** IP address the member logged in from. */
			ip?: string | null;
			/** Email address of the member. */
			email?: string | null;
			/** ID of the member. */
			user_id?: string | null;
			/** Unix timestamp of when the login record was created. */
			created_at?: number | null;
			/** Unix timestamp of the last login. */
			last_login?: number | null;
			/** User agent of the browser or client used to log in. */
			user_agent?: string | null;
			/** Application the member logged in to. */
			application?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.merchantaccount.create': {
		/** ID of the merchant account. */
		id?: string | null;
	};
	'organizations.merchantaccount.delete': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'organizations.merchantaccount.get': {
		/** ID of the merchant account. */
		id?: string | null;
		/** Currency of payments, in ISO 4217 format. */
		currency?: string | null;
		/** Secret key of the Stripe account, masked. */
		secure_key?: string | null;
		/** Name of the merchant account. */
		account_name?: string | null;
		/** Name of the currency. */
		currency_name?: string | null;
		/** Payment provider of the merchant account, for example `Stripe`. */
		merchant_type?: string | null;
		/** Publishable key of the Stripe account, masked. */
		publishable_key?: string | null;
		/** `true` if the Stripe ACH payment form is shown to the recipient. */
		display_ach_form?: boolean | null;
		/** Payment provider of the merchant account, for example `Stripe`. */
		merchant_account_id?: string | null;
		/** `true` if the Stripe credit card form is shown to the recipient. */
		display_credit_card_form?: boolean | null;
	};
	'organizations.move':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.settings.get': {
		/** Settings of the organization. */
		data?: Array<{
			/** Current value of the setting, as a string. `null` if not set. */
			value?: string | null;
			/** Unix timestamp of when the setting was created. */
			created?: number | null;
			/** Name of the setting. */
			setting?: string | null;
			/** Unix timestamp of the last update of the setting. */
			updated?: number | null;
			/** Default value of the setting, as a string. */
			default_value?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'organizations.settings.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.usersActivity.export':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.usersActivity.get': {
		/** Activity statistics of each member for the requested period. */
		data?: Array<{
			/** ID of the member. */
			id?: string | null;
			/** Email address of the member. */
			email?: string | null;
			/** Number of signers the member invited. */
			signers?: number | null;
			/** Number of documents the member created. */
			documents?: number | null;
			/** Number of documents the member sent for signing. */
			sent_documents?: number | null;
			/** Number of documents the member signed. */
			signed_documents?: number | null;
			/** Average time to complete a document, in `H:M:S` format. */
			average_complete_time?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'paidRequestLogs.export': FileOutput;
	'paidRequestLogs.get': {
		/** Paid API requests. */
		data?: Array<{
			/** ID of the request log. */
			id?: string | null;
			/** Path of the request. */
			uri?: string | null;
			/** Unix timestamp of the request. */
			date?: number | null;
			/** Number of paid requests the call used. */
			rate?: number | null;
			/** HTTP method of the request. */
			method?: string | null;
			/** `true` if the request was counted against a seat instead of the API request limit. */
			is_seat?: boolean | null;
			/** Where the request came from, for example `api`. */
			request_from?: string | null;
			/** Type of the paid request, for example `embedded_invite`. */
			request_type?: string | null;
			/** Mode of the application that made the request: `development` or `production`. */
			application_mode?: string | null;
			/** Email address of the user who made the request. */
			request_owner_email?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'paidRequestMonthlyTotals.get': {
		/** Paid request usage per month. Each key is a month in `YYYYMM` format. */
		data?: Array<{
			[key: string]: {
				bulk_invite?: number | null;
				signing_link?: number | null;
				invite_to_sign?: number | null;
				free_form_invite?: number | null;
				document_group_invite?: number | null;
			};
		}> | null;
	};
	'paidRequestTotals.get': {
		/** Paid API request usage of the current subscription. */
		data?: {
			/** Number of paid requests used. */
			used?: number | null;
			/** Total number of paid requests in the subscription. */
			total?: number | null;
			/** Status of the subscription, for example `active`. */
			status?: string | null;
			/** Unix timestamp of when the subscription expires. */
			expired?: number | null;
			/** Number of paid requests used via the API. */
			used_api?: number | null;
			/** Number of paid requests used via the SignNow web app. */
			used_web?: number | null;
			/** Number of paid requests left. */
			remaining?: number | null;
			/** ID of the subscription: a string of 32 to 64 letters and digits. An empty string when `subscription_type` is `development` or `unlimited`. */
			subscription_id?: string | null;
			/** Number of paid requests used via integrations. */
			used_integration?: number | null;
			/** Type of the subscription: `paid`, `development`, or `unlimited`. */
			subscription_type?: string | null;
			/** `true` if a payment method is added to the subscription. */
			has_payment_method?: boolean | null;
			/** Percentage of requests allowed above the limit. `null` if overdraft is not available. */
			overdraft_percentage?: string | null;
		} | null;
	};
	'requestLogs.getLogs': {
		/** Request logs of the user's active applications. */
		data?: Array<{
			/** `true` if the request returned an error. */
			error?: boolean | null;
			/** Unix timestamp of the request, with milliseconds. */
			created?: number | null;
			/** Details of the request. */
			request?: {
				/** IP address the request was sent from. */
				ip?: string | null;
				/** Path of the request. */
				uri?: string | null;
				/** Body of the request, as a JSON-encoded string. Sensitive values are masked. */
				body?: string | null;
				/** Host the request was sent to. */
				host?: string | null;
				/** Query parameters of the request, as a JSON-encoded string. */
				query?: string | null;
				/** HTTP method of the request. */
				method?: string | null;
				/** Client that sent the request, from the `User-Agent` header. */
				source?: string | null;
				/** Headers of the request, as a JSON-encoded string. Sensitive values are masked. */
				headers?: string | null;
			} | null;
			/** ID of the user who made the request. Empty if the request was not made on behalf of a user. */
			user_id?: string | null;
			/** Details of the response. */
			response?: {
				/** Body of the response, as a JSON-encoded string. Sensitive values are masked. */
				body?: string | null;
				/** HTTP status code of the response. */
				code?: number | null;
				/** Time the request took to process, in seconds, as a string. */
				time?: string | null;
				/** Headers of the response, as a JSON-encoded string. */
				headers?: string | null;
			} | null;
			/** ID of the request log. */
			request_id?: string | null;
			/** API version of the request, for example `legacy` or `v2`. */
			api_version?: string | null;
			/** ID of the application that made the request. */
			application_id?: string | null;
			/** Name of the application that made the request. */
			application_name?: string | null;
			/** Email address of the application owner. */
			application_owner_email?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'requestLogs.getRequestLog': {
		/** Request log. */
		data?: {
			/** `true` if the request returned an error. */
			error?: boolean | null;
			/** Unix timestamp of the request, with milliseconds. */
			created?: number | null;
			/** Details of the request. */
			request?: {
				/** IP address the request was sent from. */
				ip?: string | null;
				/** Path of the request. */
				uri?: string | null;
				/** Body of the request, as a JSON-encoded string. Sensitive values are masked. */
				body?: string | null;
				/** Host the request was sent to. */
				host?: string | null;
				/** Query parameters of the request, as a JSON-encoded string. */
				query?: string | null;
				/** HTTP method of the request. */
				method?: string | null;
				/** Client that sent the request, from the `User-Agent` header. */
				source?: string | null;
				/** Headers of the request, as a JSON-encoded string. Sensitive values are masked. */
				headers?: string | null;
			} | null;
			/** ID of the user who made the request. Empty if the request was not made on behalf of a user. */
			user_id?: string | null;
			/** Details of the response. */
			response?: {
				/** Body of the response, as a JSON-encoded string. Sensitive values are masked. */
				body?: string | null;
				/** HTTP status code of the response. */
				code?: number | null;
				/** Time the request took to process, in seconds, as a string. */
				time?: string | null;
				/** Headers of the response, as a JSON-encoded string. */
				headers?: string | null;
			} | null;
			/** ID of the request log. */
			request_id?: string | null;
			/** API version of the request, for example `legacy` or `v2`. */
			api_version?: string | null;
			/** ID of the application that made the request. */
			application_id?: string | null;
			/** Name of the application that made the request. */
			application_name?: string | null;
			/** Email address of the application owner. */
			application_owner_email?: string | null;
		} | null;
	};
	'search.get': {
		/** List of matching entities. */
		data?: Array<{
			/** ID of the entity. */
			id?: string | null;
			/** Name of the entity. */
			name?: string | null;
			/** Email address of the entity owner. */
			owner?: string | null;
			/** Unix timestamp of when the entity was created. */
			created?: string | null;
			/** Unix timestamp of when the entity was last updated. */
			updated?: string | null;
			/** ID of the folder the entity belongs to. */
			folder_id?: string | null;
			/** Type of the entity. Possible values: `document`, `template`, `document-group`, `dgt`. */
			entity_type?: string | null;
			/** Type-specific properties of the entity. Content varies by `entity_type`. */
			entity_properties?: {
				/** List of signer roles defined for the document. */
				roles?: Array<{
					/** Name of the role, for example `Signer 1`. */
					name?: string | null;
					/** ID of the role. */
					unique_id?: string | null;
					/** Position of the role in the signing order. */
					signing_order?: string | null;
				}> | null;
				/** State of the document group, for example `created` or `pending`. */
				state?: string | null;
				/** List of fillable fields defined on the document. */
				fields?: Array<{
					/** ID of the field. */
					id?: string | null;
					/** Name of the role the field is assigned to. */
					role?: string | null;
					/** Field type, for example `text`, `signature`, or `checkbox`. */
					type?: string | null;
					/** ID of the role the field is assigned to. */
					role_id?: string | null;
					/** ID of the field. */
					field_id?: string | null;
					/** Email address of the recipient who filled in the field. `null` if not filled in. */
					fulfiller?: string | null;
					/** ID of the element that holds the field value. `null` if the field is empty. */
					element_id?: string | null;
					/** Email address of the document owner. */
					originator?: string | null;
					/** Position, size, and settings of the field. The set of keys depends on the field type. */
					json_attributes?: {
						/** Horizontal position of the field on the page, in pixels. */
						x?: number | null;
						/** Vertical position of the field on the page, in pixels. */
						y?: number | null;
						/** `true` if the text is bold. */
						bold?: boolean | null;
						/** Font name, for example `Arial`. */
						font?: string | null;
						/** Name of the field. */
						name?: string | null;
						/** Font size in the SignNow editor scale. */
						size?: number | null;
						/** Horizontal text alignment: `left`, `center`, or `right`. */
						align?: string | null;
						/** Text color as a 6-character hex code without `#`, for example `000000`. */
						color?: string | null;
						/** Label of the field shown to the recipient. Returned only if a label is set. */
						label?: string | null;
						/** Width of the field, in pixels. */
						width?: number | null;
						/** Height of the field, in pixels. */
						height?: number | null;
						/** `true` if the text is italic. */
						italic?: boolean | null;
						/** Vertical text alignment: `top`, `middle`, or `bottom`. */
						valign?: string | null;
						/** `true` if the recipient must fill in the field. */
						required?: boolean | null;
						/** Font size on the document page, in PDF points. */
						font_size?: number | null;
						/** Maximum number of characters the recipient can enter. `0` means no limit. */
						max_chars?: number | null;
						/** Maximum number of lines the recipient can enter. `0` means no limit. */
						max_lines?: number | null;
						/** `true` if the text is underlined. */
						underline?: boolean | null;
						/** How the text is laid out in the field, for example `none`. */
						arrangement?: string | null;
						/** Zero-based number of the page the field is on. */
						page_number?: number | null;
						/** How the field resizes to fit its content, for example `fixed`. */
						stretch_mode?: string | null;
						/** ID of the validator applied to the field. */
						validator_id?: string | null;
						/** For signature fields: the ways the recipient can add a signature, for example `type` or `draw`. */
						allowed_types?: Array<string> | null;
						/** Prefilled value of the field. `null` if not set. */
						prefilled_text?: string | null;
						/** For date fields: `true` if the field is filled with the signing date and cannot be changed. */
						lock_to_sign_date?: boolean | null;
					} | null;
					/** ID of the field request. Use it to resend the invite with `PUT /fieldinvite/{field_request_id}/resend`. */
					field_request_id?: string | null;
					/** ID of the corresponding field in the source template. `null` if the document was not created from a template. */
					template_field_id?: string | null;
					/** `"1"` if the field request was canceled. `null` otherwise. */
					field_request_canceled?: string | null;
				}> | null;
				/** List of payment requests attached to the document. */
				payments?: Array<SignNowJsonValue> | null;
				/** List of document requests. */
				requests?: Array<SignNowJsonValue> | null;
				/** Document-level settings and feature flags. */
				settings?: { [key: string]: boolean } | null;
				/** Documents in the document group. */
				documents?: Array<{
					/** ID of the document. */
					id?: string | null;
					/** Owner of the document. */
					owner?: {
						/** ID of the owner. */
						id?: string | null;
						/** Email address of the owner. */
						email?: string | null;
					} | null;
					/** Roles assigned in the document. Empty if the document has no roles. */
					roles?: Array<SignNowJsonValue> | null;
					/** Unix timestamp of the last update of the document. */
					updated?: number | null;
					/** Settings of the document. */
					settings?: Array<SignNowJsonValue> | null;
					/** ID of the folder that contains the document. */
					folder_id?: string | null;
					/** Thumbnail URLs of the first page of the document. */
					thumbnail?: {
						/** URL of the large thumbnail. */
						large?: string | null;
						/** URL of the small thumbnail. */
						small?: string | null;
						/** URL of the medium thumbnail. */
						medium?: string | null;
					} | null;
					/** `true` if the document has fillable fields. */
					has_fields?: boolean | null;
					/** Number of pages in the document. */
					page_count?: number | null;
					/** Signatures added to the document. */
					signatures?: Array<{
						/** ID of the signature. */
						id?: string | null;
						/** Unix timestamp of when the signature was added. */
						created?: string | null;
						/** ID of the user who added the signature. */
						user_id?: string | null;
					}> | null;
					/** Name of the document. */
					document_name?: string | null;
					/** Field invites sent for the document. */
					field_invites?: Array<{
						/** ID of the field invite. */
						id?: string | null;
						/** Name of the recipient role. */
						role?: string | null;
						/** Action the recipient must perform: `sign`, `view`, or `approve`. */
						action?: string | null;
						/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
						status?: string | null;
						/** Unix timestamp of when the invite was created. */
						created?: number | null;
						/** Message of the invite email. */
						message?: string | null;
						/** Unix timestamp of the last update of the invite. */
						updated?: number | null;
						/** Language of the signing session and notification emails: `en`, `es`, or `fr`. `null` if not set. */
						language?: string | null;
						/** Compliance settings of the invite. */
						compliance?: {
							/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
							cfr?: string | null;
						} | null;
						/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
						email_group?: {
							/** ID of the email group. `null` if the invite was sent to a single recipient. */
							id?: string | null;
							/** Name of the email group. `null` if the invite was sent to a single recipient. */
							name?: string | null;
						} | null;
						/** Email address of the recipient. */
						signer_email?: string | null;
						/** Position of the recipient in the signing order. */
						signing_order?: number | null;
						/** Email delivery events of the invite. Each object is one event. */
						email_statuses?: Array<{
							/** Email delivery status, for example `sent` or `delivered`. */
							status?: string | null;
							/** Unix timestamp of when the event was recorded. */
							created_at?: number | null;
							/** Unix timestamp of the last update of the event. */
							last_reaction_at?: number | null;
						}> | null;
						/** Short link to the invite. `null` if not generated. */
						short_link_url?: string | null;
						/** Type of signature required from the signer. `null` if not set. */
						signature_type?: string | null;
						/** Number of days before the invite expires. */
						expiration_days?: number | null;
						/** Unix timestamp of when the invite expires. */
						expiration_time?: number | null;
						/** Payment request attached to the invite. `null` if there is none. */
						payment_request?: string | null;
						/** `true` if the recipient declined the invite. */
						is_full_declined?: boolean | null;
						/** Unix timestamp of the next reminder. `null` if no reminder is scheduled. */
						next_reminder_at?: string | null;
						/** SMS delivery events of the invite. Empty for email invites. */
						sms_sent_statuses?: Array<SignNowJsonValue> | null;
						/** `"1"` if the invite is password-protected, otherwise `"0"`. */
						password_protected?: string | null;
						/** Phone number the SMS invite was sent to. `null` for email invites. */
						signer_phone_invite?: string | null;
					}> | null;
					/** `true` if the document can be removed from the document group. */
					allow_to_remove?: boolean | null;
					/** FreeForm invites sent for the document. */
					freeform_invites?: Array<SignNowJsonValue> | null;
					/** ID of the team the document is shared with. `null` if not shared. */
					shared_with_team?: string | null;
					/** ID of the source document if this document was created as a copy. `null` otherwise. */
					origin_document_id?: string | null;
					/** `true` if the document has fields not assigned to any role. */
					has_unassigned_field?: boolean | null;
					/** `true` if the document has a credit card number field. */
					has_credit_card_number?: boolean | null;
				}> | null;
				/** ID of the document group invite. `null` if no invite was sent. */
				invite_id?: string | null;
				/** Links to the document thumbnail images in `small`, `medium`, and `large` sizes. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** Document group template the document group was created from. `null` if not created from a template. */
				origin_dgt?: string | null;
				/** Number of pages in the document, as a string. */
				page_count?: string | null;
				/** List of applied signature elements on the document. */
				signatures?: Array<SignNowJsonValue> | null;
				/** List of file attachments on the document. */
				attachments?: Array<{
					/** Horizontal position of the attachment field on the page, in pixels. */
					x?: string | null;
					/** Vertical position of the attachment field on the page, in pixels. */
					y?: string | null;
					/** ID of the attachment field. */
					id?: string | null;
					/** Width of the attachment field, in pixels. */
					width?: string | null;
					/** Height of the attachment field, in pixels. */
					height?: string | null;
					/** Unix timestamp of when the attachment was added. */
					created?: string | null;
					/** ID of the user who added the attachment. */
					user_id?: string | null;
					/** Name under which the attached file is stored. */
					filename?: string | null;
					/** Size of the attached file, in bytes. */
					file_size?: string | null;
					/** Type of the attached file. */
					file_type?: string | null;
					/** MIME type of the attached file, for example `jpeg`. */
					mime_type?: string | null;
					/** Line height of the attachment field, in pixels. */
					line_height?: string | null;
					/** Zero-based number of the page the attachment field is on. */
					page_number?: string | null;
					/** `true` if the recipient can replace the attached file. */
					allow_editing?: boolean | null;
					/** Additional attributes of the attachment field. `null` if none. */
					json_attributes?: string | null;
					/** Original name of the attached file. */
					original_attachment_name?: string | null;
				}> | null;
				/** List of destinations to which the document has been exported. */
				exported_to?: Array<SignNowJsonValue> | null;
				/** List of viewer roles defined for the document. */
				viewer_roles?: Array<SignNowJsonValue> | null;
				/** Labels assigned to the document, for example when an invite email could not be delivered. Empty if there are none. */
				entity_labels?: Array<SignNowJsonValue> | null;
				/** List of signer field invites for the document. */
				field_invites?: Array<{
					/** ID of the field invite. */
					id?: string | null;
					/** Name of the recipient role. */
					role?: string | null;
					/** Email address of the signer. For an SMS invite, a generated placeholder address. */
					email?: string | null;
					/** ID of the payment request. `null` if there is no payment request. */
					pfrid?: string | null;
					/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
					status?: string | null;
					/** Unix timestamp of when the invite was created. */
					created?: string | null;
					/** Message of the invite email. */
					message?: string | null;
					/** Type of the payment request, for example `fixed`. `null` if there is no payment request. */
					pfrtype?: string | null;
					/** ID of the recipient role. */
					role_id?: string | null;
					/** Unix timestamp of the last update of the invite. */
					updated?: string | null;
					/** Decline details. Empty if the signer has not declined. */
					declined?: Array<SignNowJsonValue> | null;
					/** Language of the signing session and notification emails: `en`, `es`, or `fr`. `null` if not set. */
					language?: string | null;
					/** `"1"` if the signer can reassign the invite, otherwise `"0"`. */
					reassign?: string | null;
					/** `"1"` if reminders are enabled for the invite, otherwise `"0"`. */
					reminder?: string | null;
					/** Amount of the payment request. `null` if there is no payment request. */
					pframount?: string | null;
					/** Status of the payment request. `null` if there is no payment request. */
					pfrstatus?: string | null;
					/** Compliance settings of the invite. */
					compliance?: {
						/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
						cfr?: string | null;
					} | null;
					/** Unix timestamp of when the payment request was created. `null` if there is no payment request. */
					pfrcreated?: string | null;
					/** Email group the invite was sent to. `id` and `name` are `null` if the invite was sent to a single recipient. */
					email_group?: {
						/** ID of the email group. `null` if the invite was sent to a single recipient. */
						id?: string | null;
						/** Name of the email group. `null` if the invite was sent to a single recipient. */
						name?: string | null;
					} | null;
					/** ID verification status of the signer, for example `UNVERIFIED`. */
					id_verified?: string | null;
					/** `true` if the invite is an embedded invite. */
					is_embedded?: boolean | null;
					/** Name of the user who sent the invite. */
					sender_name?: string | null;
					/** Text of the SMS with the invite password. `null` if not set. */
					sms_message?: string | null;
					/** URL the signer is redirected to after signing. */
					redirect_uri?: string | null;
					/** Email address of the user who sent the invite. */
					sender_email?: string | null;
					/** How the invite is delivered: `email` or `sms`. */
					delivery_type?: string | null;
					/** Type of the invite password. Empty if no password is set. */
					password_type?: string | null;
					/** Email delivery events of the invite. Each object is one event. */
					email_statuses?: Array<{
						/** Email delivery status, for example `sent` or `delivered`. */
						status?: string | null;
						/** Unix timestamp of when the event was recorded. */
						created_at?: number | null;
						/** Unix timestamp of the last update of the event. */
						last_reaction_at?: number | null;
					}> | null;
					/** ID of the merchant account. `null` if there is no payment request. */
					pfrmerchant_id?: string | null;
					/** Short link to the invite. `null` if not generated. */
					short_link_url?: string | null;
					/** Type of signature required from the signer. `null` if not set. */
					signature_type?: string | null;
					/** ID of the signer user. */
					signer_user_id?: string | null;
					/** Embedded signer details. Empty if the invite is not embedded. */
					embedded_signer?: Array<SignNowJsonValue> | null;
					/** Unix timestamp of when the invite expires. */
					expiration_time?: string | null;
					/** `"1"` if the signer has saved a draft, otherwise `"0"`. */
					is_draft_exists?: string | null;
					/** Method used to deliver the invite password. Empty if no password is set. */
					password_method?: string | null;
					/** Payment request attached to the invite. `null` if there is none. */
					payment_request?: string | null;
					/** Where the redirect URL opens: `self` for the same tab or `blank` for a new tab. */
					redirect_target?: string | null;
					/** `true` if the recipient declined the invite. */
					is_full_declined?: boolean | null;
					/** Currency of the payment request. `null` if there is no payment request. */
					pfrcurrency_name?: string | null;
					/** Type of the merchant account, for example `Stripe`. `null` if there is no payment request. */
					pfrmerchant_type?: string | null;
					/** Maximum time the signing session can stay inactive. `null` if not set. */
					max_inactive_time?: string | null;
					/** SMS delivery events of the invite. Empty for email invites. */
					sms_sent_statuses?: Array<SignNowJsonValue> | null;
					/** URL the signer is redirected to after selecting **Close**. */
					close_redirect_uri?: string | null;
					/** `"1"` if the document is locked for this signer, otherwise `"0"`. */
					is_document_locked?: string | null;
					/** `"1"` if the invite is password-protected, otherwise `"0"`. */
					password_protected?: string | null;
					/** Additional attributes of the payment request. `null` if there is no payment request. */
					pfrjson_attributes?: string | null;
					/** `1` if the signer must create a new signature instead of reusing a saved one. `null` if not set. */
					force_new_signature?: string | null;
					/** Phone number the SMS invite was sent to. `null` for email invites. */
					signer_phone_invite?: string | null;
					/** `"1"` if the signer can decline the invite, otherwise `"0"`. `null` if not set. */
					decline_by_signature?: string | null;
					/** URL the signer is redirected to after declining the document. */
					decline_redirect_uri?: string | null;
					/** Instructions shown to the signer. `null` if not set. */
					signing_instructions?: string | null;
					/** ID of the electronic consent the signer accepted. `null` if not accepted. */
					electronic_consent_id?: string | null;
					/** Name prefilled in the signature field. `null` if not set. */
					prefill_signature_name?: string | null;
					/** Whether ID verification is required, for example `NO`. */
					id_verification_required?: string | null;
					/** Name of the merchant account that receives the payment. `null` if there is no payment request. */
					pfrmerchant_account_name?: string | null;
					/** ID of the payment transaction. `null` until the payment is made. */
					pfrpayment_transaction_id?: string | null;
					/** `true` if the organization redirect after **Close** is turned off for this invite. */
					is_close_redirect_canceled?: boolean | null;
					/** `1` if the signer must accept the electronic consent before signing, otherwise `0`. */
					electronic_consent_required?: number | null;
					/** `true` if the organization redirect after completion is turned off for this invite. */
					is_finish_redirect_canceled?: boolean | null;
					/** URL the signer is redirected to when the signing session expires. `null` if not set. */
					expired_session_redirect_uri?: string | null;
					/** `true` if the organization redirect after declining is turned off for this invite. */
					is_decline_redirect_canceled?: boolean | null;
					/** Name the signer must use in the signature. `null` if not set. */
					required_preset_signature_name?: string | null;
					/** `"1"` if a Stripe ACH bank account is connected for the payment request, otherwise `"0"`. */
					stripe_ach_bank_account_present?: string | null;
					/** `"1"` if the Stripe ACH bank account is verified, otherwise `"0"`. */
					stripe_ach_bank_account_verified?: string | null;
				}> | null;
				/** Unix timestamp of the last time the document was used. */
				recently_used?: string | null;
				/** List of approver roles defined for the document. */
				approver_roles?: Array<SignNowJsonValue> | null;
				/** `true` if the documents in the group are signed as one merged document. */
				sign_as_merged?: boolean | null;
				/** Invite routing configuration, including signer order, `cc` recipients, and invite link instructions. */
				routing_details?: Array<{
					/** Email addresses that receive a copy of the completed document. */
					cc?: Array<SignNowJsonValue> | null;
					/** ID of the routing details. */
					id?: string | null;
					/** Signer roles and their invite settings. */
					data?: Array<{
						/** Name of the role. */
						name?: string | null;
						/** ID of the role. */
						role_id?: string | null;
						/** Additional attributes of the role. */
						attributes?: Array<SignNowJsonValue> | null;
						/** `true` if the document owner is the recipient for this role. */
						inviter_role?: boolean | null;
						/** Phone number for an SMS invite. `null` for email invites. */
						phone_invite?: string | null;
						/** Default email address of the recipient for this role. Empty if not set. */
						default_email?: string | null;
						/** How the invite is delivered: `email` or `sms`. */
						delivery_type?: string | null;
						/** Position of the role in the signing order. */
						signing_order?: number | null;
						/** `true` if the recipient can decline to sign. */
						decline_by_signature?: boolean | null;
					}> | null;
					/** Steps after which CC recipients are notified. */
					cc_step?: Array<SignNowJsonValue> | null;
					/** Unix timestamp of when the routing details were created. */
					created?: string | null;
					/** Unix timestamp of the last update of the routing details. */
					updated?: string | null;
					/** Viewer roles and their invite settings. Empty if there are no viewers. */
					viewers?: Array<SignNowJsonValue> | null;
					/** Approver roles and their invite settings. Empty if there are no approvers. */
					approvers?: Array<SignNowJsonValue> | null;
					/** Additional routing attributes. Empty if there are none. */
					attributes?: Array<SignNowJsonValue> | null;
					/** Instructions shown with the invite link. Empty if not set. */
					invite_link_instructions?: string | null;
				}> | null;
				/** Scheduled invite of the document group. `null` if no invite is scheduled. */
				scheduled_invite?: string | null;
				/** ID of the FreeForm invite. `null` if none was sent. */
				freeform_invite_id?: string | null;
				/** Identifier of the source document if this document was created as a copy. Can be `null`. */
				origin_document_id?: string | null;
				/** Document group information if this document belongs to a group. */
				document_group_info?: {
					/** State of the document group. `null` if the document is not in a group. */
					state?: string | null;
					/** ID of the document group invite. `null` if no invite has been sent. */
					invite_id?: string | null;
					/** Status of the document group invite. `null` if no invite has been sent. */
					invite_status?: string | null;
					/** `true` if the documents in the group are signed as one merged document. */
					sign_as_merged?: boolean | null;
					/** FreeForm invite of the document group. */
					freeform_invite?: {
						/** ID of the FreeForm invite. `null` if no FreeForm invite was sent. */
						id?: string | null;
					} | null;
					/** ID of the document group. `null` if the document is not in a group. */
					document_group_id?: string | null;
					/** Number of documents in the document group. `0` if the document is not in a group. */
					doc_count_in_group?: number | null;
					/** Name of the document group. `null` if the document is not in a group. */
					document_group_name?: string | null;
				} | null;
				/** List of viewer field invites for the document. */
				viewer_field_invites?: Array<SignNowJsonValue> | null;
				/** List of approver field invites for the document. */
				approver_field_invites?: Array<SignNowJsonValue> | null;
				/** Active document group templates that include this document. Empty if the document isn't part of any document group template. */
				document_group_template_info?: Array<SignNowJsonValue> | null;
				/** Organization-level settings that apply to the document's originator. Each item has a `setting` name and its `value`. */
				originator_organization_settings?: Array<{
					/** Value of the setting, as a string. */
					value?: string | null;
					/** Name of the setting. */
					setting?: string | null;
				}> | null;
			} | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of results on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of matching results. */
				total?: number | null;
				/** Number of results per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Current page number. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'sharedEntities.create': {
		/** Users the documents were shared with. */
		data?: Array<{
			/** Unique identifier of the recipient user. */
			id?: string | null;
			/** Email address of the recipient. */
			email?: string | null;
			/** Documents shared with the user. */
			entities?: Array<{
				/** Role assigned to the user: `viewer`, `sender`, or `editor`. */
				role?: string | null;
				/** ID of the document. */
				entity_id?: string | null;
				/** Type of the shared entity. Always `document`. */
				entity_type?: string | null;
			}> | null;
		}> | null;
	};
	'signingSessionSettings.create': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'signingSessionSettings.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'signingSessionSettings.get': {
		/** Signing session settings of the user. */
		data?: {
			/** Welcome message shown at the start of the signing session. */
			welcome_message?: string | null;
		} | null;
	};
	'teams.admin.create': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.admin.delete': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.admins.get': {
		/** Team admins. */
		data?: Array<{
			/** Admin type. Always `1`. */
			type?: number | null;
			/** Email address of the user. */
			email?: string | null;
			/** Unix timestamp of when the user became an admin. */
			created?: number | null;
			/** Whether the user is the primary admin of the team. */
			primary?: boolean | null;
			/** Unix timestamp of the last change. */
			updated?: number | null;
			/** ID of the user. */
			user_id?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'teams.create': {
		/** ID of the created team. */
		id?: string | null;
	};
	'teams.delete': {
		/** Result of the request. Always `success`. */
		status?: string | null;
	};
	'teams.getTeam': {
		/** ID of the team. */
		id?: string | null;
		/** Name of the team. */
		name?: string | null;
		/** Team type: `VIEWABLE` or `SHAREABLE`. */
		type?: string | null;
		/** Whether the team is active. */
		active?: boolean | null;
		/** Unix timestamp of when the team was created, as a string. */
		created?: string | null;
		/** Team members. */
		members?: Array<{
			/** ID of the user. */
			id?: string | null;
			/** Role in the team: `admin` or `member`. */
			role?: string | null;
			/** Email addresses of the user. */
			emails?: Array<string> | null;
			/** Membership status, for example `accepted`. */
			status?: string | null;
			/** Whether the user manages billing for the team: `1` for yes, `0` for no. */
			billing?: number | null;
			/** Whether the user is the primary admin of the team. */
			primary?: boolean | null;
			/** Full name of the user. */
			full_name?: string | null;
			/** URL of the user's avatar. */
			avatar_url?: string | null;
			/** Whether team admins can view the user's documents. */
			can_admin_view?: boolean | null;
			/** Whether the user has access to team documents: `1` for yes, `0` for no. */
			document_access?: number | null;
		}> | null;
		/** Unix timestamp of the last update, as a string. */
		updated?: string | null;
		/** Team settings. */
		settings?: Array<{
			/** Value of the setting, as a string. */
			value?: string | null;
			/** Name of the setting. */
			description?: string | null;
		}> | null;
		/** Generic sender name of the team. */
		generic_name?: string | null;
		/** ID of the workspace the team belongs to. `null` if the team is not linked to a workspace. */
		workspace_id?: string | null;
		/** Generic email address of the team. */
		generic_email?: string | null;
	};
	'teams.getUserSTeams': {
		/** List of teams. */
		data?: Array<{
			/** ID of the team. */
			id?: string | null;
			/** Name of the team. */
			name?: string | null;
			/** User's role in the team: `admin` or `member`. */
			role?: string | null;
			/** Team type: `VIEWABLE` or `SHAREABLE`. */
			type?: string | null;
			/** Whether the team is active: `1` for active, `0` for inactive. */
			active?: number | null;
			/** Unix timestamp of when the team was created. */
			created?: number | null;
			/** ID of the workspace the team belongs to. `null` if the team is not linked to a workspace. */
			workspace_id?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Pagination links. Returned as an empty array when there are no further pages, and as an object with a `next` link otherwise. */
				links?: Array<Record<string, SignNowJsonValue>> | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'teams.members.get': {
		/** Array of members. */
		data?: Array<{
			/** User ID. */
			id?: string | null;
			/** User's role (member or admin) */
			role?: string | null;
			/** User's email addresses. */
			emails?: Array<string> | null;
			/** User's status (accepted, declined, or pending) */
			status?: string | null;
			/** Whether the admin manages billing for the team: `1` for yes, `0` for no. Returned only for team admins. */
			billing?: number | null;
			/** Whether the user is a primary admin. */
			primary?: boolean | null;
			/** User's full name. */
			full_name?: string | null;
			/** URL of the avatar image. */
			avatar_url?: string | null;
			/** Email address of the user who invited the member. Appears for pending members. */
			invited_by?: string | null;
			/** ID of this member's invitation request. Appears for pending members. */
			request_uid?: string | null;
			/** Is equal to `member` if a user is not an admin. */
			request_role?: string | null;
			/** Whether a user is a secondary admin (not a team owner) and is not a user sending the request. */
			can_admin_view?: boolean | null;
			/** Whether the admin has access to team documents: `1` for yes, `0` for no. Returned only for team admins. */
			document_access?: number | null;
			/** Timestamp of when the invitation to join the team was sent to this user. Appears for pending members. */
			request_updated?: number | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of users on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Number of users found. */
				total?: number | null;
				/** Number of users to be displayed on a page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Current page number. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'teams.request.create': {
		/** Invite results. */
		team_requests?: Array<{
			/** ID of the team invite. Use it as `request_id` in other team invite requests. */
			id?: string | null;
			/** Email address of the invited user. */
			email?: string | null;
			/** Result of the invite for this email address, for example `success`. */
			status?: string | null;
		}> | null;
	};
	'teams.request.get': {
		/** Role the user gets in the team, for example `user`. */
		role?: string | null;
		/** ID of the team. */
		team_id?: string | null;
		/** Name of the team. */
		team_name?: string | null;
		/** ID of the team invite. */
		request_id?: string | null;
		/** Status of the invite: `waiting`, `approved`, `declined`, `denied`, or `unknown`. */
		request_status?: string | null;
	};
	'teams.request.updateAcceptOrDeclineInvitationToATeam': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.request.updateTeamInviteStatus': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.sharedDocumentFolder.create': {
		/** ID of the team Documents folder. */
		id?: string | null;
	};
	'teams.sharedDocumentFolder.delete': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.transferownership.create': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'teams.update': {
		/** ID of the team. */
		id?: string | null;
	};
	'teams.user.delete': {
		/** Result of the request. Always `success`. */
		result?: string | null;
	};
	'templates.bulkinvite.create': {
		/** Status of the bulk invite job. Always `job queued`. */
		status?: string | null;
	};
	'templates.copies.list': {
		/** Documents created from the template. */
		data?: Array<{
			/** The ID of the document in the Document table. */
			id?: string | null;
			/** Email address of the document owner. */
			owner?: string | null;
			/** List of signer roles defined for the document. */
			roles?: Array<{
				/** Name of the role, for example `Signer 1`. */
				name?: string | null;
				/** ID of the role. */
				unique_id?: string | null;
				/** Position of the role in the signing order. */
				signing_order?: number | null;
			}> | null;
			/** List of applied seal elements on the document. */
			seals?: Array<SignNowJsonValue> | null;
			/** List of text elements added to the document. */
			texts?: Array<SignNowJsonValue> | null;
			/** List of checkmark elements added to the document. */
			checks?: Array<SignNowJsonValue> | null;
			/** List of fillable fields defined on the document. */
			fields?: Array<{
				/** ID of the field. */
				id?: string | null;
				/** Name of the role the field is assigned to. */
				role?: string | null;
				/** Field type, for example `text`, `signature`, or `checkbox`. */
				type?: string | null;
				/** ID of the role the field is assigned to. */
				role_id?: string | null;
				/** ID of the field. */
				field_id?: string | null;
				/** Email address of the recipient who filled in the field. `null` if not filled in. */
				fulfiller?: string | null;
				/** ID of the element that holds the field value. `null` if the field is empty. */
				element_id?: string | null;
				/** Email address of the document owner. */
				originator?: string | null;
				/** Position, size, and settings of the field. The set of keys depends on the field type. */
				json_attributes?: {
					/** Horizontal position of the field on the page, in pixels. */
					x?: number | null;
					/** Vertical position of the field on the page, in pixels. */
					y?: number | null;
					/** `true` if the text is bold. */
					bold?: boolean | null;
					/** Font name, for example `Arial`. */
					font?: string | null;
					/** Name of the field. */
					name?: string | null;
					/** Font size in the SignNow editor scale. */
					size?: number | null;
					/** Horizontal text alignment: `left`, `center`, or `right`. */
					align?: string | null;
					/** Text color as a 6-character hex code without `#`, for example `000000`. */
					color?: string | null;
					/** Label of the field shown to the recipient. Returned only if a label is set. */
					label?: string | null;
					/** Width of the field, in pixels. */
					width?: number | null;
					/** Height of the field, in pixels. */
					height?: number | null;
					/** `true` if the text is italic. */
					italic?: boolean | null;
					/** Vertical text alignment: `top`, `middle`, or `bottom`. */
					valign?: string | null;
					/** `true` if the recipient must fill in the field. */
					required?: boolean | null;
					/** Font size on the document page, in PDF points. */
					font_size?: number | null;
					/** Maximum number of characters the recipient can enter. `0` means no limit. */
					max_chars?: number | null;
					/** Maximum number of lines the recipient can enter. `0` means no limit. */
					max_lines?: number | null;
					/** `true` if the text is underlined. */
					underline?: boolean | null;
					/** How the text is laid out in the field, for example `none`. */
					arrangement?: string | null;
					/** Zero-based number of the page the field is on. */
					page_number?: number | null;
					/** How the field resizes to fit its content, for example `fixed`. */
					stretch_mode?: string | null;
					/** ID of the validator applied to the field. */
					validator_id?: string | null;
					/** For signature fields: the ways the recipient can add a signature, for example `type` or `draw`. */
					allowed_types?: Array<string> | null;
					/** Prefilled value of the field. `null` if not set. */
					prefilled_text?: string | null;
					/** For date fields: `true` if the field is filled with the signing date and cannot be changed. */
					lock_to_sign_date?: boolean | null;
					/** Type of the prefilled content. `null` if the field is not prefilled. */
					prefill_content_type?: string | null;
				} | null;
				/** ID of the field request. Use it to resend the invite with `PUT /fieldinvite/{field_request_id}/resend`. */
				field_request_id?: string | null;
				/** ID of the corresponding field in the source template. `null` if the document was not created from a template. */
				template_field_id?: string | null;
				/** `"1"` if the field request was canceled. `null` otherwise. */
				field_request_canceled?: boolean | null;
			}> | null;
			/** Unix timestamp when the document was created. */
			created?: number | null;
			/** List of text inserts added to the document. */
			inserts?: Array<SignNowJsonValue> | null;
			/** Unix timestamp of the last document update. */
			updated?: number | null;
			/** The ID of the user. */
			user_id?: string | null;
			/** List of document requests. */
			requests?: Array<Record<string, SignNowJsonValue>> | null;
			/** Document-level settings and feature flags. */
			settings?: { [key: string]: boolean } | null;
			/** Identifier of the parent document. */
			parent_id?: string | null;
			/** Links to the document thumbnail images in `small`, `medium`, and `large` sizes. */
			thumbnail?: {
				/** URL of the large thumbnail. */
				large?: string | null;
				/** URL of the small thumbnail. */
				small?: string | null;
				/** URL of the medium thumbnail. */
				medium?: string | null;
			} | null;
			/** Number of pages in the document. */
			page_count?: number | null;
			/** List of applied signature elements on the document. */
			signatures?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of file attachments on the document. */
			attachments?: Array<{
				/** Horizontal position of the attachment field on the page, in pixels. */
				x?: number | null;
				/** Vertical position of the attachment field on the page, in pixels. */
				y?: number | null;
				/** ID of the attachment field. */
				id?: string | null;
				/** Width of the attachment field, in pixels. */
				width?: number | null;
				/** Height of the attachment field, in pixels. */
				height?: number | null;
				/** Unix timestamp of when the attachment was added. */
				created?: number | null;
				/** ID of the user who added the attachment. */
				user_id?: string | null;
				/** Name under which the attached file is stored. */
				filename?: string | null;
				/** Size of the attached file, in bytes. */
				file_size?: number | null;
				/** Type of the attached file. */
				file_type?: number | null;
				/** MIME type of the attached file, for example `jpeg`. */
				mime_type?: string | null;
				/** Line height of the attachment field, in pixels. */
				line_height?: string | null;
				/** Zero-based number of the page the attachment field is on. */
				page_number?: number | null;
				/** Additional attributes of the attachment field. `null` if none. */
				json_attributes?: string | null;
				/** Original name of the attached file. */
				original_attachment_name?: string | null;
			}> | null;
			/** List of radio button groups on the document. */
			radiobuttons?: Array<SignNowJsonValue> | null;
			/** List of viewer roles defined for the document. */
			viewer_roles?: Array<Record<string, SignNowJsonValue>> | null;
			/** The name of the document. */
			document_name?: string | null;
			/** Labels assigned to the document, for example when an invite email could not be delivered. Empty if there are none. */
			entity_labels?: Array<SignNowJsonValue> | null;
			/** List of signer field invites for the document. */
			field_invites?: Array<{
				/** ID of the field invite. */
				id?: string | null;
				/** Name of the recipient role. */
				role?: string | null;
				/** Email address of the signer. For an SMS invite, a generated placeholder address. */
				email?: string | null;
				/** Status of the invite, for example `pending`, `fulfilled`, or `declined`. */
				status?: string | null;
				/** Unix timestamp of when the invite was created. */
				created?: number | null;
				/** ID of the recipient role. */
				role_id?: string | null;
				/** Unix timestamp of the last update of the invite. */
				updated?: number | null;
				/** Decline details. Empty if the signer has not declined. */
				declined?: Array<Record<string, SignNowJsonValue>> | null;
				/** `"1"` if the signer can reassign the invite, otherwise `"0"`. */
				reassign?: boolean | null;
				/** `"1"` if reminders are enabled for the invite, otherwise `"0"`. */
				reminder?: boolean | null;
				/** Compliance settings of the invite. */
				compliance?: {
					/** 21 CFR Part 11 settings of the invite. `null` if not applied. */
					cfr?: string | null;
				} | null;
				/** ID verification status of the signer, for example `UNVERIFIED`. */
				id_verified?: string | null;
				/** `true` if the invite is an embedded invite. */
				is_embedded?: boolean | null;
				/** How the invite is delivered: `email` or `sms`. */
				delivery_type?: string | null;
				/** Type of the invite password. Empty if no password is set. */
				password_type?: string | null;
				/** Type of signature required from the signer. `null` if not set. */
				signature_type?: string | null;
				/** ID of the signer user. */
				signer_user_id?: string | null;
				/** Unix timestamp of when the invite expires. */
				expiration_time?: number | null;
				/** `"1"` if the signer has saved a draft, otherwise `"0"`. */
				is_draft_exists?: boolean | null;
				/** Method used to deliver the invite password. Empty if no password is set. */
				password_method?: string | null;
				/** Payment request attached to the invite. `null` if there is none. */
				payment_request?: Record<string, SignNowJsonValue> | null;
				/** `true` if the recipient declined the invite. */
				is_full_declined?: boolean | null;
				/** SMS delivery events of the invite. Empty for email invites. */
				sms_sent_statuses?: Array<SignNowJsonValue> | null;
				/** `"1"` if the document is locked for this signer, otherwise `"0"`. */
				is_document_locked?: boolean | null;
				/** `"1"` if the invite is password-protected, otherwise `"0"`. */
				password_protected?: boolean | null;
				/** Email delivery events of the invite. Each object is one event. */
				email_sent_statuses?: Array<{
					/** Email delivery status, for example `sent` or `delivered`. */
					status?: string | null;
					/** Unix timestamp of when the event was recorded. */
					created_at?: number | null;
					/** Unix timestamp of the last update of the event. */
					last_reaction_at?: number | null;
				}> | null;
				/** `1` if the signer must create a new signature instead of reusing a saved one. `null` if not set. */
				force_new_signature?: boolean | null;
				/** Phone number the SMS invite was sent to. `null` for email invites. */
				signer_phone_invite?: string | null;
				/** `"1"` if the signer can decline the invite, otherwise `"0"`. `null` if not set. */
				decline_by_signature?: string | null;
				/** Instructions shown to the signer. `null` if not set. */
				signing_instructions?: boolean | null;
				/** ID of the electronic consent the signer accepted. `null` if not accepted. */
				electronic_consent_id?: string | null;
				/** Name prefilled in the signature field. `null` if not set. */
				prefill_signature_name?: boolean | null;
				/** Whether ID verification is required, for example `NO`. */
				id_verification_required?: string | null;
				/** `1` if the signer must accept the electronic consent before signing, otherwise `0`. */
				electronic_consent_required?: number | null;
				/** Name the signer must use in the signature. `null` if not set. */
				required_preset_signature_name?: boolean | null;
			}> | null;
			/** Unix timestamp of the last time the document was used. */
			recently_used?: number | null;
			/** List of approver roles defined for the document. */
			approver_roles?: Array<SignNowJsonValue> | null;
			/** List of notary invites on the document. */
			notary_invites?: Array<SignNowJsonValue> | null;
			/** Identifier of the user who owns the source document. Can be `null`. */
			origin_user_id?: string | null;
			/** Invite routing configuration, including signer order, `cc` recipients, and invite link instructions. */
			routing_details?: Array<{
				/** Email addresses that receive a copy of the completed document. */
				cc?: Array<Record<string, SignNowJsonValue>> | null;
				/** ID of the routing details. */
				id?: string | null;
				/** Signer roles and their invite settings. */
				data?: Array<{
					/** Name of the role. */
					name?: string | null;
					/** ID of the role. */
					role_id?: string | null;
					/** `true` if the recipient can reassign the invite. */
					reassign?: boolean | null;
					/** Reminder settings of the invite. */
					reminder?: {
						/** Number of days after the invite is sent before the first reminder. */
						remind_after?: number | null;
						/** Number of days before expiration to send a reminder. */
						remind_before?: number | null;
						/** Number of days between repeated reminders. */
						remind_repeat?: number | null;
					} | null;
					/** Additional attributes of the role. */
					attributes?: Record<string, SignNowJsonValue> | null;
					/** `true` if the document owner is the recipient for this role. */
					inviter_role?: boolean | null;
					/** Phone number for an SMS invite. `null` for email invites. */
					phone_invite?: string | null;
					/** Default email address of the recipient for this role. Empty if not set. */
					default_email?: string | null;
					/** How the invite is delivered: `email` or `sms`. */
					delivery_type?: string | null;
					/** Position of the role in the signing order. */
					signing_order?: number | null;
					/** Number of days before the invite expires. */
					expiration_days?: number | null;
					/** `true` if the recipient can decline to sign. */
					decline_by_signature?: boolean | null;
				}> | null;
				/** Steps after which CC recipients are notified. */
				cc_step?: Array<Record<string, SignNowJsonValue>> | null;
				/** Unix timestamp of when the routing details were created. */
				created?: number | null;
				/** Unix timestamp of the last update of the routing details. */
				updated?: number | null;
				/** Viewer roles and their invite settings. Empty if there are no viewers. */
				viewers?: Array<Record<string, SignNowJsonValue>> | null;
				/** Approver roles and their invite settings. Empty if there are no approvers. */
				approvers?: Array<SignNowJsonValue> | null;
				/** Instructions shown with the invite link. Empty if not set. */
				invite_link_instructions?: string | null;
			}> | null;
			/** List of field validation rules. */
			field_validators?: Array<{
				/** ID of the validator. */
				id?: string | null;
				/** Name of the validator. */
				name?: string | null;
				/** Scope of the validator. `system` for built-in validators. */
				scope?: string | null;
				/** Description of the expected value. */
				description?: string | null;
				/** Message shown when the value does not match. */
				error_message?: string | null;
				/** Regular expression the value must match. */
				regex_expression?: string | null;
				/** Display settings of the validator in the SignNow web app. */
				display_json_attributes?: {
					/** `true` if the validator is in the common list. */
					common?: boolean | null;
					/** `true` if the validator is disabled. */
					disabled?: boolean | null;
					/** Localization key of the validator. */
					web_locale_key?: string | null;
					/** Short name shown in the web app. */
					web_short_name?: string | null;
					/** Description shown in the web app. */
					web_description?: string | null;
					/** Position of the validator in the text list. `null` if it is not in the list. */
					text_field_order?: number | null;
					/** Position of the validator in the date and time list. */
					date_time_field_order?: number | null;
				} | null;
			}> | null;
			/** Original filename of the uploaded document. */
			original_filename?: string | null;
			/** Identifier of the source document if this document was created as a copy. Can be `null`. */
			origin_document_id?: string | null;
			/** Document group information if this document belongs to a group. */
			document_group_info?: {
				/** ID of the document group invite. `null` if no invite has been sent. */
				invite_id?: string | null;
				/** Status of the document group invite. `null` if no invite has been sent. */
				invite_status?: string | null;
				/** ID of the document group. `null` if the document is not in a group. */
				document_group_id?: string | null;
				/** Name of the document group. `null` if the document is not in a group. */
				document_group_name?: string | null;
			} | null;
			/** List of enumeration options for dropdown fields. */
			enumeration_options?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of viewer field invites for the document. */
			viewer_field_invites?: Array<Record<string, SignNowJsonValue>> | null;
			/** List of approver field invites for the document. */
			approver_field_invites?: Array<SignNowJsonValue> | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'templates.copyDocumentFromTemplate': {
		/** ID of the created document. */
		id?: string | null;
		/** Name of the created document. */
		name?: string | null;
	};
	'templates.copyDuplicateATemplate': {
		/** The created template. */
		data?: {
			/** ID of the new template. */
			id?: string | null;
			/** Name of the new template. */
			name?: string | null;
		} | null;
	};
	'templates.create': {
		/** ID of the created template. */
		id?: string | null;
	};
	'templates.roles.create': {
		/** ID of the user with whom the template has been shared. */
		id?: string | null;
		/** Role of the user: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email of the user with whom the template has been shared. */
		email?: string | null;
	};
	'templates.roles.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'templates.roles.get': {
		/** Role of the user for the template. */
		data?: {
			/** Role of the user: `owner`, `viewer`, `sender`, or `editor`. */
			role?: string | null;
		} | null;
	};
	'templates.roles.update': {
		/** ID of the user. */
		id?: string | null;
		/** New role of the user for the template: `viewer`, `sender`, or `editor`. */
		role?: string | null;
		/** Email address of the user. */
		email?: string | null;
	};
	'trash.delete': {
		/** SignNow accepted the call; it answered with no body. */
		success: true;
	};
	'users.documentgroupTemplates.get': {
		/** Document group templates of the user. */
		document_group_templates?: Array<{
			/** ID of the folder that contains the document group template. `null` if it is not in a folder. */
			folder_id?: null;
			/** Templates in the document group template. */
			templates?: Array<{
				/** ID of the template. */
				id?: string | null;
				/** Name of the template. */
				name?: string | null;
				/** Names of the roles in the template. */
				roles?: Array<string> | null;
				/** Thumbnail URLs of the first page of the template. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
			}> | null;
			/** `true` if the document group template is ready to be sent. */
			is_prepared?: boolean | null;
			/** Email address of the document group template owner. */
			owner_email?: string | null;
			/** Unix timestamp of the last update, as a string. */
			last_updated?: string | null;
			/** `true` if the document group template is merged. */
			own_as_merged?: boolean | null;
			/** Invite settings saved in the document group template. */
			routing_details?: {
				/** Steps of the document group invite. */
				invite_steps?: Array<{
					/** Position of the step in the signing order, starting from `1`. */
					order?: number | null;
					/** Email settings of each recipient in the step. */
					invite_emails?: Array<{
						/** Email address of the recipient. */
						email?: string | null;
						/** Message of the invite email. */
						message?: string | null;
						/** Subject of the invite email. */
						subject?: string | null;
						/** Reminder settings of the invite. */
						reminder?: {
							/** Number of days after the invite is sent before the first reminder. */
							remind_after?: number | null;
							/** Number of days before expiration to send a reminder. */
							remind_before?: number | null;
							/** Number of days between repeated reminders. */
							remind_repeat?: number | null;
						} | null;
						/** Number of days before the invite expires. */
						expiration_days?: number | null;
						/** `true` if the recipient has `sign` actions in this step. */
						has_sign_actions?: boolean | null;
					}> | null;
					/** Recipients of the step, with the document and action for each. */
					invite_actions?: Array<{
						/** ID of the invite action. */
						uuid?: string | null;
						/** Email address of the recipient. */
						email?: string | null;
						/** Action the recipient must perform: `sign`, `view`, or `approve`. */
						action?: string | null;
						/** Name of the recipient role in the document. */
						role_name?: string | null;
						/** ID of the document. */
						document_id?: string | null;
						/** Name of the document. */
						document_name?: string | null;
						/** `1` if the recipient can reassign the invite, otherwise `0`. */
						allow_reassign?: number | null;
						/** Authentication settings of the recipient. */
						authentication?: {
							/** Authentication type of the recipient, for example `password` or `phone`. */
							type?: null;
						} | null;
						/** `1` if the recipient can decline the invite, otherwise `0`. */
						decline_by_signature?: number | null;
					}> | null;
				}> | null;
				/** `true` if the documents are signed as one merged document. */
				sign_as_merged?: boolean | null;
				/** `1` if the completed documents are attached to the completion email. `null` if not set. */
				include_email_attachments?: null;
			} | null;
			/** ID of the document group template. */
			template_group_id?: string | null;
			/** Name of the document group template. */
			template_group_name?: string | null;
		}> | null;
		/** Total number of document group templates of the user. */
		document_group_template_total_count?: number | null;
	};
	'users.documentgroups.get': {
		/** List of document groups. */
		document_groups?: Array<{
			/** State of the document group, for example `created`, `pending`, or `completed`. */
			state?: string | null;
			/** ID of the document group. */
			group_id?: string | null;
			/** Documents in the group. */
			documents?: Array<{
				/** ID of the document. */
				id?: string | null;
				/** Name of the document. */
				name?: string | null;
				/** Names of the signer roles in the document. */
				roles?: Array<string> | null;
				/** Document settings. */
				settings?: {
					/** Whether the advanced signing flow is enabled for the document. */
					advanced_signing_flow?: boolean | null;
				} | null;
				/** Thumbnail URLs of the first page of the document. */
				thumbnail?: {
					/** URL of the large thumbnail. */
					large?: string | null;
					/** URL of the small thumbnail. */
					small?: string | null;
					/** URL of the medium thumbnail. */
					medium?: string | null;
				} | null;
				/** Number of pages in the document. */
				page_count?: number | null;
				/** Whether the document contains a credit card number field. */
				has_credit_card_number?: boolean | null;
			}> | null;
			/** ID of the folder the document group is in. `null` if it is not in a folder. */
			folder_id?: string | null;
			/** ID of the group invite. `null` if no invite was sent. */
			invite_id?: string | null;
			/** Name of the document group. */
			group_name?: string | null;
			/** Whether the group invite is an embedded invite. */
			is_embedded?: boolean | null;
			/** Unix timestamp of the last update, as a string. */
			last_updated?: string | null;
			/** Status of the group invite, for example `pending` or `fulfilled`. `null` if no invite was sent. */
			invite_status?: string | null;
			/** Freeform invite sent for the document group. */
			freeform_invite?: {
				/** ID of the freeform invite. `null` if none was sent. */
				id?: string | null;
			} | null;
			/** Whether the group invite has a guest signer. */
			has_guest_signer?: boolean | null;
			/** Whether a recipient declined the whole document group. */
			is_full_declined?: boolean | null;
			/** Whether the group invite is sent to a signing group. */
			has_signing_group?: boolean | null;
		}> | null;
		/** Total number of document groups owned by the user. */
		document_group_total_count?: number | null;
		/** Settings of the user's organization that apply to signing sessions. */
		originator_organization_settings?: Array<{
			/** Value of the setting, as a string. */
			value?: string | null;
			/** Name of the setting. */
			setting?: string | null;
		}> | null;
	};
	'users.folder.create': {
		/** ID of the created folder. */
		id?: string | null;
	};
	'users.folder.delete': {
		/** `true` if the folder was deleted. */
		success?: boolean | null;
	};
	'users.folder.list': {
		/** ID of the root folder. */
		id?: string | null;
		/** Name of the root folder. Always `Root`. */
		name?: string | null;
		/** Whether the folder is shared. */
		shared?: boolean | null;
		/** Unix timestamp of when the root folder was created, as a string. */
		created?: string | null;
		/** Top-level folders of the user, including system folders and team folders. */
		folders?: Array<{
			/** ID of the folder. */
			id?: string | null;
			/** Name of the folder, for example `Documents`, `Templates`, or `Trash Bin`. */
			name?: string | null;
			/** Whether the folder is shared. */
			shared?: boolean | null;
			/** Unix timestamp of when the folder was created, as a string. */
			created?: string | null;
			/** ID of the team. Team folders only. */
			team_id?: string | null;
			/** ID of the folder owner. */
			user_id?: string | null;
			/** Name of the team. Team folders only. */
			team_name?: string | null;
			/** Access type of the team folder, for example `VIEWABLE`. Team folders only. */
			team_type?: string | null;
			/** Number of subfolders in the folder, as a string. */
			folder_count?: string | null;
			/** Number of documents in the folder, as a string. Which entities are counted depends on `entity_type`. */
			document_count?: string | null;
			/** Number of templates in the folder, as a string. Which entities are counted depends on `entity_type`. */
			template_count?: string | null;
		}> | null;
		/** ID of the user. */
		user_id?: string | null;
		/** Documents directly in the root folder. Usually empty. */
		documents?: Array<Record<string, SignNowJsonValue>> | null;
		/** ID of the parent folder. Always `null` for the root folder. */
		parent_id?: string | null;
		/** Whether the folder is a system folder. Always `true` for the root folder. */
		system_folder?: boolean | null;
		/** Number of documents directly in the root folder. */
		total_documents?: number | null;
	};
	'users.folder.update': {
		/** ID of the renamed folder. */
		id?: string | null;
	};
	'users.getCurrent': {
		/** ID of the user. */
		id?: string | null;
		/** Legacy flag of a paid account: `1` or `0`. */
		pro?: number | null;
		/** Account type. */
		type?: number | null;
		/** Teams the user belongs to. */
		teams?: Array<{
			/** ID of the team. */
			id?: string | null;
			/** User's role in the team: `admin` or `member`. */
			role?: string | null;
			/** Name of the team. */
			team?: string | null;
			/** Team type: `VIEWABLE` or `SHAREABLE`. */
			type?: string | null;
			/** Team admins. */
			admins?: Array<{
				/** Internal ID of the admin. */
				id?: string | null;
				/** Email address of the admin. */
				email?: string | null;
				/** Whether the admin manages billing: `1` for yes, `0` for no. */
				billing?: number | null;
				/** Whether the admin is the primary admin. */
				primary?: boolean | null;
				/** `1` if the admin is a secondary admin, `0` otherwise. */
				is_secondary?: string | null;
				/** Whether the admin has access to team documents: `1` for yes, `0` for no. */
				document_access?: number | null;
			}> | null;
			/** Team options. */
			team_options?: {
				/** Whether templates of the team support signing links. */
				support_template_sl?: boolean | null;
				/** Whether options to copy documents are hidden for team members. */
				hide_doc_copy_options?: boolean | null;
				/** ID of the default folder for team documents. An empty string if none is set. */
				team_default_document_folder?: string | null;
			} | null;
			/** ID of the workspace the team belongs to. `null` if the team is not linked to a workspace. */
			workspace_id?: string | null;
			/** Unix timestamp of when the team was created, as a string. */
			created_since?: string | null;
			/** Number of documents in the team. */
			document_count?: number | null;
			/** Full name of the team owner. The email address if no name is set. */
			team_owner_full_name?: string | null;
		}> | null;
		/** Whether the account is active: `1` for active, `0` for inactive. */
		active?: string | null;
		/** Email addresses of the user. */
		emails?: Array<string> | null;
		/** Language of the account, for example `en`. */
		locale?: string | null;
		/** Status of connected external accounts. */
		status?: {
			/** Whether the copy token is invalid. */
			bad_copy_token?: boolean | null;
			/** Whether a copy token is set. */
			has_copy_token?: boolean | null;
			/** Whether a Salesforce account is connected. */
			has_salesforce_token?: boolean | null;
			/** Whether the cloud export token is invalid. */
			bad_cloud_export_token?: boolean | null;
			/** Whether a cloud export account is connected. */
			has_cloud_export_token?: boolean | null;
		} | null;
		/** Unix timestamp of when the account was created, as a string. */
		created?: string | null;
		/** Number of document credits. */
		credits?: number | null;
		/** Account settings as boolean flags, keyed by setting name. The set of settings depends on the account and plan. */
		settings?: { [key: string]: boolean } | null;
		/** Whether the email address of the user is verified. */
		verified?: boolean | null;
		/** Whether the account is connected to Apple. */
		appleapps?: boolean | null;
		/** Companies the user belongs to. */
		companies?: Array<{
			/** Name of the company. */
			name?: string | null;
			/** Whether the user has full access to the company. */
			full_access?: boolean | null;
		}> | null;
		/** Last name of the user. */
		last_name?: string | null;
		/** URL of the user avatar. `null` if none is set. */
		avatar_url?: string | null;
		/** First name of the user. */
		first_name?: string | null;
		/** Whether the account is connected to Google. */
		googleapps?: boolean | null;
		/** Whether the account is connected to Facebook. */
		facebookapps?: boolean | null;
		/** Whether the user is logged in. */
		is_logged_in?: boolean | null;
		/** Organization the user belongs to. */
		organization?: {
			/** ID of the organization. */
			id?: string | null;
			/** Name of the organization. */
			name?: string | null;
			/** Logos of the organization. */
			logos?: Array<Record<string, SignNowJsonValue>> | null;
			/** Teams of the organization. */
			teams?: Array<{
				/** ID of the team. */
				id?: string | null;
				/** Name of the team. */
				name?: string | null;
			}> | null;
			/** Whether the organization is active. */
			active?: boolean | null;
			/** Unix timestamp of when the organization was created, as a string. */
			created?: string | null;
			/** `1` if the organization is deleted, `0` otherwise. */
			deleted?: string | null;
			/** Email domains of the organization. */
			domains?: Array<string> | null;
			/** Unix timestamp of the last update, as a string. */
			updated?: string | null;
			/** Whether the user is an admin of the organization. */
			is_admin?: boolean | null;
			/** Whether the organization has an admin. */
			has_admin?: boolean | null;
			/** Active logo of the organization. */
			active_logo?: Array<Record<string, SignNowJsonValue>> | null;
			/** Whether the organization is a workspace. */
			is_workspace?: boolean | null;
			/** Whether the user is the super admin of the organization. */
			is_superadmin?: boolean | null;
			/** Whether single sign-on is configured for the organization. */
			has_active_sso_configuration?: boolean | null;
		} | null;
		/** Whether the account is connected to Microsoft. */
		microsoftapps?: boolean | null;
		/** Primary email address of the user. */
		primary_email?: string | null;
		/** The user's subscriptions. */
		subscriptions?: Array<{
			/** ID of the subscription. */
			id?: string | null;
			/** Internal name of the subscription plan. */
			name?: string | null;
			/** Plan level, for example `business` or `enterprise`. */
			plan?: string | null;
			/** Subscription term, in months. */
			term?: number | null;
			/** Number of seats in the subscription. */
			seats?: number | null;
			/** Whether the subscription is a trial. */
			trial?: boolean | null;
			/** Add-ons of the subscription. */
			addons?: Array<Record<string, SignNowJsonValue>> | null;
			/** Unix timestamp of when the subscription was created. */
			created?: number | null;
			/** Unix timestamp of when the subscription expires. */
			expired?: number | null;
			/** Unix timestamp of the last update. */
			updated?: number | null;
			/** User's role in the subscription, for example `super_admin`, `admin`, or `user`. */
			seat_role?: string | null;
			/** Number of seats in use. */
			used_seats?: number | null;
			/** Whether the subscription is paid by credit card. */
			credit_card?: boolean | null;
			/** Whether the subscription is a free plan. */
			is_freemium?: boolean | null;
			/** Version of the plan. */
			plan_version?: number | null;
			/** Billing cycle, in months. */
			billing_cycle?: number | null;
			/** Whether the subscription is usage-based. */
			is_usage_based?: boolean | null;
			/** ID of the subscription. Same as `id`. */
			subscription_id?: string | null;
			/** Mobile plan type. An empty string if there is none. */
			mobile_plan_type?: string | null;
			/** Email address of the subscription admin. */
			seat_admin_email?: string | null;
			/** Payment gateway details of the subscription. */
			gateway_subscription?: {
				/** Payment gateway. `null` if the subscription is not billed through a gateway. */
				gateway?: string | null;
				/** Whether the subscription renews automatically. */
				auto_renew?: boolean | null;
			} | null;
			/** Whether the subscription is usage-based without seats. */
			is_usage_based_seat_free?: boolean | null;
			/** Whether the subscription has no seat limit. */
			is_seat_free_subscription?: boolean | null;
		}> | null;
		/** Current billing period. */
		billing_period?: {
			/** End date, in `MM/DD/YYYY` format. */
			end_date?: string | null;
			/** Start date, in `MM/DD/YYYY` format. */
			start_date?: string | null;
			/** Unix timestamp of the end. */
			end_timestamp?: number | null;
			/** Unix timestamp of the start. */
			start_timestamp?: number | null;
		} | null;
		/** Number of documents the user has. */
		document_count?: number | null;
		/** Access the user has through their subscription. */
		premium_access?: {
			/** API access of the user. */
			api?: {
				/** API subscription key. */
				key?: string | null;
				/** API plan level. */
				level?: string | null;
				/** Whether API access is a trial. */
				is_trial?: boolean | null;
				/** Internal name of the API plan. */
				plan_name?: string | null;
				/** Unix timestamp of when API access started. */
				created_at?: number | null;
				/** Unix timestamp of when API access expires. */
				expired_at?: number | null;
			} | null;
			/** Plan level, for example `business` or `enterprise`. */
			plan?: string | null;
			/** Seat details. */
			seat?: {
				/** User's role in the subscription, for example `super_admin`, `admin`, or `user`. */
				role?: string | null;
			} | null;
			/** Seat of the user in the subscription. */
			user?: {
				/** Email address of the subscription admin. */
				admin?: string | null;
				/** Email address of the user. */
				email?: string | null;
				/** Status of the seat, for example `Added`. */
				status?: string | null;
				/** Username, the same as the email address. */
				username?: string | null;
				/** Last name. */
				last_name?: string | null;
				/** Unix timestamp of when the user was added to the subscription. */
				added_date?: number | null;
				/** First name. */
				first_name?: string | null;
			} | null;
			/** Whether an error occurred while checking access. */
			error?: boolean | null;
			/** Whether the subscription is a trial. */
			trial?: boolean | null;
			/** Whether the user has an active subscription. */
			active?: boolean | null;
			/** Whether the plan is a Business plan. */
			business?: boolean | null;
			/** Whether the subscription is paid by credit card. */
			credit_card?: boolean | null;
			/** Subscription details. */
			subscription?: {
				/** Subscription key. */
				key?: string | null;
				/** Internal name of the subscription plan. */
				name?: string | null;
				/** Plan of the subscription. */
				plan?: {
					/** Internal ID of the plan. */
					id?: number | null;
					/** Display name of the plan. */
					name?: string | null;
					/** Plan type, for example `web`. */
					type?: string | null;
					/** Plan level, for example `business` or `enterprise`. */
					level?: string | null;
					/** Price of the plan. */
					price?: number | null;
					/** Feature groups included in the plan. */
					groups?: Array<string> | null;
					/** Internal name of the plan. */
					plan_id?: string | null;
					/** Whether the plan is a trial. */
					is_trial?: boolean | null;
					/** Billing cycle, in months. */
					billing_cycle?: number | null;
					/** Whether the plan was bought on a marketplace. */
					is_marketplace?: boolean | null;
					/** Mobile plan type. `null` if there is none. */
					mobile_plan_type?: string | null;
				} | null;
				/** Subscription term, in months. */
				term?: number | null;
				/** Number of seats. */
				seats?: number | null;
				/** Add-ons of the subscription. */
				addons?: Array<Record<string, SignNowJsonValue>> | null;
				/** Status of the subscription, for example `active`. */
				status?: string | null;
				/** Version of the subscription. */
				version?: number | null;
				/** Whether the subscription is a corporate subscription. */
				corporate?: boolean | null;
				/** Unix timestamp of when the subscription was created. */
				created_at?: number | null;
				/** Unix timestamp of when the subscription expires. */
				expired_at?: number | null;
				/** Unix timestamp of the last update. */
				updated_at?: number | null;
				/** Number of seats in use. */
				used_seats?: number | null;
				/** Email address of the subscription admin. */
				admin_email?: string | null;
				/** Marketplace the subscription was bought on. */
				marketplace?: {
					/** Name of the marketplace. `null` if the subscription was not bought on a marketplace. */
					name?: string | null;
				} | null;
				/** Unix timestamp of when the subscription was cancelled. `null` if not cancelled. */
				cancelled_at?: number | null;
				/** Trial period details. `null` if the subscription is not a trial. */
				trial_period?: Record<string, SignNowJsonValue> | null;
				/** Serial number of the subscription. */
				serial_number?: string | null;
				/** Whether the subscription is in its grace period after expiry. */
				in_grace_period?: boolean | null;
				/** Payment gateway details of the subscription. */
				gateway_subscription?: {
					/** Payment gateway. `null` if the subscription is not billed through a gateway. */
					gateway?: string | null;
					/** Whether the subscription renews automatically. */
					auto_renew?: boolean | null;
				} | null;
				/** Unix timestamp of when the grace period ends. `null` if not in a grace period. */
				grace_period_expires_at?: number | null;
			} | null;
			/** Whether a subscription is scheduled to start later. */
			has_delayed_subscription?: boolean | null;
		} | null;
		/** Whether the account is managed through SCIM. */
		is_scim_managed?: boolean | null;
		/** Unix timestamp of the last password change. */
		password_changed?: number | null;
		/** Payment merchant accounts connected to the user. */
		merchant_accounts?: Array<{
			/** ID of the merchant account. */
			id?: string | null;
			/** Scope of the merchant account, for example `user`. */
			scope?: string | null;
			/** Default currency code, for example `USD`. */
			currency?: string | null;
			/** Currencies the merchant account supports. */
			currencies?: Array<string> | null;
			/** Name of the default currency. */
			currency_name?: string | null;
			/** Payment provider of the merchant account. */
			merchant_type?: string | null;
			/** Name of the merchant account. */
			merchant_account_name?: string | null;
		}> | null;
		/** Whether the user has access to Atticus. */
		has_atticus_access?: boolean | null;
		/** Account notifications that need attention. */
		issue_notifications?: Array<Record<string, SignNowJsonValue>> | null;
		/** Source the account was registered from. `null` if unknown. */
		registration_source?: string | null;
		/** Phone invite details of the user. `null` if none. */
		signer_phone_invite?: Record<string, SignNowJsonValue> | null;
		/** Settings of the application the request was made with. Each value is `null` if not set. */
		application_settings?: {
			/** Text of the close button in embedded sending. */
			embedded_sending_close_button_text?: string | null;
			/** Whether the close button is shown in embedded sending. */
			embedded_sending_close_button_visible?: boolean | null;
			/** Text of the continue button in embedded sending. */
			embedded_sending_continue_button_text?: string | null;
			/** Whether the continue button is shown in embedded sending. */
			embedded_sending_continue_button_visible?: boolean | null;
			/** Text of the close button in the embedded editor. */
			embedded_editor_session_close_button_text?: string | null;
		} | null;
		/** Settings of the organization the user belongs to. */
		organization_settings?: Array<{
			/** Value of the setting, as a string. */
			value?: string | null;
			/** Name of the setting. */
			setting?: string | null;
		}> | null;
		/** Primary email address after the last change. The same as `primary_email` if it was not changed. */
		modified_primary_email?: string | null;
		/** Number of documents the user has created this month, as a string. */
		monthly_document_count?: string | null;
		/** Number of documents the user has created since the account was opened. */
		lifetime_document_count?: number | null;
		/** Details of the connected cloud export account. `null` if none is connected. */
		cloud_export_account_details?: Record<string, SignNowJsonValue> | null;
	};
	'users.update': {
		/** ID of the user. */
		id?: string | null;
		/** Last name of the user. */
		last_name?: string | null;
		/** First name of the user. */
		first_name?: string | null;
	};
	'webhookSubscriptions.activate':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.callbacks.get': {
		/** Details of the callback. */
		data?: {
			/** Unique ID of the callback record. */
			id?: string | null;
			/** Duration of the callback request in seconds. */
			duration?: number | null;
			/** ID of the entity (document, document group, or template) that triggered the event. */
			entity_id?: string | null;
			/** Name of the triggered event (for example, `document.delete`). */
			event_name?: string | null;
			/** Type of entity. Possible values: `user`, `document`, `document_group`. */
			entity_type?: string | null;
			/** URL to which the webhook payload was sent. */
			callback_url?: string | null;
			/** HTTP method used for the callback request. Always `post`. */
			request_method?: string | null;
			/** Full payload sent to the callback URL. */
			request_content?: {
				/** Metadata of the event. */
				meta?: {
					/** Name of the triggered event. */
					event?: string | null;
					/** Custom metadata attached to the entity at the time the event was triggered. */
					metadata?: Array<Record<string, SignNowJsonValue>> | null;
					/** Unix timestamp of when the event occurred. */
					timestamp?: number | null;
					/** API environment URL. */
					environment?: string | null;
					/** Bearer access token. Present only if `delete_access_token` is `false`. */
					access_token?: string | null;
					/** Callback URL, including any `docid_queryparam` query parameters if configured. */
					callback_url?: string | null;
					/** ID of the user who triggered the event. */
					initiator_id?: string | null;
				} | null;
				/** Event-specific payload. The fields vary depending on the event type. The parameters listed here correspond to the `document_group.invite.declined` and `user.document_group.invite.declined` events. See the response description for per-event payload examples. */
				content?: {
					/** Status of the invite. */
					status?: string | null;
					/** ID of the user who triggered the event. */
					user_id?: string | null;
					/** ID of the document group. */
					group_id?: string | null;
					/** Step of the invite the event relates to. */
					step_order?: number | null;
					/** ID of the document the event relates to. */
					document_id?: string | null;
					/** ID of the user who triggered the event. */
					initiator_id?: string | null;
					/** Name of the document the event relates to. */
					document_name?: string | null;
					/** ID of the document group invite. */
					group_invite_id?: string | null;
					/** Email of the user who triggered the event. For SMS invitees, this is a system-generated address in the format `sms_signer_{phone_number}@no.reply`. */
					initiator_email?: string | null;
				} | null;
			} | null;
			/** Headers sent with the callback, as key-value pairs. An empty array if there are none. */
			request_headers?: { [key: string]: string } | null;
			/** Name of the application that owns the subscription. */
			application_name?: string | null;
			/** Unix timestamp of when the request completed. */
			request_end_time?: number | null;
			/** Response body returned by the callback URL. */
			response_content?: string | null;
			/** Unix timestamp of when the request was initiated. */
			request_start_time?: number | null;
			/** HTTP status code returned by the callback URL. */
			response_status_code?: number | null;
			/** ID of the event subscription that triggered this callback. */
			event_subscription_id?: string | null;
			/** Indicates whether the event subscription is currently active. */
			event_subscription_active?: boolean | null;
			/** Email of the user who owns the event subscription. */
			event_subscription_owner_email?: string | null;
		} | null;
	};
	'webhookSubscriptions.callbacks.listListOfCallbacks': {
		/** List of callback requests. */
		data?: Array<{
			/** ID of the callback request. */
			id?: string | null;
			/** Time it took to complete the callback request, in seconds. */
			duration?: number | null;
			/** ID of the entity the event subscription is attached to: a document, document group or user. */
			entity_id?: string | null;
			/** Name of the event that triggered the callback, for example `document_group.update`. */
			event_name?: string | null;
			/** Type of the entity the event subscription is attached to, for example `document`, `document_group` or `user`. */
			entity_type?: string | null;
			/** URL the callback request was sent to. */
			callback_url?: string | null;
			/** HTTP method of the callback request, for example `post`. */
			request_method?: string | null;
			/** Body of the callback request. */
			request_content?: {
				/** Event metadata. */
				meta?: {
					/** Name of the event. */
					event?: string | null;
					/** Unix timestamp of when the event occurred. */
					timestamp?: number | null;
					/** Base URL of the SignNow API environment where the event occurred. */
					environment?: string | null;
					/** Access token included in the callback. Masked in the callback log. */
					access_token?: string | null;
					/** URL the callback request was sent to. */
					callback_url?: string | null;
					/** ID of the user who initiated the event. */
					initiator_id?: string | null;
				} | null;
				/** Event-specific payload. The set of fields depends on the event, for example `group_id`, `group_invite_id`, `status` and `step_order` for document group invite events. */
				content?: Record<string, SignNowJsonValue> | null;
			} | null;
			/** Custom headers sent with the callback request. Empty if the event subscription has no custom headers. */
			request_headers?: Array<Record<string, SignNowJsonValue>> | null;
			/** Name of the application that owns the event subscription. */
			application_name?: string | null;
			/** Unix timestamp of when the response to the callback request was received. */
			request_end_time?: number | null;
			/** Body of the response returned by the callback URL, as a string. */
			response_content?: string | null;
			/** Unix timestamp of when the callback request was sent. */
			request_start_time?: number | null;
			/** HTTP status code returned by the callback URL. */
			response_status_code?: number | null;
			/** ID of the event subscription that triggered the callback. */
			event_subscription_id?: string | null;
			/** Whether the event subscription is currently active. */
			event_subscription_active?: boolean | null;
			/** Email address of the event subscription owner. */
			event_subscription_owner_email?: string | null;
		}> | null;
		/** Response metadata. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of callbacks on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. Empty if there is only one page. */
				links?: {
					/** URL of the next page. */
					next?: string | null;
					/** URL of the previous page. */
					previous?: string | null;
				} | null;
				/** Total number of callbacks that match the request. */
				total?: number | null;
				/** Maximum number of callbacks per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription': {
		/** List of callbacks. */
		data?: Array<{
			/** ID of the callback. */
			id?: string | null;
			/** Duration of the callback request, in seconds. */
			duration?: number | null;
			/** ID of the entity (document, document group, or user) the event occurred on. */
			entity_id?: string | null;
			/** Name of the event, for example `document.update`. */
			event_name?: string | null;
			/** Type of the entity: `document`, `document_group`, or `user`. */
			entity_type?: string | null;
			/** URL the callback was sent to. */
			callback_url?: string | null;
			/** HTTP method of the callback request. */
			request_method?: string | null;
			/** Payload sent to the callback URL. */
			request_content?: {
				/** Event metadata. */
				meta?: {
					/** Name of the event. */
					event?: string | null;
					/** Unix timestamp of the event. */
					timestamp?: number | null;
					/** API host the event came from. */
					environment?: string | null;
					/** Access token placeholder. Always masked as `********`. */
					access_token?: string | null;
					/** Callback URL. */
					callback_url?: string | null;
					/** ID of the user who triggered the event. */
					initiator_id?: string | null;
				} | null;
				/** Event data. The fields depend on the event; for document events they include `document_id`, `document_name`, and `user_id`. */
				content?: Record<string, SignNowJsonValue> | null;
			} | null;
			/** Custom headers sent with the callback, as key-value pairs. An empty array when no headers are set. */
			request_headers?: Record<string, SignNowJsonValue> | null;
			/** Name of the application that owns the event subscription. */
			application_name?: string | null;
			/** Unix timestamp of when the callback request ended. */
			request_end_time?: number | null;
			/** Body of the response the callback URL returned, as a string. */
			response_content?: string | null;
			/** Unix timestamp of when the callback request started. */
			request_start_time?: number | null;
			/** HTTP status code the callback URL returned. */
			response_status_code?: number | null;
			/** ID of the event subscription. */
			event_subscription_id?: string | null;
			/** Whether the event subscription is active. */
			event_subscription_active?: boolean | null;
			/** Email address of the owner of the event subscription. */
			event_subscription_owner_email?: string | null;
		}> | null;
		/** Pagination details. */
		meta?: {
			/** Pagination information for the result set. */
			pagination?: {
				/** Number of items on the current page. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array when there are no other pages; otherwise an object with `next` and/or `previous` URLs. */
				links?: { [key: string]: string } | null;
				/** Total number of items. */
				total?: number | null;
				/** Maximum number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** Number of the current page. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'webhookSubscriptions.callbacks.resend': {
		/** Result message. Always `Webhook resend successful.`. */
		message?: string | null;
	};
	'webhookSubscriptions.create': {
		/** Created event subscription. */
		data?: {
			/** ID of the event subscription. */
			id?: string | null;
		} | null;
	};
	'webhookSubscriptions.deactivate':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.delete':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.get': {
		/** Subscription details object. */
		data?: {
			/** Unique identifier of the event subscription. */
			id?: string | null;
			/** Event name that triggers the subscription. Check [list of events](/docs/guides-webhooks#entity-events). */
			event?: string | null;
			/** Action performed when the event occurs (for example, callback). */
			action?: string | null;
			/** Indicates whether the subscription is currently active. */
			active?: boolean | null;
			/** Timestamp (Unix time) indicating when the subscription was created. */
			created?: number | null;
			/** Subscription schema version. */
			version?: number | null;
			/** Internal numeric ID of the entity. */
			entity_id?: number | null;
			/** Type of entity the subscription is linked to (`document`, `document_group`, `user`). */
			entity_type?: string | null;
			/** Number of events sent (null if none or not tracked). */
			event_count?: number | null;
			/** HTTP method used for the callback request. */
			request_method?: string | null;
			/** Additional callback configuration details. */
			json_attributes?: {
				/** Whether TLS 1.2 should be used for the callback. */
				use_tls_12?: boolean | null;
				/** URL that receives the event callback. */
				callback_url?: string | null;
				/** Whether the document ID is included as a query parameter. */
				docid_queryparam?: boolean | null;
				/** Whether document metadata is included in the callback payload. */
				include_metadata?: boolean | null;
			} | null;
			/** Name of the application that owns the subscription. */
			application_name?: string | null;
			/** Unique string ID of the entity. */
			entity_unique_id?: string | null;
			/** Email address of the user who created the subscription. */
			event_subscription_owner_email?: string | null;
		} | null;
	};
	'webhookSubscriptions.list': {
		/** List of event subscriptions. */
		data?: Array<{
			/** Unique identifier of the event subscription. */
			id?: string | null;
			/** Event name that triggers the subscription. Check [list of events](/docs/guides-webhooks#entity-events). */
			event?: string | null;
			/** Action performed when the event occurs (for example, callback). */
			action?: string | null;
			/** Indicates whether the subscription is currently active. */
			active?: boolean | null;
			/** Timestamp (Unix time) indicating when the subscription was created. */
			created?: number | null;
			/** Subscription schema version. */
			version?: number | null;
			/** Internal numeric ID of the entity. */
			entity_id?: number | null;
			/** Type of entity the subscription is linked to (`document`, `document_group`, `user`). */
			entity_type?: string | null;
			/** Number of events sent (null if none or not tracked). */
			event_count?: null;
			/** HTTP method used for the callback request. */
			request_method?: string | null;
			/** Additional callback configuration details. */
			json_attributes?: {
				/** Custom headers sent with each callback request, as key-value pairs. */
				headers?: Record<string, SignNowJsonValue> | null;
				/** Secret key used to sign callback requests with HMAC. `null` if not set. */
				secret_key?: string | null;
				/** Whether TLS 1.2 should be used for the callback. */
				use_tls_12?: boolean | null;
				/** URL that receives the event callback. */
				callback_url?: string | null;
				/** Whether the document ID is included as a query parameter. */
				docid_queryparam?: boolean | null;
				/** Whether document metadata is included in the callback payload. */
				include_metadata?: boolean | null;
			} | null;
			/** Name of the application that owns the subscription. */
			application_name?: string | null;
			/** Unique string ID of the entity. */
			entity_unique_id?: string | null;
			/** Email address of the user who created the subscription. */
			event_subscription_owner_email?: string | null;
		}> | null;
		/** Metadata for pagination. */
		meta?: {
			/** Pagination details. */
			pagination?: {
				/** Number of items returned in this response. */
				count?: number | null;
				/** Links to the adjacent pages. An empty array if there are no other pages. */
				links?: {
					/** URL of the next page. Returned only if there is a next page. */
					next?: string | null;
					/** URL of the previous page. Returned only if there is a previous page. */
					previous?: string | null;
				} | null;
				/** Total number of items available. */
				total?: number | null;
				/** Number of items per page. */
				per_page?: number | null;
				/** Total number of pages. */
				total_pages?: number | null;
				/** The current page number. */
				current_page?: number | null;
			} | null;
		} | null;
	};
	'webhookSubscriptions.update':
		| Record<string, SignNowJsonValue>
		| {
				/** SignNow accepted the call; it answered with no body. */ success: true;
		  };
};
