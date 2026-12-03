import type {FormResponses, QuestionResponses, UUID} from "../../shared/types.ts";

export interface FormResponsesState {
    id: UUID;
    title: string;
    description: string;
    questionResponses: Map<UUID, QuestionResponses>;

    totalResponses: number;
}

export type FormResponsesStateAction =
    { type: "LOAD_FORM_RESPONSES", payload: FormResponses };

