/**
 * Texts for the static information pages. Written for this project;
 * nothing is copied from the target site.
 */
export interface PolicySection {
  heading: string
  body: string
}

export interface PolicyPage {
  slug: string
  title: string
  updated: string
  sections: PolicySection[]
}

export const policies: PolicyPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Gizlilik politikası',
    updated: '2026-12-01',
    sections: [
      { heading: 'Biz kimiz', body: 'LB Clone, bir web programlama dersi için hazırlanmış bir öğrenci projesidir. Gerçek bir mağaza değildir ve hiçbir sipariş gönderilmez.' },
      { heading: 'Hangi verileri topluyoruz', body: 'Hesap oluşturursanız adınız, e-posta adresiniz, adresleriniz, favorileriniz, sepetiniz, siparişleriniz ve yorumlarınız Firebase\'de saklanır. Şifreler Firebase Authentication tarafından yönetilir ve bize hiçbir zaman görünmez.' },
      { heading: 'Verileri nasıl kullanıyoruz', body: 'Verileriniz yalnızca hesap sayfalarınızı göstermek ve siparişleri simüle etmek için kullanılır. Hiçbir zaman satılmaz veya paylaşılmaz.' },
      { heading: 'Haklarınız', body: 'Profilinizi istediğiniz zaman güncelleyebilir, bizimle iletişime geçerek hesabınızın silinmesini isteyebilirsiniz.' },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'İade ve geri ödeme politikası',
    updated: '2026-12-01',
    sections: [
      { heading: 'İade süresi', body: 'Ürünler, teslimattan sonraki 14 gün içinde giyilmemiş ve etiketleri üzerinde olarak iade edilebilir.' },
      { heading: 'Nasıl iade edilir', body: 'İadeyi hesabınızdaki sipariş detay sayfasından başlatın. Sonraki ekranda ücretsiz iade etiketi gösterilir (simülasyon).' },
      { heading: 'Geri ödemeler', body: 'Ürün bize ulaştıktan sonra 5-10 iş günü içinde ödeme, kullandığınız ödeme yöntemine iade edilir.' },
      { heading: 'Değişim', body: 'Beden değiştirmek için ürünü iade edip yeni bir sipariş verin.' },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Kullanım koşulları',
    updated: '2026-12-01',
    sections: [
      { heading: 'Bu site hakkında', body: 'Bu web sitesi eğitim amaçlı bir klondur. Ürünler, fiyatlar ve stoklar örnek verilerdir.' },
      { heading: 'Siparişler', body: 'Ödeme simülasyondur. Hiçbir ödeme alınmaz ve hiçbir ürün teslim edilmez.' },
      { heading: 'Hesaplar', body: 'Giriş bilgilerinizi güvende tutmak sizin sorumluluğunuzdadır. Test hesapları dönem sonunda silinebilir.' },
      { heading: 'Fikri mülkiyet', body: 'Sayfa düzeni fikirleri öğrenme amacıyla gerçek bir mağazadan ilham alır. O mağazanın logoları, fotoğrafları ve metinleri kullanılmaz.' },
    ],
  },
  {
    slug: 'shipping-policy',
    title: 'Kargo politikası',
    updated: '2026-12-01',
    sections: [
      { heading: 'Teslimat süreleri', body: 'Standart teslimat 3-5 iş günü, hızlı teslimat 1-2 iş günü sürer.' },
      { heading: 'Ücretler', body: 'Standart teslimat 5.000 TL üzeri siparişlerde ücretsizdir, aksi halde 149,90 TL\'dir. Hızlı teslimat 299,90 TL\'dir.' },
      { heading: 'Kargo takibi', body: 'Sipariş durumu "kargoya verildi" olduğunda sipariş detay sayfasında takip numarası görünür (simülasyon).' },
    ],
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqGroups: Array<{ title: string; items: FaqItem[] }> = [
  {
    title: 'Siparişler',
    items: [
      { question: 'Siparişimi verdikten sonra değiştirebilir miyim?', answer: 'Siparişler, durumu "beklemede" olduğu sürece sipariş detay sayfasından iptal edilebilir.' },
      { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Ödeme adımı kartla ödemeyi simüle eder. Gerçek bir ödeme alınmaz.' },
    ],
  },
  {
    title: 'Kargo',
    items: [
      { question: 'Teslimat ne kadar sürer?', answer: 'Standart teslimat 3-5 iş günü, hızlı teslimat 1-2 iş günü sürer.' },
      { question: 'Kargo ücretsiz mi?', answer: 'Standart kargo 5.000 TL üzeri siparişlerde ücretsizdir.' },
    ],
  },
  {
    title: 'İadeler',
    items: [
      { question: 'Bir ürünü nasıl iade ederim?', answer: 'Siparişlerim sayfasında siparişi açın ve iade adımını başlatın.' },
      { question: 'Geri ödememi ne zaman alırım?', answer: 'İade bize ulaştıktan sonra 5-10 iş günü içinde.' },
    ],
  },
  {
    title: 'Ürünler',
    items: [
      { question: 'Bedenler nasıl kalıp?', answer: 'Çoğu parça rahat veya oversize kalıptadır. Her ürün sayfasında beden ve kalıp notları bulunur.' },
      { question: 'Tükenen bir beden tekrar gelir mi?', answer: 'Popüler bedenler düzenli olarak yeniden stoklanır. Ürünü daha sonra kolayca bulmak için favorilerinize ekleyin.' },
    ],
  },
]
