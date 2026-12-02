import { Button, Input } from "@heroui/react";
import { RefreshCw } from "lucide-react";

import CreateFormPostulation from "@/app/features/postulations/components/forms/CreateFormPostulation";

type PostulationsHeaderProps = {
    loading: boolean;
    search: (term: string) => void;
    loadPostulations: () => void;
};

export default function PostulationsHeader({ loading, search, loadPostulations }: PostulationsHeaderProps) {
    return (
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-2">
            <h2 className="text-lg font-semibold">Mis postulaciones</h2>

            <div className="flex items-center gap-3 sm:gap-5">
                <form
                    className="min-w-0 flex-1"
                    onSubmit={(e) => {
                        e.preventDefault();
                        search(String(new FormData(e.currentTarget).get("term") ?? ""));
                    }}
                >
                    <Input name="term" type="search" aria-label="Buscar postulaciones" placeholder="Buscar..." className="w-full" />
                </form>

                <Button
                    isIconOnly
                    aria-label="Refrescar postulaciones"
                    variant="secondary"
                    className="bg-white text-black border rounded-md hover:bg-gray-200 transition duration-120 ease-out"
                    isDisabled={loading}
                    onPress={loadPostulations}
                >
                    <RefreshCw className="size-4" />
                </Button>

                <CreateFormPostulation onCreated={loadPostulations} />
            </div>
        </header>
    )
}