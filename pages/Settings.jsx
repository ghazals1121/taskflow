import { Button, Card, CardBody, CardHeader, Chip, Switch } from "@heroui/react";
import React from "react";

export default function Settings() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Preferences</h3>
      </CardHeader>
      <CardBody className="space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Use compact mode</span>
      <Switch size="sm" color="secondary" />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Enable desktop notifications</span>
      <Switch size="sm" color="secondary" />
      </div>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Quick access</h3>
      </CardHeader>
      <CardBody className="flex flex-col gap-3">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Profile</Button>
      <Button className="rounded-xl bg-[var(--color-primary)]/80 text-[var(--color-text)]">Team</Button>
      <Button className="rounded-xl bg-[var(--color-primary)]/60 text-[var(--color-text)]">Billing</Button>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
