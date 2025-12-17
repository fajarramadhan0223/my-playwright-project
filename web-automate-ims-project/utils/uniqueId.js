/**
 * Generate kontrak ID dengan format: nama-ddMMyyyy-random
 * @returns {string} - contoh "nama-03102025-4821"
 
 */
function generateId(name = 'kontrak') {
  const length = 4;
  const today = new Date();

  // Format tanggal ke ddMMyyyy
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0'); // bulan dimulai dari 0
  const yyyy = today.getFullYear();
  const formattedDate = `${dd}${mm}${yyyy}`;

  // Generate random number dengan panjang tertentu
  const max = Math.pow(10, length);
  const min = Math.pow(10, length - 1);
  const randomNumb = Math.floor(Math.random() * (max - min)) + min;

  return `${name}-${formattedDate}-${randomNumb}`;
}

// console.log(generateId('PO')); // kontrak-03102025-4821
// // console.log(generateId(6)); // kontrak-03102025-492817

module.exports = { generateId };
