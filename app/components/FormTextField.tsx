import { Input, FieldError, Label, TextArea, TextField } from "@heroui/react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

type Props<TIn extends FieldValues, TOut extends FieldValues> = {
    control: Control<TIn, unknown, TOut>;
    name: FieldPath<TIn>;
    label: string;
    type?: "text" | "email" | "password" | "url";
    autoComplete?: string;
    placeholder?: string;
    hint?: string;
    multiline?: boolean;
};

export function FormTextField<TIn extends FieldValues, TOut extends FieldValues>({
    control, name, label, type = "text", autoComplete, placeholder, hint, multiline,
}: Props<TIn, TOut>) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <TextField
                    name={field.name}
                    type={type}
                    autoComplete={autoComplete}
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    isInvalid={!!error}
                    className="flex min-w-0 flex-col gap-1.5"
                >
                    <Label className="text-[13px] font-medium text-slate-900">{label}</Label>
                    {multiline
                        ? <TextArea ref={field.ref} placeholder={placeholder} />
                        : <Input ref={field.ref} placeholder={placeholder} className="h-10 w-full" />}
                    {hint && !error && <p className="text-[13px] text-slate-500">{hint}</p>}
                    <FieldError className="text-[13px] text-red-700">{error?.message}</FieldError>
                </TextField>
            )}
        />
    );
}