import 'package:flutter/material.dart';
import '../../../app.dart';
import '../../../routing/app_router.dart';

class JoinSessionPage extends StatefulWidget {
  const JoinSessionPage({super.key});

  @override
  State<JoinSessionPage> createState() => _JoinSessionPageState();
}

class _JoinSessionPageState extends State<JoinSessionPage> {
  final TextEditingController _codeController = TextEditingController();
  final TextEditingController _nameController = TextEditingController();

  @override
  void dispose() {
    _codeController.dispose();
    _nameController.dispose();
    super.dispose();
  }

  bool get _isFormValid =>
      _codeController.text.trim().isNotEmpty &&
      _nameController.text.trim().isNotEmpty;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Join Session')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Enter the code from your host to join the session.',
            ),
            const SizedBox(height: 16),
            const Text(
              'Session Code',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _codeController,
              textCapitalization: TextCapitalization.characters,
              decoration: const InputDecoration(
                border: OutlineInputBorder(),
                hintText: 'Enter session code',
              ),
              onChanged: (_) => setState(() {}),
            ),

            const SizedBox(height: 24),

            const Text(
              'Your Name / Group Name',
              style: TextStyle(fontWeight: FontWeight.bold),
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

            const Spacer(),

            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _isFormValid
                    ? () {
                        final scope = InheritedSessionScope.of(context);
                        final joined = scope.joinSession(
                          code: _codeController.text.trim(),
                          name: _nameController.text.trim(),
                        );

                        if (!joined) {
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(
                              content: Text(
                                'Session not found. Check the code.',
                              ),
                            ),
                          );
                          return;
                        }

                        Navigator.pushNamed(context, AppRouter.lobby);
                      }
                    : null,
                child: const Text('Join Session'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
