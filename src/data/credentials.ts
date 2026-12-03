export type Cert = { name: string; code: string; issuer: string; date: string };

export const certifications: Cert[] = [
  { name: 'Azure Fundamentals', code: 'AZ-900', issuer: 'Microsoft', date: 'Oct 2026' },
  { name: 'Azure AI Fundamentals', code: 'AI-901', issuer: 'Microsoft', date: 'Oct 2026' },
];

// Grades are from Shan's resume. Credits are not in the resume yet: add them when Shan supplies them.
export type Education = { degree: string; school: string; period: string; grade: string; credits?: string };

export const education: Education[] = [
  { degree: 'M.E., Computer Aided Design', school: 'Government College of Engineering, Salem (Anna University)', period: '2012 – 2014', grade: 'CGPA 8.53 / 10' },
  { degree: 'B.E., Aeronautical Engineering', school: 'Hindusthan College of Engineering and Technology (Anna University)', period: '2009 – 2012', grade: 'CGPA 8.58 / 10' },
  { degree: 'Diploma, Mechanical Engineering', school: 'Seshasayee Institute of Technology, Trichy', period: '2007 – 2009', grade: '82.8%' },
];
