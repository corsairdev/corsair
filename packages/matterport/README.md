# @corsair-dev/matterport

Find Matterport models, manage tags and folders, and receive model events.

## Install

```bash
pnpm add @corsair-dev/matterport
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `callbacks.create` | `matterport.api.callbacks.create` | `destructive` | Register an Enterprise v2 model-event callback using HTTPS and Basic credentials. |
| `callbacks.delete` | `matterport.api.callbacks.delete` | `destructive` | Remove an Enterprise model-event callback by its ID. |
| `callbacks.list` | `matterport.api.callbacks.list` | `read` | List registered Enterprise model webhook callbacks without returning credentials. |
| `callbacks.test` | `matterport.api.callbacks.test` | `destructive` | Ask Matterport to send a test delivery to a registered Enterprise callback. |
| `callbacks.update` | `matterport.api.callbacks.update` | `destructive` | Replace the event selection or HTTPS Basic credentials for a registered Enterprise callback. |
| `folders.create` | `matterport.api.folders.create` | `destructive` | Create a folder under the specified parent in an Enterprise organization. |
| `folders.delete` | `matterport.api.folders.delete` | `destructive` | Delete the selected Enterprise folder. |
| `folders.get` | `matterport.api.folders.get` | `read` | Retrieve metadata for an Enterprise folder using its ID. |
| `folders.getRoot` | `matterport.api.folders.getRoot` | `read` | Retrieve the root folder for an Enterprise organization. |
| `folders.listChildren` | `matterport.api.folders.listChildren` | `read` | Page through subfolders of the selected folder. This requires Enterprise folder access. |
| `folders.listModels` | `matterport.api.folders.listModels` | `read` | Page through models in the selected folder, optionally including subfolders. This requires Enterprise folder access. The maximum page size is 100. |
| `folders.moveItems` | `matterport.api.folders.moveItems` | `destructive` | Move up to 25 models and folders combined into an Enterprise destination folder. |
| `folders.update` | `matterport.api.folders.update` | `destructive` | Rename an Enterprise folder. |
| `models.get` | `matterport.api.models.get` | `read` | Retrieve model metadata by its ID, internal ID or MLS ID. |
| `models.getProcessing` | `matterport.api.models.getProcessing` | `read` | Read the current processing state and completion time for a model. |
| `models.getPublication` | `matterport.api.models.getPublication` | `read` | Read the viewer URL and public summary from the model publication. |
| `models.list` | `matterport.api.models.list` | `read` | Search the account for models. Use nextOffset as offset to continue scanning the search results. |
| `models.listFloors` | `matterport.api.models.listFloors` | `read` | Read model floors, optionally restricted to the supplied floor IDs. |
| `models.listRooms` | `matterport.api.models.listRooms` | `read` | Read rooms for a model, optionally filtering by IDs or tags. |
| `models.update` | `matterport.api.models.update` | `destructive` | Change the name, internal notes, or internal ID of the specified model. |
| `tags.create` | `matterport.api.tags.create` | `destructive` | Add a Mattertag on a given floor. Use setMedia for embedded media. |
| `tags.delete` | `matterport.api.tags.delete` | `destructive` | Remove the Mattertag from its model. |
| `tags.list` | `matterport.api.tags.list` | `read` | List the model tags, with an option to include disabled tags. |
| `tags.removeMedia` | `matterport.api.tags.removeMedia` | `destructive` | Remove embedded media from the Mattertag while preserving its other fields. |
| `tags.setMedia` | `matterport.api.tags.setMedia` | `destructive` | Set the external media URL and optional photo, video, or rich media type for a Mattertag. |
| `tags.update` | `matterport.api.tags.update` | `destructive` | Change selected text, position, and visibility fields for a Mattertag. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/matterport

## License

Apache-2.0
