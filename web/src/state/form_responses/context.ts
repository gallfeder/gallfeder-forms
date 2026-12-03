import {createContext, type Dispatch, useContext} from "react";
import type {FormResponsesState, FormResponsesStateAction} from "./types.ts";

export const FormResponsesContext = createContext<FormResponsesState | undefined>(undefined);
export const FormResponsesDispatchContext = createContext<Dispatch<FormResponsesStateAction> | undefined>(undefined);

export const useFormResponsesState = (): FormResponsesState | undefined => {
    return useContext(FormResponsesContext);
}
export const useFormResponsesDispatch = (): Dispatch<FormResponsesStateAction> | undefined => {
    return useContext(FormResponsesDispatchContext);
}
