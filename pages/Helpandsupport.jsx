import { LifebuoyIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Helpandsupport() {
    const [query, setQuery] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Help Center</h3>
      </CardHeader>
      <CardBody className="space-y-4">
      <Input
      aria-label="Search help"
      placeholder="Search articles..."
      value={query}
      onValueChange={setQuery}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      />
      <div className="space-y-2">
      {['Getting started','Invite your team','Connect GitHub'].map((a,i)=> (
      <p key={i} className="text-[var(--color-text)] text-sm underline underline-offset-2 decoration-[var(--color-border)] hover:decoration-[var(--color-primary)] cursor-pointer">{a}</p>
      ))}
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center gap-2">
      <LifebuoyIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Contact Support</h3>
      </CardHeader>
      <CardBody>
      <p className="text-[var(--color-text)] text-sm">Can’t find what you need? Our team is here to help.</p>
      <Button className="mt-3 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full">Get help</Button>
      </CardBody>
      </Card>
      </section>

      </div>
    </div>
  );
}
