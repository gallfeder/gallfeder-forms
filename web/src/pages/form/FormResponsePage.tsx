import {useParams} from "react-router-dom";
import {useEffect, useReducer, useState} from "react";
import {type Form, type Question, type QuestionAnswer, type UUID} from "../../shared/types.ts";
import {FormQuestion} from "../../components/questions/FormQuestion.tsx";
import {API_BASE_URL} from "../../shared/general.ts";
import "./form_pages.css";
import {Button} from "../../components/Button.tsx";
import useForm from "../../state/global/hooks/useForm.ts";
import {FormContext, FormDispatchContext} from "../../state/form/context.ts";
import formReducer from "../../state/form/formReducer.ts";

// @ts-expect-error enum
enum ResponseStatus {
    Respondable,
    Responded,
}

export const FormResponsePage = () => {
    const {formID} = useParams();

    const form = useForm(formID);
    const [formState, dispatch] = useReducer(formReducer, form ? {
        ...structuredClone<Form>(form),
        questions: new Map<UUID, Question>(form.questions.map(q => [q.id, q])),

        createdQuestions: 0,
        currentlyFocussedQuestion: "",

        respondable: true,
        editable: false,

        answers: new Map<UUID, QuestionAnswer>(),
    } : undefined);

    useEffect(() => {
        if (!form || formState) return;

        dispatch({
            type: "LOAD_FORM",
            payload: structuredClone(form)
        });

        dispatch({
            type: "EDIT_FORM_USAGE_PARAMETERS",
            payload: {editable: true, respondable: false},
        });
    }, [form, formState]);

    const [status, setStatus] = useState<ResponseStatus>(ResponseStatus.Respondable);

    const submit = () => {
        if (!formID || !formState?.answers) return;

        fetch(`${API_BASE_URL}/api/forms/${formID}/responses`, {
            method: "POST",
            body: JSON.stringify({
                answers: Array.from(formState.answers).map(e => e[1]),
            })
        }).then(() => {
            setStatus(ResponseStatus.Responded);
        });
    }

    if (!form) {
        return (
            <div className="page form response invalid">
                <div className="section">
                    <h1>Could not find the form you were looking for!</h1>
                    <p>We unfortunatly could not find the form. Did you mistype the link?</p>
                </div>
            </div>
        )
    }

    if (status == ResponseStatus.Responded) {
        return (
            <div className="page form response responed">
                <div className="section">
                    <h1>Thank you for responding!</h1>
                    <p>Thank you for taking your time and responding to this form.</p>
                    <Button
                        styleType="secondary"
                        onClick={() => {
                            dispatch({type: "CLEAR_ANSWERS", payload: undefined});
                            setStatus(ResponseStatus.Respondable);
                        }}
                    >Submit a new response</Button>
                </div>
            </div>
        );
    }

    return (
        <FormContext.Provider value={formState}>
            <FormDispatchContext value={dispatch}>
                <div className="page form response">
                    <div className="form-response-head section">
                        <h1>{form.title}</h1>
                        <div className="description">
                            {form.description.split("\\n").map(line => <p className="line">{line}</p>)}
                        </div>
                    </div>
                    <div className="questions section">
                        {form.questions ?
                            form.questions.map(q => <FormQuestion
                                questionID={q.id}
                                questionType={q.type}
                                key={q.id}
                            />)
                            :
                            <div className="notice">
                                <h3>There are no questions. Create one!</h3>
                            </div>
                        }
                    </div>
                    <div className="control section">
                        <Button styleType="primary" className="submit" onClick={submit}>Submit</Button>
                    </div>
                </div>
            </FormDispatchContext>
        </FormContext.Provider>
    );
}
