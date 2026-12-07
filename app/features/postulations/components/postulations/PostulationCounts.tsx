import CardCount from "@/app/features/postulations/components/postulations/CardCount";
import { useCountPostulations } from "@/app/features/postulations/hooks/useCountPostulations";
import { STATUS_KEYS } from "@/app/features/postulations/postulations.constants";

export default function PostulationCounts() {
    const { counts } = useCountPostulations();

    return (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {STATUS_KEYS.map((status) => (
                // The API omits states with no postulations: once loaded, missing means 0
                <CardCount key={status} status={status} count={counts ? (counts[status] ?? 0) : undefined} />
            ))}
        </div>
    );
}
