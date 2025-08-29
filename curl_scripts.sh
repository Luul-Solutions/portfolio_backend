curl -X POST http://localhost:4000/api/profile \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Abdifetah Ali",
    "bio": "Software Developer",
    "location": "Minneapolis, MN",
    "nationality": "Somali",
    "availability": "Available",
    "dataOfBirth": "1995-01-01",
    "email": "abdifetah@example.com",
    "phone": "123-456-7890",
    "address": "123 Main St",
    "github": "https://github.com/abdifetah",
    "twitter": "@abdifetah",
    "linkedin": "https://linkedin.com/in/abdifetah",
    "expectedSalary": "80000",
    "ownACar": true,
    "haveDrivingLicense": true,
    "noticePeriod": "2 weeks",
    "immigrationStatus": "Asylum Seeker",
    "referees": "Available upon request",
    "willingToRelocate": true,
    "languages": "English, Somali, Arabic",
    "skills": "React, Node.js, Tailwind CSS, MySQL, TypeScript, Sequelize"
  }'
