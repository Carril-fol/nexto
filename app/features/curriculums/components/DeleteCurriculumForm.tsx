"use client";

import { useState } from "react";
import { Modal, Button } from "@heroui/react";

import { Curriculum, deleteCurriculum } from "@/app/features/curriculums/curriculums.services";

type Props = {
    curriculum: Curriculum;
    onDeleted: () => void;
    onClose: () => void;
};

export default function DeleteCurriculumForm({ curriculum, onDeleted, onClose }: Props) {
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
                            {error && <p className="text-red-500 text-sm">{error}</p>}
                            <p className="text-sm">
                                ¿Estás seguro que querés eliminar <strong>{curriculum.name}</strong>?
                            </p>
                            <p className="text-sm text-gray-500">
                                El archivo se borra definitivamente y no se puede recuperar.
                            </p>
                        </Modal.Body>

                        <Modal.Footer className="flex gap-2">
                            <Button variant="secondary" className="flex-1 bg-white border border-black text-black rounded-md" slot="close">
                                Cancelar
                            </Button>
                            <Button onPress={onConfirm} isDisabled={isSubmitting} className="flex-1 bg-red-600 rounded-md text-white">
                                {isSubmitting ? "Eliminando..." : "Eliminar"}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
