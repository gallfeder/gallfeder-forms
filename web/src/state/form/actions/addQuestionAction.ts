import type {QuestionType} from "../../../shared/enums.ts";
import type {FormState} from "../types.ts";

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

    const questions = Array.from(state.questions);
    if (questions == null || questions.length == 0) {
        return {
            ...state,
            questions: questions,
            createdQuestions: state.createdQuestions + 1,
        };
    }

    if (questions.findIndex(q => q.id == question.id) == -1) {
        return state;
    }

    questions.push(question);
    return {
        ...state,
        questions: questions,
        createdQuestions: state.createdQuestions + 1,
    };
}
