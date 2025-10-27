import { Link } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export const Header = () => {
  const [cartCount] = useState(3);
  const [wishlistCount] = useState(2);

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-accent w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl">
              H
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold">HARTONO</span>
              <span className="text-xs opacity-90">Hardware & Tools</span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search for products..."
                className="w-full pr-12 bg-white/10 border-white/20 text-primary-foreground placeholder:text-white/70 focus:bg-white/20"
              />
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0 hover:bg-white/20"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative hover:bg-white/20">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground">
                  {wishlistCount}
                </Badge>
              )}
            </Button>
            
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative hover:bg-white/20">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <Link to="/auth">
              <Button variant="ghost" size="icon" className="hover:bg-white/20">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="md:hidden hover:bg-white/20">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 pb-3 border-t border-white/20 pt-3">
          <Link to="/" className="text-sm font-medium hover:text-accent transition-colors">
            Home
          </Link>
          <Link to="/products" className="text-sm font-medium hover:text-accent transition-colors">
            All Products
          </Link>
          <Link to="/products?category=power-tools" className="text-sm font-medium hover:text-accent transition-colors">
            Power Tools
          </Link>
          <Link to="/products?category=hand-tools" className="text-sm font-medium hover:text-accent transition-colors">
            Hand Tools
          </Link>
          <Link to="/products?category=hardware" className="text-sm font-medium hover:text-accent transition-colors">
            Hardware
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-accent transition-colors">
            About Us
          </Link>
          <Link to="/contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};
