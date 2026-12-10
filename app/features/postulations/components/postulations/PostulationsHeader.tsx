import { Button, Input, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { List, RefreshCw, Search, SquareKanban } from "lucide-react";

import { PRIORITY_FILTER_OPTIONS, SORT_OPTIONS, STATUS_FILTER_OPTIONS } from "@/app/features/postulations/postulations.constants";

import ExportPostulationsButton from "@/app/features/postulations/components/postulations/ExportPostulationsButton";
import CreateFormPostulation from "@/app/features/postulations/components/postulations/forms/CreateFormPostulation";

import FilterSelect from "@/app/components/FilterSelect";
import type { PostulationSort, PostulationsHeaderProps, PostulationsView, PriorityFilter, StatusFilter } from "@/app/features/postulations/postulations.type";

// A minimum width makes filters wrap to the next line on phones instead of squeezing their text
const FILTER_CLASS = "min-w-40 flex-1 sm:w-44 sm:flex-none";

export default function PostulationsHeader({ loading, search, status, onStatusChange, priority, onPriorityChange, sort, onSortChange, loadPostulations, view, onViewChange, exportFilters }: PostulationsHeaderProps) {
    return (
        <header className="flex flex-col gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium uppercase tracking-widest text-violet-700 dark:text-violet-400">Seguimiento</span>
                    <h2 className="text-xl font-semibold">Mis postulaciones</h2>
                    <p className="text-sm text-nx-muted">Organizá y seguí el progreso de tus oportunidades.</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <ExportPostulationsButton filters={exportFilters} />
                    <CreateFormPostulation onCreated={loadPostulations} />
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <ToggleButtonGroup
                    aria-label="Vista de postulaciones"
                    selectionMode="single"
                    disallowEmptySelection
                    selectedKeys={[view]}
                    onSelectionChange={(keys) => {
                        const [next] = keys;
                        if (next) onViewChange(next as PostulationsView);
                    }}
                >
                    <ToggleButton id="list" isIconOnly aria-label="Vista de lista">
                        <List className="size-4" />
                    </ToggleButton>
                    <ToggleButton id="board" isIconOnly aria-label="Vista de tablero">
                        <SquareKanban className="size-4" />
                    </ToggleButton>
                </ToggleButtonGroup>

                {/* On the board every status is a column, so the status filter would hide columns */}
                {view === "list" && (
                    <FilterSelect<StatusFilter>
                        label="Filtrar por estado"
                        className={FILTER_CLASS}
                        value={status}
                        options={STATUS_FILTER_OPTIONS as { id: StatusFilter; label: string }[]}
                        onChange={onStatusChange}
                    />
                )}

                <FilterSelect<PriorityFilter>
                    label="Filtrar por prioridad"
                    className={FILTER_CLASS}
                    value={priority}
                    options={PRIORITY_FILTER_OPTIONS as { id: PriorityFilter; label: string }[]}
                    onChange={onPriorityChange}
                />

                <FilterSelect<PostulationSort>
                    label="Ordenar postulaciones"
                    className={FILTER_CLASS}
                    value={sort}
                    options={SORT_OPTIONS}
                    onChange={onSortChange}
                />

                <form
                    className="relative min-w-48 flex-1"
                    onSubmit={(e) => {
                        e.preventDefault();
                        search(String(new FormData(e.currentTarget).get("term") ?? ""));
                    }}
                >
                    <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-nx-muted" />
                    <Input name="term" type="search" aria-label="Buscar postulaciones" placeholder="Buscar..." className="w-full pl-9" />
                </form>

                <Button
                    isIconOnly
                    aria-label="Refrescar postulaciones"
                    variant="secondary"
                    className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out"
                    isDisabled={loading}
                    onPress={loadPostulations}
                >
                    <RefreshCw className="size-4" />
                </Button>
            </div>
        </header>
    )
}