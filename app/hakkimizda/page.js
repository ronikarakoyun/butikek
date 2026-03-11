export const metadata = {
  title: "Hakkımızda - Butikek",
  description: "Butikek Kafe hakkında bilgi edinin.",
};

export default function Hakkimizda() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#145036] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Hakkımızda
          </h1>
          <p className="text-white text-lg">
            Butikek'in hikayesi
          </p>
        </div>
      </section>

      {/* İçerik */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#145036] mb-6">
              Hikayemiz
            </h2>
            <p className="text-[#666666] mb-6">
              Butikek, 2008 yılından bu yana Ankara'da lezzetli yemekler ve sıcak bir atmosfer sunma tutkusuyla hizmet veriyor.
              Misafirlerimize ev yapımı tatlar ve unutulmaz anlar yaşatmak en büyük önceliğimiz.
            </p>
            <p className="text-[#666666] mb-6">
              Her gün taze malzemelerle hazırladığımız menümüz, geleneksel tatları modern dokunuşlarla
              buluşturuyor. Kahvaltıdan akşam yemeğine kadar her öğünde kalite ve lezzetten ödün vermiyoruz.
            </p>
            <p className="text-[#666666] mb-6">
              Menümüzde Türk mutfağının sevilen lezzetlerinin yanı sıra dünya mutfağından ilham alan
              çeşitlerimizle farklı damak tatlarına hitap ediyoruz. Özenle hazırlanan zengin tatlı
              menümüzle de her yemeğin tatlı bir finalle bitmesini sağlıyoruz.
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#145036] mb-6 mt-10">
              Değerlerimiz
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#c9a227] mb-2">
                  Kalite
                </h3>
                <p className="text-[#666666]">
                  En taze ve kaliteli malzemeleri kullanarak lezzetli yemekler hazırlıyoruz.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#c9a227] mb-2">
                  Misafirperverlik
                </h3>
                <p className="text-[#666666]">
                  Her misafirimizi ailemizin bir parçası olarak görüyoruz.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#c9a227] mb-2">
                  Tutku
                </h3>
                <p className="text-[#666666]">
                  Yaptığımız işi seviyoruz ve bu sevgiyi her tabağımıza yansıtıyoruz.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#c9a227] mb-2">
                  Sürdürülebilirlik
                </h3>
                <p className="text-[#666666]">
                  Yerel üreticilerle çalışarak hem ekonomiye hem çevreye katkıda bulunuyoruz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
