import 'package:flutter_test/flutter_test.dart';
import 'package:mark_your_money/features/simulation/data/budget_model.dart';
import 'package:mark_your_money/features/simulation/data/category_model.dart';
import 'package:mark_your_money/features/simulation/data/option_model.dart';

void main() {
  group('Budget', () {
    test('calculates used and remaining units', () {
      final budget = Budget(totalUnits: 10, categories: _categories());

      final updated = budget
          .updateCategorySelection(
            categoryId: 'savings',
            selectedOptionId: 'save_4',
          )
          .updateCategorySelection(
            categoryId: 'food',
            selectedOptionId: 'food_3',
          );

      expect(updated.usedUnits, 7);
      expect(updated.remainingUnits, 3);
      expect(updated.unitsUsedForBucket(BudgetBucket.savings), 4);
      expect(updated.unitsUsedForBucket(BudgetBucket.spending), 3);
    });

    test('updates one category without clearing another selection', () {
      final budget = Budget(totalUnits: 10, categories: _categories())
          .updateCategorySelection(
            categoryId: 'savings',
            selectedOptionId: 'save_4',
          );

      final updated = budget.updateCategorySelection(
        categoryId: 'food',
        selectedOptionId: 'food_3',
      );

      expect(
        updated.categories
            .firstWhere((category) => category.id == 'savings')
            .selectedOptionId,
        'save_4',
      );
      expect(updated.usedUnits, 7);
    });

    test('can clear a selected option', () {
      final budget = Budget(totalUnits: 10, categories: _categories())
          .updateCategorySelection(
            categoryId: 'savings',
            selectedOptionId: 'save_4',
          );

      final updated = budget.updateCategorySelection(
        categoryId: 'savings',
        selectedOptionId: null,
      );

      expect(updated.usedUnits, 0);
      expect(updated.remainingUnits, 10);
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
          id: 'save_4',
          title: 'Save',
          description: 'Set money aside',
          cost: 4,
        ),
      ],
    ),
    BudgetCategory(
      id: 'food',
      title: 'Food',
      bucket: BudgetBucket.spending,
      options: [
        BudgetOption(
          id: 'food_3',
          title: 'Cook at home',
          description: 'Lower food cost',
          cost: 3,
        ),
      ],
    ),
  ];
}
