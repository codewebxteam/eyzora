import Breadcrumb from '../../../components/common/Breadcrumb';
import VlogDirectory from '../../../components/vlog/VlogDirectory';

export const metadata = {
  title: 'Eyewear Vlog & Optical Style Guides',
  description:
    'Watch & read Eyzora International eyewear vlogs: face-shape frame guides, 420nm blue-cut vs anti-glare HD lens comparisons, polarized driving sun tips, and flagship store tours.',
  keywords: [
    'Eyzora Vlog',
    'Eyewear Styling Guide',
    'Blue Cut Glasses vs Anti Glare',
    'Face Shape Eyeglass Frames',
    'Eyzora Optical Store',
    'Polarized Sunglasses Guide',
  ],
  openGraph: {
    title: 'Eyzora International — SEO Eyewear Vlog & Style Guides',
    description:
      'Expert guides on prescription glasses, Japanese titanium frames, polarized UV400 sunglasses, contact lens care & inside our Eyzora flagship store.',
    type: 'website',
  },
};

export default function VlogPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Vlog & Guides' }]} />
      <VlogDirectory />
    </div>
  );
}
