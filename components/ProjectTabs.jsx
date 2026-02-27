
        import React from "react";
import { Tabs, Tab } from "@heroui/react";
        export default function ProjectTabs({ selectedKey, onChange }) {
        return (
            <Tabs
    selectedKey={selectedKey}
    onSelectionChange={onChange}
    classNames={{
    tabList: "bg-[var(--color-surface)]/70 rounded-xl p-1",
    cursor: "bg-[var(--color-primary)] rounded-lg",
    tab: "rounded-lg text-[var(--color-text)]",
    tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
    }}
    >
    <Tab key="overview" title="Overview" />
    <Tab key="tasks" title="Tasks" />
    <Tab key="discussions" title="Discussions" />
    <Tab key="files" title="Files" />
    <Tab key="analytics" title="Analytics" />
    </Tabs>
        );
        }
