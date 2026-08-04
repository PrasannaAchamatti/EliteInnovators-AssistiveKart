import InfoPage from '../components/InfoPage';

const sections = [
  {
    heading: 'Return Window',
    body: 'Most products can be returned within 30 days of delivery, provided they are unused and in their original packaging.',
  },
  {
    heading: 'How to Start a Return',
    body: 'Contact our support team with your order number and reason for return. We will guide you through the pickup or drop-off process.',
  },
  {
    heading: 'Refund Timeline',
    body: 'Once your return is received and inspected, refunds are processed to your original payment method within 5-7 business days.',
  },
  {
    heading: 'Non-Returnable Items',
    body: 'For hygiene reasons, certain personal-use items cannot be returned unless they arrive damaged or defective.',
  },
];

export default function ReturnsRefunds() {
  return (
    <InfoPage
      title="Returns & Refunds"
      intro="We want you to be fully confident in your purchase. Here's how our returns process works."
      sections={sections}
    />
  );
}
