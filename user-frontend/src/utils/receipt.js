const RECEIPT_KEY = 'user_frontend_last_receipt'

function escapePdfText(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function asMoney(value) {
  return `Rs ${Number(value).toFixed(2)}`
}

function buildReceiptPdf(receipt) {
  const rows = [
    ['Receipt ID', receipt.receiptId],
    ['Receipt Date', new Date(receipt.createdAt).toLocaleString()],
    ['Plan Name', receipt.planName],
    ['Payment Mode', receipt.paymentMode],
    ['Transaction ID', receipt.transactionId],
    ['Duration', `${receipt.pricing.months} months`],
    ['Base Monthly Price', `${asMoney(receipt.pricing.monthlyPrice)} / Month`],
    ['Original Price', asMoney(receipt.pricing.originalPrice)],
    [
      `Duration Discount (${receipt.pricing.discountPercent}%)`,
      `- ${asMoney(receipt.pricing.durationDiscount)}`,
    ],
    ['Discounted Price', asMoney(receipt.pricing.discountedPrice)],
    [`GST (${receipt.pricing.gstPercent}%)`, asMoney(receipt.pricing.gstAmount)],
    ['Total Payable Amount', asMoney(receipt.pricing.totalPayable)],
  ]

  const tableX = 40
  const tableTop = 725
  const tableWidth = 515
  const rowHeight = 26
  const tableHeight = rowHeight * rows.length
  const colSplitX = tableX + 250
  const tableBottom = tableTop - tableHeight

  const ops = []

  ops.push('q')
  ops.push('0.94 0.97 1 rg')
  ops.push('40 760 515 62 re f')
  ops.push('Q')

  ops.push('q')
  ops.push('0.95 0.72 0.08 rg')
  ops.push('56 773 m 72 805 l 88 773 l h f')
  ops.push('0.23 0.19 0.55 rg')
  ops.push('63 773 m 72 795 l 81 773 l h f')
  ops.push('Q')

  ops.push('BT')
  ops.push('/F2 24 Tf')
  ops.push('102 785 Td')
  ops.push('(PJSOFTTECH) Tj')
  ops.push('ET')

  ops.push('BT')
  ops.push('/F2 14 Tf')
  ops.push('450 785 Td')
  ops.push('(RECEIPT) Tj')
  ops.push('ET')

  ops.push('0.74 0.78 0.84 RG')
  ops.push('1 w')
  ops.push(`${tableX} ${tableTop} ${tableWidth} ${tableHeight} re S`)
  ops.push(`${colSplitX} ${tableTop} m ${colSplitX} ${tableBottom} l S`)

  for (let i = 1; i < rows.length; i += 1) {
    const y = tableTop - i * rowHeight
    ops.push(`${tableX} ${y} m ${tableX + tableWidth} ${y} l S`)
  }

  const totalRowY = tableBottom
  ops.push('q')
  ops.push('0.91 0.95 1 rg')
  ops.push(`${tableX} ${totalRowY} ${tableWidth} ${rowHeight} re f`)
  ops.push('Q')
  ops.push('0.74 0.78 0.84 RG')
  ops.push('1 w')
  ops.push(`${tableX} ${tableTop} ${tableWidth} ${tableHeight} re S`)
  ops.push(`${colSplitX} ${tableTop} m ${colSplitX} ${tableBottom} l S`)

  for (let i = 1; i < rows.length; i += 1) {
    const y = tableTop - i * rowHeight
    ops.push(`${tableX} ${y} m ${tableX + tableWidth} ${y} l S`)
  }

  rows.forEach((row, index) => {
    const y = tableTop - index * rowHeight - 17
    const isTotal = index === rows.length - 1

    ops.push('BT')
    ops.push(`${isTotal ? '/F2 12 Tf' : '/F1 11 Tf'}`)
    ops.push(`${tableX + 8} ${y} Td`)
    ops.push(`(${escapePdfText(row[0])}) Tj`)
    ops.push('ET')

    ops.push('BT')
    ops.push(`${isTotal ? '/F2 12 Tf' : '/F1 11 Tf'}`)
    ops.push(`${colSplitX + 8} ${y} Td`)
    ops.push(`(${escapePdfText(row[1])}) Tj`)
    ops.push('ET')
  })

  ops.push('BT')
  ops.push('/F1 10 Tf')
  ops.push('40 60 Td')
  ops.push('(Thank you for choosing PJSOFTTECH.) Tj')
  ops.push('ET')

  const stream = ops.join('\n')
  const streamBytes = new TextEncoder().encode(stream)

  const objects = []
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj')
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj')
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj',
  )
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj')
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj')
  objects.push(`6 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${stream}\nendstream\nendobj`)

  let pdf = '%PDF-1.4\n'
  const offsets = [0]

  objects.forEach((obj) => {
    offsets.push(pdf.length)
    pdf += `${obj}\n`
  })

  const xrefStart = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

  return new TextEncoder().encode(pdf)
}

export function createReceipt(payload) {
  const isBackendReceipt = payload?.receiptId && payload?.pricing

  const receipt = isBackendReceipt
    ? {
        receiptId: payload.receiptId,
        createdAt: payload.purchasedAt || new Date().toISOString(),
        planName: payload.planName,
        paymentMode: payload.paymentMode,
        transactionId: payload.transactionId,
        pricing: payload.pricing,
      }
    : {
        receiptId: `RCP-${Date.now()}`,
        createdAt: new Date().toISOString(),
        planName: payload.planName,
        paymentMode: payload.paymentMode,
        transactionId: payload.transactionId,
        pricing: payload.pricing,
      }

  localStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt))
  return receipt
}

export function downloadReceiptFromStorage() {
  const raw = localStorage.getItem(RECEIPT_KEY)
  if (!raw) {
    window.alert('No receipt found.')
    return
  }

  const receipt = JSON.parse(raw)
  const pdfBytes = buildReceiptPdf(receipt)
  const blob = new Blob([pdfBytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `${receipt.receiptId}.pdf`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
