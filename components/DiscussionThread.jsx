
        import React from "react";
import { Card, CardHeader, CardBody, Avatar, Badge, Button } from "@heroui/react";
import { ChatBubbleLeftIcon } from "@heroicons/react/24/outline";
        export default function DiscussionThread({ title, excerpt, author, timeAgo, replies }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center gap-3">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-accent)]" />
    <h4 className="text-[var(--color-text)] font-semibold truncate flex-1">{title}</h4>
    <Badge content={replies} color="primary">
    <div className="w-6 h-6" />
    </Badge>
    </CardHeader>
    <CardBody>
    <div className="flex items-start gap-3">
    <Avatar name={author?.[0]} className="w-8 h-8" />
    <div className="min-w-0">
    <p className="text-[var(--color-text)]/90 text-sm line-clamp-2">{excerpt}</p>
    <p className="text-[var(--color-text)]/70 text-xs mt-2">By {author} • {timeAgo}</p>
    </div>
    </div>
    <div className="mt-4 flex justify-end">
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-3">Open thread</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
