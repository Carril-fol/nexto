import { useState } from "react";
import useSWR from "swr";

import {
    createInterview,
    deleteInterview,
    getAllInterviews,
    getInterviews,
    updateInterview,
} from "@/app/features/interviews/interviews.services";

import type { InterviewStatus } from "@/app/features/interviews/interviews.type";

// Status change and delete, shared by the postulation modal and the interviews page
const useInterviewActions = (reload: () => Promise<unknown>) => {
    const [actionError, setActionError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    // Runs one change and reloads the list; any failure shows the given message
    const run = async (action: () => Promise<void>, message: string) => {
        setActionError(null);
        setSaving(true);
        try {
            await action();
            await reload();
            return true;
        } catch {
            setActionError(message);
            return false;
        } finally {
            setSaving(false);
        }
    };

    return {
        run,
        saving,
        actionError,
        changeStatus: (id: string, status: InterviewStatus) =>
            run(() => updateInterview({ id, data: { status } }), "No se pudo actualizar la entrevista."),
        remove: (id: string) => run(() => deleteInterview(id), "No se pudo borrar la entrevista."),
    };
};

export const useInterviews = (applicationId: string) => {
    const { data, error, isLoading, mutate } = useSWR(["interviews", applicationId], () => getInterviews(applicationId));
    const { run, saving, actionError, changeStatus, remove } = useInterviewActions(mutate);

    return {
        interviews: data ?? [],
        loading: isLoading,
        saving,
        error: error ? "No se pudieron cargar las entrevistas." : actionError,
        // datetime-local gives the user's local time; toISOString sends it as UTC with its zone
        add: (localDateTime: string) =>
            run(
                () => createInterview({ application_id: applicationId, scheduled_at: new Date(localDateTime).toISOString() }),
                "No se pudo agregar la entrevista.",
            ),
        changeStatus,
        remove,
    };
};

// Splits by the time of the fetch, not of the render: Next can't prerender a value like Date.now()
const getUpcomingAndPast = async () => {
    const interviews = await getAllInterviews();
    const now = Date.now();
    return {
        upcoming: interviews.filter((interview) => Date.parse(interview.scheduled_at) >= now),
        // Most recent first
        past: interviews.filter((interview) => Date.parse(interview.scheduled_at) < now).reverse(),
    };
};

export const useAllInterviews = () => {
    const { data, error, isLoading, mutate } = useSWR("interviews", getUpcomingAndPast);
    const { saving, actionError, changeStatus, remove } = useInterviewActions(mutate);

    return {
        upcoming: data?.upcoming ?? [],
        past: data?.past ?? [],
        loading: isLoading,
        saving,
        error: error ? "No se pudieron cargar las entrevistas." : actionError,
        changeStatus,
        remove,
    };
};
