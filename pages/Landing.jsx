import { ArrowRightIcon, BoltIcon, CheckIcon, ClockIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Image, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Landing() {
    const [email, setEmail] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-6 md:p-10 shadow-primary">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
      <Image removeWrapper src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="dashboard" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
      <Chip size="sm" className="rounded-md bg-[var(--color-background)]/30 text-[var(--color-text)] border border-[var(--color-border)]">AI-powered</Chip>
      <span className="text-xs text-[var(--color-text)]/90">Plan. Execute. Learn.</span>
      </div>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold leading-tight">
      Move work forward with clarity and speed
      </h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg mt-3 max-w-2xl">
      TaskFlow brings projects, tasks, files, and discussions together with intelligent assistance so teams ship faster.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
      <Input
      aria-label="Work email"
      placeholder="Enter your work email"
      value={email}
      onValueChange={setEmail}
      classNames={{
      inputWrapper: "bg-[var(--color-background)]/90 border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70"
      }}
      size="md"
      />
      <Button className="rounded-xl bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-5 py-2 hover:bg-[var(--color-surface)] transition-colors" onPress={() => {}}>
      Start free
      <ArrowRightIcon className="w-4 h-4 ml-2 text-[var(--color-primary)]" />
      </Button>
      </div>

      <div className="mt-4 flex items-center gap-4">
      <div className="flex items-center gap-2">
      <CheckIcon className="w-4 h-4 text-[var(--color-text)]" />
      <span className="text-[var(--color-text)] text-sm">No credit card</span>
      </div>
      <div className="flex items-center gap-2">
      <CheckIcon className="w-4 h-4 text-[var(--color-text)]" />
      <span className="text-[var(--color-text)] text-sm">Cancel anytime</span>
      </div>
      </div>
      </div>
      </section>
  <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3">
      <BoltIcon className="w-6 h-6 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">AI that accelerates</h3>
      <Chip size="sm" className="ml-auto rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Smart</Chip>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">From standup summaries to next-step suggestions, TaskFlow keeps your team unblocked.</p>
      <Button className="mt-4 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4 py-2 hover:opacity-90">Learn more</Button>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3">
      <ClockIcon className="w-6 h-6 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Plan to done, faster</h3>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">Kanban, lists, and analytics so you can plan, execute, and learn in one place.</p>
      <Button variant="bordered" className="mt-4 rounded-xl border-[var(--color-border)] text-[var(--color-text)] px-4 py-2">See how</Button>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3">
      <ShieldCheckIcon className="w-6 h-6 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Secure by default</h3>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">Enterprise-grade controls with SSO, audit logs, and role-based access.</p>
      <Button variant="light" className="mt-4 rounded-xl text-[var(--color-primary)] px-4 py-2">Security docs</Button>
      </CardBody>
      </Card>
      </>
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-center justify-between gap-4 p-6">
      <div className="flex-1">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Ready to get organized?</h3>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Create your first project in minutes. Invite your team when you're ready.</p>
      </div>
      <div className="flex items-stretch gap-3 w-full md:w-auto">
      <Input
      aria-label="Work email"
      placeholder="you@company.com"
      value={email}
      onValueChange={setEmail}
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70"
      }}
      />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-5 hover:opacity-90" onPress={() => { /* submit */ }}>
      Get started
      </Button>
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
