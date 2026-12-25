export type FormFieldType = 'text' | 'tel' | 'email' | 'textarea' | 'select' | 'checkbox-group' | 'radio-group';

export interface FormFieldDefinition {
  // Submitted field name (English, used by the backend handler)
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  autocomplete?: string;
  // Choices for select, checkbox-group and radio-group fields
  options?: string[];
}

export interface FormDefinition {
  // Unique per page: prefixes the element ids so labels stay linked to their fields
  id: string;
  heading: string;
  intro: string;
  fields: FormFieldDefinition[];
  notes: string[];
  submitLabel: string;
}
