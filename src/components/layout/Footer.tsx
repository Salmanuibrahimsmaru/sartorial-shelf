import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-tighter">Off Shelf Tailor</h3>
            <p className="text-sm text-muted-foreground">
              Premium off-the-shelf garments with expert tailoring and alterations.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/gallery" className="hover:text-primary">Men</Link></li>
              <li><Link to="/gallery" className="hover:text-primary">Women</Link></li>
              <li><Link to="/gallery" className="hover:text-primary">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Service</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary">How it Works</Link></li>
              <li><Link to="/" className="hover:text-primary">Measurement Guide</Link></li>
              <li><Link to="/" className="hover:text-primary">Shipping</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@offshelftailor.com</li>
              <li>+1 (555) 000-0000</li>
              <li>123 Fashion Ave, NY</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Off Shelf Tailor. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
