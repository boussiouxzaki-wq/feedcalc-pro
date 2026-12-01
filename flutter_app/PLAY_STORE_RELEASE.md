# نشر FeedCalc Pro على Google Play

## تحديث النسخة الموجودة في الاختبار المغلق

هذه النسخة مهيأة كتحديث للتطبيق الموجود في Play Console:

- **معرّف التطبيق:** `com.zakaryabessioud.feedcalcpro` — لا تغيّره، وإلا سيعتبره Google Play تطبيقًا مختلفًا.
- **رقم الإصدار:** `versionCode 2`، أعلى من الحزمة الحالية ذات الرقم `1`.
- **اسم الإصدار:** `1.0.1`.
- **الحد الأدنى لـ Android:** API 21، والهدف الحالي مضبوط على API 35.

## بناء حزمة الرفع

من مجلد `flutter_app`:

```bash
flutter pub get
flutter analyze --fatal-infos
flutter test
flutter build appbundle --release
```

ستجد الحزمة في `build/app/outputs/bundle/release/app-release.aab`. ارفعها إلى مسار الاختبار المغلق نفسه في Play Console. يجب توقيعها بمفتاح الرفع المرتبط بالتطبيق في Play Console (مع تفعيل Play App Signing كما هو مضبوط لحسابك). لا ترفع بناءً موقّعًا بمفتاح debug.

## قبل الإرسال للمراجعة

- اختبر الحزمة على أجهزة فعلية، خصوصًا العربية وRTL، وعمليات الحفظ والتصدير والمشاركة.
- راجع صفحة **سياسة الخصوصية** وبيانات **أمان البيانات** وإعلانات التطبيق والأذونات في Play Console لتطابق سلوك التطبيق الفعلي.
- أضف ملاحظات الإصدار المناسبة للمختبرين.
- تغيير رقم الإصدار لا يعني موافقة Google Play؛ القرار النهائي ومتطلبات الحساب والسياسات بيد Google.

## التحقق الآلي

يتحقق GitHub Actions من `flutter analyze` واختبارات Flutter وبناء Android App Bundle عند تحديث ملفات Flutter.
