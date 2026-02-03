import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  FileText, 
  Target, 
  Users, 
  TrendingUp, 
  BookOpen, 
  Award,
  Briefcase,
  MessageSquare,
  CheckCircle
} from "lucide-react";

const resources = [
  {
    icon: FileText,
    title: "Resume Writing Tips",
    description: "Learn how to craft a compelling resume that stands out to hiring managers and ATS systems.",
    tips: [
      "Use action verbs and quantify achievements",
      "Tailor your resume for each application",
      "Keep it concise - ideally 1-2 pages",
      "Include relevant keywords from job descriptions"
    ]
  },
  {
    icon: MessageSquare,
    title: "Interview Preparation",
    description: "Master the art of interviewing with proven strategies for remote and in-person interviews.",
    tips: [
      "Research the company thoroughly",
      "Practice common interview questions",
      "Prepare thoughtful questions to ask",
      "Test your tech setup for virtual interviews"
    ]
  },
  {
    icon: Target,
    title: "Job Search Strategies",
    description: "Optimise your job search with effective techniques to find and land your dream role.",
    tips: [
      "Set up job alerts for relevant positions",
      "Network on LinkedIn and industry platforms",
      "Apply to jobs within 48 hours of posting",
      "Follow up professionally after applications"
    ]
  },
  {
    icon: Users,
    title: "Networking Best Practices",
    description: "Build meaningful professional connections that can accelerate your career growth.",
    tips: [
      "Engage authentically on professional platforms",
      "Attend virtual industry events and webinars",
      "Offer value before asking for favours",
      "Maintain relationships with regular check-ins"
    ]
  },
  {
    icon: TrendingUp,
    title: "Career Growth Planning",
    description: "Create a roadmap for your professional development and long-term career success.",
    tips: [
      "Set SMART career goals",
      "Identify skills gaps and learning opportunities",
      "Seek mentorship and feedback regularly",
      "Document your achievements for reviews"
    ]
  },
  {
    icon: Award,
    title: "Personal Branding",
    description: "Establish yourself as a thought leader and build a strong professional presence online.",
    tips: [
      "Optimise your LinkedIn profile",
      "Share industry insights and content",
      "Build a professional portfolio website",
      "Contribute to industry discussions"
    ]
  }
];

const skillCategories = [
  {
    title: "Technical Skills",
    skills: ["Programming Languages", "Data Analysis", "Cloud Computing", "Cybersecurity", "AI/ML"]
  },
  {
    title: "Soft Skills",
    skills: ["Communication", "Leadership", "Problem Solving", "Time Management", "Adaptability"]
  },
  {
    title: "Remote Work Skills",
    skills: ["Self-Discipline", "Virtual Collaboration", "Written Communication", "Digital Tools", "Work-Life Balance"]
  }
];

export default function CareerResources() {
  return (
    <>
      <Helmet>
        <title>Career Resources - CareerNest.cloud | Professional Development Tips</title>
        <meta name="description" content="Expert career advice and professional development resources. Get tips on resume writing, interview preparation, job search strategies, networking, and career growth from CareerNest.cloud." />
        <meta name="keywords" content="career resources, resume tips, interview preparation, job search, networking, career development, professional growth, CareerNest" />
        <link rel="canonical" href="https://careernest.cloud/career-resources" />
        <meta property="og:title" content="Career Resources - CareerNest.cloud" />
        <meta property="og:description" content="Expert career advice and professional development resources." />
        <meta property="og:url" content="https://careernest.cloud/career-resources" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-career-resources-heading">
            Career Resources
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground" data-testid="text-career-resources-subtitle">
            Expert guidance and practical tips to help you navigate your career journey and achieve your professional goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-resource-${index}`}>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <resource.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{resource.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">{resource.description}</p>
                <ul className="space-y-2">
                  {resource.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-skills-heading">In-Demand Skills for 2026</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {skillCategories.map((category, index) => (
              <Card key={index} data-testid={`card-skills-${index}`}>
                <CardHeader>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-lg bg-slate-900 p-8 text-center text-white">
          <Briefcase className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="mb-4 text-2xl font-bold" data-testid="text-cta-heading">Ready to Start Your Job Search?</h2>
          <p className="mx-auto mb-6 max-w-xl text-slate-300">
            Put your new skills to work. Browse thousands of remote job opportunities from top companies worldwide.
          </p>
          <Link href="/">
            <Button size="lg" data-testid="button-browse-jobs">
              Browse Jobs Now
            </Button>
          </Link>
        </section>
      </main>
    </>
  );
}
