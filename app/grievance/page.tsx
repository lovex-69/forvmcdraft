'use client';

import { useState } from 'react';
import { MessageSquare, HelpCircle, ExternalLink } from 'lucide-react';
import { AppProvider } from '@/context/AppContext';
import { Header, BottomNavigation, PageWrapper } from '@/components/Layout';
import { GrievanceForm } from '@/components/Forms';
import { Modal } from '@/components/Modals';
import { Button } from '@/components/Common/Button';
import { PageLoading } from '@/components/Common/Loading';
import { useApp } from '@/context/AppContext';

function GrievanceContent() {
  const { isLoading } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'new' | 'track' | 'faq'>('new');

  if (isLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <Header title="Report Issue" showSettings={false} />

      <div className="p-4 space-y-4 md:ml-64">
        {/* Tab switcher */}
        <div className="flex bg-white rounded-lg p-1 border border-[#E0E0E0]">
          {(['new', 'track', 'faq'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-[#003DA5] text-white'
                  : 'text-[#666666] hover:bg-[#F5F5F5]'
              }`}
            >
              {tab === 'new' && 'New Complaint'}
              {tab === 'track' && 'Track'}
              {tab === 'faq' && 'FAQ'}
            </button>
          ))}
        </div>

        {activeTab === 'new' && (
          <>
            {/* Quick categories */}
            <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
              <h3 className="font-semibold text-[#1A1A1A] mb-3">
                Submit a Complaint
              </h3>
              <p className="text-sm text-[#666666] mb-4">
                Your feedback helps us improve our services. Select a category
                to start your complaint.
              </p>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                leftIcon={<MessageSquare className="h-5 w-5" />}
                onClick={() => setShowForm(true)}
              >
                File New Complaint
              </Button>
            </div>

            {/* Recent activity placeholder */}
            <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
              <h3 className="font-semibold text-[#1A1A1A] mb-3">
                Recent Complaints
              </h3>
              <div className="text-center py-6 text-[#999999]">
                <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No recent complaints</p>
                <p className="text-xs mt-1">
                  Your submitted complaints will appear here
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'track' && (
          <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
            <h3 className="font-semibold text-[#1A1A1A] mb-3">
              Track Your Complaint
            </h3>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Enter Grievance ID (e.g., G123ABC)"
                className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5]"
              />

              <Button variant="primary" className="w-full">
                Track Complaint
              </Button>
            </div>

            <div className="mt-6 p-4 bg-[#F5F5F5] rounded-lg">
              <p className="text-sm text-[#666666]">
                <strong>Tip:</strong> Your grievance ID is provided when you
                submit a complaint. It starts with 'G' followed by alphanumeric
                characters.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="bg-white rounded-xl p-4 border border-[#E0E0E0]">
            <h3 className="font-semibold text-[#1A1A1A] mb-3">
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              <div className="border-b border-[#E0E0E0] pb-3">
                <h4 className="font-medium text-[#1A1A1A]">
                  How long does it take to resolve a complaint?
                </h4>
                <p className="text-sm text-[#666666] mt-1">
                  Most complaints are resolved within 7-10 business days.
                  Complex issues may take longer.
                </p>
              </div>

              <div className="border-b border-[#E0E0E0] pb-3">
                <h4 className="font-medium text-[#1A1A1A]">
                  Can I remain anonymous?
                </h4>
                <p className="text-sm text-[#666666] mt-1">
                  Yes, you can file a complaint without providing contact
                  information. However, we cannot update you on the progress.
                </p>
              </div>

              <div className="border-b border-[#E0E0E0] pb-3">
                <h4 className="font-medium text-[#1A1A1A]">
                  What if I'm not satisfied with the resolution?
                </h4>
                <p className="text-sm text-[#666666] mt-1">
                  You can escalate your complaint to higher authorities or
                  contact the Grievance Cell directly.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-[#1A1A1A]">
                  How do I contact support directly?
                </h4>
                <p className="text-sm text-[#666666] mt-1">
                  Call our helpline at 1800-XXX-XXXX (Mon-Sat, 8AM-8PM) or
                  email support@gsrtc.in
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Emergency contacts */}
        <div className="bg-[#FDECEA] rounded-xl p-4">
          <h3 className="font-semibold text-[#E74C3C] mb-2">Emergency Contacts</h3>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Women Helpline:</strong> 1091
            </p>
            <p>
              <strong>Police:</strong> 100
            </p>
            <p>
              <strong>GSRTC Helpline:</strong> 1800-XXX-XXXX
            </p>
          </div>
        </div>
      </div>

      {/* Grievance form modal */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title="File a Complaint"
        size="lg"
      >
        <GrievanceForm
          onSubmit={(data) => {
            console.log('Grievance submitted:', data);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      </Modal>
    </>
  );
}

function GrievancePage() {
  return (
    <PageWrapper>
      <GrievanceContent />
      <BottomNavigation />
    </PageWrapper>
  );
}

export default function GrievanceLayout() {
  return (
    <AppProvider>
      <GrievancePage />
    </AppProvider>
  );
}
