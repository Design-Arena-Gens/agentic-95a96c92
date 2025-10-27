'use client'

import { useState } from 'react'

export default function Home() {
  const [propertyValue, setPropertyValue] = useState('')
  const [loanAmount, setLoanAmount] = useState('')
  const [tenure, setTenure] = useState('15')
  const [emi, setEmi] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitStatus, setSubmitStatus] = useState('')

  const calculateEMI = (e: React.FormEvent) => {
    e.preventDefault()
    const P = parseFloat(loanAmount)
    const r = 9.5 / 12 / 100 // 9.5% annual interest rate
    const n = parseInt(tenure) * 12

    if (P && n && r) {
      const emiValue = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
      setEmi(Math.round(emiValue))
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('Thank you! We will contact you shortly.')
    setName('')
    setEmail('')
    setPhone('')
    setMessage('')
    setTimeout(() => setSubmitStatus(''), 5000)
  }

  return (
    <>
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">🏠 LoanProperty</div>
            <nav>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#calculator">Calculator</a></li>
                <li><a href="#eligibility">Eligibility</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Unlock Your Property's Value</h1>
          <p>Get instant loans against your property with competitive interest rates starting from 9.5%</p>
          <a href="#calculator" className="cta-button">Calculate Your Loan</a>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Approval</h3>
              <p>Get loan approval within 24 hours with minimal documentation</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>High Loan Amount</h3>
              <p>Get up to 75% of your property value as loan amount</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📉</div>
              <h3>Low Interest Rates</h3>
              <p>Competitive interest rates starting from 9.5% per annum</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏱️</div>
              <h3>Flexible Tenure</h3>
              <p>Choose repayment tenure from 5 to 20 years</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏘️</div>
              <h3>All Property Types</h3>
              <p>Residential, commercial, and industrial properties accepted</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Process</h3>
              <p>100% safe and secure loan processing with transparency</p>
            </div>
          </div>
        </div>
      </section>

      <section id="calculator" className="calculator">
        <div className="container">
          <h2>EMI Calculator</h2>
          <form className="calculator-form" onSubmit={calculateEMI}>
            <div className="form-group">
              <label>Property Value (₹)</label>
              <input
                type="number"
                value={propertyValue}
                onChange={(e) => setPropertyValue(e.target.value)}
                placeholder="e.g., 5000000"
                required
              />
            </div>
            <div className="form-group">
              <label>Loan Amount Required (₹)</label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="e.g., 3500000"
                required
              />
            </div>
            <div className="form-group">
              <label>Loan Tenure (Years)</label>
              <select value={tenure} onChange={(e) => setTenure(e.target.value)}>
                <option value="5">5 Years</option>
                <option value="10">10 Years</option>
                <option value="15">15 Years</option>
                <option value="20">20 Years</option>
              </select>
            </div>
            <button type="submit" className="cta-button">Calculate EMI</button>
            {emi !== null && (
              <div className="result">
                <h3>Your Monthly EMI</h3>
                <div className="amount">₹ {emi.toLocaleString('en-IN')}</div>
                <p>Interest Rate: 9.5% p.a. | Tenure: {tenure} years</p>
              </div>
            )}
          </form>
        </div>
      </section>

      <section id="eligibility" className="eligibility">
        <div className="container">
          <h2>Eligibility Criteria</h2>
          <div className="eligibility-content">
            <ul className="eligibility-list">
              <li>Age: 21 to 65 years for salaried, up to 70 years for self-employed</li>
              <li>Minimum income: ₹25,000 per month for salaried individuals</li>
              <li>Property should be self-owned and free from legal disputes</li>
              <li>Good credit score (CIBIL score of 650 or above)</li>
              <li>Property can be residential, commercial, or industrial</li>
              <li>Clear property title with proper documentation</li>
              <li>Property must be located within approved city limits</li>
              <li>Stable employment or business for at least 2 years</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Get in Touch</h2>
          <p style={{ marginBottom: '2rem' }}>Fill out the form below and our team will contact you shortly</p>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Your Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button type="submit" className="submit-button">Submit</button>
            {submitStatus && <p style={{ marginTop: '1rem', color: '#4ade80' }}>{submitStatus}</p>}
          </form>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; 2024 LoanProperty. All rights reserved.</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Disclaimer: This is a demonstration website. Interest rates and terms are subject to change.</p>
        </div>
      </footer>
    </>
  )
}
