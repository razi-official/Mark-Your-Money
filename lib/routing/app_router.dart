import 'package:flutter/material.dart';

import '../features/home/home_page.dart';
import '../features/session/ui/create_session_page.dart';
import '../features/session/ui/join_session_page.dart';
import '../features/session/ui/waiting_lobby_page.dart';
import '../features/simulation/ui/simulation_page.dart';
import '../features/comparison/ui/comparison_page.dart';
import '../features/history/history_page.dart';

class AppRouter {
  static const home = '/';
  static const createSession = '/create';
  static const joinSession = '/join';
  static const lobby = '/lobby';
  static const simulation = '/simulation';
  static const comparison = '/comparison';
  static const history = '/history';

  static Route<dynamic> generateRoute(RouteSettings settings) {
    switch (settings.name) {
      case home:
        return MaterialPageRoute(builder: (_) => const HomePage());
      case createSession:
        return MaterialPageRoute(builder: (_) => const CreateSessionPage());
      case joinSession:
        return MaterialPageRoute(builder: (_) => const JoinSessionPage());
      case lobby:
        return MaterialPageRoute(builder: (_) => const WaitingLobbyPage());
      case simulation:
        return MaterialPageRoute(builder: (_) => const SimulationPage());
      case comparison:
        final args = settings.arguments;
        if (args is ComparisonPageArgs) {
          return MaterialPageRoute(
            builder: (_) => ComparisonPage(
              summariesOverride: args.summaries,
              title: args.title,
            ),
          );
        }
        return MaterialPageRoute(builder: (_) => const ComparisonPage());
      case history:
        return MaterialPageRoute(builder: (_) => const HistoryPage());
      default:
        return MaterialPageRoute(
          builder: (_) =>
              const Scaffold(body: Center(child: Text('Page not found'))),
        );
    }
  }
}
