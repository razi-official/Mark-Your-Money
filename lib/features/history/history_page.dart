import 'package:flutter/material.dart';

import '../../app.dart';
import '../../routing/app_router.dart';
import '../../features/comparison/ui/comparison_page.dart';
import '../../state/session_history.dart';

class HistoryPage extends StatelessWidget {
  const HistoryPage({super.key});

  @override
  Widget build(BuildContext context) {
    final scope = InheritedSessionScope.of(context);
    final hostEntries = scope.history
        .where((entry) => entry.isHost)
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    final playerEntries = scope.history
        .where((entry) => !entry.isHost)
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

    return DefaultTabController(
      length: 2,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('History'),
          bottom: const TabBar(
            tabs: [
              Tab(text: 'Hosted Sessions'),
              Tab(text: 'My Games'),
            ],
          ),
        ),
        body: TabBarView(
          children: [
            _HistoryList(
              entries: hostEntries,
              emptyText: 'No hosted sessions yet.',
            ),
            _HistoryList(
              entries: playerEntries,
              emptyText: 'No games yet.',
            ),
          ],
        ),
      ),
    );
  }
}

class _HistoryList extends StatelessWidget {
  final List<SessionHistoryEntry> entries;
  final String emptyText;

  const _HistoryList({
    required this.entries,
    required this.emptyText,
  });

  @override
  Widget build(BuildContext context) {
    if (entries.isEmpty) {
      return Center(child: Text(emptyText));
    }

    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: entries.length,
      itemBuilder: (context, index) {
        final entry = entries[index];
        final participantCount = entry.summaries.length;
        final dateLabel = _formatDate(entry.createdAt);
        final title = entry.isHost
            ? 'Session ${entry.sessionCode}'
            : entry.localParticipantName;
        final modeLabel = _modeLabel(entry.sessionMode);

        return Card(
          margin: const EdgeInsets.only(bottom: 12),
          child: ListTile(
            title: Text(title),
            subtitle: Text(
              '$dateLabel • $modeLabel • '
              '$participantCount result(s)',
            ),
            trailing: const Icon(Icons.chevron_right),
            onTap: () {
              Navigator.pushNamed(
                context,
                AppRouter.comparison,
                arguments: ComparisonPageArgs(
                  summaries: entry.summaries,
                  title: title,
                ),
              );
            },
          ),
        );
      },
    );
  }
}

String _formatDate(DateTime date) {
  String twoDigits(int value) => value.toString().padLeft(2, '0');
  final year = date.year.toString();
  final month = twoDigits(date.month);
  final day = twoDigits(date.day);
  final hour = twoDigits(date.hour);
  final minute = twoDigits(date.minute);
  return '$year-$month-$day $hour:$minute';
}

String _modeLabel(String mode) {
  if (mode == 'selfPaced') return 'SELF-PACED';
  if (mode == 'hosted') return 'HOSTED';
  return mode.toUpperCase();
}
