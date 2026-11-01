"use client";

import { Modal, Button, Form } from "@heroui/react";

import PostulationFields from "./PostulationFields";
import { Postulation } from "@/app/features/postulations/postulations.schema";
import { useUpdateFormPostulation } from "@/app/features/postulations/hooks/useUpdateFormPostulation";

type Props = {
    postulation: Postulation;
    onUpdated: () => void;
    onClose: () => void;
};

export default function UpdateFormPostulation({ postulation, onUpdated, onClose }: Props) {
    const { onSubmit, form } = useUpdateFormPostulation({ postulation, onUpdated, onClose })
    const { control, formState: { errors, isSubmitting } } = form;

    return (
        <Modal isOpen onOpenChange={(open) => { if (!open) onClose(); }}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[420px]">
                        <Modal.CloseTrigger />
                        <Modal.Header className="mb-5">
                            <Modal.Heading>Editar postulación</Modal.Heading>
                        </Modal.Header>

                        <Form onSubmit={onSubmit} validationBehavior="aria" className="flex flex-col gap-4">
                            <Modal.Body className="flex flex-col gap-4">
                                {errors.root && <p role="alert" className="text-red-500 text-sm">{errors.root.message}</p>}

                                <PostulationFields control={control} />
                            </Modal.Body>

                            <Modal.Footer className="flex gap-2">
                                <Button variant="secondary" className="flex-1 bg-white border border-black text-black rounded-md" slot="close">
                                    Cancelar
                                </Button>
                                <Button type="submit" isDisabled={isSubmitting} className="flex-1 bg-black rounded-md">
                                    {isSubmitting ? "Guardando..." : "Guardar"}
                                </Button>
                            </Modal.Footer>
                        </Form>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
