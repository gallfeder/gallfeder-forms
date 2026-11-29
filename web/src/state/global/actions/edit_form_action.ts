import type {GlobalState, FormStateEntry, GlobalStateLoadFormActionPayload} from "../types.ts";
import type {Question, UUID} from "../../../shared/types.ts";

export const editFormAction = (state: GlobalState, {form}: GlobalStateLoadFormActionPayload): GlobalState => {
    const editedForm: FormStateEntry = {
        id: form.id,
        title: form.title,
        description: form.description,
        questions: new Map<UUID, Question>(form.questions ? form.questions.map(q => [q.id, q]) : undefined)
    };

    const forms = new Map<UUID, FormStateEntry>(state.forms);
    forms.set(editedForm.id, editedForm);

    return {
        ...state,
        forms: forms
    };
}