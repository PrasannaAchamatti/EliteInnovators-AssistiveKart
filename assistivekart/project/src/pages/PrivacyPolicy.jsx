import InfoPage from '../components/InfoPage';

const sections = [
  {
    heading: 'Information We Collect',
    body: 'We collect the details you provide when creating an account or placing an order, such as your name, shipping address, and contact information.',
  },
  {
    heading: 'How We Use Your Information',
    body: 'Your information is used to process orders, provide customer support, and personalize your shopping experience.',
  },
  {
    heading: 'Data Protection',
    body: 'We use industry-standard encryption to protect your personal and payment information at every step of checkout.',
  },
  {
    heading: 'Your Choices',
    body: 'You can review, update, or request deletion of your personal data at any time by contacting our support team.',
  },
];

export default function PrivacyPolicy() {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="Your privacy matters to us. Here's how AssistiveKart collects, uses, and protects your information."
      sections={sections}
    />
  );
}
