import 'category_model.dart';

class Budget {
  final int totalUnits;
  final List<BudgetCategory> categories;

  const Budget({required this.totalUnits, required this.categories});

  /// Sum of all selected option costs
  int get usedUnits {
    return categories.fold<int>(
      0,
      (sum, category) => sum + (category.selectedOption?.cost ?? 0),
    );
  }

  /// Remaining units available
  int get remainingUnits => totalUnits - usedUnits;

  /// Units used per bucket (savings / commitments / spending)
  int unitsUsedForBucket(BudgetBucket bucket) {
    return categories
        .where((c) => c.bucket == bucket)
        .fold<int>(0, (sum, c) => sum + (c.selectedOption?.cost ?? 0));
  }

  /// Returns a new Budget with an updated category selection
  Budget updateCategorySelection({
    required String categoryId,
    required String? selectedOptionId,
  }) {
    final updatedCategories = categories.map((category) {
      if (category.id != categoryId) return category;
      return category.copyWith(selectedOptionId: selectedOptionId);
    }).toList();

    return Budget(totalUnits: totalUnits, categories: updatedCategories);
  }

  Budget copyWith({int? totalUnits, List<BudgetCategory>? categories}) {
    return Budget(
      totalUnits: totalUnits ?? this.totalUnits,
      categories: categories ?? this.categories,
    );
  }
}
