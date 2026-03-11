export const metadata = {
  title: "Franchising - Butikek",
  description: "Butikek Kafe franchising fırsatları.",
};

export default function Iletisim() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#145036] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Franchising
          </h1>
          <p className="text-white text-lg">
            Butikek ailesiyle büyüyün
          </p>
        </div>
      </section>

      {/* İçerik */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-[#145036] mb-6">
            Butikek Ailesine Katılın: Karlı ve Lezzetli Bir Yatırım
          </h2>
          <p className="text-[#666666] mb-6 text-lg leading-relaxed">
            Yılların getirdiği sektör tecrübemizi, yenilikçi bistro & kafe konseptimizle birleştirerek misafirlerimize unutulmaz deneyimler sunuyoruz. Şimdi, Butikek'in kendine has sıcaklığını, kaliteli menüsünü ve kanıtlanmış işletme modelini yeni lokasyonlara taşıma zamanı. Siz de büyüyen ailemizin bir parçası olmak ve karlı bir yatırıma imza atmak istiyorsanız, doğru yerdesiniz.
          </p>
          <p className="text-[#666666] mb-10 text-lg">
            Hayalinizdeki işletmeye giden ilk adımı bugün atın. İletişime geçiniz.
          </p>

          {/* Telefon */}
          <div className="inline-flex items-center gap-3 bg-[#145036] text-white px-8 py-4 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href="tel:+905327355437" className="text-xl font-semibold hover:text-[#c9a227] transition-colors">
              0532 735 54 37
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
