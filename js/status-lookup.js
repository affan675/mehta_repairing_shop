// js/status-lookup.js

const SHEETBEST_API_URL = 'https://sheet.best/api/sheets/YOUR_SHEET_ID'; // same as booking

async function fetchStatus(ticketId) {
  try {
    const response = await fetch(SHEETBEST_API_URL);
    if (!response.ok) throw new Error('Failed to fetch sheet data');
    const data = await response.json(); // array of objects
    const entry = data.find(row => row.ticket === ticketId);
    return entry;
  } catch (error) {
    console.error('Error fetching status:', error);
    return null;
  }
}

function displayStatus(entry) {
  const resultDiv = document.getElementById('status-result');
  if (!entry) {
    resultDiv.innerHTML = '<p style="color:red;">❌ Invalid ticket ID. Please check and try again.</p>';
    return;
  }
  resultDiv.innerHTML = `
    <p><strong>Ticket ID:</strong> ${entry.ticket}</p>
    <p><strong>Status:</strong> <span style="color:${entry.status === 'Completed' ? 'green' : 'orange'}">${entry.status}</span></p>
    <p><strong>Last Updated:</strong> ${entry.lastUpdated}</p>
    <p><strong>Device:</strong> ${entry.device} - ${entry.problem}</p>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const checkBtn = document.getElementById('check-btn');
  const input = document.getElementById('ticket-input');

  if (checkBtn && input) {
    checkBtn.addEventListener('click', async () => {
      const ticketId = input.value.trim();
      if (!/^\d{6}$/.test(ticketId)) {
        document.getElementById('status-result').innerHTML = '<p style="color:red;">Please enter a valid 6‑digit numeric ID.</p>';
        return;
      }
      const entry = await fetchStatus(ticketId);
      displayStatus(entry);
    });
  }
});