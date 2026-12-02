import { Chip } from "@heroui/react";

import { STATUS } from "@/app/features/postulations/postulations.constants";

export const STATUS_STYLES = {
    applied: { chip: "bg-blue-600/10", dot: "bg-blue-600" },
    interview: { chip: "bg-amber-600/10", dot: "bg-amber-600" },
    offer: { chip: "bg-green-600/10", dot: "bg-green-600" },
    rejected: { chip: "bg-red-600/10", dot: "bg-red-600" },
    withdrawn: { chip: "bg-neutral-500/10", dot: "bg-neutral-500" },
    deleted: { chip: "bg-neutral-400/10", dot: "bg-neutral-400" },
};

export default function StatusChip({ status }: { status: keyof typeof STATUS }) {
    const styles = STATUS_STYLES[status];

    return (
        <Chip className={`${styles.chip} text-nx-text`}>
            <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${styles.dot}`} />
            {STATUS[status]}
        </Chip>
    );
}
