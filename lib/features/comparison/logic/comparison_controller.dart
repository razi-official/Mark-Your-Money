import '../data/summary_model.dart';
import '../data/aggregate_model.dart';

class ComparisonController {
  static AggregateSummary buildAggregateSummary(
    List<ParticipantSummary> summaries,
  ) {
    final totalParticipants = summaries.length;

    if (totalParticipants == 0) {
      return const AggregateSummary(
        totalParticipants: 0,
        averageSavingsUnits: 0,
        averageCommitmentsUnits: 0,
        averageSpendingUnits: 0,
        housingChoiceDistribution: {},
        transportChoiceDistribution: {},
        participantsWithInsurance: 0,
        participantsWithoutInsurance: 0,
        participantsWhoLostUnits: 0,
        reducedCategoryFrequency: {},
        bonusAllocationFrequency: {},
      );
    }

    double savingsSum = 0;
    double commitmentsSum = 0;
    double spendingSum = 0;

    final housingDistribution = <String, int>{};
    final transportDistribution = <String, int>{};
    final reducedCategoryFreq = <String, int>{};
    final bonusAllocationFreq = <String, int>{};

    int withInsurance = 0;
    int withoutInsurance = 0;
    int lostUnitsCount = 0;

    for (final summary in summaries) {
      savingsSum += summary.savingsUnits;
      commitmentsSum += summary.commitmentsUnits;
      spendingSum += summary.spendingUnits;

      housingDistribution.update(
        summary.housingChoice,
        (v) => v + 1,
        ifAbsent: () => 1,
      );

      transportDistribution.update(
        summary.transportChoice,
        (v) => v + 1,
        ifAbsent: () => 1,
      );

      if (summary.hasInsurance) {
        withInsurance++;
      } else {
        withoutInsurance++;
      }

      if (summary.lostUnitsDueToNoInsurance) {
        lostUnitsCount++;
      }

      for (final category in summary.reducedCategories) {
        reducedCategoryFreq.update(category, (v) => v + 1, ifAbsent: () => 1);
      }

      bonusAllocationFreq.update(
        summary.bonusAllocation,
        (v) => v + 1,
        ifAbsent: () => 1,
      );
    }

    return AggregateSummary(
      totalParticipants: totalParticipants,
      averageSavingsUnits: savingsSum / totalParticipants,
      averageCommitmentsUnits: commitmentsSum / totalParticipants,
      averageSpendingUnits: spendingSum / totalParticipants,
      housingChoiceDistribution: housingDistribution,
      transportChoiceDistribution: transportDistribution,
      participantsWithInsurance: withInsurance,
      participantsWithoutInsurance: withoutInsurance,
      participantsWhoLostUnits: lostUnitsCount,
      reducedCategoryFrequency: reducedCategoryFreq,
      bonusAllocationFrequency: bonusAllocationFreq,
    );
  }
}
