import { Button } from "@heroui/react";
import { Trash2 } from "lucide-react";

import FilterSelect from "@/app/components/FilterSelect";
import { INTERVIEW_STATUS_OPTIONS } from "@/app/features/interviews/interviews.constants";
import { formatDateTime } from "@/app/features/interviews/interviews.utils";

import type { InterviewRowProps } from "@/app/features/interviews/interviews.type";

export default function InterviewRow({ interview, subtitle, saving, onStatusChange, onDelete }: InterviewRowProps) {
    const when = formatDateTime(interview.scheduled_at);

    return (
        <li className="flex items-center gap-3 rounded-lg border border-nx-line bg-nx-surface px-3 py-2 text-sm">
            <div className="min-w-0 flex-1">
                <time dateTime={interview.scheduled_at} className="tabular-nums">{when}</time>
                {subtitle && <p className="truncate text-xs text-nx-muted">{subtitle}</p>}
            </div>
            <FilterSelect
                label={`Estado de la entrevista del ${when}`}
                value={interview.status}
                options={INTERVIEW_STATUS_OPTIONS}
                onChange={(status) => onStatusChange(interview.id, status)}
                className="w-36"
            />
            <Button
                isIconOnly
                aria-label={`Borrar la entrevista del ${when}`}
                variant="secondary"
                className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover"
                isDisabled={saving}
                onPress={() => onDelete(interview.id)}
            >
                <Trash2 className="size-4" />
            </Button>
        </li>
    );
}
