import type {Question} from "../../../shared/types.ts";
import type {FormState} from "../types.ts";

export default function (state: FormState, question: Question): FormState {
    const questions = Array.from(state.questions);

    const index = questions.findIndex(q => q.id == question.id);
    if (index == -1) {
        questions.push(question);
        return { ...state, questions: questions};
    }

    questions[index] = question;
    return { ...state, questions: questions};
}