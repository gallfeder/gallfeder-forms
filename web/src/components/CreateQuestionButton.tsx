import {GoogleMaterialSymbol} from "./GoogleMaterialSymbol.tsx";
import {QUESTION_TYPES_SELECTOR_ENTRIES} from "../shared/types.ts";
import {QuestionTypeSelector} from "./QuestionTypeSelector.tsx";
import {useState} from "react";
import "./CreateQuestionButton.css";
import {Button} from "./Button.tsx";
import {useFormDispatch} from "../state/form/context.ts";


export const CreateQuestionButton = () => {
    const [expanded, setExpanded] = useState<boolean>(false);

    const dispatch = useFormDispatch();

    return (
        <div className="add-question">
            <div className="head">
                <Button
                    styleType="secondary"
                    onClick={() => setExpanded(!expanded)}
                >
                    <GoogleMaterialSymbol iconName="add_circle" /> Add question
                </Button>
            </div>

            {expanded ?
                (dispatch ?
                    <QuestionTypeSelector
                        entries={QUESTION_TYPES_SELECTOR_ENTRIES}
                        onClick={qt => dispatch({type: "ADD_QUESTION", payload: qt})}
                    /> :
                    <p>This element was not correctly placed within a form!</p>
                ) :
                <></>
            }
        </div>
    );
}