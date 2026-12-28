'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStore } from '../../../context/StoreContext';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ProfileOverview from '../../../components/account/ProfileOverview';
import SavedPrescriptions from '../../../components/account/SavedPrescriptions';
import OrderHistoryList from '../../../components/account/OrderHistoryList';
import SavedAddresses from '../../../components/account/SavedAddresses';

function AccountContent() {
  const { orders, prescriptions, appointments } = useStore();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'orders');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Customer Account' }]} />
      <ProfileOverview ordersCount={orders.length} rxCount={prescriptions.length} appointments={appointments} />

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'orders', label: `My Orders (${Math.min(orders.length, 5)}/5)` },
          { id: 'prescriptions', label: 'Saved Prescriptions' },
          { id: 'addresses', label: 'Saved Addresses' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === tab.id
                ? 'bg-[#2D493B] text-white shadow-xs'
                : 'border border-[#355545] bg-[#1F352A] text-[#CFC4B2] hover:border-[#FF7F50]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'orders' && <OrderHistoryList orders={orders} />}
      {activeTab === 'prescriptions' && <SavedPrescriptions />}
      {activeTab === 'addresses' && <SavedAddresses />}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#CFC4B2]">Loading account...</div>}>
      <AccountContent />
    </Suspense>
  );
}
