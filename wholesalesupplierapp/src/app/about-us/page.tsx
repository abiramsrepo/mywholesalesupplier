export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-800">About Us</h1>
        <p className="text-lg text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          Learn more about our commitment to quality, reliability, and our clients.
        </p>

        <div className="mt-16 space-y-16">
          {/* Our Mission */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Our Mission</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              To empower food businesses in the UAE with seamless access to high-quality, competitively-priced wholesale supplies, backed by technology and exceptional service.
            </p>
          </section>

          {/* Our Story */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Our Story</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              [Placeholder for a brief history of the company. This section will detail our founding, growth, and the journey to becoming a trusted name in the UAE's food supply industry.]
            </p>
          </section>

          {/* Our Facility */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Our Facility</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              Our state-of-the-art, temperature-controlled storage and logistics network is the backbone of our operation. We ensure that from the moment products arrive at our facility to the moment they are delivered to your door, they are maintained in perfect condition.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center"><span className="text-gray-500">Facility Image 1</span></div>
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center"><span className="text-gray-500">Facility Image 2</span></div>
            </div>
          </section>

          {/* Our Commitment to Quality & Hygiene */}
          <section>
            <h2 className="text-3xl font-semibold text-gray-800">Our Commitment to Quality & Hygiene</h2>
            <p className="mt-4 text-gray-700 max-w-4xl">
              Quality and hygiene are not just buzzwords for us; they are the core of our business. We are proud to be certified with [Placeholder: e.g., HACCP, ISO 22000]. These certifications are a testament to our rigorous standards for food safety, storage, and handling.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
