import React, { useState } from 'react';
import { AdminSlidesManager } from './AdminSlidesManager';

interface AdminSlidesWrapperProps {
  editedContent: any;
  setEditedContent: (content: any) => void;
}

export function AdminSlidesWrapper({ editedContent, setEditedContent }: AdminSlidesWrapperProps) {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const categories = editedContent.services.categories;

  const handleUpdateSlides = (slides: any[]) => {
    const newCategories = [...categories];
    newCategories[selectedCategory] = {
      ...newCategories[selectedCategory],
      slides: slides
    };

    setEditedContent({
      ...editedContent,
      services: {
        ...editedContent.services,
        categories: newCategories
      }
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">🎬 Service Slides Manager</h2>
      <p className="text-gray-600 mb-6">
        Manage carousel slides for each service category. Select a category below to edit its slides.
      </p>

      {/* Category Selector */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <label className="block text-sm font-medium text-gray-900 mb-3">Select Service Category:</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((category: any, index: number) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(index)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedCategory === index
                  ? 'border-gray-900 bg-gray-900 text-white shadow-lg'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
              }`}
            >
              <div className="font-semibold text-sm mb-1">{category.title}</div>
              <div className="text-xs opacity-75">
                {category.slides?.length || 0} slides
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Category Slides */}
      <AdminSlidesManager
        categoryId={categories[selectedCategory].id}
        slides={categories[selectedCategory].slides || []}
        onUpdateSlides={handleUpdateSlides}
      />
    </div>
  );
}
