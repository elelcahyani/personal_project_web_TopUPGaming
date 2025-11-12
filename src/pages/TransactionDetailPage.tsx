import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, XCircle, Download, MessageCircle } from 'lucide-react';
import { transactionAPI } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ReviewModal } from '../components/ReviewModal';
import { generateInvoicePDF } from '../utils/invoiceGenerator';
import toast from 'react-hot-toast';

export const TransactionDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [transaction, setTransaction] = useState<any>(null);
  const [canReview, setCanReview] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    loadTransaction();
    checkCanReview();
  }, [id]);

  const loadTransaction = async () => {
    try {
      const response = await transactionAPI.getDetail(parseInt(id || '0'));
      setTransaction(response.data.data);
    } catch (error) {
      toast.error('Gagal memuat detail transaksi');
      navigate('/transactions');
    } finally {
      setIsLoading(false);
    }
  };

  const checkCanReview = async () => {
    try {
      const response = await transactionAPI.canReview(parseInt(id || '0'));
      setCanReview(response.data.canReview);
    } catch (error) {
      setCanReview(false);
    }
  };

  const handleDownloadInvoice = async () => {
    if (!transaction) return;
    
    setIsDownloading(true);
    try {
      // Generate PDF
      generateInvoicePDF(transaction, user || undefined);
      toast.success('Invoice berhasil didownload!');
    } catch (error) {
      console.error('Download invoice error:', error);
      toast.error('Gagal mendownload invoice');
    } finally {
      setIsDownloading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: any; label: string; icon: any }> = {
      pending: { variant: 'warning', label: 'Menunggu Pembayaran', icon: Clock },
      processing: { variant: 'info', label: 'Diproses', icon: Clock },
      completed: { variant: 'success', label: 'Selesai', icon: CheckCircle },
      failed: { variant: 'danger', label: 'Gagal', icon: XCircle },
      refunded: { variant: 'secondary', label: 'Dikembalikan', icon: XCircle },
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center">
        <Icon className="h-4 w-4 mr-1" />
        {config.label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Memuat transaksi...</p>
        </div>
      </div>
    );
  }

  if (!transaction) return null;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/transactions')}
            className="flex items-center text-neutral-600 hover:text-primary-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali ke Riwayat Transaksi
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Status Card */}
        <div className="bg-white rounded-lg p-6 border border-neutral-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-primary-900 mb-2">
                Detail Transaksi
              </h1>
              <p className="text-neutral-600">
                Invoice: {transaction.invoice_number}
              </p>
            </div>
            {getStatusBadge(transaction.status)}
          </div>

          {transaction.status === 'completed' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">Transaksi Berhasil!</p>
                <p className="text-sm text-green-700">
                  Item telah dikirim ke akun game Anda
                </p>
              </div>
            </div>
          )}

          {transaction.status === 'pending' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
              <Clock className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
              <div>
                <p className="font-semibold text-yellow-900">Menunggu Pembayaran</p>
                <p className="text-sm text-yellow-700">
                  Silakan selesaikan pembayaran Anda
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Transaction Details */}
        <div className="bg-white rounded-lg p-6 border border-neutral-200 mb-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">
            Informasi Pembelian
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-neutral-600">Game:</span>
              <span className="font-medium">{transaction.game_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Item:</span>
              <span className="font-medium">{transaction.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">User ID:</span>
              <span className="font-medium">{transaction.user_game_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Metode Pembayaran:</span>
              <span className="font-medium">{transaction.payment_method}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Tanggal:</span>
              <span className="font-medium">
                {new Date(transaction.created_at).toLocaleString('id-ID')}
              </span>
            </div>
            <div className="border-t border-neutral-200 pt-3 mt-3">
              <div className="flex justify-between">
                <span className="font-semibold text-lg">Total Pembayaran:</span>
                <span className="font-bold text-secondary-500 text-xl">
                  Rp {transaction.price.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            leftIcon={<Download className="h-5 w-5" />}
            onClick={handleDownloadInvoice}
            isLoading={isDownloading}
          >
            Download Invoice
          </Button>

          {canReview && (
            <Button
              leftIcon={<MessageCircle className="h-5 w-5" />}
              onClick={() => setShowReviewModal(true)}
            >
              Beri Review
            </Button>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <ReviewModal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          gameId={transaction.game_id}
          gameName={transaction.game_name}
          transactionId={transaction.id}
          onSuccess={() => {
            setShowReviewModal(false);
            setCanReview(false);
            toast.success('Review berhasil ditambahkan!');
          }}
        />
      )}
    </div>
  );
};
