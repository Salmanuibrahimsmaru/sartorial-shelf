import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import MeasurementForm from '../components/cart/MeasurementForm';
import { useState } from 'react';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleCheckout = () => {
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="space-y-6"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold uppercase tracking-tighter">Request Received</h1>
          <p className="mx-auto max-w-md text-muted-foreground">
            Your tailoring request has been sent to our master tailors. We will review your
            measurements and get in touch within 24 hours.
          </p>
          <Link to="/gallery">
            <Button className="mt-8 rounded-none px-10 py-6 uppercase tracking-widest">
              Back to Gallery
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <ShoppingBag className="mb-6 h-16 w-16 text-muted-foreground/30" />
        <h2 className="text-2xl font-bold uppercase tracking-tighter">Your bag is empty</h2>
        <p className="mt-2 text-muted-foreground">
          You haven't added any tailoring requests yet.
        </p>
        <Link to="/gallery">
          <Button variant="outline" className="mt-8 rounded-none border-primary px-10 uppercase tracking-widest">
            Explore Collection
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="mb-8">
        <Link
          to="/gallery"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Continue Shopping
        </Link>
        <h1 className="mt-4 text-4xl font-bold uppercase tracking-tighter md:text-5xl">
          Your Tailoring Request
        </h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-12">
          {/* Cart Items */}
          <div className="space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col gap-6 border-b pb-6 sm:flex-row"
                >
                  <div className="aspect-[3/4] h-40 w-32 overflow-hidden bg-muted flex-shrink-0">
                    <img src={item.image} alt={item.productName} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold uppercase tracking-tight">{item.productName}</h3>
                        <span className="font-bold">${item.totalPrice}</span>
                      </div>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">
                        Size: {item.selectedSize} | Fabric: {item.selectedFabric.name}
                      </p>
                      
                      {item.alterations.length > 0 && (
                        <div className="mt-4 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Requested Alterations:</p>
                          <ul className="text-xs text-muted-foreground">
                            {item.alterations.map((alt) => (
                              <li key={alt.id}>• {alt.name} (+${alt.price})</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="text-destructive hover:bg-destructive/5"
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Remove
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Measurement Profile */}
          <MeasurementForm />
        </div>

        {/* Summary Sidebar */}
        <div className="lg:sticky lg:top-24 h-fit space-y-6">
          <div className="border bg-muted/30 p-6 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest border-b pb-4">Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Items Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Tailoring Fee</span>
                <span className="text-primary font-medium">Included</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between items-center font-bold">
              <span className="uppercase tracking-widest">Total</span>
              <span className="text-2xl">${subtotal}</span>
            </div>
            <Button
              className="w-full h-14 rounded-none text-md font-bold uppercase tracking-widest"
              onClick={handleCheckout}
            >
              Submit Request
            </Button>
          </div>
          
          <div className="p-4 border border-dashed border-primary/20 text-[10px] uppercase text-muted-foreground leading-relaxed">
            <p className="font-bold text-primary mb-1">Our Process:</p>
            Our master tailors will review your request and body measurements. If any details seem inconsistent, we'll reach out to schedule a virtual fitting session.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
