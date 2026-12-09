// Shared sample map data (Kansas City area, matching the sample hotel list) for
// the Browse Hotels map. Imported by both the filter rail's inline preview
// (ViewMapField) and the full-screen MapDialog so the preview circle and the
// dialog always plot the same properties.
export const mapHotels = [
  { id: '1', name: 'Hilton Garden Inn Overland Park', location: 'Overland Park, KS', lat: 38.9795, lng: -94.6705, price: 250, rating: 4.5, reviews: 120 },
  { id: '2', name: 'Sheraton Overland Park', location: 'Overland Park, KS', lat: 38.9811, lng: -94.6673, price: 289, rating: 4.6, reviews: 980 },
  { id: '3', name: 'The Grand Riverside Hotel', location: 'Overland Park, KS', lat: 38.988, lng: -94.6751, price: 415, rating: 4.8, reviews: 540 },
  { id: '4', name: 'Courtyard by Marriott Downtown', location: 'Overland Park, KS', lat: 38.9782, lng: -94.6727, price: 332, rating: 4.7, reviews: 760 },
  { id: '5', name: 'Residence Inn Lenexa', location: 'Lenexa, KS', lat: 38.9775, lng: -94.6776, price: 268, rating: 4.4, reviews: 610 },
  { id: '6', name: 'Hyatt Place Leawood', location: 'Leawood, KS', lat: 38.9866, lng: -94.671, price: 305, rating: 4.5, reviews: 430 },
]

export const eventLocation = { lat: 38.982, lng: -94.67, label: 'Tournament venue' }
