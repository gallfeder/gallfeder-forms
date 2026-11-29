import type {Form, Question, UUID} from "../../shared/types.ts";
import type {QuestionType} from "../../shared/enums.ts";

export interface FormState {
    id: UUID;
    title: string;
    description: string;
    questions: Question[];

    createdQuestions: number;
    currentlyFocussedQuestion: UUID;
}

export type FormStateAction =
    { type: "LOAD_FORM", payload: Form } |

    { type: "EDIT_QUESTION", payload: Question } |
    { type: "EDIT_FOCUSSED_QUESTION", payload: UUID } |
    { type: "EDIT_TITLE", payload: string } |
    { type: "EDIT_DESCRIPTION", payload: string } |

    { type: "ADD_QUESTION", payload: QuestionType };

