import {useNavigate, useParams} from "react-router-dom";
import {useEffect} from "react";
import {isLoggedIn} from "../../shared/checks.ts";
import {FormQuestionResponses} from "../../components/questions/responses/FormQuestionResponses.tsx";
import "./form_pages.css";
import useFormResponses from "../../state/global/hooks/useFormResponses.ts";


export const FormResponsesPage = () => {
    const {formID} = useParams()
    const nav = useNavigate();

    useEffect(() => {
        if (!isLoggedIn()) {
            nav("/login")
        }
    }, [nav]);

    const formResponses = useFormResponses(formID);

    if (!formResponses) {
        return (
            <div className="page form responses">
                <div className="form-response-head section">
                    <h1>Invalid form!</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="page form responses">
            <div className="form-response-head section">
                <h1>{formResponses.title}</h1>
                <div className="data">
                    <div className="stat">Responses: {formResponses.totalResponses}</div>
                </div>
            </div>
            <div className="questions section">
                {formResponses.questionResponses.map(q => <FormQuestionResponses
                    question={structuredClone(q)}
                    key={q.id}/>)}
            </div>

        </div>
    );
}
