import { useState } from 'react'

function PaymentForm({ onSubmit }) {
  const [paymentMode, setPaymentMode] = useState('')
  const [transactionId, setTransactionId] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!paymentMode) {
      setError('Payment mode is required')
      return
    }
    if (!transactionId.trim()) {
      setError('Transaction ID is required')
      return
    }

    try {
      setError('')
      setSubmitting(true)
      await onSubmit({ paymentMode, transactionId: transactionId.trim() })
    } catch (err) {
      setError(err.message || 'Unable to complete payment')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="payment-fields">
        <select
          className={error ? 'input error' : 'input'}
          value={paymentMode}
          onChange={(event) => setPaymentMode(event.target.value)}
        >
          <option value="">Payment Mode</option>
          <option value="UPI">UPI</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Card">Card</option>
          <option value="Net Banking">Net Banking</option>
        </select>

        <input
          className="input"
          placeholder="Transaction ID"
          value={transactionId}
          onChange={(event) => setTransactionId(event.target.value)}
        />
      </div>

      {error && <p className="error-text">{error}</p>}

      <button type="submit" className="primary-btn" disabled={submitting}>
        {submitting ? 'Processing...' : 'Buy Plan'}
      </button>
    </form>
  )
}

export default PaymentForm
