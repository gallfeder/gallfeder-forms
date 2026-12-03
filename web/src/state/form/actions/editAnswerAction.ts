import type {FormState} from "../types.ts";
import type {QuestionAnswer, UUID} from "../../../shared/types.ts";

export default function (state: FormState, answer: QuestionAnswer): FormState {
    const answers = new Map<UUID, QuestionAnswer>(state.answers);
    answers.set(answer.questionID, answer);

    return {
        ...state,
        answers: answers,
    }
}
