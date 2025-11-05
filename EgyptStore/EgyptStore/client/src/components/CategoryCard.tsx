import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

interface CategoryCardProps {
  name: string;
  image: string;
  productCount: number;
  onClick?: () => void;
}

export default function CategoryCard({ name, image, productCount, onClick }: CategoryCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden hover-elevate active-elevate-2 border"
      onClick={onClick}
      data-testid={`card-category-${name}`}
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg" data-testid={`text-category-name-${name}`}>
              {name}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid={`text-product-count-${name}`}>
              {productCount} منتج
            </p>
          </div>
          <ArrowLeft className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
        </div>
      </div>
    </Card>
  );
}
