import type {FormResponsesState, FormResponsesStateAction} from "./types.ts";
import loadFormResponsesAction from "./actions/loadFormResponsesAction.ts";

export default function (state: FormResponsesState | undefined, {type, payload}: FormResponsesStateAction): FormResponsesState | undefined {
    switch (type) {
        case "LOAD_FORM_RESPONSES":
            return loadFormResponsesAction(state, payload);
        default:
            return state;
    }
}