import type {Question, UUID} from "../../../shared/types.ts";
import type {FormState} from "../types.ts";

export default function (state: FormState, question: Question): FormState {
    const questions = Array.from(state.questions).map(e => e[1]);

    const index = questions.findIndex(q => q.id == question.id);
    if (index == -1) {
        questions.push(question);
        return { ...state, questions: new Map<UUID, Question>(questions.map(q => [q.id, q]))};
    }

    questions[index] = question;
    return { ...state, questions: new Map<UUID, Question>(questions.map(q => [q.id, q]))};
}