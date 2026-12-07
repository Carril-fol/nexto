import { Skeleton } from "@heroui/react";

import { formatDate } from "@/app/features/postulations/postulations.utils";

import StatusChip from "@/app/features/postulations/components/postulations/StatusChip";
import PriorityChip from "@/app/features/postulations/components/postulations/PriorityChip";
import CurriculumLink from "@/app/features/curriculums/components/CurriculumLink";
import { ActionsList, OfferLink } from "@/app/features/postulations/components/postulations/PostulationTable";

import type { PostulationListProps } from "@/app/features/postulations/postulations.type";
const renderCards = ({ postulations, loading, onEdit, onDelete }: PostulationListProps) => {
    if (loading) {
        return [1, 2, 3].map((card) => (
            <li key={card} className="rounded-xl border border-nx-line bg-nx-surface p-4">
                <Skeleton className="h-16 w-full rounded" />
            </li>
        ));
    }

    if (!postulations.length) {
        return <li className="py-4 text-sm text-nx-muted">No hay postulaciones por el momento</li>;
    }

    return postulations.map((postulation) => (
        <li key={postulation.id} className="flex flex-col gap-3 rounded-xl border border-nx-line bg-nx-surface p-4 text-sm">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="font-medium break-words">{postulation.position}</p>
                    <p className="text-nx-muted break-words">{postulation.company}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <StatusChip status={postulation.status} />
                    <PriorityChip priority={postulation.priority} />
                </div>
            </div>

            <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                    <OfferLink href={postulation.link} />
                    {postulation.curriculum_id && <CurriculumLink id={postulation.curriculum_id} />}
                    <span className="tabular-nums text-xs text-nx-muted">
                        Actualizada: {formatDate(postulation.updated_at)}
                    </span>
                </div>
                <ActionsList postulation={postulation} onEdit={onEdit} onDelete={onDelete} />
            </div>
        </li>
    ));
};

export default function PostulationCards(props: PostulationListProps) {
    return (
        <ul aria-busy={props.loading} aria-label="Mis postulaciones" className="flex flex-col gap-3 md:hidden">
            {renderCards(props)}
        </ul>
    );
}
