export const gstPercent = 18

export const durations = [
  { months: 3, discount: 0 },
  { months: 6, discount: 10 },
  { months: 12, discount: 20 },
  { months: 24, discount: 30 },
  { months: 48, discount: 40 },
  { months: 60, discount: 50 },
]

export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    accent: '#2d7df5',
    panel: '#eaf2ff',
    price: 500,
    oldPrice: 1000,
    systems: [
      'Lead Management Software',
      'Employee Management Software',
      'Admission Management Software',
      'Inventory Management Software',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    accent: '#9852f0',
    panel: '#f3ebff',
    price: 1000,
    oldPrice: 2000,
    systems: [
      'Lead Management Software',
      'Employee Management Software',
      'Admission Management Software',
      'Payroll Management Software',
      'Hostel Management Software',
      'Project Management Software',
      'Study-Point Management Software',
      'Website Management Software',
      'Inventory Management Software',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    accent: '#ff7f1f',
    panel: '#fff5e8',
    price: 2000,
    oldPrice: 4000,
    systems: [
      'Lead Management Software',
      'Employee Management Software',
      'Admission Management Software',
      'Hostel Management Software',
      'Project Management Software',
      'Study-Point Management Software',
      'Website Management Software',
      'Inventory Management Software',
    ],
  },
]
