import { Button, Card, CardBody, CardHeader, Chip, Tooltip } from "@heroui/react";
import React from "react";

export default function Settingsbilling() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Plan</h3>
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Pro</Chip>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">$12/user/month. Next invoice: Jul 30.</p>
      <div className="mt-3 flex gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Upgrade</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Cancel</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">API Keys</h3>
      </CardHeader>
      <CardBody className="space-y-3">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Key</span>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Reveal</Button>
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Rotate</span>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Rotate</Button>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
