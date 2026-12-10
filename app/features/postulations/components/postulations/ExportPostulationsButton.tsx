"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FileSpreadsheet } from "lucide-react";

import { exportPostulations } from "@/app/features/postulations/postulations.services";

import type { ExportPostulationsButtonProps } from "@/app/features/postulations/postulations.type";

export default function ExportPostulationsButton({ filters }: ExportPostulationsButtonProps) {
    const [exporting, setExporting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleExport() {
        setExporting(true);
        setError(null);
        try {
            const blob = await exportPostulations(filters);
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "postulaciones.xlsx";
            link.click();
            URL.revokeObjectURL(url);
        } catch {
            setError("No se pudo exportar. Probá de nuevo.");
        } finally {
            setExporting(false);
        }
    }

    return (
        <>
            <Button
                variant="secondary"
                className="bg-nx-surface text-nx-text border rounded-md hover:bg-nx-hover transition duration-120 ease-out"
                isDisabled={exporting}
                onPress={handleExport}
            >
                <FileSpreadsheet aria-hidden className="size-4" />
                {exporting ? "Exportando..." : "Exportar a Excel"}
            </Button>
            {error && <p role="alert" className="w-full text-sm text-red-700 dark:text-red-400">{error}</p>}
        </>
    );
}
