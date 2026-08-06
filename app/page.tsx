"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  QrCode,
  Menu,
  CreditCard,
  Radio,
  Cpu,
  ChevronRight,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Sun,
  Moon,
  ArrowRight,
  Star,
} from "lucide-react";

// Config / placeholders — lütfen gerektiğinde .env ile değiştirin
const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+90 506 701 50 21";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kayrae4744@gmail.com";
const CONTACT_PHONE_LINK = process.env.NEXT_PUBLIC_CONTACT_PHONE_LINK || CONTACT_PHONE.replace(/[^+\d]/g, "");
const WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP || `https://wa.me/${CONTACT_PHONE_LINK.replace(/^\+/, "")}`;
const SOCIAL_LINKS = {
  twitter: process.env.NEXT_PUBLIC_TWITTER || "#",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN || "#",
  github: process.env.NEXT_PUBLIC_GITHUB || "#",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "https://instagram.com/nextapoffical",
};

// --- Yardımcı Bileşenler ---

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <button aria-hidden className="p-2 rounded-full" />
  );

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-16">
    <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-primary-600 font-semibold tracking-wider uppercase text-sm">
      {subtitle}
    </motion.span>
    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mt-4 tracking-tight">
      {title}
    </motion.h2>
  </div>
);

// --- Ana Sayfa Bölümleri ---

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("QR Menü İstiyorum");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">(null);
  const [errors, setErrors] = useState<string[]>([]);

  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (isMenuOpen) {
      // Set focus for accessibility when menu opens
      firstMobileLinkRef.current?.focus();
      // prevent background scroll while menu open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMenuOpen]);

  const validateForm = () => {
    const errs: string[] = [];
    if (!name.trim()) errs.push("Adınız gerekli.");
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.push("Geçerli bir e-posta giriniz.");
    if (!message.trim()) errs.push("Mesaj boş olamaz.");
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    if (!validateForm()) return;

    setStatus("sending");

    // Basit çözüm: mailto fallback (sunucu yoksa çalışır). Eğer siz sunucu endpoint'i sağlarsanız
    // bunu fetch('/api/contact', { method: 'POST', body: JSON.stringify({ ... }) }) ile değiştiririm.
    try {
      const subject = encodeURIComponent(`Teklif Talebi: ${service}`);
      const body = encodeURIComponent(`İsim: ${name}\nE-posta: ${email}\nHizmet: ${service}\n\nMesaj:\n${message}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Navbar */}
      <nav className="fixed w-full z-50 glass top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center" aria-hidden>
              <Cpu className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tighter">
              SMART<span className="text-primary-600">CONNECT</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#hizmetler" className="hover:text-primary-600 transition-colors">Hizmetler</a>
            <a href="#hakkimizda" className="hover:text-primary-600 transition-colors">Hakkımızda</a>
            <a href="#sss" className="hover:text-primary-600 transition-colors">SSS</a>
            <a href="#iletisim" className="bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white px-5 py-2.5 rounded-full hover:scale-105 transition-transform">Teklif Al</a>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <ThemeToggle />
            <button
              aria-label={isMenuOpen ? "Kapat" : "Menüyü aç"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md"
            >
              <Menu />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800"
              role="dialog"
              aria-modal="true"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
                <a ref={firstMobileLinkRef} href="#hizmetler" className="py-3 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900">Hizmetler</a>
                <a href="#hakkimizda" className="py-3 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900">Hakkımızda</a>
                <a href="#sss" className="py-3 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900">SSS</a>
                <a href="#iletisim" className="py-3 rounded-md bg-primary-600 text-white text-center rounded-full">Teklif Al</a>
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex gap-3">
                  <a aria-label="Twitter" href={SOCIAL_LINKS.twitter} className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"><Twitter size={18} /></a>
                  <a aria-label="Linkedin" href={SOCIAL_LINKS.linkedin} className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"><Linkedin size={18} /></a>
                  <a aria-label="Github" href={SOCIAL_LINKS.github} className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"><Github size={18} /></a>
                  <a aria-label="Instagram" href={SOCIAL_LINKS.instagram} className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"><Instagram size={18} /></a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary-600/10 blur-[120px] rounded-full -z-10" aria-hidden />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="px-4 py-2 rounded-full bg-primary-600/10 text-primary-600 text-sm font-medium border border-primary-600/20">
              Geleceğin Dijital Dünyasına Hoş Geldiniz
            </span>
            <h1 className="text-6xl md:text-8xl font-bold mt-8 tracking-tighter leading-[1.1]">
              İşletmenizi <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-violet-500">Dijitalleştirin</span>
            </h1>
            <p className="mt-8 text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              QR kod çözümleri, NFC teknolojileri ve modern dijital menü sistemleri ile müşteri deneyimini bir üst seviyeye taşıyın.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#iletisim" className="px-8 py-4 bg-primary-600 text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-primary-600/20 transition-all flex items-center gap-2">
                Hemen Başlayın <ArrowRight />
              </a>
              <a href="#hizmetler" className="px-8 py-4 bg-zinc-100 dark:bg-zinc-900 rounded-full font-semibold text-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all">
                Hizmetlerimizi İnceleyin
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sayaçlar (Stats) */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Aktif Kullanıcı", value: "10K+" },
            { label: "Dijital Menü", value: "500+" },
            { label: "NFC Kartvizit", value: "2500+" },
            { label: "Müşteri Memnuniyeti", value: "%99" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-bold text-primary-600">{stat.value}</div>
              <div className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hizmetler */}
      <section id="hizmetler" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Size Özel Çözümler" subtitle="Neler Yapıyoruz?" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <QrCode />, title: "QR Kod Çözümleri", desc: "İşletmeniz için özelleştirilebilir, dinamik QR kod sistemleri." },
              { icon: <Menu />, title: "Dijital Menü", desc: "Temassız, şık ve anlık güncellenebilir restoran menüleri." },
              { icon: <CreditCard />, title: "Dijital Kartvizit", desc: "Kağıt kartvizitleri unutun. Tek dokunuşla bilgilerinizi paylaşın." },
              { icon: <Radio />, title: "NFC Çözümleri", desc: "NFC teknolojisi ile fiziksel ürünleri dijital dünyaya bağlayın." },
              { icon: <Cpu />, title: "Özel Dijital Hizmetler", desc: "İşletmenizin ihtiyacına uygun butik yazılım çözümleri." },
              { icon: <CheckCircle2 />, title: "7/24 Destek", desc: "Tüm sistemleriniz için kesintisiz teknik destek ve danışmanlık." },
            ].map((serviceItem, i) => (
              <motion.div whileHover={{ y: reduced ? 0 : -10 }} key={i} className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-primary-500 transition-all group">
                <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform">
                  {serviceItem.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{serviceItem.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{serviceItem.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hakkımızda / Detay Bölümü */}
      <section id="hakkimizda" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-gradient-to-tr from-primary-600 to-violet-600 rounded-[2rem] overflow-hidden rotate-3">
              <div className="absolute inset-0 bg-black/20" />
              {/* Placeholder image — lütfen gerçek görsel URL'si veya <Image/> bileşeni ile değiştirin */}
              <div className="flex items-center justify-center h-full text-white text-9xl font-bold opacity-20" role="img" aria-label="SmartConnect logo">SC</div>
            </div>
            <div className="absolute -bottom-8 -right-8 p-8 glass rounded-3xl hidden md:block">
              <div className="flex gap-1 text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="font-bold">En İyi Teknoloji Ödülü</p>
              <p className="text-sm text-zinc-500">2023 Dijital Dönüşüm Zirvesi</p>
            </div>
          </div>
          <div>
            <span className="text-primary-600 font-bold uppercase tracking-widest text-sm">Hakkımızda</span>
            <h2 className="text-4xl font-bold mt-4 mb-8 tracking-tight">Teknolojiyi İnsan Odaklı Tasarlıyoruz</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg leading-relaxed mb-8">
              10 yılı aşkın süredir dijital dönüşümün öncüsü olarak, işletmelerin fiziksel dünyadaki varlıklarını dijitalin hızı ve ölçülebilirliği ile birleştiriyoruz.
            </p>
            <ul className="space-y-4">
              {[
                "Gelişmiş Veri Analitiği",
                "Sürdürülebilir Teknoloji",
                "Kullanıcı Dostu Arayüzler",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="text-green-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Müşteri Yorumları */}
      <section className="py-24 px-6 bg-zinc-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Müşterilerimiz <br /> Ne Diyor?</h2>
            <div className="flex gap-4" aria-hidden>{/* Navigasyon butonları */}</div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Ahmet Yılmaz", role: "Restoran Sahibi", text: "Dijital menü sistemine geçtikten sonra sipariş hızımız %30 arttı. Harika bir deneyim." },
              { name: "Selin Aras", role: "Pazarlama Müdürü", text: "NFC kartvizitler networking etkinliklerinde bizi bir adım öne çıkarıyor. Çok profesyonel." },
              { name: "Caner Demir", role: "Otel İşletmecisi", text: "Müşterilerimiz odaya girmeden QR kod ile tüm hizmetlere erişebiliyor. Teşekkürler SmartConnect." },
            ].map((testi, i) => (
              <div key={i} className="p-10 rounded-3xl bg-zinc-800/50 border border-zinc-700/50">
                <p className="text-lg italic mb-8">"{testi.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-700" aria-hidden />
                  <div>
                    <div className="font-bold">{testi.name}</div>
                    <div className="text-sm text-zinc-400">{testi.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SSS */}
      <section id="sss" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeading title="Sık Sorulan Sorular" subtitle="Destek" />
          <div className="space-y-4">
            {[
              { q: "QR Menü sistemini nasıl güncellerim?", a: "Size özel panel üzerinden saniyeler içinde fiyatları ve görselleri değiştirebilirsiniz." },
              { q: "NFC kartvizitler tüm telefonlarla uyumlu mu?", a: "Evet, son 10 yılda üretilen neredeyse tüm akıllı telefonlar NFC desteğine sahiptir." },
              { q: "Kurulum süreci ne kadar sürüyor?", a: "Hizmet türüne göre değişmekle birlikte genellikle 24-48 saat içinde sisteminiz aktif olur." },
            ].map((item, i) => (
              <details key={i} className="group p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                <summary className="font-bold flex justify-between items-center list-none">
                  {item.q}
                  <span className="group-open:rotate-180 transition-transform" aria-hidden>
                    <ChevronRight size={20} />
                  </span>
                </summary>
                <p className="mt-4 text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* İletişim & Form */}
      <section id="iletisim" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8 tracking-tight">Hemen Teklif Alın</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mb-12">Projeniz için en uygun çözümü birlikte belirleyelim. Ekibimiz en kısa sürede size dönüş yapacaktır.</p>

            <div className="space-y-6" aria-label="İletişim bilgileri">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600" aria-hidden>
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Bizi Arayın</div>
                  <div className="font-bold"><a href={`tel:${CONTACT_PHONE_LINK}`} className="hover:underline">{CONTACT_PHONE}</a></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600" aria-hidden>
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">E-posta Gönderin</div>
                  <div className="font-bold"><a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">{CONTACT_EMAIL}</a></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600" aria-hidden>
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Ofisimiz</div>
                  <div className="font-bold">Levent, İstanbul - Türkiye</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-900 shadow-2xl border border-zinc-200 dark:border-zinc-800 space-y-4" aria-label="Teklif formu">
            <div className="grid grid-cols-2 gap-4">
              <label className="sr-only">Adınız</label>
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Adınız" className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-primary-600 outline-none" required aria-required />
              <label className="sr-only">E-posta</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="E-posta" className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-primary-600 outline-none" required aria-required />
            </div>
            <label className="sr-only">Hizmet seçimi</label>
            <select value={service} onChange={(e) => setService(e.target.value)} className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-primary-600 outline-none" aria-label="Hizmet seçimi">
              <option>QR Menü İstiyorum</option>
              <option>NFC Kartvizit İstiyorum</option>
              <option>Diğer Çözümler</option>
            </select>
            <label className="sr-only">Mesajınız</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Mesajınız" rows={4} className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-primary-600 outline-none" required aria-required></textarea>

            {errors.length > 0 && (
              <div role="alert" className="text-sm text-red-600">
                {errors.map((err, i) => <div key={i}>{err}</div>)}
              </div>
            )}

            <button type="submit" className="w-full py-4 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-colors" aria-live="polite">
              {status === "sending" ? "Gönderiliyor..." : "Gönder"}
            </button>

            {status === "success" && <div className="text-sm text-green-600">Posta istemcisi açıldı — formunuz gönderilmeye hazır.</div>}
            {status === "error" && <div className="text-sm text-red-600">Bir hata oluştu. Lütfen e-posta ile bizimle iletişime geçin.</div>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                <span className="text-xl font-bold tracking-tighter uppercase">SmartConnect</span>
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
                İşletmenizin dijital dünyadaki yüzünü profesyonel ve modern çözümlerle yeniden tasarlıyoruz.
              </p>
              <div className="flex gap-4 mt-8">
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all" aria-label="Linkedin">
                  <Linkedin size={18} />
                </a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all" aria-label="Github">
                  <Github size={18} />
                </a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Bağlantılar</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><a href="#hizmetler" className="hover:text-primary-600 transition-colors">Hizmetler</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Portfolyo</a></li>
                <li><a href="#hakkimizda" className="hover:text-primary-600 transition-colors">Hakkımızda</a></li>
                <li><a href="#iletisim" className="hover:text-primary-600 transition-colors">İletişim</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Yasal</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><a href="#" className="hover:text-primary-600 transition-colors">Gizlilik Politikası</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">KVKK Aydınlatma Metni</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Kullanım Koşulları</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-500">
            © {new Date().getFullYear()} SmartConnect. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-[100]" aria-label="WhatsApp">
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
