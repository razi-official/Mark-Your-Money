class AggregateSummary {
  final int totalParticipants;

  /// Average budget usage across participants
  final double averageSavingsUnits;
  final double averageCommitmentsUnits;
  final double averageSpendingUnits;

  /// Distribution counts
  final Map<String, int> housingChoiceDistribution;
  final Map<String, int> transportChoiceDistribution;

  /// Insurance & event outcomes
  final int participantsWithInsurance;
  final int participantsWithoutInsurance;
  final int participantsWhoLostUnits;

  /// Common behaviour insights
  final Map<String, int> reducedCategoryFrequency;
  final Map<String, int> bonusAllocationFrequency;

  const AggregateSummary({
    required this.totalParticipants,
    required this.averageSavingsUnits,
    required this.averageCommitmentsUnits,
    required this.averageSpendingUnits,
    required this.housingChoiceDistribution,
    required this.transportChoiceDistribution,
    required this.participantsWithInsurance,
    required this.participantsWithoutInsurance,
    required this.participantsWhoLostUnits,
    required this.reducedCategoryFrequency,
    required this.bonusAllocationFrequency,
  });
}
