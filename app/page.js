import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#145036] text-white py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-bold mb-6">
            <span className="text-[#c9a227]">Butikek</span>
            <br />
            Kafe & Restoran
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-white">
            Lezzetli kahvaltılar, özenle hazırlanmış ana yemekler ve ferahlatıcı içeceklerle sizleri ağırlıyoruz.
          </p>
          <div className="inline-flex flex-col items-stretch gap-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="border-2 border-[#c9a227] text-[#c9a227] px-8 py-3 rounded font-semibold hover:bg-[#c9a227] hover:text-[#145036] transition-colors"
              >
                Menüyü İncele
              </Link>
              <Link
                href="/konum"
                className="border-2 border-[#c9a227] text-[#c9a227] px-8 py-3 rounded font-semibold hover:bg-[#c9a227] hover:text-[#145036] transition-colors"
              >
                Bizi Ziyaret Et
              </Link>
            </div>
            <Link
              href="/iletisim"
              className="bg-[#c9a227] text-[#145036] px-8 py-3 rounded font-semibold hover:opacity-90 transition-opacity text-center"
            >
              Franchise Başvurusu
            </Link>
          </div>
        </div>
      </section>

      {/* Özellikler Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-center text-[#145036] mb-12">
            Neden <span className="text-[#c9a227]">Butikek</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Özellik 1 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#c9a227] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#145036] mb-2">
                Taze & Günlük
              </h3>
              <p className="text-[#666666]">
                Her gün taze malzemelerle hazırlanan lezzetler.
              </p>
            </div>

            {/* Özellik 2 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#c9a227] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#145036] mb-2">
                Özenli Sunum
              </h3>
              <p className="text-[#666666]">
                Göze hitap eden, özenle hazırlanmış sunumlar.
              </p>
            </div>

            {/* Özellik 3 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#c9a227] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#145036] mb-2">
                Samimi Ortam
              </h3>
              <p className="text-[#666666]">
                Aile ve arkadaşlarınızla keyifli vakit geçirin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Konum Çağrısı */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-[#145036] mb-4">
            Bizi Ziyaret Edin
          </h2>
          <p className="text-[#666666] mb-8 max-w-xl mx-auto">
            Sıcak atmosferimiz ve lezzetli menümüzle sizi ağırlamak için sabırsızlanıyoruz.
          </p>
          <Link
            href="/konum"
            className="inline-block bg-[#145036] text-white px-8 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
          >
            Konum ve Çalışma Saatleri
          </Link>
        </div>
      </section>
    </>
  );
}
