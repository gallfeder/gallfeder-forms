import {GlobalContext, GlobalDispatchContext} from "./context/global.ts";
import {type ReactNode, useReducer} from "react";
import {formReducer} from "./global/form_reducer.ts";
import {defaultFormState} from "./global/types.ts";

interface Properties {
    children: ReactNode;
}

export const FormStateProvider = ({children}: Properties) => {

    const [state, dispatch] = useReducer(formReducer, defaultFormState)

    return (
        <GlobalContext.Provider value={state}>
            <GlobalDispatchContext value={dispatch}>
                {children}
            </GlobalDispatchContext>
        </GlobalContext.Provider>
    )
}