export default function OurServicePage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-800">Our Services</h1>
        <p className="text-lg text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          We provide a complete, end-to-end solution for your wholesale food supply needs.
        </p>

        <div className="mt-16 space-y-12">
          {/* Logistics and Delivery */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Logistics & Delivery</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              [Placeholder for content about logistics. This will detail our temperature-controlled delivery fleet, our delivery schedule across the UAE, and our commitment to on-time arrivals.]
            </p>
          </section>

          {/* Quality Control */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Quality Control</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              [Placeholder for content about quality control. This section will explain our rigorous process for inspecting incoming products, our storage standards, and how we ensure freshness and quality up to the point of delivery.]
            </p>
          </section>

          {/* Ordering Process */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Ordering Process</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              <b>Phase 1:</b> Getting started is simple. Register for a business account, and one of our dedicated account managers will get in touch to understand your needs, provide you with our full catalog and pricing, and set up your ordering process via phone or email.
            </p>
            <p className="mt-2 text-gray-700 max-w-4xl">
              <b>Phase 2 (Coming Soon):</b> Registered clients will be able to log in to our online portal to view pricing and place orders directly.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
