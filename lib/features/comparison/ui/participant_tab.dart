import 'package:flutter/material.dart';

import '../data/summary_model.dart';

class ParticipantTab extends StatelessWidget {
  final List<ParticipantSummary> summaries;

  const ParticipantTab({super.key, required this.summaries});

  @override
  Widget build(BuildContext context) {
    if (summaries.isEmpty) {
      return const Center(
        child: Text('No participant summaries yet.'),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: summaries.length,
      itemBuilder: (context, index) {
        final ParticipantSummary s = summaries[index];

        return Card(
          margin: const EdgeInsets.only(bottom: 16),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  s.participantName,
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 16,
                  ),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    Chip(label: Text('Savings: ${s.savingsUnits}')),
                    Chip(label: Text('Commitments: ${s.commitmentsUnits}')),
                    Chip(label: Text('Spending: ${s.spendingUnits}')),
                  ],
                ),
                const SizedBox(height: 12),
                Text('Housing: ${s.housingChoice}'),
                Text('Transport: ${s.transportChoice}'),
                Text("Insurance: ${s.hasInsurance ? 'Yes' : 'No'}"),
                if (s.lostUnitsDueToNoInsurance)
                  const Text(
                    'Lost units due to no insurance',
                    style: TextStyle(color: Colors.red),
                  ),
                const SizedBox(height: 8),
                Text('Bonus allocation: ${s.bonusAllocation}'),
                if (s.reducedCategories.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: s.reducedCategories
                        .map((category) => Chip(label: Text(category)))
                        .toList(),
                  ),
                ],
              ],
            ),
          ),
        );
      },
    );
  }
}
