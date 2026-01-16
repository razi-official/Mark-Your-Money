import 'package:flutter/material.dart';
import '../../../app.dart';
import '../../../routing/app_router.dart';
import '../data/session_model.dart';

class WaitingLobbyPage extends StatelessWidget {
  const WaitingLobbyPage({super.key});

  @override
  Widget build(BuildContext context) {
    final scope = InheritedSessionScope.of(context);
    final session = scope.session;
    final isHost = scope.isHost;
    final isWaiting = session.isWaiting;
    final isRunning = session.isRunning;
    final isEnded = session.isEnded;
    final statusLabel = session.status.name.toUpperCase();
    final modeLabel = session.mode == SessionMode.hosted
        ? 'HOSTED'
        : 'SELF-PACED';
    final participantCount = session.participants
        .where((participant) => participant.id != session.creator.id)
        .length;
    final completedCount = session.completedParticipantIds
        .where((id) => id != session.creator.id)
        .length;
    final canParticipantStart =
        session.mode == SessionMode.selfPaced || isRunning;

    return Scaffold(
      appBar: AppBar(title: Text(isHost ? 'Host Lobby' : 'Session Lobby')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Session Code',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            SelectableText(session.code, style: const TextStyle(fontSize: 24)),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                Chip(label: Text(modeLabel)),
                Chip(label: Text(statusLabel)),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              'Completed: $completedCount / $participantCount participants',
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            const Text(
              'Participants',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Expanded(
              child: session.participants.isEmpty
                  ? const Center(child: Text('No participants yet.'))
                  : ListView.separated(
                      itemCount: session.participants.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 8),
                      itemBuilder: (context, index) {
                        final participant = session.participants[index];
                        final isCreator = participant.id == session.creator.id;
                        final isComplete = session.completedParticipantIds
                            .contains(participant.id);
                        return Card(
                          child: ListTile(
                            title: Text(participant.name),
                            trailing: isCreator
                                ? const Chip(label: Text('Host'))
                                : Icon(
                                    isComplete
                                        ? Icons.check_circle
                                        : Icons.radio_button_unchecked,
                                  ),
                          ),
                        );
                      },
                    ),
            ),
            if (isHost) ...[
              const Text(
                'You are hosting. Participants play while you monitor progress.',
              ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: isWaiting
                      ? () {
                          scope.startSession();
                        }
                      : null,
                  child: const Text('Start Session'),
                ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  onPressed: scope.summaries.isEmpty
                      ? null
                      : () {
                          scope.recordHostHistory();
                          Navigator.pushNamed(context, AppRouter.comparison);
                        },
                  child: const Text('View Results'),
                ),
              ),
            ] else ...[
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Text(
                  isEnded
                      ? 'This session has ended.'
                      : canParticipantStart
                      ? 'Ready to start your simulation.'
                      : 'Waiting for the host to start the session.',
                ),
              ),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: canParticipantStart && !isEnded
                      ? () {
                          if (isWaiting &&
                              session.mode == SessionMode.selfPaced) {
                            scope.startSession();
                          }
                          Navigator.pushNamed(context, AppRouter.simulation);
                        }
                      : null,
                  child: const Text('Start Simulation'),
                ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  onPressed: () {
                    Navigator.pushNamedAndRemoveUntil(
                      context,
                      AppRouter.home,
                      (_) => false,
                    );
                  },
                  child: const Text('Leave Session'),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
