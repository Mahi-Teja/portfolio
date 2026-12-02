export default function PersonSchema() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Neeli Mahi Teja",
    url: "https://anempty.com",
    jobTitle: "Frontend & Full-Stack Software Developer",
    worksFor: {
      "@type": "Organization",
      name: "Accenture",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
    },
    sameAs: [
      "https://github.com/Mahi-teja",
      "https://linkedin.com/in/Mahiteja",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
