import {createContext, type Dispatch, useContext} from "react";
import {defaultFormState, type FormState, type FormStateAction} from "../form/types.ts";

export const FormContext = createContext<FormState>(defaultFormState);
export const FormDispatchContext = createContext<Dispatch<FormStateAction> | undefined>(undefined);

export const useFormState = (): FormState => {
    return useContext(FormContext);
}
export const useFormDispatch = (): Dispatch<FormStateAction> | undefined => {
    return useContext(FormDispatchContext);
}
