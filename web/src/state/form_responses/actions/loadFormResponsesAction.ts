import type {FormResponses, QuestionResponses, UUID} from "../../../shared/types.ts";
import type {FormResponsesState} from "../types.ts";

export default function (state: FormResponsesState | undefined, form: FormResponses): FormResponsesState {
    if (!state) {
        return {
            ...form,
            questionResponses: new Map<UUID, QuestionResponses>(form.questionResponses.map(q => [q.id, q])),
        }
    }
    return {
        ...state,
        ...form,
        questionResponses: new Map<UUID, QuestionResponses>(form.questionResponses.map(q => [q.id, q])),
    };
}