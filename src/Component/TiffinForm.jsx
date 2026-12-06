import ListingForm from './ListingForm';

const config = {
  endpoint: 'http://localhost:3000/api/tiffins',
  responseKey: 'tiffin',
  noun: 'tiffin service',
  heading: 'List your tiffin service',
  subtitle: 'Connect your home-cooked meals with students nearby.',
  imageLabel: 'Food images',
  returnPath: '/tiffin',
  initialValues: {
    serviceName: '',
    monthlyPrice: '',
    perDayPrice: '',
    foodType: '',
    mealType: '',
    deliveryLocation: '',
    description: '',
    contactNumber: ''
  },
  toFormValues: (tiffin) => ({
    serviceName: tiffin.serviceName || '',
    monthlyPrice: String(tiffin.monthlyPrice ?? ''),
    perDayPrice: String(tiffin.perDayPrice ?? ''),
    foodType: tiffin.foodType || '',
    mealType: tiffin.mealType || '',
    deliveryLocation: tiffin.deliveryLocation || '',
    description: tiffin.description || '',
    contactNumber: tiffin.contactNumber || ''
  }),
  fields: [
    { name: 'serviceName', label: 'Service name', type: 'text', placeholder: 'e.g. Campus Kitchen', maxLength: 100 },
    { name: 'monthlyPrice', label: 'Monthly price (₹)', type: 'number', placeholder: '3500', min: '0', step: '1' },
    { name: 'perDayPrice', label: 'Per-day price (₹)', type: 'number', placeholder: '150', min: '0', step: '1' },
    { name: 'foodType', label: 'Food type', type: 'select', placeholder: 'Choose food type', options: ['Veg', 'Non-Veg'] },
    { name: 'mealType', label: 'Meal type', type: 'select', placeholder: 'Choose meal type', options: ['Lunch', 'Dinner', 'Both'] },
    { name: 'deliveryLocation', label: 'Delivery location', type: 'text', placeholder: 'Areas or neighborhoods served', maxLength: 120 },
    { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe the menu, delivery schedule, and service.', maxLength: 2000 },
    { name: 'contactNumber', label: 'Contact number', type: 'tel', placeholder: '+91 98765 43210', pattern: '\\+?[0-9\\s()-]{7,20}', maxLength: 20 }
  ]
};

function TiffinForm({ user }) {
  return <ListingForm config={config} user={user} />;
}

export default TiffinForm;
