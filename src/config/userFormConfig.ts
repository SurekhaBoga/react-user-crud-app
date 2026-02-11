export interface FieldConfig {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  pattern?: RegExp;
  patternMessage?: string;
  minLength?: number;
  minLengthMessage?: string;
}

export const userFormFields: FieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "text",
    required: true,
    pattern: /^[0-9]*$/,
    patternMessage: "Phone must contain only numbers",
  },
  {
    name: "email",
    label: "Email Address",
    type: "text",
    required: true,
  },
];
