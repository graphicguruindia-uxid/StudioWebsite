export const services = [
  {
    id: 'cut',
    name: 'Precision Cut',
    description: 'Tailored to your face shape and hair type',
    price: 65,
    duration: 45,
    category: 'hair',
    popular: true,
  },
  {
    id: 'color',
    name: 'Full Color',
    description: 'Rich, long-lasting color with premium products',
    price: 120,
    duration: 90,
    category: 'color',
    popular: true,
  },
  {
    id: 'blowout',
    name: 'Blowout & Style',
    description: 'Sleek blow-dry with your choice of finish',
    price: 55,
    duration: 40,
    category: 'hair',
    popular: false,
  },
  {
    id: 'balayage',
    name: 'Balayage',
    description: 'Hand-painted highlights for a natural look',
    price: 180,
    duration: 120,
    category: 'color',
    popular: true,
  },
  {
    id: 'treatment',
    name: 'Deep Conditioning',
    description: 'Restorative treatment for damaged hair',
    price: 45,
    duration: 30,
    category: 'treatment',
    popular: false,
  },
  {
    id: 'keratin',
    name: 'Keratin Smoothing',
    description: 'Smooths frizz and adds shine for weeks',
    price: 200,
    duration: 150,
    category: 'treatment',
    popular: false,
  },
  {
    id: 'highlight',
    name: 'Partial Highlights',
    description: 'Brighten your look with dimensional color',
    price: 100,
    duration: 75,
    category: 'color',
    popular: false,
  },
  {
    id: 'consult',
    name: 'Style Consultation',
    description: 'One-on-one session to find your perfect look',
    price: 35,
    duration: 30,
    category: 'consult',
    popular: false,
  },
];

export const stylists = [
  { id: 'maya', name: 'Maya', role: 'Senior Stylist', rating: 4.9, reviews: 142, image: 'M' },
  { id: 'james', name: 'James', role: 'Color Specialist', rating: 4.8, reviews: 98, image: 'J' },
  { id: 'sora', name: 'Sora', role: 'Creative Director', rating: 5.0, reviews: 204, image: 'S' },
  { id: 'luna', name: 'Luna', role: 'Stylist', rating: 4.7, reviews: 76, image: 'L' },
];

export const loyaltyTiers = [
  { stamps: 0, name: 'Bronze', benefit: 'Welcome drink on every visit', color: '#CD7F32' },
  { stamps: 5, name: 'Silver', benefit: '10% off all services', color: '#C0C0C0' },
  { stamps: 10, name: 'Gold', benefit: '15% off + free treatment', color: '#D4A84B' },
  { stamps: 15, name: 'Platinum', benefit: '20% off + VIP perks', color: '#E5E4E2' },
];

export const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
];

export const styleQuestions = [
  {
    id: 1,
    question: "How would you describe your daily style?",
    options: [
      { id: 'a', label: 'Effortless & natural', icon: '🌿' },
      { id: 'b', label: 'Polished & professional', icon: '💼' },
      { id: 'c', label: 'Edgy & adventurous', icon: '⚡' },
      { id: 'd', label: 'Romantic & soft', icon: '🌸' },
    ],
  },
  {
    id: 2,
    question: "How much time do you spend on your hair daily?",
    options: [
      { id: 'a', label: '5 min — wash & go', icon: '⏱️' },
      { id: 'b', label: '10-15 min — quick style', icon: '💨' },
      { id: 'c', label: '20-30 min — full routine', icon: '✨' },
      { id: 'd', label: 'I love spending time on it!', icon: '👑' },
    ],
  },
  {
    id: 3,
    question: "What's your hair goal right now?",
    options: [
      { id: 'a', label: 'Grow it longer & healthy', icon: '🌱' },
      { id: 'b', label: 'Big change — something new', icon: '🦋' },
      { id: 'c', label: 'Low maintenance & easy', icon: '😌' },
      { id: 'd', label: 'More volume & body', icon: '🔄' },
    ],
  },
];

export const styleRecommendations = {
  a: {
    style: 'Effortless Waves',
    description: 'A low-maintenance look that enhances your natural texture',
    services: ['cut', 'balayage'],
    products: ['Texturizing Spray', 'Sea Salt Mist'],
  },
  b: {
    style: 'Sleek & Polished',
    description: 'Clean lines and a refined finish for the modern professional',
    services: ['cut', 'blowout', 'keratin'],
    products: ['Smoothing Serum', 'Heat Protectant'],
  },
  c: {
    style: 'Textured Edge',
    description: 'Bold cuts and dimensional color that make a statement',
    services: ['cut', 'color', 'highlight'],
    products: ['Pomade', 'Dry Shampoo'],
  },
  d: {
    style: 'Soft Romance',
    description: 'Dreamy layers and warm tones for a feminine aesthetic',
    services: ['cut', 'color', 'treatment'],
    products: ['Leave-in Conditioner', 'Hair Oil'],
  },
};

export const waitTimes = [
  { day: 'Mon', morning: 5, afternoon: 12, evening: 8 },
  { day: 'Tue', morning: 10, afternoon: 15, evening: 6 },
  { day: 'Wed', morning: 8, afternoon: 20, evening: 10 },
  { day: 'Thu', morning: 15, afternoon: 25, evening: 12 },
  { day: 'Fri', morning: 20, afternoon: 35, evening: 30 },
  { day: 'Sat', morning: 40, afternoon: 50, evening: 35 },
  { day: 'Sun', morning: 5, afternoon: 8, evening: 5 },
];