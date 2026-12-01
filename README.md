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
1. Open the application in your browser (via a local server such as VS Code Live Server or your hosted link).
2. Use the **All Pins**, **Concerts**, or **Travel** buttons to filter which memories appear on the map.
3. Hover over a pin to see the location name or click a pin to open a popup card with its photo, event/trip title, date, and memory note.
4. Use the **Jump to a location...** dropdown to fly directly to a destination and open its memory card, or click **Reset Map** to zoom back out to the global view.

## Screenshots
- Add screenshots of the full map view, active category filters, the **Jump to a location...** dropdown, and a SweetAlert2 memory popup here.

## Known issues / limitations
- Locations that share identical or very close coordinates (such as multiple pins in the same city) can overlap on the map until zoomed in or selected from the dropdown.
- Users can only view already-made pins but not add their own, that could be the next stop to do when developing the website.

## Self-assessment and learning reflection

### What did I succeed in?
- I succeeded in building an interactive, visually cohesive map application using HTML, CSS, jQuery, Axios, Leaflet, and SweetAlert2.
- I got external JSON data loading cleanly, custom pins and popups working with photos, and the filter pills, location dropdown, and reset button working together smoothly.
- I refined the UI layout and color consistency so the controls, map tiles, legend, and popups feel like a unified design.

### What was challenging?
- Getting the layout right across different browser window widths—especially making sure controls wrapped cleanly and that the floating legend in the bottom-right corner wasn't cut off—took a few layout adjustments.
- Keeping colors, spacing, and markup clean across `index.html`, `style.css`, `app.js`, and `locations.json` required careful checking as features were added.

### What would I improve if I had more time?
- If I had more time, I would add subtle pin clustering or slight coordinate offsets for nearby pins in the same city, along with extra gallery photos or tags for individual memories.

### What did I learn about HTML, CSS, JavaScript and DOM scripting?
- I practiced structuring clean HTML controls, styling interactive states and overlays with CSS Flexbox and filters, and wiring user events (`click`, `change`) to dynamic DOM updates and Leaflet map animations. I think it was really interesting to see how many JavaScript possibilities can be combined! 

### What remained unclear or what would I like to learn more about?
- I would like to learn more about building even richer interactive map features, performance optimizations for larger datasets. 

### My self-assessed project grade
- Add your self-assessed grade here (e.g., `8/10 points` or your course rubric score).

## Sources and acknowledgements

### Sources
- Leaflet. No date. Leaflet – An open-source JavaScript library for interactive maps. Accessed 1 December 2026. https://leafletjs.com/
- OpenStreetMap contributors. No date. OpenStreetMap. Accessed 1 December 2026. https://www.openstreetmap.org/
- SweetAlert2. No date. SweetAlert2 – A beautiful, responsive, customizable replacement for JavaScript's popup boxes. Accessed 1 December 2026. https://sweetalert2.github.io/
- Axios. No date. Axios – Promise based HTTP client for the browser and node.js. Accessed 1 December 2026. https://axios-http.com/
- jQuery. No date. jQuery. Accessed 1 December 2026. https://jquery.com/

### AI tools used
- **AI tool used:** Google Gemini
- **How the tool was used:** Used as a coding and UI/design assistant to help structure JavaScript features (dropdown population, popup handling, and map reset), refine CSS layout and color consistency, spot markup/syntax issues, and draft documentation. All code and content were reviewed and tested in the project.
