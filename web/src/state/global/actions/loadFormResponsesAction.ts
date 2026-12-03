import type {
    GlobalState,
    FormStateEntry,
    GlobalStateLoadFormResponsesActionPayload, FormResponsesStateEntry
} from "../types.ts";
import type {QuestionResponses, UUID} from "../../../shared/types.ts";

export default function (state: GlobalState, {formResponses}: GlobalStateLoadFormResponsesActionPayload): GlobalState {
    const loadedForm: FormResponsesStateEntry = {
        id: formResponses.id,
        title: formResponses.title,
        description: formResponses.description,
        totalResponses: formResponses.totalResponses,
        questionResponses: new Map<UUID, QuestionResponses>(formResponses.questionResponses ?
            formResponses.questionResponses.map(q => [q.id, q]) :
            undefined
        )
    };

    const formsResponses = new Map<UUID, FormResponsesStateEntry>(state.formResponses);
    formsResponses.set(loadedForm.id, loadedForm);

    const forms = new Map<UUID, FormStateEntry>(state.forms);

    const form = forms.get(formResponses.id);
    if (form && (form.title != formResponses.title || form.description != formResponses.description)) {
        forms.set(formResponses.id, {
            id: formResponses.id,
            title: formResponses.title,
            description: formResponses.description,
            questions: form.questions
        });
    }

    return {
        ...state,
        forms: forms,
        formResponses: formsResponses
    };
}