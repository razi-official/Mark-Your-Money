import '../data/budget_model.dart';
import '../data/category_model.dart';

class ValidationService {
  // --------------------
  // Bucket limits
  // --------------------

  static const int savingsLimit = 6;
  static const int commitmentsLimit = 9;
  static const int spendingLimit = 15;

  static int limitForBucket(BudgetBucket bucket) {
    switch (bucket) {
      case BudgetBucket.savings:
        return savingsLimit;
      case BudgetBucket.commitments:
        return commitmentsLimit;
      case BudgetBucket.spending:
        return spendingLimit;
    }
  }

  // --------------------
  // Budget validation
  // --------------------

  static bool isBucketValid(Budget budget, BudgetBucket bucket) {
    return budget.unitsUsedForBucket(bucket) <= limitForBucket(bucket);
  }

  static bool isTotalBudgetValid(Budget budget) {
    return budget.remainingUnits >= 0;
  }

  static bool isBudgetFullyValid(Budget budget) {
    return isTotalBudgetValid(budget) &&
        BudgetBucket.values.every((bucket) => isBucketValid(budget, bucket));
  }

  // --------------------
  // Insurance logic
  // --------------------

  static bool hasInsurance(Budget budget) {
    for (final category in budget.categories) {
      final isInsuranceCategory =
          category.id == 'insurance' ||
          category.title.toLowerCase().contains('insurance');

      if (!isInsuranceCategory) continue;

      final selectedId = category.selectedOption?.id;
      return selectedId != null && selectedId != 'none';
    }

    return false;
  }

  static int insurancePenaltyUnits(Budget budget) {
    return hasInsurance(budget) ? 0 : 1;
  }
}
