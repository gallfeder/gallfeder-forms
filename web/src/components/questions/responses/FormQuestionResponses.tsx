import {ChoiceQuestionResponses} from "./ChoiceQuestionResponses.tsx";
import {QuestionType} from "../../../shared/enums.ts";
import {TextInputQuestionResponses} from "./TextInputQuestionResponses.tsx";
import type {UUID} from "../../../shared/types.ts";

interface Properties {
    questionID: UUID;
    questionType: QuestionType;
}

export const FormQuestionResponses = ({questionID, questionType}: Properties) => {
    switch (questionType) {
        case QuestionType.Choice:
            return (<ChoiceQuestionResponses questionID={questionID} />);
        case QuestionType.Input:
            return (<TextInputQuestionResponses questionID={questionID} />);

        default:
            console.error("Failed to deduce question type of parsed question for a FormQuestionResponses component!");
            return (
                <div className="question">
                    <h2>Invalid question type!</h2>
                    <div>This question could not be interpreted (Type {questionType})!</div>
                </div>
            );
    }
}