"use client";

import { Modal, Button, Form } from "@heroui/react";

import { useUpdateFormPostulation } from "@/app/features/postulations/hooks/useUpdateFormPostulation";
import PostulationFields from "@/app/features/postulations/components/postulations/PostulationFields";
import StatusHistory from "@/app/features/postulations/components/postulations/StatusHistory";
import InterviewsSection from "@/app/features/interviews/components/InterviewsSection";

import type { UpdateFormPostulationProps } from "@/app/features/postulations/postulations.type";
export default function UpdateFormPostulation({ postulation, onUpdated, onClose }: UpdateFormPostulationProps) {
    const { onSubmit, form, file, setFile } = useUpdateFormPostulation({ postulation, onUpdated, onClose })
    const { control, formState: { errors, isSubmitting } } = form;

    return (
        <Modal isOpen onOpenChange={(open) => { if (!open) onClose(); }}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[640px]">
                        <Modal.CloseTrigger />
                        <Modal.Header className="mb-5">
                            <Modal.Heading>Editar postulación</Modal.Heading>
                        </Modal.Header>

                        <Form onSubmit={onSubmit} validationBehavior="aria" className="flex min-h-0 flex-col gap-4">
                            <Modal.Body className="flex flex-col gap-4">
                                {errors.root && <p role="alert" className="text-red-700 dark:text-red-400 text-sm">{errors.root.message}</p>}

                                <PostulationFields control={control} file={file} onFileChange={setFile} />

                                <InterviewsSection
                                    applicationId={postulation.id}
                                    title={[postulation.position, postulation.company].filter(Boolean).join(" · ")}
                                />

                                <StatusHistory id={postulation.id} />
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
    );
}
