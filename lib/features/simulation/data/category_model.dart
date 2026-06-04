import 'option_model.dart';

enum BudgetBucket { savings, commitments, spending }

const Object _unchangedSelection = Object();

class BudgetCategory {
  final String id;
  final String title;
  final BudgetBucket bucket;
  final List<BudgetOption> options;
  final String? selectedOptionId;

  const BudgetCategory({
    required this.id,
    required this.title,
    required this.bucket,
    required this.options,
    this.selectedOptionId,
  });

  BudgetOption? get selectedOption {
    if (selectedOptionId == null) return null;
    return options.firstWhere(
      (option) => option.id == selectedOptionId,
      orElse: () =>
          throw StateError('Selected option not found in category: $id'),
    );
  }

  BudgetCategory copyWith({
    String? id,
    String? title,
    BudgetBucket? bucket,
    List<BudgetOption>? options,
    Object? selectedOptionId = _unchangedSelection,
  }) {
    return BudgetCategory(
      id: id ?? this.id,
      title: title ?? this.title,
      bucket: bucket ?? this.bucket,
      options: options ?? this.options,
      selectedOptionId: selectedOptionId == _unchangedSelection
          ? this.selectedOptionId
          : selectedOptionId as String?,
    );
  }
}
