import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class Job {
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

  Job(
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

  factory Job.fromJson(Map<String, dynamic> json) {
    return Job(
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

class JobsListView extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return FutureBuilder<Map<String, dynamic>>(
      future: _fetchJobs(),
      builder: (context, snapshot) {
        if (snapshot.hasData) {
          Map<String, dynamic>? data = snapshot.data;
          print(data);
          return _jobsListView(data);
        } else if (snapshot.hasError) {
          return Text("${snapshot.error}");
        }
        return CircularProgressIndicator();
      },
    );
  }

  Future<Map<String, dynamic>> _fetchJobs() async {
    const jobsListAPIUrl =
        'https://finnhub.io/api/v1/stock/profile2?symbol=GOOG&token=c9o7gkaad3i930olbhhg';
    final response = await http.get(Uri.parse(jobsListAPIUrl));
    print(response.body.toString());
    if (response.statusCode == 200) {
      // List jsonResponse = json.decode(response.body);

      Map<String, dynamic> jsonResponse =
          Map<String, dynamic>.from(json.decode(response.body));
      return jsonResponse;
    } else {
      throw Exception('Failed to load jobs from API');
    }
  }

  ListView _jobsListView(data) {
    print(data.length);
    return ListView.builder(
        itemCount: data.length,
        itemBuilder: (context, index) {
          return _tile(data["name"], data["exchange"], Icons.ac_unit);
        });
  }

  ListTile _tile(String title, String subtitle, IconData icon) => ListTile(
        title: Text(title,
            style: TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 20,
                color: Colors.black)),
        subtitle: Text(subtitle),
        leading: Icon(
          icon,
          color: Colors.red,
        ),
      );
}
