import { useParams } from "react-router-dom";
import AnalyticsChart from "../components/AnalyticsChart";
import Breadcrumbs from "../components/Breadcrumbs";
import ProjectTabs from "../components/ProjectTabs";
import { Avatar, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React, { useState } from "react";

export default function Projectoverview() {
    const [tab, setTab] = useState('overview');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <Breadcrumbs items={[{label:'Projects', href:'/projects'},{label:'Website Revamp', href:'#'}]} />
      <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div>
      <h2 className="text-[var(--color-text)] text-2xl font-bold">Website Revamp</h2>
      <div className="mt-1 flex items-center gap-2">
      <Chip size="sm" className="rounded-md bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Active</Chip>
      <span className="text-xs text-[var(--color-text)]/70">Updated 2h ago</span>
      </div>
      </div>
      <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
      {['AM','JD','LS'].map((m,i)=>(<Avatar key={i} name={m} className="w-8 h-8 border-2 border-[var(--color-surface)]" />))}
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Invite</Button>
      </div>
      </div>
      <ProjectTabs selectedKey={tab} onChange={setTab} />
      </section>
  <>
      <div className="lg:col-span-2">
      <AnalyticsChart title="Delivery Health" />
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Recent activity</h3>
      </CardHeader>
      <CardBody className="flex flex-col gap-4">
      {[
      {name:'Alex Morgan', text:'opened task “Update hero images”', time:'1h'},
      {name:'Jordan Diaz', text:'commented on PR #214', time:'3h'},
      {name:'Lina Sun', text:'moved task “QA checklist” to Done', time:'5h'}
      ].map((a, i) => (
      <div key={i} className="flex items-start gap-3">
      <Avatar name={a.name.split(' ').map(n=>n[0]).join('')} className="w-8 h-8" />
      <div className="min-w-0">
      <p className="text-[var(--color-text)] text-sm"><span className="font-semibold text-[var(--color-text)]">{a.name}</span> {a.text}</p>
      <p className="text-[var(--color-text)]/70 text-xs mt-1">{a.time} ago</p>
      </div>
      </div>
      ))}
      <div className="pt-2">
      <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary)]">View all</Button>
      </div>
      </CardBody>
      </Card>
      </>

      </div>
    </div>
  );
}
