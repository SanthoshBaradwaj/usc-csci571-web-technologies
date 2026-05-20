import 'Result.dart';

class Response {
  final int count;
  final List<Result> result;

  Response({
    required this.count,
    required this.result,
  });

  factory Response.fromJson(Map<dynamic, dynamic> json) {
    return Response(
      count: json['count'],
      result: json['result'],
    );
  }
}
