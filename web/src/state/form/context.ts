import {createContext, type Dispatch, useContext} from "react";
import type {FormState, FormStateAction} from "./types.ts";

export const FormContext = createContext<FormState | undefined>(undefined);
export const FormDispatchContext = createContext<Dispatch<FormStateAction> | undefined>(undefined);

export const useFormState = (): FormState | undefined => {
    return useContext(FormContext);
}
export const useFormDispatch = (): Dispatch<FormStateAction> | undefined => {
    return useContext(FormDispatchContext);
}
