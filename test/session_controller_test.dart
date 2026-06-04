import 'package:flutter_test/flutter_test.dart';
import 'package:mark_your_money/features/session/data/participant_model.dart';
import 'package:mark_your_money/features/session/data/session_model.dart';
import 'package:mark_your_money/features/session/logic/session_controller.dart';

void main() {
  group('SessionController', () {
    test('starts a hosted session from waiting state', () {
      final controller = SessionController(_session(SessionMode.hosted));

      controller.startSession();

      expect(controller.isRunning, isTrue);
    });

    test('does not add the same participant twice', () {
      final controller = SessionController(_session(SessionMode.hosted));
      const participant = Participant(id: 'p1', name: 'Player 1');

      controller.addParticipant(participant);
      controller.addParticipant(participant);

      expect(controller.session.participants, hasLength(2));
    });

    test('auto-ends self-paced session when every participant is complete', () {
      final controller = SessionController(
        _session(
          SessionMode.selfPaced,
          participants: const [
            Participant(id: 'host', name: 'Host'),
            Participant(id: 'p1', name: 'Player 1'),
          ],
        ),
      );

      controller.startSession();
      controller.markParticipantCompleted('host');
      controller.markParticipantCompleted('p1');

      expect(controller.isEnded, isTrue);
    });

    test('removes participant completion when participant leaves', () {
      final controller = SessionController(
        _session(
          SessionMode.hosted,
          participants: const [
            Participant(id: 'host', name: 'Host'),
            Participant(id: 'p1', name: 'Player 1'),
          ],
        ),
      );

      controller.markParticipantCompleted('p1');
      controller.removeParticipant('p1');

      expect(controller.session.participants.map((p) => p.id), ['host']);
      expect(controller.hasParticipantCompleted('p1'), isFalse);
    });
  });
}

Session _session(
  SessionMode mode, {
  List<Participant> participants = const [
    Participant(id: 'host', name: 'Host'),
  ],
}) {
  return Session(
    code: 'TEST01',
    mode: mode,
    status: SessionStatus.waiting,
    creator: const Participant(id: 'host', name: 'Host'),
    participants: participants,
    completedParticipantIds: const [],
  );
}
