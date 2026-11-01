"use client";

import { useState } from "react";
import { Modal, Button, Form } from "@heroui/react";
import PostulationFields from "./PostulationFields";
import { useCreateFormPostulation } from "../hooks/useCreateFormPostulation";

export default function CreateFormPostulation({ onCreated }: { onCreated: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const { onSubmit, form } = useCreateFormPostulation(() => {
        setIsOpen(false);
        onCreated();
    });
    const { control, formState: { errors, isSubmitting } } = form;

    return (
        <>
            <Button className="bg-black rounded-md p-5" onPress={() => setIsOpen(true)}>
                Nueva postulación
            </Button>

            <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[420px]">
                            <Modal.CloseTrigger />
                            <Modal.Header className="mb-5">
                                <Modal.Heading>Nueva postulación</Modal.Heading>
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
        </>
    );
}
