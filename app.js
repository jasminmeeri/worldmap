// Leaflet map centered on a global view
const map = L.map('map').setView([30, 15], 2);

// OpenStreetMap (no API key needed)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
}).addTo(map);

// Store all locations, active map markers, and lookup by ID
let allLocations = [];
let markerLayer = L.layerGroup().addTo(map);
let markerById = {};

// Fetch data from locations.json using Axios
function loadLocations() {
  axios.get('locations.json')
    .then(function (response) {
      allLocations = response.data;
      displayMarkers(allLocations);
    })
    .catch(function (error) {
      console.error('Error loading locations:', error);
    });
}

// Create forest green (concert) or blue (travel) pins
function createCustomIcon(category) {
  const pinClass = category === 'concert' ? 'pin-concert' : 'pin-travel';
  return L.divIcon({
    className: '',
    html: `<div class="custom-pin ${pinClass}"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });
}

// Populate the "Jump to a location" dropdown with locations
function populateCityDropdown(locations) {
  const $select = $('#city-select');
  $select.empty();
  $select.append('<option value="">Jump to a location...</option>');

  const sorted = [...locations].sort(function (a, b) {
    return a.city.localeCompare(b.city);
  });

  sorted.forEach(function (place) {
    $select.append(
      `<option value="${place.id}">${place.city} · ${place.title}</option>`
    );
  });
}

// SweetAlert2 popup card for a selected location
function openLocationPopup(place) {
  const badgeClass = place.category === 'concert' ? 'badge-concert' : 'badge-travel';
  const imageHtml = place.image
    ? `<img src="${place.image}" alt="${place.city}" class="popup-image" />`
    : '';

  Swal.fire({
    title: place.city,
    customClass: {
      popup: 'beige-popup'
    },
    html: `
      <span class="popup-badge ${badgeClass}">${place.category}</span>
      ${imageHtml}
      <p style="font-weight: 600; color: #2f5241; margin-bottom: 8px;">
        ${place.title} (${place.date})
      </p>
      <p style="line-height: 1.5; color: #2d3a34;">
        ${place.note}
      </p>
    `,
    confirmButtonText: 'Close',
    confirmButtonColor: '#4a7c63'
  });
}

// Render markers onto the map
function displayMarkers(locations) {
  // Clear existing pins before drawing new ones
  markerLayer.clearLayers();
  markerById = {};

  // Update the pin count in the UI and refresh the city dropdown
  $('#pin-count').text(locations.length);
  populateCityDropdown(locations);

  locations.forEach(function (place) {
    const marker = L.marker([place.lat, place.lng], {
      icon: createCustomIcon(place.category)
    });

    marker.bindTooltip(place.city, { direction: 'top', offset: [0, -8] });

    // Open a SweetAlert2 popup card when a user clicks a pin
    marker.on('click', function () {
      openLocationPopup(place);
    });

    marker.addTo(markerLayer);
    markerById[place.id] = marker;
  });
}

// Filter buttons, city dropdown, and reset button using jQuery
$(document).ready(function () {
  loadLocations();

  $('.filter-btn').on('click', function () {
    // Update active button styling
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    // Filter the data array
    const selectedCategory = $(this).data('category');

    if (selectedCategory === 'all') {
      displayMarkers(allLocations);
    } else {
      const filtered = allLocations.filter(function (place) {
        return place.category === selectedCategory;
      });
      displayMarkers(filtered);
    }
  });

  // Fly to the selected city on map and open its memory popup
  $('#city-select').on('change', function () {
    const selectedId = Number($(this).val());
    if (!selectedId) return;

    const place = allLocations.find(function (item) {
      return item.id === selectedId;
    });

    if (place) {
      map.flyTo([place.lat, place.lng], 11, { duration: 1.2 });
      setTimeout(function () {
        openLocationPopup(place);
      }, 1250);
    }
  });

  // Reset map back to the initial global view when the "Reset Map" button is clicked
  $('#reset-map-btn').on('click', function () {
    $('#city-select').val('');
    map.flyTo([30, 15], 2, { duration: 1.2 });
  });
});