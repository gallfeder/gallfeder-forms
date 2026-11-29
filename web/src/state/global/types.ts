import type {Form, FormOverview, Question, UUID} from "../../shared/types.ts";

export interface GlobalState {
    forms: Map<UUID, FormStateEntry>;
    editableFormsOverview?: Map<UUID, FormOverview>
}

export interface FormStateEntry {
    id: UUID;
    title: string;
    description: string;
    questions: Map<UUID, Question>
}
export const convertToForm = (f: FormStateEntry | undefined): Form | undefined => {
    if (!f) {
        return undefined;
    }

    return {
        title: f.title,
        description: f.description,
        id: f.id,
        questions: Array.from(f.questions).map(e => e[1])
    }
}

export const defaultFormState: GlobalState = {
    forms: new Map<UUID, FormStateEntry>(),
    editableFormsOverview: undefined,
}

export interface GlobalStateLoadFormActionPayload {
    form: Form;
}
export interface GlobalStateEditFormActionPayload {
    form: Form;
}
export interface GlobalStateLoadEditableFormsOverviewActionPayload {
    formsOverview: FormOverview[];
}

export type GlobalStateAction =
    { type: "LOAD_FORM", payload: GlobalStateLoadFormActionPayload } |
    { type: "EDIT_FORM", payload: GlobalStateEditFormActionPayload } |
    { type: "LOAD_EDITABLE_FORMS_OVERVIEW", payload: GlobalStateLoadEditableFormsOverviewActionPayload };
