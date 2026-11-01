
"use client";

import Link from "next/link";
import { Button, Pagination, Skeleton, Table, Chip } from "@heroui/react";
import { Pencil, RefreshCw, Trash2 } from "lucide-react";

import { STATUS } from "@/app/features/postulations/postulations.constants";
import { useTablePostulations } from "@/app/features/postulations/hooks/useTablePostulations";

import CreateFormPostulation from "@/app/features/postulations/components/CreateFormPostulation";
import UpdateFormPostulation from "@/app/features/postulations/components/UpdateFormPostulation";
import DeleteFormPostulation from "@/app/features/postulations/components/DeleteFormPostulation";

const formatDate = (date?: string) =>
    date
        ? new Date(date).toLocaleDateString("es-AR", {
            day: "numeric",
            month: "short",
        })
        : "—";

const COLUMNS = [
    "Posición",
    "Empresa",
    "Descripción",
    "Estado",
    "Link",
    "Creación",
    "Actualización",
    "Acciones",
];

export default function TablePostulations() {
    const {
        postulations,
        editing,
        setEditing,
        deleting,
        setDeleting,
        error,
        loading,
        totalPages,
        page,
        loadPostulations,
        setPage,
    } = useTablePostulations();

    const renderSkeleton = () =>
        [1, 2, 3].map((row) => (
            <Table.Row key={row}>
                {COLUMNS.map((column) => (
                    <Table.Cell key={column}>
                        <Skeleton className="h-4 w-20 rounded" />
                    </Table.Cell>
                ))}
            </Table.Row>
        ));

    const renderPostulations = () =>
        postulations.map((postulation) => (
            <Table.Row key={postulation.id}>
                <Table.Cell className="font-medium">{postulation.position}</Table.Cell>
                <Table.Cell className="text-nx-muted">{postulation.company}</Table.Cell>
                <Table.Cell className="text-nx-muted">{postulation.description}</Table.Cell>

                <Table.Cell>
                    <Chip>{STATUS[postulation.status][0]}</Chip>
                </Table.Cell>

                <Table.Cell>
                    <Link
                        href={postulation.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-nx-muted underline-offset-4 hover:underline"
                    >
                        Ver oferta ↗
                    </Link>
                </Table.Cell>

                <Table.Cell className="tabular-nums text-nx-muted">
                    {formatDate(postulation.created_at)}
                </Table.Cell>

                <Table.Cell className="tabular-nums text-nx-muted">
                    {formatDate(postulation.updated_at)}
                </Table.Cell>

                <Table.Cell>
                    <div className="flex gap-2">
                        <Button
                            isIconOnly
                            aria-label={`Editar ${postulation.position}`}
                            variant="secondary"
                            className="bg-white text-black border rounded-md hover:bg-gray-200 transition duration-120 ease-out"
                            onPress={() => setEditing(postulation)}
                        >
                            <Pencil className="size-4" />
                        </Button>

                        <Button
                            isIconOnly
                            aria-label={`Borrar ${postulation.position}`}
                            variant="secondary"
                            className="bg-white text-black border rounded-md hover:bg-gray-200 transition duration-120 ease-out"
                            onPress={() => setDeleting(postulation)}
                        >
                            <Trash2 className="size-4" />
                        </Button>
                    </div>
                </Table.Cell>
            </Table.Row>
        ));

    return (
        <div className="flex flex-col gap-4">
            <header className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Mis postulaciones</h2>

                <div className="flex items-center gap-5">
                    <Button
                        isIconOnly
                        aria-label="Refrescar postulaciones"
                        variant="secondary"
                        className="bg-white text-black border rounded-md hover:bg-gray-200 transition duration-120 ease-out"
                        isDisabled={loading}
                        onPress={loadPostulations}
                    >
                        <RefreshCw className="size-4" />
                    </Button>

                    <CreateFormPostulation onCreated={loadPostulations} />
                </div>
            </header>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Table
                aria-busy={loading}
                className="w-full bg-transparent shadow-none [&_th]:bg-transparent [&_th]:border-b [&_th]:border-nx-line [&_th]:px-3 [&_th]:py-3 [&_th]:text-left [&_th]:text-xs [&_th]:font-medium [&_th]:text-nx-muted [&_td]:whitespace-nowrap [&_td]:border-b [&_td]:border-nx-line [&_td]:px-3 [&_td]:py-4 [&_td]:text-sm [&_tr:last-child_td]:border-b-0"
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
                            {loading
                                ? renderSkeleton()
                                : postulations.length
                                    ? renderPostulations()
                                    : (
                                        <Table.Row>
                                            <Table.Cell className="text-nx-muted">
                                                No hay postulaciones por el momento
                                            </Table.Cell>
                                            {COLUMNS.slice(1).map((column) => (
                                                <Table.Cell key={column} />
                                            ))}
                                        </Table.Row>
                                    )}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>

            {editing && (
                <UpdateFormPostulation
                    key={editing.id}
                    postulation={editing}
                    onUpdated={loadPostulations}
                    onClose={() => setEditing(null)}
                />
            )}

            {deleting && (
                <DeleteFormPostulation
                    key={deleting.id}
                    postulation={deleting}
                    onDeleted={loadPostulations}
                    onClose={() => setDeleting(null)}
                />
            )}

            {!loading && totalPages > 1 && (
                <Pagination className="justify-end">
                    <Pagination.Content className="flex-wrap">
                        <Pagination.Item>
                            <Pagination.Previous
                                isDisabled={page === 1}
                                onPress={() => setPage(page - 1)}
                            >
                                <Pagination.PreviousIcon />
                                Anterior
                            </Pagination.Previous>
                        </Pagination.Item>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                            <Pagination.Item key={p}>
                                <Pagination.Link
                                    isActive={p === page}
                                    onPress={() => setPage(p)}
                                >
                                    {p}
                                </Pagination.Link>
                            </Pagination.Item>
                        ))}

                        <Pagination.Item>
                            <Pagination.Next
                                isDisabled={page === totalPages}
                                onPress={() => setPage(page + 1)}
                            >
                                Siguiente
                                <Pagination.NextIcon />
                            </Pagination.Next>
                        </Pagination.Item>
                    </Pagination.Content>
                </Pagination>
            )}
        </div>
    );
}
