export const HEADER_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Eyeglasses', path: '/eyeglasses' },
  { label: 'Sunglasses', path: '/sunglasses' },
  { label: 'Kids', path: '/kids' },
  { label: 'Contact Lenses', path: '/contact-lenses' },
  { label: 'Vlog', path: '/vlog' },
  { label: 'Types of Lenses', path: '/shop', hasDropdown: true },
];

export const FRAME_GLASS_DROPDOWN_GROUPS = [
  {
    title: 'Prescription Lenses',
    items: [
      { label: 'Single Vision Lenses', path: '/shop?lensType=Single+Vision', desc: 'Crisp distance & reading clarity' },
      { label: 'Anti-Glare HD Lenses', path: '/shop?lensType=Anti-Glare+HD', desc: 'Zero night halo & glare control' },
      { label: 'Progressive Multifocal', path: '/shop?lensType=Photochromic+%2B+Progressive', desc: 'Near, intermediate & distance in one' },
      { label: '1.60 & 1.67 Ultra-Thin', path: '/eyeglasses', desc: '35% thinner high-power optics' },
      { label: 'Zero-Power Clear Glass', path: '/shop?category=eyeglasses', desc: 'Plano optical clarity for style' },
    ],
  },
  {
    title: 'Sun & Specialty Lenses',
    items: [
      { label: 'Polarized UV400 Lenses', path: '/sunglasses', desc: '99.9% road & water glare block' },
      { label: 'Photochromic Transitions', path: '/shop?lensType=Photochromic+%2B+Progressive', desc: 'Clear indoors, tinted in sunlight' },
      { label: 'Night-Drive Anti-Reflection', path: '/shop?lensType=Anti-Glare+HD', desc: 'Lowers oncoming headlight scatter' },
      { label: 'Kids Polycarbonate Safety', path: '/kids', desc: 'Shatter-resistant impact lenses' },
      { label: 'Digital Screen Comfort', path: '/shop?category=blue-light', desc: '420nm anti-fatigue protection' },
    ],
  },
  {
    title: 'Contact Lens Types',
    items: [
      { label: 'Daily Disposable Lenses', path: '/contact-lenses', desc: 'Fresh 56% water silicone hydrogel' },
      { label: 'Monthly Reusable Clear', path: '/contact-lenses', desc: '140 Dk/t breathable 30-day wear' },
      { label: 'Toric Astigmatism Lenses', path: '/contact-lenses', desc: 'Stabilized cylindrical axis optics' },
      { label: 'Natural Colored Lenses', path: '/contact-lenses', desc: 'Hazel & emerald zero/Rx tints' },
      { label: 'Lens Care & Solutions', path: '/contact-lenses', desc: 'Hydration & deep-clean kits' },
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
      { label: 'Eyewear Vlog & Guides', path: '/vlog' },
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
