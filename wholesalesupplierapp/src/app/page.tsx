import Image from 'next/image';
import Link from 'next/link';

// It's good practice to define components for repeatable sections,
// but for this step, I'll keep it in one file for simplicity.

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="w-full text-center py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800">
            Your Reliable Partner for Wholesale Food Supplies in the UAE
          </h1>
          <p className="mt-4 text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Premium Quality Meat, Poultry, Cheese, and More, Delivered Directly to Your Business.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/products" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors">
              Browse Our Products
            </Link>
            <Link href="/register-account" className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition-colors">
              Open a Business Account
            </Link>
          </div>
          <div className="mt-12">
            {/* Placeholder for a high-quality video or image slideshow */}
            <div className="w-full max-w-5xl mx-auto h-96 bg-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">High-quality visual placeholder</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800">A Full-Range Wholesale Catalog</h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {['Meat', 'Poultry', 'Cheese', 'Seafood', 'Dry Goods', 'Beverages'].map((category) => (
              <Link key={category} href={`/products/wholesale-${category.toLowerCase().replace(' ', '-')}`} className="group">
                <div className="w-full h-40 bg-white rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                  <Image src={`https://placehold.co/400x400/EFEFEF/333333?text=${category}`} alt={category} width={400} height={400} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"/>
                </div>
                <h3 className="mt-4 font-semibold text-lg text-gray-700">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* "Why Choose Us?" Section */}
      <section className="w-full py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800">The Supplier You Can Depend On</h2>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            <div className="p-6">
              <div className="text-3xl font-bold text-blue-600">[ICON]</div>
              <h3 className="mt-4 text-xl font-semibold">Unmatched Quality</h3>
              <p className="mt-2 text-gray-600">Sourced from the best local and international producers.</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-blue-600">[ICON]</div>
              <h3 className="mt-4 text-xl font-semibold">Competitive Wholesale Pricing</h3>
              <p className="mt-2 text-gray-600">Direct sourcing means better prices for your business.</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-blue-600">[ICON]</div>
              <h3 className="mt-4 text-xl font-semibold">Reliable Delivery</h3>
              <p className="mt-2 text-gray-600">On-time, temperature-controlled delivery across the UAE.</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-blue-600">[ICON]</div>
              <h3 className="mt-4 text-xl font-semibold">Dedicated Support</h3>
              <p className="mt-2 text-gray-600">A dedicated account manager for your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Trusted by Businesses Across the UAE</h2>
          <div className="mt-10 flex justify-center items-center gap-8 lg:gap-12 flex-wrap">
            {/* Placeholder for client logos */}
            <span className="text-gray-500 font-semibold">Client Logo 1</span>
            <span className="text-gray-500 font-semibold">Client Logo 2</span>
            <span className="text-gray-500 font-semibold">Client Logo 3</span>
            <span className="text-gray-500 font-semibold">Client Logo 4</span>
          </div>
          <div className="mt-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-left">
              <p className="text-gray-600">"The quality of the meat is consistently excellent. Our chefs are very happy with the products."</p>
              <p className="mt-4 font-bold text-gray-800">- Head Chef, 5-Star Hotel</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-left">
              <p className="text-gray-600">"Reliable deliveries and great customer service. They are a key partner for our catering business."</p>
              <p className="mt-4 font-bold text-gray-800">- Procurement Manager, Events Catering Co.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to Streamline Your Food Supply?</h2>
          <p className="mt-4 max-w-2xl mx-auto">
            Register for a wholesale account today to access our full product list and pricing. Our team will get back to you within 24 hours.
          </p>
          <div className="mt-8">
            <Link href="/register-account" className="px-10 py-4 bg-white text-blue-600 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition-colors">
              Register for an Account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
