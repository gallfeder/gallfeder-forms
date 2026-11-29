import {ChoiceQuestionResponses} from "./ChoiceQuestionResponses.tsx";
import {QuestionType} from "../../../shared/enums.ts";
import type {FormQuestionResponsesProperties} from "../../../shared/properties.ts";
import {TextInputQuestionResponses} from "./TextInputQuestionResponses.tsx";

export const FormQuestionResponses = ({question}: FormQuestionResponsesProperties) => {
    if (question.type == QuestionType.Choice) {
        return (<ChoiceQuestionResponses question={question} />);
    }
    if (question.type == QuestionType.Input) {
        return (<TextInputQuestionResponses question={question} />);
    }

    console.error("Failed to deduce question type of parsed question for a FormQuestionResponses component!");
    return (<div className="question">
        <h2>{question.meta.question}</h2>
        <div>This question could not be interpreted (Type {question.type})!</div>
    </div>);
}