import { useParams, useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { products, standardAlterations } from '../data/products';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { toast } from 'sonner';
import { Fabric, Alteration } from '../types';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  const [selectedFabric, setSelectedFabric] = useState<Fabric>(product?.fabrics[0] || ({} as Fabric));
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedAlterations, setSelectedAlterations] = useState<Alteration[]>([]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Button onClick={() => navigate('/gallery')} className="mt-4">
          Back to Collection
        </Button>
      </div>
    );
  }

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const toggleAlteration = (alt: Alteration) => {
    setSelectedAlterations((prev) =>
      prev.find((a) => a.id === alt.id)
        ? prev.filter((a) => a.id !== alt.id)
        : [...prev, alt]
    );
  };

  const totalPrice = product.price + selectedAlterations.reduce((sum, alt) => sum + alt.price, 0);

  const handleAddToCart = () => {
    addToCart({
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      productName: product.name,
      image: product.image,
      basePrice: product.price,
      selectedSize,
      selectedFabric,
      alterations: selectedAlterations,
      totalPrice,
    });
    toast.success('Added to your tailoring request');
    navigate('/cart');
  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-[3/4] overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Customization Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div className="space-y-2">
            <h1 className="text-3xl font-bold uppercase tracking-tighter md:text-5xl">
              {product.name}
            </h1>
            <p className="text-2xl text-muted-foreground">${product.price}</p>
            <p className="text-muted-foreground pt-4 leading-relaxed">{product.description}</p>
          </div>

          {/* Fabric Selection */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest">Select Fabric</h3>
            <div className="flex flex-wrap gap-4">
              {product.fabrics.map((fabric) => (
                <button
                  key={fabric.id}
                  onClick={() => setSelectedFabric(fabric)}
                  className={`group flex flex-col items-center gap-2 transition-opacity ${
                    selectedFabric.id === fabric.id ? 'opacity-100' : 'opacity-40 hover:opacity-100'
                  }`}
                >
                  <div
                    className="h-12 w-12 rounded-full border shadow-sm"
                    style={{ backgroundColor: fabric.color }}
                  />
                  <span className="text-[10px] uppercase font-bold tracking-tighter">
                    {fabric.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-widest">Base Size</h3>
              <button className="text-xs underline text-muted-foreground">Size Guide</button>
            </div>
            <RadioGroup
              value={selectedSize}
              onValueChange={setSelectedSize}
              className="flex flex-wrap gap-2"
            >
              {sizes.map((size) => (
                <div key={size}>
                  <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                  <Label
                    htmlFor={`size-${size}`}
                    className="flex h-10 w-12 cursor-pointer items-center justify-center border bg-popover text-sm font-medium transition-all peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground hover:bg-muted"
                  >
                    {size}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Alterations */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest">Custom Tailoring</h3>
            <Accordion type="single" collapsible className="w-full">
              {standardAlterations.map((alt) => (
                <AccordionItem key={alt.id} value={alt.id}>
                  <div className="flex items-center gap-3 px-1">
                    <Checkbox
                      id={`alt-${alt.id}`}
                      checked={selectedAlterations.some((a) => a.id === alt.id)}
                      onCheckedChange={() => toggleAlteration(alt)}
                    />
                    <AccordionTrigger className="flex-1 hover:no-underline py-4">
                      <div className="flex justify-between w-full pr-4">
                        <span className="text-sm font-medium">{alt.name}</span>
                        <span className="text-sm text-muted-foreground">+${alt.price}</span>
                      </div>
                    </AccordionTrigger>
                  </div>
                  <AccordionContent className="pl-9 text-xs text-muted-foreground">
                    {alt.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Summary & CTA */}
          <div className="pt-6 border-t space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold uppercase tracking-widest">Estimated Total</span>
              <span className="text-2xl font-bold">${totalPrice}</span>
            </div>
            <Button
              className="w-full h-14 rounded-none text-lg font-bold uppercase tracking-widest"
              onClick={handleAddToCart}
            >
              Add to Tailoring Request
            </Button>
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
              Free shipping on all tailored orders.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
