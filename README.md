# Jasmin's Travel & Concert Map 2026

**Author:** Jasmin Järvinen

## Project plan

### Project idea
It is a personal, responsive interactive map application designed to showcase travel memories and live concert experiences from 2026. Built with Leaflet and OpenStreetMap, the application loads location data from a local JSON file and lets users filter pins by category and jump to a specific destination. They can also reset the map view, and open detailed memory cards with photos and notes.

### Planned features
- **Category Filtering:** Segmented filter controls (All Pins, Concerts, Travel) to filter map markers dynamically and update the visible location count.
- **Location Jump & Reset Controls:** A searchable/selectable dropdown (Jump to a location...) sorted alphabetically and when pressed flies to the chosen pin and opens its memory card, paired with a "Reset Map" button to return to the global view.
- **Color-Coded Pins & Memory Popups:** Forest green pins for concerts and blue pins for travel, and SweetAlert2 popup cards displaying photos, titles, dates, and personal notes.

## Wireframe
- Wireframe made with Figma:
  <img width="1251" height="713" alt="image" src="https://github.com/user-attachments/assets/f9245913-9ba5-4a7a-81d8-26bba89afac3" />


## Web links
- **GitHub repository:** https://github.com/jasminmeeri/worldmap/
- **GitHub Pages:** https://jasminmeeri.github.io/worldmap/
- **Video Link:** https://video.laurea.fi/media/Jasmin+J%C3%A4rvinen+Project+3+Video/0_b0pw5f02

## About the application
Jasmin's Travel & Concert Map 2026 is a single-page web application that visualizes 2026 travels and concerts on an interactive world map. The application reads structured memory entries from the locations.json with Axios. Users can explore the map and click on pins or choose their desired category, or even jump right into a chosen location from a dropdown menu. 

## Technologies
- **HTML5** – Semantic page structure, category filter controls, location dropdown, reset button, and map container.
- **CSS** – Custom styling using Flexbox, consistent warm stone/greige and forest-green/blue colors, muted tile filtering for the map, floating legend positioning and SweetAlert2 popup styling.
- **JavaScript (jQuery, Axios, Leaflet, SweetAlert2)** – JSON loading with Axios, DOM updates and event handling with jQuery, interactive map rendering and smooth transitions with Leaflet, and custom memory cards with SweetAlert2.

## How to use the application
1. Open the application in your browser.
2. Use the "All Pins", "Concerts", or "Travel" buttons to filter which memories appear on the map.
3. Hover over a pin to see the location name or click a pin to open a popup card with its photo, event/trip title, date, and memory note.
4. Use the "Jump to a location..." dropdown to fly directly to a destination and open its memory card, or click "Reset Map" to zoom back out to the global view.

## Screenshots
<img width="2558" height="1392" alt="image" src="https://github.com/user-attachments/assets/287660a2-14b5-45db-895b-196f3a744be0" />
<img width="2558" height="1390" alt="image" src="https://github.com/user-attachments/assets/4f8ecc04-9607-4895-8641-90ee5d43f91e" />
<img width="2556" height="1383" alt="image" src="https://github.com/user-attachments/assets/263480ad-b624-4bb3-a21d-a9a0d45f7bc9" />


<img width="936" height="774" alt="image" src="https://github.com/user-attachments/assets/d680d524-0a62-4d9c-8c20-bd5cdbe87882" />


<img width="533" height="542" alt="image" src="https://github.com/user-attachments/assets/15079321-97d4-4f9f-bed8-67ee19ec0d1b" />
<img width="652" height="632" alt="image" src="https://github.com/user-attachments/assets/80cdc8bc-7a8b-4417-862d-ac23bcafd502" />





## Known issues / limitations
- Locations that share identical or very close coordinates (such as multiple pins in the same city) can overlap on the map until zoomed in or selected from the dropdown.
- Users can only view already-made pins but not add their own, that could be the next stop to do when developing the website.

## Self-assessment and learning reflection

### What did I succeed in?
- I succeeded in building an interactive, visually nice simple map application using HTML, CSS, and combining .js like jQuery, Axios, Leaflet, and SweetAlert2.
- I got external JSON data loading cleanly, custom pins and popups working with photos, and the filter pills, location dropdown, and reset button working together smoothly without any major issues.
- I refined the UI layout and color consistency so the controls, map tiles, legend, and popups felt a bit more like my personal style.

### What was challenging?
- Getting the layout right across different browser window widths—especially making sure controls wrapped cleanly and that the floating legend in the bottom-right corner wasn't cut off—took a few layout adjustments.
- Getting started with javascript, unsure at first of the order in which things should be written when combining jQuery, SweetAlert2 etc.

### What would I improve if I had more time?
- If I had more time, I would add subtle pin clustering or slight coordinate offsets for nearby pins in the same city, along with extra gallery photos or tags for individual memories. I could maybe also write longer description for the memories!

### What did I learn about HTML, CSS, JavaScript and DOM scripting?
- I practiced structuring clean HTML controls and styling interactive states and overlays with CSS. I learned to do dynamic DOM updates and Leaflet map animations. I think it was really interesting to see how many JavaScript possibilities can be combined! 

### What remained unclear or what would I like to learn more about?
- I would like to learn more about building even richer interactive map features, and also performance optimizations for larger datasets. 

### My self-assessed project grade
- Grade 9/10

## Sources and acknowledgements

### Sources
- Leaflet. No date. Leaflet – An open-source JavaScript library for interactive maps. Accessed 30 November. https://leafletjs.com/
- OpenStreetMap contributors. No date. OpenStreetMap. Accessed 30 November. https://www.openstreetmap.org/
- SweetAlert2. No date. SweetAlert2 – A beautiful, responsive, customizable replacement for JavaScript's popup boxes. Accessed 30 November. https://sweetalert2.github.io/
- Axios. No date. Axios – Promise based HTTP client for the browser and node.js. Accessed 30 November. https://axios-http.com/
- jQuery. No date. jQuery. Accessed 30 November. https://jquery.com/

### AI tools used
- **AI tool used:** Google Gemini
- **How the tool was used:** Used as a coding and UI/design assistant to help structure JavaScript features (dropdown population, popup handling, and map reset), double checked and fine-tuned CSS layout and color consistency, Asked to spot markup/syntax issues before submitting. All code and content were reviewed and tested by me.
