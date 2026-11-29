import {QuestionType} from "../../shared/enums.ts";
import {ChoiceQuestion} from "./ChoiceQuestion.tsx";
import type {FormQuestionProperties} from "../../shared/properties.ts";
import {TextInputQuestion} from "./TextInputQuestion.tsx";
import {InternalNoticeMockQuestion} from "./InternalNoticeMockQuestion.tsx";
import type {ReactElement} from "react";
import "./FormQuestion.css";
import {CreateQuestionButton} from "../CreateQuestionButton.tsx";

interface Properties extends FormQuestionProperties{
    addQuestionCallback?: (t: QuestionType) => void;
    forceAddQuestionSection?: boolean
}

export const FormQuestion = ({question, respondableSettings, editableSettings, addQuestionCallback, forceAddQuestionSection = false}: Properties) => {
    let qElem: ReactElement = <h3>Invalid question type</h3>;
    if (question.type == QuestionType.Choice) {
        qElem = <ChoiceQuestion
            question={question}
            respondableSettings={respondableSettings}
            editableSettings={editableSettings}
        />;
    }
    if (question.type == QuestionType.Input) {
        qElem = <TextInputQuestion
            question={question}
            respondableSettings={respondableSettings}
            editableSettings={editableSettings}
        />;
    }
    if (question.type == QuestionType.InternalNotice) {
        qElem = <InternalNoticeMockQuestion
            question={question}
            respondableSettings={respondableSettings}
            editableSettings={editableSettings}
        />;
    }

    const isFocussed = editableSettings?.currentlyFocussed == question.id;

    return (<>
        {qElem}
        {(isFocussed || forceAddQuestionSection) && addQuestionCallback ? <CreateQuestionButton addQuestionCallback={addQuestionCallback} /> : <></>}
    </>)
}
