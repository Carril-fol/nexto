import { FieldError, Label, ListBox, Select } from "@heroui/react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

type SelectOption = { id: string; label: string };

type Props<TIn extends FieldValues, TOut extends FieldValues> = {
    control: Control<TIn, unknown, TOut>;
    name: FieldPath<TIn>;
    label: string;
    options: SelectOption[];
    placeholder?: string;
};

export function FormSelectField<TIn extends FieldValues, TOut extends FieldValues>({
    control, name, label, options, placeholder,
}: Props<TIn, TOut>) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState: { error } }) => (
                <Select
                    name={field.name}
                    placeholder={placeholder}
                    selectedKey={field.value}
                    onSelectionChange={field.onChange}
                    onBlur={field.onBlur}
                    isInvalid={!!error}
                >
                    <Label className="text-[13px] font-medium text-slate-900">{label}</Label>
                    <Select.Trigger ref={field.ref}>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            {options.map(({ id, label: l }) => (
                                <ListBox.Item key={id} id={id} textValue={l}>
                                    {l}
                                    <ListBox.ItemIndicator />
                                </ListBox.Item>
                            ))}
                        </ListBox>
                    </Select.Popover>
                    <FieldError className="text-[13px] text-red-700">{error?.message}</FieldError>
                </Select>
            )}
        />
    );
}
