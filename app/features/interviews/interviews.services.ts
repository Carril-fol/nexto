import { api } from "@/app/lib/api";
import { INTERVIEW_PREFIX } from "@/app/features/interviews/interviews.constants";

import type { CreateInterviewParams, InterviewStatus, UpdateInterviewParams } from "@/app/features/interviews/interviews.type";

export type Interview = {
    id: string;
    application_id: string;
    status: InterviewStatus;
    scheduled_at: string;
    created_at: string;
    updated_at: string;
};

export type InterviewWithApplication = Interview & {
    position: string;
    company: string | null;
};

// Every interview of the user, oldest first
export async function getAllInterviews(): Promise<InterviewWithApplication[]> {
    const response = await api.get<InterviewWithApplication[]>(`${INTERVIEW_PREFIX}/`);
    return response.data;
}

// Soonest first
export async function getInterviews(applicationId: string): Promise<Interview[]> {
    const response = await api.get<Interview[]>(`${INTERVIEW_PREFIX}/application/${applicationId}`);
    return response.data;
}

export async function createInterview(data: CreateInterviewParams): Promise<void> {
    await api.post(`${INTERVIEW_PREFIX}/`, data);
}

export async function updateInterview({ id, data }: UpdateInterviewParams): Promise<void> {
    await api.patch(`${INTERVIEW_PREFIX}/${id}`, data);
}

export async function deleteInterview(id: string): Promise<void> {
    await api.delete(`${INTERVIEW_PREFIX}/${id}`);
}
