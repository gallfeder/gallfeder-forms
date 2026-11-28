import {type Form, type HTTPResponse, type UUID} from "../../shared/types.ts";
import {API_BASE_URL} from "../../shared/general.ts";
import {useFormDispatch, useFormState} from "../context/form.ts";
import {useEffect} from "react";
import {convertToForm} from "./types.ts";

export const useForm = (formID: UUID | undefined): Form | undefined => {
    const state = useFormState();
    const dispatch = useFormDispatch();

    useEffect(() => {
        if (!formID || state.forms.has(formID)) {
            return;
        }

        fetch(`${API_BASE_URL}/api/forms/${formID}`)
            .then(r => {
                if (!r.ok) {
                    return undefined
                }
                return r.json();
            })
            .then((resp: HTTPResponse<Form> | undefined) => {
                if (!resp || !dispatch) {
                    return;
                }
                dispatch({
                    type: "LOAD_FORM",
                    payload: { form: resp.data }
                });
            });
    }, [dispatch, formID, state.forms]);

    return formID ? convertToForm(state.forms.get(formID)) : undefined;
}
