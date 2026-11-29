import {BrowserRouter, Route, Routes} from "react-router-dom";
import {FormResponsePage} from "./pages/form/FormResponsePage.tsx";
import {LoginPage} from "./pages/LoginPage.tsx";
import {OverviewPage} from "./pages/OverviewPage.tsx";
import {FormModifyPages} from "./pages/form/FormModifyPages.tsx";
import {FormModifySubpages} from "./shared/enums.ts";
import {GlobalStateProvider} from "./state/global/GlobalStateProvider.tsx";

export const App = () => {
    return (
        <BrowserRouter>
            <GlobalStateProvider>
                <Routes>
                    <Route path="/" element={<OverviewPage></OverviewPage>}></Route>
                    <Route path="/login" element={<LoginPage></LoginPage>}></Route>
                    <Route path="/form/:formID/respond" element={<FormResponsePage></FormResponsePage>}></Route>
                    <Route path="/form/:formID/edit" element={<FormModifyPages subpage={FormModifySubpages.Edit}></FormModifyPages>}></Route>
                    <Route path="/form/:formID/responses" element={<FormModifyPages subpage={FormModifySubpages.Responses}></FormModifyPages>}></Route>
                </Routes>
            </GlobalStateProvider>
        </BrowserRouter>
    );
}

