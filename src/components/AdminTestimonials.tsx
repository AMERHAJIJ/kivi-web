import React from 'react';
import { ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react';

interface AdminTestimonialsProps {
  editedContent: any;
  setEditedContent: (content: any) => void;
}

export function AdminTestimonials({ editedContent, setEditedContent }: AdminTestimonialsProps) {
  const items = editedContent.testimonials.items;

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < items.length) {
      [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
      setEditedContent({
        ...editedContent,
        testimonials: { ...editedContent.testimonials, items: newItems }
      });
    }
  };

  const toggleActive = (index: number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], active: !newItems[index].active };
    setEditedContent({
      ...editedContent,
      testimonials: { ...editedContent.testimonials, items: newItems }
    });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setEditedContent({
      ...editedContent,
      testimonials: { ...editedContent.testimonials, items: newItems }
    });
  };

  const updateTitle = (field: string, value: string) => {
    setEditedContent({
      ...editedContent,
      testimonials: { ...editedContent.testimonials, [field]: value }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">💬 Testimonials / Trust Signals Manager</h2>

      {/* Section Title */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Section Title</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Turkish</label>
            <input
              type="text"
              value={editedContent.testimonials.title}
              onChange={(e) => updateTitle('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">English</label>
            <input
              type="text"
              value={editedContent.testimonials.titleEn}
              onChange={(e) => updateTitle('titleEn', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Arabic</label>
            <input
              type="text"
              value={editedContent.testimonials.titleAr}
              onChange={(e) => updateTitle('titleAr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-4">
        {items.map((item: any, index: number) => (
          <div
            key={item.id}
            className={`bg-white border-2 rounded-xl p-6 ${
              item.active ? 'border-gray-300' : 'border-gray-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold">{item.title || 'Untitled Testimonial'}</h3>
                {item.active ? (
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
                  onClick={() => moveItem(index, 'up')}
                  disabled={index === 0}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveItem(index, 'down')}
                  disabled={index === items.length - 1}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronDown size={18} />
                </button>
                <button
                  onClick={() => toggleActive(index)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    item.active ? 'bg-yellow-500 text-white hover:bg-yellow-600' : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {item.active ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* Turkish */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name (TR)</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(index, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Müşteri 1 or 50+ İş Ortağı"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial / Description (TR)</label>
                  <textarea
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  />
                </div>
              </div>

              {/* English */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name (EN)</label>
                  <input
                    type="text"
                    value={item.titleEn}
                    onChange={(e) => updateItem(index, 'titleEn', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Customer 1 or 50+ Partners"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial / Description (EN)</label>
                  <textarea
                    value={item.descriptionEn}
                    onChange={(e) => updateItem(index, 'descriptionEn', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  />
                </div>
              </div>

              {/* Arabic */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name (AR)</label>
                  <input
                    type="text"
                    value={item.titleAr}
                    onChange={(e) => updateItem(index, 'titleAr', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial / Description (AR)</label>
                  <textarea
                    value={item.descriptionAr}
                    onChange={(e) => updateItem(index, 'descriptionAr', e.target.value)}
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
