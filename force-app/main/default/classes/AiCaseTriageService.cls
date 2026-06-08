public with sharing class AiCaseTriageService {
    public class Recommendation {
        @AuraEnabled public Id caseId;
        @AuraEnabled public String intent;
        @AuraEnabled public String urgency;
        @AuraEnabled public String ownerQueue;
        @AuraEnabled public String recommendation;
        @AuraEnabled public Integer confidenceScore;
        @AuraEnabled public Boolean humanReviewRequired;
    }

    @AuraEnabled(cacheable=true)
    public static Recommendation recommend(Id caseId) {
        Case supportCase = [
            SELECT Id, Subject, Description, Priority, Origin, Account.Name
            FROM Case
            WHERE Id = :caseId
            WITH USER_MODE
            LIMIT 1
        ];

        return buildRecommendation(supportCase);
    }

    public static Recommendation buildRecommendation(Case supportCase) {
        String subject = String.valueOf(supportCase.Subject).toLowerCase();
        Recommendation result = new Recommendation();
        result.caseId = supportCase.Id;
        result.intent = classifyIntent(subject);
        result.urgency = String.isBlank(supportCase.Priority) ? 'Medium' : supportCase.Priority;
        result.humanReviewRequired = result.urgency == 'High' || result.urgency == 'Critical';
        result.ownerQueue = result.humanReviewRequired ? 'Service Operations' : 'Tier 1 Support';
        result.confidenceScore = result.humanReviewRequired ? 91 : 82;
        result.recommendation = buildNextBestAction(result.intent, result.humanReviewRequired);
        return result;
    }

    private static String classifyIntent(String subject) {
        if (subject.contains('invoice') || subject.contains('billing')) {
            return 'Billing';
        }
        if (subject.contains('access') || subject.contains('login') || subject.contains('sso')) {
            return 'Access';
        }
        if (subject.contains('shipment') || subject.contains('tracking') || subject.contains('order')) {
            return 'Order Status';
        }
        return 'Product Defect';
    }

    private static String buildNextBestAction(String intent, Boolean humanReviewRequired) {
        String reviewText = humanReviewRequired
            ? ' Require agent review before customer response.'
            : ' Agent can use the suggested macro after confirming context.';
        return 'Route case based on ' + intent + ' intent and attach the governed resolution playbook.' + reviewText;
    }

    public static void publishOutcome(Recommendation recommendation) {
        if (recommendation == null) {
            return;
        }

        Ai_Triage_Outcome__e outcome = new Ai_Triage_Outcome__e(
            CaseId__c = String.valueOf(recommendation.caseId),
            Intent__c = recommendation.intent,
            Urgency__c = recommendation.urgency,
            ConfidenceScore__c = recommendation.confidenceScore,
            HumanReviewRequired__c = recommendation.humanReviewRequired
        );

        EventBus.publish(outcome);
    }
}
