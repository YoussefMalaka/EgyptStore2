import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import headphonesImage from "@assets/generated_images/wireless_headphones_product_ee05993b.png";
import phoneImage from "@assets/generated_images/smartphone_product_photo_27044358.png";
import shirtImage from "@assets/generated_images/casual_t-shirt_product_0c490c09.png";
import laptopImage from "@assets/generated_images/laptop_computer_product_75bd8fd1.png";
import shoesImage from "@assets/generated_images/running_shoes_product_d5f06031.png";
import watchImage from "@assets/generated_images/elegant_wristwatch_product_f8d8d252.png";
import electronicsImage from "@assets/generated_images/electronics_category_banner_3a970211.png";

const categories = [
  { id: "1", name: "إلكترونيات", image: electronicsImage, productCount: 45 },
  { id: "2", name: "ملابس", image: shirtImage, productCount: 120 },
  { id: "3", name: "رياضة", image: shoesImage, productCount: 78 },
  { id: "4", name: "إكسسوارات", image: watchImage, productCount: 56 },
];

const products = [
  { id: "1", name: "سماعات لاسلكية عالية الجودة مع خاصية إلغاء الضوضاء", price: 799, oldPrice: 999, image: headphonesImage, isNew: true },
  { id: "2", name: "هاتف ذكي بشاشة كبيرة وكاميرا احترافية", price: 8999, image: phoneImage, isNew: false },
  { id: "3", name: "تيشيرت قطني مريح بألوان متعددة", price: 249, oldPrice: 349, image: shirtImage, isNew: false },
  { id: "4", name: "لابتوب محمول عملي للمحترفين", price: 12999, image: laptopImage, isNew: true },
  { id: "5", name: "حذاء رياضي للجري والتمارين", price: 599, oldPrice: 799, image: shoesImage, isNew: false },
  { id: "6", name: "ساعة يد أنيقة بتصميم عصري", price: 1299, image: watchImage, isNew: true },
  { id: "7", name: "سماعات رأس احترافية للألعاب", price: 899, image: headphonesImage, isNew: false },
  { id: "8", name: "هاتف محمول ذكي اقتصادي", price: 4999, oldPrice: 5999, image: phoneImage, isNew: false },
];

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCartItems(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartItemsCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={(value) => console.log('Search:', value)}
      />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Hero onShopNow={() => console.log('Shop now')} />

          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold">تصفح حسب القسم</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  image={category.image}
                  productCount={category.productCount}
                  onClick={() => console.log(`Category ${category.name} clicked`)}
                />
              ))}
            </div>
          </section>

          <Separator className="my-12" />

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold">المنتجات المميزة</h2>
              <Button variant="outline" data-testid="button-view-all">
                عرض الكل
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  oldPrice={product.oldPrice}
                  image={product.image}
                  isNew={product.isNew}
                  onAddToCart={() => handleAddToCart(product.id)}
                  onToggleWishlist={() => console.log('Toggle wishlist', product.id)}
                  onClick={() => setLocation(`/product/${product.id}`)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setLocation('/checkout');
        }}
      />
    </div>
  );
}
