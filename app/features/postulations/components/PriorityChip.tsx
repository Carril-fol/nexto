import { Chip } from "@heroui/react";
import { Star } from "lucide-react";

import { PRIORITY_OPTIONS, PRIORITY_STYLES } from "@/app/features/postulations/postulations.constants";

import type { Postulation } from "@/app/features/postulations/postulations.schema";

export default function PriorityChip({ priority }: { priority: Postulation["priority"] }) {
    if (!priority) return null;
    const label = PRIORITY_OPTIONS.find((option) => option.id === priority)?.label;

    return (
        <Chip className={PRIORITY_STYLES[priority]}>
            {priority === "favorite" && <Star aria-hidden className="size-3 fill-current" />}
            {label}
        </Chip>
    );
}
