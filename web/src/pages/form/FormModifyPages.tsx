import {FormEditPage} from "./FormEditPage.tsx";
import {FormResponsesPage} from "./FormResponsesPage.tsx";
import {FormEditPageHeader} from "../../components/header/FormEditPageHeader.tsx";
import {FormModifySubpages} from "../../shared/enums.ts";


interface Properties {
    subpage: FormModifySubpages
}

export const FormModifyPages = ({subpage}: Properties) => {

    const getPage = () => {
        switch (subpage) {
            case FormModifySubpages.Edit: return (<FormEditPage />);
            case FormModifySubpages.Responses: return (<FormResponsesPage />);
        }
    };

    return (
        <div>
            <FormEditPageHeader signalEditTitle={() => {}}></FormEditPageHeader>
            {getPage()}
        </div>
    );

}