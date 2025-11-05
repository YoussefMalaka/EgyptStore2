import { useState } from 'react';
import CartDrawer, { CartItem } from '../CartDrawer';
import headphonesImage from '@assets/generated_images/wireless_headphones_product_ee05993b.png';
import phoneImage from '@assets/generated_images/smartphone_product_photo_27044358.png';
import { Button } from '@/components/ui/button';

export default function CartDrawerExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'سماعات لاسلكية عالية الجودة',
      price: 799,
      quantity: 2,
      image: headphonesImage,
    },
    {
      id: '2',
      name: 'هاتف ذكي بشاشة كبيرة',
      price: 8999,
      quantity: 1,
      image: phoneImage,
    },
  ]);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'إغلاق' : 'فتح'} السلة
      </Button>
      <CartDrawer
        isOpen={isOpen}
        items={items}
        onClose={() => setIsOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => console.log('Proceeding to checkout')}
      />
    </div>
  );
}
