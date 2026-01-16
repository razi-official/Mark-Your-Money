class ParticipantSummary {
  final String participantId;
  final String participantName;

  /// Final budget values
  final int totalUnits;
  final int savingsUnits;
  final int commitmentsUnits;
  final int spendingUnits;

  /// Key lifestyle choices (stored as labels for display)
  final String housingChoice;
  final String transportChoice;
  final bool hasInsurance;

  /// Event outcomes
  final bool lostUnitsDueToNoInsurance;
  final List<String> reducedCategories;
  final String bonusAllocation;

  const ParticipantSummary({
    required this.participantId,
    required this.participantName,
    required this.totalUnits,
    required this.savingsUnits,
    required this.commitmentsUnits,
    required this.spendingUnits,
    required this.housingChoice,
    required this.transportChoice,
    required this.hasInsurance,
    required this.lostUnitsDueToNoInsurance,
    required this.reducedCategories,
    required this.bonusAllocation,
  });

  factory ParticipantSummary.fromJson(Map<String, dynamic> json) {
    return ParticipantSummary(
      participantId: json['participantId'] as String,
      participantName: json['participantName'] as String,
      totalUnits: json['totalUnits'] as int,
      savingsUnits: json['savingsUnits'] as int,
      commitmentsUnits: json['commitmentsUnits'] as int,
      spendingUnits: json['spendingUnits'] as int,
      housingChoice: json['housingChoice'] as String,
      transportChoice: json['transportChoice'] as String,
      hasInsurance: json['hasInsurance'] as bool,
      lostUnitsDueToNoInsurance: json['lostUnitsDueToNoInsurance'] as bool,
      reducedCategories: (json['reducedCategories'] as List<dynamic>)
          .map((item) => item as String)
          .toList(),
      bonusAllocation: json['bonusAllocation'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'participantId': participantId,
      'participantName': participantName,
      'totalUnits': totalUnits,
      'savingsUnits': savingsUnits,
      'commitmentsUnits': commitmentsUnits,
      'spendingUnits': spendingUnits,
      'housingChoice': housingChoice,
      'transportChoice': transportChoice,
      'hasInsurance': hasInsurance,
      'lostUnitsDueToNoInsurance': lostUnitsDueToNoInsurance,
      'reducedCategories': reducedCategories,
      'bonusAllocation': bonusAllocation,
    };
  }
}
