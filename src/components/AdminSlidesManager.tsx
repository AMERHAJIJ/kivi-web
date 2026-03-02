import React from 'react';
import { ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react';

interface Slide {
  id: string;
  title: string;
  titleEn: string;
  titleAr: string;
  description: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  active: boolean;
  features: Array<{
    tr: string;
    en: string;
    ar: string;
  }>;
}

interface AdminSlidesManagerProps {
  categoryId: string;
  slides: Slide[];
  onUpdateSlides: (slides: Slide[]) => void;
}

export function AdminSlidesManager({ categoryId, slides, onUpdateSlides }: AdminSlidesManagerProps) {
  const moveSlide = (index: number, direction: 'up' | 'down') => {
    const newSlides = [...slides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < slides.length) {
      [newSlides[index], newSlides[targetIndex]] = [newSlides[targetIndex], newSlides[index]];
      onUpdateSlides(newSlides);
    }
  };

  const toggleSlideActive = (index: number) => {
    const newSlides = [...slides];
    newSlides[index] = { ...newSlides[index], active: !newSlides[index].active };
    onUpdateSlides(newSlides);
  };

  const updateSlide = (index: number, field: keyof Slide, value: any) => {
    const newSlides = [...slides];
    newSlides[index] = { ...newSlides[index], [field]: value };
    onUpdateSlides(newSlides);
  };

  const updateFeature = (slideIndex: number, featureIndex: number, lang: 'tr' | 'en' | 'ar', value: string) => {
    const newSlides = [...slides];
    const newFeatures = [...newSlides[slideIndex].features];
    newFeatures[featureIndex] = { ...newFeatures[featureIndex], [lang]: value };
    newSlides[slideIndex] = { ...newSlides[slideIndex], features: newFeatures };
    onUpdateSlides(newSlides);
  };

  const addFeature = (slideIndex: number) => {
    const newSlides = [...slides];
    const newFeatures = [...newSlides[slideIndex].features, { tr: '', en: '', ar: '' }];
    newSlides[slideIndex] = { ...newSlides[slideIndex], features: newFeatures };
    onUpdateSlides(newSlides);
  };

  const removeFeature = (slideIndex: number, featureIndex: number) => {
    const newSlides = [...slides];
    const newFeatures = newSlides[slideIndex].features.filter((_, i) => i !== featureIndex);
    newSlides[slideIndex] = { ...newSlides[slideIndex], features: newFeatures };
    onUpdateSlides(newSlides);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🔹 Slides Manager - {categoryId}</h2>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-800">
          <strong>📌 Important:</strong> Manage carousel slides for this service category. 
          Only active slides will be shown on the website. Use the up/down arrows to reorder slides.
        </p>
      </div>

      <div className="space-y-6">
        {slides.map((slide, index) => (
          <div 
            key={`${categoryId}-slide-${index}`}
            className={`bg-white border-2 rounded-xl p-6 transition-all ${
              slide.active ? 'border-gray-300' : 'border-gray-200 opacity-60'
            }`}
          >
            {/* Slide Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-gray-500">#{index + 1}</span>
                <h3 className="text-lg font-semibold text-gray-900">
                  {slide.title || 'Untitled Slide'}
                </h3>
                {slide.active ? (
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
                  onClick={() => moveSlide(index, 'up')}
                  disabled={index === 0}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Move Up"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={() => moveSlide(index, 'down')}
                  disabled={index === slides.length - 1}
                  className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Move Down"
                >
                  <ChevronDown size={18} />
                </button>
                <button
                  onClick={() => toggleSlideActive(index)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    slide.active
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {slide.active ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            {/* Slide Content */}
            <div className="space-y-4">
              {/* Turkish */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  🇹🇷 Turkish
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => updateSlide(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={slide.description}
                      onChange={(e) => updateSlide(index, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* English */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  🇬🇧 English
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={slide.titleEn}
                      onChange={(e) => updateSlide(index, 'titleEn', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={slide.descriptionEn}
                      onChange={(e) => updateSlide(index, 'descriptionEn', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Arabic */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  🇸🇦 Arabic
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={slide.titleAr}
                      onChange={(e) => updateSlide(index, 'titleAr', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                      dir="rtl"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={slide.descriptionAr}
                      onChange={(e) => updateSlide(index, 'descriptionAr', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none resize-none"
                      dir="rtl"
                    />
                  </div>
                </div>
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={slide.image}
                  onChange={(e) => updateSlide(index, 'image', e.target.value)}
                  placeholder="https://example.com/image.jpg or assets/images/services/filename.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  💡 Tip: Place images in <code className="bg-gray-100 px-1 rounded">assets/images/services/</code> folder
                </p>
              </div>

              {/* Features */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-gray-700">Features / Bullet Points</label>
                  <button
                    onClick={() => addFeature(index)}
                    className="px-3 py-1 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    + Add Feature
                  </button>
                </div>
                
                {slide.features.map((feature, fIndex) => (
                  <div key={fIndex} className="grid grid-cols-4 gap-2 mb-2">
                    <input
                      type="text"
                      value={feature.tr}
                      onChange={(e) => updateFeature(index, fIndex, 'tr', e.target.value)}
                      placeholder="Turkish"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                    />
                    <input
                      type="text"
                      value={feature.en}
                      onChange={(e) => updateFeature(index, fIndex, 'en', e.target.value)}
                      placeholder="English"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                    />
                    <input
                      type="text"
                      value={feature.ar}
                      onChange={(e) => updateFeature(index, fIndex, 'ar', e.target.value)}
                      placeholder="Arabic"
                      dir="rtl"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => removeFeature(index, fIndex)}
                      className="px-3 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {slides.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No slides available for this category</p>
          <p className="text-gray-400 text-sm mt-2">Add slides in the content data structure</p>
        </div>
      )}
    </div>
  );
}