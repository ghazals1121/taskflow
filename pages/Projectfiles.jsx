import { useParams } from "react-router-dom";
import FileItem from "../components/FileItem";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Projectfiles() {
    const [query, setQuery] = useState("");
    const [type, setType] = useState("All");
    const count = 8;
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search files"
      placeholder="Search files..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      startContent={<AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">{type}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="File type" onAction={(key)=> setType(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl border border-[var(--color-border)]" }}>
      <DropdownItem key="All">All</DropdownItem>
      <DropdownItem key="Images">Images</DropdownItem>
      <DropdownItem key="Docs">Docs</DropdownItem>
      <DropdownItem key="Other">Other</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <div className="ml-auto flex items-center gap-2">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{count} files</Chip>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Upload</Button>
      </div>
      </section>
  <>
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col items-center justify-center gap-3 py-10">
      <p className="text-[var(--color-text)] text-sm">Drag and drop files here</p>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Choose files</Button>
      </CardBody>
      </Card>

      {[
      {name:'homepage-hero.png', size:'1.2 MB', updatedAt:'Today', label:'img'},
      {name:'release-notes.md', size:'45 KB', updatedAt:'2d ago', label:'md'},
      {name:'brand-guide.pdf', size:'2.1 MB', updatedAt:'3d ago', label:'pdf'},
      {name:'cta-illustration.svg', size:'24 KB', updatedAt:'5d ago', label:'svg'},
      {name:'sprint-plan.xlsx', size:'88 KB', updatedAt:'1w ago', label:'xlsx'}
      ].map((f,i)=> <FileItem key={i} {...f} />)}
      </>
      </div>
    </div>
  );
}
