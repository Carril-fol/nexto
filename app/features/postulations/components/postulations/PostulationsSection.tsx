"use client";

import { Pagination } from "@heroui/react";

import { usePostulations } from "@/app/features/postulations/hooks/usePostulations";
import { useBoard } from "@/app/features/postulations/hooks/useBoard";
import { ALL_STATUS } from "@/app/features/postulations/postulations.constants";

import PostulationsHeader from "@/app/features/postulations/components/postulations/PostulationsHeader";
import PostulationTable from "@/app/features/postulations/components/postulations/PostulationTable";
import PostulationCards from "@/app/features/postulations/components/postulations/PostulationCards";
import KanbanBoard from "@/app/features/postulations/components/kanban/KanbanBoard";

import UpdateFormPostulation from "@/app/features/postulations/components/postulations/forms/UpdateFormPostulation";
import DeleteFormPostulation from "@/app/features/postulations/components/postulations/forms/DeleteFormPostulation";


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
        term,
        view,
        setView,
    } = usePostulations();

    const isBoard = view === "board";
    const { moving, moveError, register, move, reloadBoard } = useBoard();
    const boardFilters = { q: term, priority: priority === ALL_STATUS ? undefined : priority, sort };
    // The board shows every status, so its export does too
    const exportFilters = isBoard ? boardFilters : { ...boardFilters, status: status === ALL_STATUS ? undefined : status };
    // Creating, editing or deleting refreshes whichever view is on screen
    const reload = isBoard ? reloadBoard : loadPostulations;

    return (
        <div className="flex flex-col gap-6">
            <PostulationsHeader
                loading={!isBoard && loading}
                search={search}
                status={status}
                onStatusChange={changeStatus}
                priority={priority}
                onPriorityChange={changePriority}
                sort={sort}
                onSortChange={changeSort}
                loadPostulations={reload}
                view={view}
                onViewChange={setView}
                exportFilters={exportFilters}
            />

            {isBoard ? (
                <>
                    {moveError && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{moveError}</p>}
                    <KanbanBoard
                        filters={boardFilters}
                        moving={moving}
                        register={register}
                        onMove={move}
                        onEdit={setEditing}
                        onDelete={setDeleting}
                    />
                </>
            ) : (
                <>
                    {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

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
                </>
            )}

            {editing && (
                <UpdateFormPostulation
                    key={editing.id}
                    postulation={editing}
                    onUpdated={reload}
                    onClose={() => setEditing(null)}
                />
            )}

            {deleting && (
                <DeleteFormPostulation
                    key={deleting.id}
                    postulation={deleting}
                    onDeleted={isBoard ? reloadBoard : handleDeleted}
                    onClose={() => setDeleting(null)}
                />
            )}

            {!isBoard && !loading && totalPages > 1 && (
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
