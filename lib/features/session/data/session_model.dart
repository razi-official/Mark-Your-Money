import 'participant_model.dart';

enum SessionMode { hosted, selfPaced }

enum SessionStatus { waiting, running, ended }

class Session {
  final String code;
  final SessionMode mode;
  final SessionStatus status;

  final Participant creator;
  final List<Participant> participants;
  final List<String> completedParticipantIds;

  const Session({
    required this.code,
    required this.mode,
    required this.status,
    required this.creator,
    required this.participants,
    required this.completedParticipantIds,
  });

  bool get isHosted => mode == SessionMode.hosted;
  bool get isSelfPaced => mode == SessionMode.selfPaced;

  bool get isWaiting => status == SessionStatus.waiting;
  bool get isRunning => status == SessionStatus.running;
  bool get isEnded => status == SessionStatus.ended;

  Session copyWith({
    String? code,
    SessionMode? mode,
    SessionStatus? status,
    Participant? creator,
    List<Participant>? participants,
    List<String>? completedParticipantIds,
  }) {
    return Session(
      code: code ?? this.code,
      mode: mode ?? this.mode,
      status: status ?? this.status,
      creator: creator ?? this.creator,
      participants: participants ?? this.participants,
      completedParticipantIds:
          completedParticipantIds ?? this.completedParticipantIds,
    );
  }
}
