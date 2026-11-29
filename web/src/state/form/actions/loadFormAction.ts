import type {Form} from "../../../shared/types.ts";
import type {FormState} from "../types.ts";

export default function (state: FormState | undefined, form: Form): FormState {
    if (state) {
        return {
            ...state,
            ...form
        };
    }
    return {
        ...form,
        createdQuestions: 0,
        currentlyFocussedQuestion: "",
    }
}