import React from 'react';
import { ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react';

interface Step {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  titleAr: string;
  description: string;
  descriptionEn: string;
  descriptionAr: string;
  active: boolean;
}

interface AdminHowWeWorkProps {
  editedContent: any;
  setEditedContent: (content: any) => void;
}

export function AdminHowWeWork({ editedContent, setEditedContent }: AdminHowWeWorkProps) {
  const steps = editedContent.howWeWork.steps;

  const moveStep = (index: number, direction: 'up' | 'down') => {
    const newSteps = [...steps];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < steps.length) {
      [newSteps[index], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[index]];
      // Update step numbers
      newSteps.forEach((step, idx) => {
        step.number = idx + 1;
      });
      setEditedContent({
        ...editedContent,
        howWeWork: { ...editedContent.howWeWork, steps: newSteps }
      });
    }
  };

  const toggleActive = (index: number) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], active: !newSteps[index].active };
    setEditedContent({
      ...editedContent,
      howWeWork: { ...editedContent.howWeWork, steps: newSteps }
    });
  };

  const updateStep = (index: number, field: keyof Step, value: any) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setEditedContent({
      ...editedContent,
      howWeWork: { ...editedContent.howWeWork, steps: newSteps }
    });
  };

  const updateTitle = (field: string, value: string) => {
    setEditedContent({
      ...editedContent,
      howWeWork: { ...editedContent.howWeWork, [field]: value }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🔄 How We Work / Process Manager</h2>

      {/* Section Title */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Section Title</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Turkish</label>
            <input
              type="text"
              value={editedContent.howWeWork.title}
              onChange={(e) => updateTitle('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">English</label>
            <input
              type="text"
              value={editedContent.howWeWork.titleEn}
              onChange={(e) => updateTitle('titleEn', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Arabic</label>
            <input
              type="text"
              value={editedContent.howWeWork.titleAr}
              onChange={(e) => updateTitle('titleAr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step: Step, index: number) => (
          <div
            key={step.id}
            className={`bg-white border-2 rounded-xl p-6 ${
              step.active ? 'border-gray-300' : 'border-gray-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #FDF8CF 0%, #D4C89D 100%)', color: '#000' }}
                >
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold">{step.title || 'Untitled Step'}</h3>
                {step.active ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
                    <Eye size={12} /> Active
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-full flex items-center gap-1">
                    <EyeOff size={12} /> Disabled
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => moveStep(index, 'up')}
                  disabled={index === 0}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveStep(index, 'down')}
                  disabled={index === steps.length - 1}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronDown size={18} />
                </button>
                <button
                  onClick={() => toggleActive(index)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    step.active ? 'bg-yellow-500 text-white hover:bg-yellow-600' : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {step.active ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* Turkish */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title (TR)</label>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => updateStep(index, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (TR)</label>
                  <textarea
                    value={step.description}
                    onChange={(e) => updateStep(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  />
                </div>
              </div>

              {/* English */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title (EN)</label>
                  <input
                    type="text"
                    value={step.titleEn}
                    onChange={(e) => updateStep(index, 'titleEn', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (EN)</label>
                  <textarea
                    value={step.descriptionEn}
                    onChange={(e) => updateStep(index, 'descriptionEn', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  />
                </div>
              </div>

              {/* Arabic */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title (AR)</label>
                  <input
                    type="text"
                    value={step.titleAr}
                    onChange={(e) => updateStep(index, 'titleAr', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (AR)</label>
                  <textarea
                    value={step.descriptionAr}
                    onChange={(e) => updateStep(index, 'descriptionAr', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
