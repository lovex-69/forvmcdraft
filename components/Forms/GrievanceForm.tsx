'use client';

import { useState } from 'react';
import {
  Camera,
  Video,
  ChevronRight,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/Common/Button';
import { Badge } from '@/components/Common/Badge';
import { grievanceCategories, generateGrievanceId } from '@/utils/mockData';
import { GrievanceCategory } from '@/types';
import { cn } from '@/utils/cn';

interface GrievanceFormProps {
  onSubmit?: (data: GrievanceFormData) => void;
  onCancel?: () => void;
}

export interface GrievanceFormData {
  category: GrievanceCategory;
  description: string;
  busNumber?: string;
  routeNumber?: string;
  contactPhone?: string;
  contactEmail?: string;
  attachments: {
    photo?: File;
    video?: File;
  };
}

type FormStep = 'category' | 'details' | 'contact' | 'review';

const steps: FormStep[] = ['category', 'details', 'contact', 'review'];

export function GrievanceForm({ onSubmit, onCancel }: GrievanceFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>('category');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [grievanceId, setGrievanceId] = useState('');

  const [formData, setFormData] = useState<GrievanceFormData>({
    category: 'other',
    description: '',
    busNumber: '',
    routeNumber: '',
    contactPhone: '',
    contactEmail: '',
    attachments: {},
  });

  const currentStepIndex = steps.indexOf(currentStep);

  const handleCategorySelect = (category: GrievanceCategory) => {
    setFormData({ ...formData, category });
    setCurrentStep('details');
  };

  const handleDetailsSubmit = () => {
    setCurrentStep('contact');
  };

  const handleContactSubmit = () => {
    setCurrentStep('review');
  };

  const handleReviewSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newGrievanceId = generateGrievanceId();
    setGrievanceId(newGrievanceId);
    setIsSuccess(true);
    setIsSubmitting(false);

    onSubmit?.(formData);
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-xl p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-[#E8F5E9] flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-[#2ECC71]" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Complaint Submitted!</h3>
        <p className="text-[#666666] mb-4">
          Your grievance has been registered successfully.
        </p>
        <div className="inline-block bg-[#F5F5F5] rounded-lg px-4 py-2 mb-4">
          <p className="text-sm text-[#999999]">Grievance ID</p>
          <p className="text-lg font-bold text-[#003DA5]">{grievanceId}</p>
        </div>
        <p className="text-sm text-[#666666]">
          You can track your complaint using this ID.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      {/* Progress indicator */}
      <div className="border-b border-[#E0E0E0] p-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  index < currentStepIndex
                    ? 'bg-[#2ECC71] text-white'
                    : index === currentStepIndex
                    ? 'bg-[#003DA5] text-white'
                    : 'bg-[#F5F5F5] text-[#999999]'
                )}
              >
                {index < currentStepIndex ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-12 h-0.5 mx-2',
                    index < currentStepIndex ? 'bg-[#2ECC71]' : 'bg-[#E0E0E0]'
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="p-4">
        {currentStep === 'category' && (
          <div className="space-y-3">
            <h3 className="font-semibold text-[#1A1A1A] mb-4">
              What type of issue are you reporting?
            </h3>
            {grievanceCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategorySelect(cat.value as GrievanceCategory)}
                className={cn(
                  'w-full flex items-center justify-between p-4 rounded-lg border transition-all',
                  formData.category === cat.value
                    ? 'border-[#003DA5] bg-[#E8F0FF]'
                    : 'border-[#E0E0E0] hover:border-[#003DA5] hover:bg-[#F5F5F5]'
                )}
              >
                <span className="font-medium text-[#1A1A1A]">{cat.label}</span>
                <ChevronRight className="h-5 w-5 text-[#999999]" />
              </button>
            ))}
          </div>
        )}

        {currentStep === 'details' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#1A1A1A]">Provide Details</h3>

            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">
                Description (max 200 characters)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value.slice(0, 200) })
                }
                placeholder="Describe the issue in detail..."
                className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5] resize-none"
                rows={4}
              />
              <p className="text-xs text-[#999999] text-right mt-1">
                {formData.description.length}/200
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#666666] mb-1">
                  Bus Number (Optional)
                </label>
                <input
                  type="text"
                  value={formData.busNumber}
                  onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                  placeholder="VG-01-AB-1234"
                  className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#666666] mb-1">
                  Route Number (Optional)
                </label>
                <input
                  type="text"
                  value={formData.routeNumber}
                  onChange={(e) => setFormData({ ...formData, routeNumber: e.target.value })}
                  placeholder="101"
                  className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#666666] mb-2">
                Attachments (Optional)
              </label>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  leftIcon={<Camera className="h-4 w-4" />}
                  onClick={() => {
                    // Simulate photo upload
                    setFormData({
                      ...formData,
                      attachments: {
                        ...formData.attachments,
                        photo: new File([''], 'photo.jpg'),
                      },
                    });
                  }}
                >
                  Add Photo
                </Button>
                <Button
                  variant="outline"
                  leftIcon={<Video className="h-4 w-4" />}
                  onClick={() => {
                    // Simulate video upload
                    setFormData({
                      ...formData,
                      attachments: {
                        ...formData.attachments,
                        video: new File([''], 'video.mp4'),
                      },
                    });
                  }}
                >
                  Record Video
                </Button>
              </div>
              {(formData.attachments.photo || formData.attachments.video) && (
                <p className="text-sm text-[#2ECC71] mt-2 flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" />
                  Attachment added
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="ghost" onClick={() => setCurrentStep('category')}>
                Back
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleDetailsSubmit}
                disabled={!formData.description}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'contact' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#1A1A1A]">Contact Information (Optional)</h3>
            <p className="text-sm text-[#666666]">
              We may contact you for updates on your complaint.
            </p>

            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#666666] mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                placeholder="your@email.com"
                className="w-full p-3 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003DA5]"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="ghost" onClick={() => setCurrentStep('details')}>
                Back
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleContactSubmit}
              >
                Review Complaint
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'review' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-[#1A1A1A]">Review Your Complaint</h3>

            <div className="bg-[#F5F5F5] rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-[#666666]">Category</span>
                <Badge variant="info">
                  {grievanceCategories.find((c) => c.value === formData.category)?.label}
                </Badge>
              </div>

              <div>
                <p className="text-sm text-[#666666]">Description</p>
                <p className="text-sm text-[#1A1A1A]">{formData.description || 'None'}</p>
              </div>

              {formData.busNumber && (
                <div className="flex justify-between">
                  <span className="text-sm text-[#666666]">Bus Number</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">{formData.busNumber}</span>
                </div>
              )}

              {formData.routeNumber && (
                <div className="flex justify-between">
                  <span className="text-sm text-[#666666]">Route Number</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">{formData.routeNumber}</span>
                </div>
              )}

              {formData.contactPhone && (
                <div className="flex justify-between">
                  <span className="text-sm text-[#666666]">Contact</span>
                  <span className="text-sm font-medium text-[#1A1A1A]">{formData.contactPhone}</span>
                </div>
              )}
            </div>

            <div className="bg-[#FFF3E0] p-3 rounded-lg flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-[#FF9500] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#CC7700]">
                False complaints may result in legal action. Please ensure all
                information is accurate.
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="ghost" onClick={() => setCurrentStep('contact')}>
                Back
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleReviewSubmit}
                isLoading={isSubmitting}
              >
                Submit Complaint
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Cancel button */}
      {onCancel && currentStep === 'category' && (
        <div className="p-4 border-t border-[#E0E0E0]">
          <Button variant="ghost" className="w-full" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
