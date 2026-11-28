import type {Form, Question, UUID} from "../../shared/types.ts";

export interface FormState {
    forms: Map<UUID, FormStateFormEntry>;
}

export interface FormStateFormEntry {
    id: UUID;
    title: string;
    description: string;
    questions: Map<UUID, Question>
}

export const defaultFormState: FormState = {
    forms: new Map<UUID, FormStateFormEntry>()
}

export interface FormStateLoadActionPayload {
    form: Form;
}


export type FormStateAction =
    { type: "LOAD_FORM", payload: FormStateLoadActionPayload };
