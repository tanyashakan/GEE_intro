// =============================================================
// MODULE 2 — FUNCTIONS & THE MAP() OPERATION
// =============================================================


// -----------------------
// 1. Simple functions
// -----------------------

var double = function(x) {
  return x * 2;
};

print('Double 5:', double(5));

var multiply = function(a, b) {
  return a * b;
};

print('4 * 6 =', multiply(4, 6));


// -----------------------
// 2. Map over a list
// -----------------------

var numbers = ee.List([1, 2, 3, 4]);

var doubled = numbers.map(function(n) {
  return ee.Number(n).multiply(2);
});

print('Doubled list:', doubled);


// -----------------------
// 3. Map over an ImageCollection
// -----------------------
var AOI = ee.Geometry.Rectangle([141.5, 42.5, 142.4, 43.2]);
var col = ee.ImageCollection('COPERNICUS/S2_HARMONIZED');
var s2 = col.filterDate('2020-06-01', '2020-09-01')
                  .filterBounds(AOI);

var addTen = function(img) {
  return img.add(10); // adds 10 to every pixel
};

var s2_addTen = s2.map(addTen);
print('Example of map on image collection:', s2_addTen);

// map the first image
var first = s2.first();
Map.addLayer(first, {bands: ['B4','B3','B2'], min:0, max:3000}, 'First Image in Filter');
Map.centerObject(first, 8);

// map another image based on system:index
var selected = ee.Image('COPERNICUS/S2_HARMONIZED/20200601T012701_20200601T012701_T54TXN');
Map.addLayer(selected, {bands: ['B4','B3','B2'], min:0, max:3000}, 'Selected Image');
Map.centerObject(first, 8);

