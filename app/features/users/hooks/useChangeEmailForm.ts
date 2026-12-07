import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ChangeEmailSchema } from "@/app/features/users/users.schema";
import { UserError, requestEmailChange } from "@/app/features/users/users.services";

const EMPTY = { new_email: "", current_password: "" };

export const useChangeEmailForm = () => {
    const form = useForm({ resolver: zodResolver(ChangeEmailSchema), defaultValues: EMPTY });
    // Where the link went, for the success message
    const [sentTo, setSentTo] = useState<string | null>(null);

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await requestEmailChange(data);
            setSentTo(data.new_email);
            form.reset(EMPTY);
        } catch (err) {
            setSentTo(null);
            form.setError("root", { message: err instanceof UserError ? err.message : "No se pudo enviar el mail." });
        }
    });

    return { form, onSubmit, sentTo };
};
