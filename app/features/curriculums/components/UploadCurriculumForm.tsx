"use client";

import { useState, type FormEvent } from "react";
import { Button, Input, Label, Modal } from "@heroui/react";

import { CurriculumError, curriculumNameFromFile, uploadCurriculum } from "@/app/features/curriculums/curriculums.services";
import CurriculumDropzone from "@/app/features/curriculums/components/CurriculumDropzone";

export default function UploadCurriculumForm({ onUploaded }: { onUploaded: () => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open) {
            setFile(null);
            setName("");
            setError(null);
        }
    };

    const onFileChange = (selected: File | null) => {
        setFile(selected);
        // Suggest the file name, without overwriting one the user already typed
        if (selected && !name) setName(curriculumNameFromFile(selected));
    };

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;
        // Type and size were already checked by the dropzone
        if (!file) return setError("Elegí un archivo PDF.");
        if (!name.trim()) return setError("Poné un nombre para el curriculum.");

        setError(null);
        setIsSubmitting(true);
        try {
            await uploadCurriculum(file, name.trim());
            onOpenChange(false);
            onUploaded();
        } catch (err) {
            setError(err instanceof CurriculumError ? err.message : "No se pudo subir el curriculum.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Button className="bg-violet-700 rounded-md p-5 hover:bg-violet-800" onPress={() => setIsOpen(true)}>
                Subir curriculum
            </Button>

            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[420px]">
                            <Modal.CloseTrigger />
                            <Modal.Header className="mb-5">
                                <Modal.Heading>Subir curriculum</Modal.Heading>
                            </Modal.Header>

                            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                                <Modal.Body className="flex flex-col gap-4">
                                    {error && <p role="alert" className="text-red-500 text-sm">{error}</p>}

                                    <CurriculumDropzone file={file} onChange={onFileChange} />

                                    <div className="flex flex-col gap-1.5">
                                        <Label htmlFor="curriculum-name">Nombre</Label>
                                        <Input
                                            id="curriculum-name"
                                            value={name}
                                            maxLength={200}
                                            placeholder="Ej: CV Backend 2026"
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </Modal.Body>

                                <Modal.Footer className="flex gap-2">
                                    <Button variant="secondary" className="flex-1 bg-white border border-black text-black rounded-md" slot="close">
                                        Cancelar
                                    </Button>
                                    <Button type="submit" isDisabled={isSubmitting} className="flex-1 bg-violet-700 rounded-md hover:bg-violet-800">
                                        {isSubmitting ? "Subiendo..." : "Subir"}
                                    </Button>
                                </Modal.Footer>
                            </form>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>
        </>
    );
}
