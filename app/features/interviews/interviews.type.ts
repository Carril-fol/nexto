import type { INTERVIEW_STATUS } from "@/app/features/interviews/interviews.constants";
import type { Interview } from "@/app/features/interviews/interviews.services";

export type InterviewStatus = keyof typeof INTERVIEW_STATUS;

// Services

export type CreateInterviewParams = {
    application_id: string;
    scheduled_at: string;
};

export type UpdateInterviewParams = {
    id: string;
    data: { status?: InterviewStatus; scheduled_at?: string };
};

// Components

export type InterviewRowProps = {
    interview: Interview;
    // The postulation it belongs to; left out inside that postulation's own modal
    subtitle?: string;
    // Postulation shown in the calendar event's title
    eventTitle: string;
    saving: boolean;
    onStatusChange: (id: string, status: InterviewStatus) => void;
    onDelete: (id: string) => void;
};
