import { Metadata } from 'next';
import Image from 'next/image';

type PageProps = {
  params: { category: string };
};

// This function would typically fetch data from a CMS or database
// For now, we'll use placeholder data.
const getCategoryData = (slug: string) => {
    const formattedName = slug.replace(/-/g, ' ').replace('wholesale ', '');
    const capitalizedName = formattedName.charAt(0).toUpperCase() + formattedName.slice(1);

    // Sample product data for a few categories
    const sampleProducts = {
        'wholesale-meat': [
            { name: 'Australian Wagyu Ribeye, Grade 7-8', origin: 'Australia', packSize: '~2.5kg', img: 'https://placehold.co/400x300?text=Wagyu+Ribeye' },
            { name: 'New Zealand Lamb Chops', origin: 'New Zealand', packSize: '1kg', img: 'https://placehold.co/400x300?text=Lamb+Chops' },
        ],
        'wholesale-cheese': [
            { name: 'Italian Parmesan Reggiano', origin: 'Italy', packSize: '1kg wheel', img: 'https://placehold.co/400x300?text=Parmesan' },
            { name: 'French Brie', origin: 'France', packSize: '500g', img: 'https://placehold.co/400x300?text=Brie' },
        ]
    };

    return {
        name: capitalizedName,
        slug: slug,
        description: `As a leading ${formattedName} distributor in the UAE, we pride ourselves on providing the finest products to our B2B clients. We understand the importance of quality and consistency for your menu, which is why we source our ${formattedName} from certified producers and ensure it meets the highest standards of hygiene and freshness.`,
        products: sampleProducts[slug] || [],
        faqs: [
            { q: `Where do you source your wholesale ${formattedName}?`, a: 'We source from top-certified local and international producers.' },
            { q: `What is your minimum order quantity for ${formattedName}?`, a: 'MOQ varies by product. Please register for an account to get full details.' },
            { q: `Do you offer Halal-certified ${formattedName}?`, a: 'Yes, all our meat and poultry products are Halal-certified.' },
        ]
    };
};

// Dynamic Metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const categoryData = getCategoryData(params.category);
  return {
    title: `Wholesale ${categoryData.name} Supplier in Dubai & UAE | WholesaleSupplierApp.ae`,
    description: `Get premium wholesale ${categoryData.name} in the UAE. We supply high-quality ${categoryData.name} to restaurants, hotels, and caterers. Contact us for bulk pricing!`,
  };
}

export default function CategoryPage({ params }: PageProps) {
    const categoryData = getCategoryData(params.category);

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-gray-800">Premium Wholesale {categoryData.name} Supplier in the UAE</h1>
                <p className="mt-4 text-lg text-gray-700 max-w-4xl">{categoryData.description}</p>

                {/* Sub-Categories (Placeholder) */}
                <div className="my-12">
                    <h2 className="text-2xl font-semibold text-gray-800">Explore Our {categoryData.name} Selection</h2>
                    {/* In a real app, you would list sub-categories like Beef, Lamb for Meat */}
                </div>

                {/* Product Listings */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryData.products.map((product, index) => (
                        <div key={index} className="border rounded-lg shadow-lg overflow-hidden">
                            <div className="relative h-64 bg-gray-200">
                                <Image src={product.img} alt={product.name} layout="fill" objectFit="cover" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold">{product.name}</h3>
                                <p className="mt-2 text-gray-600">Origin: {product.origin}</p>
                                <p className="text-gray-600">Pack Size: {product.packSize}</p>
                                <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                                    View Details & Request Quote
                                </button>
                            </div>
                        </div>
                    ))}
                    {categoryData.products.length === 0 && (
                        <p>Product listings for this category are coming soon.</p>
                    )}
                </div>

                {/* SEO Content Block */}
                <div className="mt-24 max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {categoryData.faqs.map((faq, index) => (
                            <div key={index} className="border-b pb-4">
                                <h3 className="text-xl font-semibold">{faq.q}</h3>
                                <p className="mt-2 text-gray-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
