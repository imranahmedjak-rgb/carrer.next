import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Laptop, 
  Clock, 
  Home, 
  Wifi, 
  Coffee, 
  Calendar,
  MessageSquare,
  Shield,
  CheckCircle,
  Globe,
  Users,
  Zap
} from "lucide-react";

const guideTopics = [
  {
    icon: Home,
    title: "Setting Up Your Home Office",
    description: "Create a productive workspace that supports focus and well-being.",
    content: [
      "Choose a dedicated workspace away from distractions",
      "Invest in an ergonomic chair and desk setup",
      "Ensure proper lighting - natural light is ideal",
      "Keep your workspace organised and clutter-free",
      "Consider a standing desk for flexibility"
    ]
  },
  {
    icon: Wifi,
    title: "Essential Tech & Tools",
    description: "The technology stack every remote worker needs for success.",
    content: [
      "Reliable high-speed internet connection (backup recommended)",
      "Quality webcam and microphone for video calls",
      "Noise-cancelling headphones for focus",
      "Project management tools (Asana, Trello, Monday)",
      "Communication platforms (Slack, Microsoft Teams, Zoom)"
    ]
  },
  {
    icon: Clock,
    title: "Time Management Mastery",
    description: "Strategies to stay productive and maintain work-life balance.",
    content: [
      "Establish consistent working hours",
      "Use time-blocking for focused work sessions",
      "Take regular breaks (Pomodoro Technique)",
      "Set boundaries with family/housemates",
      "End your workday with a shutdown ritual"
    ]
  },
  {
    icon: MessageSquare,
    title: "Communication Best Practices",
    description: "Stay connected and collaborate effectively with remote teams.",
    content: [
      "Over-communicate rather than under-communicate",
      "Use async communication when possible",
      "Be responsive during core hours",
      "Write clear, concise messages",
      "Use video for important discussions"
    ]
  },
  {
    icon: Shield,
    title: "Security & Privacy",
    description: "Protect sensitive data and maintain security while working remotely.",
    content: [
      "Use a VPN for secure connections",
      "Enable two-factor authentication everywhere",
      "Keep software and systems updated",
      "Use strong, unique passwords",
      "Be cautious with public Wi-Fi"
    ]
  },
  {
    icon: Coffee,
    title: "Health & Well-being",
    description: "Take care of your physical and mental health while working from home.",
    content: [
      "Schedule regular movement breaks",
      "Stay hydrated and maintain healthy eating",
      "Practise mindfulness or meditation",
      "Set up an ergonomic workstation",
      "Maintain social connections"
    ]
  }
];

const benefits = [
  {
    icon: Globe,
    title: "Work From Anywhere",
    description: "Enjoy the freedom to work from any location in the world."
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Design your workday around your peak productivity hours."
  },
  {
    icon: Users,
    title: "Better Work-Life Balance",
    description: "Spend more time with family and pursue personal interests."
  },
  {
    icon: Zap,
    title: "Increased Productivity",
    description: "Fewer interruptions and a personalised work environment."
  }
];

export default function RemoteWorkGuide() {
  return (
    <>
      <Helmet>
        <title>Remote Work Guide - CareerNest.cloud | Tips for Working From Home</title>
        <meta name="description" content="Complete remote work guide from CareerNest.cloud. Learn how to set up your home office, manage time effectively, communicate with remote teams, and maintain work-life balance." />
        <meta name="keywords" content="remote work guide, work from home, home office setup, remote working tips, virtual collaboration, work-life balance, CareerNest" />
        <link rel="canonical" href="https://careernest.cloud/remote-work-guide" />
        <meta property="og:title" content="Remote Work Guide - CareerNest.cloud" />
        <meta property="og:description" content="Everything you need to know to thrive in a remote work environment." />
        <meta property="og:url" content="https://careernest.cloud/remote-work-guide" />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Laptop className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-remote-guide-heading">
            Remote Work Guide
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground" data-testid="text-remote-guide-subtitle">
            Everything you need to know to thrive in a remote work environment. From setting up your home office to mastering virtual collaboration.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-benefits-heading">Benefits of Remote Work</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center" data-testid={`card-benefit-${index}`}>
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center text-2xl font-bold" data-testid="text-guide-heading">Complete Remote Work Guide</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {guideTopics.map((topic, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-topic-${index}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <topic.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{topic.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{topic.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5">
            <CardContent className="py-8">
              <div className="flex flex-col items-center text-center">
                <Calendar className="mb-4 h-12 w-12 text-primary" />
                <h2 className="mb-4 text-2xl font-bold" data-testid="text-schedule-heading">Daily Remote Work Schedule Template</h2>
                <div className="mb-6 grid w-full max-w-2xl gap-2 text-left text-sm">
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">8:00 - 8:30 AM</span>
                    <span className="text-muted-foreground">Morning routine & planning</span>
                  </div>
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">8:30 - 12:00 PM</span>
                    <span className="text-muted-foreground">Deep work block (high-priority tasks)</span>
                  </div>
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">12:00 - 1:00 PM</span>
                    <span className="text-muted-foreground">Lunch break & movement</span>
                  </div>
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">1:00 - 3:00 PM</span>
                    <span className="text-muted-foreground">Meetings & collaboration</span>
                  </div>
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">3:00 - 5:00 PM</span>
                    <span className="text-muted-foreground">Focused work & wrap-up</span>
                  </div>
                  <div className="flex justify-between rounded bg-background p-3">
                    <span className="font-medium">5:00 PM</span>
                    <span className="text-muted-foreground">End of day review & shutdown</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-16 rounded-lg bg-slate-900 p-8 text-center text-white">
          <Laptop className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="mb-4 text-2xl font-bold" data-testid="text-cta-heading">Find Your Perfect Remote Role</h2>
          <p className="mx-auto mb-6 max-w-xl text-slate-300">
            Browse thousands of remote opportunities from companies that embrace flexible work.
          </p>
          <Link href="/">
            <Button size="lg" data-testid="button-find-remote-jobs">
              Find Remote Jobs
            </Button>
          </Link>
        </section>
      </main>
    </>
  );
}
