import CategoryCard from '../CategoryCard';
import electronicsImage from '@assets/generated_images/electronics_category_banner_3a970211.png';

export default function CategoryCardExample() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <CategoryCard
        name="إلكترونيات"
        image={electronicsImage}
        productCount={45}
        onClick={() => console.log('Electronics category clicked')}
      />
      <CategoryCard
        name="ملابس"
        image={electronicsImage}
        productCount={120}
        onClick={() => console.log('Clothing category clicked')}
      />
      <CategoryCard
        name="رياضة"
        image={electronicsImage}
        productCount={78}
        onClick={() => console.log('Sports category clicked')}
      />
    </div>
  );
}
