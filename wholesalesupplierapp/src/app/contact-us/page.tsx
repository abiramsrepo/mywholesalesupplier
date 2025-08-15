export default function ContactUsPage() {
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-800">Get In Touch</h1>
        <p className="text-lg text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          We're here to help. Contact us for new account inquiries, customer support, or any other questions.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Sales & New Accounts</h3>
              <p className="text-gray-700 mt-2">
                Email: <a href="mailto:sales@wholesalesupplierapp.ae" className="text-blue-600 hover:underline">sales@wholesalesupplierapp.ae</a>
              </p>
              <p className="text-gray-700">Phone: [Your Sales Phone Number]</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Customer Support</h3>
              <p className="text-gray-700 mt-2">
                Email: <a href="mailto:support@wholesalesupplierapp.ae" className="text-blue-600 hover:underline">support@wholesalesupplierapp.ae</a>
              </p>
              <p className="text-gray-700">Phone: [Your Support Phone Number]</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Address</h3>
              <p className="text-gray-700 mt-2">[Your Full Physical Address, Dubai, UAE]</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Business Hours</h3>
              <p className="text-gray-700 mt-2">Sunday - Thursday: 8:00 AM - 6:00 PM</p>
              <p className="text-gray-700">Saturday: 9:00 AM - 2:00 PM</p>
            </div>
            {/* Google Map Placeholder */}
            <div className="h-64 bg-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Embedded Google Map</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
            <form className="mt-6 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
