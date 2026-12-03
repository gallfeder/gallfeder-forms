import {useEffect} from "react";
import type {FormResponses, HTTPResponse, QuestionResponses, UUID} from "../../../shared/types.ts";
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
            })
            .catch(err => {
                console.log(`Encountered error while attempting to fetch form responses: ${err}`);
                loadingFormsLimiter.set(formID, false);

            })
    }, [dispatch, formID, state.formResponses]);

    if (!formID) {
        return undefined;
    }

    const responses = convertToFormResponses(state.formResponses.get(formID));
    if (responses) {
        return responses;
    }
    const form = state.forms.get(formID);
    if (!form) {
        return undefined;
    }

    return {
        id: formID,
        title: form.title,
        description: form.description,
        totalResponses: 0,
        questionResponses: Array.from(form.questions).map((e): QuestionResponses => {
            const q = e[1];

            return {
                ...q,
                meta: {
                    question: q.meta.question,
                    maximumChoices: q.meta.maximumChoices ?? 0,
                    choiceOptionsResponse: q.meta.choiceOptions?.map(co => {
                        return {text: co.text, timesChosen: 0}
                    }) ?? [],

                    submittedTextsAnalysis: {
                        samples: 0,
                        totalWords: 0,
                        wordOccurrences: []
                    },
                    responses: 0,
                    chosenOptions: 0
                },
            }
        })
    };
}
