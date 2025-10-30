// small utility functions
export function generateId(collection = '') {
  // deterministic-ish id using timestamp and random suffix
  return `${collection}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)} `;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
