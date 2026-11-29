import {useParams} from "react-router-dom";
import {useState} from "react";
import {NIL_UUID, type Question, type QuestionAnswer} from "../../shared/types.ts";
import {FormQuestion} from "../../components/questions/FormQuestion.tsx";
import {QuestionTypes} from "../../shared/enums.ts";
import {API_BASE_URL} from "../../shared/general.ts";
import "./form_pages.css";
import {Button} from "../../components/Button.tsx";
import useForm from "../../state/global/hooks/useForm.ts";

// @ts-expect-error enum
enum ResponseStatus {
    Respondable,
    Responded,
}

export const FormResponsePage = () => {
    const {formID} = useParams();

    const form = useForm(formID);

    const [answers, setAnswers] = useState<QuestionAnswer[]>([]);
    const [status, setStatus] = useState<ResponseStatus>(ResponseStatus.Respondable);

    const notifyAnswerChange =  (answer: QuestionAnswer) => {
        setAnswers((prevState) => {
            const index = prevState.findIndex(a => a.questionID == answer.questionID);
            if (index == -1) {
                prevState.push(answer);
                return prevState;
            }
            prevState[index] = answer;
            return prevState;
        });
    }

    const submit = () => {
        if (!formID) return;

        fetch(`${API_BASE_URL}/api/forms/${formID}/responses`, {
            method: "POST",
            body: JSON.stringify({
                answers: answers
            })
        }).then(() => {
            setStatus(ResponseStatus.Responded);
        });
    }


    const getCurrentAnswer = (q: Question): QuestionAnswer => {
        const answer = answers.find(a => a.questionID == q.id);
        if (answer != undefined) {
            return answer;
        }
        return {
            questionID: q.id,
            type: q.type,
            meta: {
                selectedChoices: [],
                writtenText: ""
            }
        }
    }

    if (!form) {
        return (
            <div className="page form response invalid">
                <div className="section">
                    <h1>Could not find the form you were looking for!</h1>
                    <p>We unfortunatly could not find the form. Did you mistype the link?</p>
                </div>
            </div>
        )
    }

    if (status == ResponseStatus.Responded) {
        return (
            <div className="page form response responed">
                <div className="section">
                    <h1>Thank you for responding!</h1>
                    <p>Thank you for taking your time and responding to this form.</p>
                    <Button
                        styleType="secondary"
                        onClick={() => {
                            setAnswers([]);
                            setStatus(ResponseStatus.Respondable);
                        }}
                    >Submit a new response</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="page form response">
            <div className="form-response-head section">
                <h1>{form.title}</h1>
                <div className="description">
                    {form.description.split("\\n").map(line => <p className="line">{line}</p>)}
                </div>
            </div>
            <div className="questions section">
                {form.questions ?
                    form.questions.map(q => <FormQuestion
                        question={q}
                        respondableSettings={{
                            currentAnswer: getCurrentAnswer(q),
                            answerChangeCallback: notifyAnswerChange
                        }}
                        editableSettings={undefined}
                        key={q.id}
                    />)
                    :
                    <FormQuestion
                        question={{
                            id: NIL_UUID,
                            formID: form.id,
                            type: QuestionTypes.InternalNotice,
                            index: 0,
                            meta: {
                                question: "There are no questions yet!"
                            }
                        }}
                        respondableSettings={undefined}
                        editableSettings={undefined}
                    />
                }
            </div>
            <div className="control section">
                <Button styleType="primary" className="submit" onClick={submit}>Submit</Button>
            </div>
        </div>
    );
}
