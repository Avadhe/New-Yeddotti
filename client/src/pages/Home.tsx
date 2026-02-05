import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Github, Linkedin, Mail, Download, ExternalLink, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Portfolio Home Page - AI Architect Design
 * Design Philosophy: Futuristic yet professional aesthetic emphasizing AI and automation expertise
 * Color Palette: Deep Midnight Blue (#0A192F), Electric Cyan (#64FFDA), Slate Gray (#8892B0)
 * Typography: Space Grotesk (headers), Sora (body)
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  const skillCategories = [
    {
      name: 'Backend & Frameworks',
      skills: ['ASP.NET Core', 'ASP.NET MVC', 'Web API', 'Flask', 'Entity Framework Core', 'Dapper'],
    },
    {
      name: 'AI & Automation',
      skills: ['OpenAI API', 'MCP Tools Development', 'LangChain', 'Vector Embeddings', 'Semantic Search'],
    },
    {
      name: 'Cloud & Enterprise',
      skills: ['Microsoft Graph API', 'Azure Functions', 'Azure OpenAI', 'Microsoft Fabric', 'Power BI'],
    },
    {
      name: 'Data & ORM',
      skills: ['SQL Server', 'LINQ', 'Dependency Injection', 'REST APIs'],
    },
    {
      name: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Razor (CSHTML)'],
    },
    {
      name: 'Tools & Automation',
      skills: ['Visual Studio', 'Git', 'GitHub', 'Postman', 'Open XML SDK', 'Selenium'],
    },
  ];

  const projects = [
    {
      title: 'MCP Tools Platform – AI Workflow System',
      description: 'Designed and developed custom MCP tools using .NET for AI-controlled automation. Enabled secure AI-to-system communication and automated enterprise workflows.',
      tags: ['MCP Tools', 'OpenAI API', '.NET', 'AI Automation'],
      highlights: ['Custom MCP tool development', 'OpenAI integration', 'Enterprise workflow automation'],
    },
    {
      title: 'AI-Enabled PowerPoint Processing Platform',
      description: 'Built a complete PowerPoint automation engine using Open XML SDK with dynamic content updates and multi-language translation.',
      tags: ['Open XML', 'PowerPoint', 'OpenAI', 'Automation'],
      highlights: ['Dynamic slide content', 'Image & chart insertion', 'Multi-language translation'],
    },
    {
      title: 'Virtual Assistant & Mail Automation',
      description: 'Developed Windows Service using Microsoft Graph API to fetch Outlook emails automatically with AI-powered alerts and smart workflow triggers.',
      tags: ['Microsoft Graph', 'Windows Service', 'SQL Server', 'AI'],
      highlights: ['Automated email fetching', 'Data extraction', 'AI-powered alerts'],
    },
    {
      title: 'Power BI Multi-Tenant Embedded Analytics',
      description: 'Implemented Power BI embedding using App-Owns-Data model with SQL-based Row-Level Security for secure tenant-level analytics.',
      tags: ['Power BI', 'Analytics', 'RLS', 'Multi-tenant'],
      highlights: ['Power BI embedding', 'Row-Level Security', 'Tenant isolation'],
    },
  ];

  const experience = [
    {
      role: 'Software Development Engineer (.NET)',
      company: 'The Unified Cloud Pvt. Ltd.',
      period: 'August 2024 – Present',
      description: 'Building enterprise-grade automation systems and AI-driven solutions',
      highlights: [
        'Developed and maintained ASP.NET Core and ASP.NET MVC enterprise applications',
        'Designed and built custom MCP (Model Context Protocol) tools in .NET for AI-driven automation',
        'Integrated OpenAI APIs with MCP tools for intelligent workflow execution',
        'Developed Windows Services using Microsoft Graph API to fetch emails and store data in SQL Server',
        'Created AI-powered PowerPoint automation using Open XML with automatic translation',
        'Implemented Power BI Embedded dashboards with multi-tenant RLS',
        'Built real-time data pipelines using Microsoft Fabric',
      ],
    },
    {
      role: 'Software Development Engineer (.NET)',
      company: 'Board Infinity',
      period: 'Jan 2024 – June 2024',
      description: 'Feature development and backend optimization',
      highlights: [
        'Worked on ASP.NET Core and ASP.NET MVC applications, contributing to feature development and bug fixes',
        'Developed and consumed REST APIs under guidance to support application workflows',
        'Wrote and optimized basic SQL Server queries and assisted with database-related tasks',
        'Used Entity Framework Core and LINQ for data access in existing modules',
        'Assisted in debugging, testing, and performance improvements of backend services',
      ],
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science Engineering (Hons)',
      institution: 'Lovely Professional University, Punjab',
      year: '2024',
      gpa: '7.94 GPA',
    },
  ];

  const certifications = [
    { name: 'Microsoft Certified: Azure Fundamentals', url: 'https://learn.microsoft.com/api/credentials/share/en-us/Ymunindra-7490/60EE9704D5C7CDD7?sharingId=F531E7E9E344C7A2' },
    { name: 'Microsoft Certified: Azure AI Fundamentals', url: 'https://learn.microsoft.com/api/credentials/share/en-us/Ymunindra-7490/87E8D6C397DE6DB2?sharingId=F531E7E9E344C7A2' },
    { name: 'Microsoft Certified: Fabric Data Engineer Associate', url: 'https://learn.microsoft.com/api/credentials/share/en-us/Ymunindra-7490/554DA7DCBF55AE12?sharingId=F531E7E9E344C7A2' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">GM</div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <a href="/resume.pdf" download="Y_GEETHA_MUNEENDRA_RESUME.pdf">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Resume
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/VNOw34CfpRE1UgyiloQvLW/sandbox/TiMeCHLKwqDofgIAxYdQ5K-img-1_1770194493000_na1fn_aGVyby1iYWNrZ3JvdW5k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVk5PdzM0Q2ZwUkUxVWd5aWxvUXZMVy9zYW5kYm94L1RpTWVDSExLd3FEb2ZnSUF4WWRRNUstaW1nLTFfMTc3MDE5NDQ5MzAwMF9uYTFmbl9hR1Z5YnkxaVlXTnJaM0p2ZFc1ay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=gHEHyDC5Fzxnx1i0MsWrHEZdz32VhwxyY37eTF4mcHYMP00qsCn~j~Ec5-oZwbK40-BlMLVwRMfu1GcFj1ZYljxsb8IDarK1SH0usoQoMpMn2KtJHtFvgn0WUZdQ3X0Xg6pI7~6iyDUjcztoqjb2yWDFOflS7xhJO1o7NzlC2AK0nH22VPIk5Uaong4lD~na45V128ZygHgRCJQawpbtAXW~a5~6o2JD1-MzUq2aIUCfe1e7icT4fErlg0~~QFmbszvuK0oN-LunUYff8rNjDwxkQC89rTRMQfv1Zrb-DfdtJ5pQ7uhvOQZfU2hWxatRSlbC5kv9lGXsGKVEzCvOdg__)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <motion.div
          className="container max-w-6xl mx-auto px-4 relative z-10 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-primary overflow-hidden bg-white">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/VNOw34CfpRE1UgyiloQvLW/sandbox/TiMeCHLKwqDofgIAxYdQ5K-img-4_1770194487000_na1fn_cHJvZmlsZS1hdmF0YXItcGxhY2Vob2xkZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVk5PdzM0Q2ZwUkUxVWd5aWxvUXZMVy9zYW5kYm94L1RpTWVDSExLd3FEb2ZnSUF4WWRRNUstaW1nLTRfMTc3MDE5NDQ4NzAwMF9uYTFmbl9jSEp2Wm1sc1pTMWhkbUYwWVhJdGNHeGhZMlZvYjJ4a1pYSS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=pTUjBSMnxXUkMEQ8QFHZmxIVgS6LgV8UI7UZ93Gjpt9aHWrRuNQ3F~voYFXpLK3gJAhq36Q8oDo70ClQ3VLrawLBmEWQzXEJBf-lh5igwR-jD0FuLVe2yPMn3cFjAVWkGBguHcF2~yW3T0QQL1VNPYj4qfkMUut0-TjNk6NIU0JCu8aPChRololeSjT2wbX1DaNBhifLmm~JI73lUfXpkBzecnqcfJDDAFZ6TFiYCfZgbUreN5qqCoQXYrKZl8VKEY6UMt9J9H3u08SK1K83ZMMq9IMqoKM50VsUFMhGvidPYjMNuXAhVieVtq8Ia9ryC-buNN93bSI4i00YbMbqwQ__"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-4 text-white">
            Yedoti Geetha Muneendra
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-primary mb-2">
            Software Development Engineer
          </motion.p>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Specializing in .NET development, Web APIs, and enterprise application architecture, with experience in AI automation and MCP tools.
          </motion.p>

          <motion.div variants={itemVariants} className="flex gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get In Touch
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-white hover:bg-primary/10" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-6 justify-center">
            <a href="https://www.linkedin.com/in/geetha-muneendra-6aab161ba" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="mailto:muneedra.yedoti9876@gmail.com" className="text-white hover:text-primary transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-8 text-center">
              About Me
            </motion.h2>

            <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
              <Card className="p-8 border-border bg-white">
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  I'm a Software Development Engineer with 2+ years of hands-on experience building .NET backend systems, AI-powered automation platforms, and MCP-based tools. My passion lies in creating enterprise-grade solutions that leverage cutting-edge technologies like OpenAI APIs, Microsoft Graph, and cloud platforms.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  I specialize in designing scalable architectures, implementing AI workflows, and developing intelligent automation systems. My expertise spans ASP.NET Core, SQL Server, Power BI, and Microsoft Fabric, with a strong focus on clean code and secure system design.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  When I'm not coding, I'm exploring new technologies and contributing to open-source projects. I'm always eager to tackle challenging problems and deliver solutions that make a real impact.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12 text-center">
              Technical Skills
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((category, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <Card className="p-6 border-border h-full hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-4 text-primary">{category.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:shadow-md transition-shadow"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12 text-center">
              Professional Experience
            </motion.h2>

            <div className="space-y-8">
              {experience.map((job, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <Card className="p-8 border-border bg-white">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{job.role}</h3>
                        <p className="text-primary font-semibold">{job.company}</p>
                      </div>
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-foreground/70 mb-4">{job.description}</p>
                    <ul className="space-y-2">
                      {job.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex gap-3 text-foreground/80">
                          <span className="text-primary mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12 text-center">
              Key Projects
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <Card className="p-6 border-border h-full hover:shadow-lg transition-shadow flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-foreground">{project.title}</h3>
                    <p className="text-foreground/70 mb-4 flex-grow">{project.description}</p>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-primary mb-2">Highlights:</p>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-sm text-foreground/70 flex gap-2">
                            <span className="text-primary">✓</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Education */}
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl font-bold mb-6">Education</h3>
                {education.map((edu, idx) => (
                  <Card key={idx} className="p-6 border-border bg-white">
                    <h4 className="text-lg font-bold text-foreground">{edu.degree}</h4>
                    <p className="text-primary font-semibold">{edu.field}</p>
                    <p className="text-foreground/70">{edu.institution}</p>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
                      <span className="text-sm text-muted-foreground">{edu.year}</span>
                      <span className="text-sm font-semibold text-primary">{edu.gpa}</span>
                    </div>
                  </Card>
                ))}
              </motion.div>

              {/* Certifications */}
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl font-bold mb-6">Certifications</h3>
                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <a key={idx} href={cert.url} target="_blank" rel="noopener noreferrer">
                      <Card className="p-4 border-border bg-white hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-foreground">{cert.name}</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-primary" />
                        </div>
                      </Card>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6">
              Let's Connect
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </motion.p>

            <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
              <a href="mailto:muneedra.yedoti9876@gmail.com">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Mail className="w-5 h-5" />
                  Email Me
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/geetha-muneendra-6aab161ba" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </Button>
              </a>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                © 2024 Yedoti Geetha Muneendra. All rights reserved.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
