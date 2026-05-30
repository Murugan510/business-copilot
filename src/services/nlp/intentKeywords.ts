import type { AnalyticsIntent } from '@/types/analytics'

/** Locale-specific intent keywords merged with English at classification time */
export const LOCALE_INTENT_KEYWORDS: Record<string, Partial<Record<AnalyticsIntent, string[]>>> = {
  ta: {
    attention_needed: ['கவனம்', 'எதற்கு கவனம்', 'அவசரம்', 'வடக்கு', 'வடக்கு பிராந்திய'],
    revenue_decline: ['குறைந்த', 'வீழ்ச்சி', 'வருவாய் ஏன்', 'ஏன் குறை'],
    top_products: ['பொருள', 'பொருட்கள்', 'முதன்மை பொருள', 'top product'],
    regional_performance: ['பிராந்திய', 'பிராந்தியம்', 'செயல்திறன்'],
    sales_overview: ['விற்பனை', 'இந்த மாத', 'எப்படி', 'வருவாய்', 'மாத'],
  },
  hi: {
    attention_needed: [
      'ध्यान',
      'कवन',
      'क्या ध्यान',
      'ध्यान देने',
      'ध्यान की',
      'अवसर',
      'उत्तरी',
      'उत्तर',
    ],
    revenue_decline: ['गिरावट', 'कमी', 'क्यों', 'घट', 'गिर'],
    top_products: ['उत्पाद', 'शीर्ष उत्पाद', 'सबसे अच्छ', 'product'],
    regional_performance: ['क्षेत्र', 'प्रदेश', 'क्षेत्रीय', 'रीजन'],
    sales_overview: ['बिक्री', 'इस महीने', 'कैसी है', 'कैसा', 'राजस्व', 'महीने', 'माह', 'बेच'],
  },
}
