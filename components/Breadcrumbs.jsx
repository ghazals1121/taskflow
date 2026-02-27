
        import React from "react";
import { Breadcrumbs as HeroBreadcrumbs, BreadcrumbItem } from "@heroui/react";
        export default function Breadcrumbs({ items }) {
        return (
            <HeroBreadcrumbs className="text-[var(--color-text)]">
    {(items || []).map((item, idx) => (
    <BreadcrumbItem key={idx} href={item.href} className="text-[var(--color-text)]">{item.label}</BreadcrumbItem>
    ))}
    </HeroBreadcrumbs>
        );
        }
