import '../data/session_model.dart';
import '../data/participant_model.dart';

class SessionController {
  Session _session;

  SessionController(this._session);

  // --------------------
  // Getters
  // --------------------

  Session get session => _session;

  bool get isHosted => _session.isHosted;
  bool get isSelfPaced => _session.isSelfPaced;

  bool get isWaiting => _session.isWaiting;
  bool get isRunning => _session.isRunning;
  bool get isEnded => _session.isEnded;

  // --------------------
  // Participant management
  // --------------------

  void addParticipant(Participant participant) {
    if (_session.isEnded) return;
    if (_session.participants.any((p) => p.id == participant.id)) return;

    final updatedParticipants = [..._session.participants, participant];

    _session = _session.copyWith(participants: updatedParticipants);
  }

  void removeParticipant(String participantId) {
    if (_session.isEnded) return;

    _session = _session.copyWith(
      participants: _session.participants
          .where((p) => p.id != participantId)
          .toList(),
      completedParticipantIds: _session.completedParticipantIds
          .where((id) => id != participantId)
          .toList(),
    );
  }

  // --------------------
  // Session lifecycle
  // --------------------

  void startSession() {
    if (_session.isEnded) return;

    // Hosted sessions require manual start
    if (_session.isHosted && !_session.isWaiting) return;

    _session = _session.copyWith(status: SessionStatus.running);
  }

  void endSession() {
    if (_session.isEnded) return;

    _session = _session.copyWith(status: SessionStatus.ended);
  }

  // --------------------
  // Completion tracking
  // --------------------

  void markParticipantCompleted(String participantId) {
    if (_session.completedParticipantIds.contains(participantId)) return;

    final updatedCompleted = [
      ..._session.completedParticipantIds,
      participantId,
    ];

    _session = _session.copyWith(completedParticipantIds: updatedCompleted);

    // Auto-end for self-paced sessions
    if (_session.isSelfPaced &&
        updatedCompleted.length == _session.participants.length) {
      endSession();
    }
  }

  bool hasParticipantCompleted(String participantId) {
    return _session.completedParticipantIds.contains(participantId);
  }
}
