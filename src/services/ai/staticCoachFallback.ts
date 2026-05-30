import type { CoachEnhancement } from '@/types/coach'
import type { InsightLocale } from '@/types/insight'

const COPY: Record<
  InsightLocale,
  Omit<CoachEnhancement, 'source'> & { dailyFocus: string; coachHeadline: string }
> = {
  en: {
    coachHeadline: 'Here is how I would coach you on this situation.',
    dailyFocus: 'Review North pipeline health and double down on the growing online channel.',
    coachSummary:
      'North is the main drag on Q1, but online momentum gives you a lever to offset retail softness.',
    possibleCauses: [
      'Weak conversion rates in North',
      'Low pipeline coverage entering March',
      'Seasonal softness amplified by the decline week',
    ],
    coachingActions: [
      'Review stalled opportunities in North this week',
      'Increase digital campaigns where online is outperforming retail',
      'Reallocate top-rep time to recovery accounts',
    ],
    risks: [
      'North miss may widen if pipeline is not rebuilt before month-end',
      'Over-indexing on retail while online accelerates',
    ],
    opportunities: [
      'Leverage the growing online channel to test new offers',
      'Replicate South region playbooks in East and West',
    ],
    nextQuestions: [
      'What needs attention in North region?',
      'Show regional performance.',
      'Prepare for my sales review meeting.',
    ],
  },
  ta: {
    coachHeadline: 'இந்த சூழலில் நான் உங்களுக்கு வழங்கும் பயிற்சி.',
    dailyFocus:
      'வடக்கு pipeline ஆரோக்கியத்தை மதிப்பாய்வு செய்து, வளரும் ஆன்லைன் சேனலில் கவனம் செலுத்துங்கள்.',
    coachSummary:
      'Q1-ல் வடக்கு முக்கிய தடை, ஆனால் ஆன்லைன் வேகம் retail மந்தத்தை சமநிலைப்படுத்த உதவும்.',
    possibleCauses: [
      'வடக்கில் பலவீனமான conversion rates',
      'மார்ச் தொடக்கத்தில் குறைந்த pipeline coverage',
      'வீழ்ச்சி வாரத்தால் வலுப்படுத்தப்பட்ட seasonal softness',
    ],
    coachingActions: [
      'இந்த வாரம் வடக்கில் stalled opportunities-ஐ review செய்யுங்கள்',
      'ஆன்லைன் retail-ஐ விட முன்னிலையில் உள்ள இடங்களில் digital campaigns அதிகரிக்கவும்',
      'recovery accounts-க்கு top-rep நேரத்தை மாற்றவும்',
    ],
    risks: [
      'pipeline மீண்டும் கட்டப்படாவிட்டால் வடக்கு miss அகலலாம்',
      'ஆன்லைன் வேகமாக வளரும்போது retail-ல் அதிகம் சார்ந்திருத்தல்',
    ],
    opportunities: [
      'புதிய offers-ஐ சோதிக்க வளரும் ஆன்லைன் சேனலை leverage செய்யுங்கள்',
      'East மற்றும் West-ல் South playbooks-ஐ replicate செய்யுங்கள்',
    ],
    nextQuestions: [
      'வடக்கு பிராந்தியத்தில் எதற்கு கவனம் தேவை?',
      'பிராந்திய செயல்திறனைக் காட்டு.',
      'என் sales review meeting-க்கு தயாரா?',
    ],
  },
  hi: {
    coachHeadline: 'इस स्थिति पर मेरी कोचिंग यह रही।',
    dailyFocus:
      'उत्तर pipeline स्वास्थ्य की समीक्षा करें और तेजी से बढ़ते ऑनलाइन चैनल पर ध्यान दें।',
    coachSummary:
      'Q1 में उत्तर मुख्य बाधा है, लेकिन ऑनलाइन गति retail कमजोरी को संतुलित करने का लीवर देती है।',
    possibleCauses: [
      'उत्तर में कमजोर conversion rates',
      'मार्च में कम pipeline coverage',
      'गिरावट सप्ताह से बढ़ी seasonal softness',
    ],
    coachingActions: [
      'इस सप्ताह उत्तर में stalled opportunities की समीक्षा करें',
      'जहाँ ऑनलाइन retail से आगे है, digital campaigns बढ़ाएं',
      'recovery accounts के लिए top-rep समय पुनः आवंटित करें',
    ],
    risks: [
      'pipeline न बना तो उत्तर miss और बढ़ सकता है',
      'ऑनलाइन तेजी से बढ़ते हुए retail पर अधिक निर्भरता',
    ],
    opportunities: [
      'नए offers परीक्षण के लिए बढ़ते ऑनलाइन चैनल का लाभ उठाएं',
      'East और West में South playbooks दोहराएं',
    ],
    nextQuestions: [
      'उत्तर क्षेत्र में किस पर ध्यान देना है?',
      'क्षेत्रीय प्रदर्शन दिखाएं।',
      'मेरी sales review meeting की तैयारी करें।',
    ],
  },
}

export function getStaticCoachEnhancement(locale: InsightLocale): CoachEnhancement {
  const copy = COPY[locale]
  return {
    coachSummary: copy.coachSummary,
    possibleCauses: copy.possibleCauses,
    coachingActions: copy.coachingActions,
    risks: copy.risks,
    opportunities: copy.opportunities,
    nextQuestions: copy.nextQuestions,
    source: 'static',
  }
}

export function getStaticDailyFocus(locale: InsightLocale): string {
  return COPY[locale].dailyFocus
}

export function getStaticCoachHeadline(locale: InsightLocale): string {
  return COPY[locale].coachHeadline
}
