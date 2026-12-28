import type { Route } from '../transport';

// https://docs.frigate.video/integrations/api/frigate-http-api
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/profile',
		riskLevel: 'read',
		description:
			'Reads which user is connected, what role it has and which cameras it may see.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/users',
		riskLevel: 'read',
		description: 'Lists the users of Frigate with their roles.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/api/users/{username}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user, who cannot sign in again. Where they are signed in already, THEY STILL GET IN until that session ends, a day later if auth has no other time. Not for the connected user and not for admin.',
	},
	'users.setRole': {
		method: 'PUT',
		path: '/api/users/{username}/role',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a user another role, which counts from their next sign-in. The role viewer sees EVERY camera, which is more than a role for some cameras. Where they are signed in already, THEY KEEP THE OLD RIGHTS until they sign out. Not for the connected user and not for admin.',
	},
	'cameras.delete': {
		method: 'DELETE',
		path: '/api/cameras/{camera}',
		query: ['delete_exports'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a camera from the configuration file and DELETES its recordings, detections, snapshots and review items. Refused while a user has a role that sees only this camera: Frigate deletes that role too, and the user would then see EVERY camera. cameras.updateSettings with enabled false only switches it off.',
	},
	'faces.list': {
		method: 'GET',
		path: '/api/faces',
		riskLevel: 'read',
		description:
			'Lists the people whose faces Frigate knows, with the pictures of each.',
	},
	'faces.addImage': {
		method: 'POST',
		path: '/api/faces/{name}/register',
		body: 'multipart',
		files: ['image'],
		riskLevel: 'write',
		description:
			'Teaches Frigate the face of a person with a picture. A name that is new makes a new person. Ask the person first: this is biometric data.',
	},
	'faces.recognize': {
		method: 'POST',
		path: '/api/faces/recognize',
		body: 'multipart',
		files: ['image'],
		riskLevel: 'read',
		description: 'Tells which known person is in a picture. Nothing is kept.',
	},
	'faces.deleteImages': {
		method: 'POST',
		path: '/api/faces/{name}/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes pictures of a known person. Without its last picture Frigate forgets the person. It can go on recognizing them until the next change of a face or a restart.',
	},
	'labels.listAttributes': {
		method: 'GET',
		path: '/api/classification/attributes',
		query: ['label'],
		riskLevel: 'read',
		description:
			'Lists the custom classification models that sort objects by an attribute, and the values each of them knows.',
	},
	'reviews.list': {
		method: 'GET',
		path: '/api/review',
		query: [
			'cameras',
			'labels',
			'zones',
			'severity',
			'reviewed',
			'after',
			'before',
			'limit',
		],
		comma: ['cameras', 'labels', 'zones'],
		riskLevel: 'read',
		description:
			'Lists alerts and detections as the Review page shows them: each one groups what happened at a camera at one time. The last 24 hours if you give no time.',
	},
	'reviews.summary': {
		method: 'GET',
		path: '/api/review/summary',
		query: ['cameras', 'labels', 'zones', 'time_zone'],
		comma: ['cameras', 'labels', 'zones'],
		riskLevel: 'read',
		description:
			'Counts alerts and detections of the last 24 hours and of each day, and how many of them you have looked at.',
	},
	'reviews.setReviewed': {
		method: 'POST',
		path: '/api/reviews/viewed',
		body: 'json',
		riskLevel: 'write',
		description:
			'Marks items of the Review page as looked at or as new, for the connected user alone.',
	},
	'reviews.delete': {
		method: 'POST',
		path: '/api/reviews/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes items of the Review page AND ALL RECORDINGS of their cameras from that time. The detections stay.',
	},
	'reviews.getByEvent': {
		method: 'GET',
		path: '/api/review/event/{event_id}',
		riskLevel: 'read',
		description:
			'Finds the item of the Review page that a detection belongs to.',
	},
	'reviews.get': {
		method: 'GET',
		path: '/api/review/{review_id}',
		riskLevel: 'read',
		description: 'Reads one item of the Review page.',
	},
	'reviews.summarize': {
		method: 'POST',
		path: '/api/review/summarize/start/{start_time}/end/{end_time}',
		riskLevel: 'destructive',
		description:
			'Has the AI model of the server sum up what happened in a time. What was noted goes to the AI provider that is set up in Frigate, which can cost money.',
	},
	'server.getStats': {
		method: 'GET',
		path: '/api/stats',
		riskLevel: 'read',
		description:
			'Reads how the server is doing: version, uptime, load, disk space, speed of the detectors, and how each camera runs. Start here when a camera seems to be down.',
	},
	'cameras.list': {
		method: 'GET',
		path: '/api/config',
		riskLevel: 'read',
		description:
			'Lists the cameras, with whether each gives pictures now and whether it detects, records and takes snapshots.',
	},
	'cameras.get': {
		method: 'GET',
		path: '/api/config',
		query: ['camera'],
		riskLevel: 'read',
		description:
			'Reads one camera: how it runs, all its switches, its zones and masks, what it looks for and how long recordings are kept. Addresses of the camera are not shown, because they hold its password.',
	},
	'profiles.list': {
		method: 'GET',
		path: '/api/profiles',
		riskLevel: 'read',
		description:
			'Lists the profiles, which are sets of camera settings such as Home and Away, and which one is active.',
	},
	'server.getLogs': {
		method: 'GET',
		path: '/api/logs/{service}',
		query: ['lines'],
		riskLevel: 'read',
		description:
			'Reads the last lines of a log. Of an address only the host is shown. Passwords, keys and logins are shown as [hidden] where they can be recognised, so read a log before you pass it on.',
	},
	'server.restart': {
		method: 'POST',
		path: '/api/restart',
		riskLevel: 'destructive',
		description:
			'Stops Frigate, and Docker starts it again. A container that is not set up to restart by itself STAYS OFF. For up to a minute nothing is recorded or detected. A camera, detection, recording, snapshots or sound that cameras.updateSettings switched off STAY OFF; its other changes are gone. It is refused while an export is being made.',
	},
	'labels.list': {
		method: 'GET',
		path: '/api/labels',
		query: ['camera'],
		riskLevel: 'read',
		description:
			'Lists the kinds of object that were seen so far, such as person or car.',
	},
	'labels.listSubLabels': {
		method: 'GET',
		path: '/api/sub_labels',
		riskLevel: 'read',
		description:
			'Lists the names that detections carry beside their kind, such as the name of a person or of a delivery company.',
	},
	'labels.listPlates': {
		method: 'GET',
		path: '/api/recognized_license_plates',
		riskLevel: 'read',
		description:
			'Lists the license plates that were read so far. They can tell who was there, so treat them as personal data.',
	},
	'events.getTimeline': {
		method: 'GET',
		path: '/api/timeline',
		query: ['event_ids'],
		comma: ['event_ids'],
		riskLevel: 'read',
		description:
			'Tells step by step what happened in detections: appeared, entered a zone, stood still, left.',
	},
	'exports.list': {
		method: 'GET',
		path: '/api/exports',
		query: ['case_id', 'cameras', 'after', 'before', 'limit', 'offset'],
		comma: ['cameras'],
		riskLevel: 'read',
		description:
			'Lists exports, which are videos that were saved from recordings and stay until someone deletes them.',
	},
	'cases.list': {
		method: 'GET',
		path: '/api/cases',
		riskLevel: 'read',
		description:
			'Lists cases, which are folders for exports that belong together.',
	},
	'cases.create': {
		method: 'POST',
		path: '/api/cases',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes a case.',
	},
	'cases.update': {
		method: 'PATCH',
		path: '/api/cases/{case_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name or the description of a case. Fields left out stay.',
	},
	'cases.delete': {
		method: 'DELETE',
		path: '/api/cases/{case_id}',
		query: ['delete_exports'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a case. Its exports stay without one, or are deleted too with delete_exports true.',
	},
	'exports.create': {
		method: 'POST',
		path: '/api/export/{camera}/start/{start_time}/end/{end_time}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves the recording of a camera between two times as a video that stays. It is made in the background, and exports.get tells when it is ready.',
	},
	'exports.get': {
		method: 'GET',
		path: '/api/exports/{export_id}',
		riskLevel: 'read',
		description: 'Reads one export, and how far it is while it is being made.',
	},
	'exports.delete': {
		method: 'POST',
		path: '/api/exports/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes exports with their videos. All ids have to exist, and none may still be being made.',
	},
	'exports.move': {
		method: 'POST',
		path: '/api/exports/reassign',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Puts exports into a case, or takes them out of theirs.',
	},
	'events.list': {
		method: 'GET',
		path: '/api/events',
		query: [
			'cameras',
			'labels',
			'sub_labels',
			'attributes',
			'zones',
			'license_plates',
			'after',
			'before',
			'daily_from',
			'daily_to',
			'time_zone',
			'has_clip',
			'has_snapshot',
			'min_score',
			'max_score',
			'min_speed',
			'max_speed',
			'in_progress',
			'kept',
			'min_length',
			'max_length',
			'sort',
			'limit',
			'offset',
		],
		comma: [
			'cameras',
			'labels',
			'sub_labels',
			'attributes',
			'zones',
			'license_plates',
		],
		riskLevel: 'read',
		description:
			'Lists detections, newest first: what was seen, by which camera, when and for how long. Filter by camera, kind, name, zone, plate, time, score and more. It shows who came and went, so treat it as personal data.',
	},
	'events.delete': {
		method: 'DELETE',
		path: '/api/events',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes detections with their snapshots and history. The recordings stay. All ids have to exist, and none may still be going on.',
	},
	'events.listLatest': {
		method: 'GET',
		path: '/api/events/explore',
		query: ['per_label'],
		riskLevel: 'read',
		description:
			'Gives the newest detections of each kind, with how many there are of each.',
	},
	'events.search': {
		method: 'GET',
		path: '/api/events/search',
		query: [
			'query',
			'similar_to',
			'search_in',
			'cameras',
			'labels',
			'sub_labels',
			'attributes',
			'zones',
			'license_plates',
			'after',
			'before',
			'daily_from',
			'daily_to',
			'time_zone',
			'has_clip',
			'has_snapshot',
			'min_score',
			'max_score',
			'min_speed',
			'max_speed',
			'limit',
		],
		comma: [
			'search_in',
			'cameras',
			'labels',
			'sub_labels',
			'attributes',
			'zones',
			'license_plates',
		],
		riskLevel: 'read',
		description:
			'Searches detections by meaning, with words such as red car at the gate, or for those that look like a given one. Semantic search has to be on in Frigate.',
	},
	'events.summary': {
		method: 'GET',
		path: '/api/events/summary',
		query: ['days', 'cameras', 'labels', 'time_zone'],
		comma: ['cameras', 'labels'],
		riskLevel: 'read',
		description: 'Counts detections for each day, camera, kind and name.',
	},
	'events.get': {
		method: 'GET',
		path: '/api/events/{event_id}',
		riskLevel: 'read',
		description: 'Reads one detection.',
	},
	'events.keep': {
		method: 'POST',
		path: '/api/events/{event_id}/retain',
		riskLevel: 'write',
		description:
			'Keeps a detection and its snapshot for good. The recording itself still goes after its usual time, so save it with exports.create.',
	},
	'events.unkeep': {
		method: 'DELETE',
		path: '/api/events/{event_id}/retain',
		riskLevel: 'destructive',
		description:
			'Lets a kept detection be deleted again after its usual time. If that has passed, it goes with the next cleanup.',
	},
	'events.setSubLabel': {
		method: 'POST',
		path: '/api/events/{event_id}/sub_label',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a detection a name, such as the name of the person, in the place of the present one, or takes it away.',
	},
	'events.setPlate': {
		method: 'POST',
		path: '/api/events/{event_id}/recognized_license_plate',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Corrects the license plate of a detection, or takes it away.',
	},
	'events.setAttributes': {
		method: 'POST',
		path: '/api/events/{event_id}/attributes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Corrects what custom classification models said about a detection. Models left out stay.',
	},
	'events.setDescription': {
		method: 'POST',
		path: '/api/events/{event_id}/description',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes the description of a detection in the place of the present one, or takes it away. events.search finds it by this text.',
	},
	'events.writeDescription': {
		method: 'PUT',
		path: '/api/events/{event_id}/description/regenerate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Has the AI model of the server look at a detection and write its description anew. The pictures go to the AI provider that is set up in Frigate, which can cost money.',
	},
	'events.create': {
		method: 'POST',
		path: '/api/events/{camera}/{label}/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a detection by hand, such as when a doorbell rings, and records it. It counts as an alert, so people can get a notification.',
	},
	'events.end': {
		method: 'PUT',
		path: '/api/events/{event_id}/end',
		riskLevel: 'destructive',
		description:
			'Ends a detection that events.create made without a duration. Its alert can end with it, and people can get a notification about that.',
	},
	'recordings.getClip': {
		method: 'GET',
		path: '/api/{camera}/start/{start_time}/end/{end_time}/clip.mp4',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the recording of a camera between two times as a video, up to 25 MB. That is some seconds to some minutes, depending on the camera.',
	},
	'events.getSnapshot': {
		method: 'GET',
		path: '/api/events/{event_id}/snapshot.jpg',
		query: ['box', 'crop', 'timestamp', 'height', 'quality'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the best picture of a detection, if you want cut to the object or with a box around it.',
	},
	'events.getClip': {
		method: 'GET',
		path: '/api/events/{event_id}/clip.mp4',
		query: ['padding_seconds'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the video of a detection with sound, as long as the recording is still there. Up to 25 MB, so ask for a long one in pieces with recordings.getClip.',
	},
	'reviews.getClip': {
		method: 'GET',
		path: '/api/review/{review_id}/clip.mp4',
		query: ['padding_seconds'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives the video of an item of the Review page, up to 25 MB.',
	},
	'motionSearch.start': {
		method: 'POST',
		path: '/api/{camera}/search/motion',
		body: 'json',
		riskLevel: 'write',
		description:
			'Starts a search for movement in one part of the picture, through the recordings between two times, such as for who moved a bicycle. motionSearch.get gives what it finds.',
	},
	'motionSearch.get': {
		method: 'GET',
		path: '/api/{camera}/search/motion/{job_id}',
		riskLevel: 'read',
		description:
			'Reads how far a search for movement is, and the times it has found.',
	},
	'motionSearch.cancel': {
		method: 'POST',
		path: '/api/{camera}/search/motion/{job_id}/cancel',
		riskLevel: 'destructive',
		description: 'Stops a search for movement.',
	},
	'recordings.getStorage': {
		method: 'GET',
		path: '/api/recordings/storage',
		riskLevel: 'read',
		description:
			'Reads how much disk space the recordings of each camera take.',
	},
	'recordings.listDays': {
		method: 'GET',
		path: '/api/recordings/summary',
		query: ['cameras', 'time_zone'],
		comma: ['cameras'],
		riskLevel: 'read',
		description: 'Lists the days that have recordings.',
	},
	'recordings.listHours': {
		method: 'GET',
		path: '/api/{camera}/recordings/summary',
		query: ['time_zone', 'days'],
		riskLevel: 'read',
		description:
			'Lists the hours of each day that a camera has recordings of, with how much moved and was detected in each.',
	},
	'recordings.list': {
		method: 'GET',
		path: '/api/{camera}/recordings',
		query: ['start_time', 'end_time', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the pieces of a recording between two times, with how much moved in each.',
	},
	'recordings.listGaps': {
		method: 'GET',
		path: '/api/recordings/unavailable',
		query: ['start_time', 'end_time', 'cameras', 'min_seconds'],
		comma: ['cameras'],
		riskLevel: 'read',
		description: 'Lists the times without any recording between two times.',
	},
	'profiles.activate': {
		method: 'PUT',
		path: '/api/camera/*/set/profile',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches all cameras to a profile, or to none. That can switch cameras, recording or alerts off, and it undoes what cameras.updateSettings changed, also when the profile is the active one already. The profile stays after a restart.',
	},
	'cameras.getLatestImage': {
		method: 'GET',
		path: '/api/{camera}/latest.jpg',
		query: [
			'boxes',
			'timestamp',
			'zones',
			'masks',
			'motion',
			'height',
			'quality',
		],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the picture that a camera shows now, if you want with boxes around what is detected.',
	},
	'cameras.updateSettings': {
		method: 'PUT',
		path: '/api/camera/{camera}/set',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches parts of a camera on or off: the camera itself, detection, recording, snapshots, alerts, notifications and more. What you switch off STAYS OFF, also after a restart, until someone switches it on: the camera, detection, recording, snapshots and sound. The other changes go back with a restart. Fields left out stay, and so does the configuration file.',
	},
	'cameras.setAreaEnabled': {
		method: 'PUT',
		path: '/api/camera/{camera}/set/{kind}/{area}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a zone, a motion mask or an object mask of a camera on or off, until the next restart.',
	},
	'events.getThumbnail': {
		method: 'GET',
		path: '/api/events/{event_id}/thumbnail.jpg',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the small picture of a detection. There is one even where no snapshot was kept.',
	},
	'recordings.getImage': {
		method: 'GET',
		path: '/api/{camera}/recordings/{time}/snapshot.jpg',
		query: ['height'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives a picture from the recording of a camera at a given time.',
	},
	'recordings.delete': {
		method: 'DELETE',
		path: '/api/recordings/start/{start_time}/end/{end_time}',
		query: ['cameras', 'keep'],
		comma: ['cameras', 'keep'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the recordings of cameras between two times. Pieces that reach into that time go whole. Exports, detections and snapshots stay.',
	},
	'exports.getVideo': {
		method: 'GET',
		path: '/exports/{export_id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives the video of an export, up to 25 MB.',
	},
	'exports.rename': {
		method: 'PATCH',
		path: '/api/export/{export_id}/rename',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Renames an export.',
	},
	'faces.rename': {
		method: 'PUT',
		path: '/api/faces/{name}/rename',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a known person. Detections of the past keep the old name.',
	},
} as const satisfies Record<string, Route>;
