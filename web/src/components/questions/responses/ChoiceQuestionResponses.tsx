import type {
    FormQuestionProperties,
    NumberChartAssignment
} from "../../../shared/properties.ts";
import {useState} from "react";
import {NumberCharts} from "../../charts/NumberCharts.tsx";
import {NumberChartTypes} from "../../../shared/enums.ts";
import {ChartTypeSelector} from "../../charts/ChartTypeSelector.tsx";
import {NUMBER_CHART_TYPES_SELECTOR_ENTRIES} from "../../../shared/types.ts";
import {useFormResponsesState} from "../../../state/form_responses/context.ts";

export const ChoiceQuestionResponses = ({questionID}: FormQuestionProperties) => {
    const [chartType, setChartType] = useState<NumberChartTypes>(NumberChartTypes.BarChart);

    const form = useFormResponsesState();
    const question = form?.questionResponses.get(questionID);

    if (!question) {
        return (
            <div className="question choice responses">
                <h2>Loading question...</h2>
                <p className="loading">Please stand by while the responses to this question are loaded...</p>
            </div>
        )
    }

    return (
        <div
            className="question choice responses"
        >
            <h2>{question.meta.question}</h2>
            <ChartTypeSelector
                entries={NUMBER_CHART_TYPES_SELECTOR_ENTRIES}
                defaultSelected={NumberChartTypes.BarChart}
                onChange={type => setChartType(type)}
                identifier={`${question.formID}---${question.id}`}
            />
            <NumberCharts
                chartType={chartType}
                assignments={question.meta.choiceOptionsResponse.map(opt => {
                    return {value: opt.timesChosen, key: opt.text} as NumberChartAssignment;
                })}
            >
            </NumberCharts>
        </div>
    );
}
