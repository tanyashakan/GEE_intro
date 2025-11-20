// =============================================================
// MODULE 11 — MULTI-SENSOR LANDSLIDE MAPPING
// =============================================================
// Detects landslides using:
//   • NDVI change
//   • BSI change
//   • SAR (Sentinel-1) change
//   • Slope threshold
// Students can toggle each component.
// =============================================================


// ==============================
// USER PARAMETERS
// ==============================

// Main area of interest
var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);
Map.addLayer(AOI, {color: 'black'}, 'AOI');

// Time windows
var beforeStart = '2018-06-05';
var beforeEnd   = '2018-09-05';

var afterStart  = '2018-09-05';
var afterEnd    = '2019-01-05';

// Thresholds
var ndviDiffThreshold = -0.5;
var bsiDiffThreshold  =  0.15;
var sarDiffThreshold  = -1;
var slopeThresholdDeg =  3;

// Enable/disable components
var useNDVI  = true;
var useBSI   = true;
var useSAR   = false;
var useSlope = true;

// Resolution
var scale = 10;



// =====================================================================
// SENTINEL-2 NDVI & BSI
// =====================================================================

// Load Sentinel-2 (with important spectral bands only)
function getS2Collection(start, end) {
  return ee.ImageCollection("COPERNICUS/S2_HARMONIZED")
    .filterBounds(AOI)
    .filterDate(start, end)
    .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20))
    .select(['B2','B4','B8','B11']); // blue, red, NIR, SWIR
}

// Add NDVI and BSI
function addIndices(img) {
  var ndvi = img.normalizedDifference(['B8', 'B4']).rename('NDVI');

  var bsi = img.expression(
      '((swir + red) - (nir + blue)) / ((swir + red) + (nir + blue))', {
        swir: img.select('B11'),
        red:  img.select('B4'),
        nir:  img.select('B8'),
        blue: img.select('B2')
      }).rename('BSI');

  return img.addBands([ndvi, bsi]);
}

// Pre-event and post-event composites
var s2_before = getS2Collection(beforeStart, beforeEnd).map(addIndices);
var s2_after  = getS2Collection(afterStart,  afterEnd).map(addIndices);

var beforeMedian = s2_before.median().clip(AOI);
var afterMedian  = s2_after.median().clip(AOI);

// Extract indices
var ndviBefore = beforeMedian.select('NDVI');
var ndviAfter  = afterMedian.select('NDVI');

var bsiBefore  = beforeMedian.select('BSI');
var bsiAfter   = afterMedian.select('BSI');

// Differences
var ndviDifference = ndviAfter.subtract(ndviBefore).rename('NDVI_Diff').clip(AOI);
var bsiDifference  = bsiAfter.subtract(bsiBefore).rename('BSI_Diff').clip(AOI);



// =====================================================================
// SENTINEL-1 SAR
// =====================================================================

// Load Sentinel-1 collection
function getS1Collection(start, end) {
  return ee.ImageCollection('COPERNICUS/S1_GRD')
    .filterBounds(AOI)
    .filterDate(start, end)
    .filter(ee.Filter.eq('instrumentMode', 'IW'))
    .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
    .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
    .select('VV');
}

// Convert linear → dB
function toDB(img) {
  return ee.Image(10).multiply(img.log10()).rename(img.bandNames());
}

var s1_before = getS1Collection(beforeStart, beforeEnd).map(toDB).mean()
  .rename('S1_before').clip(AOI);

var s1_after  = getS1Collection(afterStart,  afterEnd).map(toDB).mean()
  .rename('S1_after').clip(AOI);

// SAR difference
var s1Change = s1_after.subtract(s1_before).rename('SAR_Change').clip(AOI);



// =====================================================================
// SLOPE (DEM)
// =====================================================================

var dem = ee.Image("USGS/SRTMGL1_003").clip(AOI);
var slope = ee.Terrain.slope(dem);

var slopeMask = slope.gte(slopeThresholdDeg);



// =====================================================================
// HISTOGRAMS  — updated to avoid "too many pixels" error
// =====================================================================

// We don't need 10 m resolution for histograms.
// 100 m reduces pixel count from ~78 million → ~7.8 million.
var chartScale = 100;

// NDVI difference histogram
var ndviDiffHist = ui.Chart.image.histogram({
  image: ndviDifference,
  region: AOI,
  scale: chartScale,
  maxPixels: 1e9   // allow more pixels just to be safe
}).setOptions({
  title: 'NDVI Difference Histogram (After - Before)',
  hAxis: {title: 'NDVI Difference'},
  vAxis: {title: 'Pixel count'},
  legend: {position: 'none'}
});
print(ndviDiffHist);

// BSI difference histogram
var bsiDiffHist = ui.Chart.image.histogram({
  image: bsiDifference,
  region: AOI,
  scale: chartScale,
  maxPixels: 1e9
}).setOptions({
  title: 'BSI Difference Histogram (After - Before)',
  hAxis: {title: 'BSI Difference'},
  vAxis: {title: 'Pixel count'},
  legend: {position: 'none'}
});
print(bsiDiffHist);

// SAR change histogram
var sarChangeHist = ui.Chart.image.histogram({
  image: s1Change,
  region: AOI,
  scale: chartScale,
  maxPixels: 1e9
}).setOptions({
  title: 'Sentinel-1 Backscatter Change Histogram (After - Before, dB)',
  hAxis: {title: 'Backscatter Change (dB)'},
  vAxis: {title: 'Pixel count'},
  legend: {position: 'none'}
});
print(sarChangeHist);



// =====================================================================
// MASKS FOR EACH FACTOR
// =====================================================================

var ndviMask = ee.Image(1);
if (useNDVI) ndviMask = ndviDifference.lte(ndviDiffThreshold);

var bsiMask = ee.Image(1);
if (useBSI) bsiMask = bsiDifference.gte(bsiDiffThreshold);

var sarMask = ee.Image(1);
if (useSAR) sarMask = s1Change.lte(sarDiffThreshold);

var slopeMaskFinal = ee.Image(1);
if (useSlope) slopeMaskFinal = slopeMask;



// =====================================================================
// FINAL LANDSLIDE MASK
// =====================================================================

var combinedMask = ndviMask
  .and(bsiMask)
  .and(sarMask)
  .and(slopeMaskFinal)
  .rename('Landslides');

var landslideVis = combinedMask.selfMask();



// =====================================================================
// VISUALIZATION
// =====================================================================

Map.addLayer(ndviBefore, {min:-1,max:1,palette:['blue','white','green']}, 'NDVI Before', false);
Map.addLayer(ndviAfter,  {min:-1,max:1,palette:['blue','white','green']}, 'NDVI After', false);
Map.addLayer(ndviDifference, {min:-0.5,max:0.5,palette:['red','white','green']}, 'NDVI Difference', false);

Map.addLayer(bsiBefore, {min:-1,max:1,palette:['blue','white','brown']}, 'BSI Before', false);
Map.addLayer(bsiAfter,  {min:-1,max:1,palette:['blue','white','brown']}, 'BSI After', false);
Map.addLayer(bsiDifference, {min:-0.5,max:0.5,palette:['blue','white','brown']}, 'BSI Difference', false);

Map.addLayer(s1_before, {min:-25,max:0,palette:['blue','white','green']}, 'S1 Before (dB)', false);
Map.addLayer(s1_after,  {min:-25,max:0,palette:['blue','white','green']}, 'S1 After (dB)', false);
Map.addLayer(s1Change,  {min:-5,max:5,palette:['red','white','blue']}, 'SAR Change (dB)', false);

Map.addLayer(slope, {min:0,max:60}, 'Slope', false);

Map.addLayer(landslideVis, {palette:['red']}, 'Landslide Map', true);



// =====================================================================
// EXPORT
// =====================================================================

Export.image.toDrive({
  image: combinedMask.unmask(0).toByte(),
  description: 'Landslides_Combined',
  region: AOI,
  scale: scale,
  maxPixels: 1e13
});
