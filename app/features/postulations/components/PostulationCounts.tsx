import CardCount from "@/app/features/postulations/components/CardCount";
import { useCountPostulations } from "@/app/features/postulations/hooks/useCountPostulations";
import { STATUS_KEYS } from "@/app/features/postulations/postulations.constants";

export default function PostulationCounts() {
    const { counts } = useCountPostulations();

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STATUS_KEYS.map((status) => (
                <CardCount key={status} status={status} count={counts?.[status]} />
            ))}
        </div>
    );
}
