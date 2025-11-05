import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  oldPrice?: number;
  isNew?: boolean;
  onAddToCart?: () => void;
  onToggleWishlist?: () => void;
  onClick?: () => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  oldPrice,
  isNew,
  onAddToCart,
  onToggleWishlist,
  onClick,
}: ProductCardProps) {
  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <Card
      className="group overflow-hidden hover-elevate border"
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={onClick}>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm hover:bg-white"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.();
          }}
          data-testid={`button-wishlist-${id}`}
        >
          <Heart className="h-4 w-4" />
        </Button>
        {isNew && (
          <Badge className="absolute top-2 right-2" variant="destructive">
            جديد
          </Badge>
        )}
        {discount > 0 && (
          <Badge className="absolute bottom-2 right-2" variant="destructive">
            خصم {discount}%
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <h3
          className="font-medium text-base line-clamp-2 cursor-pointer hover:text-primary transition-colors"
          onClick={onClick}
          data-testid={`text-product-name-${id}`}
        >
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
            {price.toLocaleString('ar-EG')} ج.م
          </span>
          {oldPrice && (
            <span className="text-sm text-muted-foreground line-through" data-testid={`text-old-price-${id}`}>
              {oldPrice.toLocaleString('ar-EG')} ج.م
            </span>
          )}
        </div>
        <Button
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.();
          }}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="ml-2 h-4 w-4" />
          أضف للسلة
        </Button>
      </div>
    </Card>
  );
}
