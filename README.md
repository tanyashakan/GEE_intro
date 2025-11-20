## 1. Access to Google Earth Engine (GEE)

To run these scripts, you need:

- A **Google account** (a personal Gmail account is fine; no institutional account is required).
- An internet browser (Chrome, Firefox, Edge, etc.).

Follow these steps:

1. Go to the Earth Engine sign-up page:  
   https://earthengine.google.com/signup/

2. Sign in with your **Google account** (your personal Gmail is OK).

3. Fill in the registration form:
   - Select your role (e.g. *Student* or *Researcher*).
   - Briefly describe that you will use Earth Engine for **education / research**.
   - Accept the terms of service.

4. Submit the form.  
   - You may receive an email once your account is activated.
   - If you try to open the Code Editor before activation, you may see an error message saying you don’t have access yet.

5. Once your account is approved, open the Earth Engine Code Editor:  
   https://code.earthengine.google.com  

   Log in with the **same Google account** you used during registration.

---

## 2. Running the Scripts from This Repository

This repository contains a set of `.js` files (JavaScript) to be run in the **GEE Code Editor**.

### Step 1 – Open the Code Editor

1. Go to: https://code.earthengine.google.com  
2. Make sure you are logged in with the Google account that has Earth Engine access.

### Step 2 – Open the GitHub Repository

1. Open this GitHub repository in your browser.
2. Click on one of the script files, for example:  
   `01_intro_basics.js`

3. Click the **"Raw"** button (if available), or simply select all the code in the file.

4. Copy all the code (`Ctrl + A` then `Ctrl + C`, or `Cmd + A` then `Cmd + C` on macOS).

### Step 3 – Create a New Script in GEE

Back in the Earth Engine Code Editor:

1. In the left panel (under **Scripts**), click on the **`< >` (New)`** button or **“New script”**.
2. A new empty script will open in the main editor window.
3. Paste the code you copied from GitHub into this window (`Ctrl + V` / `Cmd + V`).
4. Click **Save**:
   - Give the script a name, e.g. `01_intro_basics`.
   - Choose a folder if you want to organize scripts (optional).

Repeat this procedure for each module:
- `01_intro_basics.js`
- `02_functions_and_map.js`
- `03_dem_srtm.js`
- `04_dem_copernicus.js`
- `05_chirps_accumulated.js`
- `06_chirps_timeseries.js`
- `07_median_ndvi.js`
- `08_ndvi_basic.js`
- `09_ndvi_GEE_function`
- `10_ndvi_difference.js`
- `11_create_a_collection`
- `12_landslide_mapping.js`

### Step 4 – Run a Script

1. In the Code Editor, make sure the script you want is open.
2. If the script requires an **Area of Interest (AOI)**, check if:
   - It already defines a geometry in the code, or
   - You need to draw a geometry using the drawing tools (point, polygon, etc.) and assign it to the variable used in the script (often called `geometry`, `aoi`, or similar).

3. Click the **Run** button at the top of the editor.
4. Watch the:
   - **Map** panel for visual outputs (layers).
   - **Console** tab (top right) for printed text, charts, or messages.

### Step 5 – Work Through the Modules in Order

For the best learning experience:

1. Start with `01_intro_basics.js`.
2. Continue with `02`, `03`, … up to `12`, following the numerical order.
3. In each script:
   - Read the comments at the top.
   - Run the script.
   - Change parameters such as:
     - Dates
     - AOI
     - Bands
     - Thresholds
     - Visualization settings
   - Re-run the script to see how the results change.

---

## 3. Troubleshooting

- **I get a message saying I do not have access to Earth Engine.**  
  → Make sure you have:
  1. Filled in the sign-up form at https://earthengine.google.com/signup/  
  2. Logged in with the same Google account that was approved.

- **The script runs but the map is empty.**  
  → Check:
  - If the AOI (geometry) is correctly defined.
  - If the date range includes valid data.
  - If you used `Map.centerObject()` or manually zoomed to your area.

- **I see red error messages in the Console.**  
  → Read the error text carefully; common issues include:
  - Typing mistakes in variable names.
  - Using an AOI variable that has not been defined.
  - Requesting data outside its available date range or region.

---

## 4. Notes for Students

- Earth Engine runs calculations **on Google’s servers**, not on your laptop.
- Use `print()` to inspect objects (images, collections, numbers).
- Always be aware of:
  - **Scale** (meter resolution of your analysis),
  - **Projection** (coordinate system),
  - **Region** (AOI).
- When exporting images to Google Drive:
  - Set a **reasonable scale and region** to avoid very large exports.
- Feel free to experiment with the code; you are encouraged to modify and explore.
