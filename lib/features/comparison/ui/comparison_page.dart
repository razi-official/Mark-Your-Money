import 'package:flutter/material.dart';

import '../../../app.dart';
import '../data/summary_model.dart';
import '../logic/comparison_controller.dart';
import '../data/aggregate_model.dart';
import 'overview_tab.dart';
import 'participant_tab.dart';
import 'reflection_tab.dart';

class ComparisonPageArgs {
  final List<ParticipantSummary> summaries;
  final String? title;

  const ComparisonPageArgs({required this.summaries, this.title});
}

class ComparisonPage extends StatelessWidget {
  final List<ParticipantSummary>? summariesOverride;
  final String? title;

  const ComparisonPage({super.key, this.summariesOverride, this.title});

  @override
  Widget build(BuildContext context) {
    final sessionScope = InheritedSessionScope.of(context);
    final List<ParticipantSummary> summaries =
        summariesOverride ?? sessionScope.summaries;

    final AggregateSummary aggregate =
        ComparisonController.buildAggregateSummary(summaries);

    return DefaultTabController(
      length: 3,
      child: Scaffold(
        appBar: AppBar(
          title: Text(title ?? 'Comparison Board'),
          centerTitle: true,
          bottom: const TabBar(
            tabs: [
              Tab(text: 'Overview'),
              Tab(text: 'Participants'),
              Tab(text: 'Reflection'),
            ],
          ),
        ),
        body: TabBarView(
          children: [
            OverviewTab(aggregate: aggregate),
            ParticipantTab(summaries: summaries),
            ReflectionTab(aggregate: aggregate),
          ],
        ),
      ),
    );
  }
}
