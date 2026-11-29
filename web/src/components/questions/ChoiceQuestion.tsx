import type {FormQuestionProperties} from "../../shared/properties.ts";
import {type ChoiceQuestionOption, type Question, type QuestionAnswer} from "../../shared/types.ts";
import {useEffect, useRef} from "react";
import {GoogleMaterialSymbol} from "../GoogleMaterialSymbol.tsx";
import "./ChoiceQuestion.css";
import {Button} from "../Button.tsx";
import {useFormDispatch, useFormState} from "../../state/form/context.ts";
import {QuestionType} from "../../shared/enums.ts";

export const ChoiceQuestion = ({questionID}: FormQuestionProperties) => {
    const form = useFormState();
    const dispatch = useFormDispatch();
    const question = form?.questions.get(questionID);

    const elem = useRef<HTMLDivElement>(null);
    const qInputElem = useRef<HTMLInputElement>(null);

    const isFocussed = form?.currentlyFocussedQuestion == questionID;

    useEffect(() => {
        if (isFocussed) {
            qInputElem.current?.focus();
        }
    }, [isFocussed]);

    const opts = question?.meta.choiceOptions ?? [];

    const addOption = () => {
        if (!question || !dispatch || !(form?.editable)) {
            return;
        }

        const n = (question?.meta.choiceOptions?.length ?? 0) + 1;
        const optTxt = `Option ${n}`;
        const options = question.meta.choiceOptions ?? [];
        if (options.findIndex(o => o.text == optTxt) != -1) {
            return;
        }

        const q: Question = {
            ...question,
            meta: {
                ...question!.meta,
                choiceOptions: [...options, {text: optTxt}],
            }
        }

        dispatch({type: "EDIT_QUESTION", payload: q});
    }

    const updateAnswer = (opt: ChoiceQuestionOption) => {
        if (!form || !form.respondable || !dispatch) {
            return;
        }
        const answer: QuestionAnswer = {
            questionID: questionID,
            type: QuestionType.Choice,
            meta: {
                selectedChoices: [opt]
            }
        }
        dispatch({type: "EDIT_ANSWER", payload: answer})
    }

    const isSelected = (opt: ChoiceQuestionOption) => {
        if (!form || !form.respondable) {
            return false;
        }
        const selChoices = form.answers?.get(questionID)?.meta.selectedChoices ?? [];
        return selChoices.findIndex(o => o.text == opt.text) != -1;
    }

    const editLabelText = (previousOpt: ChoiceQuestionOption, changedOpt: ChoiceQuestionOption) => {
        if (!form || !form.editable || !question || !dispatch || previousOpt.text == changedOpt.text) {
            return;
        }

        const options = Array.from(opts).filter(o => o.text != previousOpt.text);

        if (options.length == opts.length) {
            return;
        }

        const q: Question = {
            ...question,
            meta: {
                ...question.meta,
                choiceOptions: [
                    ...options,
                    changedOpt
                ]
            }
        }

        dispatch({type: "EDIT_QUESTION", payload: q});
    }

    const editQuestionText = (changed: string) => {
        if (!form || !form.editable || !question || !dispatch || question.meta.question == changed) {
            return;
        }
        const q: Question = {
            ...question,
            meta: {
                ...question.meta,
                question: changed
            }
        }

        dispatch({type: "EDIT_QUESTION", payload: q});
    }

    const focusElement = () => {
        if (isFocussed || !(form?.editable) || !dispatch) {
            return;
        }
        dispatch({type: "EDIT_FOCUSSED_QUESTION", payload: questionID});
    }

    if (!question || !form) {
        return (
            <div className="question choice">
                <h2>Failed to load choice question!</h2>
            </div>
        )
    }

    if (form.respondable || !isFocussed) {
        return (
            <div
                className="question choice"
                ref={elem}
                onClick={focusElement}
            >
                <h2>{question.meta.question == "" ? "Unset question" : question.meta.question}</h2>
                {opts.map((opt: ChoiceQuestionOption) => {
                    return (
                        <label key={opt.text}>
                            <input type="radio"
                                   defaultValue={opt.text}
                                   name={questionID}
                                   defaultChecked={isSelected(opt)}
                                   disabled={!form.respondable}
                                   onChange={() => updateAnswer(opt)}
                            />
                            <span>{opt.text}</span>
                        </label>
                    );
                })}
            </div>
        );
    }

    return (
        <div
            className="question choice editable"
            ref={elem}
        >
            <input
                className="edit-question-text usable"
                type="text"
                defaultValue={question.meta.question}
                ref={qInputElem}
                placeholder="Question..."
                onBlur={e => editQuestionText(e.target.value)}
            ></input>

            {opts.map((opt: ChoiceQuestionOption) => {
                return (
                    <label key={opt.text}>
                        <input type="radio"
                               value={opt.text}
                               name={questionID}
                               defaultChecked={isSelected(opt)}
                               disabled={true}
                               onChange={() => updateAnswer(opt)}
                        />
                        <input
                            className="edit-label-text usable"
                            type="text"
                            defaultValue={opt.text}
                            autoFocus={opt.text == `Option ${opts.length}`}
                            placeholder="Choice option"
                            onBlur={e => editLabelText(opt, {text: e.target.value})}
                        ></input>
                    </label>
                );
            })}
            <Button
                styleType="no-styling"
                className="option"
                onClick={addOption}
            >
                <GoogleMaterialSymbol iconName="add" />
                <div className="edit-label-text">Add option</div>
            </Button>
        </div>
    );
}
