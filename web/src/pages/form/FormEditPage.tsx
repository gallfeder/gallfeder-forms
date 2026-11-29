import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useReducer, useRef, useState} from "react";
import {type Form, type HTTPResponse, NIL_UUID, type Question} from "../../shared/types.ts";
import {FormQuestion} from "../../components/questions/FormQuestion.tsx";
import {getDifferencesBetweenForms} from "../../shared/form_difference.ts";
import {FittingTextArea} from "../../components/FittingTextArea.tsx";
import {isLoggedIn} from "../../shared/checks.ts";
import {QuestionType} from "../../shared/enums.ts";
import {GoogleMaterialSymbol} from "../../components/GoogleMaterialSymbol.tsx";
import {API_BASE_URL} from "../../shared/general.ts";
import "./form_pages.css";
import {Button} from "../../components/Button.tsx";
import {useGlobalDispatch} from "../../state/global/context.ts";
import useForm from "../../state/global/hooks/useForm.ts";
import formReducer from "../../state/form/formReducer.ts";
import {FormContext, FormDispatchContext} from "../../state/form/context.ts";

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

        createdQuestions: 0,
        currentlyFocussedQuestion: "",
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

        if (titleEdit.current) {
            titleEdit.current.value = originalForm.title;
        }
        if (descriptionEdit.current) {
            descriptionEdit.current.value = originalForm.description.replaceAll("\\n", "\n");
        }
    }, [formState, originalForm])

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
        const differences = getDifferencesBetweenForms(originalForm, formState);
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
                const form = {
                    ...formState,
                    questions: [
                        ...formState.questions.filter(q => !q.id.startsWith("created-")),
                        ...resp.data
                    ]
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
                        {formState.questions.length != 0 ?
                            formState.questions.map((q, i) => <FormQuestion
                                question={{...q}}
                                editableSettings={{
                                    questionEditedCallback: q => dispatchEditedForm({type: "EDIT_QUESTION", payload: q}),
                                    currentlyFocussed: formState.currentlyFocussedQuestion,
                                    notifyFocus: () => {
                                        dispatchEditedForm({type: "EDIT_FOCUSSED_QUESTION", payload: q.id});
                                    },
                                }}
                                respondableSettings={undefined}
                                addQuestionCallback={qt => dispatchEditedForm({type: "ADD_QUESTION", payload: qt})}
                                key={q.id}
                                forceAddQuestionSection={i + 1 == formState.questions.length && formState.currentlyFocussedQuestion == ""}
                            />)
                            :
                            <FormQuestion
                                question={{
                                    id: NIL_UUID,
                                    formID: formState.id,
                                    type: QuestionType.InternalNotice,
                                    index: 0,
                                    meta: {
                                        question: "There are no questions!"
                                    }
                                }}
                                respondableSettings={undefined}
                                addQuestionCallback={qt => dispatchEditedForm({type: "ADD_QUESTION", payload: qt})}
                                forceAddQuestionSection
                                editableSettings={undefined}
                            />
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
