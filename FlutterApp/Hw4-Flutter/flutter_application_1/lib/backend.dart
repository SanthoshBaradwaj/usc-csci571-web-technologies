class Backend {
  final String country;
  final String currency;
  final String exchange;
  final String finnhubIndustry;
  final String ipo;
  final String logo;
  final int marketCapitalization;
  final String name;
  final String phone;
  final double shareOutstanding;
  final String ticker;
  final String weburl;

  Backend(
      {required this.country,
      required this.currency,
      required this.exchange,
      required this.finnhubIndustry,
      required this.ipo,
      required this.logo,
      required this.marketCapitalization,
      required this.name,
      required this.phone,
      required this.shareOutstanding,
      required this.ticker,
      required this.weburl});

  factory Backend.fromJson(Map<String, dynamic> json) {
    return Backend(
      country: json['country'],
      currency: json['currency'],
      exchange: json['exchange'],
      finnhubIndustry: json['finnhubIndustry'],
      ipo: json['ipo'],
      logo: json['logo'],
      marketCapitalization: json['marketCapitalization'],
      name: json['name'],
      phone: json['phone'],
      shareOutstanding: json['shareOutstanding'],
      ticker: json['ticker'],
      weburl: json['weburl'],
    );
  }
}
