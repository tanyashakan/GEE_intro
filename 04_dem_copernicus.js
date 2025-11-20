// =============================================================
// MODULE 5 — COPERNICUS DEM (GLO-30)
// =============================================================

var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);

var dem = ee.ImageCollection('COPERNICUS/DEM/GLO30').mosaic();

var elevation = dem.select('DEM').clip(AOI);
var slope = ee.Terrain.slope(elevation).clip(AOI);

Map.addLayer(elevation, {min:0, max:1000}, 'Copernicus DEM');
Map.addLayer(slope, {min:0, max:60}, 'Slope');

Export.image.toDrive({
  image: elevation,
  region: AOI,
  description: 'copernicus_dem',
  scale: 30,
  maxPixels: 1e12
});
