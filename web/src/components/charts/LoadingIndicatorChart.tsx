import "./LoadingIndicatorChart.css";
import {GoogleMaterialSymbol} from "../GoogleMaterialSymbol.tsx";

export const LoadingIndicatorChart = () => {

    return (
        <div className="chart loading-indicator">
            <p className="loading">Please stand by while the responses to this question are loaded...</p>
            <div>
                <GoogleMaterialSymbol iconName="progress_activity" />
            </div>
        </div>
    );
}