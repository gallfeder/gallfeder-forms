import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useReducer, useRef, useState} from "react";
import {type Form, type HTTPResponse, type Question, type UUID} from "../../shared/types.ts";
import {FormQuestion} from "../../components/questions/FormQuestion.tsx";
import {getDifferencesBetweenForms} from "../../shared/form_difference.ts";
import {FittingTextArea} from "../../components/FittingTextArea.tsx";
import {isLoggedIn} from "../../shared/checks.ts";
import {GoogleMaterialSymbol} from "../../components/GoogleMaterialSymbol.tsx";
import {API_BASE_URL} from "../../shared/general.ts";
import "./form_pages.css";
import {Button} from "../../components/Button.tsx";
import {useGlobalDispatch} from "../../state/global/context.ts";
import useForm from "../../state/global/hooks/useForm.ts";
import formReducer from "../../state/form/formReducer.ts";
import {FormContext, FormDispatchContext} from "../../state/form/context.ts";
import {CreateQuestionButton} from "../../components/CreateQuestionButton.tsx";

export const FormEditPage = () => {
    const nav = useNavigate();

    useEffect(() => {
        if (!isLoggedIn()) {
            nav("/login")
        }
    }, [nav]);

    const {formID} = useParams();
    const originalForm = useForm(formID);
    const dispatch = useGlobalDispatch();

    const [formState, dispatchEditedForm] = useReducer(formReducer, originalForm ? {
        ...structuredClone<Form>(originalForm),
        questions: new Map<UUID, Question>(originalForm.questions.map(q => [q.id, q])),

        createdQuestions: 0,
        currentlyFocussedQuestion: "",

        editable: true,
        respondable: false,
    } : undefined);

    const [isTryingToSave, setTryingToSave] = useState<boolean>(false);

    const titleEdit = useRef<HTMLInputElement>(null);
    const descriptionEdit = useRef<HTMLTextAreaElement>(null);


    useEffect(() => {
        if (!originalForm || formState) return;

        dispatchEditedForm({
            type: "LOAD_FORM",
            payload: structuredClone(originalForm)
        });

        dispatchEditedForm({
            type: "EDIT_FORM_USAGE_PARAMETERS",
            payload: {editable: true, respondable: false},
        });

        if (titleEdit.current) {
            titleEdit.current.value = originalForm.title;
        }
        if (descriptionEdit.current) {
            descriptionEdit.current.value = originalForm.description.replaceAll("\\n", "\n");
        }
    }, [formState, originalForm]);

    const editTitleInput = (obj: HTMLInputElement) => {
        if (obj.value.length >= 64 || obj.value.length == 0) {
            obj.classList.add("has-issue");
        } else {
            obj.classList.remove("has-issue");
        }
    }

    const save = () => {
        if (!formState || !originalForm || !dispatch) return;

        if (formState.title.length >= 64 || formState.title.length == 0) {
            console.log("Did not initialise saving anything as the current title is invalid!");
            return;
        }

        setTryingToSave(true);
        const differences = getDifferencesBetweenForms(originalForm, {
            ...formState,
            questions: Array.from(formState.questions).map(e => e[1]),
        });

        if (differences == undefined) {
            setTryingToSave(false);
            return;
        }

        fetch(`${API_BASE_URL}/api/forms/${originalForm.id}`, {
            method: "PATCH",
            credentials: "include",
            body: JSON.stringify(differences)
        })
            .then(r => {
                if (r.status != 200) {
                    console.error("Failed to save: " + r.status);
                    dispatchEditedForm({type: "LOAD_FORM", payload: structuredClone(originalForm)});
                    return undefined;
                }
                return r.json();
            })
            .then((resp: HTTPResponse<Question[]> | undefined) => {
                setTryingToSave(false);
                if (!resp) {
                    return;
                }
                const form: Form = {
                    ...formState,
                    questions: resp.data == null ?
                        Array.from(formState.questions).map(q => q[1]) :
                        [
                            ...Array.from(formState.questions).filter(q => !q[1].id.startsWith("created-")).map(e => e[1]),
                            ...resp.data
                        ]
                    ,
                }
                dispatch({type: "EDIT_FORM", payload: { form: form } });
                dispatchEditedForm({type: "LOAD_FORM", payload: form});

                console.log("Saved successfully!");
            })
            .catch(reason => {
                console.error("Failed to save: " + reason);
                setTryingToSave(false);
                dispatchEditedForm({type: "LOAD_FORM", payload: structuredClone(originalForm)});
                return;
            });
    }

    if (!formState) {
        return (
            <h1>Invalid form!</h1>
        );
    }

    const questions = Array.from(formState.questions).map(e => e[1]);
    return (
        <FormContext.Provider value={formState}>
            <FormDispatchContext value={dispatchEditedForm}>
                <div className="page form edit">
                    <div className="form-response-head section">
                        <input
                            type="text"
                            className="usable edit-title"
                            defaultValue={formState.title}
                            ref={titleEdit}
                            onFocus={() => dispatchEditedForm({type: "EDIT_FOCUSSED_QUESTION", payload: ""})}
                            onChange={e => editTitleInput(e.target)}
                            onBlur={e => dispatchEditedForm({type: "EDIT_TITLE", payload: e.target.value})}
                            placeholder="Form title..."
                        />
                        <FittingTextArea
                            className="description"
                            ref={descriptionEdit}
                            onFocus={() => dispatchEditedForm({type: "EDIT_FOCUSSED_QUESTION", payload: ""})}
                            initialValue={formState.description}
                            placeholder="A description of this form..."
                            onLeave={descr => dispatchEditedForm({type: "EDIT_DESCRIPTION", payload: descr})}
                        />
                    </div>
                    <div className="questions section">
                        {questions.length != 0 ?
                            questions.map(q => <FormQuestion
                                    questionID={q.id}
                                    questionType={q.type}
                                    key={q.id}
                                />
                            ) :
                            <div className="notice">
                                <h3>There are no questions. Create one!</h3>
                                <CreateQuestionButton />
                            </div>
                        }
                    </div>
                    <div className="control section">
                        <Button
                            styleType="primary"
                            className="save"
                            onClick={save}
                            disabled={isTryingToSave}
                            onFocus={() => dispatchEditedForm({type: "EDIT_FOCUSSED_QUESTION", payload: ""})}
                        ><GoogleMaterialSymbol iconName={isTryingToSave ? "progress_activity" : "save"} /> Save changes
                        </Button>
                    </div>
                </div>
            </FormDispatchContext>
        </FormContext.Provider>
    );
}
