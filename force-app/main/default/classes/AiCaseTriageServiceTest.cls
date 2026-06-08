@IsTest
private class AiCaseTriageServiceTest {
    @IsTest
    static void classifiesAccessCaseAndRequiresReview() {
        Case supportCase = new Case(
            Subject = 'Customer cannot access purchased analytics workspace',
            Origin = 'Portal',
            Priority = 'High',
            Status = 'New'
        );
        insert supportCase;

        Test.startTest();
        AiCaseTriageService.Recommendation result = AiCaseTriageService.recommend(supportCase.Id);
        AiCaseTriageService.publishOutcome(result);
        Test.stopTest();

        System.assertEquals('Access', result.intent);
        System.assertEquals('Service Operations', result.ownerQueue);
        System.assertEquals(true, result.humanReviewRequired);
        System.assert(result.confidenceScore >= 90, 'High priority access cases should be routed confidently.');
    }

    @IsTest
    static void classifiesBillingCaseForTierOne() {
        Case supportCase = new Case(
            Subject = 'Invoice total does not match renewal quote',
            Origin = 'Email',
            Priority = 'Medium',
            Status = 'New'
        );
        insert supportCase;

        AiCaseTriageService.Recommendation result = AiCaseTriageService.recommend(supportCase.Id);

        System.assertEquals('Billing', result.intent);
        System.assertEquals('Tier 1 Support', result.ownerQueue);
        System.assertEquals(false, result.humanReviewRequired);
    }
}
