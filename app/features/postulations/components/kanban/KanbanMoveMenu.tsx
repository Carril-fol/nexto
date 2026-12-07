import { Button, Dropdown, Label } from "@heroui/react";
import { ArrowRightLeft } from "lucide-react";

import { BOARD_COLUMNS, STATUS } from "@/app/features/postulations/postulations.constants";

import type { BoardColumn, KanbanMoveMenuProps } from "@/app/features/postulations/postulations.type";

// Same move without dragging, for whoever can't or doesn't want to drag
export default function KanbanMoveMenu({ postulation, onMove }: KanbanMoveMenuProps) {
    return (
        <Dropdown>
            <Button
                isIconOnly
                aria-label={`Mover ${postulation.position} a otro estado`}
                variant="secondary"
                className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out"
            >
                <ArrowRightLeft className="size-4" />
            </Button>
            <Dropdown.Popover>
                <Dropdown.Menu onAction={(key) => onMove(postulation, key as BoardColumn)}>
                    {BOARD_COLUMNS.filter((status) => status !== postulation.status).map((status) => (
                        <Dropdown.Item key={status} id={status} textValue={STATUS[status]}>
                            <Label>Mover a {STATUS[status]}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
