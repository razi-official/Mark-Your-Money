class BudgetOption {
  final String id;
  final String title;
  final String description;
  final int cost;

  const BudgetOption({
    required this.id,
    required this.title,
    required this.description,
    required this.cost,
  });

  BudgetOption copyWith({
    String? id,
    String? title,
    String? description,
    int? cost,
  }) {
    return BudgetOption(
      id: id ?? this.id,
      title: title ?? this.title,
      description: description ?? this.description,
      cost: cost ?? this.cost,
    );
  }
}
