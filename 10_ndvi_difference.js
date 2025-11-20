// =============================================================
// MODULE 9 — NDVI DIFFERENCE PRE/POST EVENT
// =============================================================

// 1) Define AOI
var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 8);

// PRE-EVENT PERIOD

var col1 = ee.ImageCollection('COPERNICUS/S2_HARMONIZED')
  .filterBounds(AOI)
  .filterDate('2018-03-06', '2018-09-07')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

// Compute NDVI for each image
var withNDVI1 = col1.map(function(img) {
  var ndvi = img.select('B8').subtract(img.select('B4'))
                .divide(img.select('B8').add(img.select('B4')))
                .rename('NDVI');
  return img.addBands(ndvi);
});

// Mean NDVI (pre)
var meanNDVI1 = withNDVI1.select('NDVI').mean().clip(AOI);

// POST-EVENT PERIOD 

var col2 = ee.ImageCollection('COPERNICUS/S2_HARMONIZED')
  .filterBounds(AOI)
  .filterDate('2018-09-07', '2019-03-08')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

var withNDVI2 = col2.map(function(img) {
  var ndvi = img.select('B8').subtract(img.select('B4'))
                .divide(img.select('B8').add(img.select('B4')))
                .rename('NDVI');
  return img.addBands(ndvi);
});

// Mean NDVI (post)
var meanNDVI2 = withNDVI2.select('NDVI').mean().clip(AOI);

print('Images in PRE:', col1.size());
print('Images in POST:', col2.size());

// NDVI DIFFERENCE

var NDVIdiff = meanNDVI2.subtract(meanNDVI1)
                        .rename('NDVI_diff')
                        .clip(AOI);

// HISTOGRAM OF NDVI_diff

var ndviHist = ui.Chart.image.histogram({
  image: NDVIdiff,
  region: AOI,
  scale: 30,
  maxPixels: 1e7
}).setOptions({
  title: 'Histogram of NDVI Difference',
  hAxis: {title: 'NDVI difference'},
  vAxis: {title: 'Pixel count'}
});

print(ndviHist);

// SHOW ONLY VALUES *BELOW* THRESHOLD

// You can change this threshold manually:
var threshold = -0.25;

// Mask values HIGHER than the threshold (i.e., keep only NDVIdiff < threshold)
var NDVIdiffMasked = NDVIdiff.updateMask(NDVIdiff.lt(threshold));

// Visualize masked NDVI diff
Map.addLayer(
  NDVIdiffMasked,
  {min: -0.5, max: threshold, palette: ['red', 'white']},
  'NDVI diff < threshold'
);
