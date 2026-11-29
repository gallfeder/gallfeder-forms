import type {GlobalState, FormStateEntry, GlobalStateLoadFormActionPayload} from "../types.ts";
import type {Question, UUID} from "../../../shared/types.ts";

export const loadFormAction = (state: GlobalState, {form}: GlobalStateLoadFormActionPayload): GlobalState => {
    const loadedForm: FormStateEntry = {
        id: form.id,
        title: form.title,
        description: form.description,
        questions: new Map<UUID, Question>(form.questions ? form.questions.map(q => [q.id, q]) : undefined)
    };

    const forms = new Map<UUID, FormStateEntry>(state.forms);
    forms.set(loadedForm.id, loadedForm);

    return {
        ...state,
        forms: forms
    };
}