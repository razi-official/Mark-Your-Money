import 'package:flutter/material.dart';

import '../data/aggregate_model.dart';

class ReflectionTab extends StatelessWidget {
  final AggregateSummary aggregate;

  const ReflectionTab({super.key, required this.aggregate});

  @override
  Widget build(BuildContext context) {
    if (aggregate.totalParticipants == 0) {
      return const Center(
        child: Text('No participant summaries yet.'),
      );
    }

    return ListView(
      padding: const EdgeInsets.all(24),
      children: [
        _sectionTitle('Income Shock Impact'),
        _card(
          children: [
            _iconStat(
              icon: Icons.warning_amber,
              label: 'Participants affected',
              value: aggregate.participantsWhoLostUnits.toString(),
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Common Reductions'),
        _card(
          children: [
            _distributionChips(
              aggregate.reducedCategoryFrequency,
              emptyText: 'No reductions recorded.',
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Bonus Allocation Trends'),
        _card(
          children: [
            _distributionChips(
              aggregate.bonusAllocationFrequency,
              emptyText: 'No bonus allocations recorded.',
            ),
          ],
        ),
      ],
    );
  }
}

Widget _card({required List<Widget> children}) {
  return Card(
    child: Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: children,
      ),
    ),
  );
}

Widget _sectionTitle(String text) {
  return Padding(
    padding: const EdgeInsets.only(bottom: 8),
    child: Text(
      text,
      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
    ),
  );
}

Widget _iconStat({
  required IconData icon,
  required String label,
  required String value,
}) {
  return Row(
    children: [
      Icon(icon),
      const SizedBox(width: 12),
      Expanded(child: Text(label)),
      Text(
        value,
        style: const TextStyle(fontWeight: FontWeight.bold),
      ),
    ],
  );
}

Widget _distributionChips(
  Map<String, int> distribution, {
  required String emptyText,
}) {
  if (distribution.isEmpty) {
    return Text(emptyText);
  }

  return Wrap(
    spacing: 8,
    runSpacing: 8,
    children: distribution.entries.map((entry) {
      return Chip(
        label: Text('${entry.key} (${entry.value})'),
      );
    }).toList(),
  );
}
