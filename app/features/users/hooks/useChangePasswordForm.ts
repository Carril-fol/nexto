import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ChangePasswordSchema } from "@/app/features/users/users.schema";
import { UserError, changePassword } from "@/app/features/users/users.services";

const EMPTY = { current_password: "", new_password: "", confirm_password: "" };

export const useChangePasswordForm = () => {
    const form = useForm({ resolver: zodResolver(ChangePasswordSchema), defaultValues: EMPTY });

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await changePassword(data);
            // Clears the fields but keeps isSubmitSuccessful for the success message
            form.reset(EMPTY, { keepIsSubmitSuccessful: true });
        } catch (err) {
            form.setError("root", { message: err instanceof UserError ? err.message : "No se pudo cambiar la contraseña." });
        }
    });

    return { form, onSubmit };
};
