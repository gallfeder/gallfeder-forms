import {GlobalContext, GlobalDispatchContext} from "./context.ts";
import {type ReactNode, useReducer} from "react";
import globalReducer from "./globalReducer.ts";
import {defaultFormState} from "./types.ts";

interface Properties {
    children: ReactNode;
}

export const GlobalStateProvider = ({children}: Properties) => {
    const [state, dispatch] = useReducer(globalReducer, defaultFormState)

    return (
        <GlobalContext.Provider value={state}>
            <GlobalDispatchContext value={dispatch}>
                {children}
            </GlobalDispatchContext>
        </GlobalContext.Provider>
    )
}