// =============================================================
// GOOGLE EARTH ENGINE (GEE) TEACHING REPOSITORY
// Author: Hakan Tanyas
// Course: Data-driven hazard modelling
//
// =============================================================
// OVERVIEW
// =============================================================
//
// This repository contains a complete, step-by-step introduction
// to the Google Earth Engine JavaScript API. 
// It is designed for students who are new to GEE, satellite data,
// and cloud-based geospatial analysis.
//
// The modules are organized from basic concepts to more advanced,
// real-world remote sensing workflows. 
//
// Each script can be opened and run independently in the 
// GEE Code Editor. Students should follow the modules in order.
//
// URL: https://code.earthengine.google.com
//
// =============================================================
// HOW TO USE THIS REPOSITORY
// =============================================================
//
// 1. Start with Module 01 and move sequentially.
// 2. Run each code block inside the module.
// 3. Modify variables, filters, and parameters to experiment.
// 4. Visualize results using Map.addLayer and ui.Chart.
// 5. Complete exercises when included.
// 6. For DEM and rainfall modules, try changing AOI, date ranges,
//    and export resolutions.
//
// =============================================================
// MODULE SUMMARY
// =============================================================
//
// 01 — Introduction to GEE & Client vs Server
//    • Difference between client-side JS and server-side EE objects
//    • Variables, numbers, images, image collections
//    • Basic filtering and object methods
//
// 02 — Functions & Mapping
//    • JavaScript functions
//    • Server-side vs client-side operations
//    • map() over lists and image collections
//
// 03 — NDVI (Manual & Built-in)
//    • Compute NDVI using the raw formula
//    • Compute NDVI using normalizedDifference()
//    • Add NDVI as a band vs return NDVI-only images
//
// 04 — DEM & Slope (SRTM)
//    • Load SRTM DEM
//    • Compute slope
//    • Visualize elevation and slope
//    • Export rasters to Google Drive
//
// 05 — Copernicus DEM (GLO-30)
//    • Load and mosaic Copernicus DEM
//    • Compute slope
//    • Visualization and export
//
// 06 — CHIRPS Accumulated Rainfall
//    • Load CHIRPS rainfall
//    • Sum rainfall over a time window
//    • Visualize accumulated precipitation
//
// 07 — CHIRPS Time-Series Analysis
//    • Load multi-day rainfall series
//    • Generate a time-series chart using ui.Chart
//    • Calculate mean rainfall over an AOI
//
// 08 — Temporal Median NDVI
//    • Compute NDVI for each S2 image
//    • Take temporal median of NDVI
//    • Visualize greening/browning patterns
//
// 09 — NDVI Pre/Post Event Comparison
//    • Compute NDVI before an event (pre)
//    • Compute NDVI after an event (post)
//    • Calculate mean NDVI difference
//    • Useful for landslides, wildfires, earthquakes, etc.
//
// 10 — Thresholding & Masking NDVI Loss
//    • Mask NDVI change based on a threshold
//    • Visualize areas with strong NDVI reduction
//    • Example: vegetation loss mapping
//
// =============================================================
// NOTES FOR STUDENTS
// =============================================================
//
// • GEE executes operations on the server, not your local machine.
// • print() objects to understand what you're working with.
// • Always check the scale and projection of datasets.
// • Use Map.centerObject(AOI) to explore your area of interest.
// • Feel free to modify dates, bands, AOI, and visualization settings.
// • When exporting images, ensure the region and scale are appropriate.
//
// =============================================================
// ENJOY EXPLORING EARTH ENGINE!
// =============================================================
