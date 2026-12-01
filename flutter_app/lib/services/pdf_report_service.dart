import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import 'package:printing/printing.dart';
import '../models/feed_models.dart';
import '../data/breeding_data.dart';
import '../data/currencies_data.dart';
import '../data/translations.dart';

class PdfReportService {
  static Future<void> exportFeedPdfReport({
    required Species species,
    required FeedType feedType,
    required CalculationInput input,
    required CalculationResult result,
    required AppLanguage lang,
  }) async {
    final doc = pw.Document();
    final strings = AppStrings(lang);
    final unitSym = input.weightUnit == WeightUnit.lb ? 'lb' : 'kg';
    final currencySym = getCurrencySymbol(input.currency);
    final breeding = kBreedingSchedules[species.id];
    final dateStr = DateTime.now().toIso8601String().split('T').first;

    final fontRegular = await PdfGoogleFonts.notoSansArabicRegular();
    final fontBold = await PdfGoogleFonts.notoSansArabicBold();
    final fontLatin = await PdfGoogleFonts.robotoRegular();
    final fontLatinBold = await PdfGoogleFonts.robotoBold();

    final isRtl = lang == AppLanguage.ar;
    final textDir = isRtl ? pw.TextDirection.rtl : pw.TextDirection.ltr;

    doc.addPage(
      pw.MultiPage(
        pageFormat: PdfPageFormat.a4,
        textDirection: textDir,
        theme: pw.ThemeData.withFont(
          base: isRtl ? fontRegular : fontLatin,
          bold: isRtl ? fontBold : fontLatinBold,
          fontFallback: [fontRegular, fontLatin],
        ),
        build: (context) => [
          pw.Container(
            padding: const pw.EdgeInsets.all(16),
            decoration: pw.BoxDecoration(
              color: PdfColor.fromHex('#059669'),
              borderRadius: const pw.BorderRadius.all(pw.Radius.circular(10)),
            ),
            child: pw.Column(
              crossAxisAlignment: isRtl ? pw.CrossAxisAlignment.end : pw.CrossAxisAlignment.start,
              children: [
                pw.Text(
                  'FeedCalc Pro — ${strings.resultsCardTitle}',
                  style: pw.TextStyle(color: PdfColors.white, fontSize: 18, fontWeight: pw.FontWeight.bold),
                ),
                pw.SizedBox(height: 4),
                pw.Text(
                  '${species.localizedName(lang)} | ${feedType.localizedName(lang)} | $dateStr',
                  style: const pw.TextStyle(color: PdfColors.white, fontSize: 11),
                ),
                pw.SizedBox(height: 4),
                pw.Text(
                  '${strings.devBy} ZAKARYA Bessioud (+213655870392)',
                  style: const pw.TextStyle(color: PdfColors.white, fontSize: 9),
                ),
              ],
            ),
          ),
          pw.SizedBox(height: 16),
          pw.TableHelper.fromTextArray(
            headers: [
              strings.totalDailyFeed,
              strings.dailyProtein,
              strings.dailyEnergy,
              strings.fcr,
              strings.conversionEff,
            ],
            data: [
              [
                '${formatNum(result.dailyFeedTotal, 2)} $unitSym/day',
                '${formatNum(result.dailyProtein, 2)} $unitSym',
                '${formatNum(result.dailyEnergy, 2)} Mcal',
                formatNum(result.fcr, 2),
                '${formatNum(result.feedConversionEfficiency, 1)}%',
              ],
            ],
            headerStyle: pw.TextStyle(fontWeight: pw.FontWeight.bold, color: PdfColors.white, fontSize: 10),
            headerDecoration: pw.BoxDecoration(color: PdfColor.fromHex('#047857')),
            cellStyle: const pw.TextStyle(fontSize: 10),
            cellAlignment: pw.Alignment.center,
          ),
          if (result.dailyCost != null) ...[
            pw.SizedBox(height: 12),
            pw.Container(
              padding: const pw.EdgeInsets.all(10),
              decoration: pw.BoxDecoration(
                color: PdfColor.fromHex('#ECFDF5'),
                border: pw.Border.all(color: PdfColor.fromHex('#A7F3D0')),
                borderRadius: const pw.BorderRadius.all(pw.Radius.circular(6)),
              ),
              child: pw.Row(
                mainAxisAlignment: pw.MainAxisAlignment.spaceBetween,
                children: [
                  pw.Text('${strings.dailyCost} ${formatNum(result.dailyCost!, 2)} $currencySym'),
                  pw.Text('${strings.monthlyCost} ${formatNum(result.monthlyCost ?? 0, 2)} $currencySym'),
                ],
              ),
            ),
          ],
          pw.SizedBox(height: 14),
          pw.Text(
            strings.nutritionalTitle,
            style: pw.TextStyle(fontSize: 13, fontWeight: pw.FontWeight.bold),
          ),
          pw.SizedBox(height: 6),
          pw.Bullet(text: '${strings.crudeProtein}: ${feedType.protein}%'),
          pw.Bullet(text: '${strings.metabolizableEnergy}: ${feedType.energy.round()} kcal/kg'),
          pw.Bullet(text: '${strings.crudeFiber}: ${feedType.fiber}%'),
          if (feedType.fat != null) pw.Bullet(text: '${strings.crudeFat}: ${feedType.fat}%'),
          pw.Bullet(text: '${strings.moisture}: ${feedType.moisture}%'),
          pw.Bullet(text: '${strings.totalAsh}: ${feedType.ash}%'),
          pw.SizedBox(height: 12),
          pw.Text(
            strings.scheduleTitle,
            style: pw.TextStyle(fontSize: 13, fontWeight: pw.FontWeight.bold),
          ),
          pw.SizedBox(height: 6),
          for (final time in result.feedingTimes)
            pw.Bullet(text: '$time — ${formatNum(result.feedPerMealTotal, 2)} $unitSym'),
          if (breeding != null) ...[
            pw.SizedBox(height: 12),
            pw.Text(
              strings.breedingAlertTitle,
              style: pw.TextStyle(fontSize: 13, fontWeight: pw.FontWeight.bold),
            ),
            pw.SizedBox(height: 6),
            pw.Bullet(text: '${strings.breedingCycleLabel} ${breeding.cycle(lang)}'),
            pw.Bullet(text: '${strings.breedingOptimalTimeLabel} ${breeding.optimalTime(lang)}'),
            pw.Bullet(text: '${strings.breedingGestationLabel} ${breeding.gestation(lang)}'),
            pw.Bullet(text: '${strings.breedingAdviceLabel} ${breeding.advice(lang)}'),
          ],
          pw.SizedBox(height: 16),
          pw.Divider(),
          pw.Text(
            '© FeedCalc Pro — ZAKARYA Bessioud (boussiouxzaki@gmail.com | +213655870392)',
            style: const pw.TextStyle(fontSize: 8, color: PdfColors.grey700),
          ),
        ],
      ),
    );

    await Printing.layoutPdf(
      name: 'FeedCalc_${species.id}_$dateStr.pdf',
      onLayout: (format) async => doc.save(),
    );
  }
}
