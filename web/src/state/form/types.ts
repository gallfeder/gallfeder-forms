import type {Form, Question, QuestionAnswer, UUID} from "../../shared/types.ts";
import {QuestionType} from "../../shared/enums.ts";

export interface FormState {
    id: UUID;
    title: string;
    description: string;
    questions: Map<UUID, Question>;

    createdQuestions: number;
    currentlyFocussedQuestion: UUID;

    respondable: boolean;
    editable: boolean;

    answers?: Map<UUID, QuestionAnswer>;
}

export interface FormStateEditFormUsageParametersActionParameters {
    respondable: boolean;
    editable: boolean;
}

export type FormStateAction =
    { type: "LOAD_FORM", payload: Form } |
    { type: "EDIT_FORM_USAGE_PARAMETERS", payload: FormStateEditFormUsageParametersActionParameters} |

    { type: "EDIT_QUESTION", payload: Question } |
    { type: "EDIT_FOCUSSED_QUESTION", payload: UUID } |
    { type: "EDIT_TITLE", payload: string } |
    { type: "EDIT_DESCRIPTION", payload: string } |

    { type: "EDIT_ANSWER", payload: QuestionAnswer} |
    { type: "CLEAR_ANSWERS", payload: undefined} |


    { type: "ADD_QUESTION", payload: QuestionType };

