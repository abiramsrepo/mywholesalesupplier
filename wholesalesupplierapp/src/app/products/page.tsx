import Link from 'next/link';
import Image from 'next/image';

const categories = [
    { name: 'Meat', slug: 'wholesale-meat', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Meat' },
    { name: 'Beef', slug: 'wholesale-beef', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Beef' },
    { name: 'Lamb', slug: 'wholesale-lamb', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Lamb' },
    { name: 'Poultry', slug: 'wholesale-poultry', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Poultry' },
    { name: 'Chicken', slug: 'wholesale-chicken', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Chicken' },
    { name: 'Turkey', slug: 'wholesale-turkey', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Turkey' },
    { name: 'Cheese', slug: 'wholesale-cheese', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Cheese' },
    { name: 'Seafood', slug: 'wholesale-seafood', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Seafood' },
    { name: 'Dry Goods', slug: 'wholesale-dry-goods', img: 'https://placehold.co/600x400/EFEFEF/333333?text=Dry+Goods' },
];

export default function ProductsHubPage() {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-center text-gray-800">Our Products</h1>
                <p className="text-lg text-center text-gray-600 mt-4 max-w-3xl mx-auto">
                    Explore our extensive catalog of high-quality wholesale products.
                </p>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category) => (
                        <Link key={category.slug} href={`/products/${category.slug}`} className="group block bg-white rounded-lg shadow-lg overflow-hidden">
                            <div className="relative h-64">
                                <Image src={category.img} alt={category.name} layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-gray-800">{category.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
