import useSWR from "swr";

import { Me, getMe } from "@/app/features/users/users.services";

// One cache entry for the logged-in user: saving the profile updates every place that shows it
export const useMe = () => useSWR("me", getMe);

// "Ana Gómez", or the email when the account has no name (e.g. created with Google without one)
export const displayName = (me: Me) =>
    [me.first_name, me.last_name].filter(Boolean).join(" ") || me.email;

// "AG" for Ana Gómez; the first letter of the email when there's no name
export const initials = (me: Me) =>
    ([me.first_name?.[0], me.last_name?.[0]].filter(Boolean).join("") || me.email[0]).toUpperCase();
