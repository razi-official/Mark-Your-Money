import '../data/budget_model.dart';
import '../data/category_model.dart';

enum SimulationRound { round1, round2, bonusInsurance, bonusIncome, completed }

class SimulationController {
  final Budget _budget;

  SimulationRound _currentRound;
  int _currentPageIndex;
  Budget? _round1Snapshot;
  Budget? _round2Snapshot;

  SimulationController({required Budget initialBudget})
    : _budget = initialBudget,
      _currentRound = SimulationRound.round1,
      _currentPageIndex = 0;

  // --------------------
  // Getters
  // --------------------

  Budget get budget => _budget;

  SimulationRound get currentRound => _currentRound;

  int get currentPageIndex => _currentPageIndex;

  Budget? get round1Snapshot => _round1Snapshot;

  Budget? get round2Snapshot => _round2Snapshot;

  BudgetBucket get currentBucket {
    switch (_currentPageIndex) {
      case 0:
        return BudgetBucket.savings;
      case 1:
        return BudgetBucket.commitments;
      case 2:
        return BudgetBucket.spending;
      default:
        throw StateError('Invalid page index');
    }
  }

  bool get isFirstPage => _currentPageIndex == 0;

  bool get isLastPage => _currentPageIndex == 2;

  // --------------------
  // Navigation
  // --------------------

  void nextPage() {
    if (isLastPage) return;
    _currentPageIndex++;
  }

  void previousPage() {
    if (isFirstPage) return;
    _currentPageIndex--;
  }

  // --------------------
  // Selection Handling
  // --------------------

  SimulationController updateSelection({
    required String categoryId,
    required String? optionId,
  }) {
    final updatedBudget = _budget.updateCategorySelection(
      categoryId: categoryId,
      selectedOptionId: optionId,
    );

    return SimulationController(initialBudget: updatedBudget)
      .._currentRound = _currentRound
      .._currentPageIndex = _currentPageIndex
      .._round1Snapshot = _round1Snapshot
      .._round2Snapshot = _round2Snapshot;
  }

  // --------------------
  // Validation
  // --------------------

  bool isCurrentPageValid() {
    final bucket = currentBucket;
    final used = budget.unitsUsedForBucket(bucket);

    switch (bucket) {
      case BudgetBucket.savings:
        return used <= 6;
      case BudgetBucket.commitments:
        return used <= 9;
      case BudgetBucket.spending:
        return used <= 15;
    }
  }

  bool isBudgetValid() {
    return budget.remainingUnits >= 0;
  }

  // --------------------
  // Round Transitions
  // --------------------

  SimulationController advanceRound() {
    switch (_currentRound) {
      case SimulationRound.round1:
        final controller = _copyWith(
          round: SimulationRound.round2,
          totalUnits: 20,
        );
        controller._round1Snapshot = budget;
        return controller;

      case SimulationRound.round2:
        final controller = _copyWith(round: SimulationRound.bonusInsurance);
        controller._round2Snapshot = budget;
        return controller;

      case SimulationRound.bonusInsurance:
        return _copyWith(
          round: SimulationRound.bonusIncome,
          totalUnits: budget.totalUnits + 2,
        );

      case SimulationRound.bonusIncome:
        return _copyWith(round: SimulationRound.completed);

      case SimulationRound.completed:
        return this;
    }
  }

  // --------------------
  // Internal helper
  // --------------------

  SimulationController _copyWith({SimulationRound? round, int? totalUnits}) {
    final updatedBudget = totalUnits == null
        ? budget
        : budget.copyWith(totalUnits: totalUnits);

    return SimulationController(initialBudget: updatedBudget)
      .._currentRound = round ?? _currentRound
      .._currentPageIndex = 0
      .._round1Snapshot = _round1Snapshot
      .._round2Snapshot = _round2Snapshot;
  }
}
