'use client'; // This directive is needed for components with client-side interactivity like form handling

import { useState } from 'react';

export default function RegisterAccountPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real application, you would handle form submission to a backend here.
    // For this prototype, we'll just show a confirmation message.
    setFormSubmitted(true);
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-gray-800">Open Your B2B Wholesale Account</h1>

          {formSubmitted ? (
            <div className="mt-12 p-8 bg-white rounded-lg shadow-md text-center">
              <h2 className="text-2xl font-semibold text-green-600">Thank You!</h2>
              <p className="mt-4 text-gray-700">
                Your application has been received. An account manager will contact you within one business day to finalize your account and provide pricing information.
              </p>
            </div>
          ) : (
            <div className="mt-12 p-8 bg-white rounded-lg shadow-md">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Business Name */}
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">Business Name</label>
                  <input type="text" id="businessName" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>

                {/* TRN */}
                <div>
                  <label htmlFor="trn" className="block text-sm font-medium text-gray-700">TRN (Tax Registration Number)</label>
                  <input type="text" id="trn" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>

                {/* Contact Person */}
                <div>
                  <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700">Contact Person Name</label>
                  <input type="text" id="contactPerson" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <input type="tel" id="phone" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"/>
                  </div>
                </div>

                {/* Business Type */}
                <div>
                  <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">Type of Business</label>
                  <select id="businessType" required className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                    <option>Restaurant</option>
                    <option>Hotel</option>
                    <option>Cafe</option>
                    <option>Caterer</option>
                    <option>Grocery Store</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Delivery Address */}
                <div>
                  <label htmlFor="deliveryAddress" className="block text-sm font-medium text-gray-700">Delivery Address</label>
                  <textarea id="deliveryAddress" rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>

                {/* Product Interests */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">What products are you interested in?</label>
                  <div className="mt-2 space-y-2">
                    {['Meat', 'Poultry', 'Cheese', 'Seafood', 'Dry Goods'].map((item) => (
                      <div key={item} className="flex items-center">
                        <input id={`interest-${item}`} name="interests" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"/>
                        <label htmlFor={`interest-${item}`} className="ml-3 block text-sm text-gray-900">{item}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <div>
                  <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
