import type {FormQuestionProperties} from "../../shared/properties.ts";
import {useEffect, useRef} from "react";
import {useFormDispatch, useFormState} from "../../state/form/context.ts";

export const TextInputQuestion = ({questionID}: FormQuestionProperties) => {
    const form = useFormState();
    const dispatch = useFormDispatch();
    const question = form?.questions.get(questionID);

    const inputElem = useRef<HTMLInputElement>(null)
    const qInputElem = useRef<HTMLInputElement>(null);

    const isFocussed = form?.currentlyFocussedQuestion == questionID;

    useEffect(() => {
        if (isFocussed) {
            qInputElem.current?.focus();
        }
    }, [isFocussed]);

    const updateAnswer = (text: string) => {
        if (!form || !form.respondable || !dispatch || !question) {
            return
        }

        dispatch({type: "EDIT_ANSWER", payload: {
            questionID: questionID,
            type: question?.type,
            meta: {
                writtenText: text
            }
        }});
    }

    const editQuestionText = (changed: string) => {
        if (!form || !form.editable || !question || !dispatch) {
            return;
        }

        dispatch({type: "EDIT_QUESTION", payload: {
            ...question,
            meta: {
                ...question.meta,
                question: changed
            }
        }});
    }

    const focusElement = () => {
        if (isFocussed || !(form?.editable) || !dispatch) {
            return;
        }
        dispatch({type: "EDIT_FOCUSSED_QUESTION", payload: questionID});
    }

    if (!form || !question) {
        return (
            <div className="question text-input">
                <h2>Failed to load text input!</h2>
            </div>
        );
    }

    if (form.respondable || !isFocussed) {
        return (
            <div
                className="question text-input"
                onClick={focusElement}
            >
                <h2>{question.meta.question == "" ? "Unset question" : question.meta.question}</h2>
                <input type="text"
                       ref={inputElem}
                       disabled={!form.respondable}
                       onChange={e => updateAnswer(e.target.value)}
                       placeholder={form.respondable ? "Your answer..." : "User answer"}
                />
            </div>
        );
    }

    return (
        <div
            className="question choice editable"
        >
            <input
                className="edit-question-text usable"
                type="text"
                defaultValue={question.meta.question}
                ref={qInputElem}
                onBlur={e => editQuestionText(e.target.value)}
                placeholder="Question..."
            ></input>

            <input type="text"
                   ref={inputElem}
                   disabled={true}
                   placeholder="User answer"
            />
        </div>
    );
}
