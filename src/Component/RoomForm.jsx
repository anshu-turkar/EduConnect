import ListingForm from './ListingForm';

const config = {
  endpoint: 'http://localhost:3000/api/rooms',
  responseKey: 'room',
  noun: 'room',
  heading: 'List a room',
  subtitle: 'Help students find a comfortable place to stay.',
  imageLabel: 'Room images',
  returnPath: '/room',
  initialValues: {
    title: '',
    monthlyRent: '',
    location: '',
    roomType: '',
    availableSeats: '',
    facilities: '',
    description: '',
    contactNumber: ''
  },
  toFormValues: (room) => ({
    title: room.title || '',
    monthlyRent: String(room.monthlyRent ?? ''),
    location: room.location || '',
    roomType: room.roomType || '',
    availableSeats: String(room.availableSeats ?? ''),
    facilities: Array.isArray(room.facilities) ? room.facilities.join(', ') : '',
    description: room.description || '',
    contactNumber: room.contactNumber || ''
  }),
  fields: [
    { name: 'title', label: 'Room title', type: 'text', placeholder: 'e.g. Furnished room near campus', maxLength: 100 },
    { name: 'monthlyRent', label: 'Monthly rent (₹)', type: 'number', placeholder: '8000', min: '0', step: '1' },
    { name: 'location', label: 'Location', type: 'text', placeholder: 'Area, city or nearby college', maxLength: 120 },
    { name: 'roomType', label: 'Room type', type: 'select', placeholder: 'Choose a room type', options: ['Single', 'Sharing', 'PG'] },
    { name: 'availableSeats', label: 'Available seats', type: 'number', placeholder: '1', min: '0', step: '1' },
    { name: 'facilities', label: 'Facilities', type: 'text', placeholder: 'Wi-Fi, furnished, laundry (comma separated)', maxLength: 300 },
    { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Share details about the room, rules, and nearby amenities.', maxLength: 2000 },
    { name: 'contactNumber', label: 'Contact number', type: 'tel', placeholder: '+91 98765 43210', pattern: '\\+?[0-9\\s()-]{7,20}', maxLength: 20 }
  ]
};

function RoomForm({ user }) {
  return <ListingForm config={config} user={user} />;
}

export default RoomForm;
