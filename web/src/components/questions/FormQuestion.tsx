import {QuestionType} from "../../shared/enums.ts";
import {ChoiceQuestion} from "./ChoiceQuestion.tsx";
import {TextInputQuestion} from "./TextInputQuestion.tsx";
import type {ReactElement} from "react";
import "./FormQuestion.css";
import {CreateQuestionButton} from "../CreateQuestionButton.tsx";
import {useFormState} from "../../state/form/context.ts";
import type {UUID} from "../../shared/types.ts";

interface Properties {
    questionID: UUID;
    questionType: QuestionType;
}

export const FormQuestion = ({questionID, questionType}: Properties) => {
    const form = useFormState();

    let qElem: ReactElement = <h3>Invalid question type</h3>;

    switch (questionType) {
        case QuestionType.Choice:
            qElem = <ChoiceQuestion
                questionID={questionID}
            />;
            break;
        case QuestionType.Input:
            qElem = <TextInputQuestion
                questionID={questionID}
            />;
            break;
    }

    const isFocussed = form?.currentlyFocussedQuestion == questionID;

    return (<>
        {qElem}
        {isFocussed ? <CreateQuestionButton /> : <></>}
    </>)
}
