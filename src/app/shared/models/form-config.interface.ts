import { FormFieldBase } from "./form-field-base.interface";

export interface FormInterfaceConfig {
    title: SanitizerElementWithAttributes;
    description: string;
    fields: FormFieldBase[];
}