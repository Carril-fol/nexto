import { STATUS, STATUS_STYLES } from "@/app/features/postulations/postulations.constants";
import { formatDate } from "@/app/features/postulations/postulations.utils";
import { usePostulationHistory } from "@/app/features/postulations/hooks/usePostulationHistory";

export default function StatusHistory({ id }: { id: string }) {
    const { history, error, loading } = usePostulationHistory(id);

    return (
        <section className="flex flex-col gap-3">
            <h3 className="field-label">Historial de estados</h3>

            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}
            {loading && <p className="text-sm text-nx-muted">Cargando...</p>}

            <ol className="flex flex-col gap-3 border-l border-nx-line pl-4">
                {history.map((change) => (
                    <li key={change.changed_at} className="relative flex items-center justify-between gap-4 text-sm">
                        <span aria-hidden className={`absolute -left-[21px] size-2.5 rounded-full ${STATUS_STYLES[change.status].dot}`} />
                        <span className={`font-medium ${STATUS_STYLES[change.status].text}`}>{STATUS[change.status]}</span>
                        <time dateTime={change.changed_at} className="tabular-nums text-nx-muted">
                            {formatDate(change.changed_at)}
                        </time>
                    </li>
                ))}
            </ol>
        </section>
    );
}
