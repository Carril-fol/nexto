import { Card } from "@heroui/react";

import { STATUS_STYLES } from "@/app/features/postulations/components/StatusChip";
import { STATUS } from "@/app/features/postulations/postulations.constants";

export default function CardCount({ status, count }: { status: keyof typeof STATUS; count?: number }) {
    return (
        <Card className="flex flex-col gap-2 rounded-xl border border-nx-line p-4 shadow-none">
            <span className="flex items-center gap-2 text-sm text-nx-muted">
                <span aria-hidden className={`size-2 rounded-full ${STATUS_STYLES[status].dot}`} />
                {STATUS[status]}
            </span>
            <span className="text-xl font-semibold tabular-nums">{count ?? "—"}</span>
        </Card>
    );
}