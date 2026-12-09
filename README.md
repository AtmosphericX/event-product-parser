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


## Introduction
Formerly known as *atmosx-nwws-parser*, **@atmosx/event-product-parser** is a multi-threaded TypeScript library designed to parse and ingest National Oceanic and Atmospheric Administration (NOAA) and National Weather Service (NWS) weather products, along with other related data formats. The library provides a comprehensive suite of tools for developers to efficiently handle real-time weather data, ensuring faster, cleaner, and more reliable development.

## Package Installation

**Node Package Manager (NPM)**: 
```bash
$ npm install @atmosx/event-product-parser
```

**Performant Node Package Manager (PNPM)**:
```bash
$ pnpm install @atmosx/event-product-parser
```

## Usage

**Typescript**:
```typescript
import { Manager } from "@atmosx/event-product-parser"
const manager = new Manager({...settings})
```

**Javascript**:
```javascript
const { Manager } = require("@atmosx/event-product-parser");
const manager = new Manager({...settings});
```

## Building from Source

```bash
$ pnpm install # Installs all requires dependencies and devDependencies
$ pnpm run test # Automatically builds the project and executes node ./test/index.js
$ pnpm run watch # Watches for changes and automatically rebuilds the project
$ pnpm run test:core # Executes node ./test/index.js without rebuilding the project
```

## Testing

```bash
$ pnpm run testing:archives
$ pnpm run testing:create
$ pnpm run testing:manage-tracking-nodes
$ pnpm run testing:get-nearest-city
$ pnpm run testing:construct-audio-message
$ pnpm run testing:get-distance
```

## Project Todo
- [ ] perf(ingest-product): Fix minor conditional issues with product ingestion and caching. Very minor and does not affect functionality.
- [ ] feat(graphic-generation): Implement full graphic generation for all product types that have a valid polygon.
- [ ] feat(tasks): Implement task management for all product types.
- [ ] feat(core): Implement adding of events to the database cache.
- [ ] feat(core): Implement removal of events from the database cache.
- [ ] feat(host): Integrate shared ingestion hosting while using NWWS-OI.
- [ ] feat(polygon): Implement TIM (Threats in Motion).
- [ ] docs: Add documentation via GitHub's wiki for all related functions, classes, and exports.

## Warning
This project uses `powershell` and `bash` scripts for cross-platform audio generation. These scripts are located under `dist/scripts/` and are **ONLY** used for generating audio files from text. The scripts are not intended for any other purpose and should not be modified or used in any other context. You can verify the integrity of the scripts by checking their SHA256 hashes below:

- 1A5EA5CE9FD626D79B6C40033EC847918B702B8D35E7EB852F69972FF890F0D7
- 518C7235C12E9B2E69198FB0278F06306DA53657964DDD0288437381B313CFC5


## Font Usage (Graphic Generation)
Please keep in mind, if you are using the graphic generation task, you must have `Arial` and `sans-serif` fonts installed on your system. These fonts are required for proper rendering of text in the generated graphics. If these fonts are not available, the graphics may not display correctly or may use fallback fonts that could alter the intended appearance.

## Dependencies
- [xml2js](https://www.npmjs.com/package/xml2js) (v0.6.2)
- [@xmpp/client](https://www.npmjs.com/package/@xmpp/client) (v0.14.0)
- [better-sqlite3](https://www.npmjs.com/package/better-sqlite3) (v12.9.0)
- [croner](https://www.npmjs.com/package/croner) (v10.0.1)
- [d3-geo](https://www.npmjs.com/package/d3-geo) (v3.1.1)
- [esbuild](https://www.npmjs.com/package/esbuild) (v0.28.1)
- [jszip](https://www.npmjs.com/package/jszip) (v3.10.1)
- [polygon-clipping](https://www.npmjs.com/package/polygon-clipping) (v0.15.7)
- [shapefile](https://www.npmjs.com/package/shapefile) (v0.6.6)
- [sharp](https://www.npmjs.com/package/sharp) (v0.35.3)
- [ws](https://www.npmjs.com/package/ws) (v8.22.0)
- [topojson-client](https://www.npmjs.com/package/topojson-client) (v3.1.0)
- [typescript](https://www.npmjs.com/package/typescript) (v5.9.3)
- [piscina](https://www.npmjs.com/package/piscina) (v5.3.2)
- [@turf/turf](https://www.npmjs.com/package/@turf/turf) (v7.4.0)


## Disclaimer (Versions >= b3.1-P2)

> [!WARNING]
> This project is currently in **active development** and is not yet ready for production use. The library is undergoing a major rewrite to support the retirement of AWIPS and the transition to a fully cloud-based infrastructure. CIRRUS will become the new standard for ingesting and parsing NOAA and NWS products, and this project is evolving to support that transition. Specifically, this applies to CAP v1.2 ingestion.


## Contributors
<a href="https://github.com/AtmosphericX/event-product-parser/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=AtmosphericX/event-product-parser" />
</a>
