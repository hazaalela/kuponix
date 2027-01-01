"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  ArrowUpRight,
  Sparkles,
  Tag,
  Zap,
  ChevronRight,
  Menu,
  Gift,
  Copy,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const stores = [
  { name: "Trendyol", symbol: "T", offers: "120+ fırsat" },
  { name: "Hepsiburada", symbol: "H", offers: "85+ fırsat" },
  { name: "Amazon", symbol: "a", offers: "64+ fırsat" },
  { name: "N11", symbol: "n", offers: "42+ fırsat" },
];

const deals = [
  {
    store: "TRENDYOL",
    title: "Sepette ekstra indirim",
    description: "Seçili ürünlerde geçerli fırsat.",
    discount: "%30",
    code: "KUPON30",
    tag: "ÖNE ÇIKAN",
  },
  {
    store: "HEPSİBURADA",
    title: "Alışverişine özel fırsat",
    description: "Belirli kategorilerde indirim.",
    discount: "%20",
    code: "FIRSAT20",
    tag: "YENİ",
  },
  {
    store: "AMAZON",
    title: "Elektronikte fırsat zamanı",
    description: "Seçili ürünlerde avantaj.",
    discount: "%15",
    code: "AKILLI15",
    tag: "POPÜLER",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#d7d6ae] text-[#043473]">
      {/* NAVBAR */}
      <nav className="relative z-40 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#043473] text-xl font-black text-[#d7d6ae]">
            K
          </div>
          <span className="text-2xl font-black tracking-tight">
            KUPON<span className="text-[#476998]">IX</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <a href="#firsatlar" className="transition hover:text-[#476998]">
            Fırsatları Keşfet
          </a>
          <a href="#magazalar" className="transition hover:text-[#476998]">
            Mağazalar
          </a>
          <a href="#nasil-calisir" className="transition hover:text-[#476998]">
            Nasıl Çalışır?
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-[#043473]/20 px-5 py-2.5 text-sm font-bold transition hover:bg-[#043473] hover:text-[#d7d6ae] sm:block">
            Giriş Yap
          </button>

          <button className="hidden rounded-full bg-[#043473] px-5 py-2.5 text-sm font-bold text-[#d7d6ae] shadow-lg transition hover:-translate-y-1 sm:block">
            Üye Ol <ArrowUpRight className="ml-1 inline" size={15} />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#043473] text-[#d7d6ae] md:hidden"
            aria-label="Menüyü aç veya kapat"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute left-4 right-4 top-20 z-50 rounded-3xl border border-[#043473]/10 bg-[#d7d6ae] p-5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {[
                { name: "Fırsatları Keşfet", id: "firsatlar" },
                { name: "Mağazalar", id: "magazalar" },
                { name: "Nasıl Çalışır?", id: "nasil-calisir" },
                { name: "Akıllı Kupon Bulucu", id: "akilli-arama" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold transition hover:bg-[#043473]/10"
                >
                  {item.name}
                  <ChevronRight className="float-right" size={17} />
                </button>
              ))}

              <div className="my-2 border-t border-[#043473]/15" />

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-[#043473] px-4 py-3 text-sm font-bold text-[#d7d6ae]"
              >
                Giriş Yap / Üye Ol
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-14 lg:grid-cols-2 lg:px-12 lg:pb-32 lg:pt-20">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#476998]/20 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#b2b39d]/70 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#043473]/15 bg-white/30 px-4 py-2 text-xs font-bold tracking-wide">
            <Sparkles size={15} />
            AKILLI ALIŞVERİŞİN YENİ ADRESİ
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Alışverişin
            <br />
            Akıllı Hali:
            <br />
            <span className="text-[#476998]">Kuponix!</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#043473]/75 sm:text-lg">
            En iyi indirimleri keşfet, fırsatları yakala, daha az öde.
            Alışveriş yapmadan önce Kuponix&apos;e göz at!
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection("firsatlar")}
              className="group rounded-full bg-[#043473] px-7 py-4 text-sm font-bold text-[#d7d6ae] shadow-xl shadow-[#043473]/20 transition hover:-translate-y-1 hover:shadow-2xl"
            >
              Fırsatları Keşfet
              <ArrowUpRight className="ml-2 inline" size={17} />
            </button>

            <button
              onClick={() => scrollToSection("nasil-calisir")}
              className="rounded-full border border-[#043473]/25 px-7 py-4 text-sm font-bold transition hover:bg-white/30"
            >
              Nasıl Çalışır?
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-[#043473]/15 pt-7">
            <div>
              <p className="text-2xl font-black">Akıllı</p>
              <p className="mt-1 text-xs text-[#043473]/60">Kupon arama</p>
            </div>
            <div className="h-10 w-px bg-[#043473]/20" />
            <div>
              <p className="text-2xl font-black">Kolay</p>
              <p className="mt-1 text-xs text-[#043473]/60">İndirim keşfi</p>
            </div>
            <div className="h-10 w-px bg-[#043473]/20" />
            <div>
              <p className="text-2xl font-black">Tek</p>
              <p className="mt-1 text-xs text-[#043473]/60">Platformda buluşma</p>
            </div>
          </div>
        </motion.div>

        {/* ANIMATED COUPON */}
        <div className="relative flex min-h-[420px] items-center justify-center [perspective:1000px]">
          <motion.div
            animate={{ y: [0, -13, 0], rotate: [-3, -1, -3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-2 top-10 h-44 w-44 rounded-full border border-[#476998]/20"
          />

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [8, 4, 8] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-2 h-56 w-56 rounded-full border border-dashed border-[#043473]/25"
          />

          <motion.div
            animate={{ y: [0, -15, 0], rotateY: [-8, 4, -8], rotateZ: [-5, -2, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-[310px] rounded-[30px] border border-white/50 bg-[#043473] p-7 text-[#d7d6ae] shadow-2xl shadow-[#043473]/30 sm:w-[370px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.25em] text-[#d7d6ae]/65">
                KUPONIX SPECIAL
              </span>
              <Sparkles size={21} />
            </div>

            <div className="mt-9">
              <p className="text-sm font-semibold text-[#d7d6ae]/70">
                DAHA AZ ÖDE, DAHA ÇOK KAZAN
              </p>
              <p className="mt-2 text-7xl font-black tracking-tighter">
                -30<span className="text-4xl">%</span>
              </p>
              <p className="mt-2 text-sm text-[#d7d6ae]/70">
                Akıllı alışverişin ayrıcalığını yaşa.
              </p>
            </div>

            <div className="my-7 border-t border-dashed border-[#d7d6ae]/40" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-widest text-[#d7d6ae]/60">
                  FIRSATIN ADI
                </p>
                <p className="mt-1 font-bold tracking-widest">KUPONIX</p>
              </div>
              <div className="rounded-xl bg-[#d7d6ae] p-3 text-[#043473]">
                <Gift size={25} />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -9, 0], rotate: [3, 6, 3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute right-0 top-16 z-20 rounded-2xl border border-white/50 bg-white/60 p-4 shadow-xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-2">
              <Zap size={17} className="text-[#28518a]" />
              <span className="text-xs font-black">AKILLI FIRSAT</span>
            </div>
            <p className="mt-1 text-lg font-black">Tasarruf zamanı!</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [-3, -6, -3] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-12 left-0 z-20 rounded-2xl border border-white/50 bg-white/60 p-4 shadow-xl backdrop-blur-xl"
          >
            <p className="text-[10px] font-bold text-[#043473]/60">ALIŞVERİŞİNİ</p>
            <p className="text-lg font-black">Akıllandır!</p>
          </motion.div>
        </div>
      </section>
            {/* SMART SEARCH */}
      <section id="akilli-arama" className="relative bg-[#043473] px-6 py-20 text-[#d7d6ae] lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d7d6ae]/20 px-4 py-2 text-xs font-bold">
              <Sparkles size={14} /> KUPONIX AKILLI BULUCU
            </div>
            <h2 className="text-3xl font-black sm:text-5xl">
              En iyi kuponunu bul.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#d7d6ae]/65 sm:text-base">
              Alışveriş bilgilerini gir, sana uygun fırsatları keşfet.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#d7d6ae] px-5 py-4 text-[#043473]">
                <Search size={20} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Mağaza veya ürün ara..."
                  className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-[#043473]/50"
                />
              </div>

              <button
                onClick={() => (window.location.href = "/kupon-bul")}
                className="rounded-2xl bg-[#476998] px-8 py-4 text-sm font-black text-white transition hover:bg-[#28518a]"
              >
                Fırsatları Bul <ArrowUpRight className="ml-2 inline" size={17} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 px-2 text-xs text-[#d7d6ae]/60">
              <span>Popüler:</span>
              {["Trendyol", "Elektronik", "Moda", "Ev & Yaşam"].map((item) => (
                <button
                  key={item}
                  onClick={() => setSearch(item)}
                  className="rounded-full border border-[#d7d6ae]/20 px-3 py-1.5 transition hover:bg-white/10"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORES */}
      <section id="magazalar" className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-black tracking-[0.2em] text-[#476998]">
              FAVORİ MAĞAZALARIN
            </p>
            <h2 className="text-3xl font-black sm:text-4xl">
              Nereden alışveriş yapıyorsun?
            </h2>
          </div>
          <a href="#firsatlar" className="hidden text-sm font-bold sm:block">
            Tümünü Gör <ChevronRight className="inline" size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stores.map((store, index) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -7 }}
              className="group cursor-pointer rounded-3xl border border-[#043473]/10 bg-[#b2b39d]/60 p-6 transition hover:border-[#476998]/50 hover:bg-white/40"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#043473] text-2xl font-black text-[#d7d6ae] shadow-lg">
                {store.symbol}
              </div>
              <h3 className="text-lg font-black">{store.name}</h3>
              <div className="mt-2 flex items-center justify-between text-xs text-[#043473]/60">
                <span>{store.offers}</span>
                <ArrowUpRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DEALS */}
      <section id="firsatlar" className="bg-[#b2b39d]/50 px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-black tracking-[0.2em] text-[#476998]">
                KAÇIRMAMAN GEREKENLER
              </p>
              <h2 className="text-3xl font-black sm:text-4xl">
                Öne çıkan fırsatlar.
              </h2>
              <p className="mt-3 text-sm text-[#043473]/60">
                Örnek kupon kartları — henüz gerçek kupon verisine bağlı değiller.
              </p>
            </div>
            <button
              onClick={() => (window.location.href = "/kupon-bul")}
              className="w-fit rounded-full border border-[#043473]/20 px-5 py-3 text-sm font-bold transition hover:bg-[#043473] hover:text-[#d7d6ae]"
            >
              Tüm Kuponlar <ChevronRight className="ml-1 inline" size={16} />
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {deals.map((deal, index) => (
              <motion.article
                key={deal.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="overflow-hidden rounded-[28px] border border-[#043473]/10 bg-[#d7d6ae] shadow-lg shadow-[#043473]/5"
              >
                <div className="flex items-center justify-between bg-[#043473] px-6 py-5 text-[#d7d6ae]">
                  <span className="text-xs font-black tracking-widest">{deal.store}</span>
                  <span className="rounded-full bg-[#476998] px-3 py-1 text-[10px] font-black">
                    {deal.tag}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-black">{deal.title}</h3>
                      <p className="mt-2 text-sm text-[#043473]/60">{deal.description}</p>
                    </div>
                    <div className="rounded-2xl bg-[#476998]/15 p-3 text-[#28518a]">
                      <Tag size={23} />
                    </div>
                  </div>

                  <p className="mt-7 text-5xl font-black tracking-tighter text-[#28518a]">
                    {deal.discount}
                  </p>

                  <div className="mt-7 flex items-center justify-between rounded-2xl border border-dashed border-[#043473]/30 bg-white/30 p-4">
                    <div>
                      <p className="text-[10px] font-bold text-[#043473]/50">KUPON KODU</p>
                      <p className="mt-1 font-black tracking-widest">{deal.code}</p>
                    </div>
                    <button
                      onClick={() => copyCode(deal.code)}
                      className="rounded-xl bg-[#043473] p-3 text-[#d7d6ae] transition hover:bg-[#28518a]"
                      aria-label="Kupon kodunu kopyala"
                    >
                      {copied === deal.code ? (
                        <span className="text-xs font-bold">Kopyalandı</span>
                      ) : (
                        <Copy size={17} />
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="nasil-calisir" className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-black tracking-[0.2em] text-[#476998]">
            ÜÇ ADIMDA TASARRUF
          </p>
          <h2 className="text-3xl font-black sm:text-4xl">
            Daha az ödemek bu kadar kolay.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: Search, title: "Ara", text: "Alışveriş yapacağın mağazayı veya ürünü seç." },
            { icon: Tag, title: "Karşılaştır", text: "Sana uygun kuponları ve indirimleri incele." },
            { icon: ShoppingBag, title: "Tasarruf Et", text: "En avantajlı fırsatı değerlendir, daha az öde." },
          ].map((step, index) => (
            <div key={step.title} className="relative rounded-3xl border border-[#043473]/10 bg-white/25 p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#043473] text-[#d7d6ae]">
                <step.icon size={25} />
              </div>
              <span className="absolute right-7 top-7 text-5xl font-black text-[#043473]/10">
                0{index + 1}
              </span>
              <h3 className="text-xl font-black">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#043473]/65">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#043473] px-6 py-12 text-[#d7d6ae] lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d7d6ae] font-black text-[#043473]">
                K
              </div>
              <span className="text-xl font-black">
                KUPON<span className="text-[#476998]">IX</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-[#d7d6ae]/60">
              Akıllı alışveriş, daha fazla tasarruf.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#d7d6ae]/70">
            <a href="#firsatlar" className="hover:text-white">Kuponlar</a>
            <a href="#magazalar" className="hover:text-white">Mağazalar</a>
            <a href="#nasil-calisir" className="hover:text-white">Hakkımızda</a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs text-[#d7d6ae]/50">
          © 2027 KUPONIX. Tüm hakları saklıdır.
        </div>
      </footer>
    </main>
  );
}