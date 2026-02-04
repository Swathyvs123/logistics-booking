import { TextInput, Textarea } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';

interface FormInputProps {
  label: string;
  form: UseFormReturnType<any>;
  path: string;
  type?: 'text' | 'number' | 'textarea';
  disabled?: boolean;
  withAsterisk?: boolean; // ✅ ADD THIS
}

export function FormInput({
  label,
  form,
  path,
  type = 'text',
  disabled = false,
  withAsterisk = false,
}: FormInputProps) {
  if (type === 'textarea') {
    return (
      <Textarea
        label={label}
        withAsterisk={withAsterisk} // ✅ PASS DOWN
        disabled={disabled}
        {...form.getInputProps(path)}
      />
    );
  }

  return (
    <TextInput
      label={label}
      withAsterisk={withAsterisk} // ✅ PASS DOWN
      type={type}
      disabled={disabled}
      {...form.getInputProps(path)}
    />
  );
}
