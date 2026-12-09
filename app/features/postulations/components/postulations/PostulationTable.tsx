import Link from "next/link";
import { Button, Skeleton, Table } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";

import { COLUMNS, MODALITY_OPTIONS } from "@/app/features/postulations/postulations.constants";
import { formatDate } from "@/app/features/postulations/postulations.utils";

import StatusChip from "@/app/features/postulations/components/postulations/StatusChip";
import PriorityChip from "@/app/features/postulations/components/postulations/PriorityChip";
import CurriculumLink from "@/app/features/curriculums/components/CurriculumLink";

import type { ActionsListProps, PostulationListProps, PostulationRowsProps } from "@/app/features/postulations/postulations.type";
export function OfferLink({ href }: { href: string }) {
    return (
        <Link
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-nx-text underline underline-offset-4 decoration-nx-line hover:decoration-current"
        >
            Ver oferta <span aria-hidden>↗</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </Link>
    );
}

export function ActionsList({ postulation, onEdit, onDelete }: ActionsListProps) {
    return (
        <div className="flex gap-2">
            <Button
                isIconOnly
                aria-label={`Editar ${postulation.position}`}
                variant="secondary"
                className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out"
                onPress={() => onEdit(postulation)}
            >
                <Pencil className="size-4" />
            </Button>

            <Button
                isIconOnly
                aria-label={`Borrar ${postulation.position}`}
                variant="secondary"
                className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out"
                onPress={() => onDelete(postulation)}
            >
                <Trash2 className="size-4" />
            </Button>
        </div>
    );
}

const renderSkeletonRows = () =>
    [1, 2, 3].map((row) => (
        <Table.Row key={row}>
            {COLUMNS.map((column) => (
                <Table.Cell key={column}>
                    <Skeleton className="h-4 w-20 rounded" />
                </Table.Cell>
            ))}
        </Table.Row>
    ));

const renderPostulationRows = ({ postulations, onEdit, onDelete }: PostulationRowsProps) => {
    if (!postulations.length) {
        return (
            <Table.Row>
                <Table.Cell className="text-nx-muted">
                    No hay postulaciones por el momento
                </Table.Cell>
                {COLUMNS.slice(1).map((column) => (
                    <Table.Cell key={column} />
                ))}
            </Table.Row>
        );
    }

    return postulations.map((postulation) => (
        <Table.Row key={postulation.id}>
            <Table.Cell>
                <div className="max-w-xs truncate font-semibold">{postulation.position}</div>
                <div className="max-w-xs truncate text-xs text-nx-muted">{postulation.company}</div>
            </Table.Cell>

            <Table.Cell>
                <StatusChip status={postulation.status} />
            </Table.Cell>

            <Table.Cell>
                {postulation.priority ? <PriorityChip priority={postulation.priority} /> : "—"}
            </Table.Cell>

            <Table.Cell>{MODALITY_OPTIONS.find((option) => option.id === postulation.modality)?.label ?? "—"}</Table.Cell>
            <Table.Cell>{postulation.salary || "—"}</Table.Cell>
            <Table.Cell>{postulation.source || "—"}</Table.Cell>
            <Table.Cell className="max-w-48 truncate">{postulation.recruiter || "—"}</Table.Cell>

            <Table.Cell>
                <OfferLink href={postulation.link} />
            </Table.Cell>

            <Table.Cell>
                <CurriculumLink id={postulation.curriculum_id} />
            </Table.Cell>

            <Table.Cell className="tabular-nums text-nx-muted">
                {formatDate(postulation.updated_at)}
            </Table.Cell>

            <Table.Cell>
                <ActionsList postulation={postulation} onEdit={onEdit} onDelete={onDelete} />
            </Table.Cell>
        </Table.Row>
    ));
};

export default function PostulationTable({ postulations, loading, onEdit, onDelete }: PostulationListProps) {
    return (
        <Table
            aria-busy={loading}
            className="hidden w-full overflow-hidden rounded-xl border border-nx-line bg-nx-surface shadow-none md:block [&_th]:border-b [&_th]:border-nx-line [&_th]:bg-nx-subtle [&_th]:px-6 [&_th]:py-4 [&_th]:text-left [&_th]:text-xs [&_th]:font-medium [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-nx-muted [&_td]:whitespace-nowrap [&_td]:border-b [&_td]:border-nx-line [&_td]:px-6 [&_td]:py-6 [&_td]:text-sm [&_tr:last-child_td]:border-b-0"
        >
            <Table.ScrollContainer>
                <Table.Content aria-label="Mis postulaciones" className="min-w-[600px]">
                    <Table.Header>
                        {COLUMNS.map((column, index) => (
                            <Table.Column key={column} isRowHeader={index === 0}>
                                {column}
                            </Table.Column>
                        ))}
                    </Table.Header>

                    <Table.Body>
                        {loading ? renderSkeletonRows() : renderPostulationRows({ postulations, onEdit, onDelete })}
                    </Table.Body>
                </Table.Content>
            </Table.ScrollContainer>
        </Table>
    );
}
