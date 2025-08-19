import React, { useMemo, useState } from "react";
import { ShoppingCart, Search, IndianRupee, Star, Menu, X, BadgeCheck, Phone, Mail, MapPin, ShieldCheck, Truck, Sparkles, Filter, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

// 🛍️ डेमो प्रोडक्ट डेटा — आप इसे API/डेटाबेस से भी ला सकते हैं
const PRODUCTS = [
  { id: 1, name: "रुद्राक्ष माला (5 मुखी) 108 दाने", price: 799, category: "रुद्राक्ष", rating: 4.7, tag: "प्रमाणित", image: "https://images.unsplash.com/photo-1617035736868-08e8e79fba0f?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, name: "प्राचीन पीतल का दीया (1900s)", price: 1599, category: "एंटीक", rating: 4.6, tag: "पुरातन", image: "https://images.unsplash.com/photo-1608555142291-36d19e9a9c9a?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, name: "रुद्राक्ष कंगन (6 मुखी)", price: 499, category: "रुद्राक्ष", rating: 4.4, tag: "लोकप्रिय", image: "https://images.unsplash.com/photo-1642790557824-8f9879f56a2a?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, name: "पुरानी जेब घड़ी (विंटेज)", price: 2499, category: "एंटीक", rating: 4.8, tag: "दुर्लभ", image: "https://images.unsplash.com/photo-1549480017-d76466a4b7b4?q=80&w=1200&auto=format&fit=crop" },
  { id: 5, name: "rajsthani रुद्राक्ष (7 मुखी) प्रमाणपत्र सहित", price: 2199, category: "रुद्राक्ष", rating: 4.9, tag: "प्रीमियम", image: "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?q=80&w=1200&auto=format&fit=crop" },
  { id: 6, name: "पीतल की घंटी (मंदिर) — हस्तनिर्मित", price: 1299, category: "एंटीक", rating: 4.5, tag: "हस्तनिर्मित", image: "https://images.unsplash.com/photo-1602751584553-54fd51c0f3b0?q=80&w=1200&auto=format&fit=crop" },
];

// 🧮 उपयोगी फ़ंक्शन्स
const formatINR = (n) => new Intl.NumberFormat("en-IN").format(n);

export default function RudradharaStore() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("सभी");
  const [cart, setCart] = useState([]); // {id, qty}
  const [mobileMenu, setMobileMenu] = useState(false);

  const items = useMemo(() => {
    const q = query.toLowerCase();
    return PRODUCTS.filter(p => (category === "सभी" || p.category === category) && (p.name.toLowerCase().includes(q)));
  }, [query, category]);

  const cartItems = useMemo(() => cart.map(ci => ({...PRODUCTS.find(p => p.id === ci.id), qty: ci.qty})), [cart]);
  const cartTotal = useMemo(() => cartItems.reduce((s, i) => s + i.price * i.qty, 0), [cartItems]);

  const addToCart = (id) => setCart(prev => {
    const existing = prev.find(p => p.id === id);
    if (existing) return prev.map(p => p.id === id ? {...p, qty: p.qty + 1} : p);
    return [...prev, { id, qty: 1 }];
  });
  const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const decQty = (id) => setCart(prev => prev.map(p => p.id === id ? {...p, qty: Math.max(1, p.qty - 1)} : p));
  const incQty = (id) => setCart(prev => prev.map(p => p.id === id ? {...p, qty: p.qty + 1} : p));

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white text-slate-800">
      {/* हेडर */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label="मेनू">
            {mobileMenu ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-600"/>
            <div className="font-extrabold text-xl tracking-tight">Rudradhara</div>
            <Badge variant="secondary" className="ml-1">एंटीक & रुद्राक्ष</Badge>
          </div>

          <div className="flex-1 hidden md:flex items-center gap-2 mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"/>
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="खोजें: ‘रुद्राक्ष’, ‘दीया’, ‘घड़ी’…" className="pl-9"/>
            </div>
            <Button variant="outline" onClick={() => setQuery("")}>क्लियर</Button>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Tabs value={category} onValueChange={setCategory} className="hidden md:block">
              <TabsList>
                {['सभी','रुद्राक्ष','एंटीक'].map(c => (
                  <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Cart Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="default" className="gap-2"><ShoppingCart className="w-4 h-4"/>कार्ट ({cart.reduce((s,i)=>s+i.qty,0)})</Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle>आपका कार्ट</SheetTitle>
                </SheetHeader>
                <div className="mt-4 space-y-4">
                  {cartItems.length === 0 && (
                    <Card>
                      <CardContent className="py-6 text-center text-slate-500">कार्ट खाली है। कुछ प्रोडक्ट जोड़ें।</CardContent>
                    </Card>
                  )}

                  {cartItems.map(item => (
                    <Card key={item.id}>
                      <CardContent className="p-4 flex gap-4">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover"/>
                        <div className="flex-1">
                          <div className="font-semibold leading-tight">{item.name}</div>
                          <div className="text-sm text-slate-500 flex items-center gap-1"><IndianRupee className="w-4 h-4"/>{formatINR(item.price)}</div>
                          <div className="mt-2 flex items-center gap-2">
                            <Button size="sm" variant="outline" onClick={() => decQty(item.id)}>-</Button>
                            <div className="w-8 text-center">{item.qty}</div>
                            <Button size="sm" variant="outline" onClick={() => incQty(item.id)}>+</Button>
                            <Button size="sm" variant="ghost" className="ml-auto text-red-600" onClick={() => removeFromCart(item.id)}><Trash2 className="w-4 h-4 mr-1"/>हटाएँ</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {cartItems.length > 0 && (
                    <div className="space-y-3">
                      <Separator/>
                      <div className="flex justify-between font-semibold">
                        <span>कुल राशि</span>
                        <span className="flex items-center gap-1"><IndianRupee className="w-4 h-4"/>{formatINR(cartTotal)}</span>
                      </div>
                      <Button className="w-full">सिक्योर चेकआउट</Button>
                      <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1"><ShieldCheck className="w-4 h-4"/>आपका भुगतान 100% सुरक्षित है</p>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* मोबाइल सर्च + कैटेगरी */}
        {mobileMenu && (
          <div className="md:hidden border-t bg-white">
            <div className="p-3 flex items-center gap-2">
              <Search className="w-4 h-4"/>
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="प्रोडक्ट खोजें"/>
              <Button variant="outline" onClick={() => setQuery("")}>क्लियर</Button>
            </div>
            <div className="px-3 pb-3">
              <div className="text-sm text-slate-600 mb-2 flex items-center gap-2"><Filter className="w-4 h-4"/>श्रेणी</div>
              <div className="flex gap-2">
                {['सभी','रुद्राक्ष','एंटीक'].map(c => (
                  <Button key={c} variant={category===c?"default":"outline"} size="sm" onClick={() => setCategory(c)}>{c}</Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* हीरो सेक्शन */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              पवित्र <span className="text-amber-700">रुद्राक्ष</span> और असली <span className="text-amber-700">एंटीक</span> का भरोसेमंद घर
            </h1>
            <p className="mt-4 text-slate-600">Rudradhara में आपको प्रमाणित रुद्राक्ष, विंटेज/एंटीक वस्तुएँ और पारंपरिक पूजा आइटम मिलेंगे — गुणवत्ता, प्रामाणिकता और उचित दाम का वादा।</p>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setCategory('रुद्राक्ष')}>रुद्राक्ष देखें</Button>
              <Button variant="outline" onClick={() => setCategory('एंटीक')}>एंटीक ब्राउज़ करें</Button>
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-slate-600">
              <span className="flex items-center gap-1"><BadgeCheck className="w-4 h-4 text-emerald-600"/>प्रमाणित प्रोडक्ट</span>
              <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-amber-600"/>तेज़ डिलीवरी</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-sky-600"/>सेफ पेमेंट</span>
            </div>
          </div>
          <div>
            <Card className="overflow-hidden">
              <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop" alt="Antique & Rudraksha" className="h-72 w-full object-cover"/>
              <CardContent className="p-4">
                <CardTitle>आज की खास पेशकश</CardTitle>
                <CardDescription>सीमित स्टॉक — जल्दी करें!</CardDescription>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <Badge>प्रीमियम</Badge>
                  <Badge variant="secondary">हस्तनिर्मित</Badge>
                  <Badge variant="outline">लोकप्रिय</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* उत्पाद सूची */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">विशेष उत्पाद</h2>
          <div className="text-sm text-slate-600">{items.length} परिणाम</div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(p => (
            <Card key={p.id} className="hover:shadow-lg transition">
              <CardHeader className="p-0">
                <div className="relative">
                  <img src={p.image} alt={p.name} className="h-52 w-full object-cover"/>
                  <div className="absolute left-2 top-2 flex gap-2">
                    <Badge>{p.tag}</Badge>
                    <Badge variant="secondary">{p.category}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="font-semibold leading-tight line-clamp-2">{p.name}</div>
                <div className="mt-1 flex items-center text-amber-700">
                  <Star className="w-4 h-4 fill-current"/>
                  <span className="ml-1 text-sm">{p.rating}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 font-bold text-lg"><IndianRupee className="w-4 h-4"/>{formatINR(p.price)}</div>
                  <Button onClick={() => addToCart(p.id)} className="gap-2"><ShoppingCart className="w-4 h-4"/>जोड़ें</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* भरोसा सेक्शन */}
      <section className="bg-white py-12 border-t">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600"/>
              <div>
                <div className="font-semibold">प्रामाणिकता प्रमाण</div>
                <div className="text-sm text-slate-600">रुद्राक्ष पर लैब सर्टिफिकेट और एंटीक पर विस्तृत विवरण।</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-start gap-3">
              <Truck className="w-6 h-6 text-amber-600"/>
              <div>
                <div className="font-semibold">तेज़ और सुरक्षित शिपिंग</div>
                <div className="text-sm text-slate-600">पूरे भारत में ट्रैकिंग के साथ डिलीवरी।</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-start gap-3">
              <BadgeCheck className="w-6 h-6 text-sky-600"/>
              <div>
                <div className="font-semibold">कस्टमर सपोर्ट</div>
                <div className="text-sm text-slate-600">ऑर्डर से पहले/बाद में सहायता — हिंदी में।</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* हमारे बारे में + संपर्क */}
      <section id="contact" className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-bold">Rudradhara के बारे में</h3>
            <p className="mt-3 text-slate-600">हमारी शुरुआत एक सरल उद्देश्य से हुई — असली और पवित्र रुद्राक्ष तथा समय की कसौटी पर खरी उतरने वाली एंटीक वस्तुएँ, सीधे भरोसेमंद स्रोतों से आपको उपलब्ध कराना। हर प्रोडक्ट क्वालिटी चेक के बाद ही लिस्ट किया जाता है।</p>
            <div className="mt-4 space-y-2 text-slate-700">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4"/> +91‑7976065034</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4"/> sunilsila369@gmai.com</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4"/> पुष्कर, राजस्थान, भारत</div>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>संपर्क फ़ॉर्म</CardTitle>
              <CardDescription>ऑर्डर/बल्क/रीसेलिंग के लिए संदेश भेजें</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">नाम</Label>
                <Input id="name" placeholder="अपना नाम लिखें"/>
              </div>
              <div>
                <Label htmlFor="email">ईमेल</Label>
                <Input id="email" type="email" placeholder="example@mail.com"/>
              </div>
              <div>
                <Label htmlFor="msg">संदेश</Label>
                <Textarea id="msg" placeholder="हमें अपनी आवश्यकता लिखें…"/>
              </div>
              <Button className="w-full">सबमिट</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* फूटर */}
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
          <div>
            <div className="font-extrabold text-lg">Rudradhara</div>
            <p className="text-sm text-slate-600 mt-2">© {new Date().getFullYear()} Rudradhara — सभी अधिकार सुरक्षित।</p>
          </div>
          <div>
            <div className="font-semibold">त्वरित लिंक</div>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li><a href="#" className="hover:text-slate-900">रिटर्न नीति</a></li>
              <li><a href="#" className="hover:text-slate-900">शिपिंग</a></li>
              <li><a href="#contact" className="hover:text-slate-900">संपर्क</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">न्यूज़लेटर</div>
            <div className="mt-2 flex gap-2">
              <Input placeholder="अपना ईमेल दर्ज करें"/>
              <Button>साइन‑अप</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
