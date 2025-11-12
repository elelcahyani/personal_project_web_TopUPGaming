import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface Transaction {
  id: number;
  invoice_number: string;
  game_name: string;
  amount: string;
  price: number;
  user_game_id: string;
  payment_method: string;
  status: string;
  created_at: string;
  completed_at?: string;
}

interface UserData {
  username: string;
  email: string;
  full_name?: string;
  phone?: string;
}

export const generateInvoicePDF = (transaction: Transaction, userData?: UserData) => {
  const doc = new jsPDF();
  
  // Colors
  const primaryColor = [13, 27, 62]; // primary-900
  const secondaryColor = [234, 179, 8]; // secondary-500
  const grayColor = [115, 115, 115];
  
  // Header - Company Info
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('TopUpGaming', 20, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Marketplace Gaming Terpercaya', 20, 28);
  doc.text('www.topupgaming.com | support@topupgaming.com', 20, 34);
  
  // Invoice Title
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 150, 20);
  
  // Invoice Number & Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`No: ${transaction.invoice_number}`, 150, 28);
  doc.text(`Tanggal: ${new Date(transaction.created_at).toLocaleDateString('id-ID')}`, 150, 34);
  
  // Status Badge
  let statusText = '';
  let statusColor: number[] = [0, 0, 0];
  
  switch (transaction.status) {
    case 'completed':
      statusText = 'LUNAS';
      statusColor = [34, 197, 94]; // green
      break;
    case 'pending':
      statusText = 'PENDING';
      statusColor = [234, 179, 8]; // yellow
      break;
    case 'failed':
      statusText = 'GAGAL';
      statusColor = [239, 68, 68]; // red
      break;
    default:
      statusText = transaction.status.toUpperCase();
      statusColor = grayColor;
  }
  
  doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.roundedRect(148, 38, 42, 8, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(statusText, 169, 43, { align: 'center' });
  
  // Customer Info
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Informasi Pelanggan', 20, 55);
  
  doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  let yPos = 63;
  if (userData?.full_name) {
    doc.text(`Nama: ${userData.full_name}`, 20, yPos);
    yPos += 6;
  }
  if (userData?.username) {
    doc.text(`Username: ${userData.username}`, 20, yPos);
    yPos += 6;
  }
  if (userData?.email) {
    doc.text(`Email: ${userData.email}`, 20, yPos);
    yPos += 6;
  }
  if (userData?.phone) {
    doc.text(`Telepon: ${userData.phone}`, 20, yPos);
    yPos += 6;
  }
  
  // Transaction Details Table
  const tableStartY = yPos + 10;
  
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Detail Transaksi', 20, tableStartY);
  
  // @ts-ignore
  doc.autoTable({
    startY: tableStartY + 5,
    head: [['Deskripsi', 'Detail']],
    body: [
      ['Game', transaction.game_name],
      ['Item/Nominal', transaction.amount],
      ['User ID Game', transaction.user_game_id],
      ['Metode Pembayaran', transaction.payment_method],
      ['Status', statusText],
      ['Tanggal Pembelian', new Date(transaction.created_at).toLocaleString('id-ID')],
      ...(transaction.completed_at ? [['Tanggal Selesai', new Date(transaction.completed_at).toLocaleString('id-ID')]] : []),
    ],
    theme: 'striped',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 10,
    },
    bodyStyles: {
      fontSize: 9,
      textColor: [60, 60, 60],
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251],
    },
    columnStyles: {
      0: { cellWidth: 60, fontStyle: 'bold' },
      1: { cellWidth: 120 },
    },
  });
  
  // @ts-ignore
  const finalY = doc.lastAutoTable.finalY + 10;
  
  // Total Amount Box
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(20, finalY, 170, 25, 2, 2, 'F');
  
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.roundedRect(20, finalY, 170, 25, 2, 2, 'S');
  
  doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('TOTAL PEMBAYARAN', 25, finalY + 10);
  
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(`Rp ${transaction.price.toLocaleString('id-ID')}`, 185, finalY + 15, { align: 'right' });
  
  // Footer Notes
  const footerY = finalY + 35;
  
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Catatan:', 20, footerY);
  
  doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('• Item akan dikirim otomatis ke akun game Anda dalam 1-5 menit', 20, footerY + 6);
  doc.text('• Pastikan User ID yang Anda masukkan sudah benar', 20, footerY + 12);
  doc.text('• Simpan invoice ini sebagai bukti transaksi', 20, footerY + 18);
  doc.text('• Hubungi customer service jika ada kendala', 20, footerY + 24);
  
  // Footer Line
  const pageHeight = doc.internal.pageSize.height;
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(20, pageHeight - 25, 190, pageHeight - 25);
  
  // Footer Text
  doc.setTextColor(grayColor[0], grayColor[1], grayColor[2]);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('TopUpGaming - Marketplace Gaming Terpercaya', 105, pageHeight - 18, { align: 'center' });
  doc.text('Terima kasih atas kepercayaan Anda!', 105, pageHeight - 13, { align: 'center' });
  doc.text(`Dicetak pada: ${new Date().toLocaleString('id-ID')}`, 105, pageHeight - 8, { align: 'center' });
  
  // Save PDF
  const fileName = `Invoice_${transaction.invoice_number}.pdf`;
  doc.save(fileName);
};
