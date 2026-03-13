import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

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
  return (
    <main className="relative min-h-screen bg-neutral-900 selection:bg-amber-500/30">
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
    </main>
  );
}
