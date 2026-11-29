import {useEffect} from "react";
import type {FormOverview, HTTPResponse} from "../../../shared/types.ts";
import {useGlobalDispatch, useGlobalState} from "../../context/global.ts";
import {API_BASE_URL} from "../../../shared/general.ts";

let loadingFormsOverviewLimiter = false;

export default function (): FormOverview[] | undefined {
    const state = useGlobalState();
    const dispatch = useGlobalDispatch();

    useEffect(() => {
        if (state.editableFormsOverview || loadingFormsOverviewLimiter) {
            return;
        }
        loadingFormsOverviewLimiter = true;

        fetch(`${API_BASE_URL}/api/forms/editable`, {
            credentials: "include"
        })
            .then(r => {
                if (!r.ok) {
                    return undefined
                }
                return r.json();
            })
            .then((resp: HTTPResponse<FormOverview[]> | undefined) => {
                if (!resp || !dispatch) {
                    loadingFormsOverviewLimiter = false;
                    return;
                }
                dispatch({
                    type: "LOAD_EDITABLE_FORMS_OVERVIEW",
                    payload: { formsOverview: resp.data ?? [] }
                });
                loadingFormsOverviewLimiter = false;
            });
    }, [dispatch, state.editableFormsOverview]);

    return state.editableFormsOverview ? Array.from(state.editableFormsOverview).map(e => e[1]) : undefined;
}
