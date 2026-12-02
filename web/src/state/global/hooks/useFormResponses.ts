import {useEffect} from "react";
import type {FormResponses, HTTPResponse, UUID} from "../../../shared/types.ts";
import {useGlobalDispatch, useGlobalState} from "../context.ts";
import {API_BASE_URL} from "../../../shared/general.ts";
import {convertToFormResponses} from "../types.ts";


const loadingFormsLimiter = new Map<UUID, boolean>();

export default function (formID: UUID | undefined): FormResponses | undefined {
    const state = useGlobalState();
    const dispatch = useGlobalDispatch();

    useEffect(() => {
        if (!formID || state.formResponses.has(formID) || loadingFormsLimiter.get(formID)) {
            return;
        }
        loadingFormsLimiter.set(formID, true);

        fetch(`${API_BASE_URL}/api/forms/${formID}/responses`, {
            method: "GET",
            credentials: "include",
        })
            .then(r => {
                if (!r.ok) {
                    return undefined
                }
                return r.json();
            })
            .then((resp: HTTPResponse<FormResponses> | undefined) => {
                if (!resp || !dispatch) {
                    loadingFormsLimiter.set(formID, false);
                    return;
                }
                dispatch({
                    type: "LOAD_FORM_RESPONSES",
                    payload: { formResponses: resp.data }
                });
                loadingFormsLimiter.set(formID, false);
            });
    }, [dispatch, formID, state.formResponses]);

    return formID ? convertToFormResponses(state.formResponses.get(formID)) : undefined;
}
