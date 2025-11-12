import express from 'express';
import db from '../config/database.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Get Reviews untuk Game tertentu
router.get('/game/:gameId', async (req, res) => {
  try {
    const { gameId } = req.params;
    const { limit = 10, offset = 0 } = req.query;

    const [reviews] = await db.query(`
      SELECT 
        r.id,
        r.rating,
        r.comment,
        r.helpful_count,
        r.created_at,
        u.username,
        u.avatar,
        g.name as game_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      JOIN games g ON r.game_id = g.id
      WHERE r.game_id = ?
      ORDER BY r.created_at DESC
      LIMIT ? OFFSET ?
    `, [gameId, parseInt(limit), parseInt(offset)]);

    // Get total reviews dan average rating
    const [stats] = await db.query(`
      SELECT 
        COUNT(*) as total_reviews,
        AVG(rating) as average_rating
      FROM reviews
      WHERE game_id = ?
    `, [gameId]);

    res.json({
      success: true,
      data: {
        reviews,
        stats: {
          totalReviews: stats[0].total_reviews,
          averageRating: parseFloat(stats[0].average_rating || 0).toFixed(1)
        }
      }
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil review.'
    });
  }
});

// Create Review (hanya bisa setelah checkout)
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { gameId, transactionId, rating, comment } = req.body;
    const userId = req.user.id;

    // Validasi input
    if (!gameId || !transactionId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Semua field wajib diisi!'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating harus antara 1-5!'
      });
    }

    // Cek apakah transaksi ada dan sudah completed
    const [transactions] = await db.query(
      'SELECT * FROM transactions WHERE id = ? AND user_id = ? AND status = "completed"',
      [transactionId, userId]
    );

    if (transactions.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Anda hanya bisa memberikan review setelah transaksi selesai!'
      });
    }

    // Cek apakah sudah pernah review transaksi ini
    const [existingReviews] = await db.query(
      'SELECT * FROM reviews WHERE user_id = ? AND transaction_id = ?',
      [userId, transactionId]
    );

    if (existingReviews.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Anda sudah memberikan review untuk transaksi ini!'
      });
    }

    // Insert review
    const [result] = await db.query(
      'INSERT INTO reviews (user_id, game_id, transaction_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
      [userId, gameId, transactionId, rating, comment]
    );

    // Update game rating
    await updateGameRating(gameId);

    res.status(201).json({
      success: true,
      message: 'Review berhasil ditambahkan!',
      data: {
        id: result.insertId,
        rating,
        comment
      }
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menambahkan review.'
    });
  }
});

// Update Review
router.put('/:reviewId', authMiddleware, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    // Cek apakah review milik user ini
    const [reviews] = await db.query(
      'SELECT * FROM reviews WHERE id = ? AND user_id = ?',
      [reviewId, userId]
    );

    if (reviews.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Review tidak ditemukan atau bukan milik Anda!'
      });
    }

    // Update review
    await db.query(
      'UPDATE reviews SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [rating, comment, reviewId]
    );

    // Update game rating
    await updateGameRating(reviews[0].game_id);

    res.json({
      success: true,
      message: 'Review berhasil diupdate!'
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat update review.'
    });
  }
});

// Delete Review
router.delete('/:reviewId', authMiddleware, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;

    // Cek apakah review milik user ini
    const [reviews] = await db.query(
      'SELECT * FROM reviews WHERE id = ? AND user_id = ?',
      [reviewId, userId]
    );

    if (reviews.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Review tidak ditemukan atau bukan milik Anda!'
      });
    }

    const gameId = reviews[0].game_id;

    // Delete review
    await db.query('DELETE FROM reviews WHERE id = ?', [reviewId]);

    // Update game rating
    await updateGameRating(gameId);

    res.json({
      success: true,
      message: 'Review berhasil dihapus!'
    });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menghapus review.'
    });
  }
});

// Mark Review as Helpful
router.post('/:reviewId/helpful', authMiddleware, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.id;

    // Cek apakah sudah pernah mark helpful
    const [existing] = await db.query(
      'SELECT * FROM review_helpful WHERE review_id = ? AND user_id = ?',
      [reviewId, userId]
    );

    if (existing.length > 0) {
      // Unmark helpful
      await db.query(
        'DELETE FROM review_helpful WHERE review_id = ? AND user_id = ?',
        [reviewId, userId]
      );

      await db.query(
        'UPDATE reviews SET helpful_count = helpful_count - 1 WHERE id = ?',
        [reviewId]
      );

      return res.json({
        success: true,
        message: 'Helpful unmarked!',
        action: 'unmarked'
      });
    } else {
      // Mark helpful
      await db.query(
        'INSERT INTO review_helpful (review_id, user_id) VALUES (?, ?)',
        [reviewId, userId]
      );

      await db.query(
        'UPDATE reviews SET helpful_count = helpful_count + 1 WHERE id = ?',
        [reviewId]
      );

      return res.json({
        success: true,
        message: 'Review ditandai membantu!',
        action: 'marked'
      });
    }
  } catch (error) {
    console.error('Mark helpful error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan.'
    });
  }
});

// Helper function untuk update game rating
async function updateGameRating(gameId) {
  const [result] = await db.query(
    'SELECT AVG(rating) as avg_rating FROM reviews WHERE game_id = ?',
    [gameId]
  );

  const avgRating = result[0].avg_rating || 0;

  await db.query(
    'UPDATE games SET rating = ? WHERE id = ?',
    [parseFloat(avgRating).toFixed(1), gameId]
  );
}

export default router;
