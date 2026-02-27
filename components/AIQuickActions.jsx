
        import React from "react";
import { Card, CardBody, Button, Chip, Tooltip } from "@heroui/react";
import { SparklesIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
        export default function AIQuickActions() {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="flex flex-wrap items-center gap-3">
    <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">AI</Chip>
    <p className="text-[var(--color-text)] text-sm">Generate a sprint plan, summarize threads, or draft release notes.</p>
    <div className="ml-auto flex items-center gap-2">
    <Tooltip content="Create sprint plan" className="bg-[var(--color-surface)] text-[var(--color-text)]">
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">
    <SparklesIcon className="w-4 h-4 mr-1 text-[var(--color-text)]" /> Plan sprint
    </Button>
    </Tooltip>
    <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">
    More
    <ArrowRightIcon className="w-4 h-4 ml-1 text-[var(--color-text)]" />
    </Button>
    </div>
    </CardBody>
    </Card>
        );
        }
