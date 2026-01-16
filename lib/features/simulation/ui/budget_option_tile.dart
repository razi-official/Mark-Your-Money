import 'package:flutter/material.dart';

import '../data/option_model.dart';

class BudgetOptionTile extends StatelessWidget {
  final BudgetOption option;

  const BudgetOptionTile({super.key, required this.option});

  @override
  Widget build(BuildContext context) {
    return RadioListTile<String>(
      value: option.id,
      title: Text(option.title),
      subtitle: Text(
        '${option.description} (${option.cost} units)',
      ),
    );
  }
}
