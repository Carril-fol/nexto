import { Card } from "@heroui/react";

import { STATUS, STATUS_STYLES } from "@/app/features/postulations/postulations.constants";

import type { CardCountProps } from "@/app/features/postulations/postulations.type";
export default function CardCount({ status, count }: CardCountProps) {
    return (
        <Card className="flex flex-col gap-5 rounded-xl border border-nx-line bg-nx-surface p-6 shadow-none">
            <span className="flex items-center gap-2 text-xs text-nx-muted">
                <span aria-hidden className={`size-2 rounded-full ${STATUS_STYLES[status].dot}`} />
                {STATUS[status]}
            </span>
            <span className="text-2xl tabular-nums">{count ?? "—"}</span>
        </Card>
    );
}