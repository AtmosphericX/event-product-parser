"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __using = (stack, value, async) => {
  if (value != null) {
    if (typeof value !== "object" && typeof value !== "function") __typeError("Object expected");
    var dispose, inner;
    if (async) dispose = value[__knownSymbol("asyncDispose")];
    if (dispose === void 0) {
      dispose = value[__knownSymbol("dispose")];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") __typeError("Object not disposable");
    if (inner) dispose = function() {
      try {
        inner.call(this);
      } catch (e) {
        return Promise.reject(e);
      }
    };
    stack.push([async, dispose, value]);
  } else if (async) {
    stack.push([async]);
  }
  return value;
};
var __callDispose = (stack, error, hasError) => {
  var E = typeof SuppressedError === "function" ? SuppressedError : function(e, s, m, _) {
    return _ = Error(m), _.name = "SuppressedError", _.error = e, _.suppressed = s, _;
  };
  var fail = (e) => error = hasError ? new E(e, error, "An error was suppressed during disposal") : (hasError = true, e);
  var next = (it) => {
    while (it = stack.pop()) {
      try {
        var result = it[1] && it[1].call(it[2]);
        if (it[0]) return Promise.resolve(result).then(next, (e) => (fail(e), next()));
      } catch (e) {
        fail(e);
      }
    }
    if (hasError) throw error;
  };
  return next();
};

// src/workers/ingest-cached-stanzas.worker.ts
var ingest_cached_stanzas_worker_exports = {};
__export(ingest_cached_stanzas_worker_exports, {
  default: () => ingest_cached_stanzas_worker_default
});
module.exports = __toCommonJS(ingest_cached_stanzas_worker_exports);

// src/enums/ingestion/post-processing/themes.enum.ts
var ENUM_THEMES = [
  { Event: `*Tornado Emergency*`, RGB: `rgb(166, 0, 255)` },
  { Event: `Flash Flood Emergency`, RGB: `rgb(21, 216, 37)` },
  { Event: `*PDS Tornado Warning*`, RGB: `rgb(208, 0, 255)` },
  { Event: `Confirmed Tornado Warning`, RGB: `rgb(220, 20, 20)` },
  { Event: `Waterspout Confirmed Tornado Warning`, RGB: `rgb(200, 30, 30)` },
  { Event: `Radar Indicated Tornado Warning`, RGB: `rgb(200, 30, 30)` },
  { Event: `Tornado Warning`, RGB: `rgb(180, 40, 40)` },
  { Event: `*Tornado Warning*`, RGB: `rgb(255, 0, 0)` },
  { Event: `*EDS Severe Thunderstorm Warning*`, RGB: `rgb(255, 51, 0)` },
  { Event: `*Destructive Severe Thunderstorm Warning*`, RGB: `rgb(255, 51, 0)` },
  { Event: `Tornadic Destructive Severe Thunderstorm Warning`, RGB: `rgb(240, 60, 0)` },
  { Event: `Tornadic EDS Severe Thunderstorm Warning`, RGB: `rgb(240, 60, 0)` },
  { Event: `Tornadic Considerable Severe Thunderstorm Warning`, RGB: `rgb(230, 100, 0)` },
  { Event: `*Severe Thunderstorm Warning*`, RGB: `rgb(197, 159, 32)` },
  { Event: `Tornadic Severe Thunderstorm Warning`, RGB: `rgb(210, 140, 20)` },
  { Event: `Considerable Severe Thunderstorm Warning`, RGB: `rgb(204, 160, 0)` },
  { Event: `Severe Thunderstorm Warning`, RGB: `rgb(204, 132, 0)` },
  { Event: `Flash Flood Warning`, RGB: `rgb(97, 204, 30)` },
  { Event: `Flood Warning`, RGB: `rgb(0, 204, 0)` },
  { Event: `Hurricane Warning`, RGB: `rgb(16, 125, 176)` },
  { Event: `Tsunami Warning`, RGB: `rgb(93, 27, 158)` },
  { Event: `Tsunami Watch`, RGB: `rgb(72, 16, 128)` },
  { Event: `Tsunami Advisory`, RGB: `rgb(80, 48, 160)` },
  { Event: `Tropical Storm Warning`, RGB: `rgb(101, 194, 238)` },
  { Event: `Hurricane Watch`, RGB: `rgb(204, 84, 144)` },
  { Event: `*PDS Blizzard Warning*`, RGB: `rgb(5, 115, 151)` },
  { Event: `Blizzard Warning`, RGB: `rgb(0, 152, 204)` },
  { Event: `Snow Squall Warning`, RGB: `rgb(56, 104, 144)` },
  { Event: `*PDS Ice Storm Warning*`, RGB: `rgb(86, 67, 196)` },
  { Event: `Ice Storm Warning`, RGB: `rgb(58, 49, 111)` },
  { Event: `Lake Effect Snow Warning`, RGB: `rgb(0, 111, 111)` },
  { Event: `Winter Storm Warning`, RGB: `rgb(24, 115, 204)` },
  { Event: `Extreme Cold Warning`, RGB: `rgb(47, 47, 137)` },
  { Event: `Tornadic Special Marine Warning`, RGB: `rgb(3, 134, 134)` },
  { Event: `Special Marine Warning`, RGB: `rgb(0, 204, 204)` },
  { Event: `Special Weather Statement`, RGB: `rgb(70, 130, 180)` },
  { Event: `Mesoscale Discussion`, RGB: `rgb(255, 0, 0)` },
  { Event: `Mesoscale Precipitation Discussion`, RGB: `rgb(0, 255, 0)` },
  { Event: `*PDS Tornado Watch*`, RGB: `rgb(255, 0, 0)` },
  { Event: `*Tornado Watch*`, RGB: `rgb(151, 23, 23)` },
  { Event: `*PDS Severe Thunderstorm Watch*`, RGB: `rgb(255, 81, 0)` },
  { Event: `*Severe Thunderstorm Watch*`, RGB: `rgb(255, 204, 0)` },
  { Event: `*Excessive Heat Warning*`, RGB: `rgb(255, 255, 255)` },
  { Event: `*Flood*`, RGB: `rgb(0, 255, 128)` },
  { Event: `*Heat*`, RGB: `rgb(240, 197, 119)` },
  { Event: `*Special Weather Statement*`, RGB: `rgb(211, 191, 125)` }
];

// src/bootstrap.ts
var import_node_events = require("node:events");
var import_node_path = require("node:path");
var Bootstrap = {
  Version: `b3.1-0408`,
  ServiceReady: false,
  ServiceMigration: true,
  Listener: new import_node_events.EventEmitter(),
  Scheduler: null,
  Session: null,
  Database: null,
  Workers: {
    IngestStanzaWorker: null,
    IngestCachedStanzaWorker: null,
    NodeTrackingWorker: null
  },
  Colors: {
    Red: `\x1B[31m`,
    Green: `\x1B[32m`,
    Yellow: `\x1B[33m`,
    Blue: `\x1B[34m`,
    Magenta: `\x1B[35m`,
    Cyan: `\x1B[36m`,
    White: `\x1B[37m`,
    Reset: `\x1B[0m`,
    Bold: `\x1B[1m`,
    Dim: `\x1B[2m`,
    Underline: `\x1B[4m`
  },
  CacheControl: {
    Limits: {},
    Session: {
      Connected: false,
      HaultConnection: false,
      LastStanzaReported: Date.now(),
      Reconnecting: false,
      ReconnectAttempts: 0
    },
    Manager: {
      Nodes: { type: `FeatureCollection`, features: [] },
      StanzaProductsCache: [],
      ProductCache: [],
      Zones: /* @__PURE__ */ new Map()
    }
  },
  Settings: {
    Timezone: `UTC`,
    Database: (0, import_node_path.join)(process.cwd(), `database/event-product-parser.db`),
    DeveloperSettings: {
      ConsoleMessages: true,
      DisableEvents: false,
      DebugSettings: {
        DebugConsole: false,
        DebugMessages: false,
        DebugWorkerThreads: false,
        DebugFilter: [],
        DebugArguments: false,
        DebugMinimumTime: 10
      }
    },
    WeatherWireService: false,
    WeatherWireServiceSettings: {
      EnableCAP: false,
      Credentials: {
        Username: null,
        Password: null,
        Nickname: null
      },
      CacheControl: {
        Enabled: false,
        MaxStanzas: 5e3,
        MaxStartupStanzas: 125
      },
      ReconnectionPeriod: 60
    },
    Integrations: {
      Broadcastify: {
        Attachments: true,
        FilteredTags: [`Ham`, `Air`, `Fire`, `Public Safety`, `Weather`, `EMS`, `Police`, `Rail`],
        Download: `https://scriptkitty.cafe/files/atmosx/dict/broadcastify.json`
      },
      GIS: {
        ConusDownload: `https://scriptkitty.cafe/files/atmosx/dict/counties.json`,
        PopulationDownload: `https://scriptkitty.cafe/files/atmosx/dict/cities.json`
      },
      NTFY: {
        Enabled: false,
        DefaultServer: `https://ntfy.sh`,
        MediaDirectories: {
          Audio: null,
          Products: null,
          GeoJSON: null,
          Graphics: null
        },
        Credentials: {
          Username: null,
          Password: null
        }
      }
    },
    Tasks: [],
    GlobalSettings: {
      ProductGeometryParsing: true,
      GeometryShapefileFallback: true,
      CityPopulationAttachments: true,
      Nodes: {
        AlertNodeTTL: 60,
        DefinedNodes: []
      },
      AlertFiltering: {
        ListeningProducts: [],
        ListeningOffice: [],
        ListeningUGC: [],
        ListeningStates: [],
        IgnoredOffice: [],
        IgnoredStates: [],
        IgnoredUGC: [],
        TestProducts: false,
        ExpiredProducts: false,
        Nodes: false
      },
      StanzaFiltering: {
        ListeningLegacyAWIPS: [],
        ListeningLegacyProducts: [],
        IgnoredLegacyAWIPS: [],
        IgnoredLegacyProducts: []
      },
      Themes: ENUM_THEMES,
      Generation: {
        FileTTL: 60,
        Graphics: `bucket/graphics`,
        GeoJSON: `bucket/geojson`,
        Audio: `bucket/audio`,
        Products: `bucket/products`,
        GraphicGeneration: {
          Logo: null,
          MaxWidth: 1920,
          MaxHeight: 1080
        },
        AudioGeneration: {
          SampleRate: 8e3,
          Toneout: null
        }
      }
    }
  }
};

// src/enums/strings.enum.ts
var ENUM_STRINGS = {
  DEFAULT_PREFIX: `${Bootstrap.Colors.Yellow}@atmosx/event-product-parser-${Bootstrap.Version}${Bootstrap.Colors.Reset}`,
  DEBUG_PREFIX: `${Bootstrap.Colors.Cyan}Debug${Bootstrap.Colors.Reset}`,
  ERROR_PREFIX: `${Bootstrap.Colors.Red}Error${Bootstrap.Colors.Reset}`,
  PRODUCT_TYPES: {
    API: `National Weather Service API`,
    CAP: `Common Alerting Protocol (1.2)`,
    TEXT: `Text Product`,
    UGC: `Universal Geographic Code Product`,
    VTEC: `Valid Time Event Code Product`
  },
  API: {
    NWS_EVENTS: ``,
    ARCHIVED_PRODUCTS: `https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?fmt=text&pil=%s&limit=%d`
  },
  CALLBACKS: {
    SETTINGS_INVALID_KEY: `This configuration '%s' ${Bootstrap.Colors.Red}DOES NOT${Bootstrap.Colors.Reset} exist. Please check the documentation for valid configuration options.`,
    HTTP_REQUEST_FAILED: `HTTP Request Failed`,
    CACHE_STARTING: `Retrieved %d cached stanzas from the database.`,
    CACHE_COMPLETE: `Ingestion of cached stanzas complete.`,
    TRACKING_NODE_DELETED: `Tracking node with the identifier '%s' has been deleted.`,
    TRACKING_NODE_UPDATED: `Tracking node with the identifier '%s' has been updated. (%d)`,
    TRACKING_NODE_ADDED: `Tracking node with the identifier '%s' has been added. (%d)`
  },
  TASKS: {
    NFTY_NOT_ENABLED: `NTFY integration is not enabled, please enable it in the configuration file to use this feature.`,
    NTFY_FAILED: `Failed to send notification to topic %s (%d)`,
    WEBHOOK_FAILED: `Failed to send webhook to %s (%d)`,
    AUDIO_GENERATION_TONEOUT_NOT_SUPPORTED: `Audio generation is not supported for the specified toneout file. Please use a supported file format! See documentation for more information.`,
    AUDIO_GENERATION_NOT_SUPPORTED: `Audio generation is not supported on this platform (%s). Please use a supported platform! See documentation for more information.`
  },
  DATABASE: {
    CREATED: `No database found, creating a new database at the specified path.`,
    CONNECTED: `Initialized database (SQlite3)`,
    NOT_INITIALIZED: `Database not initialized, therefore query cannot be executed. Please initialize \`Manager\` first with start()`,
    QUERY_FAILED: `Database query failed, please check the database schema and ensure that the query is valid.`,
    BUILDING: `The required database tables are missing, the parsing is currently rebuilding them and this may take a few seconds. Please ${Bootstrap.Colors.Red}DO NOT${Bootstrap.Colors.Reset} exit the parser while this is happening.`,
    BUILD_COMPLETE: `Database building complete. The required tables have been successfully created and populated. You can now continue using the parser.`,
    SHAPEFILE_BUILD: `Building 'shapefiles' database table with %s and %d features.`,
    POPULATION_BUILD: `Building 'population' database table with %s cities.`,
    CONUS_BUILD: `Building 'conus' database table with %s states and %d counties.`,
    BROADCASTIFY_BUILD: `Building 'broadcastify' database table with %s counties from %d.`
  },
  SERVICE: {
    ERROR_OCCURED: `An uncaught exception occured, please report this issue to the development team via GitHub (https://github.com/AtmosphericX/event-product-parser/issues)`,
    ALREADY_STARTED: `The service has already been started, Please stop the service before attempting to start it again. (See documentation)`,
    CONNECTED: `Successfully connected to NOAA Weather Wire Service Open-Interface as '%s'`,
    DISCONNECTED: `Incorrrect credentials or the server is not reachable for NOAA Weather Wire Service Open-Interface. (Attempts: %d)`,
    OCCUPANT: `Occupant '%s' has %d the room`,
    RECONNECTING: `Attempting to reconnect (Reconnect attempts: %s)`,
    RECONNECT_INTERVAL_SMALL: `The reconnection interval is set to %s seconds, which is below the recommended minimum of 15 seconds. Please increase the reconnection interval to avoid potential issues.`,
    FALLBACK: `The service has failed to connect to the NOAA Weather Wire Service Open-Interface. The parser will now fallback to using the National Weather Service API for the next 15 seconds.`,
    NOT_STARTED: `The service has not been started, Please start the service before attempting to stop it. (See documentation)`,
    HTTP_NWS_API_FAILED: `HTTP request to the National Weather Service API failed with status code %d. Please check your network connection and try again.`
  },
  DB_STRINGS: {
    CREATE: {
      SHAPEFILE: `CREATE TABLE IF NOT EXISTS Shapefiles (ID, Location TEXT, Source TEXT, Geometry TEXT )`,
      CONUS: `CREATE TABLE IF NOT EXISTS Conus (ID TEXT PRIMARY KEY, Type TEXT NOT NULL, State TEXT, Name TEXT, Geometry TEXT NOT NULL)`,
      POPULATION: `CREATE TABLE IF NOT EXISTS Population (ID TEXT PRIMARY KEY, Name TEXT, State TEXT, County TEXT, Population TEXT, Latitude REAL NOT NULL, Longitude REAL NOT NULL)`,
      BROADCASTIFY: `CREATE TABLE IF NOT EXISTS BroadcastifyFeeds (State TEXT, County TEXT, Feed TEXT, Type TEXT, Link TEXT)`,
      STANZA: `CREATE TABLE IF NOT EXISTS Stanzas (ID INTEGER PRIMARY KEY AUTOINCREMENT, Product TEXT, Issuance TEXT, Stanza TEXT)`,
      ACTIVE: `CREATE TABLE IF NOT EXISTS Active (Tracking TEXT PRIMARY KEY, Event TEXT, GeoJSON TEXT, Geometry TEXT, Zones TEXT, Hashes TEXT, Issued TIMESTAMP, Expires TIMESTAMP, Updated TIMESTAMP)`,
      ACTIVE_INDEX: `CREATE INDEX IF NOT EXISTS IDX_ACTIVE_EVENTS_TRACKING ON Active (Tracking)`,
      SHAPEFILE_INDEX: `CREATE INDEX IF NOT EXISTS IDX_SHAPEFILES_ID ON Shapefiles (ID)`
    },
    IMPORTS: {
      SHAPEFILE: `INSERT INTO Shapefiles (ID, Location, Source, Geometry) VALUES (?, ?, ?, ?)`,
      POPULATION: `INSERT INTO Population (ID, Name, State, County, Population, Latitude, Longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      CONUS: `INSERT INTO Conus (ID, Type, State, Name, Geometry) VALUES (?, ?, ?, ?, ?)`,
      BROADCASTIFY: `INSERT INTO BroadcastifyFeeds (State, County, Feed, Type, Link) VALUES (?, ?, ?, ?, ?)`,
      STANZA: `INSERT INTO Stanzas (Product, Issuance, Stanza) VALUES (?, ?, ?)`,
      PRODUCT: `INSERT INTO Active (Tracking, Event, GeoJSON, Geometry, Zones, Hashes, Issued, Expires) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    },
    EXISTS: {
      STANZA: `SELECT name FROM sqlite_master WHERE type='table' AND name='Stanzas';`,
      SHAPEFILE: `SELECT name FROM sqlite_master WHERE type='table' AND name='Shapefiles';`,
      CONUS: `SELECT name FROM sqlite_master WHERE type='table' AND name='Conus';`,
      POPULATION: `SELECT name FROM sqlite_master WHERE type='table' AND name='Population';`,
      ACTIVE: `SELECT name FROM sqlite_master WHERE type='table' AND name='Active';`,
      BROADCASTIFY: `SELECT name FROM sqlite_master WHERE type='table' AND name='BroadcastifyFeeds';`
    },
    COUNTS: {
      STANZA: `SELECT COUNT(*) AS count FROM Stanzas`,
      SHAPEFILE: `SELECT COUNT(*) AS count FROM Shapefiles`,
      CONUS: `SELECT COUNT(*) AS count FROM Conus`,
      POPULATION: `SELECT COUNT(*) AS count FROM Population`,
      ACTIVE: `SELECT COUNT(*) AS count FROM Active`,
      BROADCASTIFY: `SELECT COUNT(*) AS count FROM BroadcastifyFeeds`
    },
    DELETE: {
      STANZA_ALL: `DELETE FROM Stanzas`,
      STANZA_OLD: `DELETE FROM stanzas WHERE id IN (SELECT id FROM stanzas ORDER BY Issuance ASC LIMIT ?)`
    },
    QUERIES: {
      GET_STANZAS: `SELECT * FROM Stanzas ORDER BY ID DESC LIMIT ?`,
      NEAREST_CITY_LOOKUP: `SELECT * FROM Population WHERE Latitude BETWEEN ? AND ? AND Longitude BETWEEN ? AND ? AND Population > 0 ORDER BY ((Latitude - ?) * (Latitude - ?) + (Longitude - ?) * (Longitude - ?)) ASC LIMIT 1`,
      NEAREST_CITY_LOOKUP_2: `SELECT * FROM Population WHERE Latitude BETWEEN ? AND ? AND Longitude BETWEEN ? AND ?`,
      ZONE_LOOKUP: `SELECT Geometry FROM Shapefiles WHERE ID IN (%s)`,
      LOCATION_LOOKUP: `SELECT ID, Location FROM Shapefiles WHERE ID IN (%s)`,
      BROADCASTIFY_LOOKUP: `SELECT * FROM BroadcastifyFeeds WHERE State = ? AND County = ?`,
      GET_ALL_ACTIVE_EVENTS: `SELECT * FROM Active`,
      LOOKUP_TRACKING_BY_PRODUCT: `SELECT * FROM Active WHERE Tracking = ?`,
      LOOKUP_TRACKING_BY_HASH: `SELECT * FROM Active WHERE Tracking = ? AND Hashes LIKE ?`
    }
  }
};

// src/components/utilities/set-timeout-action.ts
var SetTimeoutAction = ({ Identifier, AddTime, Max, Interval, Expire }) => {
  const { CacheControl } = Bootstrap;
  let lTarget = Bootstrap.CacheControl.Limits?.[Identifier];
  if (!lTarget) {
    CacheControl.Limits[Identifier] = [];
    lTarget = CacheControl.Limits?.[Identifier];
  }
  if (Expire) {
    delete CacheControl.Limits?.[Identifier];
    return false;
  }
  if (lTarget?.length > 0) {
    CacheControl.Limits[Identifier] = lTarget.filter((ts) => Date.now() - ts < Interval * 1e3);
    lTarget = CacheControl.Limits?.[Identifier];
  }
  const cTimetstamp = lTarget?.[0];
  const mWait = cTimetstamp ? Math.ceil(Interval * 1e3 - (Date.now() - cTimetstamp)) : 0;
  const cMaxRequests = Max ?? 1;
  if (lTarget?.length >= cMaxRequests && mWait > 0) {
    return true;
  }
  CacheControl.Limits?.[Identifier].push(Date.now());
  return false;
};

// src/components/utilities/get-wildcard.ts
var GetWildcard = ({ Wildcards, Reference }) => {
  const cMatched = Wildcards.some((lPattern) => {
    if (!lPattern) return false;
    const cLowerP = lPattern.toLowerCase();
    const cLowerS = Reference.toLowerCase();
    if (cLowerP === "*" || cLowerP === cLowerS) return true;
    if (cLowerP.includes("*")) {
      const cRegex = "^" + cLowerP.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$";
      return new RegExp(cRegex).test(cLowerS);
    }
    return false;
  });
  return cMatched;
};

// src/components/utilities/logger.ts
var import_worker_threads = require("worker_threads");
var ENUM_LOGS_TYPES = {
  DEBUG: { Title: ENUM_STRINGS.DEBUG_PREFIX, Debug: true },
  ERROR: { Title: ENUM_STRINGS.ERROR_PREFIX, Debug: false },
  DEFAULT: { Title: ENUM_STRINGS.DEFAULT_PREFIX, Debug: false }
};
var Logger = ({ Type = "DEFAULT", Message, Event, Metadata, Limited, Hidden }) => {
  const { ConsoleMessages } = Bootstrap.Settings.DeveloperSettings;
  const { DebugMessages, DebugWorkerThreads, DebugMinimumTime, DebugFilter } = Bootstrap.Settings.DeveloperSettings.DebugSettings;
  const cType = ENUM_LOGS_TYPES[Type] ?? ENUM_LOGS_TYPES.DEFAULT;
  const cFullMessage = `${Message}`;
  const cCleanMessage = String(Message)?.replace(/\x1b\[[0-9;]*m/g, ``);
  const cEvent = Event ?? (cType.Debug ? `debug` : `log`);
  if (Limited) {
    const cTimeout = SetTimeoutAction({ Identifier: `Logger-${Event}`, AddTime: true, Max: 1, Interval: 1 });
    if (cTimeout) return;
  }
  if (!import_worker_threads.isMainThread) {
    const cThreadName = process.env.WORKER_NAME ?? `worker:thread:0`;
    cType.Debug ? import_worker_threads.parentPort?.postMessage({ type: `main:thread:logger`, payload: { Type, Message: `[${cThreadName}] ${Message}`, Event, Metadata, Limited, Hidden } }) : null;
    Hidden ? import_worker_threads.parentPort?.postMessage({ type: `main:thread:logger`, payload: { Type, Message, Event, Metadata, Limited, Hidden } }) : null;
    return;
  }
  if (DebugMessages && cType.Debug) {
    const cDebugMatch = cCleanMessage.match(/\[(\d+(?:\.\d+)?)ms\]/);
    const cDebugWorkerThread = cCleanMessage.match(/\[worker:thread(?:[:\]])/);
    const cWhitelistedDebug = GetWildcard({ Reference: cCleanMessage, Wildcards: DebugFilter });
    if (cDebugWorkerThread && !DebugWorkerThreads) {
      return;
    }
    if (cDebugMatch && parseFloat(cDebugMatch[1]) <= DebugMinimumTime) {
      return;
    }
    if (!cWhitelistedDebug && DebugFilter.length > 0) {
      return;
    }
    cDebugWorkerThread ? console.log(`[${cType.Title}] ${cFullMessage}`) : console.log(`[${cType.Title}] [main:thread] ${cFullMessage}`);
    return;
  }
  Bootstrap.Listener.emit(cEvent, { Message: cCleanMessage, Headers: Metadata });
  Bootstrap.Listener.emit(`*`, { Event: cEvent, Message: cCleanMessage, Metadata });
  if (!cType.Debug && ConsoleMessages && !Hidden) {
    const cTime = (/* @__PURE__ */ new Date()).toISOString().replace(`T`, ` `).replace(`Z`, ``);
    console.log(`[${cTime}] [${cType.Title}] ${cFullMessage}`);
  }
};

// src/components/classes/debug-timer.ts
var DebugTimer = class _DebugTimer {
  constructor(title = `Unknown Debug Timer`) {
    this.tick = performance.now();
    this.message = title;
  }
  async onDebuggingFinish() {
    await Promise.resolve(
      Logger({
        Type: `DEBUG`,
        Message: `[${(Math.round((performance.now() - this.tick) * 100) / 100).toFixed(1)}ms] ${this.message}`
      })
    );
  }
  [Symbol.dispose]() {
    void this.onDebuggingFinish();
  }
  static wrap(Title, fn) {
    return async (...args) => {
      const cTimer = new _DebugTimer(Title);
      try {
        return await fn(...args);
      } finally {
        await cTimer.onDebuggingFinish();
      }
    };
  }
};

// src/components/database/initialize-database.ts
var import_node_fs = require("node:fs");
var import_node_path2 = require("node:path");
var import_better_sqlite3 = __toESM(require("better-sqlite3"));
var InitializeDatabase = async () => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`InitializeDatabase`));
    const { Database } = Bootstrap.Settings;
    if (!(0, import_node_fs.existsSync)(Database)) {
      (0, import_node_fs.mkdirSync)((0, import_node_path2.dirname)(Database), { recursive: true });
      Logger({ Message: ENUM_STRINGS.DATABASE.CREATED + ` -> ${Database}` });
    }
    Bootstrap.Database = new import_better_sqlite3.default(Database);
    Bootstrap.Database.pragma("journal_mode = WAL");
    Bootstrap.Database.pragma("synchronous = NORMAL");
    Bootstrap.Database.pragma("cache_size = -20000");
    Bootstrap.Database.pragma("busy_timeout = 5000");
    Logger({ Message: ENUM_STRINGS.DATABASE.CONNECTED + ` -> ${Database}` });
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// src/components/database/execute-query.ts
var ExecuteQuery = ({ Query, Parameters }) => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`ExecuteQuery:${Query}`));
    try {
      if (!Bootstrap?.Database) {
        Logger({ Type: `ERROR`, Message: ENUM_STRINGS.DATABASE.NOT_INITIALIZED });
        return [];
      }
      const cParameters = Array.isArray(Parameters) ? Parameters : [];
      const cStatement = Bootstrap?.Database?.prepare(Query);
      return /^\s*select/i.test(Query) ? cStatement?.all(...cParameters) : cStatement?.run(...cParameters);
    } catch (error) {
      throw new Error(`${ENUM_STRINGS.DATABASE.QUERY_FAILED}: ${Query}
${Parameters}
Error: ${error}`);
    }
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// src/enums/ingestion/parsing/legacy-awips.enum.ts
var ENUM_LEGACY_AWIPS = {
  ABV: `Rawinsonde Data Above 100 Millibars`,
  ADA: `Alarm Alert Administrative Message`,
  ADM: `Alert Administrative Message`,
  ADR: `NWS Administrative Message`,
  ADV: `Space Environment Advisory`,
  AFD: `Area Forecast Discussion`,
  AFM: `Area Forecast Matrices`,
  AFP: `Area Forecast Product`,
  AFW: `Fire Weather Matrix`,
  AGF: `Agricultural Forecast`,
  AGO: `Agricultural Observations`,
  ALT: `Space Environment Alert`,
  AQA: `Air Quality Alert`,
  AQI: `Air Quality Index Statement`,
  ASA: `Air Stagnation Advisory`,
  AVA: `Avalanche Watch`,
  AVG: `Avalanche Weather Guidance`,
  AVW: `Avalanche Warning`,
  AWO: `Area Weather Outlook`,
  AWS: `Area Weather Summary`,
  AWU: `Area Weather Update`,
  AWW: `Airport Weather Warning`,
  BLU: `Blue Alert`,
  BOY: `Buoy Report`,
  BRG: `Coast Guard Observations`,
  BRT: `Hourly Roundup for Weather Radio`,
  CAE: `Child Abduction Emergency`,
  CCF: `Coded City Forecast`,
  CDW: `Civil Danger Warning`,
  CEM: `Civil Emergency Message`,
  CF6: `Monthly Daily Climate Data`,
  CFP: `Convective Forecast Product`,
  CFW: `Coastal Flood Warnings, Watches, and Statements`,
  CGR: `Coast Guard Surface Report`,
  CHG: `Computer Hurricane Guidance`,
  CLA: `Climatological Report Annual`,
  CLI: `Climatological Report Daily`,
  CLM: `Climatological Report Monthly`,
  CLQ: `Climatological Report Quarterly`,
  CLS: `Climatological Report Seasonal`,
  CLT: `Climate Report`,
  TST: `Test Product`,
  CMM: `Coded Climatological Monthly Means`,
  COD: `Coded Analysis and Forecasts`,
  CPF: `Great Lakes Port Forecast`,
  CUR: `Space Environment Products Routine`,
  CWA: `Center Weather Advisory`,
  CWF: `Coastal Waters Forecast`,
  CWS: `Center Weather Statement`,
  DAY: `Space Environment Product Daily`,
  DDO: `Daily Dispersion Outlook`,
  DGT: `Drought Information Statement`,
  DMO: `Practice Demo Warning`,
  DSA: `Unnumbered Depression Advisory`,
  DSM: `ASOS Daily Summary`,
  DSW: `Dust Storm Warning`,
  EFP: `Extended Forecast (3 to 5 Day)`,
  EOL: `Six to Ten Day Weather Outlook (Local)`,
  EQI: `Tsunami Bulletin`,
  EQR: `Earthquake Report`,
  EQW: `Earthquake Warning`,
  ESF: `Flood Potential Outlook`,
  ESG: `Extended Streamflow Guidance`,
  ESP: `Extended Streamflow Prediction`,
  ESS: `Water Supply Outlook`,
  EVI: `Evacuation Immediate`,
  EWW: `Extreme Wind Warning`,
  FA0: `Aviation Area Forecast (Pacific)`,
  FA1: `Aviation Area Forecast (Northeast)`,
  FA2: `Aviation Area Forecast (Southeast)`,
  FA3: `Aviation Area Forecast (North Central)`,
  FA4: `Aviation Area Forecast (South Central)`,
  FA5: `Aviation Area Forecast (Rocky Mountains)`,
  FA6: `Aviation Area Forecast (West Coast)`,
  FA7: `Aviation Area Forecast (Juneau, AK)`,
  FA8: `Aviation Area Forecast (Anchorage, AK)`,
  FA9: `Aviation Area Forecast (Fairbanks, AK)`,
  FD0: `Winds Aloft Forecast (24-Hour High Altitude)`,
  FD1: `Winds Aloft Forecast (6-Hour)`,
  FD2: `Winds Aloft Forecast (12-Hour)`,
  FD3: `Winds Aloft Forecast (24-Hour)`,
  FD4: `Winds Aloft Forecast`,
  FD5: `Winds Aloft Forecast`,
  FD6: `Winds Aloft Forecast`,
  FD7: `Winds Aloft Forecast`,
  FD8: `Winds Aloft Forecast (6-Hour High Altitude)`,
  FD9: `Winds Aloft Forecast (12-Hour High Altitude)`,
  FDI: `Fire Danger Indices`,
  FFA: `Flash Flood Watch`,
  FFG: `Mesoscale Precipitation Discussion`,
  FFP: `Forecast Product`,
  FFH: `Headwater Guidance`,
  FFS: `Flash Flood Statement`,
  FFW: `Flash Flood Warning`,
  FLN: `National Flood Summary`,
  FLS: `Flood Statement`,
  FLW: `Flood Warning`,
  FOF: `Upper Wind Fallout Forecast`,
  FRW: `Fire Warning`,
  FSH: `Marine Fisheries Service Message`,
  FTM: `Radar Outage Notification`,
  FTP: `Temp POP Guidance`,
  FWA: `Fire Weather Administrative Message`,
  FWD: `Fire Weather Outlook Discussion`,
  FWF: `Fire Weather Forecast`,
  FWL: `Land Management Forecast`,
  FWM: `Miscellaneous Fire Weather Product`,
  FWN: `Fire Weather Notification`,
  FWO: `Fire Weather Observation`,
  FWS: `Fire Weather Spot Forecast`,
  FZL: `Freezing Level Data`,
  GLF: `Great Lakes Forecast`,
  GLS: `Great Lakes Storm Summary`,
  GRE: `Green`,
  HD1: `RFC QPF Data Product`,
  HD2: `RFC QPF Data Product`,
  HD3: `RFC QPF Data Product`,
  HD4: `RFC QPF Data Product`,
  HD7: `RFC QPF Data Product`,
  HD8: `RFC QPF Data Product`,
  HD9: `RFC QPF Data Product`,
  HLS: `Hurricane Local Statement`,
  HMD: `Hydrometeorological Discussion`,
  HML: `River Gauge Data`,
  HMW: `Hazardous Materials Warning`,
  HP1: `RFC QPF Verification Product`,
  HP2: `RFC QPF Verification Product`,
  HP3: `RFC QPF Verification Product`,
  HP4: `RFC QPF Verification Product`,
  HP5: `RFC QPF Verification Product`,
  HP6: `RFC QPF Verification Product`,
  HP7: `RFC QPF Verification Product`,
  HP8: `RFC QPF Verification Product`,
  HRR: `Weather Roundup`,
  HSF: `High Seas Forecast`,
  HWO: `Hazardous Weather Outlook`,
  HWR: `Hourly Weather Roundup`,
  HYD: `Daily Hydrometeorological Products`,
  HYM: `Monthly Hydrometeorological Product`,
  ICE: `Ice Forecast`,
  IDM: `Ice Drift Vectors`,
  INI: `Administrative Message`,
  IOB: `Ice Observation`,
  KPA: `Keep Alive Message`,
  LAE: `Local Area Emergency`,
  LCD: `Preliminary Local Climatological Data`,
  LCO: `Local Cooperative Observation`,
  LEW: `Law Enforcement Warning`,
  LFP: `Local Forecast`,
  LKE: `Lake Stages`,
  LLS: `Low Level Sounding`,
  LOW: `Low Temperatures`,
  LSR: `Local Storm Report`,
  LTG: `Lightning Data`,
  MAN: `Rawinsonde Mandatory Levels`,
  MAP: `Mean Areal Precipitation`,
  MAW: `Amended Marine Forecast`,
  MFM: `Marine Forecast Matrix`,
  MIM: `Marine Interpretation Message`,
  MIS: `Miscellaneous Local Product`,
  MOB: `Marine Observations`,
  MON: `Space Environment Product Monthly`,
  MRP: `Marine Product Techniques Development`,
  MSM: `ASOS Monthly Summary Message`,
  MTR: `METAR Observation`,
  MTT: `METAR Test Message`,
  MVF: `Marine Verification Coded Message`,
  MWS: `Marine Weather Statement`,
  MWW: `Marine Weather Message`,
  NOU: `Weather Reconnaissance Flights`,
  NOW: `Short-Term Forecast`,
  NOX: `Data Management Message`,
  NPW: `Non-Precipitation Warning`,
  NSH: `Nearshore Marine Forecast`,
  NUW: `Nuclear Power Plant Warning`,
  NWR: `NOAA Weather Radio Forecast`,
  OAV: `Other Aviation Products`,
  OBS: `Observations`,
  OFA: `Offshore Aviation Forecast`,
  OFF: `Offshore Forecast`,
  OMR: `Other Marine Products`,
  OPU: `Other Public Products`,
  OSO: `Other Surface Observations`,
  OSW: `Ocean Surface Winds`,
  OUA: `Other Upper Air Data`,
  OZF: `Zone Forecast`,
  PFM: `Point Forecast Matrices`,
  PFW: `Fire Weather Point Forecast Matrices`,
  PLS: `Plain Language Ship Report`,
  PMD: `Prognostic Meteorological Discussion`,
  PNS: `Public Information Statement`,
  POE: `Probability of Exceedance`,
  PRB: `Heat Index Forecast Tables`,
  PRC: `Pilot Report Collective`,
  PRE: `Preliminary Forecasts`,
  PSH: `Post-Storm Hurricane Report`,
  PTS: `Probabilistic Outlook Points`,
  AAG: `Aviation Area Forecast`,
  PWO: `Public Severe Weather Outlook`,
  PWS: `Tropical Cyclone Probabilities`,
  QPF: `Quantitative Precipitation Forecast`,
  QPS: `Quantitative Precipitation Statement`,
  RDF: `Revised Digital Forecast`,
  REC: `Recreational Report`,
  RER: `Record Report`,
  RET: `EAS Activation Request`,
  RFD: `Rangeland Fire Danger Forecast`,
  RFI: `RFI Observation`,
  RFR: `Route Forecast`,
  RFW: `Red Flag Warning`,
  RHW: `Radiological Hazard Warning`,
  RMT: `Required Monthly Test`,
  RNS: `Rain Information Statement`,
  RR1: `Hydro-Met Data Report Part 1`,
  RR2: `Hydro-Met Data Report Part 2`,
  RR3: `Hydro-Met Data Report Part 3`,
  RR4: `Hydro-Met Data Report Part 4`,
  RR5: `Hydro-Met Data Report Part 5`,
  RR6: `Hydro-Met Data Report Part 6`,
  RR7: `Hydro-Met Data Report Part 7`,
  RR8: `Hydro-Met Data Report Part 8`,
  RR9: `Hydro-Met Data Report Part 9`,
  RRA: `Automated Hydrologic Observation Report`,
  RRM: `Miscellaneous Hydrologic Data`,
  RRS: `HADS Data`,
  RRY: `ASOS Hourly Test Message`,
  RSD: `Daily SNOTEL Data`,
  RSM: `Monthly SNOTEL Data`,
  RTP: `Regional Temperature and Precipitation Table`,
  RVA: `River Summary`,
  RVD: `Daily River Forecast`,
  RVF: `River Forecast`,
  RVI: `River Ice Statement`,
  RVM: `Miscellaneous River Product`,
  RVR: `River Recreation Statement`,
  RVS: `River Statement`,
  RWR: `Regional Weather Roundup`,
  RWS: `Regional Weather Summary`,
  RWT: `Required Weekly Test`,
  SAB: `Special Avalanche Bulletin`,
  SAF: `Agricultural Weather Forecast`,
  SAG: `Snow Avalanche Guidance`,
  SAT: `APT Prediction`,
  SAW: `Preliminary Notice of Watch`,
  SCC: `Storm Summary`,
  SCD: `Supplementary Climatological Data`,
  SCN: `Soil Climate Analysis Network`,
  SCP: `Satellite Cloud Product`,
  SCS: `Selected Cities Summary`,
  SDO: `Supplementary Data Observation`,
  SDS: `Special Dispersion Statement`,
  SEL: `Severe Local Storm Watch`,
  SEV: `SPC Watch Point Information`,
  SFP: `State Forecast`,
  SFT: `Tabular State Forecast`,
  SGL: `Rawinsonde Significant Levels`,
  SHP: `Surface Ship Report`,
  SIG: `International SIGMET`,
  SIM: `Satellite Interpretation Message`,
  SLS: `Severe Local Storm Outline`,
  SMF: `Smoke Management Weather Forecast`,
  SMW: `Special Marine Warning`,
  SOO: `Science Operations Officer Product`,
  SPE: `Satellite Precipitation Estimates`,
  SPF: `Storm Strike Probability Bulletin`,
  SPS: `Special Weather Statement`,
  SPW: `Shelter in Place Warning`,
  SQW: `Snow Squall Warning`,
  SRD: `Surf Discussion`,
  SRF: `Surf Forecast`,
  SRG: `Soaring Guidance`,
  SSM: `Synoptic Surface Observation`,
  STA: `Weather Statistical Summary`,
  STD: `Satellite Tropical Disturbance Summary`,
  STO: `Road Condition Report`,
  STP: `State Temperature and Precipitation Table`,
  STQ: `Spot Forecast Request`,
  SUM: `Space Weather Message`,
  SVR: `Severe Thunderstorm Warning`,
  SVS: `Severe Weather Statement`,
  SWOMCD: `Mesoscale Discussion`,
  SWODY1: `Storm Prediction Center Day 1 Outlook`,
  SWODY2: `Storm Prediction Center Day 2 Outlook`,
  SWODY3: `Storm Prediction Center Day 3 Outlook`,
  SWOD48: `Storm Prediction Center Day 4 to 8 Outlook`,
  SWS: `State Weather Summary`,
  SYN: `Regional Weather Synopsis`,
  TAF: `Terminal Aerodrome Forecast`,
  TAP: `Terminal Alerting Products`,
  TAV: `Travelers Forecast Table`,
  TCA: `Tropical Cyclone Advisory`,
  TCD: `Tropical Cyclone Discussion`,
  TCE: `Tropical Cyclone Position Estimate`,
  TCM: `Tropical Cyclone Marine Aviation Advisory`,
  TCP: `Tropical Cyclone Advisory`,
  TCS: `Satellite Tropical Cyclone Summary`,
  TCU: `Tropical Cyclone Update`,
  TCV: `Tropical Cyclone Break Points`,
  TIB: `Tsunami Bulletin`,
  TID: `Tide Report`,
  TMA: `Tsunami Tide Seismic Acknowledgement`,
  TOE: `Telephone Outage Emergency`,
  TOR: `Tornado Warning`,
  TPT: `Temperature Precipitation Table`,
  TSU: `Tsunami Information Statement`,
  TUV: `Ultraviolet Index`,
  TVL: `Travelers Forecast`,
  TWB: `Transcribed Weather Broadcast`,
  TWD: `Tropical Weather Discussion`,
  TWO: `Tropical Weather Outlook`,
  TWS: `Tropical Weather Summary`,
  URN: `Aircraft Reconnaissance`,
  UVI: `Ultraviolet Index`,
  VAA: `Volcanic Activity Advisory`,
  VER: `Forecast Verification Statistics`,
  VFT: `TAF Verification Product`,
  VOW: `Volcano Warning`,
  WA0: `AIRMET Pacific`,
  WA1: `AIRMET Northeast`,
  WA2: `AIRMET Southeast`,
  WA3: `AIRMET North Central`,
  WA4: `AIRMET South Central`,
  WA5: `AIRMET Rocky Mountains`,
  WA6: `AIRMET West Coast`,
  WA7: `AIRMET Juneau, AK`,
  WA8: `AIRMET Anchorage, AK`,
  WA9: `AIRMET Fairbanks, AK`,
  WAR: `Space Environment Warning`,
  WAT: `Space Environment Watch`,
  WCN: `Weather Watch Clearance Notification`,
  WCR: `Weekly Weather and Crop Report`,
  WDA: `Weekly Data for Agriculture`,
  WDU: `Warning Decision Update`,
  WEK: `Space Environment Product Weekly`,
  WOU: `Watch Outline Update`,
  WS1: `SIGMET Northeast`,
  WS2: `SIGMET Southeast`,
  WS3: `SIGMET North Central`,
  WS4: `SIGMET South Central`,
  WS5: `SIGMET Rocky Mountains`,
  WS6: `SIGMET West Coast`,
  WST: `Tropical Cyclone SIGMET`,
  WSV: `Volcanic Activity SIGMET`,
  WSW: `Winter Weather Warning`,
  WWA: `Watch Status Report`,
  WWP: `Watch Probabilities`,
  ZFP: `Zone Forecast Product`,
  FHMSUM: `Meteorological Observations`,
  FOPNW: `National Flood Outlook`,
  TSTHEB: `Redundant Test Message`,
  "3HRCON": `3-Hour Convective Outlook`
};

// src/components/events/building/get-stanza-type.ts
var GetStanzaType = ({ Attributes }) => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`GetStanzaType`));
    if (!Attributes.awipsid) {
      return {
        LegacyAWIPS: Attributes.awipsid,
        ID: Attributes.awipsid,
        Product: null,
        Discovered: false
      };
    }
    for (const [cPrefix, cName] of Object.entries(ENUM_LEGACY_AWIPS)) {
      if (Attributes.awipsid.startsWith(cPrefix)) {
        return { LegacyAWIPS: Attributes.awipsid, Product: cName, ID: cPrefix, Discovered: true };
      }
    }
    return { LegacyAWIPS: Attributes.awipsid, Product: Attributes.awipsid, ID: Attributes.awipsid, Discovered: false };
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// src/workers/ingest-cached-stanzas.worker.ts
async function ingest_cached_stanzas_worker_default({ MaxStartupStanzas, Settings }) {
  var _stack = [];
  try {
    process.env.WORKER_NAME = `worker:thread:${Math.floor(Math.random() * 1e5)}`;
    const _ = __using(_stack, new DebugTimer(`ParentWorker:IngestCachedStanzas`));
    Settings ? Bootstrap.Settings = Settings : null;
    try {
      await InitializeDatabase();
      const cStanzas = [];
      const cCache = await ExecuteQuery({ Query: ENUM_STRINGS.DB_STRINGS.QUERIES.GET_STANZAS, Parameters: [MaxStartupStanzas] });
      for (const cStanza of cCache) {
        const { Stanza } = cStanza;
        const { Message, Attributes, Metadata } = JSON.parse(Stanza);
        const StanzaInformation = GetStanzaType({ Attributes });
        cStanzas.push({ Message, Attributes, Metadata, StanzaInformation });
      }
      return cStanzas;
    } finally {
      setTimeout(() => process.exit(0), 10).unref();
    }
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
}
