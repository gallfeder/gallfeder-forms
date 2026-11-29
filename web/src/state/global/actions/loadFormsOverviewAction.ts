import type {
    GlobalState,
    GlobalStateLoadEditableFormsOverviewActionPayload
} from "../types.ts";
import type {FormOverview, UUID} from "../../../shared/types.ts";

export default function(state: GlobalState, {formsOverview}: GlobalStateLoadEditableFormsOverviewActionPayload): GlobalState {
    const forms = new Map<UUID, FormOverview>(formsOverview.map(fo => [fo.id, fo]));

    return {
        ...state,
        editableFormsOverview: forms
    };
}