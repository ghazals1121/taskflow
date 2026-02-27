import AIQuickActions from "../components/AIQuickActions";
import ProjectCard from "../components/ProjectCard";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Button, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Projects() {
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("All");
    const projectsCount = 6;
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search projects"
      placeholder="Search projects..."
      value={query}
      onValueChange={setQuery}
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      startContent={<AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">{filter}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Filters" onAction={(key) => setFilter(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl border border-[var(--color-border)]" }}>
      <DropdownItem key="All">All</DropdownItem>
      <DropdownItem key="Favorites">Favorites</DropdownItem>
      <DropdownItem key="Archived">Archived</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <div className="ml-auto flex items-center gap-2">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{projectsCount} projects</Chip>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4">New Project</Button>
      </div>
      </div>
      <AIQuickActions />
      </section>
  <>
      {[
      {title: 'Website Revamp', subtitle: 'Marketing', description:'Refresh landing pages and blog.', members:['AM','JD','LS'], tag:'Active'},
      {title: 'Mobile App', subtitle: 'Product', description:'Ship v2 with offline mode.', members:['AM','JD'], tag:'Active'},
      {title: 'Data Platform', subtitle: 'Engineering', description:'ETL improvements and dashboards.', members:['AM','LS','TK'], tag:'Planning'},
      {title: 'Onboarding', subtitle: 'Ops', description:'New hire checklist revamp.', members:['JD','LS'], tag:'Active'},
      {title: 'AI Assist', subtitle: 'R&D', description:'Prototype AI story grooming.', members:['AM','TK'], tag:'Beta'},
      {title: 'Support Docs', subtitle: 'CX', description:'Improve help center content.', members:['LS','TK'], tag:'Active'}
      ].map((p, i) => (
      <ProjectCard key={i} {...p} />
      ))}
      </>
      </div>
    </div>
  );
}
