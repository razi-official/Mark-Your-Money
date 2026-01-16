import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'routing/app_router.dart';
import 'state/session_scope.dart';
import 'features/session/data/session_model.dart';
import 'features/session/data/participant_model.dart';

class MarkYourMoneyApp extends StatelessWidget {
  final SharedPreferences prefs;

  const MarkYourMoneyApp({super.key, required this.prefs});

  @override
  Widget build(BuildContext context) {
    final sessionScope = SessionScope(
      session: Session(
        code: 'DEMO123',
        mode: SessionMode.hosted,
        status: SessionStatus.waiting,
        creator: const Participant(id: 'host', name: 'Host'),
        participants: const [Participant(id: 'host', name: 'Host')],
        completedParticipantIds: const [],
      ),
      prefs: prefs,
    );

    return MaterialApp(
      title: 'Mark Your Money',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(useMaterial3: true),
      onGenerateRoute: AppRouter.generateRoute,
      initialRoute: AppRouter.home,
      builder: (context, child) {
        return InheritedSessionScope(scope: sessionScope, child: child!);
      },
    );
  }
}

class InheritedSessionScope extends InheritedWidget {
  final SessionScope scope;

  const InheritedSessionScope({
    super.key,
    required this.scope,
    required super.child,
  });

  static SessionScope of(BuildContext context) {
    final inherited = context
        .dependOnInheritedWidgetOfExactType<InheritedSessionScope>();
    return inherited!.scope;
  }

  @override
  bool updateShouldNotify(_) => true;
}
