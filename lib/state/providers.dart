import 'package:flutter/material.dart';

import '../app.dart';
import 'session_scope.dart';

SessionScope sessionScopeOf(BuildContext context) {
  return InheritedSessionScope.of(context);
}

extension SessionScopeExtension on BuildContext {
  SessionScope get sessionScope => InheritedSessionScope.of(this);
}
