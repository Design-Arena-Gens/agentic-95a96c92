import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Loan Against Property - Quick & Easy Property Loans',
  description: 'Get instant loan approval against your property with competitive interest rates and flexible repayment options.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
