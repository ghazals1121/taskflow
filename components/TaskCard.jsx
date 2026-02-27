
        import React from "react";
import { Card, CardHeader, CardBody, Badge, Chip, Button } from "@heroui/react";
import { CalendarIcon } from "@heroicons/react/24/outline";
        export default function TaskCard({ title, description, status, dueDate }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center gap-3">
    <h4 className="text-[var(--color-text)] font-semibold flex-1 truncate">{title}</h4>
    <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{status}</Chip>
    </CardHeader>
    <CardBody>
    <p className="text-[var(--color-text)]/80 text-sm">{description}</p>
    <div className="mt-4 flex items-center justify-between">
    <div className="flex items-center gap-2">
    <CalendarIcon className="w-4 h-4 text-[var(--color-text)]/80" />
    <span className="text-xs text-[var(--color-text)]/80">Due {dueDate}</span>
    </div>
    <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary)]">View</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
