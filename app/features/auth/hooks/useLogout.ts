import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSWRConfig } from "swr";

import { logout } from "@/app/features/auth/auth.services";

export const useLogout = () => {
    const router = useRouter();
    const { mutate } = useSWRConfig();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const onLogout = async () => {
        if (isLoggingOut) return;
        setIsLoggingOut(true);
        try {
            await logout();
            router.replace("/auth/login");
        } catch {
            // Session already expired or invalid: the proxy deletes the cookie on this URL
            router.replace("/auth/login?session=expired");
        } finally {
            // Drop cached data (profile, postulations) so the next account never sees it
            await mutate(() => true, undefined, { revalidate: false });
        }
    };

    return { onLogout, isLoggingOut };
};
