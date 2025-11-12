import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShoppingCart, 
  CreditCard, 
  CheckCircle, 
  User,
  Search,
  Smartphone,
  Shield,
  Clock,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const GuidePage = () => {
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Berapa lama proses pengiriman item?',
      answer: 'Item akan dikirim otomatis ke akun game Anda dalam 1-5 menit setelah pembayaran berhasil. Jika lebih dari 10 menit belum masuk, silakan hubungi customer service.'
    },
    {
      question: 'Apakah transaksi aman?',
      answer: 'Ya, sangat aman! Kami menggunakan payment gateway Midtrans yang sudah tersertifikasi dan terpercaya. Data pembayaran Anda dienkripsi dengan standar keamanan internasional.'
    },
    {
      question: 'Metode pembayaran apa saja yang tersedia?',
      answer: 'Kami menyediakan berbagai metode pembayaran: GoPay, OVO, DANA, QRIS, Transfer Bank (BCA, BNI, Mandiri, Permata), Kartu Kredit/Debit, dan Convenience Store (Alfamart, Indomaret).'
    },
    {
      question: 'Bagaimana jika User ID yang saya masukkan salah?',
      answer: 'Pastikan User ID yang Anda masukkan benar sebelum melakukan pembayaran. Jika sudah terlanjur salah, segera hubungi customer service dengan menyertakan bukti transaksi.'
    },
    {
      question: 'Apakah bisa refund jika salah beli?',
      answer: 'Refund hanya dapat dilakukan jika item belum terkirim atau terjadi kesalahan sistem. Untuk kasus User ID salah, mohon hubungi customer service untuk penanganan lebih lanjut.'
    },
    {
      question: 'Bagaimana cara mendapatkan invoice?',
      answer: 'Setelah transaksi selesai, Anda bisa download invoice dalam format PDF di halaman detail transaksi. Klik tombol "Download Invoice" untuk menyimpan bukti pembayaran.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-neutral-600 hover:text-primary-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary-900 to-primary-700 text-white rounded-2xl p-8 mb-8">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 mx-auto mb-4 text-secondary-500" />
            <h1 className="text-4xl font-bold mb-3">Panduan Transaksi</h1>
            <p className="text-lg text-primary-100">
              Pelajari cara mudah dan aman melakukan top up game favorit Anda
            </p>
          </div>
        </div>

        {/* Step by Step Guide */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-6">
            Cara Melakukan Transaksi
          </h2>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    1
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <User className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Login atau Daftar Akun
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Jika belum memiliki akun, klik tombol "Daftar" di pojok kanan atas. 
                    Isi form registrasi dengan data yang valid. Jika sudah punya akun, 
                    langsung login dengan username dan password Anda.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                      <strong>Tips:</strong> Gunakan email aktif untuk memudahkan 
                      pemulihan akun jika lupa password.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <Search className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Pilih Game
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Di halaman utama, Anda akan melihat berbagai pilihan game populer. 
                    Gunakan kategori atau search bar untuk menemukan game yang Anda inginkan. 
                    Klik pada card game untuk masuk ke halaman detail.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-neutral-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-neutral-900">Game Tersedia:</p>
                      <ul className="text-sm text-neutral-600 mt-2 space-y-1">
                        <li>• Mobile Legends</li>
                        <li>• Free Fire</li>
                        <li>• PUBG Mobile</li>
                        <li>• Genshin Impact</li>
                      </ul>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-neutral-900">Kategori:</p>
                      <ul className="text-sm text-neutral-600 mt-2 space-y-1">
                        <li>• MOBA</li>
                        <li>• Battle Royale</li>
                        <li>• RPG</li>
                        <li>• FPS</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    3
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <ShoppingCart className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Pilih Nominal Top-Up
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Pilih paket atau nominal yang Anda inginkan. Setiap paket menampilkan 
                    harga dan bonus (jika ada). Paket yang populer akan ditandai dengan 
                    badge "Popular".
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-900">
                      <strong>Hemat:</strong> Paket dengan nominal lebih besar biasanya 
                      memberikan bonus lebih banyak!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    4
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <Smartphone className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Masukkan User ID Game
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Masukkan User ID atau Zone ID game Anda dengan benar. User ID biasanya 
                    dapat ditemukan di profil game atau pengaturan akun game Anda.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-900">
                      <strong>Penting:</strong> Pastikan User ID yang Anda masukkan benar! 
                      Kesalahan input User ID bukan tanggung jawab kami.
                    </p>
                  </div>
                  <div className="mt-4 bg-neutral-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-neutral-900 mb-2">
                      Cara Menemukan User ID:
                    </p>
                    <ul className="text-sm text-neutral-600 space-y-1">
                      <li>• <strong>Mobile Legends:</strong> Profil → User ID & Server ID</li>
                      <li>• <strong>Free Fire:</strong> Profil → Klik nama → User ID</li>
                      <li>• <strong>PUBG Mobile:</strong> Profil → ID</li>
                      <li>• <strong>Genshin Impact:</strong> Settings → Account → UID</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    5
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <CreditCard className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Pilih Metode Pembayaran
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Klik tombol "Bayar Sekarang" dan popup Midtrans akan muncul. 
                    Pilih metode pembayaran yang Anda inginkan dari berbagai pilihan yang tersedia.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">💳</p>
                      <p className="text-xs font-medium text-neutral-900">Kartu Kredit/Debit</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">📱</p>
                      <p className="text-xs font-medium text-neutral-900">E-Wallet</p>
                      <p className="text-xs text-neutral-600">GoPay, OVO, DANA</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">💰</p>
                      <p className="text-xs font-medium text-neutral-900">QRIS</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">🏦</p>
                      <p className="text-xs font-medium text-neutral-900">Transfer Bank</p>
                      <p className="text-xs text-neutral-600">BCA, BNI, Mandiri</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">🏪</p>
                      <p className="text-xs font-medium text-neutral-900">Convenience Store</p>
                      <p className="text-xs text-neutral-600">Alfamart, Indomaret</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3 text-center">
                      <p className="text-2xl mb-1">💵</p>
                      <p className="text-xs font-medium text-neutral-900">Lainnya</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="bg-white rounded-lg p-6 border border-neutral-200 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    6
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <div className="flex items-center mb-3">
                    <CheckCircle className="h-6 w-6 text-secondary-500 mr-2" />
                    <h3 className="text-xl font-semibold text-primary-900">
                      Selesaikan Pembayaran
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-4">
                    Ikuti instruksi pembayaran sesuai metode yang Anda pilih. 
                    Setelah pembayaran berhasil, Anda akan diarahkan ke halaman detail transaksi.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Clock className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-neutral-900">Proses Cepat</p>
                        <p className="text-sm text-neutral-600">
                          Item akan masuk ke akun game Anda dalam 1-5 menit
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Shield className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-neutral-900">Aman & Terpercaya</p>
                        <p className="text-sm text-neutral-600">
                          Transaksi dilindungi dengan enkripsi SSL
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-yellow-900 mb-3 flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Hal Penting yang Perlu Diperhatikan
          </h3>
          <ul className="space-y-2 text-sm text-yellow-900">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Pastikan User ID yang Anda masukkan benar sebelum melakukan pembayaran</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Simpan bukti transaksi (invoice) untuk keperluan klaim jika terjadi masalah</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Jangan bagikan informasi akun atau password Anda kepada siapapun</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Hubungi customer service jika item tidak masuk dalam 10 menit</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Transaksi yang sudah diproses tidak dapat dibatalkan</span>
            </li>
          </ul>
        </div>

        {/* FAQ Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-6">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-neutral-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-medium text-primary-900 text-left">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-neutral-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-neutral-600 flex-shrink-0" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-4 text-neutral-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Butuh Bantuan?</h3>
          <p className="mb-6">
            Tim customer service kami siap membantu Anda 24/7
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-secondary-600 px-6 py-3 rounded-lg font-medium hover:bg-neutral-100 transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="mailto:support@topupgaming.com"
              className="bg-white text-secondary-600 px-6 py-3 rounded-lg font-medium hover:bg-neutral-100 transition-colors"
            >
              Email
            </a>
            <button
              onClick={() => navigate('/')}
              className="bg-primary-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-800 transition-colors"
            >
              Mulai Top Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
