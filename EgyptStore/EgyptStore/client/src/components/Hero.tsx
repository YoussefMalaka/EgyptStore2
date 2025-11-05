import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import heroImage from "@assets/generated_images/shopping_hero_banner_3b26bcf9.png";

interface HeroProps {
  onShopNow?: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-lg">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />
      </div>
      
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            تسوق أحدث المنتجات
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            اكتشف مجموعة واسعة من المنتجات عالية الجودة بأسعار تنافسية
          </p>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            onClick={onShopNow}
            data-testid="button-shop-now"
          >
            تسوق الآن
            <ArrowLeft className="mr-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
