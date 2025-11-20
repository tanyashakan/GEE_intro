// =============================================================
// MODULE 3 — COMPUTING NDVI (MANUAL & BUILT-IN)
// =============================================================

// 0) Define AOI
var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 9);

// 1) Load Sentinel-2 Surface Reflectance collection
var s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
            .filterBounds(AOI)
            .filterDate('2020-06-01', '2020-06-15')
            .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));


// -------------------------------------------------------------
// 1. Manual NDVI — return ORIGINAL BANDS + NDVI
// -------------------------------------------------------------
var s2_with_ndvi_bands = s2.map(function(img) {
  var nir = img.select('B8');
  var red = img.select('B4');
  var ndvi = nir.subtract(red)
                .divide(nir.add(red))
                .rename('NDVI');

  // Return original bands + NDVI (clip for cleaner display)
  return img.addBands(ndvi).clip(AOI);
});

// Example image from the collection
var example1 = s2_with_ndvi_bands.first();

// True-color map
Map.addLayer(
  example1,
  {bands: ['B4','B3','B2'], min: 0, max: 3000},
  'True color (example image)'
);

// NDVI map (same image)
Map.addLayer(
  example1.select('NDVI'),
  {min: -1, max: 1, palette: ['blue', 'white', 'green']},
  'NDVI (original bands + NDVI)'
);


// -------------------------------------------------------------
// 2. NDVI-only Collection — return ONLY NDVI band
// -------------------------------------------------------------
var s2_ndvi_only = s2.map(function(img) {
  var nir = img.select('B8');
  var red = img.select('B4');
  var ndvi = nir.subtract(red)
                .divide(nir.add(red))
                .rename('NDVI');

  // NDVI-only output (clip for consistency)
  return ndvi.clip(AOI);
});

// Example NDVI-only image
var example2 = s2_ndvi_only.first();

// NDVI-only map
Map.addLayer(
  example2,
  {min: -1, max: 1, palette: ['blue', 'white', 'green']},
  'NDVI (NDVI-only collection)'
);
