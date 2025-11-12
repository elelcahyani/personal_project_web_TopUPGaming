# 🎮 TopUpGaming - Marketplace Gaming Terpercaya

Platform top-up game online yang aman, cepat, dan terpercaya dengan berbagai pilihan game populer dan metode pembayaran.

## ✨ Fitur Utama

### 🎯 Untuk User
- **28+ Game Populer** - Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan banyak lagi
- **Wishlist** - Simpan game favorit untuk akses cepat
- **Keranjang Belanja** - Kelola transaksi dengan mudah
- **Riwayat Transaksi** - Lacak semua pembelian Anda
- **Download Invoice** - Unduh bukti pembayaran dalam format PDF
- **Review & Rating** - Beri ulasan untuk game yang sudah dibeli
- **Notifikasi** - Update status transaksi real-time

### 💳 Payment Gateway
- **Midtrans Integration** - Payment gateway terpercaya dan aman
- **Multiple Payment Methods**:
  - E-Wallet (GoPay, OVO, DANA)
  - QRIS
  - Transfer Bank (BCA, BNI, Mandiri, Permata)
  - Kartu Kredit/Debit
  - Convenience Store (Alfamart, Indomaret)

### � Keamanain
- JWT Authentication
- Password Hashing (bcrypt)
- SSL Encryption
- Secure Payment Processing

## � Tmech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **jsPDF** - PDF generation
- **Lucide React** - Icons

### Backend
- **Node.js** + **Express**
- **MySQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Midtrans** - Payment gateway
- **Multer** - File upload

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL
- npm or yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd TOP-UP-GAME
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Database
```sql
CREATE DATABASE topupgaming;
```

Jalankan migration:
```bash
node server/migrations/run-migration.js
```

### 4. Environment Variables

Buat file `.env` di root project:
```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=topupgaming

# JWT
JWT_SECRET=your_secret_key_here

# Server
PORT=3000
FRONTEND_URL=http://localhost:5173

# Midtrans (Sandbox)
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key
MIDTRANS_IS_PRODUCTION=false
```

### 5. Update Midtrans Client Key

Edit `index.html` dan ganti `YOUR_CLIENT_KEY_HERE` dengan Client Key Midtrans Anda:
```html
<script type="text/javascript"
  src="https://app.sandbox.midtrans.com/snap/snap.js"
  data-client-key="YOUR_CLIENT_KEY_HERE"></script>
```

### 6. Run Application

**Development Mode:**
```bash
# Terminal 1 - Backend
npm run server:dev

# Terminal 2 - Frontend
npm run dev
```

**Production Mode:**
```bash
npm run build
npm run preview
```

## 🎮 Usage

### 1. Register/Login
- Buka aplikasi di browser
- Klik "Daftar" untuk membuat akun baru
- Atau "Masuk" jika sudah punya akun

### 2. Pilih Game
- Browse game di homepage
- Gunakan kategori atau search bar
- Klik game untuk melihat detail

### 3. Top Up
- Pilih nominal yang diinginkan
- Masukkan User ID game Anda
- Klik "Bayar Sekarang"
- Pilih metode pembayaran di popup Midtrans
- Selesaikan pembayaran

### 4. Download Invoice
- Setelah transaksi selesai
- Buka halaman detail transaksi
- Klik "Download Invoice"
- PDF akan terdownload otomatis

## 📱 Features Detail

### Wishlist
- Tambah game ke wishlist dengan klik icon heart
- Akses wishlist dari header atau footer
- Hapus game dari wishlist

### Cart
- Tambah multiple items ke cart
- Update quantity
- Checkout semua items sekaligus

### Reviews
- Beri rating 1-5 bintang
- Tulis komentar
- Mark review sebagai helpful
- Edit/delete review Anda

### Profile
- Update informasi profil
- Upload avatar
- Lihat saldo dan poin loyalty
- Riwayat transaksi

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Transactions
- `POST /api/transactions/create` - Buat transaksi baru
- `GET /api/transactions/:id` - Get detail transaksi
- `PUT /api/transactions/:id/status` - Update status transaksi

### Payment (Midtrans)
- `POST /api/payment/create-token` - Generate payment token
- `POST /api/payment/notification` - Webhook notification
- `GET /api/payment/status/:orderId` - Check payment status

### Reviews
- `GET /api/reviews/game/:gameId` - Get reviews by game
- `POST /api/reviews/create` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `POST /api/reviews/:id/helpful` - Mark review as helpful

### Profile
- `PUT /api/profile/update` - Update profile
- `POST /api/profile/avatar` - Upload avatar
- `GET /api/profile/transactions` - Get user transactions

## 🎨 UI/UX Features

- **Responsive Design** - Mobile, tablet, dan desktop friendly
- **Dark Mode Ready** - Siap untuk implementasi dark mode
- **Loading States** - Skeleton loading dan spinners
- **Error Handling** - User-friendly error messages
- **Toast Notifications** - Real-time feedback
- **Smooth Animations** - Transition dan hover effects

## � Siecurity Features

- Password hashing dengan bcrypt
- JWT token authentication
- Protected routes
- SQL injection prevention
- XSS protection
- CORS configuration
- Secure payment processing

## � SDatabase Schema

### Users
- id, username, email, password
- full_name, phone, avatar
- balance, loyalty_points
- created_at, updated_at

### Transactions
- id, user_id, game_id, game_name
- amount, price, user_game_id
- payment_method, status
- invoice_number, snap_token
- created_at, completed_at

### Reviews
- id, user_id, game_id, transaction_id
- rating, comment, helpful_count
- created_at, updated_at

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build project: `npm run build`
2. Deploy folder `dist`
3. Set environment variables

### Backend (Railway/Heroku)
1. Push ke repository
2. Connect ke platform
3. Set environment variables
4. Deploy

### Database (PlanetScale/Railway)
1. Create database
2. Import schema
3. Update connection string

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Developed with ❤️ by Your Team

## 📞 Support

- Email: support@topupgaming.com
- WhatsApp: +62 812-3456-7890
- Website: www.topupgaming.com

---

**Happy Gaming! 🎮**
