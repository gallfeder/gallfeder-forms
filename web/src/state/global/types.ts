import type {Form, FormOverview, FormResponses, Question, QuestionResponses, UUID} from "../../shared/types.ts";

export interface GlobalState {
    forms: Map<UUID, FormStateEntry>;
    editableFormsOverview?: Map<UUID, FormOverview>;
    formResponses: Map<UUID, FormResponsesStateEntry>
}

export interface FormStateEntry {
    id: UUID;
    title: string;
    description: string;
    questions: Map<UUID, Question>;
}

export interface FormResponsesStateEntry {
    id: UUID;
    title: string;
    description: string;
    totalResponses: number;
    questionResponses: Map<UUID, QuestionResponses>;
}

export const convertToForm = (f: FormStateEntry | undefined): Form | undefined => {
    if (!f) {
        return undefined;
    }

    return {
        ...f,
        questions: Array.from(f.questions).map(e => e[1])
    }
}

export const convertToFormResponses = (f: FormResponsesStateEntry | undefined): FormResponses | undefined => {
    if (!f) {
        return undefined;
    }

    return {
        ...f,
        questionResponses: Array.from(f.questionResponses).map(e => e[1])
    }
}

export const defaultFormState: GlobalState = {
    forms: new Map<UUID, FormStateEntry>(),
    editableFormsOverview: undefined,
    formResponses: new Map<UUID, FormResponsesStateEntry>(),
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
export interface GlobalStateLoadFormResponsesActionPayload {
    formResponses: FormResponses;
}

export type GlobalStateAction =
    { type: "LOAD_FORM", payload: GlobalStateLoadFormActionPayload } |
    { type: "LOAD_FORM_RESPONSES", payload: GlobalStateLoadFormResponsesActionPayload } |
    { type: "EDIT_FORM", payload: GlobalStateEditFormActionPayload } |
    { type: "LOAD_EDITABLE_FORMS_OVERVIEW", payload: GlobalStateLoadEditableFormsOverviewActionPayload };
