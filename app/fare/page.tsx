'use client';

import { DollarSign, Clock, FileText, CreditCard } from 'lucide-react';
import { AppProvider } from '@/context/AppContext';
import { Header, BottomNavigation, PageWrapper } from '@/components/Layout';
import { passOptions, fareChart, paymentMethods } from '@/utils/mockData';
import { Badge } from '@/components/Common/Badge';
import { PageLoading } from '@/components/Common/Loading';
import { useApp } from '@/context/AppContext';

function FareContent() {
  const { routes, isLoading } = useApp();

  if (isLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <Header title="Fare Information" showSettings={false} />

      <div className="p-4 space-y-6 md:ml-64">
        {/* Distance-based fare chart */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">
              Distance-Based Fares
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {fareChart.map((item, index) => (
              <div
                key={index}
                className="p-3 bg-[#F5F5F5] rounded-lg flex items-center justify-between"
              >
                <span className="text-sm text-[#666666]">{item.distance}</span>
                <span className="text-lg font-bold text-[#003DA5]">
                  ₹{item.fare}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#999999] mt-3">
            * Fares are subject to change. Students and senior citizens may be
            eligible for reduced fares.
          </p>
        </div>

        {/* Special passes */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Special Passes</h2>
          </div>

          <div className="space-y-3">
            {passOptions.map((pass) => (
              <div
                key={pass.id}
                className="p-4 border border-[#E0E0E0] rounded-lg hover:border-[#003DA5] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A]">{pass.name}</h3>
                    <p className="text-sm text-[#666666] mt-1">
                      {pass.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#003DA5]">₹{pass.price}</p>
                    <p className="text-xs text-[#999999]">{pass.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular routes fare reference */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">
            Popular Routes Fare
          </h2>

          <div className="space-y-3">
            {routes.slice(0, 4).map((route) => (
              <div
                key={route.id}
                className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-lg"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">{route.routeNumber}</Badge>
                    <span className="font-medium text-[#1A1A1A]">
                      {route.routeName}
                    </span>
                  </div>
                  <p className="text-xs text-[#999999] mt-1">
                    {route.distance} km • {route.stops.length} stops
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#003DA5]">
                    ₹{route.fare.distanceBased[route.fare.distanceBased.length - 1]?.fare || route.fare.base}
                  </p>
                  <p className="text-xs text-[#999999]">full fare</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment methods */}
        <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="h-5 w-5 text-[#003DA5]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">
              Payment Methods
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center gap-3 p-3 border border-[#E0E0E0] rounded-lg"
              >
                <div className="w-10 h-10 rounded-full bg-[#E8F0FF] flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-[#003DA5]" />
                </div>
                <span className="font-medium text-[#1A1A1A]">{method.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Help text */}
        <div className="bg-[#E8F0FF] rounded-xl p-4">
          <h3 className="font-semibold text-[#003DA5] mb-2">Need Help?</h3>
          <p className="text-sm text-[#003DA5]">
            For fare inquiries or pass purchases, visit the nearest bus depot or
            call our helpline. Digital pass purchase coming soon!
          </p>
        </div>
      </div>
    </>
  );
}

function FarePage() {
  return (
    <PageWrapper>
      <FareContent />
      <BottomNavigation />
    </PageWrapper>
  );
}

export default function FareLayout() {
  return (
    <AppProvider>
      <FarePage />
    </AppProvider>
  );
}
