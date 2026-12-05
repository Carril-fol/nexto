"use client";

import { Pagination } from "@heroui/react";

import { usePostulations } from "@/app/features/postulations/hooks/usePostulations";

import PostulationsHeader from "@/app/features/postulations/components/PostulationsHeader";
import PostulationTable from "@/app/features/postulations/components/PostulationTable";
import PostulationCards from "@/app/features/postulations/components/PostulationCards";

import UpdateFormPostulation from "@/app/features/postulations/components/forms/UpdateFormPostulation";
import DeleteFormPostulation from "@/app/features/postulations/components/forms/DeleteFormPostulation";


export default function PostulationsSection() {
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
        handleDeleted,
        search,
        status,
        changeStatus,
        priority,
        changePriority,
        sort,
        changeSort,
        setPage,
    } = usePostulations();

    return (
        <div className="flex flex-col gap-6">
            <PostulationsHeader
                loading={loading}
                search={search}
                status={status}
                onStatusChange={changeStatus}
                priority={priority}
                onPriorityChange={changePriority}
                sort={sort}
                onSortChange={changeSort}
                loadPostulations={loadPostulations}
            />

            {error && <p className="text-sm text-red-500">{error}</p>}

            <PostulationTable
                postulations={postulations}
                loading={loading}
                onEdit={setEditing}
                onDelete={setDeleting}
            />

            {/* The table is md+ only; these cards are its small-screen version */}
            <PostulationCards
                postulations={postulations}
                loading={loading}
                onEdit={setEditing}
                onDelete={setDeleting}
            />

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
                    onDeleted={handleDeleted}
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
