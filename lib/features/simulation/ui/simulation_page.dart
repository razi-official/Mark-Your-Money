import 'package:flutter/material.dart';

import '../../../app.dart'; // InheritedSessionScope
import '../../comparison/data/summary_model.dart';

import '../logic/simulation_controller.dart';
import '../logic/validation_service.dart';
import '../data/budget_model.dart';
import '../data/category_model.dart';
import '../data/option_model.dart';
import 'bucket_page.dart';
import 'round_header.dart';

class SimulationPage extends StatefulWidget {
  const SimulationPage({super.key});

  @override
  State<SimulationPage> createState() => _SimulationPageState();
}

class _SimulationPageState extends State<SimulationPage> {
  late SimulationController _controller;
  late PageController _pageController;
  bool _summarySaved = false;

  @override
  void initState() {
    super.initState();

    final initialBudget = Budget(
      totalUnits: 30,
      categories: _buildDocumentCategories(),
    );

    _controller = SimulationController(initialBudget: initialBudget);
    _pageController = PageController(initialPage: 0);
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  // --------------------------------------------------
  // UI helpers
  // --------------------------------------------------

  String _bucketTitle(BudgetBucket bucket) {
    switch (bucket) {
      case BudgetBucket.savings:
        return 'Savings';
      case BudgetBucket.commitments:
        return 'Commitments';
      case BudgetBucket.spending:
        return 'Spending';
    }
  }

  String _roundTitle(SimulationRound round) {
    switch (round) {
      case SimulationRound.round1:
        return 'Round 1: Budget Allocation';
      case SimulationRound.round2:
        return 'Round 2: Income Reduced';
      case SimulationRound.bonusInsurance:
        return 'Bonus Round: Insurance Event';
      case SimulationRound.bonusIncome:
        return 'Bonus Round: Extra Income';
      case SimulationRound.completed:
        return 'Completed';
    }
  }

  String _roundDescription(SimulationRound round) {
    switch (round) {
      case SimulationRound.round1:
        return 'Allocate 30 units across categories within each bucket limit.';
      case SimulationRound.round2:
        return 'Income drops to 20 units. Reduce choices to stay within budget.';
      case SimulationRound.bonusInsurance:
        return 'Insurance check: coverage prevents a penalty.';
      case SimulationRound.bonusIncome:
        return 'You gain 2 extra units. Rebalance your choices.';
      case SimulationRound.completed:
        return 'Summary ready.';
    }
  }

  void _nextPage() {
    if (_controller.isLastPage) return;
    setState(() {
      _controller.nextPage();
      _pageController.nextPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    });
  }

  void _previousPage() {
    if (_controller.isFirstPage) return;
    setState(() {
      _controller.previousPage();
      _pageController.previousPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    });
  }

  // --------------------------------------------------
  // BUILD
  // --------------------------------------------------

  @override
  Widget build(BuildContext context) {
    // -------- COMPLETED --------
    if (_controller.currentRound == SimulationRound.completed) {
      final scope = InheritedSessionScope.of(context);
      final participantId = scope.localParticipantId;
      final participantName = scope.localParticipantName;
      final budget = _controller.budget;
      final housingChoice = _optionTitleForCategory(budget, 'housing');
      final transportChoice = _optionTitleForCategory(budget, 'transport');
      final hasInsurance = ValidationService.hasInsurance(budget);
      final reducedCategories = _reducedCategories(
        _controller.round1Snapshot,
        _controller.round2Snapshot ?? budget,
      );
      final bonusAllocation = _bonusAllocation(
        _controller.round2Snapshot,
        budget,
      );

      if (!_summarySaved) {
        scope.addSummary(
        ParticipantSummary(
          participantId: participantId,
          participantName: participantName,
            totalUnits: budget.totalUnits,
            savingsUnits: budget.unitsUsedForBucket(
              BudgetBucket.savings,
            ),
            commitmentsUnits: budget.unitsUsedForBucket(
              BudgetBucket.commitments,
            ),
            spendingUnits: budget.unitsUsedForBucket(
              BudgetBucket.spending,
            ),
            housingChoice: housingChoice,
            transportChoice: transportChoice,
            hasInsurance: hasInsurance,
            lostUnitsDueToNoInsurance: !hasInsurance,
            reducedCategories: reducedCategories,
            bonusAllocation: bonusAllocation,
          ),
        );
        _summarySaved = true;
      }

      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (!mounted) return;
        Navigator.pushReplacementNamed(context, '/comparison');
      });

      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    // -------- BONUS: INSURANCE --------
    if (_controller.currentRound == SimulationRound.bonusInsurance) {
      final hasInsurance = ValidationService.hasInsurance(_controller.budget);

      return Scaffold(
        appBar: AppBar(
          title: const Text('Bonus Round: Insurance Event'),
          automaticallyImplyLeading: false,
        ),
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text(
                  'A family member was injured.',
                  style: TextStyle(fontSize: 18),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),
                Text(
                  hasInsurance
                      ? 'You had insurance.\nNo budget was lost.'
                      : 'You had no insurance.\n1 unit was deducted.',
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 32),
                ElevatedButton(
                  onPressed: () {
                    setState(() {
                      _controller = _controller.advanceRound();
                    });
                  },
                  child: const Text('Continue'),
                ),
              ],
            ),
          ),
        ),
      );
    }

    // -------- NORMAL ROUNDS --------
    final bucket = _controller.currentBucket;

    return Scaffold(
      appBar: AppBar(
        title: Text(
          '${_roundTitle(_controller.currentRound)} · ${_bucketTitle(bucket)}',
        ),
        centerTitle: true,
        automaticallyImplyLeading: false,
      ),
      body: Column(
        children: [
          RoundHeader(
            title: _roundTitle(_controller.currentRound),
            subtitle:
                '${_roundDescription(_controller.currentRound)}\n'
                'Step ${_controller.currentPageIndex + 1} of 3: '
                '${_bucketTitle(bucket)}',
          ),
          _buildBudgetStatus(
            budget: _controller.budget,
            bucket: bucket,
          ),

          Expanded(
            child: PageView(
              controller: _pageController,
              physics: const NeverScrollableScrollPhysics(),
              children: BudgetBucket.values.map((bucket) {
                return BucketPage(
                  title: _bucketTitle(bucket),
                  bucket: bucket,
                  budget: _controller.budget,
                  bucketLimit: ValidationService.limitForBucket(bucket),
                  onOptionSelected: (categoryId, optionId) {
                    setState(() {
                      _controller = _controller.updateSelection(
                        categoryId: categoryId,
                        optionId: optionId,
                      );
                    });
                  },
                );
              }).toList(),
            ),
          ),

          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: _controller.isFirstPage ? null : _previousPage,
                    child: const Text('Back'),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: ElevatedButton(
                    onPressed: _canContinue(bucket)
                        ? () {
                            if (_controller.isLastPage) {
                              setState(() {
                                _controller = _controller.advanceRound();
                                _pageController.jumpToPage(0);
                              });
                            } else {
                              _nextPage();
                            }
                          }
                        : null,
                    child: Text(_controller.isLastPage ? 'Continue' : 'Next'),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // --------------------------------------------------
  // DOCUMENT-BASED CATEGORIES
  // --------------------------------------------------

  bool _canContinue(BudgetBucket bucket) {
    final isBucketValid = ValidationService.isBucketValid(
      _controller.budget,
      bucket,
    );
    final isTotalValid =
        ValidationService.isTotalBudgetValid(_controller.budget);

    if (!_controller.isLastPage) return isBucketValid;
    return isBucketValid && isTotalValid;
  }

  BudgetCategory? _findCategoryById(Budget budget, String categoryId) {
    for (final category in budget.categories) {
      if (category.id == categoryId) return category;
    }
    return null;
  }

  String _optionTitleForCategory(Budget budget, String categoryId) {
    final category = _findCategoryById(budget, categoryId);
    return category?.selectedOption?.title ?? 'Not selected';
  }

  List<String> _reducedCategories(Budget? before, Budget after) {
    if (before == null) return const [];
    final reduced = <String>[];

    for (final beforeCategory in before.categories) {
      final afterCategory = _findCategoryById(after, beforeCategory.id);
      if (afterCategory == null) continue;

      final beforeCost = beforeCategory.selectedOption?.cost ?? 0;
      final afterCost = afterCategory.selectedOption?.cost ?? 0;

      if (afterCost < beforeCost) {
        reduced.add(beforeCategory.title);
      }
    }

    return reduced;
  }

  String _bonusAllocation(Budget? before, Budget after) {
    if (before == null) return 'Unknown';

    BudgetBucket? bestBucket;
    int bestDelta = 0;

    for (final bucket in BudgetBucket.values) {
      final beforeUsed = before.unitsUsedForBucket(bucket);
      final afterUsed = after.unitsUsedForBucket(bucket);
      final delta = afterUsed - beforeUsed;

      if (delta > bestDelta) {
        bestDelta = delta;
        bestBucket = bucket;
      }
    }

    if (bestBucket == null) return 'No change';
    return _bucketTitle(bestBucket);
  }

  Widget _buildBudgetStatus({
    required Budget budget,
    required BudgetBucket bucket,
  }) {
    final used = budget.unitsUsedForBucket(bucket);
    final limit = ValidationService.limitForBucket(bucket);
    final remaining = budget.remainingUnits;
    final total = budget.totalUnits;
    final bucketRemaining = limit - used;
    final overBucket = used > limit;
    final overTotal = remaining < 0;

    return Card(
      margin: const EdgeInsets.fromLTRB(16, 0, 16, 12),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Wrap(
              spacing: 12,
              runSpacing: 8,
              children: [
                _statusChip(
                  label: 'Total left: $remaining / $total',
                  isWarning: overTotal,
                ),
                _statusChip(
                  label: 'Bucket left: $bucketRemaining / $limit',
                  isWarning: overBucket,
                ),
              ],
            ),
            if (overTotal)
              const Padding(
                padding: EdgeInsets.only(top: 8),
                child: Text(
                  'You are over budget. Reduce some choices to continue.',
                  style: TextStyle(color: Colors.red),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _statusChip({required String label, required bool isWarning}) {
    return Chip(
      label: Text(label),
      backgroundColor:
          isWarning ? Colors.red.shade100 : Colors.green.shade100,
    );
  }

  List<BudgetCategory> _buildDocumentCategories() {
    return [
      // SAVINGS (20%)
      BudgetCategory(
        id: 'savings',
        title: 'Savings',
        bucket: BudgetBucket.savings,
        options: const [
          BudgetOption(
            id: 'save_0',
            title: 'No savings',
            description: 'No money set aside',
            cost: 0,
          ),
          BudgetOption(
            id: 'save_5',
            title: 'Save 5%',
            description: 'Save 5% of income',
            cost: 2,
          ),
          BudgetOption(
            id: 'save_10',
            title: 'Save 10%',
            description: 'Save 10% of income',
            cost: 4,
          ),
          BudgetOption(
            id: 'retirement',
            title: 'Retirement investment',
            description: 'Long-term retirement planning',
            cost: 6,
          ),
        ],
      ),

      // COMMITMENTS (30%)
      BudgetCategory(
        id: 'housing',
        title: 'Housing & Utilities',
        bucket: BudgetBucket.commitments,
        options: const [
          BudgetOption(
            id: 'family',
            title: 'Live with family',
            description: 'Stay with relatives',
            cost: 1,
          ),
          BudgetOption(
            id: 'shared',
            title: 'Shared apartment',
            description: 'Share housing with others',
            cost: 4,
          ),
          BudgetOption(
            id: 'own',
            title: 'Own apartment',
            description: 'Live alone',
            cost: 7,
          ),
        ],
      ),

      BudgetCategory(
        id: 'insurance',
        title: 'Insurance',
        bucket: BudgetBucket.commitments,
        options: const [
          BudgetOption(
            id: 'none',
            title: 'No insurance',
            description: 'No coverage',
            cost: 0,
          ),
          BudgetOption(
            id: 'health',
            title: 'Health insurance',
            description: 'Medical coverage',
            cost: 2,
          ),
          BudgetOption(
            id: 'full',
            title: 'Full insurance',
            description: 'Multiple coverage plans',
            cost: 4,
          ),
        ],
      ),

      BudgetCategory(
        id: 'transport',
        title: 'Transportation',
        bucket: BudgetBucket.commitments,
        options: const [
          BudgetOption(
            id: 'walk',
            title: 'Walk / Cycle',
            description: 'No transport cost',
            cost: 0,
          ),
          BudgetOption(
            id: 'public',
            title: 'Public transport',
            description: 'Bus or train',
            cost: 2,
          ),
          BudgetOption(
            id: 'used_car',
            title: 'Used car',
            description: 'Fuel and maintenance',
            cost: 4,
          ),
          BudgetOption(
            id: 'new_car',
            title: 'New car',
            description: 'Higher ownership cost',
            cost: 6,
          ),
        ],
      ),

      // SPENDING (50%)
      BudgetCategory(
        id: 'food',
        title: 'Food',
        bucket: BudgetBucket.spending,
        options: const [
          BudgetOption(
            id: 'home',
            title: 'Cook at home',
            description: 'Mostly home meals',
            cost: 3,
          ),
          BudgetOption(
            id: 'mixed',
            title: 'Mixed',
            description: 'Some eating out',
            cost: 6,
          ),
          BudgetOption(
            id: 'out',
            title: 'Eat out often',
            description: 'Most meals outside',
            cost: 9,
          ),
        ],
      ),

      BudgetCategory(
        id: 'entertainment',
        title: 'Entertainment',
        bucket: BudgetBucket.spending,
        options: const [
          BudgetOption(
            id: 'free',
            title: 'Free activities',
            description: 'No-cost leisure',
            cost: 1,
          ),
          BudgetOption(
            id: 'movies',
            title: 'Movies & snacks',
            description: 'Occasional paid fun',
            cost: 4,
          ),
          BudgetOption(
            id: 'travel',
            title: 'Travel & hobbies',
            description: 'Expensive leisure',
            cost: 7,
          ),
        ],
      ),

      BudgetCategory(
        id: 'personal',
        title: 'Personal Care',
        bucket: BudgetBucket.spending,
        options: const [
          BudgetOption(
            id: 'basic',
            title: 'Basic care',
            description: 'Minimal personal spending',
            cost: 2,
          ),
          BudgetOption(
            id: 'regular',
            title: 'Regular grooming',
            description: 'Moderate personal care',
            cost: 4,
          ),
          BudgetOption(
            id: 'luxury',
            title: 'Luxury care',
            description: 'Premium grooming',
            cost: 6,
          ),
        ],
      ),
    ];
  }
}
