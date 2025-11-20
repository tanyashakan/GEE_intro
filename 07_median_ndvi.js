// =============================================================
// MODULE 8 — MEDIAN NDVI OVER TIME
// =============================================================

var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);

var col = ee.ImageCollection('COPERNICUS/S2_HARMONIZED')
  .filterBounds(AOI)
  .filterDate('2020-01-01', '2020-12-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

var withNDVI = col.map(function(img) {
  var ndvi = img.normalizedDifference(['B8', 'B4']).rename('NDVI');
  return img.addBands(ndvi);
});

var medianNDVI = withNDVI.select('NDVI').median().clip(AOI);

Map.addLayer(
  medianNDVI,
  {min:-1, max:1, palette:['blue','white','green']},
  'Median NDVI'
);
