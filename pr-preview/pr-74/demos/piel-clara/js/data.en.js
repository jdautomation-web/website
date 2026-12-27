/* Generado por tools/build-en.py desde demos/piel-clara/js/data.js. No lo edites a mano. */
window.PIEL_CLARA_DATA = {
  "clinic": {
    "name": "Piel Clara",
    "tagline": "Clinical and cosmetic dermatology in Bogotá.",
    "addressLines": [
      "North Bogotá"
    ],
    "addressShort": "North Bogotá",
    "parkingNote": "",
    "hours": [
      {
        "days": [
          1,
          2,
          3,
          4,
          5
        ],
        "label": "Monday to Friday",
        "shortLabel": "Mon–Fri",
        "text": "8:00 AM – 6:00 PM",
        "note": "No appointments from 1:00 to 2:00 PM (lunch)",
        "openMin": 480,
        "closeMin": 1080,
        "lunchStart": 780,
        "lunchEnd": 840
      },
      {
        "days": [
          6
        ],
        "label": "Saturdays",
        "shortLabel": "Saturdays",
        "text": "8:00 AM – 1:00 PM",
        "openMin": 480,
        "closeMin": 780
      },
      {
        "days": [
          0
        ],
        "label": "Sundays",
        "shortLabel": "Sundays",
        "text": "Closed",
        "closed": true
      }
    ]
  },
  "services": [
    {
      "id": "valoracion-primera-vez",
      "name": "First-visit consultation",
      "description": "Your first visit to the clinic.",
      "durationMin": 45,
      "priceUsd": 80,
      "prep": [
        "Arrive 10 minutes early.",
        "Bring a list of the products or medications you use on your skin, if any.",
        "You don’t need to fast."
      ]
    },
    {
      "id": "control-acne",
      "name": "Acne check-up",
      "description": "Follow-up on acne treatment.",
      "durationMin": null,
      "priceUsd": 50,
      "prep": [
        "Arrive 10 minutes early.",
        "Bring a list of the products or medications you use on your skin, if any.",
        "You don’t need to fast."
      ]
    },
    {
      "id": "limpieza-facial",
      "name": "Facial cleansing",
      "description": "In-clinic facial cleansing.",
      "durationMin": null,
      "priceUsd": 70,
      "prep": [
        "Come without makeup, if you can.",
        "Avoid new exfoliants on the same day."
      ]
    },
    {
      "id": "seguimiento-estetico",
      "name": "Cosmetic follow-up",
      "description": "Check-up on cosmetic treatments.",
      "durationMin": null,
      "priceUsd": 60,
      "prep": [
        "Come without makeup, if you can.",
        "Avoid new exfoliants on the same day."
      ]
    },
    {
      "id": "evaluacion-manchas",
      "name": "Dark spot assessment",
      "description": "Assessment of dark spots and pigmentation.",
      "durationMin": null,
      "priceUsd": 50,
      "prep": [
        "Avoid intensive tanning in the days before, if you can."
      ]
    },
    {
      "id": "procedimiento-menor",
      "name": "Minor procedure",
      "description": "Minor in-clinic skin procedure.",
      "durationMin": null,
      "priceUsd": 120,
      "prep": [
        "Arrive 15 minutes early.",
        "If you take blood thinners, have known allergies or are pregnant, tell reception on the day of your visit."
      ]
    }
  ],
  "specialists": [
    {
      "id": "morales",
      "avatar": "../../../demos/piel-clara/assets/av-morales.svg",
      "name": "Dr. Morales",
      "specialty": "Clinical dermatology",
      "notes": "",
      "active": true
    },
    {
      "id": "rios",
      "avatar": "../../../demos/piel-clara/assets/av-rios.svg",
      "name": "Dr. Ríos",
      "specialty": "Cosmetic dermatology",
      "notes": "",
      "active": true
    },
    {
      "id": "vega",
      "avatar": "../../../demos/piel-clara/assets/av-vega.svg",
      "name": "Dr. Vega",
      "specialty": "Skin procedures",
      "notes": "",
      "active": true
    }
  ],
  "faq": [
    [
      "Can I book for someone else?",
      "Yes. Give the name of the person attending, a contact phone number and, if they’re a minor, the details of a responsible adult who will come with them."
    ],
    [
      "How long is an appointment?",
      "It depends on the service: the length is shown for each one in the list of services, and Laura confirms it before booking."
    ],
    [
      "Can I choose my specialist?",
      "Yes, as long as that specialist has an open slot. Notes on each one’s schedule appear in the specialists section."
    ],
    [
      "What if I’m running late?",
      "Let us know as soon as you can. If the delay affects the next person’s slot, reception may move your appointment."
    ],
    [
      "How do I cancel or reschedule?",
      "Message Laura at least 12 hours ahead and she’ll find a new available time. With less notice, someone on the team reviews your case."
    ],
    [
      "Do you handle emergencies?",
      "No. Piel Clara is an outpatient clinic. For severe pain, bleeding or an allergic reaction, go to an emergency room."
    ],
    [
      "Do you take insurance or offer reimbursements?",
      "Laura can’t confirm insurance coverage. If you ask, she passes your question to someone on the team."
    ],
    [
      "Can I book for my child?",
      "Yes. Laura will ask for the patient’s name, their age and the details of a responsible adult who will come to the visit."
    ],
    [
      "Can Laura give me a diagnosis?",
      "No. Laura books and shares information on hours, prices, location and policies. The medical team answers clinical questions during the consultation."
    ]
  ],
  "howItWorks": [
    {
      "title": "Message Laura",
      "text": "Tell her which service you need and who the appointment is for."
    },
    {
      "title": "Choose a real time",
      "text": "Laura checks the calendar and offers you up to two available options."
    },
    {
      "title": "Share your details",
      "text": "Only what’s needed: name, email and date of birth, in a single message."
    },
    {
      "title": "Confirm your appointment",
      "text": "Laura sums up the day, time, specialist and price, and books it once you confirm."
    }
  ]
};
