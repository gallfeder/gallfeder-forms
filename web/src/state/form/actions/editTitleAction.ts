import type {FormState} from "../types.ts";

export default function (state: FormState, title: string): FormState {
    return {
        ...state,
        title: title,
    }
}
