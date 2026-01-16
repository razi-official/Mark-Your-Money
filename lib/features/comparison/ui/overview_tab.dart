import 'package:flutter/material.dart';

import '../data/aggregate_model.dart';

class OverviewTab extends StatelessWidget {
  final AggregateSummary aggregate;

  const OverviewTab({super.key, required this.aggregate});

  @override
  Widget build(BuildContext context) {
    if (aggregate.totalParticipants == 0) {
      return const Center(
        child: Text('No participant summaries yet.'),
      );
    }

    final totalAverage = aggregate.averageSavingsUnits +
        aggregate.averageCommitmentsUnits +
        aggregate.averageSpendingUnits;

    return ListView(
      padding: const EdgeInsets.all(24),
      children: [
        _sectionTitle('Participants'),
        _card(
          children: [
            _iconStat(
              icon: Icons.group,
              label: 'Total participants',
              value: aggregate.totalParticipants.toString(),
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Average Budget Allocation'),
        _card(
          children: [
            _allocationRow(
              label: 'Savings',
              value: aggregate.averageSavingsUnits,
              total: totalAverage,
            ),
            const SizedBox(height: 8),
            _allocationRow(
              label: 'Commitments',
              value: aggregate.averageCommitmentsUnits,
              total: totalAverage,
            ),
            const SizedBox(height: 8),
            _allocationRow(
              label: 'Spending',
              value: aggregate.averageSpendingUnits,
              total: totalAverage,
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Housing Choices'),
        _card(
          children: [
            _distributionChips(
              aggregate.housingChoiceDistribution,
              emptyText: 'No housing selections yet.',
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Transport Choices'),
        _card(
          children: [
            _distributionChips(
              aggregate.transportChoiceDistribution,
              emptyText: 'No transport selections yet.',
            ),
          ],
        ),

        const SizedBox(height: 24),

        _sectionTitle('Insurance Coverage'),
        _card(
          children: [
            _iconStat(
              icon: Icons.verified_user,
              label: 'With insurance',
              value: aggregate.participantsWithInsurance.toString(),
            ),
            const SizedBox(height: 8),
            _iconStat(
              icon: Icons.warning_amber,
              label: 'Without insurance',
              value: aggregate.participantsWithoutInsurance.toString(),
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

Widget _allocationRow({
  required String label,
  required double value,
  required double total,
}) {
  final ratio = total == 0 ? 0.0 : value / total;

  return Row(
    children: [
      SizedBox(width: 90, child: Text(label)),
      Expanded(
        child: LinearProgressIndicator(value: ratio),
      ),
      const SizedBox(width: 12),
      Text(value.toStringAsFixed(1)),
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
