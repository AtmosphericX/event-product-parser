<div align="center" style="margin-top: 20px;">
    <a href="https://atmosphericx.scriptkitty.cafe">
        <img src="https://scriptkitty.cafe/files/atmosphericx/assets/logo-event-product-parser.png"
             alt="@atmosx/event-product-parser"
             width="800"/>
    </a>
    <p style="font-size: 1.1em; max-width: 700px;">
        A multi-threaded TypeScript library for parsing and ingesting NOAA and NWS Weather Products and other related data formats including an expanded suite of quality‑of‑life tools for faster, cleaner, and more reliable development.
    </p>
    <small style="display: block; margin-top: 10px;">
        Built and maintained with ❤️ by the AtmosphericX team<br>
        <i>Not affiliated with NOAA or NWS</i>
    </small>
    <hr style="width: 60%; margin: 25px auto; opacity: 0.3;">
    <p style="text-align: center; font-size: 1.05em;">
        <a href="https://atmosphericx.scriptkitty.cafe"><b>Official Documentation</b></a> &nbsp;•&nbsp;
        <a href="https://github.com/AtmosphericX"><b>Github Organization</b></a> &nbsp;•&nbsp;
        <a href="https://www.npmjs.com/search?q=%40atmosx"><b>Packages</b></a> &nbsp;•&nbsp;
        <a href="/.github/CHANGELOGS.md"><b>Changelogs</b></a> &nbsp;•&nbsp;
        <a href="https://atmosphericx-discord.scriptkitty.cafe"><b>Community Discord</b></a>
    </p>
</div>

# Changelogs

## December 18th, 2026 - b3.1-0408-b

### Changes
- feat(get-filtered-stanza): Now includes `RawID` parameter for filtering stanzas by also their full legacy AWIPS ID (e.g., `TIBSPN`, `TSUSPN`, etc.) in addition to the product type and PIL. 
- feat(settings): Auto ignored Spanish, French, and Portuguese Tsunami products (`TSUSPN`, `TSUSPA`, `TSUSP1`, `TIBSPN`, `TIBSPA`, `TIBSP1`) to prevent ingestion of non-english products.
- refactor(regex-products.enum): Tsunami Warning -> Confirmed Tsunami Warning.
- feat(regex-products.enum): Tsunami Cancellation Statement.
- refactor(regex-products.enum): Tsunami warning, watches, and advisories -> Tsunami Threat Message.
- refactor(strings.enum): Removed strings dictionary
- feat(create-error-handler): Now handles ignored and custom error messages with `errors.enum`.
- refactor(esbuild): Changed `deployment.js` -> `deployment-esbuild.js`.
- refactor(get-unioned-polygon): No longer uses `{ union }` from `polygon-clipping` but instead uses `polygonClipping` directly to avoid issues with building.

### Packages & Documentation
- chore(package): Changed `prepare` and `watch` -> `x:esbuild`

### Todo
- [ ] perf(ingest-product): Fix minor conditional issues with product ingestion and caching. Very minor and does not affect functionality.
- [ ] feat(graphic-generation): Implement full graphic generation for all product types that have a valid polygon.
- [ ] feat(tasks): Implement task management for all product types.
- [ ] feat(core): Implement adding of events to the database cache.
- [ ] feat(core): Implement removal of events from the database cache.
- [ ] feat(host): Integrate shared ingestion hosting while using NWWS-OI.
- [ ] feat(polygon): Implement TIM (Threats in Motion).
- [ ] docs: Add documentation via GitHub's wiki for all related functions, classes, and exports.

------------------------------------------------------------------------------------------------------------------------

## December 9th, 2026 - b3.1-0408-a

### Changes
- refactor(text-to-speech): Updated location to `/scripts` instead of `/dist/scripts` for organization.
- refactor(build): Renamed to `deployment.js` and moved to `/scripts` for better organization.
- refactor(gitignore): `/dist` is now excluded from the repository and is now generated via `[p]npm run prepare` or `[p]npm run test`.

### Refactoring
- refactor(build-conus-table): Changed `geometry` type to `Buffer` and used `v8.serialize()` for storing geometry in the database instead of `JSON.stringify()`.


### Packages & Documentation
- chore(assets): Removed directory.

------------------------------------------------------------------------------------------------------------------------


## December 8th, 2026 - b3.1-0408

### Changes
- refactor(settings): Removed `EnableWorkers` (threads are now required to prevent thread blocking) and moved `NodeMaxDistance` to a per-node setting.
- refactor(product.type): Changed `geometry` to `GeoJSON.Polygon | GeoJSON.MultiPolygon` and `updated` to `Date`.
- refactor(tracking-node.type): Changed `geometry` to `GeoJSON.Point`.
- refactor(ingest-stanza.worker): Now requires `Nodes` from the cache control manager.
- refactor(workers): Workers now accept arguments via the worker function instead of `workerData`.
- refactor(bootstrap): Get rid of abnoxious `Phase II` string in the versioning.

### Features
- feat(bootstrap): Added `NodeTrackingWorker` for multi-threaded node tracking.
- feat(bootstrap): Added `ProductCache` and renamed `Cache` to `StanzaProductCache` for product/stanza memory management.
- feat(settings): Added `DebugFilter` with wildcard support for filtering debug logs.
- feat(debug-timer): Added `DebugTimer` and integrated it across major functions and `construct-audio-message.task` (`@ConstructClassTimer`).
- feat(get-event-nodes): Added `GetEventNodes` to calculate node distance and polygon containment.
- feat(get-cached-stanzas): Enabled retrieving cached stanzas without requiring `NWWS-OI`.
- feat(ingest-product): Added product ingestion handler.
- feat(get-nearest-point): Added `GetNearestPoint` to calculate nearest polygon coordinates and distances.
- feat(get-normalized-geometry): Added `GetNormalizedGeometry` to normalize polygon/multipolygon orientation and structure.
- feat(strings.enum): Added `CACHE_STARTING`, `CACHE_COMPLETE`, `PRODUCT`, `GET_ALL_ACTIVE_EVENTS`, and `LOOKUP_TRACKING_BY_HASH`.
- feat(get-event-tracking): Added `GetEventTracking` to generate unique tracking identifiers for events.
- feat(create-error-handler): Added `"\n".repeat(10)` to error handler for better visibility in logs.

### Bug Fixes & Performance
- fix(workers): Properly terminate and close all workers on `SIGINT` to prevent memory leaks.
- perf(ingest-stanza): Batch parsed products into a single array for ingestion to improve performance and prevent race conditions.
- perf(nws-api-service): Use an individual worker per feature instead of merging features into one stanza.

### Refactoring
- refactor(workers): Moved worker parents to dedicated `@listeners` directory and added self-assigned worker names for debugging.
- refactor(classes): Replaced the `p` prefix on class variables with `snake_case`.
- refactor(get-product-filtered): Merged `GetProductFiltered` into `ExecuteProductIngestion`.
- refactor(hydraulic-valid-time.parsing): Made `return_one` a private variable.

### Packages & Documentation
- docs(CHANGELOGS): Completely restructured changelogs for better readability and organization using proper prefixes, categories, and formatting.
- chore(package): Added `@turf/turf` v7.4.0 for geospatial calculations instead of using inhouse calculations.

------------------------------------------------------------------------------------------------------------------------

## December 3rd, 2026 - b3.1-0407 (The Multi-Threaded Ingestion Update)

### Changes
- refactor(FilteringConcurrency): Removed `FilteringConcurrency` as it is no longer needed with the new filtering system.
- refactor(global): Renamed all `.ts` files to dash-case for better consistency, readability, and maintainability.
- refactor(types): Moved all types to a single directory rather than being scattered across subdirectories in `/types`.
- refactor(enums): Re-organized all enums and added a `.enum` suffix.

### Features
- feat(bootstrap): Included `Workers` such as `IngestStanzaWorker` and `IngestCachedStanzaWorker` for multi-threaded ingestion of stanzas and cached stanza retrieval.
- feat(core): Added `ServiceMigration` check to wait for full database initialization before starting any services.
- feat(settings): Added `EnableWorkers`, `DebugWorkerThreads`, and `EnableCAP` to settings for better control over worker threads and CAP 1.2 ingestion through NOAA Weather Wire Service.
- feat(initialize-database): Added `busy_timeout` to the SQLite3 database initialization to prevent database locking issues during high concurrency.
- feat(building): Added `workers` building to `/dist/workers`.
- feat(building): Added `piscina` and `@atmosx/event-product-parser/*` to `--external` for esbuild to prevent bundling of dependencies and allow for proper multi-threaded worker support.
- feat(TextToSpeech): Modified `.ps1` and `.sh` text-to-speech scripts to support long text inputs.

### Bug Fixes
- fix(core): `GetCachedStanzas` now requires `WeatherWireService` to be enabled.

### Refactoring
- refactor(tsconfig): Refactored `paths` to use a more consistent and organized structure.
- refactor(types): Added explicit `type` modifiers to all imported types to ensure proper type safety.
- refactor(products): Merged `GeoJSON` with `CommonAlertingProtocol` product parsing for simplified ingestion.

### Packages & Documentation
- chore(package): Added `exports` and additional `files` in `package.json`, including `scripts` and `workers`.
- chore(package): Changed `publish-b3.1` npm tag to `b3.1-p2`.
- chore(package): Added `piscina` v5.3.2 for multi-threading and worker support.
- docs(LICENSE): Moved `LICENSE` to project root.

### Todo
- [x] feat(node): Implement node tracking for products.


------------------------------------------------------------------------------------------------------------------------

## December 1st, 2026 - b3.1-0406-c

### Changes
- refactor(tsconfig): Removed `@Components.Stanza` and merged it with `@Components.Events.Managers`.
- refactor(settings): Renamed `ListeningEvents` to `ListeningProducts` and `ListeningFIPS` to `ListeningUGC`.
- refactor(NWSService): Removed `Product` details from the `IngestStanza` function call.
- refactor(GetEventHeader): Replaced `Date` issuance with a hashed `Tracking` string to generate a unique header for each product (primarily used for audio generation).
- refactor(GetWildcardSet): Renamed parameters `Input` to `Wildcards` and `Wildcard` to `Reference`.
- refactor(TYPE_EVENT): Changed `geometry` type from `number[][][][]` to `GeoJSON.Geometry | null`, and updated `properties.components.vtec` from `string` to `TYPE_VTEC`.
- refactor(GetEventBuilding): Removed unused `GetEventBuilding` (to be reimplemented in a future update).

### Features
- feat(colors): Added `Bold`, `Dim`, and `Underline` to the Bootstrap dictionary.
- feat(debug): Added `DebugConsole` and `DebugArguments`, along with a dedicated `DebugSettings` configuration for developer debugging and testing.
- feat(ConstructClassTimer): Added support for displaying arguments when `DebugArguments` is enabled in `Bootstrap.Settings.DeveloperSettings.DebugSettings`.
- feat(concurrency): Added the `FilteringConcurrency` setting to allow manual control of concurrency for `FilterProducts.ts`.
- feat(filtering): Added `StanzaFiltering` and additional filters (`IgnoredUGC`, `IgnoredStates`, and `ExpiredProducts`) for consistent filtering while using NWWS-OI.
- feat(init): Added `GetCachedStanzas.ts` to retrieve and ingest cached stanzas from the local database based on filters (requires NOAA Weather Wire Service to be enabled).
- feat(init): Added `ConstructDebugConsole` initialization to allow single-thread debugging.
- feat(init): Added the `setup()` function to invoke specific exports (such as `ManageTrackingNode`) based on startup configurations.
- feat(GetEventProperties): Added `flood_rate` to `properties.parameters` and `TYPE_PROPERTIES` to determine flooding rates in inches per hour.
- feat(FilterProducts): Added `FilterProducts` to filter products by UGC, State, and Expiration before ingestion with NWWS-OI.
- feat(FilterStanza): Added `FilterStanza` to filter stanzas by UGC, State, and Expiration before parsing and ingestion with NWWS-OI.
- feat(QueueManager): Made `prConcurrency` mutable and added `SetConcurrency` to allow dynamic runtime concurrency updates.
- feat(TYPE_STRINGS): Added `PRODUCT_TYPES` (`API`, `CAP`, `TEXT`, `UGC`, `VTEC`) and `GET_STANZAS` to retrieve past stanzas by `LIMIT`.

### Bug Fixes
- fix(GetEventGeometry): Fixed type-safety issues with geometry passing and returning.
- fix(GetEventPopulation): Fixed type-safety issues.
- fix(GetPolygon): Fixed type-safety issues with polygon passing and returning.
- fix(IngestStanza): Switched from global `CacheManager` to local `lProduct` for memory management and ingestion, resolving race condition issues.

### Refactoring
- refactor(IngestStanza): Used `FilterStanza.ts` to filter stanzas prior to parsing (Manual + NWWS-OI only).
- refactor(IngestProduct): Switched from global `CacheManager` to local `lProduct` for memory management and ingestion.
- refactor(GetEventSignature): Updated *cTestProduct* to use the `Product` value in VTEC.
- refactor(GetEventTracking): Replaced the `node:crypto` dependency with the `GetHash` utility function.
- refactor(GetStanzaType): Updated to use `LegacyAWIPS` instead of `RAW` for clarity and ingestion consistency.
- refactor(TYPE_STANZA_COMPILED): Made `StanzaInformation` optional.
- refactor(core): General code quality improvements across `CreateStanza`, `GetEventAttachments`, `GetEventPopulation`, `GetEventSignature`, `GetEventTheme`, `GetEventTracking`, `GetUpgradedEventName`, `ValidateStanza`, `GetTextProductEvent`, `ConstructProduct`, `ConstructNotification`, `ConstructWebhook`, and `SetLog`.


------------------------------------------------------------------------------------------------------------------------


## December 1st, 2026 - b3.1-0406-b

### Features
- feat(ingest): Implemented CacheControl ingestion for all product types.

### Bug Fixes
- fix(RegexExpressions): Fixed `UGC_PT3` RegExp to properly match UGC expiry times.
- fix(ingest): Added `await` to `IngestProduct` calls to ensure proper ingestion of products and prevent potential race conditions.

### Todo
- [x] feat(filtering): Implement `FilterEventCaller` for filtering and caching events.


------------------------------------------------------------------------------------------------------------------------


## November 30th, 2026 - b3.1-0406-a

### Changes
- refactor(TYPE_STANZA): Set `children` type to `string[]`.
- refactor(CREATE_HTTP_OPTIONS): Updated `Body` and `Form` to use `FormData` type instead of `any`.
- refactor(TYPE_EVENT): Removed `temp` property.

### Refactoring
- refactor(global): Removed `any` types and refactored codebase to enforce proper type safety and interfaces.
- refactor(ConstructClassTimer): Refactored function to meet type safety requirements.

### Todo
- [x] feat(products): Complete all product ingestions (VTEC, Text).


------------------------------------------------------------------------------------------------------------------------

## November 30th, 2026 - b3.1-0406

### Changes
- refactor(cap-keys): Separated `CAP_KEYS` into `CapKeys.ts` under enums.

### Features
- feat(events): Added `TIB` (Preliminary Earthquake) tsunami bulletin regex event to the `RegexEvents` enum for filtering and processing coastal earthquake events.
- feat(properties): Added `earthquake_parameters` to the `TYPE_EVENT_PROPERTIES` interface to include magnitude, depth, coordinates, location, and time for earthquake events.
- feat(encoding): Added `GetBase64` utility function to `@Components.Utilities` for encoding and decoding base64 strings.
- feat(awips): Added `FFP` (Forecast Product) to `ENUM_LEGACY_AWIPS`.
- feat(nws-service): Added `Attributes` and `Metadata` to the `Stanza` object.

### Refactoring
- refactor(parsing): Removed unnecessary `ConstructClassTimer` debugging calls from parsing classes.
- refactor(attributes): Made all `TYPE_ATTRIBUTES` keys optional.


------------------------------------------------------------------------------------------------------------------------

## November 29th, 2026 - b3.1-0405-e

### Changes
- refactor(DeployService): Renamed `DeployService` to `InterfaceService` for NWWS-OI.
- refactor(GetEventTracking): Removed `CAP v1.2` from tracking ID generation.
- refactor(TYPE_CAP_PRODUCT_PROPERTIES): Refactored completely to support both `CAP v1.2` and GeoJSON ingestion.
- refactor(polygon_hash): Moved `polygon_hash` property to `geography`.
- refactor(themes): Updated `themes` to use `Tornadic` for tornadic events (replacing `TPROB`/`WPROB`).
- refactor(cap-parsing): Renamed `GetJSON` to `GetXML2JSON`.

### Features
- feat(exports): Added `GetDistanceFrom` to calculate the distance between two sets of coordinates and included it in `GetNearestCity` responses.
- feat(NWSService): Added National Weather Service API fetching for product retrieval and ingestion, and moved `CRONJOB` from `start()` into `NWSService()`.
- feat(CommonAlertingProtocol): Added `FlattenGeoJSON` to flatten GeoJSON structures for easier processing and ingestion.
- feat(GetEventProperties): Added support for both `CAP v1.2` and raw text products for property retrieval and parsing.
- feat(GetEventTracking): Updated VTEC parameter to accept either `TYPE_VTEC` or a VTEC string with validation checks.
- feat(Event): Updated `UGC` to support array values.
- feat(regex-events): Added `FFG` and `SWOMCD` regex events to exclude from statements and separate winter, mesoscale, and precipitation discussions.
- feat(vtec): Added `ReturnOne` option to `GetReferences` when a single reference is needed instead of an array.
- feat(strings): Added `HTTP_NWS_API_FAILED` error string and updated `DATABASE.CONNECTED` to `Initialized database (SQLite3)`.

### Refactoring
- refactor(GetEventOffice): Removed `Attributes` requirement.
- refactor(stanza): Made metadata values optional when creating a stanza.

### Packages & Documentation
- chore(ws): Added `ws` and `@types/ws` to project dependencies for WebSocket support.
- docs(README): Added `testing:get-distance` script to test the `GetDistanceFrom` export.

### Todo
- [ ] feat(products): Complete all product ingestions (~~CAP v1.2~~, VTEC, ~~GeoJSON~~, Text).
- [x] feat(api): Complete National Weather Service API integration for product retrieval and ingestion.
- [x] feat(tasks): NTFY integration.
- [x] feat(tasks): Webhook integration.
- [x] feat(tasks): File generation.


------------------------------------------------------------------------------------------------------------------------

## November 23rd, 2026 - b3.1-0405-d

### Features
- feat(package): Added `compile` script to `package.json` for building the project without starting the test script.

### Bug Fixes
- fix(tasks): Removed `GLOBAL` fallback in `ConstructNotification` when `Product` is not provided.
- fix(tasks): Set `ConstructNotification` and `ConstructWebhook` request timeouts to `5000ms` (5 seconds).
- fix(exports): Set `GetArchivedProducts` request timeout to `5000ms` (5 seconds).


------------------------------------------------------------------------------------------------------------------------

## November 18th, 2026 - b3.1-0405-c

### Documentation
- docs(README): Added additional testing scripts for `construct-audio-message`.


------------------------------------------------------------------------------------------------------------------------

## November 15th, 2026 - b3.1-0405-b

### Changes
- refactor(tasks): Removed `ffmpeg` dependency for WAV file fixes.

### Features
- feat(scripts): Included `TextToSpeech` scripts in both PowerShell and Bash under `dist/scripts/` for cross-platform audio generation.
- feat(enums): Added `ENUM_HOURS` and `ENUM_AUDIO_MESSAGES` for audio generation and TTS message formatting.
- feat(ntfy): Added support for pushing `TOPIC-LOCAL-{NODE_NAME}` notifications to NTFY for filtered events with tracking nodes.

### Bug Fixes
- fix(tasks): Added cross-platform handling of TTS generation for Windows and Linux.

### Refactoring
- refactor(tasks): Refactored `ConstructAudioMessage` to improve readability.

### Documentation
- docs(README): Added warning regarding PowerShell and Bash scripts for cross-platform audio generation.
- docs(README): Added additional testing scripts for `get-nearest-city` and `manage-tracking-nodes`.


------------------------------------------------------------------------------------------------------------------------

## November 14th, 2026 - b3.1-0405-a

### Features
- feat(tsconfig): Implemented `@Components.Tasks` and `@Components.Tasks.Deployments` paths in `tsconfig.json`.
- feat(tasks): Implemented `ConstructFile` for file tasks.
- feat(tasks): Implemented `ConstructNotification` for NTFY push notifications.
- feat(tasks): Implemented `ConstructWebhook` for Discord webhook ingestions.
- feat(config): Added `SampleRate` to `AudioGeneration` configurations.


------------------------------------------------------------------------------------------------------------------------

## November "Friday" 13th, 2026 - b3.1-0405

### Changes
- refactor(types): Updated `TYPE_CITIES` to use `towns` instead of `cities` for better clarity and data structure consistency.

### Features
- feat(exports): Added `GetNearestCity` to retrieve the nearest city based on population and distance from a given latitude and longitude.
- feat(exports): Added `ManageTrackingNode` to allow creating, updating, and deleting tracking nodes within the CacheControl system.
- feat(bootstrap): Added `Nodes` within CacheControl to store tracking nodes (defined as GeoJSON with `TYPE_NODE`).
- feat(building): Added `GetEventGeometry` to dynamically determine and retrieve the best event geometry based on product properties.
- feat(building): Added `GetEventPopulation` to retrieve population data for an event based on polygon geometry.
- feat(geometry): Added `GetNormalizedPolygon` and `GetNormalizedD3Polygon` to normalize polygons for proper orientation and structure.
- feat(signature): Added `GetEventSignature` to retrieve status types, expiration states, and general property improvements.
- feat(restrictions): Enabled `GetNearestCity` and `ManageTrackingNode` to run without requiring the `Manager` class to be initialized with `start()`.

### Bug Fixes
- fix(upgraded): Updated `Radar Indicated` to `Radar Confirmed` for PDS and Emergency Tornado warnings when conditions are met.

### Todo
- [x] feat(building): Complete all building export functions.
- [x] feat(parsing): Complete all parsing classes.


------------------------------------------------------------------------------------------------------------------------

## November 8th, 2026 - b3.1-0404

### Changes
- refactor(query): Renamed `CreateQuery` to `ExecuteQuery` for better clarity and consistency with its functionality.
- refactor(bootstrap): Updated default `Database` configuration path to `/database/event-product-parser.db`.
- refactor(bootstrap): Updated routes for external source downloads (`/files/atmosx/...`).

### Bug Fixes
- fix(initialize-database): Fixed pathing checks and database initialization issues to ensure proper setup and functionality.

### Documentation
- docs(README): Added `Build from Source` and `Testing` sections to `README.md` for better guidance on building and testing the project.


------------------------------------------------------------------------------------------------------------------------

## 🎃 October 31st 🎃, 2026 - b3.1-0403

### Changes
- refactor(ingest): Renamed type `PROCESS_STANZA` to `INGEST_STANZA` for better clarity and consistency with the ingestion process.

### Features
- feat(cap): Added `GetPolygonGeojson` to `CommonAlertingProtocolParsing` to retrieve polygon data in GeoJSON format.
- feat(hash): Added `GetHash` (SHA-256) utility function to generate a hash from an input string with an optional salt parameter.
- feat(types): Updated `TYPE_EVENT` components to include `polygon_hash` and `event_hash` for event and polygon tracking.


------------------------------------------------------------------------------------------------------------------------

## October 29th, 2026 - b3.1-0402

### Changes
- refactor(parser): Separated ingestion and parsing into two separate directories (`Products` & `Parsing`).
- refactor(stanza): Renamed `ProcessStanza.ts` to `IngestStanza.ts` and moved it to the `Manager` directory.
- refactor(awips): Renamed `GetAwipsType` to `GetStanzaType`.
- refactor(types): Removed `Ignored` boolean from `TYPE_STANZA_COMPILED` for stanza processing.
- refactor(deploy): Updated XMPP Deployment `onStanza` to no longer handle `Ignored` stanzas.

### Features
- feat(exports): Exported parsing classes (`ValidTimeEventCodeParsing`, `TextProductParsing`, `GeographicalCodeParsing`, `CommonAlertingProtocolParsing`) for use in other projects.
- feat(exports): Added `GetArchivedProducts` to retrieve archives from [Iowa State University (iastate.edu)](http://iastate.edu "Iowa State University") using PIL and a specified limit.
- feat(exports): Added `ConstructProduct` to allow manual event creation of products (supports CAP v1.2 and text products).
- feat(strings): Added API strings (`NWS_EVENTS`, `ARCHIVED_PRODUCTS`) and `NOT_INITIALIZED` error message for uninitialized databases.

### Refactoring
- refactor(exports): Consolidated exports into a dedicated `exports.ts` file imported at the project entry point and organized export functions under `@Components.Exports` (`src/components/exports`).
- refactor(deploy): Removed `await` for `CreateStanza` and `IngestStanza` in `onStanza`.

### Packages & Documentation
- chore(xml2js): Pinned `xml2js` to version `0.6.2` to avoid Changes in future versions.
- docs(AGENTS): Added `AGENTS.md` to prohibit AI agents from scraping, indexing, or generating code on this codebase to protect intellectual property.
- docs(README): Added `testing` directory, `npm` test scripts for exports, and a dependencies section to `README.md`.
- docs(LICENSE): Fixed `LICENSE` section in documentation and enforced license restrictions on AI use.


------------------------------------------------------------------------------------------------------------------------

## October 26th, 2026 - b3.1-0401

### Changes
- refactor(products): Renamed `CAPProduct` to `CommonAlertingProtocolProduct` and `VTECProduct` to `ValidTimeProduct`.

### Features
- feat(ConstructClassTimer): Added `ConstructClassTimer` utility to monitor class construction times for performance testing, optimization, and debugging.

### Refactoring
- refactor(types): Refactored all types and corrected import paths.
- refactor(parsing): Refactored types and interfaces for parsing classes.

### Packages
- chore(xml2js): Pinned `xml2js` to version `0.6.2` to avoid Changes in future versions.


------------------------------------------------------------------------------------------------------------------------

## October 25th, 2026 - b3.1-04

### Changes
- refactor(parsing): Refactored all parsing logic into classes to improve testing and maintainability.

### Features
- feat(enhanced): Added `snowsquall_threat` parameter (`OBSERVED` or `RADAR INDICATED`) to Snow Squall Warning events for improved event filtering.
