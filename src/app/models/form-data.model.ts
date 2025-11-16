export interface IFormData {
    title: string;
    fields: IFormField[];
}

export interface IFormField {
    label: string;
    type: 'text' | 'date' | 'dropdown' | 'multiselect' | 'checkbox' | 'textarea';
    name: string;
    required?: boolean;
    options?: string[];
    validation?: IFormFieldValidation;
    readonly?: boolean;
    disabled?: boolean;
    hidden?: boolean;
}

export interface IFormFieldValidation {
    pattern: string;
    message: string;
}

export interface IFormBtn {
    label: string;
    path: string;
}