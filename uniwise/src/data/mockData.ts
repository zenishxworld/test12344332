export const universities = [
  {
    id: 1,
    name: "Stanford University",
    location: "Stanford, California, USA",
    ranking: "1",
    tuitionRange: "$55,000 - $65,000",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Located in the heart of Silicon Valley, Stanford is one of the world's leading teaching and research universities.",
    keyHighlights: ["Innovation hub", "Top global ranking", "Stunning campus architecture"]
  },
  {
    id: 2,
    name: "University of Oxford",
    location: "Oxford, England, UK",
    ranking: "2",
    tuitionRange: "£28,000 - £40,000",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "The University of Oxford is a collegiate research university in Oxford, England. It is the oldest university in the English-speaking world.",
    keyHighlights: ["Historic campus", "Tutorial system", "Global alumni network"]
  },
  {
    id: 3,
    name: "Massachusetts Institute of Technology (MIT)",
    location: "Cambridge, Massachusetts, USA",
    ranking: "3",
    tuitionRange: "$53,000 - $60,000",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "MIT is a private land-grant research university in Cambridge, Massachusetts, known globally for its science and engineering programs.",
    keyHighlights: ["Tech leadership", "Nobel laureates", "Cutting-edge research facilities"]
  },
  {
    id: 4,
    name: "University of Melbourne",
    location: "Melbourne, Victoria, Australia",
    ranking: "14",
    tuitionRange: "AUD $35,000 - $48,000",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Australia's leading university, known for its excellence in research, teaching and learning.",
    keyHighlights: ["Diverse student body", "City campus", "Strong industry links"]
  }
];

export const courses = [
  {
    id: 101,
    name: "Master of Computer Science",
    universityId: 1,
    universityName: "Stanford University",
    duration: "2 Years",
    tuitionFee: "$60,000/year",
    eligibility: {
      ielts: "7.0",
      cgpa: "3.5/4.0"
    },
    intake: "Fall 2024",
    overview: "A comprehensive program covering advanced algorithms, artificial intelligence, and systems programming.",
    careerOpportunities: ["Software Engineer", "AI Researcher", "Data Scientist"]
  },
  {
    id: 102,
    name: "MBA",
    universityId: 2,
    universityName: "University of Oxford",
    duration: "1 Year",
    tuitionFee: "£65,000",
    eligibility: {
      ielts: "7.5",
      cgpa: "3.6/4.0"
    },
    intake: "September 2024",
    overview: "An intensive global business program designed to develop strategic leadership skills.",
    careerOpportunities: ["Management Consultant", "Product Manager", "Startup CEO"]
  },
  {
    id: 103,
    name: "Master of Data Science",
    universityId: 4,
    universityName: "University of Melbourne",
    duration: "2 Years",
    tuitionFee: "AUD $42,000/year",
    eligibility: {
      ielts: "6.5",
      cgpa: "3.2/4.0"
    },
    intake: "March 2025",
    overview: "Combines computer science and statistics to analyze and interpret complex digital data.",
    careerOpportunities: ["Data Analyst", "Machine Learning Engineer", "Business Intelligence"]
  }
];

export const applications = [
  {
    id: 1001,
    courseName: "Master of Computer Science",
    universityName: "Stanford University",
    status: "In Review",
    dateApplied: "Oct 15, 2023",
    steps: [
      { name: "Application Submitted", completed: true },
      { name: "Document Verification", completed: true },
      { name: "Under Review", completed: false },
      { name: "Decision", completed: false }
    ]
  },
  {
    id: 1002,
    courseName: "MBA",
    universityName: "University of Oxford",
    status: "Offer Received",
    dateApplied: "Nov 02, 2023",
    steps: [
      { name: "Application Submitted", completed: true },
      { name: "Document Verification", completed: true },
      { name: "Under Review", completed: true },
      { name: "Decision", completed: true }
    ]
  }
];

export const userProfile = {
  name: "Alex Johnson",
  cgpa: "3.8",
  ielts: "7.5",
  budget: "$50k - $80k",
  preferredCountries: ["USA", "UK"],
  savedUniversities: [1, 3],
  savedCourses: [102]
};
