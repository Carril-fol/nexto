"use client";

import { useState } from "react";
import { Modal, Button } from "@heroui/react";

import { deleteCurriculum } from "@/app/features/curriculums/curriculums.services";

import type { DeleteCurriculumFormProps } from "@/app/features/curriculums/curriculums.type";
export default function DeleteCurriculumForm({ curriculum, onDeleted, onClose }: DeleteCurriculumFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onConfirm = async () => {
        if (isSubmitting) return;
        setError(null);
        setIsSubmitting(true);
        try {
            await deleteCurriculum(curriculum.id);
            onClose();
            onDeleted();
        } catch {
            setError("No se pudo eliminar el curriculum.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen onOpenChange={(open) => { if (!open) onClose(); }}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[420px]">
                        <Modal.CloseTrigger />
                        <Modal.Header className="mb-5">
                            <Modal.Heading>Eliminar curriculum</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-3">
                            {error && <p role="alert" className="text-red-700 dark:text-red-400 text-sm">{error}</p>}
                            <p className="text-sm">
                                ¿Estás seguro que querés eliminar <strong>{curriculum.name}</strong>?
                            </p>
                            <p className="text-sm text-nx-muted">
                                El archivo se borra definitivamente y no se puede recuperar.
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
