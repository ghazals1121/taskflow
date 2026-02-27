
        import React from "react";
import { Card, CardHeader, CardBody, Tooltip, Chip } from "@heroui/react";
import { ChartBarIcon, InformationCircleIcon } from "@heroicons/react/24/outline";
        export default function AnalyticsChart({ title }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center gap-3">
    <ChartBarIcon className="w-5 h-5 text-[var(--color-accent)]" />
    <h4 className="text-[var(--color-text)] font-semibold flex-1">{title || 'Velocity'}</h4>
    <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Last 4 sprints</Chip>
    </CardHeader>
    <CardBody>
    <div className="relative h-48 w-full rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] overflow-hidden">
    <div className="absolute inset-0 grid grid-cols-12 gap-2 p-3 opacity-50">
    {Array.from({length:12}).map((_,i)=> (
    <div key={i} className="bg-[var(--color-primary)]/30 rounded-md" style={{height: `${20 + Math.random()*70}%`, alignSelf: 'end'}} />
    ))}
    </div>
    </div>
    <p className="text-[var(--color-text)]/80 text-xs mt-2">Synthetic chart placeholder</p>
    </CardBody>
    </Card>
        );
        }
