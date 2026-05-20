class Result {
  final String description;
  final String displaySymbol;
  final String symbol;
  final String type;

  Result({
    required this.description,
    required this.displaySymbol,
    required this.symbol,
    required this.type,
  });

  factory Result.fromJson(Map<String, dynamic> json) {
    return Result(
      description: json['description'],
      displaySymbol: json['displaySymbol'],
      symbol: json['symbol'],
      type: json['finnhubIndustry'],
    );
  }
}
