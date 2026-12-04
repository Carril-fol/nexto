import { ListBox, Select } from "@heroui/react";

type FilterSelectProps<T extends string> = {
    label: string;
    value: T;
    options: readonly { id: T; label: string }[];
    onChange: (value: T) => void;
    className?: string;
};

// Select without react-hook-form, for filters and inline changes
export default function FilterSelect<T extends string>({ label, value, options, onChange, className = "min-w-0 flex-1 sm:w-44 sm:flex-none" }: FilterSelectProps<T>) {
    return (
        <Select
            aria-label={label}
            selectedKey={value}
            onSelectionChange={(key) => key && onChange(key as T)}
            className={className}
        >
            <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
                <ListBox>
                    {options.map((option) => (
                        <ListBox.Item key={option.id} id={option.id} textValue={option.label}>
                            {option.label}
                            <ListBox.ItemIndicator />
                        </ListBox.Item>
                    ))}
                </ListBox>
            </Select.Popover>
        </Select>
    );
}
