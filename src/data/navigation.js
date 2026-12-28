export const HEADER_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Eyeglasses', path: '/eyeglasses' },
  { label: 'Sunglasses', path: '/sunglasses' },
  { label: 'Types of Frames', path: '/shop', hasDropdown: true },
  { label: 'Kids', path: '/kids' },
  { label: 'Contact Lenses', path: '/contact-lenses' },
  { label: 'Eye Exam', path: '/eye-exam' },
];

export const FRAME_GLASS_DROPDOWN_GROUPS = [
  {
    title: 'Frame Shapes',
    items: [
      { label: 'Square Frames', path: '/shop?shape=Square', desc: 'Crisp architectural lines' },
      { label: 'Round Vintage', path: '/shop?shape=Round', desc: 'Timeless keyhole & wire rims' },
      { label: 'Classic Rectangle', path: '/shop?shape=Rectangle', desc: 'Boardroom & everyday clarity' },
      { label: 'Pilot Aviator', path: '/shop?shape=Aviator', desc: 'Double-bridge sun & Rx icons' },
      { label: 'Sculpted Cat-Eye', path: '/shop?shape=Cat-Eye', desc: 'Lifted feminine browline' },
      { label: 'Geometric Hex', path: '/shop?shape=Geometric', desc: 'Modern editorial silhouettes' },
    ],
  },
  {
    title: 'Rim & Material',
    items: [
      { label: 'Full Rim Frames', path: '/shop?frameType=Full+Rim', desc: 'Bold acetate & metal edges' },
      { label: 'Half Rim / Semi-Rimless', path: '/shop?frameType=Half+Rim', desc: 'Minimalist suspended lens' },
      { label: 'Rimless Chassis', path: '/shop?frameType=Rimless', desc: 'Ultra-light zero-border look' },
      { label: 'Japanese Titanium', path: '/shop?material=Japanese+Titanium', desc: '10g–13g hypoallergenic flex' },
      { label: 'Italian Acetate', path: '/shop?material=Italian+Acetate', desc: 'Hand-polished tortoise & crystal' },
    ],
  },
  {
    title: 'Glass & Lens Types',
    items: [
      { label: 'Blue-Cut Computer Glasses', path: '/blue-cut', desc: '420nm digital screen shield' },
      { label: 'Single Vision Prescription', path: '/eyeglasses', desc: 'Custom distance or reading Rx' },
      { label: 'Polarized UV400 Sun', path: '/sunglasses', desc: 'Zero-glare driving & outdoor' },
      { label: 'Anti-Glare HD Night Drive', path: '/shop?lensType=Anti-Glare+HD', desc: 'Removes headlight halos' },
      { label: 'Photochromic Transitions', path: '/shop?lensType=Photochromic+%2B+Progressive', desc: 'Clear indoors, dark in sun' },
      { label: 'Explore All Eyewear', path: '/shop', desc: 'Browse complete catalog' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Eyewear',
    links: [
      { label: 'Eyeglasses', path: '/eyeglasses' },
      { label: 'Sunglasses', path: '/sunglasses' },
      { label: 'Blue-Cut Glasses', path: '/blue-cut' },
      { label: 'Kids Eyewear', path: '/kids' },
      { label: 'Contact Lenses', path: '/contact-lenses' },
    ],
  },
  {
    title: 'Services & Account',
    links: [
      { label: 'Book Eye Exam', path: '/eye-exam' },
      { label: 'About Us & Studios', path: '/about' },
      { label: 'Contact & WhatsApp', path: '/contact' },
      { label: 'Track My Order', path: '/track-order' },
      { label: 'My Orders (Last 5)', path: '/account?tab=orders' },
      { label: 'Saved Prescriptions', path: '/account?tab=prescriptions' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
      { label: 'Shipping Policy', path: '/shipping-policy' },
      { label: 'Return & Refund Policy', path: '/return-refund-policy' },
    ],
  },
];
