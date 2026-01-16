import '../features/comparison/data/summary_model.dart';

class SessionHistoryEntry {
  final String sessionId;
  final String sessionCode;
  final String sessionMode;
  final bool isHost;
  final String localParticipantName;
  final DateTime createdAt;
  final List<ParticipantSummary> summaries;

  const SessionHistoryEntry({
    required this.sessionId,
    required this.sessionCode,
    required this.sessionMode,
    required this.isHost,
    required this.localParticipantName,
    required this.createdAt,
    required this.summaries,
  });

  factory SessionHistoryEntry.fromJson(Map<String, dynamic> json) {
    return SessionHistoryEntry(
      sessionId: json['sessionId'] as String,
      sessionCode: json['sessionCode'] as String,
      sessionMode: json['sessionMode'] as String,
      isHost: json['isHost'] as bool,
      localParticipantName: json['localParticipantName'] as String,
      createdAt: DateTime.fromMillisecondsSinceEpoch(
        json['createdAtMs'] as int,
      ),
      summaries: (json['summaries'] as List<dynamic>)
          .map((item) => ParticipantSummary.fromJson(
                item as Map<String, dynamic>,
              ))
          .toList(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'sessionId': sessionId,
      'sessionCode': sessionCode,
      'sessionMode': sessionMode,
      'isHost': isHost,
      'localParticipantName': localParticipantName,
      'createdAtMs': createdAt.millisecondsSinceEpoch,
      'summaries': summaries.map((summary) => summary.toJson()).toList(),
    };
  }

  @override
  String toString() {
    return 'SessionHistoryEntry(sessionId: $sessionId, sessionCode: '
        '$sessionCode, sessionMode: $sessionMode, isHost: $isHost, '
        'localParticipantName: $localParticipantName, createdAt: $createdAt, '
        'summaries: ${summaries.length})';
  }

  @override
  bool operator ==(Object other) {
    return other is SessionHistoryEntry && other.sessionId == sessionId;
  }

  @override
  int get hashCode => sessionId.hashCode;
}
