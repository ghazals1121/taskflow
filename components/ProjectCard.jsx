
        import React from "react";
import { Card, CardHeader, CardBody, Avatar, Badge, Button, Chip } from "@heroui/react";
import { FolderIcon, StarIcon } from "@heroicons/react/24/outline";
        export default function ProjectCard({ title, subtitle, description, members, tag }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-transform hover:-translate-y-0.5">
    <CardHeader className="flex items-center gap-3">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
    <FolderIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <div className="flex-1 min-w-0">
    <h4 className="text-[var(--color-text)] font-semibold truncate">{title}</h4>
    <p className="text-[var(--color-text)]/70 text-xs truncate">{subtitle}</p>
    </div>
    <Chip size="sm" className="rounded-md bg-[var(--color-accent)]/20 text-[var(--color-accent)]">{tag || 'Active'}</Chip>
    </CardHeader>
    <CardBody>
    <p className="text-[var(--color-text)] text-sm line-clamp-2">{description}</p>
    <div className="mt-4 flex items-center justify-between">
    <div className="flex -space-x-2">
    {(members || []).slice(0,3).map((m, i) => (
    <Avatar key={i} name={m} className="w-7 h-7 border-2 border-[var(--color-surface)]" />
    ))}
    </div>
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-3">Open</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
