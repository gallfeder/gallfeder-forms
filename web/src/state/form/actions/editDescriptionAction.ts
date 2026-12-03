import type {FormState} from "../types.ts";

export default function (state: FormState, description: string): FormState {
    return {
        ...state,
        description: description,
    }
}
