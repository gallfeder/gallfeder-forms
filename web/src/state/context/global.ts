import {createContext, type Dispatch, useContext} from "react";
import {defaultFormState, type GlobalState, type GlobalStateAction} from "../global/types.ts";

export const GlobalContext = createContext<GlobalState>(defaultFormState);
export const GlobalDispatchContext = createContext<Dispatch<GlobalStateAction> | undefined>(undefined);

export const useFormState = (): GlobalState => {
    return useContext(GlobalContext);
}
export const useFormDispatch = (): Dispatch<GlobalStateAction> | undefined => {
    return useContext(GlobalDispatchContext);
}
