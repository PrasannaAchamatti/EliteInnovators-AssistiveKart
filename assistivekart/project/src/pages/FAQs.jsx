import InfoPage from '../components/InfoPage';

const sections = [
  {
    heading: 'How do I choose the right assistive product?',
    body: "Browse by category or use Shop by Need on our homepage. If you're unsure, our support team can help you find the right fit for your requirements.",
  },
  {
    heading: 'Are your products certified?',
    body: 'Yes. Every product listed on AssistiveKart meets recognized medical and safety certification standards before it goes on sale.',
  },
  {
    heading: 'Do you offer installation or setup support?',
    body: 'Select mobility and rehabilitation equipment includes guided setup support. Details are listed on the individual product page.',
  },
  {
    heading: 'What payment methods are accepted?',
    body: 'We accept all major credit and debit cards, UPI, and net banking through a secure, encrypted checkout.',
  },
  {
    heading: 'How can I track my order?',
    body: "Once your order ships, you'll receive a tracking link by email. You can also check order status from your account.",
  },
];

export default function FAQs() {
  return (
    <InfoPage
      title="Frequently Asked Questions"
      intro="Answers to the questions we hear most often from our customers and caregivers."
      sections={sections}
    />
  );
}
