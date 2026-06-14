// js/booking-form.js

// Google Sheets via sheet.best – replace with your actual endpoint
const SHEETBEST_API_URL = 'https://sheet.best/api/sheets/YOUR_SHEET_ID';

function generateTicketId() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function sendToGoogleSheet(bookingData) {
  try {
    const response = await fetch(SHEETBEST_API_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    console.log('Data added to sheet');
  } catch (error) {
    console.error('Error sending to sheet:', error);
    // Still proceed – we don't block user, but log error
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();

  const form = document.getElementById('repair-booking');
  const ticket = generateTicketId();

  const bookingData = {
    ticket: ticket,
    customer_name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    device: form.device.value,
    problem: form.problem.value,
    estimated_cost: form.cost.value || '',
    preferred_date: form['pref-date'].value,
    preferred_time: form['pref-time'].value,
    status: 'Pending',
    lastUpdated: new Date().toISOString().split('T')[0]
  };

  // Send to Google Sheet
  sendToGoogleSheet(bookingData);

  // Redirect to thank you page
  window.location.href = `thank-you.html?ticket=${ticket}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('repair-booking');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }
});