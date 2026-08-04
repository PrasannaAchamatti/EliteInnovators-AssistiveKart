import InfoPage from '../components/InfoPage';

const sections = [
  {
    heading: 'Our Commitment',
    body: 'AssistiveKart is built to be usable by everyone, regardless of ability. We continuously test and improve our site against accessibility best practices.',
  },
  {
    heading: 'On-Site Accessibility Tools',
    body: 'Use the accessibility button in the bottom-left corner of any page to adjust font size, enable high contrast or dark mode, and turn on enhanced keyboard navigation.',
  },
  {
    heading: 'Keyboard Navigation',
    body: 'Every interactive element on AssistiveKart can be reached and operated using a keyboard alone.',
  },
  {
    heading: 'Feedback',
    body: "If you encounter any accessibility barriers while using our site, please reach out through our Contact page so we can address them.",
  },
];

export default function AccessibilityInfo() {
  return (
    <InfoPage
      title="Accessibility Statement"
      intro="Independence and inclusion are at the core of everything we build."
      sections={sections}
    />
  );
}
