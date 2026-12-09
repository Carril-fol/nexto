"use client";

import { Modal, Button } from "@heroui/react";

import { useDeleteFormPostulation } from "@/app/features/postulations/hooks/useDeleteFormPostulation";

import type { DeleteFormPostulationProps } from "@/app/features/postulations/postulations.type";
export default function DeleteFormPostulation({ postulation, onDeleted, onClose }: DeleteFormPostulationProps) {
    const { error, onConfirm, isSubmitting } = useDeleteFormPostulation({ id: postulation.id, onDeleted, onClose });

    return (
        <Modal isOpen onOpenChange={(open) => { if (!open) onClose(); }}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[420px]">
                        <Modal.CloseTrigger />
                        <Modal.Header className="mb-5">
                            <Modal.Heading>Eliminar postulación</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-3">
                            {error && <p role="alert" className="text-red-700 dark:text-red-400 text-sm">{error}</p>}
                            <p className="text-sm">
                                ¿Estás seguro que querés eliminar la postulación a <strong>{postulation.position}</strong> en <strong>{postulation.company}</strong>?
                            </p>
                            <p className="text-sm text-nx-muted">
                                Tranquilo, todavía vas a poder ver tus postulaciones eliminadas desde el historial.
                            </p>
                        </Modal.Body>

                        <Modal.Footer className="flex gap-2">
                            <Button variant="secondary" className="btn-cancel flex-1" slot="close">
                                Cancelar
                            </Button>
                            <Button onPress={onConfirm} isDisabled={isSubmitting} className="btn-danger flex-1">
                                {isSubmitting ? "Eliminando..." : "Eliminar"}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
