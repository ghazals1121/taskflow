
        import React from "react";
import { Card, CardBody, Badge, Button } from "@heroui/react";
import { DocumentIcon } from "@heroicons/react/24/outline";
        export default function FileItem({ name, size, updatedAt, label }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
    <DocumentIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <div className="flex-1 min-w-0">
    <p className="text-[var(--color-text)] text-sm truncate">{name}</p>
    <p className="text-[var(--color-text)]/70 text-xs truncate">{size} • {updatedAt}</p>
    </div>
    <Badge color="success" variant="flat">{label || 'OK'}</Badge>
    <Button size="sm" variant="flat" className="rounded-xl text-[var(--color-primary)]">View</Button>
    </CardBody>
    </Card>
        );
        }
