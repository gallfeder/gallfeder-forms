import {useEffect} from "react";
import type {Form, HTTPResponse, Question, UUID} from "../../../shared/types.ts";
import {useGlobalDispatch, useGlobalState} from "../context.ts";
import {API_BASE_URL} from "../../../shared/general.ts";
import {convertToForm} from "../types.ts";


const loadingFormsLimiter = new Map<UUID, boolean>();

export default function (formID: UUID | undefined): Form | undefined {
    const state = useGlobalState();
    const dispatch = useGlobalDispatch();

    useEffect(() => {
        if (!formID || state.forms.has(formID) || loadingFormsLimiter.get(formID)) {
            return;
        }
        loadingFormsLimiter.set(formID, true);

        fetch(`${API_BASE_URL}/api/forms/${formID}`)
            .then(r => {
                if (!r.ok) {
                    return undefined
                }
                return r.json();
            })
            .then((resp: HTTPResponse<Form> | undefined) => {
                if (!resp || !dispatch) {
                    loadingFormsLimiter.set(formID, false);
                    return;
                }
                dispatch({
                    type: "LOAD_FORM",
                    payload: { form: resp.data }
                });
                loadingFormsLimiter.set(formID, false);
            });
    }, [dispatch, formID, state.forms]);

    if (!formID) {
        return undefined;
    }

    const form = convertToForm(state.forms.get(formID));
    if (form) {
        return form;
    }

    const formResponses = state.formResponses.get(formID);
    if (!formResponses) {
        return undefined;
    }

    return {
        id: formID,
        title: formResponses.title,
        description: formResponses.description,
        questions: Array.from(formResponses.questionResponses).map((e): Question => {
            const qr = e[1];

            return {
                ...qr,
                meta: {
                    question: qr.meta.question,
                    choiceOptions: qr.meta.choiceOptionsResponse.map(opt => {
                        return {text: opt.text};
                    }),
                    maximumChoices: qr.meta.maximumChoices
                },
            }
        })
    };
}
