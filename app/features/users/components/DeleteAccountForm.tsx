"use client";

import { Modal, Button } from "@heroui/react";

import { useDeleteAccount } from "@/app/features/users/hooks/useDeleteAccount";

type Props = {
    onClose: () => void;
};

export default function DeleteAccountForm({ onClose }: Props) {
    const { error, onConfirm, isSubmitting } = useDeleteAccount();

    return (
        <Modal isOpen onOpenChange={(open) => { if (!open && !isSubmitting) onClose(); }}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[420px]">
                        <Modal.CloseTrigger />
                        <Modal.Header className="mb-5">
                            <Modal.Heading>Eliminar cuenta</Modal.Heading>
                        </Modal.Header>

                        <Modal.Body className="flex flex-col gap-3">
                            {error && <p role="alert" className="text-red-700 dark:text-red-400 text-sm">{error}</p>}
                            <p className="text-sm">
                                ¿Estás seguro que querés eliminar tu cuenta?
                            </p>
                            <p className="text-sm text-nx-muted">
                                Se van a borrar <strong>todas tus postulaciones y curriculums</strong>. Esta acción no se puede deshacer.
                            </p>
                        </Modal.Body>

                        <Modal.Footer className="flex gap-2">
                            <Button variant="secondary" className="btn-cancel flex-1" slot="close" isDisabled={isSubmitting}>
                                Cancelar
                            </Button>
                            <Button onPress={onConfirm} isDisabled={isSubmitting} className="btn-danger flex-1">
                                {isSubmitting ? "Eliminando..." : "Eliminar cuenta"}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
