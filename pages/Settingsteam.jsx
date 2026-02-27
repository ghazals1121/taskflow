import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React, { useState } from "react";

export default function Settingsteam() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Team</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      {[
      {name:'Alex Morgan', role:'Owner'},
      {name:'Jordan Diaz', role:'Admin'},
      {name:'Lina Sun', role:'Member'}
      ].map((m,i)=> (
      <div key={i} className="flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar name={m.name.split(' ').map(n=>n[0]).join('')} className="w-8 h-8" />
      <div>
      <p className="text-[var(--color-text)] text-sm">{m.name}</p>
      <p className="text-[var(--color-text)]/70 text-xs">{m.role}</p>
      </div>
      </div>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Manage</Button>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Roles</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      {[{label:'Owner', desc:'Full access'},{label:'Admin', desc:'Settings & team'},{label:'Member', desc:'Projects & tasks'}].map((r,i)=> (
      <div key={i} className="flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] text-sm">{r.label}</p>
      <p className="text-[var(--color-text)]/70 text-xs">{r.desc}</p>
      </div>
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Default</Chip>
      </div>
      ))}
      <div className="pt-2 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
