import InstagramIcon from '@/components/InstagramIcon';

export const metadata = {
  title: "Kampanyalar - Butikek",
  description: "Butikek'in güncel kampanyaları ve fırsatları.",
};

// Örnek kampanya verileri (ileride veritabanından gelecek)
const campaigns = [
  {
    id: 1,
    title: "Hafta İçi Kahvaltı",
    description: "Hafta içi her gün 08:00-11:00 arası tüm kahvaltı menüsünde %20 indirim!",
    validUntil: "Süresiz",
    tag: "İndirim"
  },
  {
    id: 2,
    title: "2 Al 1 Öde",
    description: "Seçili içeceklerde 2 al 1 öde fırsatı. Her Çarşamba geçerli.",
    validUntil: "Her Çarşamba",
    tag: "Fırsat"
  },
  {
    id: 3,
    title: "Öğrenci İndirimi",
    description: "Öğrenci kartınızı gösterin, tüm menüde %15 indirimden yararlanın.",
    validUntil: "Süresiz",
    tag: "Öğrenci"
  }
];

export default function Kampanyalar() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#145036] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Kampanyalar
          </h1>
          <p className="text-white text-lg">
            Güncel fırsat ve indirimlerimiz
          </p>
        </div>
      </section>

      {/* Kampanyalar */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {campaigns.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Kampanya Görseli Alanı */}
                  <div className="h-40 bg-[#145036] flex items-center justify-center">
                    <span className="text-6xl">🎉</span>
                  </div>

                  <div className="p-6">
                    {/* Tag */}
                    <span className="inline-block bg-[#c9a227] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {campaign.tag}
                    </span>

                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#145036] mb-2">
                      {campaign.title}
                    </h3>

                    <p className="text-[#666666] mb-4">
                      {campaign.description}
                    </p>

                    <div className="flex items-center text-sm text-[#666666]">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Geçerlilik: {campaign.validUntil}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#666666] text-lg">
                Şu anda aktif kampanya bulunmamaktadır.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#145036] mb-4">
            Kampanyalardan Haberdar Olun
          </h2>
          <p className="text-[#666666] mb-6">
            Instagram hesabımızı takip ederek yeni kampanyalardan ilk siz haberdar olun!
          </p>
          <a
            href="https://instagram.com/butikek"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#c9a227] text-[#145036] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <InstagramIcon className="w-5 h-5" />
            Instagram'da Takip Et
          </a>
        </div>
      </section>
    </>
  );
}
