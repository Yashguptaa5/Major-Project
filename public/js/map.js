mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
  container: "map", // container ID
  center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
  zoom: 9, // starting zoom
});

const marker = new mapboxgl.Marker({
    color: '#FF0000', // set marker color
    scale: 1.5        // scale the marker size
  })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(new mapboxgl.Popup({offset: 25})
    .setLngLat(listing.geometry.coordinates)
    .setHTML(`<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`)
    .setMaxWidth("300px"))
  .addTo(map);