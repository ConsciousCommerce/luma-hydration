import QRCode from 'qrcode'
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const QR_URL = 'https://lumahydration.com.au/pages/qr'
const OUTPUT_DIR = join(process.cwd(), 'public', 'qr')

async function generateQR() {
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true })
  }

  const svgString = await QRCode.toString(QR_URL, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 4,
    width: 1024,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  })
  writeFileSync(join(OUTPUT_DIR, 'luma-can-qr-pages-qr.svg'), svgString)
  console.log('Generated: public/qr/luma-can-qr-pages-qr.svg')

  const pngBuffer = await QRCode.toBuffer(QR_URL, {
    type: 'png',
    errorCorrectionLevel: 'H',
    margin: 4,
    width: 1024,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  })
  writeFileSync(join(OUTPUT_DIR, 'luma-can-qr-pages-qr.png'), pngBuffer)
  console.log('Generated: public/qr/luma-can-qr-pages-qr.png')

  console.log(`\nQR code points to: ${QR_URL}`)
  console.log('Error correction: H (high - 30% recovery)')
  console.log('Resolution: 1024x1024px')
  console.log('Quiet zone: 4 modules')
}

generateQR().catch(console.error)
