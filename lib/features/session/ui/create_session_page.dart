import 'package:flutter/material.dart';
import '../../../app.dart';
import '../../../routing/app_router.dart';
import '../data/session_model.dart';

enum SessionModeOption { hosted, selfPaced }

class CreateSessionPage extends StatefulWidget {
  const CreateSessionPage({super.key});

  @override
  State<CreateSessionPage> createState() => _CreateSessionPageState();
}

class _CreateSessionPageState extends State<CreateSessionPage> {
  final TextEditingController _nameController = TextEditingController();
  SessionModeOption _mode = SessionModeOption.selfPaced;

  @override
  void dispose() {
    _nameController.dispose();
    super.dispose();
  }

  bool get _isFormValid => _nameController.text.trim().isNotEmpty;

  String _generateCode() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var value = DateTime.now().millisecondsSinceEpoch;
    final buffer = StringBuffer();

    for (var i = 0; i < 6; i++) {
      buffer.write(alphabet[value % alphabet.length]);
      value ~/= alphabet.length;
    }

    return buffer.toString();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Create Session')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Your Name / Group Name',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 4),
            const Text(
              'As the host, you will monitor progress instead of playing.',
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _nameController,
              decoration: const InputDecoration(
                border: OutlineInputBorder(),
                hintText: 'Enter your name',
              ),
              onChanged: (_) => setState(() {}),
            ),

            const SizedBox(height: 24),

            const Text(
              'Session Mode',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 4),
            const Text(
              'Hosted sessions let you control the start. '
              'Self-paced sessions start immediately.',
            ),

            RadioGroup<SessionModeOption>(
              groupValue: _mode,
              onChanged: (value) {
                if (value == null) return;
                setState(() {
                  _mode = value;
                });
              },
              child: Column(
                children: const [
                  RadioListTile<SessionModeOption>(
                    title: Text('Self-Paced Session'),
                    subtitle: Text(
                      'Session runs automatically without a host',
                    ),
                    value: SessionModeOption.selfPaced,
                  ),
                  RadioListTile<SessionModeOption>(
                    title: Text('Hosted Session'),
                    subtitle: Text('A host controls session start and end'),
                    value: SessionModeOption.hosted,
                  ),
                ],
              ),
            ),

            const Spacer(),

            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _isFormValid
                    ? () {
                        final scope = InheritedSessionScope.of(context);
                        final mode = _mode == SessionModeOption.hosted
                            ? SessionMode.hosted
                            : SessionMode.selfPaced;

                        scope.createSession(
                          code: _generateCode(),
                          mode: mode,
                          hostName: _nameController.text.trim(),
                        );

                        Navigator.pushNamed(context, AppRouter.lobby);
                      }
                    : null,
                child: const Text('Create Session'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
