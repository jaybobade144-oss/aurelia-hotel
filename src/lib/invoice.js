import { formatCurrency, formatDate } from "@/lib/utils";

/**
 * Generates a unique invoice number format: INV-2026-89412
 */
export function generateInvoiceNumber(bookingNumber) {
  const cleanNum = bookingNumber
    ? bookingNumber.replace(/[^0-9]/g, "").slice(-4)
    : Math.floor(1000 + Math.random() * 9000).toString();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `INV-2026-${cleanNum}${randomSuffix}`;
}

/**
 * Opens a clean, styled HTML printable invoice document for native PDF saving/printing
 */
export function downloadInvoicePDF(booking, settings = {}) {
  if (!booking) return;

  const hotelName = settings.hotelName || "Lumina Grand Hotel";
  const address = settings.address || "1 Harbor View Drive, San Francisco, CA 94111";
  const phone = settings.phone || "+1 (800) 555-0199";
  const email = settings.email || "billing@luminagrand.com";
  const taxRate = settings.taxRate || 12;

  const invoiceNumber = booking.invoiceNumber || generateInvoiceNumber(booking.bookingNumber);
  const totalAmount = booking.totalAmount || 0;
  const subtotal = totalAmount / (1 + taxRate / 100);
  const taxAmount = totalAmount - subtotal;
  const paymentStatus = (booking.paymentStatus || "paid").toUpperCase();

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to download the invoice PDF.");
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Invoice ${invoiceNumber} - ${hotelName}</title>
      <style>
        @page { size: A4; margin: 20mm; }
        body {
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          color: #1e293b;
          margin: 0;
          padding: 30px;
          background: #fff;
        }
        .invoice-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .hotel-title {
          font-size: 26px;
          font-weight: 800;
          color: #6d28d9;
          margin: 0 0 4px 0;
          letter-spacing: -0.5px;
        }
        .hotel-meta {
          font-size: 12px;
          color: #64748b;
          line-height: 1.5;
        }
        .invoice-title-block {
          text-align: right;
        }
        .invoice-label {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: 1px;
        }
        .invoice-number {
          font-family: monospace;
          font-size: 14px;
          font-weight: 700;
          color: #6d28d9;
          margin-top: 4px;
        }
        .status-badge {
          display: inline-block;
          margin-top: 8px;
          padding: 4px 12px;
          font-size: 11px;
          font-weight: 800;
          border-radius: 20px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          background-color: #dcfce7;
          color: #15803d;
          border: 1px solid #bbf7d0;
        }
        .details-grid {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          font-size: 13px;
        }
        .details-box {
          width: 48%;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
        }
        .box-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #64748b;
          margin-bottom: 8px;
        }
        .item-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
          font-size: 13px;
        }
        .item-table th {
          background: #0f172a;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 12px 16px;
          text-align: left;
        }
        .item-table td {
          padding: 14px 16px;
          border-bottom: 1px solid #e2e8f0;
        }
        .summary-block {
          width: 280px;
          margin-left: auto;
          font-size: 13px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          color: #475569;
        }
        .summary-total {
          display: flex;
          justify-content: space-between;
          font-size: 16px;
          font-weight: 800;
          color: #0f172a;
          border-top: 2px solid #0f172a;
          padding-top: 10px;
          margin-top: 6px;
        }
        .footer-note {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
          text-align: center;
          font-size: 12px;
          color: #94a3b8;
        }
      </style>
    </head>
    <body>
      <div className="invoice-header">
        <div>
          <h1 className="hotel-title">${hotelName}</h1>
          <div className="hotel-meta">
            ${address}<br>
            Phone: ${phone} | Email: ${email}
          </div>
        </div>
        <div className="invoice-title-block">
          <h2 className="invoice-label">INVOICE</h2>
          <div className="invoice-number">${invoiceNumber}</div>
          <div className="status-badge">${paymentStatus}</div>
        </div>
      </div>

      <div className="details-grid">
        <div className="details-box">
          <div className="box-title">Billed To</div>
          <strong>${booking.guestName || "Guest User"}</strong><br>
          ${booking.guestEmail || "guest@example.com"}<br>
          Booking Ref: ${booking.bookingNumber}
        </div>
        <div className="details-box">
          <div className="box-title">Stay Information</div>
          <strong>Suite ${booking.roomNumber} (${booking.roomType})</strong><br>
          Check-In: ${formatDate(booking.checkIn)}<br>
          Check-Out: ${formatDate(booking.checkOut)} (${booking.nights} nights)
        </div>
      </div>

      <table className="item-table">
        <thead>
          <tr>
            <th>Description</th>
            <th>Nights</th>
            <th>Rate / Night</th>
            <th style="text-align: right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>${booking.roomType} Suite (Room #${booking.roomNumber})</strong><br>
              <span style="font-size: 11px; color: #64748b;">${booking.adults || 2} Guests · Luxury Accommodation</span>
            </td>
            <td>${booking.nights}</td>
            <td>${formatCurrency(totalAmount / (booking.nights || 1))}</td>
            <td style="text-align: right; font-weight: 600;">${formatCurrency(totalAmount)}</td>
          </tr>
        </tbody>
      </table>

      <div className="summary-block">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${formatCurrency(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Tax & Service (${taxRate}%)</span>
          <span>${formatCurrency(taxAmount)}</span>
        </div>
        <div className="summary-total">
          <span>Total Paid</span>
          <span style="color: #6d28d9;">${formatCurrency(totalAmount)}</span>
        </div>
      </div>

      <div className="footer-note">
        Thank you for staying at ${hotelName}. We look forward to welcoming you back!
      </div>

      <script>
        window.onload = function() {
          window.print();
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
