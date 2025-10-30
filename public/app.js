/* global document */
// Simple UI logic for fetching API endpoints
const $ = (s) => document.querySelector(s);

function renderJson(obj) {
  $('#main').innerHTML = `<pre>${JSON.stringify(obj, null, 2)}</pre>`;
}

async function loadCharacters() {
  const res = await fetch('/characters');
  const data = await res.json();
  renderJson(data);
}

async function loadMissions() {
  const res = await fetch('/missions');
  const data = await res.json();
  renderJson(data);
}

async function loadStreets() {
  const res = await fetch('/streets');
  const data = await res.json();
  renderJson(data);
}

async function demoTravel() {
  // For demo: travel first character to 'Tijuana' if exists
  const charsRes = await fetch('/characters');
  const chars = await charsRes.json();
  const first = chars[0];
  if (!first) return renderJson({ error: 'No character to travel' });

  const res = await fetch('/travel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ toCity: 'Tijuana', characterId: first.id })
  });
  const data = await res.json();
  renderJson(data);
}

$('#btnChars').addEventListener('click', loadCharacters);
$('#btnMissions').addEventListener('click', loadMissions);
$('#btnStreets').addEventListener('click', loadStreets);
$('#btnTravel').addEventListener('click', demoTravel);
