
export const initialState = {
  success: false,
  errors: {},
  data: {}
};

  // Delivery type options
export const deliveryOptions = [
    { value: 'standard', label: 'Standard Delivery' },
    { value: 'express', label: 'Express Delivery' },
    { value: 'overnight', label: 'Overnight Delivery' },
    { value: 'pickup', label: 'Store Pickup' }
  ];

  // Quantity options
export const quantityOptions = [
    { value: '1', label: '1' },
    { value: '5', label: '5' },
    { value: '10', label: '10' },
    { value: '25', label: '25' },
    { value: '50', label: '50' },
    { value: '100', label: '100' }
  ];