import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import { Button } from '../components/ui/button';

const Gallery = () => {
  const [filter, setFilter] = useState<'All' | 'Men' | 'Women' | 'Unisex'>('All');

  const filteredProducts = products.filter(
    (p) => filter === 'All' || p.category === filter
  );

  const categories: ('All' | 'Men' | 'Women' | 'Unisex')[] = ['All', 'Men', 'Women', 'Unisex'];

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col gap-8">
        <div className="space-y-4 text-center md:text-left">
          <h1 className="text-4xl font-bold uppercase tracking-tighter md:text-6xl">
            The Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Browse our selection of premium base garments. Each piece is designed to be the
            perfect canvas for our tailoring expertise.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b pb-6">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? 'default' : 'ghost'}
              className="rounded-none uppercase tracking-widest text-xs"
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
