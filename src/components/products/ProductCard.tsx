import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="mt-4 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold uppercase tracking-tight text-sm md:text-base">
              {product.name}
            </h3>
            <span className="text-sm font-medium">${product.price}</span>
          </div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            {product.category}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
