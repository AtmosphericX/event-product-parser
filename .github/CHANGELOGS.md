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

## Changelogs (b3.1 - Phase II)

### December 3rd, 2026 - b3.1-0407 (The Multi-Threaded Ingestion Update)

**Refactoring**
- ref(tsconfig): Refactored entirety of the `paths` to use a more consistent and organized structure.
- ref(TextToSpeech): `.ps1` and `.sh` text2speech scripts have both been modified to support long text inputs.
- ref(global): Renamed all `.ts` files with formal to dash-case for better consistency, readability, and maintainability.
- ref(types): All imported `types` now have a defined `type` for each import to ensure proper type safety.
- ref(types): All types have been moved to a single directory rather than being scarttered across subdirectories in `/types`
- ref(enums): All enums have been re-organized and contain a `.enum` suffix.
- ref(products): Merged `GeoJSON` with `CommonAlertingProtocol` product parsing for simplified ingestion.

**Features**
- feat(bootstrap): Included `Workers` such as `IngestStanzaWorker` and `IngestCachedStanzaWorker` for multi-threaded ingestion of stanzas and cached stanza retrieval.
- feat(core): Added `ServiceMigration` check to wait for full database initialization before starting any services.
- feat(settings): `EnableWorkers`, `DebugWorkerThreads`, and `EnableCAP` have been added to the settings for better control over the newly added worker threads and CAP 1.2 ingestion through NOAA Weather Wire Service. 
- feat(initialize-database): Added `busy_timeout` to the SQLite3 database initialization to prevent database locking issues during high concurrency.
- feat(building): Added `workers` building to `/dist/workers`.
- feat(building): Added `piscina` and `@atmosx/event-product-parser/*` to **--external** for esbuild to prevent bundling of dependencies and allow for proper multi-threaded worker support.

**Bug Fixes**
- fix(core): `GetCachedStanzas` now requires `WeatherWireService` to be ena

**Deleted**
- del(FilteringConcurrency): Removed `FilteringConcurrency` as it is no longer needed with the new filtering system.

**Packages**
- chore(package): Added `exports` and additional `files` in package.json including `scripts` and `workers`
- chore(package): Changed `publish-b3.1` npm tag to `b3.1-p2`.
- chore(package): Added `piscina` v5.3.2 for multi-threading and worker support.

**Documentation**
- docs(LICENSE): Moved to project root.

**Todo**
- chore(core): Implement adding of events to the database cache.
- chore(core): Implement removal of events to the database cache.
- chore(node): Implement node tracking for products.
- chore(host): Integrate shared ingestion hosting while using NWWS-OI.
- chore(polygon): Implement TIM (Threats in Motion).
- chore(docs): Add documentation via GitHub's wiki for all related functions, classes, and exports.

------------------------------------------------------------------------------------------------------------------------

### December 1st, 2026 - b3.1-0406-c

**Refactoring**
- ref(tsconfig): Removed `@Components.Stanza` and merged it with `@Components.Events.Managers`.
- ref(settings): Changed `ListeningEvents` -> `ListeningProducts`.
- ref(settings): Changed `ListeningFIPS` -> `ListeningUGC`.
- ref(NWSService): Removed `Product` details from the `IngestStanza` function call.
- ref(QueueManager): Set `prConcurrency` to a non-read-only state and added the `SetConcurrency` function to allow dynamic concurrency changes during runtime.
- ref(CreateStanza): Refactored (Code Quality).
- ref(GetEventAttachments): Refactored (Code Quality).
- ref(GetEventHeader): No longer uses a `Date` object for issuance; instead, it hashes the `Tracking` string to generate a unique header for each product (mostly used for audio generation).
- ref(GetEventPopulation): Refactored (Code Quality).
- ref(GetEventSignature): Refactored (Code Quality) and changed *cTestProduct* to use the `Product` value in VTEC.
- ref(GetEventTheme): Refactored (Code Quality).
- ref(GetEventTracking): Refactored (Code Quality) and removed the `node:crypto` dependency, replacing it with the `GetHash` utility function for hashing (if needed).
- ref(GetUpgradedEventName): Refactored (Code Quality).
- ref(GetStanzaType): Refactored to use `LegacyAWIPS` instead of `RAW` for better clarity and consistency with the ingestion process.
- ref(IngestStanza): Refactored (Code Quality); now uses `lProduct` instead of the global `CacheManager` for memory management and ingestion (resolving race condition issues).
- ref(IngestStanza): Used `FilterStanza.ts` to filter out stanzas before parsing them (Manual + NWWS-OI Only).
- ref(ValidateStanza): Refactored (Code Quality).
- ref(GetTextProductEvent): Refactored (Code Quality).
- ref(IngestProduct): Refactored (Code Quality); now uses `lProduct` instead of the global `CacheManager` for memory management and ingestion.
- ref(ConstructProduct): Refactored (Code Quality).
- ref(ConstructNotification): Refactored (Code Quality).
- ref(ConstructWebhook): Refactored (Code Quality).
- ref(ConstructClassTimer): Added the ability to show arguments by enabling `DebugArguments` in `Bootstrap.Settings.DeveloperSettings.DebugSettings`.
- ref(GetWildcardSet): Changed `Input` -> `Wildcards` and `Wildcard` -> `Reference`.
- ref(SetLog): Refactored (Code Quality).
- ref(TYPE_EVENT): Geometry is now properly typed as `GeoJSON.Geometry | null` instead of `number[][][][]`.
- ref(TYPE_EVENT): `properties.components.vtec` now uses `TYPE_VTEC` instead of `string`.
- ref(TYPE_PROPERTIES): `properties.parameters` now includes `flood_rate` for flood events to determine the rate of flooding in inches per hour.
- ref(TYPE_STANZA_COMPILED): `StanzaInformation` is now optional.

**Features**
- feat(colors): Added `Bold`, `Dim`, and `Underline` to the Bootstrap dictionary.
- feat(debug): Added `DebugConsole` and `DebugArguments`, along with a dedicated `DebugSettings` configuration for developer debugging and testing.
- feat(concurrency): Added the `FilteringConcurrency` setting to allow manual control of concurrency for `FilterProducts.ts`.
- feat(filtering): Added `StanzaFiltering` and additional filters—such as `IgnoredUGC`, `IgnoredStates`, and `ExpiredProducts`—to enable more consistent filtering of products and stanzas while using NWWS-OI.
- feat(init): Added `GetCachedStanzas.ts` to retrieve cached stanzas from the local database and ingest them depending on filters. This requires NOAA Weather Wire Service to be enabled.
- feat(init): Added `ConstructDebugConsole` initialization to allow single-thread debugging.
- feat(init): Added the `setup()` function to call specific exports (like `ManageTrackingNode`) based on configurations applied at startup.
- feat(GetEventProperties): Added `flood_rate` to `properties.parameters` for flood events to determine the rate of flooding in inches per hour.
- feat(FilterProducts): Added `FilterProducts` to filter products based on UGC, State, and Expiration. This is used in conjunction with NWWS-OI to filter out unwanted products before ingestion.
- feat(FilterStanza): Added `FilterStanza` to filter stanzas based on UGC, State, and Expiration. This is used in conjunction with NWWS-OI to filter out unwanted stanzas before ingestion and parsing.
- feat(TYPE_STRINGS): Added `PRODUCT_TYPES` with `API`, `CAP`, `TEXT`, `UGC`, and `VTEC` as source types.
- feat(TYPE_STRINGS): Added `GET_STANZAS` to retrieve past stanzas by `LIMIT`.

**Bug Fixes**
- fix(GetEventGeometry): Fixed type-safety issues with geometry passing and returning.
- fix(GetEventPopulation): Fixed type-safety issues.
- fix(GetPolygon): Fixed type-safety issues with polygon passing and returning.

**Deleted**
- del(GetEventBuilding): Unused; will be reimplemented in the future with proper functionality.

------------------------------------------------------------------------------------------------------------------------


### December 1st, 2026 - b3.1-0406-b

**Bug Fixes**
- fix(RegexExpressions): Fixed `UGC_PT3` RegExp to properly match UGC Expiry times.
- fix(ingest): Added `await` to `IngestProduct` calls to ensure proper ingestion of products and prevent potential race conditions.

**Features**
- feat(ingest): Finally implement CacheControl ingestion for all product types.


**Todo**
- ~~chore(filtering): Implement `FilterEventCaller` for filtering and caching events.~~

------------------------------------------------------------------------------------------------------------------------


### November 30th, 2026 - b3.1-0406-a

**Refactoring**
- ref(global): Remove `any` types and refactored to use proper type safety and interfaces.
- ref(TYPE_STANZA): Set `children` to `string[]`
- ref(ConstructClassTimer): Refactored function for type safety requirements.
- ref(CREATE_HTTP_OPTIONS): `Body` and `Form` now use FormData type instead of `any`.
- ref(TYPE_EVENT): Removed `temp`

**Todo**
- ~~chore(products): Complete all product ingestions (VTEC, Text)~~.

------------------------------------------------------------------------------------------------------------------------

### November 30th, 2026 - b3.1-0406

**Refactoring**
- ref(parsing): Removed `ConstructClassTimer` debugging calls from certain parsing classes due to unnecessary debugging.
- ref(nws-service): Added `Attributes` and `Metadata` to the `Stanza` object.
- ref(cap-keys): Seperated `CAP_KEYS` into `CapKeys.ts` under enums.
- ref(attributes): All `TYPE_ATTRIBUTES` keys are now optional.

**Features**
- feat(events): Added `TIB` (Preliminary Earthquake) tsunami bulletin regex event to the `RegexEvents` enum for better filtering and processing of earthquake events that occur near coastal regions and may trigger tsunami warnings or watches.
- feat(properties): Added `earthquake_parameters` to the `TYPE_EVENT_PROPERTIES` interface to include magnitude, depth, coordinates, location, and time for earthquake events.
- feat(encoding): `GetBase64` utility function added to `@Components.Utilities` for encoding and decoding base64 strings.
- feat(awips): `FFP` (Forecast Product) added to `ENUM_LEGACY_AWIPS`.

------------------------------------------------------------------------------------------------------------------------

### November 29th, 2026 - b3.1-0405-e

**Refactoring**
- ref(strings): `DATABASE.CONNECTED` string updated to `Initialized database (SQLite3)`.
- ref(exports): Added `GetDistanceFrom` to `GetNearestCity` response to provide the calculated distance between two sets of coordinates.
- ref(DeployService): Updated `DeployService` -> `InterfaceService` for NWWS-OI.
- ref(GetEventOffice): No longer requires `Attributes`.
- ref(GetEventProperties): Supports both `CAP v1.2` and `Raw Text` products for property retrieval and parsing.
- ref(GetEventTracking): VTEC parameter can now be either `TYPE_VTEC` or a VTEC string (added validation checks).
- ref(GetEventTracking): Removed `CAP v1.2` from tracking ID generation.
- ref(TYPE_CAP_PRODUCT_PROPERTIES): Refactored completely to support both `CAP v1.2` and GeoJSON ingestion.
- ref(Event): `UGC` can now be an array.
- ref(polygon_hash): Moved `polygon_hash` to `geography`.
- ref(stanza): Metadata values are now optional when creating a stanza.
- ref(themes): Updated `themes` to include the `Tornadic` value for tornadic events (previously `TPROB`/`WPROB`).
- ref(regex-events): Added `FFG` and `SWOMCD` regex events to exclude from statements and separate with Winter, Mesoscale, and Precipitation discussions.
- ref(cap-parsing): Changed `GetJSON` -> `GetXML2JSON`.
- ref(vtec): Added `ReturnOne` to `GetReferences` in case an array of references is not needed.
- ref(index): Removed `CRONJOB` from `start()` thread as it was moved to `NWSService()`.

**Features**
- feat(exports): Added `GetDistanceFrom`, which calculates the distance between two sets of coordinates.
- feat(NWSService): Added National Weather Service API fetching for product retrieval and ingestion.
- feat(CommonAlertingProtocol): Added `FlattenGeoJSON`, which flattens the GeoJSON structure for easier processing and ingestion.
- feat(strings): Added `HTTP_NWS_API_FAILED` string for National Weather Service API fetch error messages.

**Documentation**
- docs(README): Added `testing:get-distance` script to test the `GetDistanceFrom` export.

**Packages**
- chore(ws): Added `ws` and `@types/ws` to project dependencies for WebSocket support.

**Todo**
- chore(products): Complete all product ingestions (~~CAP v1.2~~, VTEC, ~~GeoJSON~~, Text).
- ~~chore(api): Complete National Weather Service API integration for product retrieval and ingestion.~~
- ~~chore(tasks): NTFY integration.~~
- ~~chore(tasks): Webhook integration.~~
- ~~chore(tasks): File generation.~~

------------------------------------------------------------------------------------------------------------------------

### November 23rd, 2026 - b3.1-0405-d

**Refactoring**
- ref(tasks): `ConstructNotification` no longer includes `GLOBAL` if `Product` is not provided.
- ref(tasks): `ConstructNotification` timeout has been set to 5000ms (5 Seconds).
- ref(tasks): `ConstructWebhook` timeout has been set to 5000ms (5 Seconds).
- ref(exports): `GetArchivedProducts` timeout has been set to 5000ms (5 Seconds).

**Features**
- feat(package): Added `compile` script to `package.json` for building the project without starting the test script.

------------------------------------------------------------------------------------------------------------------------

### November 18th, 2026 - b3.1-0405-c

**Documentation**
- docs(README): Add additional testing scripts for `construct-audio-message`.

------------------------------------------------------------------------------------------------------------------------

### November 15th, 2026 - b3.1-0405-b

**Refactoring**
- ref(tasks): Refactored `ConstructAudioMessage` slightly to improve readability.
- ref(tasks): Proper handling of `TTS` generation for cross platform support. (Windows, Linux)
- ref(tasks): Removed `ffmpeg` dependency for WAV file fixes.

**Features**
- feat(scripts): Include `TextToSpeech` scripts in both powershell and bash for cross platform audio generation. `dist/scripts/`
- feat(enums): Added `ENUM_HOURS` and `ENUM_AUDIO_MESSAGES` for audio generation and TTS message formatting.
- feat(ntfy): Add the ability to push TOPIC-LOCAL-{NODE_NAME} notifications to NTFY for filtered events with tracking nodes.

**Documentation**
- docs(README): Added warning about `powershell` and `bash` scripts for cross-platform audio generation.
- docs(README): Add additional testing scripts for `get-nearest-city` and `manage-tracking-nodes`.

------------------------------------------------------------------------------------------------------------------------

### November 14th, 2026 - b3.1-0405-a

**Features**
- feat(tsconfig): Implemented `@Components.Tasks` and `@Components.Tasks.Deployments` path in tsconfig.json.
- feat(tasks): Implemented `ConstructFile` for file tasks.
- feat(tasks): Implemented `ConstructNotification` for NTFY push notifications.
- feat(tasks): Implemented `ConstructWebhook` for Discord webhook ingestions.
- feat(config): Added `SampleRate` to the `AudioGeneration` configurations.

------------------------------------------------------------------------------------------------------------------------

### November "Friday" 13th, 2026 - b3.1-0405

**Refactoring**
- ref(types): Updated `TYPE_CITIES` to include `towns` instead of `cities` for better clarity and consistency with the data structure.
- ref(restrictions): `GetNearestCity` and `ManageTrackingNode` no longer requires the `Manager` class to be started with `start()`.
- ref(upgraded): Changed `Radar Indicated` to `Radar Confirmed` for PDS/Emergency Tornado warnings if conditions are met.

**Features**
- feat(exports): Added `GetNearestCity` which retrieves the nearest city based on population and distance from a given latitude and longitude.
- feat(exports): Added `ManageTrackingNode` which allows for the creation, updating, and deletion of tracking nodes within the CacheControl system.
- feat(bootstrap): Added `Nodes` within CacheControl to allow for the storage of tracking nodes. (Defined as GeoJSON with TYPE_NODE)
- feat(building): Added `GetEventGeometry` which retrieves the geometry of an event based on product properties. (Dynamically determines the best geometry to use based on available data)
- feat(building): Added `GetEventPopulation` which retrieves the population data for the event based on polygon geometry.
- feat(geometry): Added `GetNormalizedPolygon` and `GetNormalizedD3Polygon` which normalizes polygons to ensure proper orientation and structure for future processing and graphics.
feat(signature): Added `GetEventSignature` which retrieves the correct status type, if it has expired, and general property improvements.

**Todo (Completed)**
- ~~chore(building): Complete all building export functions~~
- ~~chore(parsing): Complete all parsing classes~~

------------------------------------------------------------------------------------------------------------------------

### November 8th, 2026 - b3.1-0404

**Refactoring**
- ref(query): Updated `CreateQuery` to `ExecuteQuery` for better clarity and consistency with its functionality.
- ref(bootstrap): Updated default `Database` configuration to use `/database/event-product-parser.db` for better organization and clarity.
- ref(bootstrap): Update routes for external source downloads. (/files/atmosx/...)

**Fix**
- fix(initialize-database): Fixed pathing checks and issues with database initialization to ensure proper setup and functionality.

**Documentation**
- docs(README): Add `Build from Source` and `Testing` sections to the README.md for better guidance on building and testing the project.

------------------------------------------------------------------------------------------------------------------------

### 🎃 October 31st 🎃, 2026 - b3.1-0403

**Refactoring**
- ref(ingest): Updated type `PROCESS_STANZA` to `INGEST_STANZA` for better clarity and consistency with the ingestion process.

**Features**
- feat(cap): Added `GetPolygonGeojson` to the `CommonAlertingProtocolParsing` class to allow for the retrieval of polygon data in GeoJSON format.
- feat(hash): Added `GetHash` (SHA-256) utility function to generate a hash from a given input string, with optional salt parameter.
- feat(types): Updated TYPE_EVENT components to include `polygon_hash` and `event_hash` for better tracking and identification of events and their associated polygons.

------------------------------------------------------------------------------------------------------------------------

### October 29th, 2026 - b3.1-0402

**Refactoring**
- ref(parser): Separated ingestion and parsing into two separate directories. (`Products` & `Parsing`).
- ref(stanza): Renamed `ProcessStanza.ts` -> `IngestStanza.ts` and moved to `Manager` directory.
- ref(awips): Renamed `GetAwipsType` -> `GetStanzaType`
- ref(exports): Updated exports to have a dedicate `exports.ts` file which is imported within the main entry point of the project.
- ref(exports): Created a directory for all export related functions `@Components.Exports` -> `src/components/exports`.
- ref(deploy): Updated XMPP Deployment `onStanza` to no longer handle `Ignored` stanzas.
- ref(deploy): Removed await for `CreateStanza` and `IngestStanza` in `onStanza`

**Features**
- feat(exports): Exported parsing classes for use in other projects.
- feat(exports): Added `GetArchivedProducts` which retrieves archives from `iastate.edu` using PIL and a specified limit.
- feat(exports): Added `ConstructProduct` which allows for manual event creation of products. (Supports CAP v1.2 and Text Products)
- feat(exports): Added parsing classes to the exports for use in other projects. (ValidTimeEventCodeParsing, TextProductParsing, GeographicalCodeParsing, CommonAlertingProtocolParsing)
- feat(strings): Added API strings such as `NWS_EVENTS` and `ARCHIVED_PRODUCTS`.
- feat(strings): Added `NOT_INITIALIZED` string for database not initialized error message.
- feat(types): `TYPE_STANZA_COMPILED` no longer contained `Ignored` bool for stanza processing.

**Documentation**
- feat(docs): Add `AGENTS.md` file to provide instructions to **NOT** use AI agents on this codebase. That includes scraping, indexing, and code generation. This is to protect the intellectual property of the project and to ensure that the codebase is not misused or misrepresented.
- feat(docs): Include `testing` directory and `npm` scripts for running tests with the exports.
- feat(docs): Added dependencies section to the documentation. (README.md)
- chore(LICENSE): Fixed LICENSE section in the documentation.
- chore(LICENSE): Enforce license restrictions on AI use.

**Packages**
- chore(xml2js): Enforce `0.6.2` version of `xml2js` to avoid breaking changes in future versions.

------------------------------------------------------------------------------------------------------------------------

### October 26th, 2026 - b3.1-0401

**Refactoring**
- ref(types): Refactored all types and corrected pathing for imports.
- ref(parsing): Refactored types and interfaces for parsing classes.
- ref(products): Changed file name `CAPProduct` -> `CommonAlertingProtocolProduct`.
- ref(products): Changed file name `VTECProduct` -> `ValidTimeProduct`.

**Features**
- feat(ConstructClassTimer): Added a `ConstructClassTimer` utility to allow for monitoring of class construction times for performance testing, optimization, and debugging.

**Packages**
- chore(xml2js): Enforce `0.6.2` version of `xml2js` to avoid breaking changes in future versions.

------------------------------------------------------------------------------------------------------------------------

### October 25th, 2026 - b3.1-04

**Refactoring**
- ref(parsing): Refactored all parsing into classes to allow for better testing and maintainability.

**Features**
- feat(enhanced): Snow Squall Warning events now have a `snowsquall_threat` parameter that can be used to determine if the event is `OBSERVED` or `RADAR INDICATED`. This will allow for better filtering of events in the system.