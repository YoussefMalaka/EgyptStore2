import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowRight, CreditCard, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import headphonesImage from "@assets/generated_images/wireless_headphones_product_ee05993b.png";
import phoneImage from "@assets/generated_images/smartphone_product_photo_27044358.png";

const cartItems = [
  { id: "1", name: "سماعات لاسلكية عالية الجودة", price: 799, quantity: 2, image: headphonesImage },
  { id: "2", name: "هاتف ذكي بشاشة كبيرة", price: 8999, quantity: 1, image: phoneImage },
];

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cash",
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "تم إرسال الطلب بنجاح!",
      description: "سيتم التواصل معك قريباً لتأكيد الطلب",
    });
    setTimeout(() => setLocation('/'), 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة للتسوق
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold mb-8">إتمام الطلب</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>معلومات الشحن</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">الاسم الكامل *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">رقم الهاتف *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        data-testid="input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">العنوان بالتفصيل *</Label>
                      <Input
                        id="address"
                        required
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        data-testid="input-address"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">المدينة *</Label>
                      <Input
                        id="city"
                        required
                        value={formData.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                        data-testid="input-city"
                      />
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <Label>طريقة الدفع</Label>
                      <RadioGroup
                        value={formData.paymentMethod}
                        onValueChange={(value) => handleChange('paymentMethod', value)}
                      >
                        <div className="flex items-center space-x-2 space-x-reverse border rounded-md p-4 hover-elevate">
                          <RadioGroupItem value="cash" id="cash" data-testid="radio-cash" />
                          <Label htmlFor="cash" className="flex items-center gap-3 cursor-pointer flex-1">
                            <Wallet className="h-5 w-5 text-primary" />
                            <div>
                              <div className="font-medium">الدفع عند الاستلام</div>
                              <div className="text-sm text-muted-foreground">ادفع نقداً عند استلام الطلب</div>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse border rounded-md p-4 hover-elevate">
                          <RadioGroupItem value="card" id="card" data-testid="radio-card" />
                          <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                            <CreditCard className="h-5 w-5 text-primary" />
                            <div>
                              <div className="font-medium">الدفع الإلكتروني</div>
                              <div className="text-sm text-muted-foreground">ادفع بالبطاقة الائتمانية أو المحفظة الإلكترونية</div>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button type="submit" size="lg" className="w-full" data-testid="button-place-order">
                      تأكيد الطلب
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>ملخص الطلب</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3" data-testid={`order-item-${item.id}`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-2">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            الكمية: {item.quantity}
                          </p>
                          <p className="text-sm font-bold text-primary">
                            {item.price.toLocaleString('ar-EG')} ج.م
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">المجموع الفرعي</span>
                      <span data-testid="text-subtotal">{subtotal.toLocaleString('ar-EG')} ج.م</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">الشحن</span>
                      <span data-testid="text-shipping">
                        {shipping === 0 ? 'مجاناً' : `${shipping.toLocaleString('ar-EG')} ج.م`}
                      </span>
                    </div>
                    {subtotal > 500 && (
                      <p className="text-xs text-green-600">شحن مجاني للطلبات فوق 500 ج.م</p>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>الإجمالي</span>
                    <span className="text-primary" data-testid="text-total">
                      {total.toLocaleString('ar-EG')} ج.م
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
