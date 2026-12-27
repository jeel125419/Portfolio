export const profile = {
  name: 'Jeel Katua',
  fullName: 'Katua Jeelkumar', // Shown in About section and resume link
  role: 'MERN Developer / Data Scientist',
  location: 'Gandhinagar, Gujarat',
  education:
    'B.E. Information Technology, Government Engineering College Gandhinagar, 2023-2027',
  lookingFor: 'full-stack or Data Science internship',
  pitch: 'I build web apps with React and Node, and ship them live.',
  about:
    'I enjoy building full-stack web apps and training machine learning models to solve real-world problems. I also like contributing to open-source projects.',
  email: 'jeelmaheshwari2006@gmail.com',
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  heroCta: {
    primary: { label: 'View projects', href: '#projects' },
    secondary: { label: 'Resume', href: '/resume.pdf' },
  },
  resumeLabel: 'Resume',
  links: {
    github: 'https://github.com/jeel125419',
    linkedin: 'https://www.linkedin.com/in/jeel-katua-785198361/',
    resume: '/resume.pdf',
  },
  footer: {
    links: [
      { label: 'GitHub', href: 'https://github.com/jeel125419', external: true },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/jeel-katua-785198361/',
        external: true,
      },
      { label: 'Email', href: 'mailto:jeelmaheshwari2006@gmail.com', external: false },
    ],
  },
  sections: {
    about: {
      id: 'about',
      title: 'About',
      details: [
        { label: 'Name', value: 'Katua Jeelkumar' },
        {
          label: 'Education',
          value:
            'B.E. Information Technology, Government Engineering College Gandhinagar (2023-2027)',
        },
        { label: 'Location', value: 'Gandhinagar, Gujarat' },
        { label: 'Open to', value: 'Full-stack or Data Science internship' },
      ],
    },
    contact: {
      id: 'contact',
      title: 'Contact',
      subtitle:
        'Looking for a full-stack or Data Science internship. Feel free to reach out directly.',
      primaryCta: {
        label: 'Send an email',
        href: 'mailto:jeelmaheshwari2006@gmail.com',
      },
      links: [
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/jeel-katua-785198361/',
          external: true,
        },
        {
          label: 'GitHub',
          href: 'https://github.com/jeel125419',
          external: true,
        },
        {
          label: 'Resume (Katua Jeelkumar)',
          href: '/resume.pdf',
          external: true,
        },
      ],
    },
  },
}
