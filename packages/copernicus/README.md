# @corsair-dev/copernicus

Search Copernicus satellite products, render imagery and statistics with Sentinel Hub, and run openEO jobs on the Copernicus Data Space Ecosystem.

## Install

```bash
pnpm add @corsair-dev/copernicus
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batch.analyse` | `copernicus.api.batch.analyse` | `write` | Estimate a batch render's cost before starting it. Uses a small share of processing units. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.create` | `copernicus.api.batch.create` | `write` | Set up a batch render of a large area to your S3 bucket. Nothing runs until batch.start. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.get` | `copernicus.api.batch.get` | `read` | Get a batch render's status, progress and cost. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.getTilingGrid` | `copernicus.api.batch.getTilingGrid` | `read` | Get one tiling grid. |
| `batch.list` | `copernicus.api.batch.list` | `read` | List batch renders of large areas. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.listTilingGrids` | `copernicus.api.batch.listTilingGrids` | `read` | List the grids a batch render can split an area into. |
| `batch.start` | `copernicus.api.batch.start` | `destructive` | Start a batch render. It can use a large share of your processing units. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.stop` | `copernicus.api.batch.stop` | `destructive` | Stop a batch render. Finished tiles stay in your bucket. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batch.update` | `copernicus.api.batch.update` | `write` | Change a batch render's description. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.analyse` | `copernicus.api.batchStatistics.analyse` | `write` | Estimate the cost of a batch statistics request. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.create` | `copernicus.api.batchStatistics.create` | `write` | Set up statistics for many areas at once, read from a GeoPackage in your S3 bucket. Nothing runs until batchStatistics.start. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.get` | `copernicus.api.batchStatistics.get` | `read` | Get a batch statistics request. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.getStatus` | `copernicus.api.batchStatistics.getStatus` | `read` | Get only the status of a batch statistics request. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.list` | `copernicus.api.batchStatistics.list` | `read` | List batch statistics requests. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.start` | `copernicus.api.batchStatistics.start` | `destructive` | Start a batch statistics request. It can use a large share of your processing units. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `batchStatistics.stop` | `copernicus.api.batchStatistics.stop` | `destructive` | Stop a batch statistics request. Needs a Copernicus account type with Batch Processing; general accounts get a 403. |
| `catalog.getCollection` | `copernicus.api.catalog.getCollection` | `read` | Get one collection with its extent, bands and assets. No account needed. |
| `catalog.getItem` | `copernicus.api.catalog.getItem` | `read` | Get one image from a collection with links to every file it contains. No account needed. |
| `catalog.listCollections` | `copernicus.api.catalog.listCollections` | `read` | List satellite data collections, such as Sentinel-1, Sentinel-2 and Copernicus land products. No account needed. |
| `catalog.listQueryables` | `copernicus.api.catalog.listQueryables` | `read` | List the properties a search can filter on, for one collection or for all. No account needed. |
| `catalog.search` | `copernicus.api.catalog.search` | `read` | Find satellite images by place, time, cloud cover and other properties. No account needed. File links are left out unless includeAssets is true, because one image can list over 100. |
| `imagery.getAsync` | `copernicus.api.imagery.getAsync` | `read` | Check a background render. Copernicus answers 404 once it has finished, so look in your bucket for the result. |
| `imagery.getCollection` | `copernicus.api.imagery.getCollection` | `read` | Get one Sentinel Hub collection. |
| `imagery.getItem` | `copernicus.api.imagery.getItem` | `read` | Get one Sentinel Hub image record. |
| `imagery.listCollections` | `copernicus.api.imagery.listCollections` | `read` | List the collections that imagery.render and imagery.statistics can use. |
| `imagery.listQueryables` | `copernicus.api.imagery.listQueryables` | `read` | List the properties imagery.search can filter a collection on. |
| `imagery.render` | `copernicus.api.imagery.render` | `read` | Render satellite data for an area and time as a PNG, JPEG, TIFF or JSON file. Uses processing units from your monthly allowance, about 1 for a 512 by 512 image. |
| `imagery.search` | `copernicus.api.imagery.search` | `read` | Find which images Sentinel Hub can render for a place and time. Use catalog.search for more collections and without an account. |
| `imagery.startAsync` | `copernicus.api.imagery.startAsync` | `destructive` | Render an image of up to 10,000 by 10,000 pixels in the background and save it to your S3 bucket. Uses processing units. |
| `imagery.statistics` | `copernicus.api.imagery.statistics` | `read` | Calculate statistics for an area over time without downloading images, for example average vegetation every 10 days. Uses processing units from your monthly allowance. |
| `jobs.cancel` | `copernicus.api.jobs.cancel` | `destructive` | Stop a running job. Partial results can be lost. |
| `jobs.create` | `copernicus.api.jobs.create` | `write` | Set up an openEO batch job. Nothing runs until jobs.start. |
| `jobs.delete` | `copernicus.api.jobs.delete` | `destructive` | Delete a job and its results. |
| `jobs.get` | `copernicus.api.jobs.get` | `read` | Get a job's status, progress, cost and process graph. |
| `jobs.list` | `copernicus.api.jobs.list` | `read` | List your openEO batch jobs. |
| `jobs.listLogs` | `copernicus.api.jobs.listLogs` | `read` | Read a job's log, for example to see why it failed. |
| `jobs.listResults` | `copernicus.api.jobs.listResults` | `read` | List the files a finished job made, with temporary download links. |
| `jobs.start` | `copernicus.api.jobs.start` | `destructive` | Start a job. Uses openEO credits from your monthly allowance. |
| `openeo.getAccount` | `copernicus.api.openeo.getAccount` | `read` | Get the openEO account this connection signs in as. |
| `openeo.getCollection` | `copernicus.api.openeo.getCollection` | `read` | Get an openEO collection with its bands and dimensions. No account needed. |
| `openeo.getProcess` | `copernicus.api.openeo.getProcess` | `read` | Get one process with its parameters and return value. No account needed. |
| `openeo.listCollections` | `copernicus.api.openeo.listCollections` | `read` | List the collections openEO can load, by ID and title. No account needed. |
| `openeo.listFileFormats` | `copernicus.api.openeo.listFileFormats` | `read` | List the file formats openEO reads and writes. No account needed. |
| `openeo.listJobOptions` | `copernicus.api.openeo.listJobOptions` | `read` | List the memory and compute options a job accepts. No account needed. |
| `openeo.listProcesses` | `copernicus.api.openeo.listProcesses` | `read` | List the processes a graph can use, by ID and summary. Use openeo.getProcess for the parameters. No account needed. |
| `openeo.listQueryables` | `copernicus.api.openeo.listQueryables` | `read` | List the properties load_collection can filter an openEO collection on. No account needed. |
| `openeo.listUdfRuntimes` | `copernicus.api.openeo.listUdfRuntimes` | `read` | List the languages and libraries for your own openEO functions. No account needed. |
| `openeo.run` | `copernicus.api.openeo.run` | `destructive` | Run a small process graph and wait for its result file. Uses openEO credits. Use jobs.create for anything that takes over a few minutes. |
| `openeo.validate` | `copernicus.api.openeo.validate` | `read` | Check a process graph for mistakes without running it. |
| `ownData.copyTiles` | `copernicus.api.ownData.copyTiles` | `write` | Copy every tile record from one of your collections to another. |
| `ownData.createCollection` | `copernicus.api.ownData.createCollection` | `write` | Register your own GeoTIFFs in an S3 bucket as a collection that imagery.render can use. |
| `ownData.createTile` | `copernicus.api.ownData.createTile` | `write` | Add a tile to one of your collections and start importing it. |
| `ownData.deleteCollection` | `copernicus.api.ownData.deleteCollection` | `destructive` | Delete one of your collections. The files in your bucket stay. |
| `ownData.deleteTile` | `copernicus.api.ownData.deleteTile` | `destructive` | Remove a tile from your collection. The file in your bucket stays. |
| `ownData.getCollection` | `copernicus.api.ownData.getCollection` | `read` | Get one of your collections. |
| `ownData.getTile` | `copernicus.api.ownData.getTile` | `read` | Get one tile. |
| `ownData.listCollections` | `copernicus.api.ownData.listCollections` | `read` | List the collections you made from your own GeoTIFFs. |
| `ownData.listTiles` | `copernicus.api.ownData.listTiles` | `read` | List the tiles in one of your collections with their import status. |
| `ownData.reingestTile` | `copernicus.api.ownData.reingestTile` | `write` | Import a tile again after its file changed. |
| `ownData.updateCollection` | `copernicus.api.ownData.updateCollection` | `write` | Update one of your collections. Send the full set of fields, since missing ones are cleared. |
| `ownData.updateTile` | `copernicus.api.ownData.updateTile` | `write` | Change a tile's cover geometry or sensing time. |
| `processGraphs.delete` | `copernicus.api.processGraphs.delete` | `destructive` | Delete a saved process graph. |
| `processGraphs.get` | `copernicus.api.processGraphs.get` | `read` | Get a saved process graph. |
| `processGraphs.list` | `copernicus.api.processGraphs.list` | `read` | List the process graphs you saved. |
| `processGraphs.save` | `copernicus.api.processGraphs.save` | `write` | Save a process graph to reuse as a process. Replaces one with the same ID. |
| `products.findByNames` | `copernicus.api.products.findByNames` | `read` | Look up several products by exact name in one call. Names without a match are left out. No account needed. |
| `products.get` | `copernicus.api.products.get` | `read` | Get one product with its attributes and preview images. No account needed. |
| `products.getQuicklook` | `copernicus.api.products.getQuicklook` | `read` | Get a product's preview image. The asset ID comes from Assets in products.get. No account needed. |
| `products.listAttributes` | `copernicus.api.products.listAttributes` | `read` | List the attributes a collection can be filtered on, with their types. No account needed. |
| `products.listDeleted` | `copernicus.api.products.listDeleted` | `read` | List products removed from the archive, with the date and cause. No account needed. |
| `products.listFiles` | `copernicus.api.products.listFiles` | `read` | List the files and folders inside a product. Pass path to open a folder. No account needed. |
| `products.search` | `copernicus.api.products.search` | `read` | Search the full product archive by collection, type, name, date, place and cloud cover. No account needed. sensedFrom and sensedTo match the start of sensing. |
| `subscriptions.acknowledge` | `copernicus.api.subscriptions.acknowledge` | `destructive` | Remove notifications from a queue alert after handling them. This also removes every older notification in the queue. |
| `subscriptions.cancel` | `copernicus.api.subscriptions.cancel` | `destructive` | Delete an alert and its waiting notifications. |
| `subscriptions.create` | `copernicus.api.subscriptions.create` | `write` | Create an alert for products that match a filter. Without an endpoint, notifications wait in a queue for subscriptions.readNotifications. An account can run 2 at once and hold 10. |
| `subscriptions.get` | `copernicus.api.subscriptions.get` | `read` | Get one alert with its filter and status. |
| `subscriptions.list` | `copernicus.api.subscriptions.list` | `read` | List your alerts for new, changed or deleted products. |
| `subscriptions.readNotifications` | `copernicus.api.subscriptions.readNotifications` | `read` | Read waiting notifications from a queue alert. They stay in the queue until you acknowledge them. |
| `subscriptions.update` | `copernicus.api.subscriptions.update` | `write` | Pause or resume an alert, or change where a push alert is sent. |
| `traces.getByHash` | `copernicus.api.traces.getByHash` | `read` | Find the history of a file by its BLAKE3 hash. No account needed. |
| `traces.getById` | `copernicus.api.traces.getById` | `read` | Get one trace by ID. No account needed. |
| `traces.getByProduct` | `copernicus.api.traces.getByProduct` | `read` | Get a product's recorded history, from creation to archive. No account needed. |
| `traces.listObsolete` | `copernicus.api.traces.listObsolete` | `read` | List traces of products that were replaced or withdrawn. No account needed. |
| `traces.validate` | `copernicus.api.traces.validate` | `read` | Check that a file you have matches the published product, by its BLAKE3 hash. No account needed. |
| `zarr.createCollection` | `copernicus.api.zarr.createCollection` | `write` | Register Zarr data in your S3 bucket as a collection. |
| `zarr.deleteCollection` | `copernicus.api.zarr.deleteCollection` | `destructive` | Delete a Zarr collection. The files in your bucket stay. |
| `zarr.getArray` | `copernicus.api.zarr.getArray` | `read` | Get one array from a Zarr collection. |
| `zarr.getCollection` | `copernicus.api.zarr.getCollection` | `read` | Get one Zarr collection with its import status. |
| `zarr.listArrays` | `copernicus.api.zarr.listArrays` | `read` | List the arrays in a Zarr collection. |
| `zarr.listCollections` | `copernicus.api.zarr.listCollections` | `read` | List the collections you made from your own Zarr data. |
| `zarr.reingestCollection` | `copernicus.api.zarr.reingestCollection` | `write` | Import a Zarr collection again after its files changed. |
| `zarr.renameCollection` | `copernicus.api.zarr.renameCollection` | `write` | Rename a Zarr collection. |

## Auth

Auth: API key, Managed (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/copernicus

## License

Apache-2.0
