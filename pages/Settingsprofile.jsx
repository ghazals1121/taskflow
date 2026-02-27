import { Avatar, Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Settingsprofile() {
    const [first, setFirst] = useState("Alex");
    const [last, setLast] = useState("Morgan");
    const [email, setEmail] = useState("alex@company.com");
    const [role, setRole] = useState("PM");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl max-w-3xl mx-auto">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Profile</h3>
      </CardHeader>
      <CardBody className="space-y-4">
      <div className="flex items-center gap-3">
      <Avatar name="AM" className="w-12 h-12" />
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Change photo</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <Input aria-label="First name" labelPlacement="outside-top" label="First name" value={first} onValueChange={setFirst} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input aria-label="Last name" labelPlacement="outside-top" label="Last name" value={last} onValueChange={setLast} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input aria-label="Email" labelPlacement="outside-top" label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      <Input aria-label="Role" labelPlacement="outside-top" label="Role" value={role} onValueChange={setRole} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)]" }} />
      </div>
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
