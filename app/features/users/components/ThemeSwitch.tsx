"use client";

import { useSyncExternalStore } from "react";
import { Label, Switch } from "@heroui/react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

export default function ThemeSwitch() {
    const { resolvedTheme, setTheme } = useTheme();
    // The theme is only known in the browser: render the switch off on the server, then sync
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);

    return (
        <Switch
            isSelected={mounted && resolvedTheme === "dark"}
            isDisabled={!mounted}
            onChange={(isDark) => setTheme(isDark ? "dark" : "light")}
        >
            <Switch.Content>
                <Switch.Control>
                    <Switch.Thumb />
                </Switch.Control>
                <Label>Modo oscuro</Label>
            </Switch.Content>
        </Switch>
    );
}
