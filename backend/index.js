const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// DATA STORE
let profileData = {
  name: "Magreth Dominick Ernest",
  tagline: "Data Science Student | Aspiring Data Analyst",
  bio: "I am a Data Science student passionate about turning raw data into meaningful insights.",
  skills: [
    "Python (Pandas, NumPy, Matplotlib)",
    "Machine Learning (Scikit-learn)",
    "Data Visualization (Power BI, Tableau)",
    "SQL & Database Management",
    "Statistics & Data Analysis",
    "Cloud Platforms (Vercel, Render)",
    "Git & GitHub"
  ],
  qualifications: [
    { title: "BSc Data Science", institution: "University of Dar es Salaam", year: "In Progress" },
    { title: "Certificate in Cloud Computing", institution: "Online Course", year: "2025" },
    { title: "Certificate in Python for Data Science", institution: "Online Course", year: "2024" }
  ],
  projects: [
    { title: "Student Performance Analysis", description: "Analyzed student exam data using Python and Pandas." },
    { title: "Sales Data Dashboard", description: "Built an interactive dashboard using Power BI." },
    { title: "Portfolio Website", description: "Personal portfolio hosted on Vercel with backend on Render." }
  ],
  contact: {
    email: "mgrethdominic@gmail.com",
    phone: "0712069919",
    github: "",
    linkedin: ""
  }
};

// GET all profile data
app.get('/api/profile', (req, res) => res.json(profileData));

// UPDATE bio
app.post('/api/bio', (req, res) => {
  const { name, tagline, bio } = req.body;
  if (name) profileData.name = name;
  if (tagline) profileData.tagline = tagline;
  if (bio) profileData.bio = bio;
  res.json({ message: 'Bio updated successfully!' });
});

// ADD skill
app.post('/api/skills', (req, res) => {
  const { skill } = req.body;
  if (!skill) return res.status(400).json({ message: 'Skill is required' });
  profileData.skills.push(skill);
  res.json({ message: 'Skill added successfully!' });
});

// ADD qualification
app.post('/api/qualifications', (req, res) => {
  const { title, institution, year } = req.body;
  if (!title || !institution || !year)
    return res.status(400).json({ message: 'All fields are required' });
  profileData.qualifications.push({ title, institution, year });
  res.json({ message: 'Qualification added successfully!' });
});

// ADD project
app.post('/api/projects', (req, res) => {
  const { title, description } = req.body;
  if (!title || !description)
    return res.status(400).json({ message: 'All fields are required' });
  profileData.projects.push({ title, description });
  res.json({ message: 'Project added successfully!' });
});

// UPDATE contact
app.post('/api/contact', (req, res) => {
  const { email, phone, github, linkedin } = req.body;
  if (email) profileData.contact.email = email;
  if (phone) profileData.contact.phone = phone;
  if (github) profileData.contact.github = github;
  if (linkedin) profileData.contact.linkedin = linkedin;
  res.json({ message: 'Contact updated successfully!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});