import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, ShoppingCart, Truck, Shield, ArrowRight, Minus, Plus } from "lucide-react";

import headphonesImage from "@assets/generated_images/wireless_headphones_product_ee05993b.png";
import phoneImage from "@assets/generated_images/smartphone_product_photo_27044358.png";
import laptopImage from "@assets/generated_images/laptop_computer_product_75bd8fd1.png";
import shoesImage from "@assets/generated_images/running_shoes_product_d5f06031.png";

const products = [
  { id: "1", name: "سماعات لاسلكية عالية الجودة مع خاصية إلغاء الضوضاء", price: 799, oldPrice: 999, image: headphonesImage, isNew: true, description: "سماعات لاسلكية متطورة توفر جودة صوت استثنائية مع تقنية إلغاء الضوضاء النشطة. تصميم مريح وبطارية تدوم حتى 30 ساعة." },
  { id: "2", name: "هاتف ذكي بشاشة كبيرة وكاميرا احترافية", price: 8999, image: phoneImage, description: "هاتف ذكي بمواصفات رائدة، شاشة عالية الدقة، معالج قوي، وكاميرا احترافية لالتقاط أفضل الصور." },
  { id: "3", name: "لابتوب محمول عملي للمحترفين", price: 12999, image: laptopImage, isNew: true, description: "لابتوب خفيف الوزن بأداء قوي، مثالي للعمل والإبداع مع شاشة عالية الدقة وبطارية طويلة الأمد." },
  { id: "4", name: "حذاء رياضي للجري والتمارين", price: 599, oldPrice: 799, image: shoesImage, description: "حذاء رياضي مصمم للراحة والأداء العالي مع تقنية امتصاص الصدمات وتهوية ممتازة." },
];

export default function ProductDetailPage() {
  const [, params] = useRoute("/product/:id");
  const [, setLocation] = useLocation();
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const product = products.find(p => p.id === params?.id) || products[0];
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
      }];
    });
    setIsCartOpen(true);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartItemsCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة للمنتجات
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="aspect-square rounded-lg overflow-hidden bg-card">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              {product.isNew && (
                <Badge variant="destructive">جديد</Badge>
              )}
              <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-product-title">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-primary" data-testid="text-product-price">
                  {product.price.toLocaleString('ar-EG')} ج.م
                </span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through" data-testid="text-product-old-price">
                      {product.oldPrice.toLocaleString('ar-EG')} ج.م
                    </span>
                    <Badge variant="destructive">
                      وفر {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                    </Badge>
                  </>
                )}
              </div>

              <Separator />

              <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-medium">الكمية:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={handleAddToCart}
                    data-testid="button-add-to-cart"
                  >
                    <ShoppingCart className="ml-2 h-5 w-5" />
                    أضف للسلة
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    data-testid="button-wishlist"
                  >
                    <Heart className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="h-5 w-5 text-primary" />
                  <span>شحن مجاني للطلبات فوق 500 ج.م</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>ضمان الجودة وسياسة إرجاع مرنة</span>
                </div>
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">منتجات ذات صلة</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  id={relatedProduct.id}
                  name={relatedProduct.name}
                  price={relatedProduct.price}
                  oldPrice={relatedProduct.oldPrice}
                  image={relatedProduct.image}
                  isNew={relatedProduct.isNew}
                  onAddToCart={() => console.log('Add to cart')}
                  onClick={() => setLocation(`/product/${relatedProduct.id}`)}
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
        onUpdateQuantity={(id, qty) => {
          setCartItems(prev =>
            prev.map(item => item.id === id ? { ...item, quantity: qty } : item)
          );
        }}
        onRemoveItem={(id) => {
          setCartItems(prev => prev.filter(item => item.id !== id));
        }}
        onCheckout={() => {
          setIsCartOpen(false);
          setLocation('/checkout');
        }}
      />
    </div>
  );
}
