// =============================================================
// MODULE 6 — CHIRPS ACCUMULATED RAINFALL
// =============================================================

var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
Map.centerObject(AOI, 10);

var rainfall = ee.ImageCollection('UCSB-CHG/CHIRPS/DAILY')
                  .select('precipitation')
                  .filterDate('2018-08-23', '2018-09-07')
                  .sum();

Map.addLayer(rainfall.clip(AOI),
  {min:0, max:200, palette:['white','cyan','blue']},
  'Accumulated Rainfall'
);

Export.image.toDrive({
  image: rainfall.float(),
  region: AOI,
  description: 'rainfall_accumulated',
  scale: 5000,
  maxPixels: 1e12
});
