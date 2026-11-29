const { Manager, GetDistanceFrom } = require(`../dist/index.cjs`)

const cKilometers = GetDistanceFrom({
    CoordinatesA: { Latitude: 38.8977, Longitude: -77.0365 }, // White House, Washington, D.C.
    CoordinatesB: { Latitude: 34.0522, Longitude: -118.2437 }, // Los Angeles, California
    Units: 'kilometers'
})
const cMiles = GetDistanceFrom({
    CoordinatesA: { Latitude: 38.8977, Longitude: -77.0365 }, // White House, Washington, D.C.
    CoordinatesB: { Latitude: 34.0522, Longitude: -118.2437 }, // Los Angeles, California
    Units: 'miles'
})

console.log(`Distance between White House, Washington, D.C. and Los Angeles, California: ${cKilometers} kilometers (${cMiles} miles)`)