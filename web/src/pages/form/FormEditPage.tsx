import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import {type Form, type HTTPResponse, NIL_UUID, type Question, type UUID} from "../../shared/types.ts";
import {FormQuestion} from "../../components/questions/FormQuestion.tsx";
import {getDifferencesBetweenForms} from "../../shared/form_difference.ts";
import {FittingTextArea} from "../../components/FittingTextArea.tsx";
import {isLoggedIn} from "../../shared/checks.ts";
import {QuestionTypes} from "../../shared/enums.ts";
import {GoogleMaterialSymbol} from "../../components/GoogleMaterialSymbol.tsx";
import {API_BASE_URL} from "../../shared/general.ts";
import "./form_pages.css";
import {Button} from "../../components/Button.tsx";
import {useGlobalDispatch} from "../../state/context/global.ts";
import useForm from "../../state/global/hooks/useForm.ts";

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

    const [editedForm, setEditedForm] = useState<Form | undefined>(originalForm ? structuredClone(originalForm) : undefined);
    const [currentlyFocussed, setFocussed] = useState<UUID>("");
    const [createdQuestions, setCreatedQuestions] = useState<number>(0);
    const [isTryingToSave, setTryingToSave] = useState<boolean>(false);

    const titleEdit = useRef<HTMLInputElement>(null);
    const descriptionEdit = useRef<HTMLTextAreaElement>(null);


    useEffect(() => {
        if (!originalForm || editedForm) return;

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEditedForm(structuredClone(originalForm));

        if (titleEdit.current) {
            titleEdit.current.value = originalForm.title;
        }
        if (descriptionEdit.current) {
            descriptionEdit.current.value = originalForm.description.replaceAll("\\n", "\n");
        }
    }, [editedForm, originalForm])


    const notifyQuestionEdit =  (question: Question) => {
        setEditedForm((prev) => {
            if (!prev) return prev;

            const questions = prev.questions;
            const index = questions.findIndex(q => q.id == question.id);
            if (index == -1) {
                questions.push(question);
                return prev;
            }
            questions[index] = question;
            return { ...prev, questions: questions };
        });

    }
    const editTitle = (updatedTitle: string) => {
        setEditedForm(prev => {
            if (!prev) return prev;
            return { ...prev, title: updatedTitle };
        });
    }

    const editDescription = (updatedDescription: string) => {
        setEditedForm(prev => {
            if (!prev) return prev;
            return { ...prev, description: updatedDescription };
        });
    }

    const editTitleInput = (obj: HTMLInputElement) => {
        if (obj.value.length >= 64 || obj.value.length == 0) {
            obj.classList.add("has-issue");
        } else {
            obj.classList.remove("has-issue");
        }
    }

    const addQuestion = (qt: QuestionTypes) => {
        if (!formID) return;
        const q = {
            formID: formID,
            id: `created-${createdQuestions}`,
            index: 0,
            type: qt,
            meta: {
                question: ""
            }
        };
        setEditedForm(prev => {
            if (!prev) return prev;

            const questions = prev.questions;
            if (questions == null) {
                return { ...prev, questions: [q] };
            }

            if (questions.findIndex(quest => quest.id == q.id) != -1) {
                return prev;
            }
            questions.push(q);
            return { ...prev, questions: questions };
        });
        setFocussed(q.id);
        setCreatedQuestions(createdQuestions + 1);
    }

    const save = () => {
        if (!editedForm || !originalForm || !dispatch) return;

        if (editedForm.title.length >= 64 || editedForm.title.length == 0) {
            console.log("Did not initialise saving anything as the current title is invalid!");
            return;
        }
        setTryingToSave(true);
        const differences = getDifferencesBetweenForms(originalForm, editedForm);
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
                    setEditedForm({ ...originalForm });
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
                    ...editedForm,
                    questions: [
                        ...editedForm.questions.filter(q => !q.id.startsWith("created-")),
                        ...resp.data
                    ]
                }
                dispatch({type: "EDIT_FORM", payload: { form: form } });

                setEditedForm(form);
                console.log("Saved successfully!");
            })
            .catch(reason => {
                console.error("Failed to save: " + reason);
                setTryingToSave(false);
                setEditedForm({ ...originalForm });
                return;
            });
    }

    if (!editedForm) {
        return (
            <h1>Invalid form!</h1>
        );
    }

    return (
        <div>
            <div className="page form edit">
                <div className="form-response-head section">
                    <input
                        type="text"
                        className="usable edit-title"
                        defaultValue={editedForm.title}
                        ref={titleEdit}
                        onFocus={() => setFocussed("")}
                        onChange={e => editTitleInput(e.target)}
                        onBlur={e => editTitle(e.target.value)}
                        placeholder="Form title..."
                    />
                    <FittingTextArea
                        className="description"
                        ref={descriptionEdit}
                        onFocus={() => setFocussed("")}
                        initialValue={editedForm.description}
                        placeholder="A description of this form..."
                        onLeave={editDescription}
                    />
                </div>
                <div className="questions section">
                    {editedForm.questions.length != 0 ?
                        editedForm.questions.map((q, i) => <FormQuestion
                            question={{...q}}
                            editableSettings={{
                                questionEditedCallback: notifyQuestionEdit,
                                currentlyFocussed: currentlyFocussed,
                                notifyFocus: () => {
                                    setFocussed(q.id);
                                },
                            }}
                            respondableSettings={undefined}
                            addQuestionCallback={addQuestion}
                            key={q.id}
                            forceAddQuestionSection={i + 1 == editedForm.questions.length && currentlyFocussed == ""}
                        />)
                        :
                        <FormQuestion
                            question={{
                                id: NIL_UUID,
                                formID: editedForm.id,
                                type: QuestionTypes.InternalNotice,
                                index: 0,
                                meta: {
                                    question: "There are no questions!"
                                }
                            }}
                            respondableSettings={undefined}
                            addQuestionCallback={addQuestion}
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
                        onFocus={() => setFocussed("")}
                    ><GoogleMaterialSymbol iconName={isTryingToSave ? "progress_activity" : "save"} /> Save changes
                    </Button>
                </div>
            </div>
        </div>
    );
}
