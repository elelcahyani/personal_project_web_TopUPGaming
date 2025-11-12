import express from 'express';
import db from '../config/database.js';
import authMiddleware from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Setup multer untuk upload avatar
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/avatars/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Hanya file gambar yang diperbolehkan!'));
    }
  }
});

// Update Profile
router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { fullName, phone, email } = req.body;
    const userId = req.user.id;

    // Validasi email jika diubah
    if (email) {
      const [existingUsers] = await db.query(
        'SELECT * FROM users WHERE email = ? AND id != ?',
        [email, userId]
      );

      if (existingUsers.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Email sudah digunakan oleh user lain!'
        });
      }
    }

    // Update profile
    await db.query(
      'UPDATE users SET full_name = ?, phone = ?, email = ? WHERE id = ?',
      [fullName || null, phone || null, email, userId]
    );

    // Get updated user data
    const [users] = await db.query(
      'SELECT id, username, email, full_name, phone, avatar, balance, loyalty_points FROM users WHERE id = ?',
      [userId]
    );

    res.json({
      success: true,
      message: 'Profile berhasil diupdate!',
      data: {
        id: users[0].id,
        username: users[0].username,
        email: users[0].email,
        fullName: users[0].full_name,
        phone: users[0].phone,
        avatar: users[0].avatar,
        balance: users[0].balance,
        loyaltyPoints: users[0].loyalty_points
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat update profile.'
    });
  }
});

// Upload Avatar
router.post('/avatar', authMiddleware, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'File avatar tidak ditemukan!'
      });
    }

    const avatarPath = req.file.filename;
    const userId = req.user.id;

    // Update avatar di database
    await db.query(
      'UPDATE users SET avatar = ? WHERE id = ?',
      [avatarPath, userId]
    );

    res.json({
      success: true,
      message: 'Avatar berhasil diupload!',
      data: {
        avatar: avatarPath
      }
    });
  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat upload avatar.'
    });
  }
});

// Get Transaction History
router.get('/transactions', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { status, limit = 10, offset = 0 } = req.query;

    let query = 'SELECT * FROM transactions WHERE user_id = ?';
    const params = [userId];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [transactions] = await db.query(query, params);

    res.json({
      success: true,
      data: transactions
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data transaksi.'
    });
  }
});

export default router;
