import { useParams } from "react-router-dom";
import AnalyticsChart from "../components/AnalyticsChart";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Projectanalytics() {
    const [query, setQuery] = useState("");
    const [range, setRange] = useState("Last 2 weeks");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search analytics"
      placeholder="Search metrics..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">{range}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Range" onAction={(key)=> setRange(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl border border-[var(--color-border)]" }}>
      <DropdownItem key="2w">Last 2 weeks</DropdownItem>
      <DropdownItem key="1m">Last month</DropdownItem>
      <DropdownItem key="3m">Last 3 months</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <div className="ml-auto flex items-center gap-2">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Sprint 12</Chip>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Export</Button>
      </div>
      </section>
  <>
      <div className="lg:col-span-2">
      <AnalyticsChart title="Velocity" />
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Risk panel</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      {[{label:'Scope creep', level:'High'},{label:'Bug backlog', level:'Medium'},{label:'Team capacity', level:'Low'}].map((r,i)=> (
      <div key={i} className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">{r.label}</span>
      <Badge color={r.level === 'High' ? 'danger' : r.level === 'Medium' ? 'warning' : 'success'}>{r.level}</Badge>
      </div>
      ))}
      <div className="pt-2">
      <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary)]">View details</Button>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
