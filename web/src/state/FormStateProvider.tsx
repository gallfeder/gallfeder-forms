import {FormContext, FormDispatchContext} from "./context/form.ts";
import {type ReactNode, useReducer} from "react";
import {formReducer} from "./form/form_reducer.ts";
import {defaultFormState} from "./form/types.ts";

interface Properties {
    children: ReactNode;
}

export const FormStateProvider = ({children}: Properties) => {

    const [state, dispatch] = useReducer(formReducer, defaultFormState)

    return (
        <FormContext.Provider value={state}>
            <FormDispatchContext value={dispatch}>
                {children}
            </FormDispatchContext>
        </FormContext.Provider>
    )
}