import 'package:flutter/material.dart';
import '../data/category_model.dart';
import '../data/budget_model.dart';
import 'budget_option_tile.dart';

class BucketPage extends StatelessWidget {
  final String title;
  final BudgetBucket bucket;
  final Budget budget;
  final int bucketLimit;
  final void Function(String categoryId, String? optionId) onOptionSelected;

  const BucketPage({
    super.key,
    required this.title,
    required this.bucket,
    required this.budget,
    required this.bucketLimit,
    required this.onOptionSelected,
  });

  @override
  Widget build(BuildContext context) {
    final categories = budget.categories
        .where((c) => c.bucket == bucket)
        .toList();

    return ListView(
      padding: const EdgeInsets.all(16),
      children: categories.map((category) {
        return Card(
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  category.title,
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
                RadioGroup<String>(
                  groupValue: category.selectedOptionId,
                  onChanged: (optionId) {
                    onOptionSelected(category.id, optionId);
                  },
                  child: Column(
                    children: category.options.map((option) {
                      return BudgetOptionTile(option: option);
                    }).toList(),
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }
}
