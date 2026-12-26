import Breadcrumb from '../../../components/common/Breadcrumb';
import PolicyDocument from '../../../components/policies/PolicyDocument';
import { POLICIES } from '../../../components/policies/policyData';

export const metadata = { title: 'Shipping Policy' };

export default function ShippingPolicyPage() {
  const doc = POLICIES.shipping;
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: doc.title }]} />
      <PolicyDocument title={doc.title} updatedOn={doc.updatedOn} sections={doc.sections} />
    </div>
  );
}
