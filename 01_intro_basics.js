// =============================================================
// MODULE 1 — INTRODUCTION TO GEE & CLIENT VS SERVER
// =============================================================

// GEE looks like JavaScript, but behaves differently.
// You're working in two worlds:
//
//  - CLIENT: your browser (normal JavaScript)
//  - SERVER: Google Earth Engine cloud objects (ee.*)


// -----------------------
// 1. Variables
// -----------------------

var x = 5;                   // client-side number
var y = ee.Number(10);       // server-side number

print('Client number x:', x);
print('Server number y:', y);

var img = ee.Image('USGS/SRTMGL1_003');  
var col = ee.ImageCollection('COPERNICUS/S2_HARMONIZED');

// -----------------------
// 2. Earth Engine Objects
// -----------------------
//
// ee.Image              → raster
// ee.ImageCollection    → stack of images
// ee.Geometry           → point, polygon, etc.
// ee.Feature            → geometry + attributes
// ee.FeatureCollection  → many features
//

var point = ee.Geometry.Point([142, 42.8]);
// Show the point on the map
Map.addLayer(point, {color: 'red'}, 'Point');
Map.centerObject(point, 12);

// -----------------------
// 3. Dot Notation
// -----------------------
//
// object.method(arguments)
//

// Example filters:
// Define area of interest
var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
var filtered = col.filterDate('2020-06-01', '2020-09-01')
                  .filterBounds(AOI);

var first = filtered.first();
Map.addLayer(first, {bands: ['B4','B3','B2'], min:0, max:3000}, 'First Image in Filter');
Map.centerObject(first, 8);

