'use client';

import { useActionState, useEffect, useState } from 'react'; 
import { initialState, deliveryOptions, quantityOptions } from '../contants';

export default function ProductForm({ 
  action, 
  initialData = {}, 
  buttonText = "Submit",
  title = "Product Form" 
}) {
  const [state, formAction] = useActionState(action, initialState);
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before rendering form values
  useEffect(() => {
    setMounted(true);
  }, []);

  // Get form data (prioritize initialData for edit forms)
  const formData = state?.data || initialData;


  if (!mounted) {
    // Show loading state until component is mounted
    return (
      <div className="max-w-2xl mx-auto">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-8"></div>
          <div className="space-y-6">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 mt-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {title}
      </h1>

      <form action={formAction} className="space-y-6">
        {/* Hidden ID field for edit mode */}
        {initialData.id && (
          <input type="hidden" name="id" value={initialData.id} />
        )}

        {/* General Error */}
        {state?.errors?.general && (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {state.errors.general}
          </div>
        )}

        {/* Product Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            key={`name-${initialData.id || 'new'}`} // Force re-render with key
            defaultValue={initialData.name || formData.name || ''}
            className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
              state?.errors?.name 
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' 
                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="Enter an amazing product name"
          />
          {state?.errors?.name && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {state.errors.name}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            key={`description-${initialData.id || 'new'}`} // Force re-render with key
            defaultValue={initialData.description || formData.description || ''}
            className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 resize-none ${
              state?.errors?.description 
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' 
                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="Describe your product in detail..."
          />
          {state?.errors?.description && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {state.errors.description}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <label htmlFor="image" className="block text-sm font-semibold text-gray-700">
            Image URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            id="image"
            name="image"
            key={`image-${initialData.id || 'new'}`} // Force re-render with key
            defaultValue={initialData.image || formData.image || ''}
            className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
              state?.errors?.image 
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' 
                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="https://example.com/your-amazing-product-image.jpg"
          />
          {state?.errors?.image && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {state.errors.image}
            </p>
          )}
        </div>

        {/* Delivery Types */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700">
            Delivery Options <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {deliveryOptions.map((option) => {
              const isChecked = (initialData.deliveryType || formData.deliveryType || []).includes(option.value);
              return (
                <label
                  key={option.value}
                  className="flex items-center p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
                >
                  <input
                    type="checkbox"
                    name="deliveryType"
                    value={option.value}
                    key={`delivery-${option.value}-${initialData.id || 'new'}`} // Force re-render
                    defaultChecked={isChecked}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
          {state?.errors?.deliveryType && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {state.errors.deliveryType}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div className="space-y-2">
          <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700">
            Quantity <span className="text-red-500">*</span>
          </label>
          <select
            id="quantity"
            name="quantity"
            key={`quantity-${initialData.id || 'new'}`} // Force re-render with key
            defaultValue={initialData.quantity || formData.quantity || ''}
            className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 ${
              state?.errors?.quantity 
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' 
                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
          >
            <option value="">Select quantity</option>
            {quantityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {state?.errors?.quantity && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {state.errors.quantity}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 transform hover:scale-105"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {buttonText}
          </button>
        </div>
      </form>
    </div>
  );
}
