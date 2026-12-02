import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useSWR from "swr";

import { ProfileSchema } from "@/app/features/users/users.schema";
import { UserError, getMe, updateMe } from "@/app/features/users/users.services";

export const useProfileForm = () => {
    const { data: me, error: loadError, isLoading, mutate } = useSWR("me", getMe, { revalidateOnFocus: false });
    const form = useForm({
        resolver: zodResolver(ProfileSchema),
        defaultValues: { first_name: "", last_name: "" },
    });
    const { reset } = form;

    // Fill the form once the profile arrives
    useEffect(() => {
        if (me) reset({ first_name: me.first_name ?? "", last_name: me.last_name ?? "" });
    }, [me, reset]);

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            const updated = await updateMe(data);
            await mutate(updated, { revalidate: false });
        } catch (err) {
            form.setError("root", { message: err instanceof UserError ? err.message : "No se pudieron guardar los cambios." });
        }
    });

    return {
        form,
        onSubmit,
        email: me?.email,
        loading: isLoading,
        loadError: loadError ? "No se pudieron cargar tus datos." : null,
    };
};
