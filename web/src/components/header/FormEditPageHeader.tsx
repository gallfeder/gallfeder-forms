import { Button } from "../Button.tsx";
import {GoogleMaterialSymbol} from "../GoogleMaterialSymbol.tsx";
import "./FormEditPageHeader.css";
import {useParams} from "react-router-dom";
import useForm from "../../state/global/hooks/useForm.ts";

interface Properties {
    signalEditTitle: () => void
}

export const FormEditPageHeader = ({signalEditTitle}: Properties) => {
    const {formID} = useParams();
    const formTitle = useForm(formID)?.title ?? "Invalid form";

    return (
        <nav className="header-bar">
            <div className="left">
                <Button styleType="no-styling" className="back" href="/"><GoogleMaterialSymbol iconName={"arrow_back"} /></Button>
                <h3 onDoubleClick={signalEditTitle}>{formTitle}</h3>
            </div>
            <div className="center panels">
                <Button styleType="no-styling" disabled={formID == undefined} href={`/form/${formID}/edit`}>Edit</Button>
                <Button styleType="no-styling" disabled={formID == undefined} href={`/form/${formID}/responses`}>Responses</Button>
            </div>
            <div className="right">

            </div>
        </nav>
    );
}