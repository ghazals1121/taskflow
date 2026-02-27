import { PuzzlePieceIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Integrations() {
    const [query, setQuery] = useState("");
    const count = 12;
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search integrations"
      placeholder="Search integrations..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <div className="ml-auto flex items-center gap-2">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{count} available</Chip>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Request one</Button>
      </div>
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex items-center gap-3">
      <PuzzlePieceIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <p className="text-[var(--color-text)] text-sm">Connect GitHub, Slack, Jira, and more. AI will auto-link commits, PRs, and messages to tasks.</p>
      </CardBody>
      </Card>
      </section>
  <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Integrations</h3>
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Popular</Chip>
      </CardHeader>
      <CardBody className="space-y-3">
      {['GitHub','Slack','Jira','Linear'].map((name,i)=> (
      <div key={i} className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">{name}</span>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Connect</Button>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Webhooks & API</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Webhook URL</span>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Copy</Button>
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">API Key</span>
      <Badge color="success">Active</Badge>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
