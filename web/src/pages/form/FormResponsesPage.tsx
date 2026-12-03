import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useReducer} from "react";
import {isLoggedIn} from "../../shared/checks.ts";
import {FormQuestionResponses} from "../../components/questions/responses/FormQuestionResponses.tsx";
import "./form_pages.css";
import useFormResponses from "../../state/global/hooks/useFormResponses.ts";
import {FormResponsesContext, FormResponsesDispatchContext} from "../../state/form_responses/context.ts";
import formResponsesReducer from "../../state/form_responses/formResponsesReducer.ts";
import type {QuestionResponses, UUID} from "../../shared/types.ts";

export const FormResponsesPage = () => {
    const {formID} = useParams()
    const nav = useNavigate();

    const form = useFormResponses(formID);
    const [formResponsesState, dispatch] = useReducer(formResponsesReducer, form ?
        {
            ...form,
            questionResponses: new Map<UUID, QuestionResponses>(form.questionResponses.map(qr => [qr.id, qr]))
        } :
        undefined
    );

    useEffect(() => {
        if (!form || (formResponsesState && formResponsesState.totalResponses == form.totalResponses)) return;

        dispatch({
            type: "LOAD_FORM_RESPONSES",
            payload: structuredClone(form)
        });
    }, [form, formResponsesState]);

    useEffect(() => {
        if (!isLoggedIn()) {
            nav("/login")
        }
    }, [nav]);

    const formResponses = useFormResponses(formID);

    if (!formResponses) {
        return (
            <div className="page form responses">
                <div className="form-response-head section">
                    <h1>Invalid form!</h1>
                </div>
            </div>
        );
    }

    return (
        <FormResponsesContext.Provider value={formResponsesState}>
            <FormResponsesDispatchContext value={dispatch}>
                <div className="page form responses">
                    <div className="form-response-head section">
                        <h1>{formResponses.title}</h1>
                        <div className="data">
                            <div className="stat">Responses: {formResponses.totalResponses}</div>
                        </div>
                    </div>
                    <div className="questions section">
                        {formResponses.questionResponses.map(q => <FormQuestionResponses
                            questionID={q.id}
                            questionType={q.type}
                            key={q.id}/>)}
                    </div>

                </div>
            </FormResponsesDispatchContext>
        </FormResponsesContext.Provider>
    );
}
