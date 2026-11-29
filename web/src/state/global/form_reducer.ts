import type {GlobalState, GlobalStateAction} from "./types.ts";
import {loadFormAction} from "./actions/load_form_action.ts";
import {editFormAction} from "./actions/edit_form_action.ts";

export const formReducer = (state: GlobalState, action: GlobalStateAction): GlobalState => {
    switch (action.type) {
        case "LOAD_FORM":
            return loadFormAction(state, action.payload);
        case "EDIT_FORM":
            return editFormAction(state, action.payload);
    }
}