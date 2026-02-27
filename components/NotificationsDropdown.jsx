
        import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Badge, Avatar, Button } from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";
        export default function NotificationsDropdown() {
        return (
            <Dropdown>
    <DropdownTrigger>
    <Button className="relative rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-3 py-2 text-[var(--color-text)]">
    <Badge content={"3"} color="danger" shape="circle" placement="top-right">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </DropdownTrigger>
    <DropdownMenu
    aria-label="Notifications"
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[280px] border border-[var(--color-border)]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10 data-[hover=true]:text-[var(--color-primary-light)]"
    }}
    >
    <DropdownItem key="n1" className="rounded-lg">
    <div className="flex items-center gap-3">
    <Avatar name="AI" className="w-7 h-7 text-[var(--color-text)]" />
    <div className="flex-1">
    <p className="text-sm text-[var(--color-text)]">AI suggested prioritizing Sprint 12</p>
    <p className="text-xs opacity-70 text-[var(--color-text)]">2m ago</p>
    </div>
    </div>
    </DropdownItem>
    <DropdownItem key="n2" className="rounded-lg">
    <div className="flex items-center gap-3">
    <Avatar name="JD" className="w-7 h-7 text-[var(--color-text)]" />
    <div className="flex-1">
    <p className="text-sm text-[var(--color-text)]">Jordan commented on PR #214</p>
    <p className="text-xs opacity-70 text-[var(--color-text)]">10m ago</p>
    </div>
    </div>
    </DropdownItem>
    <DropdownItem key="n3" className="rounded-lg">
    <div className="flex items-center gap-3">
    <Avatar name="SYS" className="w-7 h-7 text-[var(--color-text)]" />
    <div className="flex-1">
    <p className="text-sm text-[var(--color-text)]">Backup completed successfully</p>
    <p className="text-xs opacity-70 text-[var(--color-text)]">1h ago</p>
    </div>
    </div>
    </DropdownItem>
    </DropdownMenu>
    </Dropdown>
        );
        }
