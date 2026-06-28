import { motion } from 'framer-motion';
import { ArrowRight, Scissors, Ruler, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const Home = () => {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/hero-shop-fc34f33c-1782688192215.webp"
          alt="Luxury Tailor Shop"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container absolute inset-0 mx-auto flex flex-col justify-center px-4 text-white md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-6"
          >
            <h1 className="text-5xl font-bold uppercase tracking-tighter md:text-7xl">
              Off the Shelf. <br /> Perfected by Hand.
            </h1>
            <p className="text-lg text-white/80 md:text-xl">
              Select from our curated collections of premium garments and have them tailored to
              your exact measurements.
            </p>
            <div className="flex gap-4">
              <Link to="/gallery">
                <Button size="lg" className="rounded-none px-8 text-lg font-semibold uppercase">
                  Explore Collection
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-5xl">How It Works</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our unique process combines the convenience of ready-to-wear with the precision of
            bespoke tailoring.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {[
            {
              icon: Scissors,
              title: '1. Select Your Piece',
              desc: 'Choose from our curated "Off Shelf" designs in premium fabrics.',
            },
            {
              icon: Ruler,
              title: '2. Custom Fit',
              desc: 'Provide your measurements and request specific alterations.',
            },
            {
              icon: Truck,
              title: '3. Perfect Delivery',
              desc: 'Our master tailors finalize your garment and ship it to your door.',
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 text-primary">
                <step.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-5xl">
                Featured Collection
              </h2>
              <p className="text-muted-foreground">The essentials for every modern wardrobe.</p>
            </div>
            <Link to="/gallery" className="flex items-center gap-2 font-bold uppercase tracking-widest hover:text-primary transition-colors">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Executive Blazer',
                price: 595,
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-blazer-5ebade06-1782688191772.webp',
              },
              {
                name: 'Silk Midi Dress',
                price: 450,
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-dress-a341ea0d-1782688193138.webp',
              },
              {
                name: 'Classic White Shirt',
                price: 185,
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-shirt-66ce1cb5-1782688192269.webp',
              },
              {
                name: 'Tailored Trousers',
                price: 295,
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/product-trousers-4deedda0-1782688192144.webp',
              },
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to="/gallery">
                  <div className="aspect-[3/4] overflow-hidden bg-muted mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-bold uppercase tracking-tight">{product.name}</h3>
                  <p className="text-muted-foreground">${product.price}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-5xl">
              Unrivaled Craftsmanship
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every garment that passes through our workshop is treated with the utmost care. Our
              master tailors have decades of experience in traditional hand-finishing techniques,
              ensuring that your "off-the-shelf" purchase fits as if it were made specifically
              for you from the start.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <p className="font-medium">Hand-stitched details</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <p className="font-medium">Premium natural fabrics</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <p className="font-medium">Precision laser cutting</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 aspect-square overflow-hidden">
            <img
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/27ff83a4-5103-4167-80b2-cb30a6713f9d/process-measuring-3b6bdf3d-1782688192746.webp"
              alt="Craftsmanship"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
