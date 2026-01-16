import 'session_model.dart';
import 'participant_model.dart';

class SessionRepository {
  Session? _activeSession;

  bool get hasActiveSession => _activeSession != null;

  Session? getActiveSession() => _activeSession;

  Session createSession({
    required String code,
    required SessionMode mode,
    required Participant creator,
  }) {
    _activeSession = Session(
      code: code,
      mode: mode,
      status: SessionStatus.waiting,
      creator: creator,
      participants: [creator],
      completedParticipantIds: const [],
    );

    return _activeSession!;
  }

  Session? joinSession(Participant participant) {
    final session = _activeSession;
    if (session == null || session.isEnded) return null;

    final alreadyJoined = session.participants.any(
      (p) => p.id == participant.id,
    );

    if (alreadyJoined) return session;

    _activeSession = session.copyWith(
      participants: [...session.participants, participant],
    );

    return _activeSession;
  }

  Session? updateStatus(SessionStatus status) {
    final session = _activeSession;
    if (session == null) return null;

    _activeSession = session.copyWith(status: status);
    return _activeSession;
  }

  Session? markParticipantCompleted(String participantId) {
    final session = _activeSession;
    if (session == null) return null;

    if (session.completedParticipantIds.contains(participantId)) {
      return session;
    }

    _activeSession = session.copyWith(
      completedParticipantIds: [
        ...session.completedParticipantIds,
        participantId,
      ],
    );

    return _activeSession;
  }

  void clear() {
    _activeSession = null;
  }
}
