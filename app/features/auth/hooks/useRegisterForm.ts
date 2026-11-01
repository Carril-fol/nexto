import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import { AuthError, register } from "@/app/features/auth/auth.services";
import { RegisterSchema } from "@/app/features/auth/auth.schema";

export const useRegisterForm = () => {
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            confirm_password: ""
        },
    });

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await register(data);
            router.push("/dashboard");
        } catch (err) {
            form.setError("root", { message: err instanceof AuthError ? err.message : "No se pudo crear la cuenta." });
        }
    });

    return { form, onSubmit };
};