"use client";

import { useState } from "react";
import { Modal, Button, Form } from "@heroui/react";
import { Plus } from "lucide-react";

import { useCreateFormPostulation } from "@/app/features/postulations/hooks/useCreateFormPostulation";
import PostulationFields from "@/app/features/postulations/components/postulations/PostulationFields";

export default function CreateFormPostulation({ onCreated }: { onCreated: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const { onSubmit, form, file, setFile } = useCreateFormPostulation(() => {
        setIsOpen(false);
        onCreated();
    });
    const { control, formState: { errors, isSubmitting } } = form;

    return (
        <>
            <Button className="btn-primary p-5" onPress={() => setIsOpen(true)}>
                <Plus aria-hidden className="size-4" />
                Nueva postulación
            </Button>

            <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[640px]">
                            <Modal.CloseTrigger />
                            <Modal.Header className="mb-5">
                                <Modal.Heading>Nueva postulación</Modal.Heading>
                            </Modal.Header>

                            <Form onSubmit={onSubmit} validationBehavior="aria" className="flex min-h-0 flex-col gap-4">
                                <Modal.Body className="flex flex-col gap-4">
                                    {errors.root && <p role="alert" className="text-red-700 dark:text-red-400 text-sm">{errors.root.message}</p>}

                                    <PostulationFields control={control} file={file} onFileChange={setFile} />
                                </Modal.Body>

                                <Modal.Footer className="flex gap-2">
                                    <Button variant="secondary" className="btn-cancel flex-1" slot="close">
                                        Cancelar
                                    </Button>
                                    <Button type="submit" isDisabled={isSubmitting} className="btn-primary flex-1">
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
