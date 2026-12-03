import type {Question, QuestionAnswer, UUID} from "./types.ts";

export interface FormQuestionProperties {
    questionID: UUID;
}

export interface RespondableQuestionDataset {
    currentAnswer: QuestionAnswer;
    answerChangeCallback: (answer: QuestionAnswer) => void;
}

export interface EditableQuestionDataset {
    questionEditedCallback: (question: Question) => void;
    currentlyFocussed: UUID;
    notifyFocus: () => void;
}

export interface NumberChartAssignment {
    key: string
    value: number
    fill?: string
}
