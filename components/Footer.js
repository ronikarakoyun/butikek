import Link from 'next/link';
import InstagramIcon from './InstagramIcon';

export default function Footer() {
  return (
    <footer className="bg-[#145036] text-white">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Açıklama */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#c9a227] mb-4">
              Butikek
            </h3>
            <p className="text-sm text-gray-300">
              Lezzetli kahvaltılar, özenle hazırlanmış ana yemekler ve ferahlatıcı içeceklerle sizleri ağırlıyoruz.
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#c9a227] mb-4">
              Hızlı Linkler
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/hakkimizda" className="hover:text-[#c9a227] transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#c9a227] transition-colors">
                  Menü
                </Link>
              </li>
<li>
                <Link href="/konum" className="hover:text-[#c9a227] transition-colors">
                  Konum ve İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#c9a227] mb-4">
              İletişim
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Yeşilova Mah. Prof. Necmettin Erbakan Cd. Eryaman AVM No:15 D:1A, Etimesgut/Ankara</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+905475120606" className="hover:text-[#c9a227] transition-colors">0547 512 06 06</a>
              </li>
              <li className="flex items-center gap-2">
                <InstagramIcon />
                <a href="https://instagram.com/eryamanbutikekk" target="_blank" rel="noopener noreferrer" className="hover:text-[#c9a227] transition-colors">
                  @eryamanbutikekk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Butikek. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
