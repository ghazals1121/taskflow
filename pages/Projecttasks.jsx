import { useParams } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Switch, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Projecttasks() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const [view, setView] = useState("kanban");
    const count = 12;
    const [nl, setNl] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Search tasks"
      placeholder="Search tasks..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      startContent={<AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">{status}</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Status" onAction={(key)=> setStatus(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl border border-[var(--color-border)]" }}>
      <DropdownItem key="All">All</DropdownItem>
      <DropdownItem key="Open">Open</DropdownItem>
      <DropdownItem key="In Progress">In Progress</DropdownItem>
      <DropdownItem key="Done">Done</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <div className="ml-auto flex items-center gap-3">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{count} tasks</Chip>
      <Tooltip content={view === 'kanban' ? 'Switch to list' : 'Switch to board'} className="bg-[var(--color-surface)] text-[var(--color-text)]">
      <Switch
      size="sm"
      isSelected={view === 'kanban'}
      onValueChange={(v)=> setView(v ? 'kanban' : 'list')}
      color="secondary"
      >
      <span className="text-xs text-[var(--color-text)]">{view === 'kanban' ? 'Board' : 'List'}</span>
      </Switch>
      </Tooltip>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">New Task</Button>
      </div>
      </div>
      </section>
  <>
      {/* Kanban Board */}
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Board</h3>
      </CardHeader>
      <CardBody>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
      {title:'Backlog', color:'bg-[var(--color-background)]'},
      {title:'In Progress', color:'bg-[var(--color-background)]'},
      {title:'Done', color:'bg-[var(--color-background)]'}
      ].map((col, i) => (
      <div key={i} className={`rounded-xl border border-[var(--color-border)] p-3 ${col.color}`}>
      <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-semibold text-[var(--color-text)]">{col.title}</span>
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">3</Chip>
      </div>
      <div className="space-y-3">
      <TaskCard title="Design hero section" description="Update imagery and copy" status="Open" dueDate="Fri" />
      <TaskCard title="Refactor auth flow" description="Split context providers" status="In Progress" dueDate="Mon" />
      <TaskCard title="QA checklist" description="Regression tests" status="Done" dueDate="-" />
      </div>
      </div>
      ))}
      </div>
      </CardBody>
      </Card>

      {/* Task List */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">My tasks</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      {[
      {title:'Write release notes', description:'v2.1 highlights', status:'Open', dueDate:'Thu'},
      {title:'Fix image blur', description:'On mobile safari', status:'In Progress', dueDate:'Tue'}
      ].map((t,i)=> <TaskCard key={i} {...t} />)}
      </CardBody>
      </Card>

      {/* Natural Language Task Creator */}
      <Card className="lg:col-span-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      <Input
      aria-label="Describe a task"
      placeholder="e.g., Draft a blog post announcing our new AI features"
      value={nl}
      onValueChange={setNl}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <Tooltip content="AI will create a task with title, desc, and labels" className="bg-[var(--color-surface)] text-[var(--color-text)]">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4" onPress={()=>{ /* AI create */ }}>
      Create task
      </Button>
      </Tooltip>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
