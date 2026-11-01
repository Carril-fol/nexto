import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import { AuthError, login } from "@/app/features/auth/auth.services";
import { LoginSchema } from "../auth.schema";

export const useLoginForm = () => {
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(LoginSchema),
        defaultValues: { email: "", password: "" }
    })

    const onSubmit = form.handleSubmit(async (data) => {
        try {
            await login(data);
            router.push("/dashboard");
        } catch (err) {
            form.setError("root", { message: err instanceof AuthError ? err.message : "Credenciales invalidas." });
        }
    });

    return { form, onSubmit }
}