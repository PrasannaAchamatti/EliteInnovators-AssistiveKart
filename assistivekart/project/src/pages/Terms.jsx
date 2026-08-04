import InfoPage from '../components/InfoPage';

const sections = [
  {
    heading: 'Use of Our Site',
    body: 'By using AssistiveKart, you agree to browse and purchase products for personal or authorized caregiving use only.',
  },
  {
    heading: 'Product Information',
    body: 'We strive to keep product descriptions, pricing, and availability accurate, but errors may occasionally occur and will be corrected promptly.',
  },
  {
    heading: 'Orders & Payment',
    body: 'All orders are subject to confirmation and product availability. Payment is required in full at the time of purchase.',
  },
  {
    heading: 'Limitation of Liability',
    body: 'AssistiveKart is not liable for indirect or incidental damages arising from product use outside of manufacturer guidelines.',
  },
];

export default function Terms() {
  return (
    <InfoPage
      title="Terms & Conditions"
      intro="Please read these terms carefully before using AssistiveKart."
      sections={sections}
    />
  );
}
