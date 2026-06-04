import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:mark_your_money/features/simulation/data/budget_model.dart';
import 'package:mark_your_money/features/simulation/data/category_model.dart';
import 'package:mark_your_money/features/simulation/data/option_model.dart';
import 'package:mark_your_money/features/simulation/logic/validation_service.dart';

void main() {
  group('ValidationService', () {
    test('validates bucket and total limits', () {
      final budget = Budget(totalUnits: 10, categories: _categories())
          .updateCategorySelection(
            categoryId: 'savings',
            selectedOptionId: 'save_6',
          )
          .updateCategorySelection(
            categoryId: 'spending',
            selectedOptionId: 'spend_4',
          );

      expect(
        ValidationService.isBucketValid(budget, BudgetBucket.savings),
        isTrue,
      );
      expect(ValidationService.isTotalBudgetValid(budget), isTrue);
      expect(ValidationService.isBudgetFullyValid(budget), isTrue);
    });

    test('rejects a budget over the total limit', () {
      final budget = Budget(totalUnits: 8, categories: _categories())
          .updateCategorySelection(
            categoryId: 'savings',
            selectedOptionId: 'save_6',
          )
          .updateCategorySelection(
            categoryId: 'spending',
            selectedOptionId: 'spend_4',
          );

      expect(ValidationService.isTotalBudgetValid(budget), isFalse);
      expect(ValidationService.isBudgetFullyValid(budget), isFalse);
    });

    test('applies insurance penalty only when coverage is missing', () {
      final uninsured = Budget(totalUnits: 10, categories: _categories())
          .updateCategorySelection(
            categoryId: 'insurance',
            selectedOptionId: 'none',
          );
      final insured = uninsured.updateCategorySelection(
        categoryId: 'insurance',
        selectedOptionId: 'health',
      );

      expect(ValidationService.hasInsurance(uninsured), isFalse);
      expect(ValidationService.insurancePenaltyUnits(uninsured), 1);
      expect(ValidationService.hasInsurance(insured), isTrue);
      expect(ValidationService.insurancePenaltyUnits(insured), 0);
    });

    test('matches the shared game rule contract', () {
      final rules =
          jsonDecode(File('shared/gameRules.json').readAsStringSync())
              as Map<String, dynamic>;
      final bucketLimits = rules['bucketLimits'] as Map<String, dynamic>;

      expect(ValidationService.savingsLimit, bucketLimits['savings'] as int);
      expect(
        ValidationService.commitmentsLimit,
        bucketLimits['commitments'] as int,
      );
      expect(ValidationService.spendingLimit, bucketLimits['spending'] as int);
      expect(
        ValidationService.insurancePenaltyUnits(
          Budget(totalUnits: 10, categories: _categories()),
        ),
        rules['insurancePenaltyUnits'] as int,
      );
    });
  });
}

List<BudgetCategory> _categories() {
  return const [
    BudgetCategory(
      id: 'savings',
      title: 'Savings',
      bucket: BudgetBucket.savings,
      options: [
        BudgetOption(
          id: 'save_6',
          title: 'Save 10%',
          description: 'Set money aside',
          cost: 6,
        ),
      ],
    ),
    BudgetCategory(
      id: 'spending',
      title: 'Spending',
      bucket: BudgetBucket.spending,
      options: [
        BudgetOption(
          id: 'spend_4',
          title: 'Daily spending',
          description: 'Living expenses',
          cost: 4,
        ),
      ],
    ),
    BudgetCategory(
      id: 'insurance',
      title: 'Insurance',
      bucket: BudgetBucket.commitments,
      options: [
        BudgetOption(
          id: 'none',
          title: 'No insurance',
          description: 'No coverage',
          cost: 0,
        ),
        BudgetOption(
          id: 'health',
          title: 'Health insurance',
          description: 'Medical coverage',
          cost: 1,
        ),
      ],
    ),
  ];
}
