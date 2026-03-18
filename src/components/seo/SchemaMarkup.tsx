import React from 'react';

export const SchemaMarkup = () => {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Capital Drive Rent A Car",
    "image": "https://capitaldrive.online/logo.png",
    "@id": "https://capitaldrive.online",
    "url": "https://capitaldrive.online",
    "telephone": "0325 8358368",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Islamabad",
      "addressLocality": "Islamabad",
      "addressRegion": "Islamabad Capital Territory",
      "postalCode": "44000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.6844,
      "longitude": 73.0479
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "areaServed": [
      "Islamabad",
      "Rawalpindi",
      "DHA",
      "Bahria Town",
      "Islamabad Airport"
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you provide airport transfer to Islamabad Airport?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Capital Drive provides 24/7 reliable airport transfer services to and from Islamabad International Airport (ISB)."
        }
      },
      {
        "@type": "Question",
        "name": "Can I rent a car with a driver in Islamabad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We specialize in car rental with professional, verified drivers for local city travel and outstation trips."
        }
      },
      {
        "@type": "Question",
        "name": "What areas do you serve in Islamabad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We serve all major areas including Blue Area, F-10, F-11, DHA, Bahria Town, and Rawalpindi."
        }
      }
    ]
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify([localBusinessSchema, faqSchema])}
    </script>
  );
};
