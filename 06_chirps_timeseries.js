// =============================================================
// MODULE 7 — CHIRPS TIME-SERIES CHART
// =============================================================

var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);

var rainfall = ee.ImageCollection('UCSB-CHG/CHIRPS/DAILY')
  .select('precipitation')
  .filterDate('2018-08-23', '2018-09-07')
  .filterBounds(AOI);

print('Number of CHIRPS images:', rainfall.size());

var chart = ui.Chart.image.series({
  imageCollection: rainfall,
  region: AOI,
  reducer: ee.Reducer.mean(),
  scale: 5000
}).setOptions({
  title: 'Mean Daily Rainfall (AOI)',
  hAxis: {title: 'Date'},
  vAxis: {title: 'Rainfall (mm/day)'}
});

print(chart);
