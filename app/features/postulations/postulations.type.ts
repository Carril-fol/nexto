import type { Control } from "react-hook-form";
import type * as z from "zod";

import type { ALL_STATUS, SORT_OPTIONS, STATUS } from "@/app/features/postulations/postulations.constants";
import type {
    CreatePostulationSchema,
    Postulation,
    PostulationSchema,
    UpdatePostulationSchema,
} from "@/app/features/postulations/postulations.schema";

export type PostulationStatus = keyof typeof STATUS;

export type PostulationsView = "list" | "board";

export type PostulationSort = (typeof SORT_OPTIONS)[number]["id"];

export type StatusFilter = PostulationStatus | typeof ALL_STATUS;

export type PostulationPriority = NonNullable<Postulation["priority"]>;

export type PriorityFilter = PostulationPriority | typeof ALL_STATUS;

// Services

export type GetPostulationsParams = {
    limit: number;
    offset: number;
    q?: string;
    status?: PostulationStatus;
    priority?: PostulationPriority;
    sort?: PostulationSort;
};

export type BoardFilters = Omit<GetPostulationsParams, "limit" | "offset" | "status">;

export type ExportPostulationsParams = Omit<GetPostulationsParams, "limit" | "offset">;

// The form's statuses: every board column except "deleted"
export type BoardColumn = Postulation["status"];

export type UpdatePostulationParams = {
    id: string;
    data: Partial<UpdatePostulationSchema>;
};

// Hooks

export type UseDeleteFormPostulationParams = {
    id: string;
    onDeleted: () => void;
    onClose: () => void;
};

export type UseUpdateFormPostulationParams = {
    postulation: Postulation;
    onUpdated: () => void;
    onClose: () => void;
};

// Components

export type CardCountProps = {
    status: PostulationStatus;
    count?: number;
};

// Shared by the table (md+) and its small-screen cards
export type PostulationListProps = {
    postulations: Postulation[];
    loading: boolean;
    onEdit: (postulation: Postulation) => void;
    onDelete: (postulation: Postulation) => void;
};

export type PostulationRowsProps = Omit<PostulationListProps, "loading">;

export type ActionsListProps = Pick<PostulationListProps, "onEdit" | "onDelete"> & {
    postulation: Postulation;
};

export type PostulationFieldsProps = {
    control: Control<z.input<typeof PostulationSchema>, unknown, CreatePostulationSchema>;
    file: File | null;
    onFileChange: (file: File | null) => void;
};

export type PostulationsHeaderProps = {
    loading: boolean;
    search: (term: string) => void;
    status: StatusFilter;
    onStatusChange: (status: StatusFilter) => void;
    priority: PriorityFilter;
    onPriorityChange: (priority: PriorityFilter) => void;
    sort: PostulationSort;
    onSortChange: (sort: PostulationSort) => void;
    loadPostulations: () => void;
    view: PostulationsView;
    onViewChange: (view: PostulationsView) => void;
    exportFilters: ExportPostulationsParams;
};

export type ExportPostulationsButtonProps = {
    filters: ExportPostulationsParams;
};

export type KanbanBoardProps = Pick<PostulationListProps, "onEdit" | "onDelete"> & {
    filters: BoardFilters;
    // Postulations mid-move, already shown in their new column
    moving: Record<string, Postulation>;
    register: (status: BoardColumn, reload: () => Promise<unknown>) => () => void;
    onMove: (postulation: Postulation, status: BoardColumn) => void;
};

export type DeleteFormPostulationProps = {
    postulation: Postulation;
    onDeleted: () => void;
    onClose: () => void;
};

export type UpdateFormPostulationProps = UseUpdateFormPostulationParams;

export type KanbanCardProps = Pick<KanbanBoardProps, "onMove" | "onEdit" | "onDelete"> & {
    postulation: Postulation;
    overlay?: boolean;
};

export type KanbanMoveMenuProps = Pick<KanbanCardProps, "postulation" | "onMove">;

export type KanbanColumnProps = Pick<KanbanBoardProps, "filters" | "moving" | "register"> & {
    status: BoardColumn;
    cardHandlers: Pick<KanbanBoardProps, "onMove" | "onEdit" | "onDelete">;
};
