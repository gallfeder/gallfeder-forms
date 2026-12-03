import type {FormState} from "../types.ts";

export default function (state: FormState): FormState {
    return {
        ...state,
        answers: undefined,
    }
}
