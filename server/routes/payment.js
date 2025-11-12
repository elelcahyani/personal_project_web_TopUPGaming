import express from 'express';
import db from '../config/database.js';
import { snap, coreApi } from '../config/midtrans.js';
import authMiddleware from '../middleware/auth.js';
import crypto from 'crypto';

const router = express.Router();

// Create Payment Token (Midtrans Snap)
router.post('/create-token', authMiddleware, async (req, res) => {
  try {
    const { transactionId } = req.body;
    const userId = req.user.id;

    // Get transaction detail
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

    const transaction = transactions[0];

    // Get user detail
    const [users] = await db.query(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );

    const user = users[0];

    // Prepare Midtrans parameter
    const parameter = {
      transaction_details: {
        order_id: transaction.invoice_number,
        gross_amount: transaction.price,
      },
      customer_details: {
        first_name: user.full_name || user.username,
        email: user.email,
        phone: user.phone || '08123456789',
      },
      item_details: [
        {
          id: transaction.game_id,
          price: transaction.price,
          quantity: 1,
          name: `${transaction.game_name} - ${transaction.amount}`,
        },
      ],
      callbacks: {
        finish: `${process.env.FRONTEND_URL}/transaction/${transactionId}`,
      },
    };

    // Create transaction token
    const snapTransaction = await snap.createTransaction(parameter);

    // Update transaction dengan snap token
    await db.query(
      'UPDATE transactions SET snap_token = ?, snap_redirect_url = ? WHERE id = ?',
      [snapTransaction.token, snapTransaction.redirect_url, transactionId]
    );

    res.json({
      success: true,
      data: {
        token: snapTransaction.token,
        redirectUrl: snapTransaction.redirect_url,
      },
    });
  } catch (error) {
    console.error('Create payment token error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal membuat token pembayaran.',
      error: error.message,
    });
  }
});

// Midtrans Notification Handler (Webhook)
router.post('/notification', async (req, res) => {
  try {
    const notification = req.body;

    // Verify signature
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const orderId = notification.order_id;
    const statusCode = notification.status_code;
    const grossAmount = notification.gross_amount;
    const signatureKey = notification.signature_key;

    const hash = crypto
      .createHash('sha512')
      .update(`${orderId}${statusCode}${grossAmount}${serverKey}`)
      .digest('hex');

    if (hash !== signatureKey) {
      return res.status(401).json({
        success: false,
        message: 'Invalid signature',
      });
    }

    // Get transaction status from Midtrans
    const statusResponse = await coreApi.transaction.status(orderId);
    
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;

    // Get transaction from database
    const [transactions] = await db.query(
      'SELECT * FROM transactions WHERE invoice_number = ?',
      [orderId]
    );

    if (transactions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    const transaction = transactions[0];
    let newStatus = transaction.status;

    // Update status based on Midtrans response
    if (transactionStatus === 'capture') {
      if (fraudStatus === 'accept') {
        newStatus = 'completed';
      }
    } else if (transactionStatus === 'settlement') {
      newStatus = 'completed';
    } else if (transactionStatus === 'pending') {
      newStatus = 'pending';
    } else if (
      transactionStatus === 'deny' ||
      transactionStatus === 'expire' ||
      transactionStatus === 'cancel'
    ) {
      newStatus = 'failed';
    }

    // Update transaction status
    const completedAt = newStatus === 'completed' ? new Date() : null;
    await db.query(
      'UPDATE transactions SET status = ?, completed_at = ?, payment_status = ? WHERE id = ?',
      [newStatus, completedAt, transactionStatus, transaction.id]
    );

    // If completed, update sold count
    if (newStatus === 'completed' && transaction.status !== 'completed') {
      await db.query(
        'UPDATE games SET sold = sold + 1 WHERE id = ?',
        [transaction.game_id]
      );
    }

    res.json({
      success: true,
      message: 'Notification processed',
    });
  } catch (error) {
    console.error('Payment notification error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing notification',
      error: error.message,
    });
  }
});

// Check Payment Status
router.get('/status/:orderId', authMiddleware, async (req, res) => {
  try {
    const { orderId } = req.params;

    // Get status from Midtrans
    const statusResponse = await coreApi.transaction.status(orderId);

    res.json({
      success: true,
      data: statusResponse,
    });
  } catch (error) {
    console.error('Check payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal mengecek status pembayaran.',
      error: error.message,
    });
  }
});

export default router;
