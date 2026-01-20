import jsPDF from "jspdf";

export function generateInvoice(data) {
  const doc = new jsPDF();

  // ===== HEADER =====
  doc.setFontSize(18);
  doc.text("INDIA-360 TRAVEL", 20, 20);

  doc.setFontSize(11);
  doc.text("Booking Invoice", 20, 28);

  doc.line(20, 32, 190, 32);

  // ===== BOOKING INFO =====
  doc.setFontSize(12);
  doc.text(`Destination: ${data.destination}`, 20, 45);
  doc.text(`Check-in: ${data.checkIn}`, 20, 55);
  doc.text(`Check-out: ${data.checkOut}`, 20, 65);
  doc.text(`Duration: ${data.days} days`, 20, 75);
  doc.text(
    `Guests: ${data.adults} Adults, ${data.kids} Kids`,
    20,
    85
  );

  doc.line(20, 95, 190, 95);

  // ===== PAYMENT =====
  doc.setFontSize(14);
  doc.text(`Total Paid: ₹${data.totalPrice}`, 20, 110);

  doc.setFontSize(10);
  doc.text("Payment Status: SUCCESS", 20, 120);

  // ===== FOOTER =====
  doc.setFontSize(10);
  doc.text(
    "Thank you for booking with INDIA-360.",
    20,
    140
  );
  doc.text(
    "For support: support@india360.com",
    20,
    148
  );

  doc.save("India-360-Invoice.pdf");
}
