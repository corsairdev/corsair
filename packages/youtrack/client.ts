import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { server } from './server';
// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, baseUrl, oauth } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	if (fields.fields === undefined && defaultFields[id])
		fields.fields = defaultFields[id];
	const body = fields.body;
	Reflect.deleteProperty(fields, 'body');
	const target = path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const v = fields[field];
		Reflect.deleteProperty(fields, field);
		if (
			(typeof v !== 'number' && typeof v !== 'string') ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid path field ' + field);
		return encodeURIComponent(String(v));
	});
	const url = new URL(server(baseUrl) + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.csv as readonly string[]).includes(k)
			? [list.join(',')]
			: list)
			if (item != null) url.searchParams.append(k, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		Authorization: 'Bearer ' + key,
	};
	let payload: RequestInit['body'] | undefined;
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}
	if (contentType === 'multipart/form-data') {
		const form = new FormData();
		for (const [index, input] of FileInputSchema.array()
			.parse(body)
			.entries()) {
			const f = await resolveFileInput(input, { maxBytes: 100 * 1024 * 1024 });
			form.append('upload' + (index + 1), f.file);
		}
		Reflect.deleteProperty(headers, 'Content-Type');
		payload = form;
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const res = await fetch(url, {
			method,
			headers,
			body: payload,
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		if (!res.ok) {
			const code = await read(res)
				.then((s) => JSON.parse(s)?.error)
				.catch(() => undefined);
			const suffix =
				typeof code === 'string' &&
				/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
				code !== key
					? ' ' + code
					: '';
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'YouTrack ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		const text = await read(res);
		if (!text && route.empty) return null;

		const data = JSON.parse(text);
		// StorageEntry is a reference. Only the license property contains the actual key.
		if (
			(id === 'globalSettings.get' || id === 'globalSettings.update') &&
			data?.license &&
			typeof data.license === 'object'
		)
			Reflect.deleteProperty(data.license, 'license');
		return data;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('YouTrack ' + id + ': ' + reason + '.' + warning);
	}
}

// Projections published in YouTrack /api/openapi.json. Explicit fields, including an empty string, take precedence.
const defaultFields: Readonly<Record<string, string>> = {
	'activities.list':
		'$type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp',
	'activities.get':
		'$type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp',
	'activitiesPage.get':
		'$type,activities($type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp),afterCursor,beforeCursor,hasAfter,hasBefore,id',
	'buildBundles.list': '$type,id',
	'buildBundles.create': '$type,id',
	'buildBundles.get': '$type,id',
	'buildBundles.update': '$type,id',
	'buildBundles.listValues':
		'$type,assembleDate,color($type,background,foreground,id),id,name,ordinal',
	'buildBundles.createValue':
		'$type,assembleDate,color($type,background,foreground,id),id,name,ordinal',
	'buildBundles.getValue':
		'$type,assembleDate,color($type,background,foreground,id),id,name,ordinal',
	'buildBundles.updateValue':
		'$type,assembleDate,color($type,background,foreground,id),id,name,ordinal',
	'enumBundles.list': '$type,id',
	'enumBundles.create': '$type,id',
	'enumBundles.get': '$type,id',
	'enumBundles.update': '$type,id',
	'enumBundles.listValues':
		'$type,color($type,background,foreground,id),id,localizedName,name,ordinal',
	'enumBundles.createValue':
		'$type,color($type,background,foreground,id),id,localizedName,name,ordinal',
	'enumBundles.getValue':
		'$type,color($type,background,foreground,id),id,localizedName,name,ordinal',
	'enumBundles.updateValue':
		'$type,color($type,background,foreground,id),id,localizedName,name,ordinal',
	'ownedFieldBundles.list': '$type,id',
	'ownedFieldBundles.create': '$type,id',
	'ownedFieldBundles.get': '$type,id',
	'ownedFieldBundles.update': '$type,id',
	'ownedFieldBundles.listValues':
		'$type,color($type,background,foreground,id),id,name,ordinal,owner($type,id,login,ringId)',
	'ownedFieldBundles.createValue':
		'$type,color($type,background,foreground,id),id,name,ordinal,owner($type,id,login,ringId)',
	'ownedFieldBundles.getValue':
		'$type,color($type,background,foreground,id),id,name,ordinal,owner($type,id,login,ringId)',
	'ownedFieldBundles.updateValue':
		'$type,color($type,background,foreground,id),id,name,ordinal,owner($type,id,login,ringId)',
	'stateBundles.list': '$type,id',
	'stateBundles.create': '$type,id',
	'stateBundles.get': '$type,id',
	'stateBundles.update': '$type,id',
	'stateBundles.listValues':
		'$type,color($type,background,foreground,id),id,isResolved,localizedName,name,ordinal',
	'stateBundles.createValue':
		'$type,color($type,background,foreground,id),id,isResolved,localizedName,name,ordinal',
	'stateBundles.getValue':
		'$type,color($type,background,foreground,id),id,isResolved,localizedName,name,ordinal',
	'stateBundles.updateValue':
		'$type,color($type,background,foreground,id),id,isResolved,localizedName,name,ordinal',
	'userBundles.list': '$type,id',
	'userBundles.create': '$type,id',
	'userBundles.get': '$type,id',
	'userBundles.update': '$type,id',
	'userBundles.listAggregatedUsers':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'userBundles.listGroups': '$type,allUsersGroup,id,name,ringId',
	'userBundles.createGroup': '$type,allUsersGroup,id,name,ringId',
	'userBundles.getGroup': '$type,allUsersGroup,id,name,ringId',
	'userBundles.listIndividuals':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'userBundles.createIndividual':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'userBundles.getIndividual':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'versionBundles.list': '$type,id',
	'versionBundles.create': '$type,id',
	'versionBundles.get': '$type,id',
	'versionBundles.update': '$type,id',
	'versionBundles.listValues':
		'$type,archived,color($type,background,foreground,id),id,name,ordinal,releaseDate,released',
	'versionBundles.createValue':
		'$type,archived,color($type,background,foreground,id),id,name,ordinal,releaseDate,released',
	'versionBundles.getValue':
		'$type,archived,color($type,background,foreground,id),id,name,ordinal,releaseDate,released',
	'versionBundles.updateValue':
		'$type,archived,color($type,background,foreground,id),id,name,ordinal,releaseDate,released',
	'customFields.list':
		'$type,fieldType($type,id),id,isAutoAttached,isUpdateable,localizedName,name,ordinal',
	'customFields.create':
		'$type,fieldType($type,id),id,isAutoAttached,isUpdateable,localizedName,name,ordinal',
	'customFields.get':
		'$type,fieldType($type,id),id,isAutoAttached,isUpdateable,localizedName,name,ordinal',
	'customFields.update':
		'$type,fieldType($type,id),id,isAutoAttached,isUpdateable,localizedName,name,ordinal',
	'customFields.getFieldDefault':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,id,isPublic',
	'customFields.updateFieldDefault':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,id,isPublic',
	'customFields.listInstances':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,field($type,fieldType($type,id),id,localizedName,name),id,isPublic,ordinal',
	'types.list': '$type,id',
	'globalSettings.get':
		'$type,appearanceSettings($type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,timeZone($type,id,offset,presentation)),id,license($type,error,id,license,username),localeSettings($type,id,isRTL,locale($type,community,id,language,locale,name)),notificationSettings($type,emailSettings($type,id,isEnabled),id),restSettings($type,allowAllOrigins,allowedOrigins,id),systemSettings($type,baseUrl,id,isApplicationReadOnly,isBaseUrlReadOnly,maxExportItems,maxUploadFileSize)',
	'globalSettings.update':
		'$type,appearanceSettings($type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,timeZone($type,id,offset,presentation)),id,license($type,error,id,license,username),localeSettings($type,id,isRTL,locale($type,community,id,language,locale,name)),notificationSettings($type,emailSettings($type,id,isEnabled),id),restSettings($type,allowAllOrigins,allowedOrigins,id),systemSettings($type,baseUrl,id,isApplicationReadOnly,isBaseUrlReadOnly,maxExportItems,maxUploadFileSize)',
	'globalSettings.getAppearanceSetting':
		'$type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,timeZone($type,id,offset,presentation)',
	'globalSettings.updateAppearanceSetting':
		'$type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,timeZone($type,id,offset,presentation)',
	'globalSettings.getLocaleSetting':
		'$type,id,isRTL,locale($type,community,id,language,locale,name)',
	'globalSettings.updateLocaleSetting':
		'$type,id,isRTL,locale($type,community,id,language,locale,name)',
	'globalSettings.getNotificationSetting':
		'$type,emailSettings($type,id,isEnabled),id',
	'globalSettings.updateNotificationSetting':
		'$type,emailSettings($type,id,isEnabled),id',
	'globalSettings.getRestSetting': '$type,allowAllOrigins,allowedOrigins,id',
	'globalSettings.updateRestSetting': '$type,allowAllOrigins,allowedOrigins,id',
	'globalSettings.getSystemSetting':
		'$type,baseUrl,id,isApplicationReadOnly,isBaseUrlReadOnly,maxExportItems,maxUploadFileSize',
	'globalSettings.updateSystemSetting':
		'$type,baseUrl,id,isApplicationReadOnly,isBaseUrlReadOnly,maxExportItems,maxUploadFileSize',
	'organizations.list': '$type,id',
	'organizations.create': '$type,id',
	'organizations.get': '$type,id',
	'organizations.update': '$type,id',
	'projects.list':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'projects.create':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'projects.get':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'projects.update':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'projects.listArticles':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'projects.listCustomFields':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,field($type,fieldType($type,id),id,localizedName,name),id,isPublic,ordinal',
	'projects.createCustomField':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,field($type,fieldType($type,id),id,localizedName,name),id,isPublic,ordinal',
	'projects.getCustomField':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,field($type,fieldType($type,id),id,localizedName,name),id,isPublic,ordinal',
	'projects.updateCustomField':
		'$type,bundle($type,id),canBeEmpty,defaultValues($type,id,name),emptyFieldText,field($type,fieldType($type,id),id,localizedName,name),id,isPublic,ordinal',
	'projects.listIssues':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'projects.createIssue':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'projects.getIssue':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'projects.updateIssue':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'projects.getTeam': '$type,allUsersGroup,id,name,ringId',
	'projects.updateTeam': '$type,allUsersGroup,id,name,ringId',
	'projects.listTeamGroups': '$type,allUsersGroup,id,name,ringId',
	'projects.createTeamGroup': '$type,allUsersGroup,id,name,ringId',
	'projects.listTeamOwnUsers':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'projects.createTeamOwnUser':
		'$type,banned,email,fullName,guest,id,login,ringId',
	'projects.listTeamUsers': '$type,banned,email,fullName,guest,id,login,ringId',
	'projects.getTimeTrackingSetting':
		'$type,enabled,estimate($type,field($type,fieldType($type,id),id,localizedName,name),id),id,timeSpent($type,field($type,fieldType($type,id),id,localizedName,name),id)',
	'projects.updateTimeTrackingSetting':
		'$type,enabled,estimate($type,field($type,fieldType($type,id),id,localizedName,name),id),id,timeSpent($type,field($type,fieldType($type,id),id,localizedName,name),id)',
	'projects.listTimeTrackingSettingsWorkItemTypes':
		'$type,autoAttached,id,name',
	'projects.createTimeTrackingWorkItemType': '$type,autoAttached,id,name',
	'projects.getTimeTrackingSettingsWorkItemType': '$type,autoAttached,id,name',
	'telemetry.get':
		'$type,allocatedMemory,articlesCount,availableMemory,availableProcessors,blobStringsCacheHitRate,cachedResultsCountInDBQueriesCache,databaseBackgroundThreads,databaseLocation,databaseQueriesCacheHitRate,databaseSize,fullDatabaseSize,id,installationFolder,issuesCount,logsLocation,notificationAnalyzerThreads,onlineUsers($type,id,users),pendingAsyncJobs,pendingCleanupCount,reportCalculatorThreads,requestsPerSecond,startedTime,textIndexSize,totalTransactions,transactionsPerSecond,uptime,usedMemory',
	'timeTrackingSettings.get':
		'$type,id,workItemTypes($type,id,name),workTimeSettings($type,daysAWeek,firstDayOfWeek,id,minutesADay,workDays)',
	'timeTrackingSettings.listWorkItemTypes': '$type,autoAttached,id,name',
	'timeTrackingSettings.createWorkItemType': '$type,autoAttached,id,name',
	'timeTrackingSettings.getWorkItemType': '$type,autoAttached,id,name',
	'timeTrackingSettings.updateWorkItemType': '$type,autoAttached,id,name',
	'timeTrackingSettings.getWorkTimeSetting':
		'$type,daysAWeek,firstDayOfWeek,id,minutesADay,workDays',
	'timeTrackingSettings.updateWorkTimeSetting':
		'$type,daysAWeek,firstDayOfWeek,id,minutesADay,workDays',
	'agiles.list':
		'$type,columnSettings($type,columns($type,id),field($type,fieldType($type,id),id,localizedName,name),id),id,name,owner($type,id,login,ringId),projects($type,id,name,shortName),status($type,id,valid),swimlaneSettings($type,enabled,field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,values($type,id,name))',
	'agiles.create':
		'$type,columnSettings($type,columns($type,id),field($type,fieldType($type,id),id,localizedName,name),id),id,name,owner($type,id,login,ringId),projects($type,id,name,shortName),status($type,id,valid),swimlaneSettings($type,enabled,field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,values($type,id,name))',
	'agiles.get':
		'$type,columnSettings($type,columns($type,id),field($type,fieldType($type,id),id,localizedName,name),id),id,name,owner($type,id,login,ringId),projects($type,id,name,shortName),status($type,id,valid),swimlaneSettings($type,enabled,field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,values($type,id,name))',
	'agiles.update':
		'$type,columnSettings($type,columns($type,id),field($type,fieldType($type,id),id,localizedName,name),id),id,name,owner($type,id,login,ringId),projects($type,id,name,shortName),status($type,id,valid),swimlaneSettings($type,enabled,field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,values($type,id,name))',
	'agiles.listSprints': '$type,archived,finish,id,isDefault,name,start',
	'agiles.createSprint': '$type,archived,finish,id,isDefault,name,start',
	'agiles.getSprint': '$type,archived,finish,id,isDefault,name,start',
	'agiles.updateSprint': '$type,archived,finish,id,isDefault,name,start',
	'articles.list':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.create':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.get':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.update':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.listAttachments':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'articles.createAttachment':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'articles.getAttachment':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'articles.updateAttachment':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'articles.listChildArticles':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.createChildArticle':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.getChildArticle':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.updateChildArticle':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.listComments':
		'$type,attachments($type,id),author($type,id,login,ringId),created,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'articles.createComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'articles.getComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'articles.updateComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'articles.listCommentReactions': '$type,id',
	'articles.createCommentReaction': '$type,id',
	'articles.getCommentReaction': '$type,id',
	'articles.getParentArticle':
		'$type,content,created,id,idReadable,parentArticle($type,id,idReadable),project($type,id,name,shortName),summary,updated,updatedBy($type,id,login,ringId)',
	'articles.listTags': '$type,id,name,owner($type,id,login,ringId)',
	'articles.addTag': '$type,id,name,owner($type,id,login,ringId)',
	'articles.getTag': '$type,id,name,owner($type,id,login,ringId)',
	'assignedRoles.list': '$type,id',
	'assignedRoles.create': '$type,id',
	'assignedRoles.get': '$type,id',
	'commands.apply':
		'$type,caret,commands($type,description,error,id),comment,id,issues($type,id,idReadable,numberInProject),query,suggestions($type,caret,completionEnd,completionStart,description,id,matchingEnd,matchingStart,option,prefix,suffix)',
	'commands.suggest':
		'$type,caret,commands($type,description,error,id),comment,id,issues($type,id,idReadable,numberInProject),query,suggestions($type,caret,completionEnd,completionStart,description,id,matchingEnd,matchingStart,option,prefix,suffix)',
	'groups.list': '$type,allUsersGroup,id,name,ringId',
	'groups.create': '$type,allUsersGroup,id,name,ringId',
	'groups.get': '$type,allUsersGroup,id,name,ringId',
	'groups.update': '$type,allUsersGroup,id,name,ringId',
	'groups.listOwnUsers': '$type,banned,email,fullName,guest,id,login,ringId',
	'groups.updateOwnUser': '$type,banned,email,fullName,guest,id,login,ringId',
	'groups.listSubGroups': '$type,allUsersGroup,id,name,ringId',
	'groups.listUsers': '$type,banned,email,fullName,guest,id,login,ringId',
	'issueLinkTypes.list':
		'$type,aggregation,directed,id,localizedName,localizedSourceToTarget,localizedTargetToSource,name,readOnly,sourceToTarget,targetToSource',
	'issueLinkTypes.create':
		'$type,aggregation,directed,id,localizedName,localizedSourceToTarget,localizedTargetToSource,name,readOnly,sourceToTarget,targetToSource',
	'issueLinkTypes.get':
		'$type,aggregation,directed,id,localizedName,localizedSourceToTarget,localizedTargetToSource,name,readOnly,sourceToTarget,targetToSource',
	'issueLinkTypes.update':
		'$type,aggregation,directed,id,localizedName,localizedSourceToTarget,localizedTargetToSource,name,readOnly,sourceToTarget,targetToSource',
	'issues.list':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.create':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.get':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.update':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.listActivities':
		'$type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp',
	'issues.getActivity':
		'$type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp',
	'issues.getActivitiesPage':
		'$type,activities($type,added,author($type,id,login,ringId),category($type,id),field($type,customField($type,fieldType($type,id),id,localizedName,name),id,name),id,removed,target,targetMember,timestamp),afterCursor,beforeCursor,hasAfter,hasBefore,id',
	'issues.listAttachments':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'issues.uploadAttachments':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'issues.getAttachment':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'issues.updateAttachment':
		'$type,author($type,id,login,ringId),charset,created,extension,id,metaData,mimeType,name,size,updated,url',
	'issues.listComments':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.createComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.getComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.updateComment':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.listCommentReactions': '$type,id',
	'issues.createCommentReaction': '$type,id',
	'issues.getCommentReaction': '$type,id',
	'issues.listCustomFields': '$type,id,name,value($type,id,name)',
	'issues.getCustomField': '$type,id,name,value($type,id,name)',
	'issues.updateCustomField': '$type,id,name,value($type,id,name)',
	'issues.listLinks':
		'$type,direction,id,linkType($type,id,localizedName,name)',
	'issues.getLink': '$type,direction,id,linkType($type,id,localizedName,name)',
	'issues.listLinkedIssues':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.linkIssue':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.getProject':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'issues.updateProject':
		'$type,archived,customFields,id,leader($type,id,login,ringId),name,shortName',
	'issues.listSprints': '$type,archived,finish,id,isDefault,name,start',
	'issues.listTags': '$type,id,name,owner($type,id,login,ringId)',
	'issues.addTag': '$type,id,name,owner($type,id,login,ringId)',
	'issues.getTag': '$type,id,name,owner($type,id,login,ringId)',
	'issues.getTimeTracking': '$type,enabled,id',
	'issues.listWorkItems':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'issues.createWorkItem':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'issues.getWorkItem':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'issues.updateWorkItem':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'issues.listVcsChanges': '$type,id',
	'issues.createVcsChange': '$type,id',
	'issues.getVcsChange': '$type,id',
	'issues.updateVcsChange': '$type,id',
	'issues.count': '$type,count,id',
	'permissions.list': '$type,id',
	'roles.list': '$type,id',
	'roles.create': '$type,id',
	'roles.get': '$type,id',
	'roles.update': '$type,id',
	'savedQueries.list': '$type,id,name,owner($type,id,login,ringId),query',
	'savedQueries.create': '$type,id,name,owner($type,id,login,ringId),query',
	'savedQueries.get': '$type,id,name,owner($type,id,login,ringId),query',
	'savedQueries.update': '$type,id,name,owner($type,id,login,ringId),query',
	'search.suggest':
		'$type,id,suggestions($type,caret,completionEnd,completionStart,description,id,matchingEnd,matchingStart,option,prefix,suffix)',
	'tags.list': '$type,id,name,owner($type,id,login,ringId)',
	'tags.create': '$type,id,name,owner($type,id,login,ringId)',
	'tags.get': '$type,id,name,owner($type,id,login,ringId)',
	'tags.update': '$type,id,name,owner($type,id,login,ringId)',
	'tags.listIssues':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'users.list': '$type,banned,email,fullName,guest,id,login,ringId',
	'users.create': '$type,banned,email,fullName,guest,id,login,ringId',
	'users.get': '$type,banned,email,fullName,guest,id,login,ringId',
	'users.update': '$type,banned,email,fullName,guest,id,login,ringId',
	'users.getProfilesGeneral':
		'$type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,locale($type,community,id,language,locale,name),timezone($type,id,offset,presentation)',
	'users.updateProfilesGeneral':
		'$type,dateFieldFormat($type,datePattern,id,pattern,presentation),id,locale($type,community,id,language,locale,name),timezone($type,id,offset,presentation)',
	'users.getProfilesNotification': '$type,id',
	'users.updateProfilesNotification': '$type,id',
	'users.getProfilesTimetracking': '$type,id,periodFormat($type,id)',
	'users.updateProfilesTimetracking': '$type,id,periodFormat($type,id)',
	'users.listSavedQueries': '$type,id,name,owner($type,id,login,ringId),query',
	'users.listTags': '$type,id,name,owner($type,id,login,ringId)',
	'users.me': '$type,banned,email,fullName,guest,id,login,ringId',
	'workItems.list':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'workItems.get':
		'$type,author($type,id,login,ringId),created,creator($type,id,login,ringId),date,duration($type,id),id,text,updated',
	'issues.createAndNotify':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.updateAndNotify':
		'$type,created,customFields($type,id,name,value($type,id,name)),description,id,idReadable,links($type,direction,id,linkType($type,id,localizedName,name)),numberInProject,project($type,id,name,shortName),reporter($type,id,login,ringId),resolved,summary,updated,updater($type,id,login,ringId),visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.createCommentAndNotify':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.updateCommentAndNotify':
		'$type,attachments($type,id),author($type,id,login,ringId),created,deleted,id,text,updated,visibility($type,id,permittedGroups($type,id,name,ringId),permittedUsers($type,id,login,ringId))',
	'issues.updateCustomFieldAndNotify': '$type,id,name,value($type,id,name)',
	'tags.createWithSharing': '$type,id,name,owner($type,id,login,ringId)',
	'savedQueries.createWithSharing':
		'$type,id,name,owner($type,id,login,ringId),query',
};
