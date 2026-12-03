import {FormsOverviewContextBar} from "./FormsOverviewContextBar.tsx";
import {FormOverviewElement} from "./FormOverviewElement.tsx";
import "./EditableFormsOverview.css";
import useFormsOverview from "../../state/global/hooks/useFormsOverview.ts";

export const EditableFormsOverview = () => {
    const formOverviews = useFormsOverview()

    return (
        <div className="section editable-forms-overview">
            <div className="head">
                <h2>Edit form</h2>
                <FormsOverviewContextBar />
            </div>

            <div className="form-overviews">
                {
                    (() => {
                        if (!formOverviews) {
                            return <p className="hint">Loading forms you can edit...</p>;
                        }
                        if (formOverviews.length == 0) {
                            return <p className="hint">You don't have any editable forms. Go ahead and create one!</p>;
                        }
                        return formOverviews.map(fo => <FormOverviewElement form={fo} key={fo.id} />);
                    })()
                }

            </div>
        </div>

    );
}
