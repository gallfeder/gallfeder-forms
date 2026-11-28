import type {FormState, FormStateAction} from "./types.ts";
import {loadFormAction} from "./actions/load_form_action.ts";

export const formReducer = (state: FormState, action: FormStateAction): FormState => {
    switch (action.type) {
        case "LOAD_FORM":
            return loadFormAction(state, action.payload);
        default:
            console.warn(`Form State: Did not find action with the type '${action.type}'!`);
            return state;
    }
}