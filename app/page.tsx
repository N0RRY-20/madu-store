import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "MaduStore - Madu Asli Premium Indonesia | 100% Organik & Alami",
  description:
    "Beli madu asli premium Indonesia berkualitas ekspor. Dipanen langsung dari peternakan lebah terbaik Nusantara. 100% organik, murni, dan alami untuk kesehatan Anda.",
  keywords: [
    "madu asli",
    "madu murni",
    "madu organik",
    "madu premium",
    "madu Indonesia",
    "madu hutan",
    "beli madu online",
  ],
  openGraph: {
    title: "MaduStore - Madu Asli Premium Indonesia",
    description:
      "Rasakan kemurnian madu asli pilihan alam. Dipanen langsung dari peternakan lebah terbaik Nusantara.",
    images: ["/image/honey-home.jpg"],
    type: "website",
    locale: "id_ID",
  },
};

export default function Home() {
  const faqs = [
    {
      question: "Apakah madu ini 100% murni tanpa campuran?",
      answer:
        "Ya, madu kami dijamin 100% murni (raw honey). Dipanen langsung dari hutan tanpa melalui proses pemanasan pasteurisasi, penambahan air, gula, maupun pengawet. Keasliannya dapat dibuktikan melalui uji coba lab.",
    },
    {
      question: "Bagaimana cara terbaik menyimpan madu?",
      answer:
        "Simpan madu di suhu ruangan yang sejuk, jauhkan dari sinar matahari langsung, dan pastikan tutup rapat. Jangan simpan di dalam kulkas karena madu alami akan mengkristal (namun kristalisasi tidak merusak kualitas madu).",
    },
    {
      question: "Berapa lama masa kadaluarsa madu asli?",
      answer:
        "Madu murni yang disimpan dengan benar (tidak terkontaminasi air pasca panen) secara alami tidak memiliki masa kadaluarsa dan bisa bertahan selama bertahun-tahun berkat sifat anti-bakteri alaminya.",
    },
    {
      question: "Apakah aman dikonsumsi anak-anak?",
      answer:
        "Madu sangat baik untuk anak-anak, namun mohon untuk TIDAK MEMBERIKAN madu pada bayi berusia di bawah 1 tahun untuk mencegah risiko botulisme pada pencernaan bayi yang belum berkembang sempurna.",
    },
    {
      question: "Apa bedanya madu hutan liar dengan madu ternak biasa?",
      answer:
        "Madu hutan liar (Apis Dorsata) mengambil sari nektar dari berbagai macam bunga (multiflora) secara alami, sehingga nutrisi, warna, dan rasanya lebih kaya dan pekat dibandingkan lebah ternak yang memakan madu dari nektar bunga tertentu saja.",
    },
  ];

  return (
    <main className="relative min-h-screen bg-stone-950 selection:bg-amber-500/30">
      {/* Navbar (Client Component) */}
      <Navbar />

      {/* HERO SECTION (Server-rendered untuk SEO) */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-stone-950">
          <Image
            src="/image/honey-home.jpg"
            alt="Madu Asli Premium"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center md:object-top opacity-60"
            quality={90}
          />
          {/* Dark Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-stone-950/80"></div>
          {/* Efek glow radial */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(12,10,9,0.7)_100%)]"></div>
        </div>

        {/* Konten Hero */}
        <div className="relative z-10 w-full container mx-auto px-6 flex flex-col items-center justify-center text-center mt-8 lg:mt-12">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-stone-900/50 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-medium tracking-wide mb-6 md:mb-8 backdrop-blur-md shadow-lg shadow-amber-500/5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            100% Organik &amp; Alami
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] md:leading-[1.1] max-w-5xl mb-6 md:mb-8 drop-shadow-2xl">
            Rasakan Kemurnian <br className="hidden sm:block lg:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-none">
              Madu Asli
            </span>{" "}
            Pilihan Alam
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-stone-300 max-w-3xl font-light mb-10 md:mb-12 leading-relaxed">
            Dipanen langsung dari peternakan lebah terbaik Nusantara. Memberikan
            kebaikan alami untuk kesehatan, kecerdasan, dan daya tahan tubuh
            Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center">
            <Link
              href="/produk"
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold rounded-full transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] transform hover:-translate-y-0.5"
            >
              Beli Sekarang
            </Link>
            <Link
              href="/tentang"
              className="w-full sm:w-auto px-8 py-4 bg-stone-800/50 border border-stone-600 text-white hover:bg-stone-800 font-semibold rounded-full transition-all backdrop-blur-md hover:border-stone-500"
            >
              Kenali Madu Kami
            </Link>
          </div>

          {/* Social Proof / Stats */}
          <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 w-full max-w-5xl border-t border-white/5 pt-10">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                100<span className="text-amber-500">%</span>
              </h3>
              <p className="text-xs md:text-sm text-stone-400 font-medium">
                Madu Murni
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                5K<span className="text-amber-500">+</span>
              </h3>
              <p className="text-xs md:text-sm text-stone-400 font-medium">
                Pelanggan Puas
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                No<span className="text-amber-500">.1</span>
              </h3>
              <p className="text-xs md:text-sm text-stone-400 font-medium">
                Kualitas Ekspor
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                24<span className="text-amber-500">j</span>
              </h3>
              <p className="text-xs md:text-sm text-stone-400 font-medium">
                Pengiriman
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG MADU SECTION */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Dekorasi latar belakang */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.05),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.03),transparent_60%)]"></div>

        <div className="relative container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Kolom Gambar (Disembunyikan di versi Mobile) */}
            <div className="relative order-2 lg:order-1 hidden lg:block">
              <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl shadow-amber-900/20">
                <Image
                  src="/image/honey-about.png"
                  alt="Madu asli murni dalam toples kaca dengan honey dipper"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  quality={90}
                />
                {/* Overlay gradient bawah */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent"></div>
              </div>

              {/* Badge mengambang */}
              <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-6 bg-amber-500 text-stone-950 rounded-2xl px-5 py-3 shadow-xl shadow-amber-500/20">
                <p className="text-2xl md:text-3xl font-bold">100%</p>
                <p className="text-xs font-semibold tracking-wide">
                  MURNI ALAMI
                </p>
              </div>

              {/* Glow effect di belakang gambar */}
              <div className="absolute -inset-4 bg-amber-500/5 rounded-3xl -z-10 blur-2xl"></div>
            </div>

            {/* Kolom Konten */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium tracking-widest uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Tentang Madu Kami
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Kebaikan Alam dalam{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">
                  Setiap Tetes
                </span>
              </h2>

              <p className="text-stone-300 text-base md:text-lg leading-relaxed mb-8">
                Madu kami dipanen langsung dari sarang lebah yang hidup di hutan
                tropis Indonesia. Tanpa proses pemanasan berlebih, tanpa
                campuran gula, dan tanpa bahan pengawet — hanya kemurnian alam
                yang sesungguhnya untuk kesehatan keluarga Anda.
              </p>

              {/* Feature List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <span className="text-amber-400 text-lg">🍯</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">
                      Madu Hutan Asli
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Dipanen dari lebah liar di hutan tropis Nusantara
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <span className="text-amber-400 text-lg">🌿</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">
                      Tanpa Bahan Kimia
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Bebas pengawet, pewarna, dan perasa buatan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <span className="text-amber-400 text-lg">✅</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">
                      Tersertifikasi
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Lolos uji laboratorium dan standar mutu nasional
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <span className="text-amber-400 text-lg">📦</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">
                      Kemasan Premium
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Dikemas rapi dan aman untuk menjaga kualitas
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/tentang"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold rounded-full transition-all shadow-[0_0_20px_rgba(245,158,11,0.15)] hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] transform hover:-translate-y-0.5"
              >
                Pelajari Lebih Lanjut
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative py-24 md:py-32 bg-stone-900 border-t border-white/5 overflow-hidden">
        <div className="relative container mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-stone-400 text-base md:text-lg max-w-2xl">
              Punya pertanyaan seputar cara penyimpanan, khasiat, atau
              pengiriman MaduStore? Temukan jawabannya di sini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Kolom Accordion */}
            <div className="order-2 lg:order-1 w-full max-w-2xl mx-auto">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border border-stone-800 bg-stone-950/50 rounded-xl px-2 sm:px-6 data-[state=open]:border-amber-500/30 data-[state=open]:bg-stone-950 data-[state=open]:shadow-[0_0_20px_rgba(245,158,11,0.05)] transition-all duration-300"
                  >
                    <AccordionTrigger className="text-left text-base sm:text-lg font-semibold text-white hover:text-amber-400 transition-colors py-5 [&[data-state=open]>svg]:text-amber-400 hover:no-underline border-b-0">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-stone-400 text-sm sm:text-base leading-relaxed pb-6 pt-0">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Kolom Gambar */}
            <div className="relative order-1 lg:order-2 w-full max-w-md mx-auto h-[400px] sm:h-[500px] lg:h-full lg:min-h-[600px] rounded-2xl overflow-hidden shadow-2xl shadow-stone-950">
              <Image
                src="/image/close-up-homemade-honey.jpg"
                alt="Pertanyaan tentang kualitas Madu"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/80 via-stone-950/20 to-transparent"></div>

              {/* Box Info Mini Overlay */}
              <div className="absolute bottom-8 left-6 sm:bottom-12 sm:left-10 bg-stone-900/80 backdrop-blur-md border border-white/10 p-5 rounded-xl max-w-[280px]">
                <div className="flex gap-4 items-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
                    <span className="text-stone-950 font-bold text-xl">💬</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">
                      Butuh Bantuan?
                    </p>
                    <p className="text-stone-400 text-xs">
                      CS Kami siap membalas pesan Anda 24/7
                    </p>
                  </div>
                </div>
                <Link
                  href="/kontak"
                  className="block text-center text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors pt-3 border-t border-white/5"
                >
                  Hubungi WhatsApp Kami &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-stone-950 border-t border-white/5 pt-16 md:pt-24 pb-8 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Kolom 1: About Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <span className="text-2xl sm:text-3xl font-bold tracking-wider text-amber-500">
                  MADU<span className="text-white">STORE</span>
                </span>
              </Link>
              <p className="text-stone-400 text-sm md:text-base leading-relaxed max-w-sm mb-6">
                Penyedia madu murni berkualitas ekspor Nusantara. Kami berkomitmen memberikan nutrisi alami terbaik tanpa bahan campuran untuk kesehatan keluarga Anda.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all">
                  <span className="sr-only">Tiktok</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
              </div>
            </div>

            {/* Kolom 2: Navigasi */}
            <div>
              <h4 className="text-white font-semibold text-lg mb-6">Navigasi Pintas</h4>
              <ul className="space-y-3">
                <li><Link href="/" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">Beranda</Link></li>
                <li><Link href="/produk" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">Produk Kami</Link></li>
                <li><Link href="/tentang" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">Tentang Madu</Link></li>
                <li><Link href="/blog" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">Artikel & Resep</Link></li>
                <li><Link href="/faq" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">FAQ</Link></li>
              </ul>
            </div>

            {/* Kolom 3: Kontak */}
            <div>
              <h4 className="text-white font-semibold text-lg mb-6">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-amber-500 mt-1">📍</span>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    Jl. Lebah Madu No. 12, Hutan Pinus, Jawa Barat, 40123
                  </p>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-amber-500">📞</span>
                  <a href="tel:+6281234567890" className="text-stone-400 text-sm hover:text-amber-400 transition-colors">
                    +62 812 3456 7890
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-amber-500">✉️</span>
                  <a href="mailto:hello@madustore.id" className="text-stone-400 text-sm hover:text-amber-400 transition-colors">
                    hello@madustore.id
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-xs sm:text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} MaduStore. Seluruh hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <Link href="/syarat-ketentuan" className="text-stone-500 text-xs sm:text-sm hover:text-amber-400 transition-colors">
                Syarat & Ketentuan
              </Link>
              <Link href="/kebijakan-privasi" className="text-stone-500 text-xs sm:text-sm hover:text-amber-400 transition-colors">
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
