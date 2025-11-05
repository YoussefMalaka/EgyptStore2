import { Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">متجري</h3>
            <p className="text-sm text-muted-foreground mb-4">
              متجرك الإلكتروني الموثوق للحصول على أفضل المنتجات بأسعار تنافسية
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" data-testid="button-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">خدمة العملاء</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
                  تواصل معنا
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-shipping">
                  سياسة الشحن
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-returns">
                  سياسة الإرجاع
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">
                  الأسئلة الشائعة
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">الأقسام</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-electronics">
                  إلكترونيات
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-clothing">
                  ملابس
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-sports">
                  رياضة
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-accessories">
                  إكسسوارات
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">النشرة البريدية</h4>
            <p className="text-sm text-muted-foreground mb-4">
              اشترك للحصول على أحدث العروض والمنتجات
            </p>
            <div className="flex gap-2">
              <Input placeholder="بريدك الإلكتروني" type="email" data-testid="input-newsletter" />
              <Button data-testid="button-subscribe">اشترك</Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2024 متجري. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">
              سياسة الخصوصية
            </a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">
              الشروط والأحكام
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
