import type {FormState} from "../types.ts";
import type {UUID} from "../../../shared/types.ts";

export default function (state: FormState, focussed: UUID): FormState {
    return {
        ...state,
        currentlyFocussedQuestion: focussed,
    }
}
