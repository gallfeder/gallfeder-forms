import type {QuestionType} from "../../../shared/enums.ts";
import type {FormState} from "../types.ts";
import type {Question, UUID} from "../../../shared/types.ts";

export default function (state: FormState, questionType: QuestionType): FormState {
    const question = {
        formID: state.id,
        id: `created-${state.createdQuestions}`,
        index: 0,
        type: questionType,
        meta: {
            question: ""
        }
    };

    const questions = Array.from(state.questions).map(e => e[1]);
    if (questions == null || questions.length == 0) {
        return {
            ...state
        };
    }

    if (questions.findIndex(q => q.id == question.id) == -1) {
        return state;
    }

    questions.push(question);
    return {
        ...state,
        questions: new Map<UUID, Question>(questions.map(q => [q.id, q])),
        createdQuestions: state.createdQuestions + 1,
    };
}
