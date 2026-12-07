// Generated from the ZohoWorkDrive API reference (https://github.com/zoho/zohoworkdrive-oas/tree/e372b16eaabf43d755884cababfb867f64a0be9c/v1.0,
// fetched 2026-12-08); zohoworkdrive-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoWorkDriveJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoWorkDriveJsonValue[]
	| { [key: string]: ZohoWorkDriveJsonValue | undefined };

export const ZOHOWORKDRIVE_OPERATION_IDS = [
	'actions.emptyMyFolderTrash',
	'category.createTemplate',
	'category.files.deleteMany',
	'category.files.list',
	'category.get',
	'category.update',
	'category.updateTemplate',
	'changes.get',
	'changes.getListRecent',
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.submissions.list',
	'collections.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.update',
	'createzip.createZipFile',
	'customFields.delete',
	'customFields.update',
	'customMetadata.createMultiple',
	'customMetadata.delete',
	'customMetadata.update',
	'dataTemplates.createCustomField',
	'dataTemplates.customFields.list',
	'dataTemplates.delete',
	'dataTemplates.update',
	'download.get',
	'downloadprogress.downloadProgress',
	'fileSummaries.generateFileSummary',
	'fileSummaries.get',
	'files.breadcrumbs.list',
	'files.comments.list',
	'files.copyMultipleFolders',
	'files.createLink',
	'files.createNative',
	'files.customMetadata.list',
	'files.filequery.list',
	'files.get',
	'files.getList',
	'files.importToNative',
	'files.links.list',
	'files.listChildren',
	'files.permissions.list',
	'files.previewinfo.list',
	'files.saveResourceAsTemplate',
	'files.startWorkflowForFolder',
	'files.statistics.list',
	'files.unZip',
	'files.update',
	'files.updateMany',
	'files.versions.list',
	'files.workflowInstances.list',
	'folders.create',
	'groupmembers.addMemberInGroup',
	'groupmembers.delete',
	'groupmembers.get',
	'groupmembers.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.groupmembers.list',
	'groups.update',
	'labels.addResource',
	'labels.create',
	'labels.delete',
	'labels.files.deleteMany',
	'labels.get',
	'labels.update',
	'libraries.categories.list',
	'libraries.fetchPublic',
	'libraries.files.list',
	'libraries.get',
	'libraries.permissions.list',
	'libraries.update',
	'links.createExternalShare',
	'links.delete',
	'links.get',
	'links.update',
	'members.createTeamFolder',
	'members.delete',
	'members.update',
	'multizip.multiDownload',
	'myFolders.files.list',
	'myFolders.folders.list',
	'myFolders.links.list',
	'myFolders.trashedfiles.list',
	'permissions.createFilesFoldersShare',
	'permissions.delete',
	'permissions.get',
	'permissions.update',
	'resourceProperties.get',
	'settings.update',
	'settings.updateSettings',
	'stream.chunkFileUpload',
	'submissions.files.list',
	'teamFolders.createTeamFolder',
	'teamFolders.delete',
	'teamFolders.files.list',
	'teamFolders.folders.list',
	'teamFolders.get',
	'teamFolders.links.list',
	'teamFolders.members.list',
	'teamFolders.mydrafts.list',
	'teamFolders.settings.list',
	'teamFolders.trashedfiles.list',
	'teamFolders.unreadfiles.list',
	'teamFolders.update',
	'teams.collections.list',
	'teams.createDataTemplate',
	'teams.currentuser.list',
	'teams.dataTemplates.list',
	'teams.get',
	'teams.groups.list',
	'teams.libraries.list',
	'teams.list',
	'teams.records.list',
	'teams.settings.list',
	'teams.teamFolders.list',
	'teams.update',
	'teams.users.list',
	'teams.workflows.list',
	'transitions.workflowactions.list',
	'upload.newVersion',
	'uploadSessions.chunkRevisionUploadCommitSession',
	'uploadSessions.chunkRevisionUploadCreateSession',
	'uploadSessions.chunkUploadCommitSession',
	'uploadSessions.chunkUploadCreateSession',
	'uploadSessions.chunkUploadStatus',
	'uploadprogress.uploadStatus',
	'users.collaborators.list',
	'users.favoritedfiles.list',
	'users.get',
	'users.groups.list',
	'users.incomingfiles.list',
	'users.incomingfolders.list',
	'users.inviteNew',
	'users.labeledfiles.list',
	'users.labels.list',
	'users.libraries.list',
	'users.me.list',
	'users.myFolders.list',
	'users.recentfiles.list',
	'users.suggestedfiles.list',
	'users.update',
	'users.workflowInstances.list',
	'versions.delete',
	'versions.restoreTo',
	'workflowInstances.delete',
	'workflowInstances.get',
	'workflowInstances.performTransitionForWorkflowInstance',
	'workflowInstances.transitionusers.list',
	'workflowInstances.workflowactions.list',
	'workflows.workflowInstances.list',
	'zipprogress.zipProgressFile',
] as const;

export type ZohoWorkDriveOperationId =
	(typeof ZOHOWORKDRIVE_OPERATION_IDS)[number];

export type ZohoWorkDriveOperationInputs = {
	'actions.emptyMyFolderTrash': {
		data?: {
			/** The JSON:API resource type. Always "actions". */
			type: 'actions';
			/** The unique JSON:API resource identifier for this actions object. */
			id: string;
			attributes?: {
				/** Unique ID of team member's my folders */
				parent_id?: string;
			};
		};
	};
	'category.createTemplate': {
		data?: {
			/** The JSON:API resource type. Always "category". */
			type: 'category';
			attributes?: {
				/** Name of the category */
				category_name?: string;
				/** The template library ID of My Templates/Org Templates where the category is to be created */
				library_id?: string;
			};
		};
	};
	'category.files.deleteMany': {
		/** The template category ID */
		category_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			/** The unique JSON:API resource identifier for this files object. */
			id: string;
			attributes?: {
				/** The template ID */
				resource_id?: string;
			};
		};
	};
	'category.files.list': {
		/** The template category ID */
		category_id: string;
		/** Value could be documents (Writer) or spreadsheets (Sheet) */
		'filter[type]'?: string;
		/** Sort pattern: sort=<sortType> or sort=-<sortType>; minus indicates descending */
		sort?: string;
	};
	'category.get': {
		/** The template category ID */
		category_id: string;
	};
	'category.update': {
		/** The template category ID */
		category_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "category". */
					type: 'category';
					attributes?: {
						/** The new name of the category */
						category_name?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "category". */
					type: 'category';
					attributes?: {
						/** The integer 61 to delete a template category */
						status?: number;
					};
			  };
	};
	'category.updateTemplate': {
		/** The category_id into which the template needs to be put */
		category_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			/** The unique JSON:API resource identifier for this files object. */
			id: string;
			attributes?: {
				/** The resource ID of the Zoho format file, which is to be saved as a template */
				resource_id?: string;
			};
		};
	};
	'changes.get': {
		/** The unique ID of My Folders, Team Folder, or any sub folder. */
		resource_id: string;
		/** Set the token value as one of these: latest (to check changes from current time), milliseconds, date format (yyyy-mm-dd), or date-time format (yyyy-mm-dd hh:mm:ss). */
		'page[token]':
			| 'latest'
			| 'milliseconds'
			| 'yyyy-mm-dd'
			| 'yyyy-mm-dd hh:mm:ss';
		/** Page limit refers to the total page results required in the API response. A single page contains 50 results (files and/or folders). Maximum value is 1000. */
		'page[limit]'?: string;
	};
	'changes.getListRecent': {
		/** Use the page token received from the above API */
		'page[next]': string;
	};
	'collections.create': {
		data?:
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** A unique ID of the destination folder where the collected files get uploaded. */
						parent_id?: string;
						/** The name of the collection. */
						collection_name?: string;
						/** A note is used as a reference by the creator of the collection. This note is only visible to the creator of the collection. */
						personal_note?: string;
						/** A note for users who upload via the collection link. */
						uploader_note?: string;
						/** The date when the collection link expires. The date should be in the format: YYYY-MM-dd / YYYY-MM-dd HH:mm */
						expiration_date?: string;
						/** To set the collection link's visibility to either internal organization members or anyone on the internet. */
						is_external?: boolean;
						/** Set "true" to apply a file upload count limit per user. */
						set_upload_limit?: boolean;
						/** To set the maximum file upload count limit per user. */
						upload_limit_per_user?: number;
						/** To set the maximum file upload size limit. */
						upload_file_size_limit?: string;
						/** To upload files with the same name as versions to the existing file; otherwise files will be added separately. */
						override_name_exist?: boolean;
						/** To notify every user submission with bell notification (web), push notification (mobile), and email notification. */
						notify_every_submissions?: boolean;
						/** To create a separate folder for each user to store their files. For an external collection, user name will be the default folder name. If phone numbers and email addresses are requested from users, these can also be set as folder names. Possible values can be name/email/phone. */
						each_user_each_folder_fields?: Array<string>;
						/** To set whether to request user data or not. For an external collection link, this field is mandatory. */
						request_user_data?: boolean;
						/** The field where the user data such as name, phone number, and email address are collected. For an external collection link, the name field is mandatory and selected by default. */
						input_fields?: Array<{
							/** User-visible field label. */
							field_name?: string;
							/** Field data type. Supported values include TEXT, EMAIL_ID, PHONE. */
							field_type?: string;
							/** Set true when this field captures the uploader name. */
							is_name_field?: boolean;
						}>;
					};
			  }
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** A unique ID of the destination folder where the collected files get uploaded. */
						parent_id?: string;
						/** The name of the collection. */
						collection_name?: string;
						/** A note is used as a reference by the creator of the collection. This note is only visible to the creator of the collection. */
						personal_note?: string;
						/** A note for users who upload via the collection link. */
						uploader_note?: string;
						/** The date when the collection link expires. The date should be in the format: YYYY-MM-dd / YYYY-MM-dd HH:mm */
						expiration_date?: string;
						/** To set the collection link's visibility to either internal organization members or anyone on the internet. */
						is_external?: boolean;
						/** To limit the size of a single file during submission. */
						upload_file_size_limit?: string;
						/** To upload files with the same name as versions to the existing file; otherwise files will be added separately. */
						override_name_exist?: boolean;
						/** To notify every user submission with bell notification (web), push notification (mobile), and email notification. */
						notify_every_submissions?: boolean;
						/** To create a separate folder for each user to store their files. For an internal collection, the user name will be the default folder name. */
						each_user_each_folder_fields?: Array<string>;
					};
			  };
	};
	'collections.delete': {
		/** A unique ID that represents a collection. */
		collection_id: string;
	};
	'collections.get': {
		/** A unique ID that represents a collection. */
		collection_id: string;
	};
	'collections.submissions.list': {
		/** A unique ID that represents a collection. */
		collection_id: string;
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset pagination returns 50 items by default. Offset indicates from where the listing should start. */
		'page[offset]'?: string;
	};
	'collections.update': {
		/** A unique ID that represents a collection. */
		collection_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** To set the collection link's visibility to either internal organization members or anyone on the internet. In this case, the value should be true. */
						is_external?: boolean;
						/** To set whether to request user data or not. For external collection link, the request user data is mandatory. */
						request_user_data?: boolean;
						/** User input fields array. Examples: field_name, field_type, is_name_field. */
						input_fields?: Array<{
							/** User-visible field label. */
							field_name?: string;
							/** Field data type. Supported values include TEXT, EMAIL_ID, PHONE. */
							field_type?: string;
							/** Set true when this field captures the uploader name. */
							is_name_field?: boolean;
						}>;
					};
			  }
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** Set the state as stop to disable the collection. */
						state?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** The name of the collection */
						collection_name?: string;
						/** The date when the collection link expires. Date should be in the format of YYYY-MM-dd / YYYY-MM-dd HH:mm */
						expiration_date?: string;
						/** To set the maximum upload count limit per user. */
						upload_limit_per_user?: number;
						/** Set each_user_each_folder as false if you do not want to create a separate folder for each user who uploads files using the collection link. */
						each_user_each_folder?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** Set the state as reactivate to enable the collection. */
						state?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "collections". */
					type: 'collections';
					attributes?: {
						/** To set the collection link's visibility to either internal organization members or anyone on the internet. In this case, the value should be false. */
						is_external?: boolean;
					};
			  };
	};
	'comments.create': {
		data?:
			| {
					/** The JSON:API resource type. Always "comments". */
					type: 'comments';
					attributes?: {
						/** Unique ID of the file */
						resource_id?: string;
						/** Reply text to add */
						comment_html?: string;
						/** Unique ID of the comment to reply to */
						parent_comment_id?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "comments". */
					type: 'comments';
					attributes?: {
						/** Unique ID of the file */
						resource_id?: string;
						/** Comment text to add */
						comment_html?: string;
					};
			  };
	};
	'comments.delete': {
		/** Unique ID of the comment */
		comment_id: string;
	};
	'comments.get': {
		/** Unique ID of the comment */
		comment_id: string;
	};
	'comments.update': {
		/** Unique ID of the comment */
		comment_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "comments". */
					type: 'comments';
					attributes?: {
						/** Set to "true" to resolve the comment */
						resolved?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "comments". */
					type: 'comments';
					attributes?: {
						/** Updated comment text */
						comment_html?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "comments". */
					type: 'comments';
					attributes?: {
						/** Set to "false" to reopen the comment */
						resolved?: boolean;
					};
			  };
	};
	'createzip.createZipFile': {
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** The unique IDs of the file/folder, separated by commas. */
				resource_id?: string;
				/** The name of the ZIP file. */
				name?: string;
				/** The Unique ID of the destination folder. */
				destination_id?: string;
			};
		};
	};
	'customFields.delete': {
		/** A unique ID of the custom field. */
		custom_field_id: string;
	};
	'customFields.update': {
		/** A unique ID of the custom field. */
		custom_field_id: string;
		data?: {
			/** The JSON:API resource type. Always "customfields". */
			type: 'customfields';
			attributes?: {
				/** Updated display name of the custom field. */
				display_name?: string;
				/** Variables used for different data types in field properties. */
				field_properties?: {
					/** Set true to make this custom field mandatory. */
					is_mandatory?: boolean;
				};
				/** List of choices for choice type custom fields with add, update, or delete operations. */
				choices?: Array<{
					/** Display value for this choice item. */
					key?: string;
					/** Updated value for the existing choice item. */
					value?: string;
					/** Operation to apply on this choice item: add, update, or delete. */
					operation?: string;
				}>;
			};
		};
	};
	'customMetadata.createMultiple': {
		data?:
			| Array<{
					/** The JSON:API resource type. Always "custommetadata". */
					type: 'custommetadata';
					attributes: {
						/** A unique ID of the file or folder. */
						resource_id?: string;
					};
			  }>
			| {
					/** The JSON:API resource type. Always "custommetadata". */
					type: 'custommetadata';
					attributes?: {
						/** A unique ID of the file or folder. */
						resource_id?: string;
						/** A unique ID of the data template. */
						data_template_id?: string;
						/** List of custom fields with value. */
						custom_data?: Array<{
							/** A unique ID of the custom field. */
							custom_field_id?: string;
							/** The value assigned to the custom field. */
							value?: string;
						}>;
					};
			  };
	};
	'customMetadata.delete': {
		/** A unique ID that represents the association of a file/folder to a data template. */
		custommetadata_id: string;
	};
	'customMetadata.update': {
		/** A unique ID that represents the association of a file/folder to a data template. */
		custommetadata_id: string;
		data?: {
			/** The JSON:API resource type. Always "custommetadata". */
			type: 'custommetadata';
			attributes?: {
				/** List of custom fields with value. */
				custom_data?: Array<{
					/** A unique ID of the custom field. */
					custom_field_id?: string;
					/** The value assigned to the custom field. */
					value?: string;
				}>;
			};
		};
	};
	'dataTemplates.createCustomField': {
		/** A unique ID of the data template. */
		data_template_id: string;
		data?: {
			/** The JSON:API resource type. Always "customfields". */
			type: 'customfields';
			attributes?: {
				/** A name for the custom field. */
				display_name?: string;
				/** This represents the data type of the custom field. Supported values: text, multiline_text, number, datetime, date, yes_or_no, dropdown, radio, checkbox, email, multi_email. */
				type?: string;
				/** This represents the variables used for different data types. */
				field_properties?: {
					/** Description for the custom field. */
					description?: string;
					/** Set true to make this custom field mandatory. */
					is_mandatory?: boolean;
					/** Default value to prefill for the custom field. */
					default_value?: string;
				};
				/** List of choices for choice type custom fields (dropdown, radio, checkbox). */
				choices?: Array<{
					/** Display value for this choice item. */
					key?: string;
				}>;
			};
		};
	};
	'dataTemplates.customFields.list': {
		/** A unique ID of the data template. */
		data_template_id: string;
	};
	'dataTemplates.delete': {
		/** A unique ID of the data template that needs to be deleted. */
		data_template_id: string;
	};
	'dataTemplates.update': {
		/** A unique ID of the data template. */
		data_template_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "datatemplates". */
					type: 'datatemplates';
					attributes?: {
						/** A description for the data template. */
						description?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "datatemplates". */
					type: 'datatemplates';
					attributes?: {
						/** Mention true if you want to keep the data template active and false to disable it. */
						status?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "datatemplates". */
					type: 'datatemplates';
					attributes?: {
						/** A name for the data template. */
						name?: string;
					};
			  };
	};
	'download.get': {
		/** The unique ID of the file resource. */
		resource_id: string;
		/** The version number of the file to download. */
		version: string;
	};
	'downloadprogress.downloadProgress': {
		/** WMS key returned from Download Multiple Files/Folders as ZIP. Format: {zuid}_{wms_key_in_api_response}. */
		progressid: string;
	};
	'fileSummaries.generateFileSummary': {
		data?: {
			/** The JSON:API resource type. Always "filesummary". */
			type: 'filesummary';
			attributes?: {
				/** unique ID of the file for which the summary is to be generated. */
				resource_id?: string;
				/** unique ID of the team or organization. */
				org_id?: string;
			};
		};
	};
	'fileSummaries.get': {
		/** The unique ID of the file whose summary you want to retrieve. */
		resource_id: string;
	};
	'files.breadcrumbs.list': {
		/** The unique ID of the file/folder. */
		resource_id: string;
	};
	'files.comments.list': {
		/** The unique ID of the file. */
		resource_id: string;
	};
	'files.copyMultipleFolders': {
		/** The unique ID of the destination folder */
		resource_id: string;
		data?:
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes: {
						/** unique ID of the source file or folder */
						resource_id?: string;
					};
			  }>
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** unique ID of the source file or folder */
						resource_id?: string;
					};
			  };
	};
	'files.createLink': {
		/** The unique ID of the destination folder */
		resource_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** display name for the link file. This is the name that will appear in WorkDrive instead of the raw URL. */
				name?: string;
				/** web URL you want to store as a link file in WorkDrive. This URL will be saved and treated like a file, allowing you to organize and access it within your WorkDrive account. */
				url_link?: string;
			};
		};
	};
	'files.createNative': {
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** The name of the new native document/sheet/presentation file. */
				name?: string;
				/** Allowed service types are: zohosheet (Zoho Sheet Native), zw (Zoho Writer Native), and zohoshow (Zoho Show ? Presentation Native). */
				service_type?: string;
				/** The unique ID of the folder/team folder, which will be listed under. */
				parent_id?: string;
			};
		};
	};
	'files.customMetadata.list': {
		/** unique ID of the file or folder. */
		resource_id: string;
	};
	'files.filequery.list': {
		/** The unique identifier of the file you want to query */
		resource_id: string;
		/** The unique identifier of your organization or team. This ensures the request is executed within the correct WorkDrive account context. */
		'filter[orgId]': string;
		/** The query or prompt to run on the file content, for example key points in this file. If omitted, only query status is returned and no answer is generated. */
		'filter[question]': string;
	};
	'files.get': {
		/** The unique ID of the file/folder */
		resource_id: string;
	};
	'files.getList': {
		/** The unique ID of the folder. */
		folder_id: string;
		/** To filter by resource type. Eg. filter[type]=allfiles. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Set "false" to avoid externally uploaded folders. */
		'filter[externalUpload]'?: string;
		/** Filter resources by their file extensions. Eg. filter[extension]=docx,jpeg. */
		'filter[extension]'?: string;
		/** Limit indicates the number of items to be listed (maximum 50). */
		'page[limit]'?: string;
		/** Offset pagination returns 50 items by default. Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Cursor pagination returns 1000 items by default. For the initial request, use 0. From the second request, use the page token from the API response. */
		'page[next]'?: string;
		/** Mention the required params to be included in the response attribute. */
		'fields[files]'?:
			| 'parent_id'
			| 'status_change_time_in_millisecond'
			| 'created_time_in_millisecond'
			| 'capabilities'
			| 'type'
			| 'name'
			| 'storage_info';
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time, size, extension, type. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'files.importToNative': {
		/** The unique ID of the destination folder */
		resource_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** unique ID of the imported file. */
				resource_id?: string;
				/** name of the file. */
				name?: string;
			};
		};
	};
	'files.links.list': {
		/** The unique ID of the file/folder. */
		resource_id: string;
		/** Filter links by type. Allowed values: custom, download. */
		'filter[type]'?: 'custom' | 'download';
	};
	'files.listChildren': {
		resource_id: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'files.permissions.list': {
		/** The unique ID of the file/folder. */
		resource_id: string;
	};
	'files.previewinfo.list': {
		/** The unique ID of the file. */
		resource_id: string;
	};
	'files.saveResourceAsTemplate': {
		/** The template library ID of My Templates/Org Templates/Public Templates where the template is to be saved */
		library_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** The resource ID of the Zoho format file, which is to be saved as a template */
				resource_id?: string;
				/** Name of the newly saved template */
				name?: string;
			};
		};
	};
	'files.startWorkflowForFolder': {
		/** The unique ID of the file or folder. */
		resource_id: string;
		data?: {
			/** The JSON:API resource type. Always "workflowinstances". */
			type: 'workflowinstances';
			attributes?: {
				/** The ID of the workflow to initiate on the selected resource. */
				workflow_id?: string;
				/** Provide During Action values for the initial transition when configured (for example: approvers, reviewers, due dates, or other fields), as shown in the payload. Use the Get Actions for a Transition API to fetch configured During Actions and construct this payload. To get the start transition… */
				during_action_info?: Array<{
					/** The ID of the configured During Action. Provide this for each entry in during_action_info. Use the Get Actions for a Transition API and copy the action ID from its response. */
					action_id?: string;
					/** The details payload for this action_id entry in during_action_info. Build this object from the Get Actions for a Transition API response, include only the fields configured for that action (for example, custom_meta_details), and provide non-empty values for mandatory fields. */
					details?: {
						/** Custom metadata values for this action. Build this object from the Get Actions for a Transition API response and include data_template_id and custom_data for the configured fields only. For each custom_data item, pass custom_field_id and value in the expected format for that field type. If a… */
						custom_meta_details?: {
							/** The ID of the data template configured in this action. Get this from the Get Actions for a Transition API response under custom_meta_details. */
							data_template_id?: string;
							/** The list of field values for this data_template_id. Include only configured fields from the Get Actions for a Transition API response. Each item must include custom_field_id and value in the expected format for that field type. If a field is marked Mandatory in workflow configuration, you must… */
							custom_data?: Array<{
								/** The ID of the configured custom field in custom_meta_details.custom_data. Get this from the Get Actions for a Transition API response. */
								custom_field_id?: string;
								/** The value for this custom_field_id. Provide the value in the expected format for that field type (for example: string, number, boolean, epoch milliseconds for date or datetime, single choice, or array for multi-value fields). If the field is marked Mandatory in workflow configuration, you must… */
								value?: string;
							}>;
						};
					};
				}>;
			};
		};
	};
	'files.statistics.list': {
		/** The unique ID of the file/folder. */
		resource_id: string;
	};
	'files.unZip': {
		/** The unique ID of the destination folder where the zip file is extracted to. */
		resource_id: string;
		data?: {
			/** The JSON:API resource type. Always "unzip". */
			type: 'unzip';
			attributes?: {
				/** The unique ID of the zip file. */
				resource_id?: string;
				/** Set value as "false". */
				selected_file_extraction?: boolean;
				/** Set value as "No". */
				merge?: string;
			};
		};
	};
	'files.update': {
		/** Folder ID */
		resource_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** unique ID of the destination folder */
						parent_id?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set this attribute to false to remove the Index view. */
						is_index_layout_file?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** The new name of the file or folder. */
						name?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Allowed status value: 61 ? Indicates that the item is Deleted. */
						status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set as "true" to remove the file from favorites. */
						favorite?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set as "false" to remove from favorites. */
						favorite?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Allowed status value: 1 ? Indicates that the item is Active. */
						status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Allowed status value: 51 ? Indicates that the item is in the Trash. */
						status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set this attribute to false to enable editing again. */
						is_marked_final?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Allowed value for lock status: 1 ? Indicates that the file is locked. */
						lock_status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Allowed value for unlock status: 2 ? Indicates that the file is unlocked. */
						lock_status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set this attribute to true to mark the file as final. */
						is_marked_final?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set this attribute to true to add the file as the Index view. */
						is_index_layout_file?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** new web URL you want to associate with the Link file. This will replace the existing URL. */
						url_link?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					attributes?: {
						/** Set the value as "1" to mark the file as ready. */
						status?: number;
					};
			  };
	};
	'files.updateMany': {
		data:
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** Allowed status value: 51 ? Indicates that the item is in the Trash. */
						status?: number;
					};
			  }>
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** Set as "true" to remove the file from favorites. */
						favorite?: boolean;
					};
			  }>
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** unique ID of the destination folder */
						parent_id?: string;
					};
			  }>
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** Set as "false" to remove from favorites. */
						favorite?: boolean;
					};
			  }>
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** Allowed status value: 1 ? Indicates that the item is Active. */
						status?: number;
					};
			  }>
			| Array<{
					/** The JSON:API resource type. Always "files". */
					type: 'files';
					/** The unique JSON:API resource identifier for this files object. */
					id: string;
					attributes: {
						/** Allowed status value: 61 ? Indicates that the item is Deleted. */
						status?: number;
					};
			  }>;
	};
	'files.versions.list': {
		/** The unique ID of the file. */
		resource_id: string;
	};
	'files.workflowInstances.list': {
		/** The unique ID of the file or folder. */
		resource_id: string;
		/** Allowed values: "in_progress" or "completed". Use this filter to retrieve workflow instances based on their current execution state. */
		'filter[status]'?: string;
		/** Items per page (max 50). */
		'page[limit]'?: string;
		/** Pagination offset. */
		'page[offset]'?: string;
	};
	'folders.create': {
		data: {
			type: 'files';
			attributes: {
				name: string;
				parent_id: string;
			};
		};
	};
	'groupmembers.addMemberInGroup': {
		data?: {
			/** The JSON:API resource type. Always "groupmembers". */
			type: 'groupmembers';
			attributes?: {
				/** Unique ID that represents group members */
				member_zuid?: string;
				/** Unique ID of the group where members are added */
				group_id?: string;
				/** Role ID for group member: 30=Group Admin, 31=Group Member */
				role_id?: number;
			};
		};
	};
	'groupmembers.delete': {
		/** Unique ID of the group member who will be removed from the group */
		group_member_id: string;
	};
	'groupmembers.get': {
		/** Unique ID of the group member */
		group_member_id: string;
	};
	'groupmembers.update': {
		/** Unique ID of the group member */
		group_member_id: string;
		data?: {
			/** The JSON:API resource type. Always "groupmembers". */
			type: 'groupmembers';
			attributes?: {
				/** New role ID for group member: 30=Group Admin, 31=Group Member */
				role_id?: number;
			};
		};
	};
	'groups.create': {
		data?: {
			/** The JSON:API resource type. Always "groups". */
			type: 'groups';
			attributes?: {
				/** Name of the group */
				name?: string;
				/** Unique ID of the team */
				parent_id?: string;
				/** Detailed overview of the group */
				description?: string;
				/** Type of the group: 1 - WorkDrive Group, 2 - ZohoOne Group */
				type?: number;
			};
		};
	};
	'groups.delete': {
		/** Unique ID of the group */
		group_id: string;
	};
	'groups.get': {
		/** Unique ID of the group */
		group_id: string;
	};
	'groups.groupmembers.list': {
		/** Unique ID of the group */
		group_id: string;
	};
	'groups.update': {
		/** Unique ID of the group */
		group_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "groups". */
					type: 'groups';
					attributes?: {
						/** New name of the group */
						name?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "groups". */
					type: 'groups';
					attributes?: {
						/** Brief description of the group */
						description?: string;
					};
			  };
	};
	'labels.addResource': {
		/** The unique ID of a label */
		label_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			/** The unique JSON:API resource identifier for this files object. */
			id: string;
			attributes?: {
				/** A unique ID of the file or folder */
				resource_id?: string;
			};
		};
	};
	'labels.create': {
		data?: {
			/** The JSON:API resource type. Always "labels". */
			type: 'labels';
			attributes?: {
				/** Name of the label */
				name?: string;
				/** Color to represent the label. It refers to the 6-digit color code. */
				color?: string;
				/** A unique ID of the team member that is created when a member is added in a team. */
				user_id?: string;
			};
		};
	};
	'labels.delete': {
		/** The unique ID of a label */
		label_id: string;
	};
	'labels.files.deleteMany': {
		/** The unique ID of a label */
		label_id: string;
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			/** The unique JSON:API resource identifier for this files object. */
			id: string;
			attributes?: {
				/** A unique ID of the file or folder */
				resource_id?: string;
			};
		};
	};
	'labels.get': {
		/** The unique ID of a label */
		label_id: string;
	};
	'labels.update': {
		/** The unique ID of a label */
		label_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "labels". */
					type: 'labels';
					attributes?: {
						/** Color to represent the label. It refers to the 6-digit color code. */
						color?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "labels". */
					type: 'labels';
					attributes?: {
						/** Name of the label */
						name?: string;
					};
			  };
	};
	'libraries.categories.list': {
		/** The template library ID of My Templates/Org Templates/Public Templates */
		library_id: string;
	};
	'libraries.fetchPublic': {
		/** The value should be the integer 2 for the template library */
		'filter[type]'?: string;
		/** The value should be the string template denoting template library */
		'filter[space]'?: string;
	};
	'libraries.files.list': {
		/** The template library ID of My Templates/Org Templates/Public Templates */
		library_id: string;
		/** Value could be documents (Writer) or spreadsheets (Sheet) */
		'filter[type]'?: string;
		/** Use this filter to fetch templates within a particular template category */
		'filter[category_id]'?: string;
		/** Sort pattern: sort=<sortType> or sort=-<sortType>; minus indicates descending */
		sort?: string;
	};
	'libraries.get': {
		/** The template library ID of My Templates/Org Templates/Public Templates */
		library_id: string;
	};
	'libraries.permissions.list': {
		/** The template library ID of My Templates/Org Templates/Public Templates */
		library_id: string;
	};
	'libraries.update': {
		/** The template library ID of My Templates/Org Templates/Public Templates */
		library_id: string;
		data?: {
			/** The JSON:API resource type. Always "libraries". */
			type: 'libraries';
			attributes?: {
				/** Object pattern for changing sort type and sort order in a template library */
				view_pref?: {
					/** Sort field used for listing resources in the library. */
					sort_by?: string;
					/** Sort order for the selected sort field. */
					sort_order?: string;
					/** Filter value to narrow down listed resources. */
					filtered_by?: string;
					/** Layout preference for the library listing. */
					layout?: string;
				};
			};
		};
	};
	'links.createExternalShare': {
		data?:
			| {
					/** The JSON:API resource type. Always "links". */
					type: 'links';
					attributes?: {
						/** Unique ID of the file/folder */
						resource_id?: string;
						/** Name of the link to be shared */
						link_name?: string;
						/** Set as "true" if user info is required */
						request_user_data?: boolean;
						/** Set as "true" to allow download */
						allow_download?: boolean;
						/** Password to secure the shared link */
						password_text?: string;
						/** Required user fields when request_user_data is true */
						input_fields?: Array<{
							/** User-visible field label. */
							field_name?: string;
							/** Field data type. Supported values include TEXT, EMAIL_ID, PHONE. */
							field_type?: string;
							/** Set true when this field captures the uploader name. */
							is_name_field?: boolean;
						}>;
						/** Role ID to apply to the newly created link. Allowed values: 5 (Editor), 6 (View & Comment), 7 (Upload), 34 (Viewer). For folders: Editor, Upload, Viewer. For native files (Document, Spreadsheet, Presentation): Editor, View & Comment, Viewer. For other files: Viewer only. */
						role_id?: number;
						/** If set any date, the share link will be deactivated after the expiry date. Format: yyyy-mm-dd hh:mm:ss (hh is in 24-hour format). */
						expiration_date?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "links". */
					type: 'links';
					attributes?: {
						/** Unique ID of the file/folder */
						resource_id?: string;
						/** Name of the link to be shared */
						link_name?: string;
						/** Should be "false" */
						request_user_data?: boolean;
						/** Should be "true" */
						allow_download?: boolean;
						/** Expiration time of the shared link. By default, the link won't expire. This field is optional. Format: yyyy-mm-dd hh:mm:ss (hh is in 24-hour format). */
						expiration_date?: string;
						/** Maximum number of downloads allowed for the link */
						download_link?: {
							/** Maximum number of downloads allowed per user. */
							download_limit?: number;
						};
					};
			  };
	};
	'links.delete': {
		/** Unique ID of the shared link */
		link_id: string;
	};
	'links.get': {
		/** Unique ID of the shared link */
		link_id: string;
	};
	'links.update': {
		/** Unique ID of the shared link */
		link_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "links". */
					type: 'links';
					attributes?: {
						/** Set as "true" or "false" to allow or restrict downloads */
						allow_download?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "links". */
					type: 'links';
					attributes?: {
						/** Expiration time of the shared link. By default, the link won't expire. This field is optional. Format: yyyy-mm-dd hh:mm:ss (hh is in 24-hour format). */
						expiration_date?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "links". */
					type: 'links';
					attributes?: {
						/** Set as "true" or "false" to enable or disable password protection */
						is_password_protected?: boolean;
						/** New password for the shared link */
						password_text?: string;
					};
			  };
	};
	'members.createTeamFolder': {
		data?:
			| {
					/** The JSON:API resource type. Always "members". */
					type: 'members';
					attributes?: {
						/** The unique ID of a team folder. */
						resource_id?: string;
						/** Allowed value: "workspace". */
						shared_type?: string;
						/** The email of the user who will be added to the team folder. */
						email_id?: string;
						/** The ID that represents the role given to the member in the team folder. Allowed values: 1 (Admin), 2 (Organizer), 5 (Editor), 6 (Commenter), 34 (Viewer). */
						role_id?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "members". */
					type: 'members';
					attributes?: {
						/** The unique ID of a team folder. */
						resource_id?: string;
						/** Allowed value: groupmembers. */
						shared_type?: string;
						/** The ID that represents the role given to the member in the team folder. Allowed values: 1 (Admin), 2 (Organizer), 5 (Editor), 6 (Commenter), 34 (Viewer). */
						role_id?: number;
						/** Mention the "group_id" of the group that needs to be added to the team folder. */
						share_to?: string;
					};
			  };
	};
	'members.delete': {
		/** The ID that is created when a member is added to a team folder. */
		member_id: string;
	};
	'members.update': {
		/** The ID that is created when a member is added into a team folder. */
		member_id: string;
		data?: {
			/** The JSON:API resource type. Always "members". */
			type: 'members';
			attributes?: {
				/** The ID that represents the role given to the member in the team folder. Allowed values: 1 (Admin), 2 (Organizer), 5 (Editor), 6 (Commenter), 34 (Viewer). */
				role_id?: number;
			};
		};
	};
	'multizip.multiDownload': {
		data?: {
			/** The JSON:API resource type. Always "files". */
			type: 'files';
			attributes?: {
				/** The unique IDs of the files to be downloaded. */
				resource_id?: string;
			};
		};
	};
	'myFolders.files.list': {
		/** The unique ID of the team member's my folders. */
		myfolder_id: string;
		/** To filter by resource type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Filter resources by their file extensions. */
		'filter[extension]'?: string;
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset pagination returns 50 items by default. Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Cursor pagination returns 1000 items by default. For the initial request, use 0. From the second request, use the page token from the API response. */
		'page[next]'?: string;
		/** Mention the required params to be included in the response attribute. */
		'fields[files]'?:
			| 'parent_id'
			| 'status_change_time_in_millisecond'
			| 'created_time_in_millisecond'
			| 'capabilities'
			| 'type'
			| 'name'
			| 'storage_info';
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time, size, extension, type. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'myFolders.folders.list': {
		/** The unique ID of the team members' my folders. */
		myfolder_id: string;
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
	};
	'myFolders.links.list': {
		/** Unique ID of team member's my folders */
		myfolder_id: string;
		/** To filter by link type. */
		'filter[type]'?: 'custom' | 'download';
	};
	'myFolders.trashedfiles.list': {
		/** Unique ID of team member's my folders */
		myfolder_id: string;
		/** Number of items to list (max 50) */
		'page[limit]'?: string;
		/** Pagination offset */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
	};
	'permissions.createFilesFoldersShare': {
		data?:
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** The unique ID of the file. */
						resource_id?: string;
						/** Should be "publish". */
						shared_type?: string;
						/** Allowed role ID for files/folders: 34 (View). */
						role_id?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** The unique ID of the file/folder. */
						resource_id?: string;
						/** Should be "groupmembers". */
						shared_type?: string;
						/** Role ID to assign for sharing with group members. */
						role_id?: number;
						/** Specifies when the group share should expire. Format: yyyy-mm-dd hh:mm:ss (24-hour format). */
						expiration_date?: string;
						/** The group ID with whom the file/folder will be shared. */
						share_to?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** The unique ID of the file. */
						resource_id?: string;
						/** Should be "everyone". */
						shared_type?: string;
						/** Allowed role ID for files: 34 (View). Allowed role ID for folders: 6 (View). */
						role_id?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** The unique ID of a team folder. */
						resource_id?: string;
						/** Should be "teammembers". */
						shared_type?: string;
						/** The ID that represents the role given to the member in the team folder. Allowed values: 1 (Admin), 2 (Organizer), 5 (Editor), 6 (Commenter), 34 (Viewer). */
						role_id?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** The unique ID of the file/folder. */
						resource_id?: string;
						/** Should be "personal". */
						shared_type?: string;
						/** The email of the team member with whom the file needs to be shared. */
						email_id?: string;
						/** Allowed role IDs for files: 34 (View), 5 (Edit), 4 (Share), 6 (View and comment), 33 (View and fill). Allowed role IDs for folders: 6 (View), 5 (Edit), 3 (Organize), 7 (Upload). */
						role_id?: number;
						/** Specifies when the personal share (via email) should expire. Format: yyyy-mm-dd hh:mm:ss (24-hour format). */
						expiration_date?: string;
						/** Set as "true" to send a notification email to the team member who gets access. Or set "false". */
						send_notification_mail?: boolean;
					};
			  };
	};
	'permissions.delete': {
		/** unique ID that represents Collaboration ID */
		permission_id: string;
	};
	'permissions.get': {
		/** unique ID that represents Collaboration ID */
		permission_id: string;
	};
	'permissions.update': {
		/** Collaboration ID */
		permission_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** Role ID to assign for the permission update. */
						role_id?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "permissions". */
					type: 'permissions';
					attributes?: {
						/** Sets or updates the expiration time of an existing share. If not provided, the share remains active with no expiration. Format: yyyy-mm-dd hh:mm:ss (hh is in 24-hour format). */
						expiration_date?: string;
					};
			  };
	};
	'resourceProperties.get': {
		/** The unique ID of the file/folder. */
		resource_id: string;
	};
	'settings.update': {
		/** Unique ID of team member's my folders */
		myfolder_id: string;
		data?: {
			/** The JSON:API resource type. Always "settings". */
			type: 'settings';
			attributes?: {
				/** Setting 'true' or 'false' enables/disables automatic conversion */
				is_document_conversion?: boolean;
			};
		};
	};
	'settings.updateSettings': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "settings". */
					type: 'settings';
					attributes?: {
						/** Set true or false to enable or disable automatic conversion. */
						is_document_conversion?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "settings". */
					type: 'settings';
					attributes?: {
						/** Set true to allow users with viewer access to download files. */
						can_viewer_download?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "settings". */
					type: 'settings';
					attributes?: {
						/** Set true to enable external sharing from a team folder. */
						allow_external_sharing?: boolean;
					};
			  };
	};
	'stream.chunkFileUpload': {
		/** Upload ID from the Create Session API. */
		uploadId: string;
		/** Uploading chunk byte range. Format: bytes <start range>-<end range>/<file-size>. */
		contentRange: string;
		/** Upload content transfer mode type. Possible values: 1 (stream mode - supported with this API). */
		streamMode: '1';
		/** The file to upload. */
		file: FileInput;
	};
	'submissions.files.list': {
		/** A unique ID that represents each user's file submission via a collection link. It is in the form of: {collection_id}-{user_id}. */
		submission_id: string;
	};
	'teamFolders.createTeamFolder': {
		data?: {
			/** The JSON:API resource type. Always "teamfolders". */
			type: 'teamfolders';
			attributes?: {
				/** A name for the new team folder. */
				name?: string;
				/** The unique ID of a team. */
				parent_id?: string;
				/** Set true for Public and false for Private team folder. */
				is_public_within_team?: boolean;
				/** Brief description about the team folder. */
				description?: string;
			};
		};
	};
	'teamFolders.delete': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
	};
	'teamFolders.files.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Filter by resource type. Example: filter[type]=documents. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Filter resources by file extensions. Example: filter[extension]=docx,jpeg. */
		'filter[extension]'?: string;
		/** Number of items to return (max 50). */
		'page[limit]'?: string;
		/** Starting index for offset pagination. */
		'page[offset]'?: string;
		/** Cursor token for next-page pagination. */
		'page[next]'?: string;
		/** Comma-separated file fields to include in response. */
		'fields[files]'?:
			| 'parent_id'
			| 'status_change_time_in_millisecond'
			| 'created_time_in_millisecond'
			| 'capabilities'
			| 'type'
			| 'name'
			| 'storage_info';
		/** Supported sort fields: name, kind, shared_time, last_modified, created_time, size, extension, type. Prefix '-' for descending order. Example: sort=-name. */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'teamFolders.folders.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Limit indicates the number of items to be listed (maximum 50). */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Supported sort fields: name, kind, shared_time, last_modified, created_time. Prefix '-' for descending order. Example: sort=-name. */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
	};
	'teamFolders.get': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
	};
	'teamFolders.links.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Filter by link type. Example: filter[type]=download. */
		'filter[type]'?: 'custom' | 'download';
		/** Limit indicates the number of items to be listed (maximum 50). */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
	};
	'teamFolders.members.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
	};
	'teamFolders.mydrafts.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Filter by resource type. Example: filter[type]=documents. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Number of items to return (max 50). */
		'page[limit]'?: string;
		/** Starting index for offset pagination. */
		'page[offset]'?: string;
		/** Supported sort fields: name, kind, shared_time, last_modified, created_time. Prefix '-' for descending order. Example: sort=-name. */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
	};
	'teamFolders.settings.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
	};
	'teamFolders.trashedfiles.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Filter by resource type. Example: filter[type]=documents. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Number of items to return (max 50). */
		'page[limit]'?: string;
		/** Starting index for offset pagination. */
		'page[offset]'?: string;
		/** Supported sort fields: name, kind, shared_time, last_modified, created_time. Prefix '-' for descending order. Example: sort=-name. */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
	};
	'teamFolders.unreadfiles.list': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		/** Filter by resource type. Example: filter[type]=documents. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
	};
	'teamFolders.update': {
		/** The unique ID of a team folder. */
		teamfolder_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					attributes?: {
						/** Set true to pin the team folder. */
						is_pinned?: boolean;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					attributes?: {
						/** Allowed status value: 1 ? Indicates that the teamfolder is in active. */
						status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					/** The unique JSON:API resource identifier for this teamfolders object. */
					id: string;
					attributes?: {
						/** A brief description about the team folder. */
						description?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					/** The unique JSON:API resource identifier for this teamfolders object. */
					id: string;
					attributes?: {
						/** The name of the team folder. */
						name?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					attributes?: {
						/** Allowed status value: 43 ? Indicates that the teamfolder is in the archived. */
						status?: number;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teamfolders". */
					type: 'teamfolders';
					attributes?: {
						/** Set false to unpin the team folder. */
						is_pinned?: boolean;
					};
			  };
	};
	'teams.collections.list': {
		/** The unique ID that represents a team. */
		team_id: string;
	};
	'teams.createDataTemplate': {
		/** A unique ID of the team in which the data template is created. */
		team_id: string;
		data?: {
			/** The JSON:API resource type. Always "datatemplates". */
			type: 'datatemplates';
			attributes?: {
				/** A name for the data template. */
				name?: string;
				/** A description for the data template. */
				description?: string;
			};
		};
	};
	'teams.currentuser.list': {
		/** The unique ID of the team. */
		team_id: string;
	};
	'teams.dataTemplates.list': {
		/** The unique ID that represents a team. */
		team_id: string;
	};
	'teams.get': {
		/** The unique ID of the team. */
		team_id: string;
	};
	'teams.groups.list': {
		/** The unique ID of the team. */
		team_id: string;
		/** Filter groups by type: 1 (WorkDrive Group), 2 (Zoho One Group). */
		'filter[type]'?: '1' | '2';
		/** Number of items to return (max 50). */
		'page[limit]'?: string;
		/** Starting index for pagination. */
		'page[offset]'?: string;
	};
	'teams.libraries.list': {
		/** The unique ID that represents a team. */
		team_id: string;
		/** The value must be the integer 2 for the template library */
		'filter[type]'?: string;
	};
	'teams.list': {
		/** Current user ID */
		zuid: string;
	};
	'teams.records.list': {
		/** The unique ID of the team. */
		team_id: string;
		/** all: Search using all the criteria. */
		'search[all]'?: 'all' | 'name' | 'content';
		/** name: Search for file name alone. */
		'search[name]'?: 'name';
		/** content: Search for the content of the file alone. */
		'search[content]'?: 'content';
		/** To search in a specific user's My Folders. */
		'filter[user]'?: string;
		/** To search for specific file type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** To search resources by predefined date filter. */
		'filter[date]'?: 'today' | 'yesterday' | 'last_week' | 'last_30_days';
		/** To search from a particular date. Value must be in Unix timestamp format (milliseconds). */
		'filter[fromDate]'?: string;
		/** To search till a particular date. Value must be in Unix timestamp format (milliseconds). */
		'filter[toDate]'?: string;
		/** To search resources by its current state. */
		'filter[status]'?: 'trashed';
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time';
		/** To search in a specific team folder. */
		'filter[teamFolder]'?: string;
		/** To search resources by its creator. */
		'filter[creator]'?: string;
		/** To search in a specific folder. */
		'filter[parentId]'?: string;
		/** To search resources associated with a specific data template. data_template_id is present after ':' in the id attribute of data template response. */
		'filter[datatemplate]'?: string;
		/** To filter files and folders by adding custom field criteria. Use key for the custom field column name, value for the filter value, and comparator for the condition. Supported comparators are EQ, NEQ, LT, and GT. WorkDrive supports multiple criteria using group_operator with AND or OR. */
		'filter[customFields]'?: string;
		/** To search in the data shared to this user. */
		'filter[sharedResources]'?: string;
	};
	'teams.settings.list': {
		/** The unique ID of the team. */
		team_id: string;
	};
	'teams.teamFolders.list': {
		/** The unique ID of the team. */
		team_id: string;
		/** Filter team folders by type. Example: filter[type]=userjoinedws. */
		'filter[type]'?: string;
		/** Number of items to return (max 50). */
		'page[limit]'?: string;
		/** Starting index for pagination. */
		'page[offset]'?: string;
	};
	'teams.update': {
		/** The unique ID of the team. */
		team_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "teams". */
					type: 'teams';
					attributes?: {
						/** Team name */
						name?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teams". */
					type: 'teams';
					attributes?: {
						/** Team description */
						description?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "teams". */
					type: 'teams';
					attributes?: {
						/** Set as preferred team (true/false) */
						is_preferred?: boolean;
					};
			  };
	};
	'teams.users.list': {
		/** The unique ID of the team. */
		team_id: string;
		/** Use member ZUID(s) to fetch specific team members. For multiple members, pass comma-separated ZUIDs. */
		'filter[user]'?: string;
		/** Search team members by keyword. */
		'search[all]'?: string;
	};
	'teams.workflows.list': {
		/** The unique ID of the team. */
		team_id: string;
	};
	'transitions.workflowactions.list': {
		/** The unique ID of the workflow transition. */
		transition_id: string;
		/** Filter by stage. Allowed values: during, after. during: returns actions for the transition's During stage. after: returns actions for the transition's After stage. */
		'filter[category]'?: string;
	};
	'upload.newVersion': {
		/** The file name must be URL-encoded in UTF-8 format and should include the appropriate file extension. */
		filename?: string;
		/** The unique ID of the folder where files need to be uploaded. */
		parent_id: string;
		/** If set as "true", a file with the matching name will be uploaded as a top version over the existing file. If set as "false", a file with the matching name will have the timestamp added to it on upload. */
		'override-name-exist'?: string;
		/** The multi-part file to be uploaded and the maximum file size is 250 MB. */
		content: FileInput;
	};
	'uploadSessions.chunkRevisionUploadCommitSession': {
		/** Unique id of the resource. */
		resource_id: string;
		/** Upload ID from Create session API. */
		upload_id: string;
	};
	'uploadSessions.chunkRevisionUploadCreateSession': {
		/** Unique id of the resource */
		resource_id: string;
		/** Size of the file in bytes */
		size: string;
	};
	'uploadSessions.chunkUploadCommitSession': {
		/** Upload ID from the Create Session API. */
		upload_id: string;
		/** Parent folder ID in which the file will be uploaded. */
		parent_id: string;
		/** Name of the uploading file */
		file_name?: string;
		/** If the same name exists (default option is fail). */
		name_conflict?: 'fail' | 'rename' | 'update';
	};
	'uploadSessions.chunkUploadCreateSession': {
		/** Size of the file in bytes */
		size: string;
		/** Name of the uploading file */
		file_name: string;
		/** Parent folder ID in which file will be uploaded. */
		parent_id: string;
		/** If the same name exists (default option is fail). Allowed values: fail - API will return a failure response; rename - file will be uploaded with a new name; update - file will be uploaded as a top version on an existing file. */
		name_conflict?: 'fail' | 'rename' | 'update';
	};
	'uploadSessions.chunkUploadStatus': {
		/** Upload ID from the Create Session API */
		upload_id: string;
	};
	'uploadprogress.uploadStatus': {
		/** Unique string used for processing upload. Format: "upload_" + {Zoho User ID} + "_" + {upload-id in upload larger file API}. */
		uploadid: string;
	};
	'users.collaborators.list': {
		/** Team member ID */
		team_member_id: string;
		/** Use 'sharetome' to fetch collaborators who shared items with this member. */
		'filter[sharedtype]'?: 'sharetome';
	};
	'users.favoritedfiles.list': {
		/** The unique ID that represents the team member. */
		team_member_id: string;
		/** To filter by resource type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time, size, extension, type. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'users.get': {
		/** Team member ID */
		team_member_id: string;
	};
	'users.groups.list': {
		/** Team member ID */
		team_member_id: string;
		/** Filter groups by type. Allowed values: 1 (WorkDrive Group) */
		'filter[type]'?: 1;
	};
	'users.incomingfiles.list': {
		/** The unique ID that represents the team member. */
		team_member_id: string;
		/** To filter by resource type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** To get files shared by a particular user. */
		'filter[user]'?: string;
		/** To get files shared to a particular group in WorkDrive. */
		'filter[group]'?: string;
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time, size, extension, type. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'users.incomingfolders.list': {
		/** Unique ID of the team member */
		team_member_id: string;
		/** Number of items to list (max 50) */
		'page[limit]'?: string;
		/** Pagination offset */
		'page[offset]'?: string;
	};
	'users.inviteNew': {
		data?: {
			/** The JSON:API resource type. Always "users". */
			type: 'users';
			attributes?: {
				/** Email addresses to invite */
				email_id?: string;
				/** Team ID */
				category_id?: string;
				/** Role ID (30: Member, 31: Admin, 32: Super Admin) */
				role_id?: number;
			};
		};
	};
	'users.labeledfiles.list': {
		/** The unique ID that represents the team member. */
		team_member_id: string;
		/** To filter files by a particular label, provide the unique ID of a label which needs to be filtered. */
		'filter[label_id]'?: string;
		/** To filter by resource type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Sorting can be done with these fields: name, kind, shared_time, last_modified, created_time, size, extension, type. To sort in descending order, prefix the field value with a hyphen (-). */
		sort?:
			| 'name'
			| 'kind'
			| 'shared_time'
			| 'last_modified'
			| 'created_time'
			| 'size'
			| 'extension'
			| 'type'
			| '-name'
			| '-kind'
			| '-shared_time'
			| '-last_modified'
			| '-created_time'
			| '-size'
			| '-extension'
			| '-type';
	};
	'users.labels.list': {
		/** The unique ID of the team member that is created when a member is added in a team. */
		team_member_id: string;
	};
	'users.libraries.list': {
		/** The team-member-id of the user, of the form {team-id}-{member-id}, obtained through the Currentuser API */
		team_member_id: string;
		/** The value must be the integer 2 for the Template Library */
		'filter[type]'?: string;
	};
	'users.me.list': Record<string, never>;
	'users.myFolders.list': {
		/** Unique ID that represents the team member */
		team_member_id: string;
	};
	'users.recentfiles.list': {
		/** The unique ID that represents the team member. */
		team_member_id: string;
		/** To filter by resource type. */
		'filter[type]'?:
			| 'all'
			| 'allfiles'
			| 'documents'
			| 'spreadsheets'
			| 'presentations'
			| 'pdf'
			| 'audio'
			| 'video'
			| 'images'
			| 'folder'
			| 'mydrafts'
			| 'documents_native'
			| 'spreadsheets_native'
			| 'presentations_native'
			| 'documents_non_native'
			| 'spreadsheets_non_native'
			| 'presentations_non_native';
		/** Limit indicates the number of items to be listed. The maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
	};
	'users.suggestedfiles.list': {
		/** The unique ID of the team member for whom file suggestions are to be retrieved. */
		team_member_id: string;
		/** Filters suggestions based on how files were accessed. user_accessed: Files recently accessed by the user. community_accessed: Files accessed by the user's team or collaborators. all: Files accessed across the entire organization. */
		'filter[reason]'?: 'user_accessed' | 'community_accessed' | 'all';
	};
	'users.update': {
		/** The team-member-id of the user, of the form {team-id}-{member-id}, obtained through the Currentuser API */
		team_member_id: string;
		data?:
			| {
					/** The JSON:API resource type. Always "users". */
					type: 'users';
					attributes?: {
						/** Status value: DELETED */
						status?: string;
						/** Recipient team member ID for data transfer */
						ownership_transfer_id?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "users". */
					type: 'users';
					attributes?: {
						/** Status value: SUSPENDED */
						status?: string;
					};
			  }
			| {
					/** The JSON:API resource type. Always "users". */
					type: 'users';
					attributes?: {
						/** Role ID (30: Member, 31: Admin, 32: Super Admin) */
						role_id?: number;
					};
			  };
	};
	'users.workflowInstances.list': {
		/** The unique ID of the user. */
		team_member_id: string;
		/** Role filter. Allowed values: assignee, creator. */
		'filter[instance_role]': 'assignee' | 'creator';
		/** Status filter. Allowed values: in_progress, completed, aborted. */
		'filter[instance_status]'?: 'in_progress' | 'completed' | 'aborted';
		/** Initiation type filter. Allowed values: automatic, manual_start. */
		'filter[initiation_type]'?: 'automatic' | 'manual_start';
		/** Filter by resource type category. */
		'filter[resource_type]'?: string;
		/** Quick date filter. Allowed values: today, yesterday, last_week, last_30_days. */
		'filter[initiated_time]'?:
			| 'today'
			| 'yesterday'
			| 'last_week'
			| 'last_30_days';
		/** Start time of the initiation range in milliseconds. */
		'filter[from_initiated_time]'?: string;
		/** End time of the initiation range in milliseconds. */
		'filter[to_initiated_time]'?: string;
		/** Maximum number of items to return (up to 50). */
		'page[limit]'?: string;
		/** Number of items to skip before listing results. */
		'page[offset]'?: string;
		/** Sort field. Allowed values: initiated_time, status_changed_time. Prefix with - for descending order. */
		sort?:
			| 'initiated_time'
			| 'status_changed_time'
			| '-initiated_time'
			| '-status_changed_time';
	};
	'versions.delete': {
		/** The value of the version to be deleted. */
		version_id: string;
	};
	'versions.restoreTo': {
		data?: {
			/** The JSON:API resource type. Always "versions". */
			type: 'versions';
			attributes?: {
				/** The unique ID of the file. */
				resource_id?: string;
				/** The version of the file that needs to be set as the top version. */
				revert_to?: string;
			};
		};
	};
	'workflowInstances.delete': {
		/** The unique ID of the workflow instance to be aborted. */
		instance_id: string;
	};
	'workflowInstances.get': {
		/** The unique ID of the workflow instance. */
		instance_id: string;
	};
	'workflowInstances.performTransitionForWorkflowInstance': {
		/** The unique ID of the workflow instance. */
		instance_id: string;
		data?: {
			/** The JSON:API resource type. Always "transitions". */
			type: 'transitions';
			attributes?: {
				/** The ID of the transition to execute for this workflow instance. Get this from the workflow instance transitions list (transition id) in the API response, and pass that value here. */
				transition_id?: string;
				/** Provide During Action values for this transition when configured (for example: approvers, reviewers, due dates, or custom metadata fields). Each item in this array follows the WorkflowAction payload structure (action_id and details). Use the Get Actions for a Transition API to fetch configured… */
				during_action_info?: Array<{
					/** The ID of the configured During Action. Provide this for each entry in during_action_info. Use the Get Actions for a Transition API and copy the action ID from its response. */
					action_id?: string;
				}>;
			};
		};
	};
	'workflowInstances.transitionusers.list': {
		/** The unique ID of the workflow instance. */
		instance_id: string;
		/** The ID of the transition for which pending users must be retrieved. */
		'filter[transition_id]': string;
		/** Allowed values: in_progress, completed. Use this to fetch pending or completed users for the transition. */
		'filter[status]'?: 'in_progress' | 'completed';
		/** Limit indicates the number of items to be listed. Maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
	};
	'workflowInstances.workflowactions.list': {
		/** The unique ID of the workflow instance. */
		instance_id: string;
		/** The transition ID for which the During actions must be retrieved. */
		'filter[transition_id]': string;
	};
	'workflows.workflowInstances.list': {
		/** The unique ID of the workflow. */
		workflow_id: string;
		/** Allowed values: in_progress, completed, aborted. Filters instances by their current state. */
		'filter[instance_status]'?: 'in_progress' | 'completed' | 'aborted';
		/** Allowed values: today, yesterday, last_week, last_30_days. Quick filters to retrieve instances based on their initiation date. */
		'filter[initiated_time]'?:
			| 'today'
			| 'yesterday'
			| 'last_week'
			| 'last_30_days';
		/** Start of the initiation time range, in milliseconds. */
		'filter[from_initiated_time]'?: string;
		/** End of the initiation time range, in milliseconds. */
		'filter[to_initiated_time]'?: string;
		/** Filters workflow instances that are currently in the specified workflow state. */
		'filter[current_state_id]'?: string;
		/** Limit indicates the number of items to be listed. Maximum limit is 50. */
		'page[limit]'?: string;
		/** Offset indicates from where the listing should start. */
		'page[offset]'?: string;
		/** Sorts the workflow instances list. Supported values: initiated_time. Prefix with - for descending order (example: -initiated_time). */
		sort?: 'initiated_time' | '-initiated_time';
	};
	'zipprogress.zipProgressFile': {
		/** WMS key returned from Create Multiple Files/Folders as ZIP API. Format: {zuid}+"_"+{WMS key in API response}. */
		progressid: string;
	};
};

export type ZohoWorkDriveOperationOutputs = {
	'actions.emptyMyFolderTrash': {
		actiontype?: string | null;
		parent_id?: string | null;
	};
	'category.createTemplate': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		category_id?: string | null;
		category_name?: string | null;
		library_id?: string | null;
		status?: number | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'category.files.deleteMany': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'category.files.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'category.get':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				category_id?: string | null;
				category_name?: string | null;
				library_id?: string | null;
				status?: number | null;
				files?: Array<ZohoWorkDriveJsonValue> | null;
				capabilities?: {
					canRead?: ZohoWorkDriveJsonValue | null;
					canFavourite?: ZohoWorkDriveJsonValue | null;
					canShare?: ZohoWorkDriveJsonValue | null;
					canRemoveShare?: ZohoWorkDriveJsonValue | null;
					canDelete?: ZohoWorkDriveJsonValue | null;
					canEdit?: ZohoWorkDriveJsonValue | null;
					canManage?: ZohoWorkDriveJsonValue | null;
					canPartialRead?: ZohoWorkDriveJsonValue | null;
					canCreateFiles?: ZohoWorkDriveJsonValue | null;
					canUploadFiles?: ZohoWorkDriveJsonValue | null;
					canTrash?: ZohoWorkDriveJsonValue | null;
					canRename?: ZohoWorkDriveJsonValue | null;
					canRestore?: ZohoWorkDriveJsonValue | null;
					canCopy?: ZohoWorkDriveJsonValue | null;
					canMove?: ZohoWorkDriveJsonValue | null;
					canZip?: ZohoWorkDriveJsonValue | null;
					canDownload?: ZohoWorkDriveJsonValue | null;
					canEmailattach?: ZohoWorkDriveJsonValue | null;
					canPublish?: ZohoWorkDriveJsonValue | null;
					canCreateTask?: ZohoWorkDriveJsonValue | null;
					canShareSupport?: ZohoWorkDriveJsonValue | null;
					canLabel?: ZohoWorkDriveJsonValue | null;
					canDelistFile?: ZohoWorkDriveJsonValue | null;
					canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
					canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
					canFavorite?: ZohoWorkDriveJsonValue | null;
					canCustomize?: ZohoWorkDriveJsonValue | null;
					canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
					canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
					canShowActivity?: ZohoWorkDriveJsonValue | null;
					canShowAccessStats?: ZohoWorkDriveJsonValue | null;
					canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
					canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
					canCheckout?: ZohoWorkDriveJsonValue | null;
					canCancelCheckout?: ZohoWorkDriveJsonValue | null;
				} | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'category.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		category_id?: string | null;
		category_name?: string | null;
		library_id?: string | null;
		status?: number | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'category.updateTemplate': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'changes.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		resourceId?: string | null;
		token?: string | null;
		expiresIn?: number | null;
		resourceType?: number | null;
		resourceName?: string | null;
		changeTimeInMills?: number | null;
		parentId?: string | null;
		libraryId?: string | null;
		actionType?: number | null;
		actionCategory?: string | null;
		eventId?: number | null;
		changeByZuid?: string | null;
		move_info?: Record<string, ZohoWorkDriveJsonValue> | null;
		shareInfo?: Record<string, ZohoWorkDriveJsonValue> | null;
		action?: string | null;
		description?: string | null;
		resourceGroup?: string | null;
		changeBy?: string | null;
		changeTime?: string | null;
		isDeleted?: boolean | null;
	};
	'changes.getListRecent': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		resourceId?: string | null;
		token?: string | null;
		expiresIn?: number | null;
		resourceType?: number | null;
		resourceName?: string | null;
		changeTimeInMills?: number | null;
		parentId?: string | null;
		libraryId?: string | null;
		actionType?: number | null;
		actionCategory?: string | null;
		eventId?: number | null;
		changeByZuid?: string | null;
		move_info?: Record<string, ZohoWorkDriveJsonValue> | null;
		shareInfo?: Record<string, ZohoWorkDriveJsonValue> | null;
		action?: string | null;
		description?: string | null;
		resourceGroup?: string | null;
		changeBy?: string | null;
		changeTime?: string | null;
		isDeleted?: boolean | null;
	};
	'collections.create': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		collectionId?: string | null;
		spaceId?: string | null;
		parentId?: string | null;
		collectionName?: string | null;
		status?: number | null;
		creatorName?: string | null;
		modifierName?: string | null;
		personalNote?: string | null;
		uploaderNote?: string | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		isExpired?: boolean | null;
		link?: string | null;
		createdTime?: string | null;
		createdTimeInMillis?: number | null;
		createdTimeI18?: string | null;
		modifiedTime?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTimeI18?: string | null;
		isExternal?: boolean | null;
		setUploadLimit?: boolean | null;
		uploadLimitPerUser?: number | null;
		uploadFileSizeLimit?: string | null;
		uploadFileSizeLimitInBytes?: number | null;
		overrideNameExist?: boolean | null;
		notifyEverySubmissions?: boolean | null;
		eachUserEachFolder?: boolean | null;
		eachUserEachFolderFields?: Array<string> | null;
		totalSubmissions?: number | null;
		totalUploads?: number | null;
		previousMailCount?: number | null;
		linkModel?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			linkId?: ZohoWorkDriveJsonValue | null;
			link?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			fileName?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			linkName?: ZohoWorkDriveJsonValue | null;
			resourceStatus?: ZohoWorkDriveJsonValue | null;
			resourceExtension?: ZohoWorkDriveJsonValue | null;
			serviceName?: ZohoWorkDriveJsonValue | null;
			requestUserData?: ZohoWorkDriveJsonValue | null;
			allowDownload?: ZohoWorkDriveJsonValue | null;
			isPasswordProtected?: ZohoWorkDriveJsonValue | null;
			canDisplayProfile?: ZohoWorkDriveJsonValue | null;
			useShortenLink?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
			inputFields?: ZohoWorkDriveJsonValue | null;
			roleId?: ZohoWorkDriveJsonValue | null;
			expirationDate?: ZohoWorkDriveJsonValue | null;
			expirationDateInMillis?: ZohoWorkDriveJsonValue | null;
			register?: ZohoWorkDriveJsonValue | null;
			password?: ZohoWorkDriveJsonValue | null;
			report?: ZohoWorkDriveJsonValue | null;
			timeline?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
			downloadUrl?: ZohoWorkDriveJsonValue | null;
			notes?: ZohoWorkDriveJsonValue | null;
			view?: ZohoWorkDriveJsonValue | null;
			embedLinkMode?: ZohoWorkDriveJsonValue | null;
			downloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		state?: string | null;
		requestUserData?: boolean | null;
	};
	'collections.delete':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				collectionId?: string | null;
				spaceId?: string | null;
				parentId?: string | null;
				collectionName?: string | null;
				status?: number | null;
				creatorName?: string | null;
				modifierName?: string | null;
				personalNote?: string | null;
				uploaderNote?: string | null;
				expirationDate?: string | null;
				expirationDateInMillis?: number | null;
				isExpired?: boolean | null;
				link?: string | null;
				createdTime?: string | null;
				createdTimeInMillis?: number | null;
				createdTimeI18?: string | null;
				modifiedTime?: string | null;
				modifiedTimeInMillis?: number | null;
				modifiedTimeI18?: string | null;
				isExternal?: boolean | null;
				setUploadLimit?: boolean | null;
				uploadLimitPerUser?: number | null;
				uploadFileSizeLimit?: string | null;
				uploadFileSizeLimitInBytes?: number | null;
				overrideNameExist?: boolean | null;
				notifyEverySubmissions?: boolean | null;
				eachUserEachFolder?: boolean | null;
				eachUserEachFolderFields?: Array<string> | null;
				totalSubmissions?: number | null;
				totalUploads?: number | null;
				previousMailCount?: number | null;
				linkModel?: {
					cursorLink?: ZohoWorkDriveJsonValue | null;
					linkId?: ZohoWorkDriveJsonValue | null;
					link?: ZohoWorkDriveJsonValue | null;
					resourceId?: ZohoWorkDriveJsonValue | null;
					fileName?: ZohoWorkDriveJsonValue | null;
					status?: ZohoWorkDriveJsonValue | null;
					linkName?: ZohoWorkDriveJsonValue | null;
					resourceStatus?: ZohoWorkDriveJsonValue | null;
					resourceExtension?: ZohoWorkDriveJsonValue | null;
					serviceName?: ZohoWorkDriveJsonValue | null;
					requestUserData?: ZohoWorkDriveJsonValue | null;
					allowDownload?: ZohoWorkDriveJsonValue | null;
					isPasswordProtected?: ZohoWorkDriveJsonValue | null;
					canDisplayProfile?: ZohoWorkDriveJsonValue | null;
					useShortenLink?: ZohoWorkDriveJsonValue | null;
					passwordText?: ZohoWorkDriveJsonValue | null;
					inputFields?: ZohoWorkDriveJsonValue | null;
					roleId?: ZohoWorkDriveJsonValue | null;
					expirationDate?: ZohoWorkDriveJsonValue | null;
					expirationDateInMillis?: ZohoWorkDriveJsonValue | null;
					register?: ZohoWorkDriveJsonValue | null;
					password?: ZohoWorkDriveJsonValue | null;
					report?: ZohoWorkDriveJsonValue | null;
					timeline?: ZohoWorkDriveJsonValue | null;
					createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
					createdTime?: ZohoWorkDriveJsonValue | null;
					createdTimeI18?: ZohoWorkDriveJsonValue | null;
					modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
					modifiedTime?: ZohoWorkDriveJsonValue | null;
					modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
					downloadUrl?: ZohoWorkDriveJsonValue | null;
					notes?: ZohoWorkDriveJsonValue | null;
					view?: ZohoWorkDriveJsonValue | null;
					embedLinkMode?: ZohoWorkDriveJsonValue | null;
					downloadLink?: ZohoWorkDriveJsonValue | null;
				} | null;
				state?: string | null;
				requestUserData?: boolean | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'collections.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		collectionId?: string | null;
		spaceId?: string | null;
		parentId?: string | null;
		collectionName?: string | null;
		status?: number | null;
		creatorName?: string | null;
		modifierName?: string | null;
		personalNote?: string | null;
		uploaderNote?: string | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		isExpired?: boolean | null;
		link?: string | null;
		createdTime?: string | null;
		createdTimeInMillis?: number | null;
		createdTimeI18?: string | null;
		modifiedTime?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTimeI18?: string | null;
		isExternal?: boolean | null;
		setUploadLimit?: boolean | null;
		uploadLimitPerUser?: number | null;
		uploadFileSizeLimit?: string | null;
		uploadFileSizeLimitInBytes?: number | null;
		overrideNameExist?: boolean | null;
		notifyEverySubmissions?: boolean | null;
		eachUserEachFolder?: boolean | null;
		eachUserEachFolderFields?: Array<string> | null;
		totalSubmissions?: number | null;
		totalUploads?: number | null;
		previousMailCount?: number | null;
		linkModel?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			linkId?: ZohoWorkDriveJsonValue | null;
			link?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			fileName?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			linkName?: ZohoWorkDriveJsonValue | null;
			resourceStatus?: ZohoWorkDriveJsonValue | null;
			resourceExtension?: ZohoWorkDriveJsonValue | null;
			serviceName?: ZohoWorkDriveJsonValue | null;
			requestUserData?: ZohoWorkDriveJsonValue | null;
			allowDownload?: ZohoWorkDriveJsonValue | null;
			isPasswordProtected?: ZohoWorkDriveJsonValue | null;
			canDisplayProfile?: ZohoWorkDriveJsonValue | null;
			useShortenLink?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
			inputFields?: ZohoWorkDriveJsonValue | null;
			roleId?: ZohoWorkDriveJsonValue | null;
			expirationDate?: ZohoWorkDriveJsonValue | null;
			expirationDateInMillis?: ZohoWorkDriveJsonValue | null;
			register?: ZohoWorkDriveJsonValue | null;
			password?: ZohoWorkDriveJsonValue | null;
			report?: ZohoWorkDriveJsonValue | null;
			timeline?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
			downloadUrl?: ZohoWorkDriveJsonValue | null;
			notes?: ZohoWorkDriveJsonValue | null;
			view?: ZohoWorkDriveJsonValue | null;
			embedLinkMode?: ZohoWorkDriveJsonValue | null;
			downloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		state?: string | null;
		requestUserData?: boolean | null;
	};
	'collections.submissions.list': {
		submissionId?: string | null;
		collectionId?: string | null;
		userId?: string | null;
		userType?: number | null;
		userName?: string | null;
		userEmail?: string | null;
		userContact?: string | null;
		recentUploadTime?: string | null;
		recentUploadTimeInMillis?: number | null;
		uploadCount?: number | null;
		avatarUrl?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'collections.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		collectionId?: string | null;
		spaceId?: string | null;
		parentId?: string | null;
		collectionName?: string | null;
		status?: number | null;
		creatorName?: string | null;
		modifierName?: string | null;
		personalNote?: string | null;
		uploaderNote?: string | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		isExpired?: boolean | null;
		link?: string | null;
		createdTime?: string | null;
		createdTimeInMillis?: number | null;
		createdTimeI18?: string | null;
		modifiedTime?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTimeI18?: string | null;
		isExternal?: boolean | null;
		setUploadLimit?: boolean | null;
		uploadLimitPerUser?: number | null;
		uploadFileSizeLimit?: string | null;
		uploadFileSizeLimitInBytes?: number | null;
		overrideNameExist?: boolean | null;
		notifyEverySubmissions?: boolean | null;
		eachUserEachFolder?: boolean | null;
		eachUserEachFolderFields?: Array<string> | null;
		totalSubmissions?: number | null;
		totalUploads?: number | null;
		previousMailCount?: number | null;
		linkModel?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			linkId?: ZohoWorkDriveJsonValue | null;
			link?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			fileName?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			linkName?: ZohoWorkDriveJsonValue | null;
			resourceStatus?: ZohoWorkDriveJsonValue | null;
			resourceExtension?: ZohoWorkDriveJsonValue | null;
			serviceName?: ZohoWorkDriveJsonValue | null;
			requestUserData?: ZohoWorkDriveJsonValue | null;
			allowDownload?: ZohoWorkDriveJsonValue | null;
			isPasswordProtected?: ZohoWorkDriveJsonValue | null;
			canDisplayProfile?: ZohoWorkDriveJsonValue | null;
			useShortenLink?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
			inputFields?: ZohoWorkDriveJsonValue | null;
			roleId?: ZohoWorkDriveJsonValue | null;
			expirationDate?: ZohoWorkDriveJsonValue | null;
			expirationDateInMillis?: ZohoWorkDriveJsonValue | null;
			register?: ZohoWorkDriveJsonValue | null;
			password?: ZohoWorkDriveJsonValue | null;
			report?: ZohoWorkDriveJsonValue | null;
			timeline?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
			downloadUrl?: ZohoWorkDriveJsonValue | null;
			notes?: ZohoWorkDriveJsonValue | null;
			view?: ZohoWorkDriveJsonValue | null;
			embedLinkMode?: ZohoWorkDriveJsonValue | null;
			downloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		state?: string | null;
		requestUserData?: boolean | null;
	};
	'comments.create': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		comment_id?: string | null;
		resource_id?: string | null;
		modified_time?: string | null;
		comment_html?: string | null;
		annotation_data?: {
			type?: ZohoWorkDriveJsonValue | null;
			file_type?: ZohoWorkDriveJsonValue | null;
			page?: ZohoWorkDriveJsonValue | null;
			start_time?: ZohoWorkDriveJsonValue | null;
			end_time?: ZohoWorkDriveJsonValue | null;
			locations?: ZohoWorkDriveJsonValue | null;
		} | null;
		version?: number | null;
		resolved?: boolean | null;
		top_version?: boolean | null;
		created_time?: string | null;
		commented_by?: string | null;
		modified_by?: string | null;
		modified_by_zuid?: string | null;
		modified_email_id?: string | null;
		translation?: {
			translationId?: ZohoWorkDriveJsonValue | null;
			text?: ZohoWorkDriveJsonValue | null;
			translatedText?: ZohoWorkDriveJsonValue | null;
			targetLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguageCode?: ZohoWorkDriveJsonValue | null;
			targetLanguageCode?: ZohoWorkDriveJsonValue | null;
			translationService?: ZohoWorkDriveJsonValue | null;
			orgId?: ZohoWorkDriveJsonValue | null;
			sourceId?: ZohoWorkDriveJsonValue | null;
		} | null;
		commented_by_zuid?: string | null;
		created_time_in_millis?: number | null;
		modified_time_in_millis?: number | null;
		commented_email_id?: string | null;
		contacts_url?: string | null;
		parent_comment_id?: string | null;
		edited?: boolean | null;
		children?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		allow_noncollaborator_mentions?: boolean | null;
	};
	'comments.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		comment_id?: string | null;
		resource_id?: string | null;
		modified_time?: string | null;
		comment_html?: string | null;
		annotation_data?: {
			type?: ZohoWorkDriveJsonValue | null;
			file_type?: ZohoWorkDriveJsonValue | null;
			page?: ZohoWorkDriveJsonValue | null;
			start_time?: ZohoWorkDriveJsonValue | null;
			end_time?: ZohoWorkDriveJsonValue | null;
			locations?: ZohoWorkDriveJsonValue | null;
		} | null;
		version?: number | null;
		resolved?: boolean | null;
		top_version?: boolean | null;
		created_time?: string | null;
		commented_by?: string | null;
		modified_by?: string | null;
		modified_by_zuid?: string | null;
		modified_email_id?: string | null;
		translation?: {
			translationId?: ZohoWorkDriveJsonValue | null;
			text?: ZohoWorkDriveJsonValue | null;
			translatedText?: ZohoWorkDriveJsonValue | null;
			targetLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguageCode?: ZohoWorkDriveJsonValue | null;
			targetLanguageCode?: ZohoWorkDriveJsonValue | null;
			translationService?: ZohoWorkDriveJsonValue | null;
			orgId?: ZohoWorkDriveJsonValue | null;
			sourceId?: ZohoWorkDriveJsonValue | null;
		} | null;
		commented_by_zuid?: string | null;
		created_time_in_millis?: number | null;
		modified_time_in_millis?: number | null;
		commented_email_id?: string | null;
		contacts_url?: string | null;
		parent_comment_id?: string | null;
		edited?: boolean | null;
		children?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		allow_noncollaborator_mentions?: boolean | null;
	};
	'comments.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		comment_id?: string | null;
		resource_id?: string | null;
		modified_time?: string | null;
		comment_html?: string | null;
		annotation_data?: {
			type?: ZohoWorkDriveJsonValue | null;
			file_type?: ZohoWorkDriveJsonValue | null;
			page?: ZohoWorkDriveJsonValue | null;
			start_time?: ZohoWorkDriveJsonValue | null;
			end_time?: ZohoWorkDriveJsonValue | null;
			locations?: ZohoWorkDriveJsonValue | null;
		} | null;
		version?: number | null;
		resolved?: boolean | null;
		top_version?: boolean | null;
		created_time?: string | null;
		commented_by?: string | null;
		modified_by?: string | null;
		modified_by_zuid?: string | null;
		modified_email_id?: string | null;
		translation?: {
			translationId?: ZohoWorkDriveJsonValue | null;
			text?: ZohoWorkDriveJsonValue | null;
			translatedText?: ZohoWorkDriveJsonValue | null;
			targetLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguageCode?: ZohoWorkDriveJsonValue | null;
			targetLanguageCode?: ZohoWorkDriveJsonValue | null;
			translationService?: ZohoWorkDriveJsonValue | null;
			orgId?: ZohoWorkDriveJsonValue | null;
			sourceId?: ZohoWorkDriveJsonValue | null;
		} | null;
		commented_by_zuid?: string | null;
		created_time_in_millis?: number | null;
		modified_time_in_millis?: number | null;
		commented_email_id?: string | null;
		contacts_url?: string | null;
		parent_comment_id?: string | null;
		edited?: boolean | null;
		children?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		allow_noncollaborator_mentions?: boolean | null;
	};
	'createzip.createZipFile': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'customFields.delete':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				custom_field_id?: string | null;
				data_template_id?: string | null;
				display_name?: string | null;
				type?: string | null;
				column_name?: string | null;
				apiName?: string | null;
				field_properties?: {
					description?: ZohoWorkDriveJsonValue | null;
					is_mandatory?: ZohoWorkDriveJsonValue | null;
					isSearchable?: ZohoWorkDriveJsonValue | null;
					max_value?: ZohoWorkDriveJsonValue | null;
					default_value?: ZohoWorkDriveJsonValue | null;
					min_value?: ZohoWorkDriveJsonValue | null;
					max_char_length?: ZohoWorkDriveJsonValue | null;
					allowedDate?: ZohoWorkDriveJsonValue | null;
				} | null;
				value?: string | null;
				index?: number | null;
				options?: Array<string> | null;
				choices?: Array<ZohoWorkDriveJsonValue> | null;
				reorder_choices?: Array<ZohoWorkDriveJsonValue> | null;
				multiEmailAdditionalInfo?: Array<ZohoWorkDriveJsonValue> | null;
				emailAdditionalInfo?: {
					emailId?: ZohoWorkDriveJsonValue | null;
					userId?: ZohoWorkDriveJsonValue | null;
					displayName?: ZohoWorkDriveJsonValue | null;
					avatarUrl?: ZohoWorkDriveJsonValue | null;
				} | null;
				isSearchableFieldUpdateInProgress?: boolean | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'customFields.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		custom_field_id?: string | null;
		data_template_id?: string | null;
		display_name?: string | null;
		type?: string | null;
		column_name?: string | null;
		apiName?: string | null;
		field_properties?: {
			description?: ZohoWorkDriveJsonValue | null;
			is_mandatory?: ZohoWorkDriveJsonValue | null;
			isSearchable?: ZohoWorkDriveJsonValue | null;
			max_value?: ZohoWorkDriveJsonValue | null;
			default_value?: ZohoWorkDriveJsonValue | null;
			min_value?: ZohoWorkDriveJsonValue | null;
			max_char_length?: ZohoWorkDriveJsonValue | null;
			allowedDate?: ZohoWorkDriveJsonValue | null;
		} | null;
		value?: string | null;
		index?: number | null;
		options?: Array<string> | null;
		choices?: Array<ZohoWorkDriveJsonValue> | null;
		reorder_choices?: Array<ZohoWorkDriveJsonValue> | null;
		multiEmailAdditionalInfo?: Array<ZohoWorkDriveJsonValue> | null;
		emailAdditionalInfo?: {
			emailId?: ZohoWorkDriveJsonValue | null;
			userId?: ZohoWorkDriveJsonValue | null;
			displayName?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSearchableFieldUpdateInProgress?: boolean | null;
	};
	'customMetadata.createMultiple':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				custommetadata_id?: string | null;
				resource_id?: string | null;
				data_template_id?: string | null;
				name?: string | null;
				description?: string | null;
				custom_data?: Array<ZohoWorkDriveJsonValue> | null;
				status?: boolean | null;
				can_add_or_update?: boolean | null;
				is_associated_without_cf?: boolean | null;
				capabilities?: {
					canRead?: ZohoWorkDriveJsonValue | null;
					canFavourite?: ZohoWorkDriveJsonValue | null;
					canShare?: ZohoWorkDriveJsonValue | null;
					canRemoveShare?: ZohoWorkDriveJsonValue | null;
					canDelete?: ZohoWorkDriveJsonValue | null;
					canEdit?: ZohoWorkDriveJsonValue | null;
					canManage?: ZohoWorkDriveJsonValue | null;
					canPartialRead?: ZohoWorkDriveJsonValue | null;
					canCreateFiles?: ZohoWorkDriveJsonValue | null;
					canUploadFiles?: ZohoWorkDriveJsonValue | null;
					canTrash?: ZohoWorkDriveJsonValue | null;
					canRename?: ZohoWorkDriveJsonValue | null;
					canRestore?: ZohoWorkDriveJsonValue | null;
					canCopy?: ZohoWorkDriveJsonValue | null;
					canMove?: ZohoWorkDriveJsonValue | null;
					canZip?: ZohoWorkDriveJsonValue | null;
					canDownload?: ZohoWorkDriveJsonValue | null;
					canEmailattach?: ZohoWorkDriveJsonValue | null;
					canPublish?: ZohoWorkDriveJsonValue | null;
					canCreateTask?: ZohoWorkDriveJsonValue | null;
					canShareSupport?: ZohoWorkDriveJsonValue | null;
					canLabel?: ZohoWorkDriveJsonValue | null;
					canDelistFile?: ZohoWorkDriveJsonValue | null;
					canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
					canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
					canFavorite?: ZohoWorkDriveJsonValue | null;
					canCustomize?: ZohoWorkDriveJsonValue | null;
					canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
					canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
					canShowActivity?: ZohoWorkDriveJsonValue | null;
					canShowAccessStats?: ZohoWorkDriveJsonValue | null;
					canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
					canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
					canCheckout?: ZohoWorkDriveJsonValue | null;
					canCancelCheckout?: ZohoWorkDriveJsonValue | null;
				} | null;
				dataTemplateType?: number | null;
		  }
		| ZohoWorkDriveJsonValue;
	'customMetadata.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'customMetadata.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		custommetadata_id?: string | null;
		resource_id?: string | null;
		data_template_id?: string | null;
		name?: string | null;
		description?: string | null;
		custom_data?: Array<ZohoWorkDriveJsonValue> | null;
		status?: boolean | null;
		can_add_or_update?: boolean | null;
		is_associated_without_cf?: boolean | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateType?: number | null;
	};
	'dataTemplates.createCustomField': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		custom_field_id?: string | null;
		data_template_id?: string | null;
		display_name?: string | null;
		type?: string | null;
		column_name?: string | null;
		apiName?: string | null;
		field_properties?: {
			description?: ZohoWorkDriveJsonValue | null;
			is_mandatory?: ZohoWorkDriveJsonValue | null;
			isSearchable?: ZohoWorkDriveJsonValue | null;
			max_value?: ZohoWorkDriveJsonValue | null;
			default_value?: ZohoWorkDriveJsonValue | null;
			min_value?: ZohoWorkDriveJsonValue | null;
			max_char_length?: ZohoWorkDriveJsonValue | null;
			allowedDate?: ZohoWorkDriveJsonValue | null;
		} | null;
		value?: string | null;
		index?: number | null;
		options?: Array<string> | null;
		choices?: Array<ZohoWorkDriveJsonValue> | null;
		reorder_choices?: Array<ZohoWorkDriveJsonValue> | null;
		multiEmailAdditionalInfo?: Array<ZohoWorkDriveJsonValue> | null;
		emailAdditionalInfo?: {
			emailId?: ZohoWorkDriveJsonValue | null;
			userId?: ZohoWorkDriveJsonValue | null;
			displayName?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSearchableFieldUpdateInProgress?: boolean | null;
	};
	'dataTemplates.customFields.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		custom_field_id?: string | null;
		data_template_id?: string | null;
		display_name?: string | null;
		type?: string | null;
		column_name?: string | null;
		apiName?: string | null;
		field_properties?: {
			description?: ZohoWorkDriveJsonValue | null;
			is_mandatory?: ZohoWorkDriveJsonValue | null;
			isSearchable?: ZohoWorkDriveJsonValue | null;
			max_value?: ZohoWorkDriveJsonValue | null;
			default_value?: ZohoWorkDriveJsonValue | null;
			min_value?: ZohoWorkDriveJsonValue | null;
			max_char_length?: ZohoWorkDriveJsonValue | null;
			allowedDate?: ZohoWorkDriveJsonValue | null;
		} | null;
		value?: string | null;
		index?: number | null;
		options?: Array<string> | null;
		choices?: Array<ZohoWorkDriveJsonValue> | null;
		reorder_choices?: Array<ZohoWorkDriveJsonValue> | null;
		multiEmailAdditionalInfo?: Array<ZohoWorkDriveJsonValue> | null;
		emailAdditionalInfo?: {
			emailId?: ZohoWorkDriveJsonValue | null;
			userId?: ZohoWorkDriveJsonValue | null;
			displayName?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSearchableFieldUpdateInProgress?: boolean | null;
	};
	'dataTemplates.delete':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				data_template_id?: string | null;
				team_id?: string | null;
				assignerScope?: number | null;
				created_time_in_millisecond?: number | null;
				name?: string | null;
				status?: boolean | null;
				description?: string | null;
				color?: string | null;
				restrictDownloadAction?: number | null;
				restrictExternalShareAction?: number | null;
				warnDownloadAction?: number | null;
				warnExternalShareAction?: number | null;
				actionType?: number | null;
				dataTemplateType?: number | null;
				custom_fields_count?: number | null;
				created_by?: string | null;
				created_by_user?: string | null;
				modified_by?: string | null;
				modified_by_user?: string | null;
				created_time_i18?: string | null;
				customfields?: Array<ZohoWorkDriveJsonValue> | null;
				datatemplateassigners?: Array<ZohoWorkDriveJsonValue> | null;
				files?: Array<ZohoWorkDriveJsonValue> | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'dataTemplates.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		data_template_id?: string | null;
		team_id?: string | null;
		assignerScope?: number | null;
		created_time_in_millisecond?: number | null;
		name?: string | null;
		status?: boolean | null;
		description?: string | null;
		color?: string | null;
		restrictDownloadAction?: number | null;
		restrictExternalShareAction?: number | null;
		warnDownloadAction?: number | null;
		warnExternalShareAction?: number | null;
		actionType?: number | null;
		dataTemplateType?: number | null;
		custom_fields_count?: number | null;
		created_by?: string | null;
		created_by_user?: string | null;
		modified_by?: string | null;
		modified_by_user?: string | null;
		created_time_i18?: string | null;
		customfields?: Array<ZohoWorkDriveJsonValue> | null;
		datatemplateassigners?: Array<ZohoWorkDriveJsonValue> | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'download.get': FileOutput;
	'downloadprogress.downloadProgress': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'fileSummaries.generateFileSummary': {
		fileSummaryId?: string | null;
		resourceId?: string | null;
		fileId?: string | null;
		orgId?: string | null;
		summarizedFileContent?: string | null;
		status?: string | null;
		isTopVersion?: boolean | null;
	};
	'fileSummaries.get': {
		fileSummaryId?: string | null;
		resourceId?: string | null;
		fileId?: string | null;
		orgId?: string | null;
		summarizedFileContent?: string | null;
		status?: string | null;
		isTopVersion?: boolean | null;
	};
	'files.breadcrumbs.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		file_id?: string | null;
		link_type?: string | null;
		type?: string | null;
		parent_ids?: Array<ZohoWorkDriveJsonValue> | null;
		resBreadCrumbsMeta?: {
			resourceBreadCrumbsInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'files.comments.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		comment_id?: string | null;
		resource_id?: string | null;
		modified_time?: string | null;
		comment_html?: string | null;
		annotation_data?: {
			type?: ZohoWorkDriveJsonValue | null;
			file_type?: ZohoWorkDriveJsonValue | null;
			page?: ZohoWorkDriveJsonValue | null;
			start_time?: ZohoWorkDriveJsonValue | null;
			end_time?: ZohoWorkDriveJsonValue | null;
			locations?: ZohoWorkDriveJsonValue | null;
		} | null;
		version?: number | null;
		resolved?: boolean | null;
		top_version?: boolean | null;
		created_time?: string | null;
		commented_by?: string | null;
		modified_by?: string | null;
		modified_by_zuid?: string | null;
		modified_email_id?: string | null;
		translation?: {
			translationId?: ZohoWorkDriveJsonValue | null;
			text?: ZohoWorkDriveJsonValue | null;
			translatedText?: ZohoWorkDriveJsonValue | null;
			targetLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguage?: ZohoWorkDriveJsonValue | null;
			sourceLanguageCode?: ZohoWorkDriveJsonValue | null;
			targetLanguageCode?: ZohoWorkDriveJsonValue | null;
			translationService?: ZohoWorkDriveJsonValue | null;
			orgId?: ZohoWorkDriveJsonValue | null;
			sourceId?: ZohoWorkDriveJsonValue | null;
		} | null;
		commented_by_zuid?: string | null;
		created_time_in_millis?: number | null;
		modified_time_in_millis?: number | null;
		commented_email_id?: string | null;
		contacts_url?: string | null;
		parent_comment_id?: string | null;
		edited?: boolean | null;
		children?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		allow_noncollaborator_mentions?: boolean | null;
	};
	'files.copyMultipleFolders': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.createLink': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.createNative': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.customMetadata.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		custommetadata_id?: string | null;
		resource_id?: string | null;
		data_template_id?: string | null;
		name?: string | null;
		description?: string | null;
		custom_data?: Array<ZohoWorkDriveJsonValue> | null;
		status?: boolean | null;
		can_add_or_update?: boolean | null;
		is_associated_without_cf?: boolean | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateType?: number | null;
	};
	'files.filequery.list': FileOutput;
	'files.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.getList': FileOutput;
	'files.importToNative': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.links.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'files.listChildren': {
		data?: ZohoWorkDriveJsonValue | null;
		links?: Record<string, ZohoWorkDriveJsonValue> | null;
	};
	'files.permissions.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		permissionid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		isRestricted?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'files.previewinfo.list': {
		id?: string | null;
		preview_url?: string | null;
		preview_data_url?: string | null;
		preview_data_original_url?: string | null;
		preview_data_hls_url?: string | null;
		print_url?: string | null;
		preview_status?: number | null;
		poster_image?: string | null;
		pubsub_key?: string | null;
		pubsub_uri?: string | null;
		pubsub_config?: string | null;
		size?: string | null;
		size_in_bytes?: string | null;
		conversion_size_limit?: string | null;
		conversion_size_limit_in_bytes?: string | null;
		isdeveloper_file?: boolean | null;
		resource_type_modified?: boolean | null;
		isDownloadServerFile?: boolean | null;
	};
	'files.saveResourceAsTemplate': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.startWorkflowForFolder': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowId?: string | null;
		journeyId?: {
			empty?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		currentStateInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			state_id_str?: ZohoWorkDriveJsonValue | null;
			waitForEveryone?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			deadline?: ZohoWorkDriveJsonValue | null;
			state_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceStatus?: number | null;
		resourceId?: string | null;
		resourceName?: string | null;
		resourceIconClass?: string | null;
		initiatedBy?: string | null;
		initiatedTimeInMillis?: number | null;
		statusChangedTimeInMillis?: number | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		customMetaData?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			custommetadata_id?: ZohoWorkDriveJsonValue | null;
			resource_id?: ZohoWorkDriveJsonValue | null;
			data_template_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			custom_data?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			can_add_or_update?: ZohoWorkDriveJsonValue | null;
			is_associated_without_cf?: ZohoWorkDriveJsonValue | null;
			capabilities?: ZohoWorkDriveJsonValue | null;
			dataTemplateType?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		instancelogs?: Array<ZohoWorkDriveJsonValue> | null;
		transitionusers?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		initiatedByAvatarUrl?: string | null;
		initiatedByUser?: string | null;
		initiatedTime?: string | null;
		statusChangedTime?: string | null;
		id?: string | null;
	};
	'files.statistics.list': {
		resourceId?: string | null;
		viewCount?: number | null;
		downloadCount?: number | null;
		uploadCount?: number | null;
		linkDigest?: Array<ZohoWorkDriveJsonValue> | null;
		summary?: {
			teamMemberViewCount?: ZohoWorkDriveJsonValue | null;
			teamMemberDownloadCount?: ZohoWorkDriveJsonValue | null;
			teamMemberUploadCount?: ZohoWorkDriveJsonValue | null;
			externalLinkViewCount?: ZohoWorkDriveJsonValue | null;
			externalLinkDownloadCount?: ZohoWorkDriveJsonValue | null;
			externalLinkUploadCount?: ZohoWorkDriveJsonValue | null;
			distinctTeamMembersCount?: ZohoWorkDriveJsonValue | null;
			distinctExternalUsersCount?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'files.unZip': {
		folder_id?: string | null;
		resource_id?: string | null;
		selected_file_extraction?: boolean | null;
		version?: string | null;
		selected_hash_codes?: string | null;
		merge?: string | null;
		parent_id?: string | null;
		unzipInfo?: {
			name?: ZohoWorkDriveJsonValue | null;
			id?: ZohoWorkDriveJsonValue | null;
			children?: ZohoWorkDriveJsonValue | null;
		} | null;
		merger?: string | null;
	};
	'files.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.updateMany': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'files.versions.list': {
		version_id?: number | null;
		ver_id?: string | null;
		createdTimeInMilliseconds?: number | null;
		deletedVersionCount?: number | null;
		status?: number | null;
		isMinorVersion?: boolean | null;
		isHiddenVersion?: boolean | null;
		version_number?: number | null;
		isLocked?: boolean | null;
		fileId?: number | null;
		delTime?: number | null;
		delTimeI18?: string | null;
		keepForever?: number | null;
		watermarked?: number | null;
		file_size?: number | null;
		propertyBits?: number | null;
		retainableVersionCount?: number | null;
		includeKeepForeverVersions?: boolean | null;
		restoreVersion?: string | null;
		revert_to?: string | null;
		tasks?: Array<ZohoWorkDriveJsonValue> | null;
		previewinfo?: {
			id?: ZohoWorkDriveJsonValue | null;
			preview_url?: ZohoWorkDriveJsonValue | null;
			preview_data_url?: ZohoWorkDriveJsonValue | null;
			preview_data_original_url?: ZohoWorkDriveJsonValue | null;
			preview_data_hls_url?: ZohoWorkDriveJsonValue | null;
			print_url?: ZohoWorkDriveJsonValue | null;
			preview_status?: ZohoWorkDriveJsonValue | null;
			poster_image?: ZohoWorkDriveJsonValue | null;
			pubsub_key?: ZohoWorkDriveJsonValue | null;
			pubsub_uri?: ZohoWorkDriveJsonValue | null;
			pubsub_config?: ZohoWorkDriveJsonValue | null;
			size?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			conversion_size_limit?: ZohoWorkDriveJsonValue | null;
			conversion_size_limit_in_bytes?: ZohoWorkDriveJsonValue | null;
			isdeveloper_file?: ZohoWorkDriveJsonValue | null;
			resource_type_modified?: ZohoWorkDriveJsonValue | null;
			isDownloadServerFile?: ZohoWorkDriveJsonValue | null;
		} | null;
		previewzip?: {
			path_name?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			hash?: ZohoWorkDriveJsonValue | null;
			extn?: ZohoWorkDriveJsonValue | null;
			is_folder?: ZohoWorkDriveJsonValue | null;
			icon_class?: ZohoWorkDriveJsonValue | null;
			has_folders?: ZohoWorkDriveJsonValue | null;
			child_folders_count?: ZohoWorkDriveJsonValue | null;
			child_files_count?: ZohoWorkDriveJsonValue | null;
			total_entry_size?: ZohoWorkDriveJsonValue | null;
			children?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
		} | null;
		sizeInBytes?: string | null;
		hiddenVersion?: boolean | null;
		minorVersion?: boolean | null;
		created_by?: string | null;
		created_time?: string | null;
		resource_id?: string | null;
		notes?: string | null;
	};
	'files.workflowInstances.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowId?: string | null;
		journeyId?: {
			empty?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		currentStateInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			state_id_str?: ZohoWorkDriveJsonValue | null;
			waitForEveryone?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			deadline?: ZohoWorkDriveJsonValue | null;
			state_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceStatus?: number | null;
		resourceId?: string | null;
		resourceName?: string | null;
		resourceIconClass?: string | null;
		initiatedBy?: string | null;
		initiatedTimeInMillis?: number | null;
		statusChangedTimeInMillis?: number | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		customMetaData?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			custommetadata_id?: ZohoWorkDriveJsonValue | null;
			resource_id?: ZohoWorkDriveJsonValue | null;
			data_template_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			custom_data?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			can_add_or_update?: ZohoWorkDriveJsonValue | null;
			is_associated_without_cf?: ZohoWorkDriveJsonValue | null;
			capabilities?: ZohoWorkDriveJsonValue | null;
			dataTemplateType?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		instancelogs?: Array<ZohoWorkDriveJsonValue> | null;
		transitionusers?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		initiatedByAvatarUrl?: string | null;
		initiatedByUser?: string | null;
		initiatedTime?: string | null;
		statusChangedTime?: string | null;
		id?: string | null;
	};
	'folders.create': {
		data?: ZohoWorkDriveJsonValue | null;
		links?: Record<string, ZohoWorkDriveJsonValue> | null;
	};
	'groupmembers.addMemberInGroup': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		member_id?: number | null;
		member_zuid?: string | null;
		status?: number | null;
		group_id?: string | null;
		role_id?: number | null;
		groupsid?: string | null;
		display_name?: string | null;
		added_by?: string | null;
		added_time?: string | null;
		email_id?: string | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
		modified_time?: string | null;
		modified_by?: string | null;
	};
	'groupmembers.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'groupmembers.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		member_id?: number | null;
		member_zuid?: string | null;
		status?: number | null;
		group_id?: string | null;
		role_id?: number | null;
		groupsid?: string | null;
		display_name?: string | null;
		added_by?: string | null;
		added_time?: string | null;
		email_id?: string | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
		modified_time?: string | null;
		modified_by?: string | null;
	};
	'groupmembers.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		member_id?: number | null;
		member_zuid?: string | null;
		status?: number | null;
		group_id?: string | null;
		role_id?: number | null;
		groupsid?: string | null;
		display_name?: string | null;
		added_by?: string | null;
		added_time?: string | null;
		email_id?: string | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
		modified_time?: string | null;
		modified_by?: string | null;
	};
	'groups.create': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		parent_id?: string | null;
		description?: string | null;
		status?: number | null;
		type?: number | null;
		owner?: string | null;
		created_time?: string | null;
		modified_time?: string | null;
		created_by?: string | null;
		modified_by?: string | null;
		category?: string | null;
		roleId?: number | null;
		members_count?: number | null;
		groupmembers?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
	};
	'groups.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		parent_id?: string | null;
		description?: string | null;
		status?: number | null;
		type?: number | null;
		owner?: string | null;
		created_time?: string | null;
		modified_time?: string | null;
		created_by?: string | null;
		modified_by?: string | null;
		category?: string | null;
		roleId?: number | null;
		members_count?: number | null;
		groupmembers?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
	};
	'groups.groupmembers.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		member_id?: number | null;
		member_zuid?: string | null;
		status?: number | null;
		group_id?: string | null;
		role_id?: number | null;
		groupsid?: string | null;
		display_name?: string | null;
		added_by?: string | null;
		added_time?: string | null;
		email_id?: string | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
		modified_time?: string | null;
		modified_by?: string | null;
	};
	'groups.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		parent_id?: string | null;
		description?: string | null;
		status?: number | null;
		type?: number | null;
		owner?: string | null;
		created_time?: string | null;
		modified_time?: string | null;
		created_by?: string | null;
		modified_by?: string | null;
		category?: string | null;
		roleId?: number | null;
		members_count?: number | null;
		groupmembers?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
	};
	'labels.addResource': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'labels.create': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		color?: string | null;
		index?: number | null;
		type?: number | null;
		label_id?: string | null;
		team_id?: string | null;
		user_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'labels.delete':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				id?: string | null;
				name?: string | null;
				color?: string | null;
				index?: number | null;
				type?: number | null;
				label_id?: string | null;
				team_id?: string | null;
				user_id?: string | null;
				files?: Array<ZohoWorkDriveJsonValue> | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'labels.files.deleteMany': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'labels.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		color?: string | null;
		index?: number | null;
		type?: number | null;
		label_id?: string | null;
		team_id?: string | null;
		user_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'labels.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		color?: string | null;
		index?: number | null;
		type?: number | null;
		label_id?: string | null;
		team_id?: string | null;
		user_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'libraries.categories.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		category_id?: string | null;
		category_name?: string | null;
		library_id?: string | null;
		status?: number | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'libraries.fetchPublic': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		library_id?: string | null;
		library_name?: string | null;
		library_type?: number | null;
		library_kind?: number | null;
		parent_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		trashedfiles?: Array<ZohoWorkDriveJsonValue> | null;
		permissions?: Array<ZohoWorkDriveJsonValue> | null;
		categories?: Array<ZohoWorkDriveJsonValue> | null;
		publiccategories?: Array<ZohoWorkDriveJsonValue> | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'libraries.files.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'libraries.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		library_id?: string | null;
		library_name?: string | null;
		library_type?: number | null;
		library_kind?: number | null;
		parent_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		trashedfiles?: Array<ZohoWorkDriveJsonValue> | null;
		permissions?: Array<ZohoWorkDriveJsonValue> | null;
		categories?: Array<ZohoWorkDriveJsonValue> | null;
		publiccategories?: Array<ZohoWorkDriveJsonValue> | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'libraries.permissions.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		permissionid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		isRestricted?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'libraries.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		library_id?: string | null;
		library_name?: string | null;
		library_type?: number | null;
		library_kind?: number | null;
		parent_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		trashedfiles?: Array<ZohoWorkDriveJsonValue> | null;
		permissions?: Array<ZohoWorkDriveJsonValue> | null;
		categories?: Array<ZohoWorkDriveJsonValue> | null;
		publiccategories?: Array<ZohoWorkDriveJsonValue> | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'links.createExternalShare': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'links.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'links.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'links.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'members.createTeamFolder': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		memberid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isRestricted?: boolean | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'members.delete':
		| {
				cursorLink?: {
					cursor?: ZohoWorkDriveJsonValue | null;
				} | null;
				memberid?: string | null;
				resource_id?: string | null;
				shared_type?: string | null;
				shared_time_in_millis?: number | null;
				shared_time?: string | null;
				shared_time_I18?: string | null;
				shared_by_zuid?: string | null;
				shared_by?: string | null;
				shared_to_entity?: string | null;
				shared_status?: string | null;
				email_id?: string | null;
				display_name?: string | null;
				role_id?: number | null;
				avatar_url?: string | null;
				is_password_protected?: boolean | null;
				allow_download?: boolean | null;
				can_link_to_docs?: boolean | null;
				password?: string | null;
				expiration_date?: string | null;
				send_notification_mail?: boolean | null;
				message?: string | null;
				share_to?: string | null;
				shareToEntityInfo?: {
					displayName?: ZohoWorkDriveJsonValue | null;
					emailId?: ZohoWorkDriveJsonValue | null;
					avatarUrl?: ZohoWorkDriveJsonValue | null;
					entityLabel?: ZohoWorkDriveJsonValue | null;
					entityLabelI18?: ZohoWorkDriveJsonValue | null;
					type?: ZohoWorkDriveJsonValue | null;
					collaboratorsCount?: ZohoWorkDriveJsonValue | null;
				} | null;
				expiry_in_millis?: number | null;
				delete_from_propagated_space?: boolean | null;
				relation_type?: number | null;
				owner?: string | null;
				role_name?: string | null;
				shared_to_member_type?: number | null;
				allowSharingOutside?: boolean | null;
				resMeta?: {
					resourceShareInfo?: ZohoWorkDriveJsonValue | null;
				} | null;
				appShareData?: {
					appData?: ZohoWorkDriveJsonValue | null;
					association_id?: ZohoWorkDriveJsonValue | null;
					entity_id?: ZohoWorkDriveJsonValue | null;
					entity_label?: ZohoWorkDriveJsonValue | null;
					entity_value?: ZohoWorkDriveJsonValue | null;
				} | null;
				isRestricted?: boolean | null;
				isSharedToPartOfLib?: boolean | null;
		  }
		| {
				/** ZohoWorkDrive accepted the call; it answered with no body. */ success: true;
		  };
	'members.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		memberid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isRestricted?: boolean | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'multizip.multiDownload': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'myFolders.files.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'myFolders.folders.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'myFolders.links.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'myFolders.trashedfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'permissions.createFilesFoldersShare': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		permissionid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		isRestricted?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'permissions.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'permissions.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		permissionid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		isRestricted?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'permissions.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		permissionid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		isRestricted?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'resourceProperties.get': {
		resourceId?: string | null;
		deleteToPurgeDays?: number | null;
		storage_info?: {
			size?: ZohoWorkDriveJsonValue | null;
			storage_used?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app?: ZohoWorkDriveJsonValue | null;
			files_count?: ZohoWorkDriveJsonValue | null;
			folders_count?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			storage_used_in_bytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app_inBytes?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive_inBytes?: ZohoWorkDriveJsonValue | null;
		} | null;
		dlpInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			dlpInfoId?: ZohoWorkDriveJsonValue | null;
			dlpMetaInfo?: ZohoWorkDriveJsonValue | null;
			dlpTopLevelActions?: ZohoWorkDriveJsonValue | null;
		} | null;
		additionalInfo?: {
			additionalInfoId?: ZohoWorkDriveJsonValue | null;
			additionalInfoValue?: ZohoWorkDriveJsonValue | null;
			metadata_type?: ZohoWorkDriveJsonValue | null;
			metadata?: ZohoWorkDriveJsonValue | null;
		} | null;
		count_info?: {
			preview_count?: ZohoWorkDriveJsonValue | null;
			download_count?: ZohoWorkDriveJsonValue | null;
		} | null;
		versionRetention?: {
			basedOnDays?: ZohoWorkDriveJsonValue | null;
			basedOnVersionCount?: ZohoWorkDriveJsonValue | null;
			modeOfVersionRetention?: ZohoWorkDriveJsonValue | null;
			conditionApplied?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'settings.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		settingId?: string | null;
		enable_org_logo?: boolean | null;
		signature_message?: string | null;
		allowExternalSharing?: boolean | null;
		receiveExternalResource?: boolean | null;
		allowExternalSharingForPrivatespace?: boolean | null;
		allowExternalUserSharing?: boolean | null;
		externalUserShare?: {
			allowedDomainExternalSharing?: ZohoWorkDriveJsonValue | null;
			isAddNewDomain?: ZohoWorkDriveJsonValue | null;
			allowed_domain_for_ext_sharing?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowedDomainExternalSharing?: boolean | null;
		allowAccessToEveryoneAndPublish?: boolean | null;
		allowExternalLinkSharing?: boolean | null;
		allowDownloadLink?: boolean | null;
		downloadLinkShare?: {
			expiresInForDownloadLink?: ZohoWorkDriveJsonValue | null;
			mandateExpiryOfDownloadLink?: ZohoWorkDriveJsonValue | null;
			customExpiresForDownloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		orgViewPreferences?: {
			viewPreference?: ZohoWorkDriveJsonValue | null;
			defaultRightPanelState?: ZohoWorkDriveJsonValue | null;
		} | null;
		isExternalShareEnabled?: boolean | null;
		isDocumentConversion?: boolean | null;
		createFileAsDraft?: boolean | null;
		additionalOcrLanguage?: string | null;
		allowWsToChangeConversion?: boolean | null;
		allowMyFolderToChangeConversion?: boolean | null;
		canViewerDownload?: boolean | null;
		isSyncEnabled?: boolean | null;
		isMobileEnabled?: boolean | null;
		libraryShare?: boolean | null;
		allowCreateWs?: number | null;
		trashToRetentionDays?: number | null;
		deleteToPurgeDays?: number | null;
		isAppRetentionEnabled?: boolean | null;
		retentionServiceType?: number | null;
		allowCreatePrivateTeamFolder?: boolean | null;
		enableMyspaceStorageRestriction?: boolean | null;
		emailIn?: {
			senderEmailId?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateSetting?: {
			dataTemplate?: ZohoWorkDriveJsonValue | null;
			appliedTo?: ZohoWorkDriveJsonValue | null;
			clearDataTemplateSetting?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowEmbedDownload?: boolean | null;
	};
	'settings.updateSettings': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		settingId?: string | null;
		enable_org_logo?: boolean | null;
		signature_message?: string | null;
		allowExternalSharing?: boolean | null;
		receiveExternalResource?: boolean | null;
		allowExternalSharingForPrivatespace?: boolean | null;
		allowExternalUserSharing?: boolean | null;
		externalUserShare?: {
			allowedDomainExternalSharing?: ZohoWorkDriveJsonValue | null;
			isAddNewDomain?: ZohoWorkDriveJsonValue | null;
			allowed_domain_for_ext_sharing?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowedDomainExternalSharing?: boolean | null;
		allowAccessToEveryoneAndPublish?: boolean | null;
		allowExternalLinkSharing?: boolean | null;
		allowDownloadLink?: boolean | null;
		downloadLinkShare?: {
			expiresInForDownloadLink?: ZohoWorkDriveJsonValue | null;
			mandateExpiryOfDownloadLink?: ZohoWorkDriveJsonValue | null;
			customExpiresForDownloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		orgViewPreferences?: {
			viewPreference?: ZohoWorkDriveJsonValue | null;
			defaultRightPanelState?: ZohoWorkDriveJsonValue | null;
		} | null;
		isExternalShareEnabled?: boolean | null;
		isDocumentConversion?: boolean | null;
		createFileAsDraft?: boolean | null;
		additionalOcrLanguage?: string | null;
		allowWsToChangeConversion?: boolean | null;
		allowMyFolderToChangeConversion?: boolean | null;
		canViewerDownload?: boolean | null;
		isSyncEnabled?: boolean | null;
		isMobileEnabled?: boolean | null;
		libraryShare?: boolean | null;
		allowCreateWs?: number | null;
		trashToRetentionDays?: number | null;
		deleteToPurgeDays?: number | null;
		isAppRetentionEnabled?: boolean | null;
		retentionServiceType?: number | null;
		allowCreatePrivateTeamFolder?: boolean | null;
		enableMyspaceStorageRestriction?: boolean | null;
		emailIn?: {
			senderEmailId?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateSetting?: {
			dataTemplate?: ZohoWorkDriveJsonValue | null;
			appliedTo?: ZohoWorkDriveJsonValue | null;
			clearDataTemplateSetting?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowEmbedDownload?: boolean | null;
	};
	'stream.chunkFileUpload': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'submissions.files.list': {
		submissionId?: string | null;
		collectionId?: string | null;
		userId?: string | null;
		userType?: number | null;
		userName?: string | null;
		userEmail?: string | null;
		userContact?: string | null;
		recentUploadTime?: string | null;
		recentUploadTimeInMillis?: number | null;
		uploadCount?: number | null;
		avatarUrl?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'teamFolders.createTeamFolder': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamfolderId?: string | null;
		name?: string | null;
		status?: number | null;
		parent_id?: string | null;
		is_built_in?: boolean | null;
		is_default?: boolean | null;
		isOrgTeamFolder?: boolean | null;
		customResLimit?: number | null;
		customResCount?: number | null;
		isPublicWithinTeam?: boolean | null;
		created_by?: string | null;
		created_by_zuid?: string | null;
		created_time_in_milliseconds?: number | null;
		description?: string | null;
		emailInMailId?: string | null;
		last_accessed_time_in_milliseconds?: number | null;
		collaborators_count?: number | null;
		filequery?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			fileId?: ZohoWorkDriveJsonValue | null;
			answer?: ZohoWorkDriveJsonValue | null;
			question?: ZohoWorkDriveJsonValue | null;
			embeddingModel?: ZohoWorkDriveJsonValue | null;
			embeddingModelProvider?: ZohoWorkDriveJsonValue | null;
			responseGenerationModelProvider?: ZohoWorkDriveJsonValue | null;
			referredFiles?: ZohoWorkDriveJsonValue | null;
			allReferences?: ZohoWorkDriveJsonValue | null;
			timeTaken?: ZohoWorkDriveJsonValue | null;
			conversationId?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
		} | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		groups_count?: number | null;
		associationsCount?: number | null;
		is_unread?: boolean | null;
		unread_count?: number | null;
		resource_id?: string | null;
		isAppAssociated?: boolean | null;
		isAppOwned?: boolean | null;
		isAIHub?: boolean | null;
		isIndexed?: boolean | null;
		isHubReadyForQuery?: boolean | null;
		isHubEmpty?: boolean | null;
		isAllFilesProcessed?: boolean | null;
		isPartialLib?: boolean | null;
	};
	'teamFolders.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'teamFolders.files.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teamFolders.folders.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teamFolders.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamfolderId?: string | null;
		name?: string | null;
		status?: number | null;
		parent_id?: string | null;
		is_built_in?: boolean | null;
		is_default?: boolean | null;
		isOrgTeamFolder?: boolean | null;
		customResLimit?: number | null;
		customResCount?: number | null;
		isPublicWithinTeam?: boolean | null;
		created_by?: string | null;
		created_by_zuid?: string | null;
		created_time_in_milliseconds?: number | null;
		description?: string | null;
		emailInMailId?: string | null;
		last_accessed_time_in_milliseconds?: number | null;
		collaborators_count?: number | null;
		filequery?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			fileId?: ZohoWorkDriveJsonValue | null;
			answer?: ZohoWorkDriveJsonValue | null;
			question?: ZohoWorkDriveJsonValue | null;
			embeddingModel?: ZohoWorkDriveJsonValue | null;
			embeddingModelProvider?: ZohoWorkDriveJsonValue | null;
			responseGenerationModelProvider?: ZohoWorkDriveJsonValue | null;
			referredFiles?: ZohoWorkDriveJsonValue | null;
			allReferences?: ZohoWorkDriveJsonValue | null;
			timeTaken?: ZohoWorkDriveJsonValue | null;
			conversationId?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
		} | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		groups_count?: number | null;
		associationsCount?: number | null;
		is_unread?: boolean | null;
		unread_count?: number | null;
		resource_id?: string | null;
		isAppAssociated?: boolean | null;
		isAppOwned?: boolean | null;
		isAIHub?: boolean | null;
		isIndexed?: boolean | null;
		isHubReadyForQuery?: boolean | null;
		isHubEmpty?: boolean | null;
		isAllFilesProcessed?: boolean | null;
		isPartialLib?: boolean | null;
	};
	'teamFolders.links.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		linkId?: string | null;
		link?: string | null;
		resourceId?: string | null;
		fileName?: string | null;
		status?: number | null;
		linkName?: string | null;
		resourceStatus?: number | null;
		resourceExtension?: string | null;
		serviceName?: string | null;
		requestUserData?: boolean | null;
		allowDownload?: boolean | null;
		isPasswordProtected?: boolean | null;
		canDisplayProfile?: boolean | null;
		useShortenLink?: boolean | null;
		passwordText?: string | null;
		inputFields?: Array<ZohoWorkDriveJsonValue> | null;
		roleId?: number | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		register?: Array<ZohoWorkDriveJsonValue> | null;
		password?: {
			linkId?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
		} | null;
		report?: Array<ZohoWorkDriveJsonValue> | null;
		timeline?: Array<ZohoWorkDriveJsonValue> | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		modifiedTimeI18?: string | null;
		downloadUrl?: string | null;
		notes?: string | null;
		view?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		embedLinkMode?: {
			dimension?: ZohoWorkDriveJsonValue | null;
			embedUrl?: ZohoWorkDriveJsonValue | null;
		} | null;
		downloadLink?: {
			downloadLimit?: ZohoWorkDriveJsonValue | null;
			downloadLimitPerUser?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'teamFolders.members.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		memberid?: string | null;
		resource_id?: string | null;
		shared_type?: string | null;
		shared_time_in_millis?: number | null;
		shared_time?: string | null;
		shared_time_I18?: string | null;
		shared_by_zuid?: string | null;
		shared_by?: string | null;
		shared_to_entity?: string | null;
		shared_status?: string | null;
		email_id?: string | null;
		display_name?: string | null;
		role_id?: number | null;
		avatar_url?: string | null;
		is_password_protected?: boolean | null;
		allow_download?: boolean | null;
		can_link_to_docs?: boolean | null;
		password?: string | null;
		expiration_date?: string | null;
		send_notification_mail?: boolean | null;
		message?: string | null;
		share_to?: string | null;
		shareToEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			entityLabel?: ZohoWorkDriveJsonValue | null;
			entityLabelI18?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
		} | null;
		expiry_in_millis?: number | null;
		delete_from_propagated_space?: boolean | null;
		relation_type?: number | null;
		owner?: string | null;
		role_name?: string | null;
		shared_to_member_type?: number | null;
		allowSharingOutside?: boolean | null;
		resMeta?: {
			resourceShareInfo?: ZohoWorkDriveJsonValue | null;
		} | null;
		appShareData?: {
			appData?: ZohoWorkDriveJsonValue | null;
			association_id?: ZohoWorkDriveJsonValue | null;
			entity_id?: ZohoWorkDriveJsonValue | null;
			entity_label?: ZohoWorkDriveJsonValue | null;
			entity_value?: ZohoWorkDriveJsonValue | null;
		} | null;
		isRestricted?: boolean | null;
		isSharedToPartOfLib?: boolean | null;
	};
	'teamFolders.mydrafts.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teamFolders.settings.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		settingId?: string | null;
		enable_org_logo?: boolean | null;
		signature_message?: string | null;
		allowExternalSharing?: boolean | null;
		receiveExternalResource?: boolean | null;
		allowExternalSharingForPrivatespace?: boolean | null;
		allowExternalUserSharing?: boolean | null;
		externalUserShare?: {
			allowedDomainExternalSharing?: ZohoWorkDriveJsonValue | null;
			isAddNewDomain?: ZohoWorkDriveJsonValue | null;
			allowed_domain_for_ext_sharing?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowedDomainExternalSharing?: boolean | null;
		allowAccessToEveryoneAndPublish?: boolean | null;
		allowExternalLinkSharing?: boolean | null;
		allowDownloadLink?: boolean | null;
		downloadLinkShare?: {
			expiresInForDownloadLink?: ZohoWorkDriveJsonValue | null;
			mandateExpiryOfDownloadLink?: ZohoWorkDriveJsonValue | null;
			customExpiresForDownloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		orgViewPreferences?: {
			viewPreference?: ZohoWorkDriveJsonValue | null;
			defaultRightPanelState?: ZohoWorkDriveJsonValue | null;
		} | null;
		isExternalShareEnabled?: boolean | null;
		isDocumentConversion?: boolean | null;
		createFileAsDraft?: boolean | null;
		additionalOcrLanguage?: string | null;
		allowWsToChangeConversion?: boolean | null;
		allowMyFolderToChangeConversion?: boolean | null;
		canViewerDownload?: boolean | null;
		isSyncEnabled?: boolean | null;
		isMobileEnabled?: boolean | null;
		libraryShare?: boolean | null;
		allowCreateWs?: number | null;
		trashToRetentionDays?: number | null;
		deleteToPurgeDays?: number | null;
		isAppRetentionEnabled?: boolean | null;
		retentionServiceType?: number | null;
		allowCreatePrivateTeamFolder?: boolean | null;
		enableMyspaceStorageRestriction?: boolean | null;
		emailIn?: {
			senderEmailId?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateSetting?: {
			dataTemplate?: ZohoWorkDriveJsonValue | null;
			appliedTo?: ZohoWorkDriveJsonValue | null;
			clearDataTemplateSetting?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowEmbedDownload?: boolean | null;
	};
	'teamFolders.trashedfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teamFolders.unreadfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teamFolders.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamfolderId?: string | null;
		name?: string | null;
		status?: number | null;
		parent_id?: string | null;
		is_built_in?: boolean | null;
		is_default?: boolean | null;
		isOrgTeamFolder?: boolean | null;
		customResLimit?: number | null;
		customResCount?: number | null;
		isPublicWithinTeam?: boolean | null;
		created_by?: string | null;
		created_by_zuid?: string | null;
		created_time_in_milliseconds?: number | null;
		description?: string | null;
		emailInMailId?: string | null;
		last_accessed_time_in_milliseconds?: number | null;
		collaborators_count?: number | null;
		filequery?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			fileId?: ZohoWorkDriveJsonValue | null;
			answer?: ZohoWorkDriveJsonValue | null;
			question?: ZohoWorkDriveJsonValue | null;
			embeddingModel?: ZohoWorkDriveJsonValue | null;
			embeddingModelProvider?: ZohoWorkDriveJsonValue | null;
			responseGenerationModelProvider?: ZohoWorkDriveJsonValue | null;
			referredFiles?: ZohoWorkDriveJsonValue | null;
			allReferences?: ZohoWorkDriveJsonValue | null;
			timeTaken?: ZohoWorkDriveJsonValue | null;
			conversationId?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
		} | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		groups_count?: number | null;
		associationsCount?: number | null;
		is_unread?: boolean | null;
		unread_count?: number | null;
		resource_id?: string | null;
		isAppAssociated?: boolean | null;
		isAppOwned?: boolean | null;
		isAIHub?: boolean | null;
		isIndexed?: boolean | null;
		isHubReadyForQuery?: boolean | null;
		isHubEmpty?: boolean | null;
		isAllFilesProcessed?: boolean | null;
		isPartialLib?: boolean | null;
	};
	'teams.collections.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		collectionId?: string | null;
		spaceId?: string | null;
		parentId?: string | null;
		collectionName?: string | null;
		status?: number | null;
		creatorName?: string | null;
		modifierName?: string | null;
		personalNote?: string | null;
		uploaderNote?: string | null;
		expirationDate?: string | null;
		expirationDateInMillis?: number | null;
		isExpired?: boolean | null;
		link?: string | null;
		createdTime?: string | null;
		createdTimeInMillis?: number | null;
		createdTimeI18?: string | null;
		modifiedTime?: string | null;
		modifiedTimeInMillis?: number | null;
		modifiedTimeI18?: string | null;
		isExternal?: boolean | null;
		setUploadLimit?: boolean | null;
		uploadLimitPerUser?: number | null;
		uploadFileSizeLimit?: string | null;
		uploadFileSizeLimitInBytes?: number | null;
		overrideNameExist?: boolean | null;
		notifyEverySubmissions?: boolean | null;
		eachUserEachFolder?: boolean | null;
		eachUserEachFolderFields?: Array<string> | null;
		totalSubmissions?: number | null;
		totalUploads?: number | null;
		previousMailCount?: number | null;
		linkModel?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			linkId?: ZohoWorkDriveJsonValue | null;
			link?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			fileName?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			linkName?: ZohoWorkDriveJsonValue | null;
			resourceStatus?: ZohoWorkDriveJsonValue | null;
			resourceExtension?: ZohoWorkDriveJsonValue | null;
			serviceName?: ZohoWorkDriveJsonValue | null;
			requestUserData?: ZohoWorkDriveJsonValue | null;
			allowDownload?: ZohoWorkDriveJsonValue | null;
			isPasswordProtected?: ZohoWorkDriveJsonValue | null;
			canDisplayProfile?: ZohoWorkDriveJsonValue | null;
			useShortenLink?: ZohoWorkDriveJsonValue | null;
			passwordText?: ZohoWorkDriveJsonValue | null;
			inputFields?: ZohoWorkDriveJsonValue | null;
			roleId?: ZohoWorkDriveJsonValue | null;
			expirationDate?: ZohoWorkDriveJsonValue | null;
			expirationDateInMillis?: ZohoWorkDriveJsonValue | null;
			register?: ZohoWorkDriveJsonValue | null;
			password?: ZohoWorkDriveJsonValue | null;
			report?: ZohoWorkDriveJsonValue | null;
			timeline?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
			downloadUrl?: ZohoWorkDriveJsonValue | null;
			notes?: ZohoWorkDriveJsonValue | null;
			view?: ZohoWorkDriveJsonValue | null;
			embedLinkMode?: ZohoWorkDriveJsonValue | null;
			downloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		state?: string | null;
		requestUserData?: boolean | null;
	};
	'teams.createDataTemplate': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		data_template_id?: string | null;
		team_id?: string | null;
		assignerScope?: number | null;
		created_time_in_millisecond?: number | null;
		name?: string | null;
		status?: boolean | null;
		description?: string | null;
		color?: string | null;
		restrictDownloadAction?: number | null;
		restrictExternalShareAction?: number | null;
		warnDownloadAction?: number | null;
		warnExternalShareAction?: number | null;
		actionType?: number | null;
		dataTemplateType?: number | null;
		custom_fields_count?: number | null;
		created_by?: string | null;
		created_by_user?: string | null;
		modified_by?: string | null;
		modified_by_user?: string | null;
		created_time_i18?: string | null;
		customfields?: Array<ZohoWorkDriveJsonValue> | null;
		datatemplateassigners?: Array<ZohoWorkDriveJsonValue> | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'teams.currentuser.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'teams.dataTemplates.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		data_template_id?: string | null;
		team_id?: string | null;
		assignerScope?: number | null;
		created_time_in_millisecond?: number | null;
		name?: string | null;
		status?: boolean | null;
		description?: string | null;
		color?: string | null;
		restrictDownloadAction?: number | null;
		restrictExternalShareAction?: number | null;
		warnDownloadAction?: number | null;
		warnExternalShareAction?: number | null;
		actionType?: number | null;
		dataTemplateType?: number | null;
		custom_fields_count?: number | null;
		created_by?: string | null;
		created_by_user?: string | null;
		modified_by?: string | null;
		modified_by_user?: string | null;
		created_time_i18?: string | null;
		customfields?: Array<ZohoWorkDriveJsonValue> | null;
		datatemplateassigners?: Array<ZohoWorkDriveJsonValue> | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'teams.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamId?: string | null;
		name?: string | null;
		description?: string | null;
		created_time_in_millisecond?: number | null;
		parentId?: string | null;
		created_time?: string | null;
		created_time_i18?: string | null;
		productType?: number | null;
		modified_time_in_millisecond?: number | null;
		modified_time?: string | null;
		modified_time_i18?: string | null;
		owner?: string | null;
		memberType?: number | null;
		created_by_zuid?: string | null;
		isGuestUser?: boolean | null;
		is_discoverable?: boolean | null;
		upgradeFromPersonal?: boolean | null;
		setupOrgteam?: boolean | null;
		withUsers?: boolean | null;
		orgId?: number | null;
		serviceName?: string | null;
		migration_enabled?: boolean | null;
		migration_type?: number | null;
		migration_date?: string | null;
		is_partof?: boolean | null;
		user_count?: number | null;
		team_folder_count?: number | null;
		member_status?: number | null;
		shared_status?: string | null;
		is_current_user_admin?: boolean | null;
		is_current_user_super_admin?: boolean | null;
		storage_info?: {
			size?: ZohoWorkDriveJsonValue | null;
			storage_used?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app?: ZohoWorkDriveJsonValue | null;
			files_count?: ZohoWorkDriveJsonValue | null;
			folders_count?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			storage_used_in_bytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app_inBytes?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive_inBytes?: ZohoWorkDriveJsonValue | null;
		} | null;
		superadmin_contact?: string | null;
		linkStartCharacters?: string | null;
	};
	'teams.groups.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		parent_id?: string | null;
		description?: string | null;
		status?: number | null;
		type?: number | null;
		owner?: string | null;
		created_time?: string | null;
		modified_time?: string | null;
		created_by?: string | null;
		modified_by?: string | null;
		category?: string | null;
		roleId?: number | null;
		members_count?: number | null;
		groupmembers?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
	};
	'teams.libraries.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		library_id?: string | null;
		library_name?: string | null;
		library_type?: number | null;
		library_kind?: number | null;
		parent_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		trashedfiles?: Array<ZohoWorkDriveJsonValue> | null;
		permissions?: Array<ZohoWorkDriveJsonValue> | null;
		categories?: Array<ZohoWorkDriveJsonValue> | null;
		publiccategories?: Array<ZohoWorkDriveJsonValue> | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'teams.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamId?: string | null;
		name?: string | null;
		description?: string | null;
		created_time_in_millisecond?: number | null;
		parentId?: string | null;
		created_time?: string | null;
		created_time_i18?: string | null;
		productType?: number | null;
		modified_time_in_millisecond?: number | null;
		modified_time?: string | null;
		modified_time_i18?: string | null;
		owner?: string | null;
		memberType?: number | null;
		created_by_zuid?: string | null;
		isGuestUser?: boolean | null;
		is_discoverable?: boolean | null;
		upgradeFromPersonal?: boolean | null;
		setupOrgteam?: boolean | null;
		withUsers?: boolean | null;
		orgId?: number | null;
		serviceName?: string | null;
		migration_enabled?: boolean | null;
		migration_type?: number | null;
		migration_date?: string | null;
		is_partof?: boolean | null;
		user_count?: number | null;
		team_folder_count?: number | null;
		member_status?: number | null;
		shared_status?: string | null;
		is_current_user_admin?: boolean | null;
		is_current_user_super_admin?: boolean | null;
		storage_info?: {
			size?: ZohoWorkDriveJsonValue | null;
			storage_used?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app?: ZohoWorkDriveJsonValue | null;
			files_count?: ZohoWorkDriveJsonValue | null;
			folders_count?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			storage_used_in_bytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app_inBytes?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive_inBytes?: ZohoWorkDriveJsonValue | null;
		} | null;
		superadmin_contact?: string | null;
		linkStartCharacters?: string | null;
	};
	'teams.records.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'teams.settings.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		settingId?: string | null;
		enable_org_logo?: boolean | null;
		signature_message?: string | null;
		allowExternalSharing?: boolean | null;
		receiveExternalResource?: boolean | null;
		allowExternalSharingForPrivatespace?: boolean | null;
		allowExternalUserSharing?: boolean | null;
		externalUserShare?: {
			allowedDomainExternalSharing?: ZohoWorkDriveJsonValue | null;
			isAddNewDomain?: ZohoWorkDriveJsonValue | null;
			allowed_domain_for_ext_sharing?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowedDomainExternalSharing?: boolean | null;
		allowAccessToEveryoneAndPublish?: boolean | null;
		allowExternalLinkSharing?: boolean | null;
		allowDownloadLink?: boolean | null;
		downloadLinkShare?: {
			expiresInForDownloadLink?: ZohoWorkDriveJsonValue | null;
			mandateExpiryOfDownloadLink?: ZohoWorkDriveJsonValue | null;
			customExpiresForDownloadLink?: ZohoWorkDriveJsonValue | null;
		} | null;
		orgViewPreferences?: {
			viewPreference?: ZohoWorkDriveJsonValue | null;
			defaultRightPanelState?: ZohoWorkDriveJsonValue | null;
		} | null;
		isExternalShareEnabled?: boolean | null;
		isDocumentConversion?: boolean | null;
		createFileAsDraft?: boolean | null;
		additionalOcrLanguage?: string | null;
		allowWsToChangeConversion?: boolean | null;
		allowMyFolderToChangeConversion?: boolean | null;
		canViewerDownload?: boolean | null;
		isSyncEnabled?: boolean | null;
		isMobileEnabled?: boolean | null;
		libraryShare?: boolean | null;
		allowCreateWs?: number | null;
		trashToRetentionDays?: number | null;
		deleteToPurgeDays?: number | null;
		isAppRetentionEnabled?: boolean | null;
		retentionServiceType?: number | null;
		allowCreatePrivateTeamFolder?: boolean | null;
		enableMyspaceStorageRestriction?: boolean | null;
		emailIn?: {
			senderEmailId?: ZohoWorkDriveJsonValue | null;
		} | null;
		dataTemplateSetting?: {
			dataTemplate?: ZohoWorkDriveJsonValue | null;
			appliedTo?: ZohoWorkDriveJsonValue | null;
			clearDataTemplateSetting?: ZohoWorkDriveJsonValue | null;
		} | null;
		allowEmbedDownload?: boolean | null;
	};
	'teams.teamFolders.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamfolderId?: string | null;
		name?: string | null;
		status?: number | null;
		parent_id?: string | null;
		is_built_in?: boolean | null;
		is_default?: boolean | null;
		isOrgTeamFolder?: boolean | null;
		customResLimit?: number | null;
		customResCount?: number | null;
		isPublicWithinTeam?: boolean | null;
		created_by?: string | null;
		created_by_zuid?: string | null;
		created_time_in_milliseconds?: number | null;
		description?: string | null;
		emailInMailId?: string | null;
		last_accessed_time_in_milliseconds?: number | null;
		collaborators_count?: number | null;
		filequery?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			fileId?: ZohoWorkDriveJsonValue | null;
			answer?: ZohoWorkDriveJsonValue | null;
			question?: ZohoWorkDriveJsonValue | null;
			embeddingModel?: ZohoWorkDriveJsonValue | null;
			embeddingModelProvider?: ZohoWorkDriveJsonValue | null;
			responseGenerationModelProvider?: ZohoWorkDriveJsonValue | null;
			referredFiles?: ZohoWorkDriveJsonValue | null;
			allReferences?: ZohoWorkDriveJsonValue | null;
			timeTaken?: ZohoWorkDriveJsonValue | null;
			conversationId?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
		} | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		groups_count?: number | null;
		associationsCount?: number | null;
		is_unread?: boolean | null;
		unread_count?: number | null;
		resource_id?: string | null;
		isAppAssociated?: boolean | null;
		isAppOwned?: boolean | null;
		isAIHub?: boolean | null;
		isIndexed?: boolean | null;
		isHubReadyForQuery?: boolean | null;
		isHubEmpty?: boolean | null;
		isAllFilesProcessed?: boolean | null;
		isPartialLib?: boolean | null;
	};
	'teams.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		teamId?: string | null;
		name?: string | null;
		description?: string | null;
		created_time_in_millisecond?: number | null;
		parentId?: string | null;
		created_time?: string | null;
		created_time_i18?: string | null;
		productType?: number | null;
		modified_time_in_millisecond?: number | null;
		modified_time?: string | null;
		modified_time_i18?: string | null;
		owner?: string | null;
		memberType?: number | null;
		created_by_zuid?: string | null;
		isGuestUser?: boolean | null;
		is_discoverable?: boolean | null;
		upgradeFromPersonal?: boolean | null;
		setupOrgteam?: boolean | null;
		withUsers?: boolean | null;
		orgId?: number | null;
		serviceName?: string | null;
		migration_enabled?: boolean | null;
		migration_type?: number | null;
		migration_date?: string | null;
		is_partof?: boolean | null;
		user_count?: number | null;
		team_folder_count?: number | null;
		member_status?: number | null;
		shared_status?: string | null;
		is_current_user_admin?: boolean | null;
		is_current_user_super_admin?: boolean | null;
		storage_info?: {
			size?: ZohoWorkDriveJsonValue | null;
			storage_used?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app?: ZohoWorkDriveJsonValue | null;
			files_count?: ZohoWorkDriveJsonValue | null;
			folders_count?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			storage_used_in_bytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFoldersInBytes?: ZohoWorkDriveJsonValue | null;
			storageUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			sizeUsedByTeamFolders?: ZohoWorkDriveJsonValue | null;
			storage_used_by_app_inBytes?: ZohoWorkDriveJsonValue | null;
			storage_used_by_workdrive_inBytes?: ZohoWorkDriveJsonValue | null;
		} | null;
		superadmin_contact?: string | null;
		linkStartCharacters?: string | null;
	};
	'teams.users.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'teams.workflows.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		groupId?: string | null;
		name?: string | null;
		description?: string | null;
		status?: number | null;
		modifiedTimeInMillis?: number | null;
		modifiedTime?: string | null;
		createdTimeInMillis?: number | null;
		createdTime?: string | null;
		createdByZuid?: string | null;
		createdByUser?: string | null;
		modifiedByZuid?: string | null;
		modifiedByUser?: string | null;
		sequenceNumber?: number | null;
		currentRecordCount?: number | null;
		chartData?: {
			connections?: ZohoWorkDriveJsonValue | null;
			nodes?: ZohoWorkDriveJsonValue | null;
		} | null;
		module?: string | null;
		initiationType?: number | null;
		sourceWorkflowId?: number | null;
		dataTemplateId?: string | null;
		startTransition?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			transitionId?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			transition_id_str?: ZohoWorkDriveJsonValue | null;
			source_state_id?: ZohoWorkDriveJsonValue | null;
			target_state_id?: ZohoWorkDriveJsonValue | null;
			triggers?: ZohoWorkDriveJsonValue | null;
			completionRule?: ZohoWorkDriveJsonValue | null;
			canPerformTransition?: ZohoWorkDriveJsonValue | null;
			isUserPartOfTransition?: ZohoWorkDriveJsonValue | null;
			transitionperformers?: ZohoWorkDriveJsonValue | null;
			duringActionInfo?: ZohoWorkDriveJsonValue | null;
			workflowInstanceInfo?: ZohoWorkDriveJsonValue | null;
			customFunctionDetails?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			id?: ZohoWorkDriveJsonValue | null;
		} | null;
		creationType?: number | null;
		states?: Array<ZohoWorkDriveJsonValue> | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		workflowinstances?: Array<ZohoWorkDriveJsonValue> | null;
		clone?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflow_id?: string | null;
	};
	'transitions.workflowactions.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		actionType?: string | null;
		details?: {
			resourceDetails?: ZohoWorkDriveJsonValue | null;
			taskDetails?: ZohoWorkDriveJsonValue | null;
			shareDetails?: ZohoWorkDriveJsonValue | null;
			customMetaDetails?: ZohoWorkDriveJsonValue | null;
			notificationDetails?: ZohoWorkDriveJsonValue | null;
			defaultDeadlineNotificationDetails?: ZohoWorkDriveJsonValue | null;
			customFunctionDetails?: ZohoWorkDriveJsonValue | null;
			customFunctionExtraDetails?: ZohoWorkDriveJsonValue | null;
		} | null;
		module?: string | null;
		actionIdStr?: string | null;
		category?: number | null;
		action_id?: string | null;
	};
	'upload.newVersion': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'uploadSessions.chunkRevisionUploadCommitSession': FileOutput;
	'uploadSessions.chunkRevisionUploadCreateSession': FileOutput;
	'uploadSessions.chunkUploadCommitSession': FileOutput;
	'uploadSessions.chunkUploadCreateSession': FileOutput;
	'uploadSessions.chunkUploadStatus': FileOutput;
	'uploadprogress.uploadStatus': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
	'users.collaborators.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		type?: number | null;
		shared_by_type?: number | null;
		name?: string | null;
		avatar_url?: string | null;
		email_id?: string | null;
	};
	'users.favoritedfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'users.groups.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		parent_id?: string | null;
		description?: string | null;
		status?: number | null;
		type?: number | null;
		owner?: string | null;
		created_time?: string | null;
		modified_time?: string | null;
		created_by?: string | null;
		modified_by?: string | null;
		category?: string | null;
		roleId?: number | null;
		members_count?: number | null;
		groupmembers?: Array<ZohoWorkDriveJsonValue> | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
		avatar_url?: string | null;
	};
	'users.incomingfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.incomingfolders.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.inviteNew': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'users.labeledfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.labels.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		name?: string | null;
		color?: string | null;
		index?: number | null;
		type?: number | null;
		label_id?: string | null;
		team_id?: string | null;
		user_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'users.libraries.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		library_id?: string | null;
		library_name?: string | null;
		library_type?: number | null;
		library_kind?: number | null;
		parent_id?: string | null;
		files?: Array<ZohoWorkDriveJsonValue> | null;
		trashedfiles?: Array<ZohoWorkDriveJsonValue> | null;
		permissions?: Array<ZohoWorkDriveJsonValue> | null;
		categories?: Array<ZohoWorkDriveJsonValue> | null;
		publiccategories?: Array<ZohoWorkDriveJsonValue> | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canFavourite?: ZohoWorkDriveJsonValue | null;
			canShare?: ZohoWorkDriveJsonValue | null;
			canRemoveShare?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canManage?: ZohoWorkDriveJsonValue | null;
			canPartialRead?: ZohoWorkDriveJsonValue | null;
			canCreateFiles?: ZohoWorkDriveJsonValue | null;
			canUploadFiles?: ZohoWorkDriveJsonValue | null;
			canTrash?: ZohoWorkDriveJsonValue | null;
			canRename?: ZohoWorkDriveJsonValue | null;
			canRestore?: ZohoWorkDriveJsonValue | null;
			canCopy?: ZohoWorkDriveJsonValue | null;
			canMove?: ZohoWorkDriveJsonValue | null;
			canZip?: ZohoWorkDriveJsonValue | null;
			canDownload?: ZohoWorkDriveJsonValue | null;
			canEmailattach?: ZohoWorkDriveJsonValue | null;
			canPublish?: ZohoWorkDriveJsonValue | null;
			canCreateTask?: ZohoWorkDriveJsonValue | null;
			canShareSupport?: ZohoWorkDriveJsonValue | null;
			canLabel?: ZohoWorkDriveJsonValue | null;
			canDelistFile?: ZohoWorkDriveJsonValue | null;
			canAssociateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canMandateDataTemplate?: ZohoWorkDriveJsonValue | null;
			canFavorite?: ZohoWorkDriveJsonValue | null;
			canCustomize?: ZohoWorkDriveJsonValue | null;
			canConfigureWorkflow?: ZohoWorkDriveJsonValue | null;
			canAbortWorkflow?: ZohoWorkDriveJsonValue | null;
			canShowActivity?: ZohoWorkDriveJsonValue | null;
			canShowAccessStats?: ZohoWorkDriveJsonValue | null;
			canShowActiveWorkflowInstance?: ZohoWorkDriveJsonValue | null;
			canShowWorkflowBlueprint?: ZohoWorkDriveJsonValue | null;
			canCheckout?: ZohoWorkDriveJsonValue | null;
			canCancelCheckout?: ZohoWorkDriveJsonValue | null;
		} | null;
	};
	'users.me.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'users.myFolders.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		privatespace_id?: string | null;
		preferred_view?: string | null;
		is_unread_myspace?: boolean | null;
		unread_count_myspace?: number | null;
		resource_id?: string | null;
		onHold?: boolean | null;
		view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		files_view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		incomingfiles_view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		outgoingfiles_view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		trashedfiles_view_pref?: {
			sortBy?: ZohoWorkDriveJsonValue | null;
			sortOrder?: ZohoWorkDriveJsonValue | null;
			filteredBy?: ZohoWorkDriveJsonValue | null;
			layout?: ZohoWorkDriveJsonValue | null;
			listingColumns?: ZohoWorkDriveJsonValue | null;
			gridViewSize?: ZohoWorkDriveJsonValue | null;
			groupFolders?: ZohoWorkDriveJsonValue | null;
		} | null;
		indexLayoutResId?: string | null;
		topstoragefiles?: Array<ZohoWorkDriveJsonValue> | null;
		copy?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			fileId?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			owner?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			resource_type?: ZohoWorkDriveJsonValue | null;
			extn?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			indexedStatus?: ZohoWorkDriveJsonValue | null;
			overwrite?: ZohoWorkDriveJsonValue | null;
			creator?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdTimeI18?: ZohoWorkDriveJsonValue | null;
			uploadedTime?: ZohoWorkDriveJsonValue | null;
			uploadedTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			organizedLibraryId?: ZohoWorkDriveJsonValue | null;
			statusChangeTime?: ZohoWorkDriveJsonValue | null;
			statusChangeTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			displayAttrName?: ZohoWorkDriveJsonValue | null;
			displayHtmlName?: ZohoWorkDriveJsonValue | null;
			displayUrlName?: ZohoWorkDriveJsonValue | null;
			modifiedTimeI18?: ZohoWorkDriveJsonValue | null;
			spamInfo?: ZohoWorkDriveJsonValue | null;
			openedTime?: ZohoWorkDriveJsonValue | null;
			openedTimeI18?: ZohoWorkDriveJsonValue | null;
			modifiedBy?: ZohoWorkDriveJsonValue | null;
			lockVersion?: ZohoWorkDriveJsonValue | null;
			lockedBy?: ZohoWorkDriveJsonValue | null;
			collabId?: ZohoWorkDriveJsonValue | null;
			lockStatus?: ZohoWorkDriveJsonValue | null;
			checkinNotes?: ZohoWorkDriveJsonValue | null;
			version?: ZohoWorkDriveJsonValue | null;
			is_locked?: ZohoWorkDriveJsonValue | null;
		} | null;
		settings?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			settingId?: ZohoWorkDriveJsonValue | null;
			enable_org_logo?: ZohoWorkDriveJsonValue | null;
			signature_message?: ZohoWorkDriveJsonValue | null;
			allowExternalSharing?: ZohoWorkDriveJsonValue | null;
			receiveExternalResource?: ZohoWorkDriveJsonValue | null;
			allowExternalSharingForPrivatespace?: ZohoWorkDriveJsonValue | null;
			allowExternalUserSharing?: ZohoWorkDriveJsonValue | null;
			externalUserShare?: ZohoWorkDriveJsonValue | null;
			allowedDomainExternalSharing?: ZohoWorkDriveJsonValue | null;
			allowAccessToEveryoneAndPublish?: ZohoWorkDriveJsonValue | null;
			allowExternalLinkSharing?: ZohoWorkDriveJsonValue | null;
			allowDownloadLink?: ZohoWorkDriveJsonValue | null;
			downloadLinkShare?: ZohoWorkDriveJsonValue | null;
			orgViewPreferences?: ZohoWorkDriveJsonValue | null;
			isExternalShareEnabled?: ZohoWorkDriveJsonValue | null;
			isDocumentConversion?: ZohoWorkDriveJsonValue | null;
			createFileAsDraft?: ZohoWorkDriveJsonValue | null;
			additionalOcrLanguage?: ZohoWorkDriveJsonValue | null;
			allowWsToChangeConversion?: ZohoWorkDriveJsonValue | null;
			allowMyFolderToChangeConversion?: ZohoWorkDriveJsonValue | null;
			canViewerDownload?: ZohoWorkDriveJsonValue | null;
			isSyncEnabled?: ZohoWorkDriveJsonValue | null;
			isMobileEnabled?: ZohoWorkDriveJsonValue | null;
			libraryShare?: ZohoWorkDriveJsonValue | null;
			allowCreateWs?: ZohoWorkDriveJsonValue | null;
			trashToRetentionDays?: ZohoWorkDriveJsonValue | null;
			deleteToPurgeDays?: ZohoWorkDriveJsonValue | null;
			isAppRetentionEnabled?: ZohoWorkDriveJsonValue | null;
			retentionServiceType?: ZohoWorkDriveJsonValue | null;
			allowCreatePrivateTeamFolder?: ZohoWorkDriveJsonValue | null;
			enableMyspaceStorageRestriction?: ZohoWorkDriveJsonValue | null;
			emailIn?: ZohoWorkDriveJsonValue | null;
			dataTemplateSetting?: ZohoWorkDriveJsonValue | null;
			allowEmbedDownload?: ZohoWorkDriveJsonValue | null;
		} | null;
		templatetasks?: Array<ZohoWorkDriveJsonValue> | null;
	};
	'users.recentfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.suggestedfiles.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		fileId?: string | null;
		resourceId?: string | null;
		owner?: string | null;
		name?: string | null;
		resource_type?: number | null;
		extn?: string | null;
		status?: number | null;
		indexedStatus?: number | null;
		overwrite?: boolean | null;
		creator?: string | null;
		createdTime?: string | null;
		createdTimeI18?: string | null;
		uploadedTime?: string | null;
		uploadedTimeI18?: string | null;
		modifiedByZuid?: string | null;
		organizedLibraryId?: string | null;
		statusChangeTime?: string | null;
		statusChangeTimeI18?: string | null;
		modifiedTime?: string | null;
		displayAttrName?: string | null;
		displayHtmlName?: string | null;
		displayUrlName?: string | null;
		modifiedTimeI18?: string | null;
		spamInfo?: {
			isResSpam?: ZohoWorkDriveJsonValue | null;
		} | null;
		openedTime?: string | null;
		openedTimeI18?: string | null;
		modifiedBy?: string | null;
		lockVersion?: string | null;
		lockedBy?: string | null;
		collabId?: string | null;
		lockStatus?: number | null;
		checkinNotes?: string | null;
		version?: string | null;
		is_locked?: boolean | null;
	};
	'users.update': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		id?: string | null;
		preferred_view?: string | null;
		edition?: string | null;
		is_personal_exist?: boolean | null;
		zuid?: string | null;
		acceptinvite?: boolean | null;
		migratePersonalData?: boolean | null;
		email_id?: string | null;
		display_name?: string | null;
		enterprise_zsoid?: string | null;
		org_id?: string | null;
		preferred_team_id?: string | null;
		last_accessed_library?: string | null;
		last_accessed_folder?: string | null;
		defaultViewType?: number | null;
		leftPanelTeamFoldersView?: number | null;
		can_transfer_ownership?: boolean | null;
		is_unread_myspace?: boolean | null;
		notify?: boolean | null;
		unread_count_myspace?: number | null;
		last_login_time_in_millisecond?: number | null;
		last_login_time?: string | null;
		user_type?: number | null;
		zid_type?: number | null;
		zid?: string | null;
		invitedTime?: number | null;
		invitedTimeI18?: string | null;
		mig_status?: number | null;
		teamViewType?: string | null;
		userEntityInfo?: {
			displayName?: ZohoWorkDriveJsonValue | null;
			emailId?: ZohoWorkDriveJsonValue | null;
			avatarUrl?: ZohoWorkDriveJsonValue | null;
			type?: ZohoWorkDriveJsonValue | null;
			collaboratorsCount?: ZohoWorkDriveJsonValue | null;
			isPartial?: ZohoWorkDriveJsonValue | null;
		} | null;
		getting_started?: number | null;
		expiry_date?: string | null;
		member_type?: number | null;
		expiryDateInMillis?: number | null;
	};
	'users.workflowInstances.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowId?: string | null;
		journeyId?: {
			empty?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		currentStateInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			state_id_str?: ZohoWorkDriveJsonValue | null;
			waitForEveryone?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			deadline?: ZohoWorkDriveJsonValue | null;
			state_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceStatus?: number | null;
		resourceId?: string | null;
		resourceName?: string | null;
		resourceIconClass?: string | null;
		initiatedBy?: string | null;
		initiatedTimeInMillis?: number | null;
		statusChangedTimeInMillis?: number | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		customMetaData?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			custommetadata_id?: ZohoWorkDriveJsonValue | null;
			resource_id?: ZohoWorkDriveJsonValue | null;
			data_template_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			custom_data?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			can_add_or_update?: ZohoWorkDriveJsonValue | null;
			is_associated_without_cf?: ZohoWorkDriveJsonValue | null;
			capabilities?: ZohoWorkDriveJsonValue | null;
			dataTemplateType?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		instancelogs?: Array<ZohoWorkDriveJsonValue> | null;
		transitionusers?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		initiatedByAvatarUrl?: string | null;
		initiatedByUser?: string | null;
		initiatedTime?: string | null;
		statusChangedTime?: string | null;
		id?: string | null;
	};
	'versions.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'versions.restoreTo': {
		version_id?: number | null;
		ver_id?: string | null;
		createdTimeInMilliseconds?: number | null;
		deletedVersionCount?: number | null;
		status?: number | null;
		isMinorVersion?: boolean | null;
		isHiddenVersion?: boolean | null;
		version_number?: number | null;
		isLocked?: boolean | null;
		fileId?: number | null;
		delTime?: number | null;
		delTimeI18?: string | null;
		keepForever?: number | null;
		watermarked?: number | null;
		file_size?: number | null;
		propertyBits?: number | null;
		retainableVersionCount?: number | null;
		includeKeepForeverVersions?: boolean | null;
		restoreVersion?: string | null;
		revert_to?: string | null;
		tasks?: Array<ZohoWorkDriveJsonValue> | null;
		previewinfo?: {
			id?: ZohoWorkDriveJsonValue | null;
			preview_url?: ZohoWorkDriveJsonValue | null;
			preview_data_url?: ZohoWorkDriveJsonValue | null;
			preview_data_original_url?: ZohoWorkDriveJsonValue | null;
			preview_data_hls_url?: ZohoWorkDriveJsonValue | null;
			print_url?: ZohoWorkDriveJsonValue | null;
			preview_status?: ZohoWorkDriveJsonValue | null;
			poster_image?: ZohoWorkDriveJsonValue | null;
			pubsub_key?: ZohoWorkDriveJsonValue | null;
			pubsub_uri?: ZohoWorkDriveJsonValue | null;
			pubsub_config?: ZohoWorkDriveJsonValue | null;
			size?: ZohoWorkDriveJsonValue | null;
			size_in_bytes?: ZohoWorkDriveJsonValue | null;
			conversion_size_limit?: ZohoWorkDriveJsonValue | null;
			conversion_size_limit_in_bytes?: ZohoWorkDriveJsonValue | null;
			isdeveloper_file?: ZohoWorkDriveJsonValue | null;
			resource_type_modified?: ZohoWorkDriveJsonValue | null;
			isDownloadServerFile?: ZohoWorkDriveJsonValue | null;
		} | null;
		previewzip?: {
			path_name?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			hash?: ZohoWorkDriveJsonValue | null;
			extn?: ZohoWorkDriveJsonValue | null;
			is_folder?: ZohoWorkDriveJsonValue | null;
			icon_class?: ZohoWorkDriveJsonValue | null;
			has_folders?: ZohoWorkDriveJsonValue | null;
			child_folders_count?: ZohoWorkDriveJsonValue | null;
			child_files_count?: ZohoWorkDriveJsonValue | null;
			total_entry_size?: ZohoWorkDriveJsonValue | null;
			children?: ZohoWorkDriveJsonValue | null;
		} | null;
		capabilities?: {
			canRead?: ZohoWorkDriveJsonValue | null;
			canEdit?: ZohoWorkDriveJsonValue | null;
			canDelete?: ZohoWorkDriveJsonValue | null;
		} | null;
		sizeInBytes?: string | null;
		hiddenVersion?: boolean | null;
		minorVersion?: boolean | null;
		created_by?: string | null;
		created_time?: string | null;
		resource_id?: string | null;
		notes?: string | null;
	};
	'workflowInstances.delete': {
		/** ZohoWorkDrive accepted the call; it answered with no body. */
		success: true;
	};
	'workflowInstances.get': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowId?: string | null;
		journeyId?: {
			empty?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		currentStateInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			state_id_str?: ZohoWorkDriveJsonValue | null;
			waitForEveryone?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			deadline?: ZohoWorkDriveJsonValue | null;
			state_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceStatus?: number | null;
		resourceId?: string | null;
		resourceName?: string | null;
		resourceIconClass?: string | null;
		initiatedBy?: string | null;
		initiatedTimeInMillis?: number | null;
		statusChangedTimeInMillis?: number | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		customMetaData?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			custommetadata_id?: ZohoWorkDriveJsonValue | null;
			resource_id?: ZohoWorkDriveJsonValue | null;
			data_template_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			custom_data?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			can_add_or_update?: ZohoWorkDriveJsonValue | null;
			is_associated_without_cf?: ZohoWorkDriveJsonValue | null;
			capabilities?: ZohoWorkDriveJsonValue | null;
			dataTemplateType?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		instancelogs?: Array<ZohoWorkDriveJsonValue> | null;
		transitionusers?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		initiatedByAvatarUrl?: string | null;
		initiatedByUser?: string | null;
		initiatedTime?: string | null;
		statusChangedTime?: string | null;
		id?: string | null;
	};
	'workflowInstances.performTransitionForWorkflowInstance': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitionId?: string | null;
		workflow_id?: string | null;
		name?: string | null;
		description?: string | null;
		module?: string | null;
		transition_id_str?: string | null;
		source_state_id?: string | null;
		target_state_id?: string | null;
		triggers?: Array<ZohoWorkDriveJsonValue> | null;
		completionRule?: number | null;
		canPerformTransition?: boolean | null;
		isUserPartOfTransition?: boolean | null;
		transitionperformers?: Array<ZohoWorkDriveJsonValue> | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		workflowInstanceInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflowId?: ZohoWorkDriveJsonValue | null;
			journeyId?: ZohoWorkDriveJsonValue | null;
			workflowInfo?: ZohoWorkDriveJsonValue | null;
			currentStateInfo?: ZohoWorkDriveJsonValue | null;
			instanceStatus?: ZohoWorkDriveJsonValue | null;
			resourceId?: ZohoWorkDriveJsonValue | null;
			resourceName?: ZohoWorkDriveJsonValue | null;
			resourceIconClass?: ZohoWorkDriveJsonValue | null;
			initiatedBy?: ZohoWorkDriveJsonValue | null;
			initiatedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			statusChangedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			duringActionInfo?: ZohoWorkDriveJsonValue | null;
			customFunctionDetails?: ZohoWorkDriveJsonValue | null;
			customMetaData?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			instancelogs?: ZohoWorkDriveJsonValue | null;
			transitionusers?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			initiatedByAvatarUrl?: ZohoWorkDriveJsonValue | null;
			initiatedByUser?: ZohoWorkDriveJsonValue | null;
			initiatedTime?: ZohoWorkDriveJsonValue | null;
			statusChangedTime?: ZohoWorkDriveJsonValue | null;
			id?: ZohoWorkDriveJsonValue | null;
		} | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		action?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		id?: string | null;
	};
	'workflowInstances.transitionusers.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceId?: string | null;
		transitionId?: string | null;
		userId?: string | null;
		userTypeStr?: string | null;
		status?: number | null;
		userName?: string | null;
		userAvatarUrl?: string | null;
		id?: string | null;
	};
	'workflowInstances.workflowactions.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		actionType?: string | null;
		details?: {
			resourceDetails?: ZohoWorkDriveJsonValue | null;
			taskDetails?: ZohoWorkDriveJsonValue | null;
			shareDetails?: ZohoWorkDriveJsonValue | null;
			customMetaDetails?: ZohoWorkDriveJsonValue | null;
			notificationDetails?: ZohoWorkDriveJsonValue | null;
			defaultDeadlineNotificationDetails?: ZohoWorkDriveJsonValue | null;
			customFunctionDetails?: ZohoWorkDriveJsonValue | null;
			customFunctionExtraDetails?: ZohoWorkDriveJsonValue | null;
		} | null;
		module?: string | null;
		actionIdStr?: string | null;
		category?: number | null;
		action_id?: string | null;
	};
	'workflows.workflowInstances.list': {
		cursorLink?: {
			cursor?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowId?: string | null;
		journeyId?: {
			empty?: ZohoWorkDriveJsonValue | null;
		} | null;
		workflowInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			groupId?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			modifiedTimeInMillis?: ZohoWorkDriveJsonValue | null;
			modifiedTime?: ZohoWorkDriveJsonValue | null;
			createdTimeInMillis?: ZohoWorkDriveJsonValue | null;
			createdTime?: ZohoWorkDriveJsonValue | null;
			createdByZuid?: ZohoWorkDriveJsonValue | null;
			createdByUser?: ZohoWorkDriveJsonValue | null;
			modifiedByZuid?: ZohoWorkDriveJsonValue | null;
			modifiedByUser?: ZohoWorkDriveJsonValue | null;
			sequenceNumber?: ZohoWorkDriveJsonValue | null;
			currentRecordCount?: ZohoWorkDriveJsonValue | null;
			chartData?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			initiationType?: ZohoWorkDriveJsonValue | null;
			sourceWorkflowId?: ZohoWorkDriveJsonValue | null;
			dataTemplateId?: ZohoWorkDriveJsonValue | null;
			startTransition?: ZohoWorkDriveJsonValue | null;
			creationType?: ZohoWorkDriveJsonValue | null;
			states?: ZohoWorkDriveJsonValue | null;
			transitions?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			workflowinstances?: ZohoWorkDriveJsonValue | null;
			clone?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		currentStateInfo?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			workflow_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			module?: ZohoWorkDriveJsonValue | null;
			state_id_str?: ZohoWorkDriveJsonValue | null;
			waitForEveryone?: ZohoWorkDriveJsonValue | null;
			action?: ZohoWorkDriveJsonValue | null;
			workflowactions?: ZohoWorkDriveJsonValue | null;
			deadline?: ZohoWorkDriveJsonValue | null;
			state_id?: ZohoWorkDriveJsonValue | null;
		} | null;
		instanceStatus?: number | null;
		resourceId?: string | null;
		resourceName?: string | null;
		resourceIconClass?: string | null;
		initiatedBy?: string | null;
		initiatedTimeInMillis?: number | null;
		statusChangedTimeInMillis?: number | null;
		duringActionInfo?: Array<ZohoWorkDriveJsonValue> | null;
		customFunctionDetails?: {
			functionId?: ZohoWorkDriveJsonValue | null;
			functionName?: ZohoWorkDriveJsonValue | null;
			functionMapId?: ZohoWorkDriveJsonValue | null;
			arguments?: ZohoWorkDriveJsonValue | null;
		} | null;
		customMetaData?: {
			cursorLink?: ZohoWorkDriveJsonValue | null;
			custommetadata_id?: ZohoWorkDriveJsonValue | null;
			resource_id?: ZohoWorkDriveJsonValue | null;
			data_template_id?: ZohoWorkDriveJsonValue | null;
			name?: ZohoWorkDriveJsonValue | null;
			description?: ZohoWorkDriveJsonValue | null;
			custom_data?: ZohoWorkDriveJsonValue | null;
			status?: ZohoWorkDriveJsonValue | null;
			can_add_or_update?: ZohoWorkDriveJsonValue | null;
			is_associated_without_cf?: ZohoWorkDriveJsonValue | null;
			capabilities?: ZohoWorkDriveJsonValue | null;
			dataTemplateType?: ZohoWorkDriveJsonValue | null;
		} | null;
		transitions?: Array<ZohoWorkDriveJsonValue> | null;
		instancelogs?: Array<ZohoWorkDriveJsonValue> | null;
		transitionusers?: Array<ZohoWorkDriveJsonValue> | null;
		workflowactions?: Array<ZohoWorkDriveJsonValue> | null;
		initiatedByAvatarUrl?: string | null;
		initiatedByUser?: string | null;
		initiatedTime?: string | null;
		statusChangedTime?: string | null;
		id?: string | null;
	};
	'zipprogress.zipProgressFile': {
		initParameterNames?: Record<string, ZohoWorkDriveJsonValue> | null;
		servletConfig?: {
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContext?: ZohoWorkDriveJsonValue | null;
			servletName?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletInfo?: string | null;
		servletContext?: {
			majorVersion?: ZohoWorkDriveJsonValue | null;
			minorVersion?: ZohoWorkDriveJsonValue | null;
			classLoader?: ZohoWorkDriveJsonValue | null;
			servlets?: ZohoWorkDriveJsonValue | null;
			initParameterNames?: ZohoWorkDriveJsonValue | null;
			servletContextName?: ZohoWorkDriveJsonValue | null;
			servletRegistrations?: ZohoWorkDriveJsonValue | null;
			filterRegistrations?: ZohoWorkDriveJsonValue | null;
			sessionCookieConfig?: ZohoWorkDriveJsonValue | null;
			virtualServerName?: ZohoWorkDriveJsonValue | null;
			contextPath?: ZohoWorkDriveJsonValue | null;
			attributeNames?: ZohoWorkDriveJsonValue | null;
			servletNames?: ZohoWorkDriveJsonValue | null;
			effectiveMajorVersion?: ZohoWorkDriveJsonValue | null;
			effectiveMinorVersion?: ZohoWorkDriveJsonValue | null;
			sessionTimeout?: ZohoWorkDriveJsonValue | null;
			jspConfigDescriptor?: ZohoWorkDriveJsonValue | null;
			serverInfo?: ZohoWorkDriveJsonValue | null;
			defaultSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			effectiveSessionTrackingModes?: ZohoWorkDriveJsonValue | null;
			requestCharacterEncoding?: ZohoWorkDriveJsonValue | null;
			responseCharacterEncoding?: ZohoWorkDriveJsonValue | null;
		} | null;
		servletName?: string | null;
	};
};
