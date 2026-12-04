import { Chip } from "@heroui/react";

import { STATUS, STATUS_STYLES } from "@/app/features/postulations/postulations.constants";

export default function StatusChip({ status }: { status: keyof typeof STATUS }) {
    const styles = STATUS_STYLES[status];

    return (
        <Chip className={`${styles.chip} ${styles.text}`}>
            <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${styles.dot}`} />
            {STATUS[status]}
        </Chip>
    );
}
