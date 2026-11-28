import type {FormState, FormStateFormEntry, FormStateLoadActionPayload} from "../types.ts";
import type {Question, UUID} from "../../../shared/types.ts";

export const loadFormAction = (state: FormState, {form}: FormStateLoadActionPayload): FormState => {
    const loadedForm: FormStateFormEntry = {
        id: form.id,
        title: form.title,
        description: form.description,
        questions: new Map<UUID, Question>(form.questions ? form.questions.map(q => [q.id, q]) : undefined)
    };

    const forms = new Map<UUID, FormStateFormEntry>(state.forms);
    forms.set(loadedForm.id, loadedForm);

    return {
        ...state,
        forms: forms
    };
}