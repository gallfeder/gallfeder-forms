import type {Form, Question, UUID} from "../../../shared/types.ts";
import type {FormState} from "../types.ts";

export default function (state: FormState | undefined, form: Form): FormState {
    if (!state) {
        return {
            editable: false,
            respondable: false,
            ...form,
            questions: new Map<UUID, Question>(form.questions.map(q => [q.id, q])),
            createdQuestions: 0,
            currentlyFocussedQuestion: ""
        }
    }
    return {
        ...state,
        ...form,
        questions: new Map<UUID, Question>(form.questions.map(q => [q.id, q]))
    };
}