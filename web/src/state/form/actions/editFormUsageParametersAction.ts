import type {FormState, FormStateEditFormUsageParametersActionParameters} from "../types.ts";

export default function (state: FormState, settings: FormStateEditFormUsageParametersActionParameters): FormState {
    return {
        ...state,
        ...settings
    }
}
