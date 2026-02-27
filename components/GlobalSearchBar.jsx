
        import React, { useState } from "react";
import { Input, Button, Chip } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function GlobalSearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const handleSubmit = () => {
  if (!query.trim()) return;
  if (typeof onSearch === 'function') {
  onSearch(query.trim());
  }
  };
        return (
            <div className="flex items-center gap-3 w-full max-w-xl">
    <Input
    aria-label="Global search"
    placeholder="Search projects, tasks, teams..."
    labelPlacement="outside"
    value={query}
    onValueChange={setQuery}
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl ",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "hidden"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
    />
    <Button onPress={handleSubmit} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4 py-2 hover:opacity-90 transition-colors">Search</Button>
    <Chip size="sm" variant="flat" className="rounded-lg bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Ctrl K</Chip>
    </div>
        );
        }
