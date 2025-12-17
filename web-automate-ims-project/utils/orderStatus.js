const PRIORITY_DEFAULT_DO = {
  Received: 1,
  'SN Validated': 2,
  'On delivery': 3,
  'Conditional Validated': 4,
};
const PRIORITY_DEFAULT_PREPARATION = {
  'SN Validated': 1,
  'Condition Validated': 2,
};

function pickKey(text, priorityMap = PRIORITY_DEFAULT) {
  if (typeof text !== 'string') return null;
  const normalized = text.trim().replace(/\s+/g, ' '); // rapikan spasi
  return Object.keys(priorityMap).find((key) =>
    normalized.toLowerCase().includes(key.toLowerCase())
  );
}

function assertStatusOrder(rawStatuses, priorityMap = PRIORITY_DEFAULT) {
  if (!Array.isArray(rawStatuses) || rawStatuses.length === 0) {
    throw new Error('Tidak ada DO Status yang ditemukan');
  }

  const ranks = rawStatuses.map((status, idx) => {
    const key = pickKey(status, priorityMap);
    if (!key) {
      throw new Error(`Status tak dikenali di baris ${idx + 1}: "${status}"`);
    }
    return priorityMap[key];
  });

  for (let i = 1; i < ranks.length; i++) {
    if (ranks[i] < ranks[i - 1]) {
      throw new Error(
        `Urutan DO Status tidak valid di baris ${i + 1}: "${rawStatuses[i - 1]}" -> "${
          rawStatuses[i]
        }"`
      );
    }
  }
}

module.exports = {
  PRIORITY_DEFAULT_DO,
  assertStatusOrder,
  PRIORITY_DEFAULT_PREPARATION,
};
