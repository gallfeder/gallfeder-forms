import type {
    GlobalState,
    FormStateEntry,
    GlobalStateEditFormActionPayload
} from "../types.ts";
import type {FormOverview, Question, UUID} from "../../../shared/types.ts";

export default function (state: GlobalState, {form}: GlobalStateEditFormActionPayload): GlobalState {
    const editedForm: FormStateEntry = {
        id: form.id,
        title: form.title,
        description: form.description,
        questions: new Map<UUID, Question>(form.questions ? form.questions.map(q => [q.id, q]) : undefined)
    };

    const forms = new Map<UUID, FormStateEntry>(state.forms);
    forms.set(editedForm.id, editedForm);

    const originalFormOverview = state.editableFormsOverview?.get(form.id);
    const editedFormOverview: FormOverview = {
        id: form.id,
        title: form.title,
        description: form.description,
        questions: form.questions.length,
        responses: originalFormOverview?.responses ?? 0
    }
    const formOverviews = new Map<UUID, FormOverview>(state.editableFormsOverview);
    formOverviews.set(form.id, editedFormOverview);

    return {
        ...state,
        forms: forms,
        editableFormsOverview: state.editableFormsOverview ? formOverviews : undefined,
    };
}