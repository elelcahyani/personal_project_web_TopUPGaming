import express from 'express';
import db from '../config/database.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Create Transaction (Checkout)
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { gameId, gameName, amount, price, userGameId, paymentMethod } = req.body;
    const userId = req.user.id;

    // Validasi input
    if (!gameId || !gameName || !amount || !price || !userGameId || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Semua field wajib diisi!'
      });
    }

    // Generate invoice number
    const invoiceNumber = 'INV-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Insert transaction
    const [result] = await db.query(
      `INSERT INTO transactions 
      (user_id, game_id, game_name, amount, price, user_game_id, payment_method, status, invoice_number) 
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
      [userId, gameId, gameName, amount, price, userGameId, paymentMethod, invoiceNumber]
    );

    res.status(201).json({
      success: true,
      message: 'Transaksi berhasil dibuat!',
      data: {
        transactionId: result.insertId,
        invoiceNumber,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat membuat transaksi.'
    });
  }
});

// Get Transaction Detail
router.get('/:transactionId', authMiddleware, async (req, res) => {
  try {
    const { transactionId } = req.params;
    const userId = req.user.id;

    const [transactions] = await db.query(
      'SELECT * FROM transactions WHERE id = ? AND user_id = ?',
      [transactionId, userId]
    );

    if (transactions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Transaksi tidak ditemukan!'
      });
    }

    res.json({
      success: true,
      data: transactions[0]
    });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data transaksi.'
    });
  }
});

// Update Transaction Status (untuk simulasi payment)
router.put('/:transactionId/status', authMiddleware, async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { status } = req.body;
    const userId = req.user.id;

    // Validasi status
    const validStatuses = ['pending', 'processing', 'completed', 'failed', 'refunded'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status tidak valid!'
      });
    }

    // Cek apakah transaksi milik user ini
    const [transactions] = await db.query(
      'SELECT * FROM transactions WHERE id = ? AND user_id = ?',
      [transactionId, userId]
    );

    if (transactions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Transaksi tidak ditemukan!'
      });
    }

    // Update status
    const completedAt = status === 'completed' ? new Date() : null;
    await db.query(
      'UPDATE transactions SET status = ?, completed_at = ? WHERE id = ?',
      [status, completedAt, transactionId]
    );

    // Jika completed, update sold count di game
    if (status === 'completed') {
      await db.query(
        'UPDATE games SET sold = sold + 1 WHERE id = ?',
        [transactions[0].game_id]
      );
    }

    res.json({
      success: true,
      message: 'Status transaksi berhasil diupdate!',
      data: {
        status,
        completedAt
      }
    });
  } catch (error) {
    console.error('Update transaction status error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat update status transaksi.'
    });
  }
});

// Check if user can review (sudah checkout dan belum review)
router.get('/:transactionId/can-review', authMiddleware, async (req, res) => {
  try {
    const { transactionId } = req.params;
    const userId = req.user.id;

    // Cek transaksi
    const [transactions] = await db.query(
      'SELECT * FROM transactions WHERE id = ? AND user_id = ? AND status = "completed"',
      [transactionId, userId]
    );

    if (transactions.length === 0) {
      return res.json({
        success: true,
        canReview: false,
        reason: 'Transaksi belum selesai atau tidak ditemukan'
      });
    }

    // Cek apakah sudah review
    const [reviews] = await db.query(
      'SELECT * FROM reviews WHERE transaction_id = ? AND user_id = ?',
      [transactionId, userId]
    );

    if (reviews.length > 0) {
      return res.json({
        success: true,
        canReview: false,
        reason: 'Anda sudah memberikan review untuk transaksi ini'
      });
    }

    res.json({
      success: true,
      canReview: true,
      transaction: transactions[0]
    });
  } catch (error) {
    console.error('Check can review error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan.'
    });
  }
});

export default router;
