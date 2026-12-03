import type {GlobalState, GlobalStateAction} from "./types.ts";
import loadFormAction from "./actions/loadFormAction.ts";
import editFormAction from "./actions/editFormAction.ts";
import loadFormsOverviewAction from "./actions/loadFormsOverviewAction.ts";
import loadFormResponsesAction from "./actions/loadFormResponsesAction.ts";

export default function (state: GlobalState, action: GlobalStateAction): GlobalState {
    switch (action.type) {
        case "LOAD_FORM":
            return loadFormAction(state, action.payload);
        case "LOAD_FORM_RESPONSES":
            return loadFormResponsesAction(state, action.payload);
        case "EDIT_FORM":
            return editFormAction(state, action.payload);
        case "LOAD_EDITABLE_FORMS_OVERVIEW":
            return loadFormsOverviewAction(state, action.payload);
    }
}