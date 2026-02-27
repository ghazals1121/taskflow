import { useParams } from "react-router-dom";
import DiscussionThread from "../components/DiscussionThread";
import { AdjustmentsHorizontalIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Projectdiscussions() {
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("Recent");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search discussions"
      placeholder="Search threads..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      startContent={<AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">{sort}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Sort" onAction={(key)=> setSort(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl border border-[var(--color-border)]" }}>
      <DropdownItem key="Recent">Recent</DropdownItem>
      <DropdownItem key="Active">Active</DropdownItem>
      <DropdownItem key="Top">Top</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <div className="ml-auto flex items-center gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">New thread</Button>
      </div>
      </div>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center gap-2">
      <SparklesIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Standup summary</h3>
      <Chip size="sm" className="ml-auto rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">AI</Chip>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">Yesterday: 12 tasks progressed, 3 blocked. Today: Focus on auth refactor and hero redesign. Risks: Image rendering bug on Safari.</p>
      <div className="mt-3">
      <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary)]">Regenerate</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <>
      <div className="lg:col-span-2 flex flex-col gap-4">
      {[
      {title:'Homepage hero options', excerpt:'Here are 3 hero variants...', author:'Alex Morgan', timeAgo:'2h', replies:4},
      {title:'Auth refactor plan', excerpt:'Splitting contexts and hooks', author:'Jordan Diaz', timeAgo:'5h', replies:7},
      {title:'QA checklist', excerpt:'Regression areas to cover', author:'Lina Sun', timeAgo:'1d', replies:2}
      ].map((t,i)=> <DiscussionThread key={i} {...t} />)}
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Start a thread</h3>
      </CardHeader>
      <CardBody className="flex flex-col gap-3">
      <Input
      aria-label="Thread title"
      placeholder="Title"
      value={title}
      onValueChange={setTitle}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <Input
      aria-label="Thread details"
      placeholder="Write a short description..."
      value={body}
      onValueChange={setBody}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>{ /* submit */ }}>Post</Button>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
