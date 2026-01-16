import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../features/session/data/participant_model.dart';
import '../features/session/data/session_model.dart';
import '../features/comparison/data/summary_model.dart';
import 'session_history.dart';

class SessionScope {
  Session session;
  final List<ParticipantSummary> summaries = [];
  final List<SessionHistoryEntry> history = [];

  final SharedPreferences _prefs;
  final String _historyKey = 'session_history_v1';

  Participant? _localParticipant;
  String _sessionId;

  SessionScope({
    required this.session,
    required SharedPreferences prefs,
  })  : _prefs = prefs,
        _sessionId = '' {
    _loadHistory();
    _sessionId = _generateSessionId(session.code);
  }

  Participant? get localParticipant => _localParticipant;

  String get localParticipantId => _localParticipant?.id ?? 'local';

  String get localParticipantName => _localParticipant?.name ?? 'You';

  bool get isHost => session.creator.id == localParticipantId;

  String _generateSessionId(String code) {
    final millis = DateTime.now().millisecondsSinceEpoch;
    return '${code}_$millis';
  }

  void _loadHistory() {
    final raw = _prefs.getString(_historyKey);
    if (raw == null || raw.isEmpty) return;

    try {
      final decoded = jsonDecode(raw) as List<dynamic>;
      history
        ..clear()
        ..addAll(
          decoded
              .map((item) => SessionHistoryEntry.fromJson(
                    item as Map<String, dynamic>,
                  ))
              .toList(),
        );
    } catch (_) {
      history.clear();
    }
  }

  void _persistHistory() {
    final encoded = jsonEncode(
      history.map((entry) => entry.toJson()).toList(),
    );
    _prefs.setString(_historyKey, encoded);
  }

  void recordHostHistory() {
    if (summaries.isEmpty) return;
    _recordHistory(
      isHostEntry: true,
      summariesToSave: List<ParticipantSummary>.from(summaries),
    );
  }

  void recordParticipantHistory(ParticipantSummary summary) {
    if (isHost) return;
    if (summary.participantId != localParticipantId) return;
    _recordHistory(isHostEntry: false, summariesToSave: [summary]);
  }

  void _recordHistory({
    required bool isHostEntry,
    required List<ParticipantSummary> summariesToSave,
  }) {
    final existingIndex = history.indexWhere(
      (entry) => entry.sessionId == _sessionId && entry.isHost == isHostEntry,
    );
    final existing = existingIndex == -1 ? null : history[existingIndex];

    final entry = SessionHistoryEntry(
      sessionId: _sessionId,
      sessionCode: session.code,
      sessionMode: session.mode.name,
      isHost: isHostEntry,
      localParticipantName: localParticipantName,
      createdAt: existing?.createdAt ?? DateTime.now(),
      summaries: summariesToSave,
    );

    if (existingIndex == -1) {
      history.add(entry);
    } else {
      history[existingIndex] = entry;
    }

    _persistHistory();
  }

  void createSession({
    required String code,
    required SessionMode mode,
    required String hostName,
  }) {
    final host = Participant(id: 'host', name: hostName);
    session = Session(
      code: code,
      mode: mode,
      status: SessionStatus.waiting,
      creator: host,
      participants: [host],
      completedParticipantIds: const [],
    );
    _localParticipant = host;
    _sessionId = _generateSessionId(code);
    summaries.clear();
  }

  bool joinSession({required String code, required String name}) {
    if (session.code.toUpperCase() != code.toUpperCase()) {
      return false;
    }

    final participant = Participant(
      id: 'guest_${session.participants.length + 1}',
      name: name,
    );

    session = session.copyWith(
      participants: [...session.participants, participant],
    );
    _localParticipant = participant;
    _sessionId = _generateSessionId(session.code);
    return true;
  }

  void startSession() {
    session = session.copyWith(status: SessionStatus.running);
  }

  void endSession() {
    session = session.copyWith(status: SessionStatus.ended);
  }

  void addSummary(ParticipantSummary summary) {
    final index = summaries.indexWhere(
      (existing) => existing.participantId == summary.participantId,
    );
    if (index == -1) {
      summaries.add(summary);
    } else {
      summaries[index] = summary;
    }
    markParticipantCompleted(summary.participantId);
    recordParticipantHistory(summary);
  }

  void markParticipantCompleted(String participantId) {
    if (session.completedParticipantIds.contains(participantId)) {
      return;
    }

    session = session.copyWith(
      completedParticipantIds: [
        ...session.completedParticipantIds,
        participantId,
      ],
    );
  }
}
