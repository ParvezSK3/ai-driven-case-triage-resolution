import { LightningElement, api, wire } from 'lwc';
import recommend from '@salesforce/apex/AiCaseTriageService.recommend';

export default class AiCaseRecommendation extends LightningElement {
    @api recordId;
    recommendation;
    error;

    @wire(recommend, { caseId: '$recordId' })
    wiredRecommendation({ data, error }) {
        if (data) {
            this.recommendation = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.recommendation = undefined;
        }
    }
}
