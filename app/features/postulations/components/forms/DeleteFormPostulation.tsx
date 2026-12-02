"use client";

import { Modal, Button } from "@heroui/react";

import { Postulation } from "@/app/features/postulations/postulations.schema";
import { useDeleteFormPostulation } from "@/app/features/postulations/hooks/useDeleteFormPostulation";

type Props = {
    postulation: Postulation;
    onDeleted: () => void;
    onClose: () => void;
};

export default function DeleteFormPostulation({ postulation, onDeleted, onClose }: Props) {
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
                            {error && <p className="text-red-500 text-sm">{error}</p>}
                            <p className="text-sm">
                                ¿Estás seguro que querés eliminar la postulación a <strong>{postulation.position}</strong> en <strong>{postulation.company}</strong>?
                            </p>
                            <p className="text-sm text-gray-500">
                                Tranquilo, todavía vas a poder ver tus postulaciones eliminadas desde el historial.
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
