import { Badge, Button, Card, CardBody, CardHeader, Chip, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Settingsnotifications() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Preferences</h3>
      </CardHeader>
      <CardBody className="space-y-4">
      {[
      {label:'Mentions', key:'mentions'},
      {label:'Task updates', key:'tasks'},
      {label:'Weekly summary', key:'weekly'}
      ].map((item)=> (
      <div key={item.key} className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">{item.label}</span>
      <Switch size="sm" color="secondary" />
      </div>
      ))}
      <div className="pt-2 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Recent notifications</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      {[
      {text:'Alex mentioned you in “Auth refactor”', time:'1h'},
      {text:'New comment on “Homepage hero options”', time:'3h'}
      ].map((n,i)=> (
      <div key={i} className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">{n.text}</span>
      <Badge color="primary">{n.time}</Badge>
      </div>
      ))}
      </CardBody>
      </Card>
      </>

      </div>
    </div>
  );
}
