"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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

// src/workers/node-tracking.worker.ts
var node_tracking_worker_exports = {};
__export(node_tracking_worker_exports, {
  default: () => node_tracking_worker_default
});
module.exports = __toCommonJS(node_tracking_worker_exports);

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

// src/components/geometry/get-normalized-geometry.ts
var GetNormalizedGeometry = ({ Geometry }) => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`GetNormalizedGeometry`));
    return Geometry.type === "Polygon" && typeof Geometry.coordinates?.[0]?.[0] === "number" ? { ...Geometry, coordinates: [Geometry.coordinates] } : Geometry;
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// node_modules/.pnpm/@turf+helpers@7.4.0/node_modules/@turf/helpers/dist/esm/index.js
var earthRadius = 63710088e-1;
var factors = {
  centimeters: earthRadius * 100,
  centimetres: earthRadius * 100,
  cm: earthRadius * 100,
  degrees: 360 / (2 * Math.PI),
  deg: 360 / (2 * Math.PI),
  feet: earthRadius * 3.28084,
  ft: earthRadius * 3.28084,
  inches: earthRadius * 39.37,
  in: earthRadius * 39.37,
  kilometers: earthRadius / 1e3,
  kilometres: earthRadius / 1e3,
  km: earthRadius / 1e3,
  meters: earthRadius,
  metres: earthRadius,
  m: earthRadius,
  miles: earthRadius / 1609.344,
  mi: earthRadius / 1609.344,
  millimeters: earthRadius * 1e3,
  millimetres: earthRadius * 1e3,
  mm: earthRadius * 1e3,
  nauticalmiles: earthRadius / 1852,
  nmi: earthRadius / 1852,
  radians: 1,
  rad: 1,
  yards: earthRadius * 1.0936,
  yd: earthRadius * 1.0936
};
function feature(geom, properties, options = {}) {
  const feat = { type: "Feature" };
  if (options.id === 0 || options.id) {
    feat.id = options.id;
  }
  if (options.bbox) {
    feat.bbox = options.bbox;
  }
  feat.properties = properties || {};
  feat.geometry = geom;
  return feat;
}
function point(coordinates, properties, options = {}) {
  if (!coordinates) {
    throw new Error("coordinates is required");
  }
  if (!Array.isArray(coordinates)) {
    throw new Error("coordinates must be an Array");
  }
  if (coordinates.length < 2) {
    throw new Error("coordinates must be at least 2 numbers long");
  }
  if (!isNumber(coordinates[0]) || !isNumber(coordinates[1])) {
    throw new Error("coordinates must contain numbers");
  }
  const geom = {
    type: "Point",
    coordinates
  };
  return feature(geom, properties, options);
}
function lineString(coordinates, properties, options = {}) {
  if (coordinates.length < 2) {
    throw new Error("coordinates must be an array of two or more positions");
  }
  const geom = {
    type: "LineString",
    coordinates
  };
  return feature(geom, properties, options);
}
function featureCollection(features, options = {}) {
  const fc = { type: "FeatureCollection" };
  if (options.id) {
    fc.id = options.id;
  }
  if (options.bbox) {
    fc.bbox = options.bbox;
  }
  fc.features = features;
  return fc;
}
function multiLineString(coordinates, properties, options = {}) {
  const geom = {
    type: "MultiLineString",
    coordinates
  };
  return feature(geom, properties, options);
}
function radiansToLength(radians, units = "kilometers") {
  const factor = factors[units];
  if (!factor) {
    throw new Error(units + " units is invalid");
  }
  return radians * factor;
}
function radiansToDegrees(radians) {
  const normalisedRadians = radians % (2 * Math.PI);
  return normalisedRadians * 180 / Math.PI;
}
function degreesToRadians(degrees) {
  const normalisedDegrees = degrees % 360;
  return normalisedDegrees * Math.PI / 180;
}
function isNumber(num) {
  return !isNaN(num) && num !== null && !Array.isArray(num);
}

// node_modules/.pnpm/@turf+invariant@7.4.0/node_modules/@turf/invariant/dist/esm/index.js
function getCoord(coord) {
  if (!coord) {
    throw new Error("coord is required");
  }
  if (!Array.isArray(coord)) {
    if (coord.type === "Feature" && coord.geometry !== null && coord.geometry.type === "Point") {
      return [...coord.geometry.coordinates];
    }
    if (coord.type === "Point") {
      return [...coord.coordinates];
    }
  }
  if (Array.isArray(coord) && coord.length >= 2 && !Array.isArray(coord[0]) && !Array.isArray(coord[1])) {
    return [...coord];
  }
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function getCoords(coords) {
  if (Array.isArray(coords)) {
    return coords;
  }
  if (coords.type === "Feature") {
    if (coords.geometry !== null) {
      return coords.geometry.coordinates;
    }
  } else {
    if (coords.coordinates) {
      return coords.coordinates;
    }
  }
  throw new Error(
    "coords must be GeoJSON Feature, Geometry Object or an Array"
  );
}
function getGeom(geojson) {
  if (geojson.type === "Feature") {
    return geojson.geometry;
  }
  return geojson;
}

// node_modules/.pnpm/@turf+distance@7.4.0/node_modules/@turf/distance/dist/esm/index.js
function distance(from, to, options = {}) {
  var coordinates1 = getCoord(from);
  var coordinates2 = getCoord(to);
  var dLat = degreesToRadians(coordinates2[1] - coordinates1[1]);
  var dLon = degreesToRadians(coordinates2[0] - coordinates1[0]);
  var lat1 = degreesToRadians(coordinates1[1]);
  var lat2 = degreesToRadians(coordinates2[1]);
  var a = Math.pow(Math.sin(dLat / 2), 2) + Math.pow(Math.sin(dLon / 2), 2) * Math.cos(lat1) * Math.cos(lat2);
  return radiansToLength(
    2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)),
    options.units
  );
}

// node_modules/.pnpm/@turf+meta@7.4.0/node_modules/@turf/meta/dist/esm/index.js
function geomEach(geojson, callback) {
  var i, j, g, geometry, stopG, geometryMaybeCollection, isGeometryCollection, featureProperties, featureBBox, featureId, featureIndex = 0, isFeatureCollection = geojson.type === "FeatureCollection", isFeature = geojson.type === "Feature", stop = isFeatureCollection ? geojson.features.length : 1;
  for (i = 0; i < stop; i++) {
    geometryMaybeCollection = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].geometry
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.geometry
    ) : geojson;
    featureProperties = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].properties
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.properties
    ) : {};
    featureBBox = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].bbox
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.bbox
    ) : void 0;
    featureId = isFeatureCollection ? (
      // @ts-expect-error: Known type conflict
      geojson.features[i].id
    ) : isFeature ? (
      // @ts-expect-error: Known type conflict
      geojson.id
    ) : void 0;
    isGeometryCollection = geometryMaybeCollection ? geometryMaybeCollection.type === "GeometryCollection" : false;
    stopG = isGeometryCollection ? geometryMaybeCollection.geometries.length : 1;
    for (g = 0; g < stopG; g++) {
      geometry = isGeometryCollection ? geometryMaybeCollection.geometries[g] : geometryMaybeCollection;
      if (geometry === null) {
        if (
          // @ts-expect-error: Known type conflict
          callback(
            // @ts-expect-error: Known type conflict
            null,
            featureIndex,
            featureProperties,
            featureBBox,
            featureId
          ) === false
        )
          return false;
        continue;
      }
      switch (geometry.type) {
        case "Point":
        case "LineString":
        case "MultiPoint":
        case "Polygon":
        case "MultiLineString":
        case "MultiPolygon": {
          if (
            // @ts-expect-error: Known type conflict
            callback(
              geometry,
              featureIndex,
              featureProperties,
              featureBBox,
              featureId
            ) === false
          )
            return false;
          break;
        }
        case "GeometryCollection": {
          for (j = 0; j < geometry.geometries.length; j++) {
            if (
              // @ts-expect-error: Known type conflict
              callback(
                geometry.geometries[j],
                featureIndex,
                featureProperties,
                featureBBox,
                featureId
              ) === false
            )
              return false;
          }
          break;
        }
        default:
          throw new Error("Unknown Geometry Type");
      }
    }
    featureIndex++;
  }
}
function flattenEach(geojson, callback) {
  geomEach(geojson, function(geometry, featureIndex, properties, bbox, id) {
    var type = geometry === null ? null : geometry.type;
    switch (type) {
      case null:
      case "Point":
      case "LineString":
      case "Polygon":
        if (
          // @ts-expect-error: Known type conflict
          callback(
            feature(geometry, properties, { bbox, id }),
            featureIndex,
            0
          ) === false
        )
          return false;
        return;
    }
    var geomType;
    switch (type) {
      case "MultiPoint":
        geomType = "Point";
        break;
      case "MultiLineString":
        geomType = "LineString";
        break;
      case "MultiPolygon":
        geomType = "Polygon";
        break;
    }
    for (
      var multiFeatureIndex = 0;
      // @ts-expect-error: Known type conflict
      multiFeatureIndex < geometry.coordinates.length;
      multiFeatureIndex++
    ) {
      var coordinate = geometry.coordinates[multiFeatureIndex];
      var geom = {
        type: geomType,
        coordinates: coordinate
      };
      if (
        // @ts-expect-error: Known type conflict
        callback(feature(geom, properties), featureIndex, multiFeatureIndex) === false
      )
        return false;
    }
  });
}

// node_modules/.pnpm/robust-predicates@3.0.3/node_modules/robust-predicates/esm/util.js
var epsilon = 11102230246251565e-32;
var splitter = 134217729;
var resulterrbound = (3 + 8 * epsilon) * epsilon;
function sum(elen, e, flen, f, h) {
  let Q, Qnew, hh, bvirt;
  let enow = e[0];
  let fnow = f[0];
  let eindex = 0;
  let findex = 0;
  if (fnow > enow === fnow > -enow) {
    Q = enow;
    enow = e[++eindex];
  } else {
    Q = fnow;
    fnow = f[++findex];
  }
  let hindex = 0;
  if (eindex < elen && findex < flen) {
    if (fnow > enow === fnow > -enow) {
      Qnew = enow + Q;
      hh = Q - (Qnew - enow);
      enow = e[++eindex];
    } else {
      Qnew = fnow + Q;
      hh = Q - (Qnew - fnow);
      fnow = f[++findex];
    }
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
    while (eindex < elen && findex < flen) {
      if (fnow > enow === fnow > -enow) {
        Qnew = Q + enow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (enow - bvirt);
        enow = e[++eindex];
      } else {
        Qnew = Q + fnow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (fnow - bvirt);
        fnow = f[++findex];
      }
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
    }
  }
  while (eindex < elen) {
    Qnew = Q + enow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (enow - bvirt);
    enow = e[++eindex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  while (findex < flen) {
    Qnew = Q + fnow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (fnow - bvirt);
    fnow = f[++findex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  if (Q !== 0 || hindex === 0) {
    h[hindex++] = Q;
  }
  return hindex;
}
function estimate(elen, e) {
  let Q = e[0];
  for (let i = 1; i < elen; i++) Q += e[i];
  return Q;
}
function vec(n) {
  return new Float64Array(n);
}

// node_modules/.pnpm/robust-predicates@3.0.3/node_modules/robust-predicates/esm/orient2d.js
var ccwerrboundA = (3 + 16 * epsilon) * epsilon;
var ccwerrboundB = (2 + 12 * epsilon) * epsilon;
var ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
var B = vec(4);
var C1 = vec(8);
var C2 = vec(12);
var D = vec(16);
var u = vec(4);
function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
  let acxtail, acytail, bcxtail, bcytail;
  let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u32;
  const acx = ax - cx;
  const bcx = bx - cx;
  const acy = ay - cy;
  const bcy = by - cy;
  s1 = acx * bcy;
  c = splitter * acx;
  ahi = c - (c - acx);
  alo = acx - ahi;
  c = splitter * bcy;
  bhi = c - (c - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcx;
  c = splitter * acy;
  ahi = c - (c - acy);
  alo = acy - ahi;
  c = splitter * bcx;
  bhi = c - (c - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  B[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  B[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  B[2] = _j - (u32 - bvirt) + (_i - bvirt);
  B[3] = u32;
  let det = estimate(4, B);
  let errbound = ccwerrboundB * detsum;
  if (det >= errbound || -det >= errbound) {
    return det;
  }
  bvirt = ax - acx;
  acxtail = ax - (acx + bvirt) + (bvirt - cx);
  bvirt = bx - bcx;
  bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
  bvirt = ay - acy;
  acytail = ay - (acy + bvirt) + (bvirt - cy);
  bvirt = by - bcy;
  bcytail = by - (bcy + bvirt) + (bvirt - cy);
  if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
    return det;
  }
  errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
  det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
  if (det >= errbound || -det >= errbound) return det;
  s1 = acxtail * bcy;
  c = splitter * acxtail;
  ahi = c - (c - acxtail);
  alo = acxtail - ahi;
  c = splitter * bcy;
  bhi = c - (c - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcx;
  c = splitter * acytail;
  ahi = c - (c - acytail);
  alo = acytail - ahi;
  c = splitter * bcx;
  bhi = c - (c - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const C1len = sum(4, B, 4, u, C1);
  s1 = acx * bcytail;
  c = splitter * acx;
  ahi = c - (c - acx);
  alo = acx - ahi;
  c = splitter * bcytail;
  bhi = c - (c - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcxtail;
  c = splitter * acy;
  ahi = c - (c - acy);
  alo = acy - ahi;
  c = splitter * bcxtail;
  bhi = c - (c - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const C2len = sum(C1len, C1, 4, u, C2);
  s1 = acxtail * bcytail;
  c = splitter * acxtail;
  ahi = c - (c - acxtail);
  alo = acxtail - ahi;
  c = splitter * bcytail;
  bhi = c - (c - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcxtail;
  c = splitter * acytail;
  ahi = c - (c - acytail);
  alo = acytail - ahi;
  c = splitter * bcxtail;
  bhi = c - (c - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u[3] = u32;
  const Dlen = sum(C2len, C2, 4, u, D);
  return D[Dlen - 1];
}
function orient2d(ax, ay, bx, by, cx, cy) {
  const detleft = (ay - cy) * (bx - cx);
  const detright = (ax - cx) * (by - cy);
  const det = detleft - detright;
  const detsum = Math.abs(detleft + detright);
  if (Math.abs(det) >= ccwerrboundA * detsum) return det;
  return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
}

// node_modules/.pnpm/robust-predicates@3.0.3/node_modules/robust-predicates/esm/orient3d.js
var o3derrboundA = (7 + 56 * epsilon) * epsilon;
var o3derrboundB = (3 + 28 * epsilon) * epsilon;
var o3derrboundC = (26 + 288 * epsilon) * epsilon * epsilon;
var bc = vec(4);
var ca = vec(4);
var ab = vec(4);
var at_b = vec(4);
var at_c = vec(4);
var bt_c = vec(4);
var bt_a = vec(4);
var ct_a = vec(4);
var ct_b = vec(4);
var bct = vec(8);
var cat = vec(8);
var abt = vec(8);
var u2 = vec(4);
var _8 = vec(8);
var _8b = vec(8);
var _16 = vec(16);
var _12 = vec(12);
var fin = vec(192);
var fin2 = vec(192);

// node_modules/.pnpm/robust-predicates@3.0.3/node_modules/robust-predicates/esm/incircle.js
var iccerrboundA = (10 + 96 * epsilon) * epsilon;
var iccerrboundB = (4 + 48 * epsilon) * epsilon;
var iccerrboundC = (44 + 576 * epsilon) * epsilon * epsilon;
var bc2 = vec(4);
var ca2 = vec(4);
var ab2 = vec(4);
var aa = vec(4);
var bb = vec(4);
var cc = vec(4);
var u3 = vec(4);
var v = vec(4);
var axtbc = vec(8);
var aytbc = vec(8);
var bxtca = vec(8);
var bytca = vec(8);
var cxtab = vec(8);
var cytab = vec(8);
var abt2 = vec(8);
var bct2 = vec(8);
var cat2 = vec(8);
var abtt = vec(4);
var bctt = vec(4);
var catt = vec(4);
var _82 = vec(8);
var _162 = vec(16);
var _16b = vec(16);
var _16c = vec(16);
var _32 = vec(32);
var _32b = vec(32);
var _48 = vec(48);
var _64 = vec(64);
var fin3 = vec(1152);
var fin22 = vec(1152);

// node_modules/.pnpm/robust-predicates@3.0.3/node_modules/robust-predicates/esm/insphere.js
var isperrboundA = (16 + 224 * epsilon) * epsilon;
var isperrboundB = (5 + 72 * epsilon) * epsilon;
var isperrboundC = (71 + 1408 * epsilon) * epsilon * epsilon;
var ab3 = vec(4);
var bc3 = vec(4);
var cd = vec(4);
var de = vec(4);
var ea = vec(4);
var ac = vec(4);
var bd = vec(4);
var ce = vec(4);
var da = vec(4);
var eb = vec(4);
var abc = vec(24);
var bcd = vec(24);
var cde = vec(24);
var dea = vec(24);
var eab = vec(24);
var abd = vec(24);
var bce = vec(24);
var cda = vec(24);
var deb = vec(24);
var eac = vec(24);
var adet = vec(1152);
var bdet = vec(1152);
var cdet = vec(1152);
var ddet = vec(1152);
var edet = vec(1152);
var abdet = vec(2304);
var cddet = vec(2304);
var cdedet = vec(3456);
var deter = vec(5760);
var _83 = vec(8);
var _8b2 = vec(8);
var _8c = vec(8);
var _163 = vec(16);
var _24 = vec(24);
var _482 = vec(48);
var _48b = vec(48);
var _96 = vec(96);
var _192 = vec(192);
var _384x = vec(384);
var _384y = vec(384);
var _384z = vec(384);
var _768 = vec(768);
var xdet = vec(96);
var ydet = vec(96);
var zdet = vec(96);
var fin4 = vec(1152);

// node_modules/.pnpm/point-in-polygon-hao@1.2.4/node_modules/point-in-polygon-hao/dist/esm/index.js
function pointInPolygon(p, polygon) {
  var i;
  var ii;
  var k = 0;
  var f;
  var u1;
  var v1;
  var u22;
  var v2;
  var currentP;
  var nextP;
  var x = p[0];
  var y = p[1];
  var numContours = polygon.length;
  for (i = 0; i < numContours; i++) {
    ii = 0;
    var contour = polygon[i];
    var contourLen = contour.length - 1;
    currentP = contour[0];
    if (currentP[0] !== contour[contourLen][0] && currentP[1] !== contour[contourLen][1]) {
      throw new Error("First and last coordinates in a ring must be the same");
    }
    u1 = currentP[0] - x;
    v1 = currentP[1] - y;
    for (ii; ii < contourLen; ii++) {
      nextP = contour[ii + 1];
      u22 = nextP[0] - x;
      v2 = nextP[1] - y;
      if (v1 === 0 && v2 === 0) {
        if (u22 <= 0 && u1 >= 0 || u1 <= 0 && u22 >= 0) {
          return 0;
        }
      } else if (v2 >= 0 && v1 <= 0 || v2 <= 0 && v1 >= 0) {
        f = orient2d(u1, u22, v1, v2, 0, 0);
        if (f === 0) {
          return 0;
        }
        if (f > 0 && v2 > 0 && v1 <= 0 || f < 0 && v2 <= 0 && v1 > 0) {
          k++;
        }
      }
      currentP = nextP;
      v1 = v2;
      u1 = u22;
    }
  }
  if (k % 2 === 0) {
    return false;
  }
  return true;
}

// node_modules/.pnpm/@turf+boolean-point-in-polygon@7.4.0/node_modules/@turf/boolean-point-in-polygon/dist/esm/index.js
function booleanPointInPolygon(point2, polygon, options = {}) {
  if (!point2) {
    throw new Error("point is required");
  }
  if (!polygon) {
    throw new Error("polygon is required");
  }
  const pt = getCoord(point2);
  const geom = getGeom(polygon);
  const type = geom.type;
  const bbox = polygon.bbox;
  let polys = geom.coordinates;
  if (bbox && inBBox(pt, bbox) === false) {
    return false;
  }
  if (type === "Polygon") {
    polys = [polys];
  }
  for (var i = 0; i < polys.length; ++i) {
    const polyResult = pointInPolygon(pt, polys[i]);
    if (polyResult === 0 && !options.ignoreBoundary) return true;
    else if (polyResult) return true;
  }
  return false;
}
function inBBox(pt, bbox) {
  return bbox[0] <= pt[0] && bbox[1] <= pt[1] && bbox[2] >= pt[0] && bbox[3] >= pt[1];
}

// node_modules/.pnpm/@turf+nearest-point-on-line@7.4.0/node_modules/@turf/nearest-point-on-line/dist/esm/index.js
var __defProp2 = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
function nearestPointOnLine(lines, inputPoint, options = {}) {
  if (!lines || !inputPoint) {
    throw new Error("lines and inputPoint are required arguments");
  }
  const inputPos = getCoord(inputPoint);
  let closestPt = point([Infinity, Infinity], {
    lineStringIndex: -1,
    segmentIndex: -1,
    totalDistance: -1,
    lineDistance: -1,
    segmentDistance: -1,
    pointDistance: Infinity,
    // deprecated properties START
    multiFeatureIndex: -1,
    index: -1,
    location: -1,
    dist: Infinity
    // deprecated properties END
  });
  let totalDistance = 0;
  let lineDistance = 0;
  let currentLineStringIndex = -1;
  flattenEach(
    lines,
    function(line, _featureIndex, lineStringIndex) {
      if (currentLineStringIndex !== lineStringIndex) {
        currentLineStringIndex = lineStringIndex;
        lineDistance = 0;
      }
      const coords = getCoords(line);
      for (let i = 0; i < coords.length - 1; i++) {
        const start = point(coords[i]);
        const startPos = getCoord(start);
        const stop = point(coords[i + 1]);
        const stopPos = getCoord(stop);
        const segmentLength = distance(start, stop, options);
        let intersectPos;
        let wasEnd;
        if (stopPos[0] === inputPos[0] && stopPos[1] === inputPos[1]) {
          [intersectPos, wasEnd] = [stopPos, true];
        } else if (startPos[0] === inputPos[0] && startPos[1] === inputPos[1]) {
          [intersectPos, wasEnd] = [startPos, false];
        } else {
          [intersectPos, wasEnd] = nearestPointOnSegment(
            startPos,
            stopPos,
            inputPos
          );
        }
        const pointDistance = distance(inputPoint, intersectPos, options);
        if (pointDistance < closestPt.properties.pointDistance) {
          const segmentDistance = distance(start, intersectPos, options);
          closestPt = point(intersectPos, {
            lineStringIndex,
            // Legacy behaviour where index progresses to next segment # if we
            // went with the end point this iteration.
            segmentIndex: wasEnd ? i + 1 : i,
            totalDistance: totalDistance + segmentDistance,
            lineDistance: lineDistance + segmentDistance,
            segmentDistance,
            pointDistance,
            // deprecated properties START
            multiFeatureIndex: -1,
            index: -1,
            location: -1,
            dist: Infinity
            // deprecated properties END
          });
          closestPt.properties = __spreadProps(__spreadValues({}, closestPt.properties), {
            multiFeatureIndex: closestPt.properties.lineStringIndex,
            index: closestPt.properties.segmentIndex,
            location: closestPt.properties.totalDistance,
            dist: closestPt.properties.pointDistance
            // deprecated properties END
          });
        }
        totalDistance += segmentLength;
        lineDistance += segmentLength;
      }
    }
  );
  return closestPt;
}
function dot(v1, v2) {
  const [v1x, v1y, v1z] = v1;
  const [v2x, v2y, v2z] = v2;
  return v1x * v2x + v1y * v2y + v1z * v2z;
}
function cross(v1, v2) {
  const [v1x, v1y, v1z] = v1;
  const [v2x, v2y, v2z] = v2;
  return [v1y * v2z - v1z * v2y, v1z * v2x - v1x * v2z, v1x * v2y - v1y * v2x];
}
function magnitude(v2) {
  return Math.sqrt(Math.pow(v2[0], 2) + Math.pow(v2[1], 2) + Math.pow(v2[2], 2));
}
function normalize(v2) {
  const mag = magnitude(v2);
  return [v2[0] / mag, v2[1] / mag, v2[2] / mag];
}
function lngLatToVector(a) {
  const lat = degreesToRadians(a[1]);
  const lng = degreesToRadians(a[0]);
  return [
    Math.cos(lat) * Math.cos(lng),
    Math.cos(lat) * Math.sin(lng),
    Math.sin(lat)
  ];
}
function vectorToLngLat(v2) {
  const [x, y, z] = v2;
  const zClamp = Math.min(Math.max(z, -1), 1);
  const lat = radiansToDegrees(Math.asin(zClamp));
  const lng = radiansToDegrees(Math.atan2(y, x));
  return [lng, lat];
}
function nearestPointOnSegment(posA, posB, posC) {
  const A = lngLatToVector(posA);
  const B2 = lngLatToVector(posB);
  const C = lngLatToVector(posC);
  const segmentAxis = cross(A, B2);
  if (segmentAxis[0] === 0 && segmentAxis[1] === 0 && segmentAxis[2] === 0) {
    if (dot(A, B2) > 0) {
      return [[...posB], true];
    } else {
      return [[...posC], false];
    }
  }
  const targetAxis = cross(segmentAxis, C);
  if (targetAxis[0] === 0 && targetAxis[1] === 0 && targetAxis[2] === 0) {
    return [[...posB], true];
  }
  const intersectionAxis = cross(targetAxis, segmentAxis);
  const I1 = normalize(intersectionAxis);
  const I2 = [-I1[0], -I1[1], -I1[2]];
  const I = dot(C, I1) > dot(C, I2) ? I1 : I2;
  const segmentAxisNorm = normalize(segmentAxis);
  const cmpAI = dot(cross(A, I), segmentAxisNorm);
  const cmpIB = dot(cross(I, B2), segmentAxisNorm);
  if (cmpAI >= 0 && cmpIB >= 0) {
    return [vectorToLngLat(I), false];
  }
  if (dot(A, C) > dot(B2, C)) {
    return [[...posA], false];
  } else {
    return [[...posB], true];
  }
}

// node_modules/.pnpm/@turf+polygon-to-line@7.4.0/node_modules/@turf/polygon-to-line/dist/esm/index.js
function polygonToLine(poly, options = {}) {
  const geom = getGeom(poly);
  if (!options.properties && poly.type === "Feature") {
    options.properties = poly.properties;
  }
  switch (geom.type) {
    case "Polygon":
      return singlePolygonToLine(geom, options);
    case "MultiPolygon":
      return multiPolygonToLine(geom, options);
    default:
      throw new Error("invalid poly");
  }
}
function singlePolygonToLine(poly, options = {}) {
  const geom = getGeom(poly);
  const coords = geom.coordinates;
  const properties = options.properties ? options.properties : poly.type === "Feature" ? poly.properties : {};
  return coordsToLine(coords, properties);
}
function multiPolygonToLine(multiPoly, options = {}) {
  const geom = getGeom(multiPoly);
  const coords = geom.coordinates;
  const properties = options.properties ? options.properties : multiPoly.type === "Feature" ? multiPoly.properties : {};
  const lines = [];
  coords.forEach((coord) => {
    lines.push(coordsToLine(coord, properties));
  });
  return featureCollection(lines);
}
function coordsToLine(coords, properties) {
  if (coords.length > 1) {
    return multiLineString(coords, properties);
  }
  return lineString(coords[0], properties);
}

// src/components/geometry/get-nearest-point.ts
var GetNearestPoint = ({ Geometry, Point, Normalized, Lines }) => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`GetNearestPoint`));
    const cNormalized = Normalized ?? GetNormalizedGeometry({ Geometry });
    const cInsidePolygon = booleanPointInPolygon(Point, cNormalized);
    if (cInsidePolygon) {
      return {
        coordinates: [Point.coordinates[0], Point.coordinates[1]],
        nearest: [Point.coordinates[0], Point.coordinates[1]],
        miles: 0,
        kilometers: 0,
        inside: true
      };
    }
    const cLines = Lines ?? (() => {
      const cBoundary = polygonToLine(cNormalized);
      return cBoundary.type === "FeatureCollection" ? cBoundary.features : [cBoundary];
    })();
    const [px, py] = Point.coordinates;
    const cosLat = Math.max(0.1, Math.cos(py * Math.PI / 180));
    const getDistance = (candidate) => {
      const properties = candidate.properties;
      return properties.distance ?? properties.dist ?? Infinity;
    };
    const isRingFartherThan = (line, bestKm) => {
      if (!Number.isFinite(bestKm)) return false;
      const coords = line.geometry.type === "MultiLineString" ? line.geometry.coordinates.flat() : line.geometry.coordinates;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (let j = 0; j < coords.length; j++) {
        const x = coords[j][0], y = coords[j][1];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      const dxKm = (px < minX ? minX - px : px > maxX ? px - maxX : 0) * 111.32 * cosLat;
      const dyKm = (py < minY ? minY - py : py > maxY ? py - maxY : 0) * 110.574;
      return Math.hypot(dxKm, dyKm) > bestKm;
    };
    let lClosestPoint = nearestPointOnLine(cLines[0], Point, { units: "kilometers" });
    let lClosestDistance = getDistance(lClosestPoint);
    for (let i = 1; i < cLines.length; i++) {
      if (isRingFartherThan(cLines[i], lClosestDistance)) continue;
      const candidate = nearestPointOnLine(cLines[i], Point, { units: "kilometers" });
      const candidateDistance = getDistance(candidate);
      if (candidateDistance < lClosestDistance) {
        lClosestPoint = candidate;
        lClosestDistance = candidateDistance;
      }
    }
    return {
      inside: false,
      coordinates: [Point.coordinates[0], Point.coordinates[1]],
      nearest: [lClosestPoint.geometry.coordinates[0], lClosestPoint.geometry.coordinates[1]],
      miles: lClosestDistance * 0.621371,
      kilometers: lClosestDistance
    };
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// src/components/events/building/get-event-nodes.ts
var GetEventNodes = ({ Product }) => {
  var _stack = [];
  try {
    const _ = __using(_stack, new DebugTimer(`GetEventNodes`));
    let lTrackingNodes = { filtered: false, updated: /* @__PURE__ */ new Date(), nodes: [] };
    let lFiltered = false;
    const { Nodes } = Bootstrap.CacheControl.Manager;
    const { geometry } = Product;
    if (!Nodes?.features?.length || !geometry || !geometry?.coordinates?.length) {
      return { filtered: false, updated: /* @__PURE__ */ new Date(), nodes: [] };
    }
    const cNormalized = GetNormalizedGeometry({ Geometry: geometry });
    const cBoundary = polygonToLine(cNormalized);
    const cLines = cBoundary.type === "FeatureCollection" ? cBoundary.features : [cBoundary];
    for (const cNode of Nodes.features) {
      const { geometry: cNodeGeometry } = cNode ?? {};
      const { max_distance } = cNode?.properties ?? {};
      const cNearestPoint = GetNearestPoint({ Geometry: geometry, Point: cNodeGeometry, Normalized: cNormalized, Lines: cLines });
      lTrackingNodes.nodes.push({
        id: cNode.properties.identifier,
        ...cNearestPoint,
        max_distance: max_distance ?? null
      });
      if (cNearestPoint.inside === true || typeof max_distance === "number" && cNearestPoint.miles <= max_distance) {
        lFiltered = true;
      }
    }
    lTrackingNodes.filtered = lFiltered;
    lTrackingNodes.updated = /* @__PURE__ */ new Date();
    return lTrackingNodes;
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
};

// src/workers/node-tracking.worker.ts
var import_worker_threads2 = require("worker_threads");
async function node_tracking_worker_default({ Product, Settings, Nodes }) {
  var _stack = [];
  try {
    process.env.WORKER_NAME = `worker:thread:${Math.floor(Math.random() * 1e5)}`;
    const _ = __using(_stack, new DebugTimer(`ParentWorker:NodeTracking`));
    Settings ? Bootstrap.Settings = Settings : null;
    Nodes ? Bootstrap.CacheControl.Manager.Nodes = Nodes : null;
    try {
      Product.properties.tracking = await GetEventNodes({ Product });
      return import_worker_threads2.parentPort?.postMessage({ type: `main:thread:tracking-update`, payload: Product });
    } finally {
      setTimeout(() => process.exit(0), 10).unref();
    }
  } catch (_2) {
    var _error = _2, _hasError = true;
  } finally {
    __callDispose(_stack, _error, _hasError);
  }
}
