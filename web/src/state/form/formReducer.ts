import loadFormAction from "./actions/loadFormAction.ts";
import type {FormState, FormStateAction} from "./types.ts";
import addQuestionAction from "./actions/addQuestionAction.ts";
import editDescriptionAction from "./actions/editDescriptionAction.ts";
import editQuestionAction from "./actions/editQuestionAction.ts";
import editTitleAction from "./actions/editTitleAction.ts";
import editFocussedQuestionAction from "./actions/editFocussedQuestionAction.ts";
import editAnswerAction from "./actions/editAnswerAction.ts";
import clearAnswersAction from "./actions/clearAnswersAction.ts";
import editFormUsageParametersAction from "./actions/editFormUsageParametersAction.ts";

export default function (state: FormState | undefined, {type, payload}: FormStateAction): FormState | undefined {
    if (type == "LOAD_FORM") {
        return loadFormAction(state, payload);
    }
    if (!state) {
        return state;
    }


    if (state.editable) {
        switch (type) {
            case "ADD_QUESTION":
                return addQuestionAction(state, payload);
            case "EDIT_DESCRIPTION":
                return editDescriptionAction(state, payload);
            case "EDIT_QUESTION":
                return editQuestionAction(state, payload);
            case "EDIT_TITLE":
                return editTitleAction(state, payload);
            case "EDIT_FOCUSSED_QUESTION":
                return editFocussedQuestionAction(state, payload);
        }
    }

    if (state.respondable) {
        switch (type) {
            case "EDIT_ANSWER":
                return editAnswerAction(state, payload);
            case "CLEAR_ANSWERS":
                return clearAnswersAction(state);
        }
    }

    if (type == "EDIT_FORM_USAGE_PARAMETERS") {
        return editFormUsageParametersAction(state, payload);
    }

    return state;
}