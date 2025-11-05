import ProductCard from '../ProductCard';
import headphonesImage from '@assets/generated_images/wireless_headphones_product_ee05993b.png';
import phoneImage from '@assets/generated_images/smartphone_product_photo_27044358.png';
import shirtImage from '@assets/generated_images/casual_t-shirt_product_0c490c09.png';
import laptopImage from '@assets/generated_images/laptop_computer_product_75bd8fd1.png';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <ProductCard
        id="1"
        name="سماعات لاسلكية عالية الجودة"
        price={799}
        oldPrice={999}
        image={headphonesImage}
        isNew
        onAddToCart={() => console.log('Added headphones to cart')}
        onToggleWishlist={() => console.log('Toggled wishlist')}
        onClick={() => console.log('Product clicked')}
      />
      <ProductCard
        id="2"
        name="هاتف ذكي بشاشة كبيرة"
        price={8999}
        image={phoneImage}
        onAddToCart={() => console.log('Added phone to cart')}
        onToggleWishlist={() => console.log('Toggled wishlist')}
        onClick={() => console.log('Product clicked')}
      />
      <ProductCard
        id="3"
        name="تيشيرت قطني مريح"
        price={249}
        oldPrice={349}
        image={shirtImage}
        onAddToCart={() => console.log('Added shirt to cart')}
        onToggleWishlist={() => console.log('Toggled wishlist')}
        onClick={() => console.log('Product clicked')}
      />
      <ProductCard
        id="4"
        name="لابتوب محمول عملي"
        price={12999}
        image={laptopImage}
        isNew
        onAddToCart={() => console.log('Added laptop to cart')}
        onToggleWishlist={() => console.log('Toggled wishlist')}
        onClick={() => console.log('Product clicked')}
      />
    </div>
  );
}
