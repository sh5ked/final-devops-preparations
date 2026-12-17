// The frontend only talks to /api/*. nginx forwards those calls to the backend,
// so this file does not need to know where the backend runs.
const API = '/api';

const statusEl = document.getElementById('status');
const errorEl = document.getElementById('error');
const listEl = document.getElementById('list');
const form = document.getElementById('form');
const nameInput = document.getElementById('name');

async function checkHealth() {
  try {
    const res = await fetch(`${API}/health`);
    const body = await res.json();
    statusEl.textContent = res.ok ? 'השרת מחובר למסד הנתונים' : `בעיה בשרת: ${body.db}`;
  } catch {
    statusEl.textContent = 'אין תקשורת עם השרת';
  }
}

async function loadItems() {
  errorEl.textContent = '';
  try {
    const res = await fetch(`${API}/items`);
    if (!res.ok) throw new Error();
    const items = await res.json();
    listEl.replaceChildren(
      ...items.map((item) => {
        const li = document.createElement('li');
        li.textContent = item.name; // textContent, never innerHTML: prevents XSS
        return li;
      })
    );
  } catch {
    errorEl.textContent = 'טעינת הפריטים נכשלה';
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorEl.textContent = '';
  try {
    const res = await fetch(`${API}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: nameInput.value }),
    });
    if (!res.ok) throw new Error();
    nameInput.value = '';
    await loadItems();
  } catch {
    errorEl.textContent = 'הוספת הפריט נכשלה';
  }
});

checkHealth();
loadItems();
