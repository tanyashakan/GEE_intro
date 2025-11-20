// =============================================================
// MODULE 4 — DEM & SLOPE (SRTM)
// =============================================================

var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);

var srtm = ee.Image('USGS/SRTMGL1_003');

var elevation = srtm.select('elevation').clip(AOI);
var slope = ee.Terrain.slope(elevation).clip(AOI);

Map.addLayer(elevation, {min:0, max:1000, 'palette':'green, brown, white'}, 'SRTM Elevation');
Map.addLayer(slope, {min:0, max:60}, 'Slope');


Export.image.toDrive({
  image: elevation.float(),
  region: AOI,
  description: 'srtm_dem',
  scale: 30,
  maxPixels: 1e12
});

var stats = elevation.reduceRegion({
  reducer: ee.Reducer.minMax(),
  geometry: AOI,
  scale: 30,
  bestEffort: true
});

print('elevation min and max:', stats);