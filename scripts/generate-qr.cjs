const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

function buildQr(text) {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const data = qr.modules.data;
  const cmds = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[y * size + x]) {
        cmds.push(`M${x},${y}h1v1h-1z`);
      }
    }
  }
  return { size, path: cmds.join('') };
}

const portfolio = buildQr('https://harshmayekar.vercel.app/');
const connect = buildQr('https://www.linkedin.com/in/harsh-mayekar/');

const out = [
  '// Auto-generated real scannable QR matrices (zero runtime dependency)',
  `export const QR_PORTFOLIO = ${JSON.stringify(portfolio, null, 2)}`,
  '',
  `export const QR_CONNECT = ${JSON.stringify(connect, null, 2)}`,
  '',
].join('\n');

const target = path.join(__dirname, '..', 'src', 'data', 'qrCode.js');
fs.writeFileSync(target, out);
console.log('Generated', target, { portfolioSize: portfolio.size, connectSize: connect.size });
