import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Elementary';
const TEST_UNIT = '9';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. There are_____ of tomatoes in this salad.'], options: ['quite lot', 'a quite lot', 'quite a lot'], correct: 2, explanation: '"Quite a lot" is the correct fixed phrase for expressing a large quantity. "Quite lot" and "a quite lot" are grammatically incorrect[cite: 476].' },
        { id: 'g2', text: ['2. My parents eat a _____ of pasta.'], options: ['many', 'much', 'lot'], correct: 2, explanation: 'The correct phrase is "a lot of"[cite: 476, 477]. "Many" and "much" cannot be preceded by "a" in this context[cite: 476, 477].' },
        { id: 'g3', text: ['3. I don’t want _____ coffee, thanks.'], options: ['some', 'any', 'many'], correct: 1, explanation: '"Any" is used in negative sentences with uncountable nouns like "coffee"[cite: 477]. "Some" is used in positive sentences, and "many" is for plural countable nouns[cite: 477].' },
        { id: 'g4', text: ['4. A Her phone was _____ than my phone.'], options: ['expensiver', 'more expensive', 'most expensive'], correct: 1, explanation: 'For long adjectives like "expensive", the comparative is formed with "more"[cite: 477]. "Expensiver" is incorrect, and "most expensive" is the superlative[cite: 477].' },
        { id: 'g5', text: ['5. A How many oranges do you eat a week?', 'B _____. I don’t like oranges.'], options: ['None', 'Any', 'A lot'], correct: 0, explanation: '"None" is the correct short answer to mean zero quantity[cite: 477]. "Any" must be used with a negative verb (e.g., "I don\'t eat any")[cite: 477].' },
        { id: 'g6', text: ['6. Maria Jose is shorter _____ Greta.'], options: ['that', 'than', 'to'], correct: 1, explanation: '"Than" is the conjunction used to link two things being compared[cite: 477, 478].' },
        { id: 'g7', text: ['7. Czech is quite difficult, but Hungarian is _____ difficult.'], options: ['much', 'many', 'more'], correct: 2, explanation: '"More" is used to form the comparative of long adjectives like "difficult"[cite: 478].' },
        { id: 'g8', text: ['8. I think this rice needs _____ salt.'], options: ['a little', 'a little of', 'quite little'], correct: 0, explanation: '"A little" is the correct quantifier for uncountable nouns like "salt"[cite: 478]. We do not use "of" directly after "a little" before a noun[cite: 478].' },
        { id: 'g9', text: ['9. Russia is _____ than Germany.'], options: ['big', 'biger', 'bigger'], correct: 2, explanation: '"Bigger" is the correct comparative spelling[cite: 478, 479]. We double the final consonant for short adjectives ending in consonant-vowel-consonant[cite: 478, 479].' },
        { id: 'g10', text: ['10. A How many sweets do your children eat?', 'B _____.'], options: ['A little', 'A few', 'Any'], correct: 1, explanation: '"A few" is the correct quantifier for plural countable nouns like "sweets"[cite: 479, 480]. "A little" is for uncountable nouns[cite: 479, 480].' },
        { id: 'g11', text: ['11. A Did you go to the supermarket?', 'B Yes, we needed _____ bread.'], options: ['some', 'a', 'any'], correct: 0, explanation: '"Some" is used in positive sentences for an unspecified amount of an uncountable noun like "bread"[cite: 480, 481].' },
        { id: 'g12', text: ['12. Is there _____ cheese in the fridge?'], options: ['a', 'an', 'any'], correct: 2, explanation: '"Any" is used in questions with uncountable nouns like "cheese"[cite: 481, 482]. "A" and "an" are for singular countable nouns[cite: 481, 482].' },
        { id: 'g13', text: ['13. I like my coffee with _____ sugar.'], options: ['lot', 'a lot of', 'a lot'], correct: 1, explanation: '"A lot of" is the correct phrase before a noun[cite: 482, 483]. "A lot" can only be used at the end of a sentence without a noun following it[cite: 482, 483].' },
        { id: 'g14', text: ['14. ____ hamburgers does your brother eat a week?'], options: ['How much', 'How many', 'How'], correct: 1, explanation: '"How many" is used to ask about quantity for plural countable nouns like "hamburgers"[cite: 483, 484].' },
        { id: 'g15', text: ['15. I don’t drink _____ water.'], options: ['much', 'many', 'lot of'], correct: 0, explanation: '"Much" is used in negative sentences with uncountable nouns like "water"[cite: 484, 485]. "Many" is for countable nouns[cite: 484, 485].' },
        { id: 'g16', text: ['16. This morning is _____ than last night.'], options: ['cold', 'more cold', 'colder'], correct: 2, explanation: '"Colder" is the correct comparative form for the short adjective "cold"[cite: 485, 486].' },
        { id: 'g17', text: ['17. It is _____ today than yesterday.'], options: ['sunnyer', 'sunnier', 'more sunny'], correct: 1, explanation: 'For adjectives ending in "y", the comparative is formed by changing the "y" to "i" and adding "-er" ("sunnier")[cite: 486, 487].' },
        { id: 'g18', text: ['18. Do you want _____ orange?'], options: ['a', 'some', 'an'], correct: 2, explanation: '"An" is the correct article for a singular countable noun starting with a vowel sound ("orange")[cite: 487, 488].' },
        { id: 'g19', text: ['19. The weather is bad today but it was _____ yesterday.'], options: ['badder', 'worse', 'worser'], correct: 1, explanation: '"Worse" is the irregular comparative form of the adjective "bad"[cite: 488, 489].' },
        { id: 'g20', text: ['20. I gave my mother-in-law _____ flowers.'], options: ['any', 'some', 'an'], correct: 1, explanation: '"Some" is used in positive statements for plural countable nouns like "flowers"[cite: 489, 490].' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the phrases.\nb Tick (✓) A, B, or C to complete the food words.\nc Tick (✓) the correct number, A, B, or C.',
      questions: [
        { id: 'v1', text: ['1. a _____ of juice'], options: ['carton', 'tin', 'packet'], correct: 0, explanation: 'Juice is typically sold in a "carton"[cite: 490]. Tins are for food like beans, and packets are for dry goods[cite: 490].' },
        { id: 'v2', text: ['2. a _____ of tuna'], options: ['packet', 'bottle', 'tin'], correct: 2, explanation: 'Tuna is a preserved fish typically sold in a metal "tin"[cite: 490, 491].' },
        { id: 'v3', text: ['3. a _____ of cola'], options: ['packet', 'can', 'box'], correct: 1, explanation: 'Fizzy drinks like cola are sold in a metal "can"[cite: 491].' },
        { id: 'v4', text: ['4. a _____ of chocolates'], options: ['box', 'packet', 'bottle'], correct: 0, explanation: 'Chocolates are traditionally sold in a "box"[cite: 491].' },
        { id: 'v5', text: ['5. a _____ of jam'], options: ['carton', 'box', 'jar'], correct: 2, explanation: 'Jam is preserved fruit usually kept in a glass "jar"[cite: 491].' },
        { id: 'v6', text: ['6. a _____ of milk'], options: ['packet', 'jar', 'bottle'], correct: 2, explanation: 'Milk is sold in a plastic or glass "bottle" (or a carton)[cite: 491]. It is not sold in packets or jars[cite: 491].' },
        { id: 'v7', text: ['7. Turkish chefs use a lot of olive _____.'], options: ['butter', 'oil', 'fish'], correct: 1, explanation: 'The ingredient derived from olives used in cooking is "olive oil"[cite: 492].' },
        { id: 'v8', text: ['8. Camila usually has juice and cereal for _____.'], options: ['breakfast', 'dinner', 'eating'], correct: 0, explanation: 'Juice and cereal are traditional "breakfast" foods[cite: 492].' },
        { id: 'v9', text: ['9. Ice cream is a kind of _____.'], options: ['dessert', 'vegetable', 'fruit'], correct: 0, explanation: 'Ice cream is a sweet food eaten at the end of a meal, making it a "dessert"[cite: 493].' },
        { id: 'v10', text: ['10. Crisps are a kind of _____.'], options: ['oil', 'snack', 'vegetable'], correct: 1, explanation: 'Crisps are a small amount of food eaten between meals, known as a "snack"[cite: 493, 494].' },
        { id: 'v11', text: ['11. Chicken is a kind of _____.'], options: ['fish', 'meat', 'fruit'], correct: 1, explanation: 'Chicken is the flesh of an animal eaten as food, which classifies it as "meat"[cite: 494, 495].' },
        { id: 'v12', text: ['12. Tuna is a kind of _____.'], options: ['fruit', 'fish', 'vegetable'], correct: 1, explanation: 'Tuna is a type of "fish"[cite: 495, 496].' },
        { id: 'v13', text: ['13. In China and Japan they eat a lot of _____.'], options: ['rice', 'pasta', 'cheese'], correct: 0, explanation: '"Rice" is a staple food heavily consumed in Asian countries like China and Japan[cite: 496, 497].' },
        { id: 'v14', text: ['14. Peppers and carrots are my favourite _____.'], options: ['meals', 'eating', 'vegetables'], correct: 2, explanation: 'Peppers and carrots belong to the food group "vegetables"[cite: 497, 498].' },
        { id: 'v15', text: ['15. Spaghetti and macaroni are kinds of _____.'], options: ['salad', 'rice', 'pasta'], correct: 2, explanation: 'Spaghetti and macaroni are traditional Italian forms of "pasta"[cite: 498, 499].' },
        { id: 'v16', text: ['16. People often put _____ in salads.'], options: ['lettuce', 'jam', 'cereal'], correct: 0, explanation: '"Lettuce" is a leafy green vegetable that is the base of most salads[cite: 499, 500].' },
        { id: 'v17', text: ['17. Vegetarians don’t eat _____.'], options: ['salad', 'meat', 'bread'], correct: 1, explanation: 'The defining characteristic of a vegetarian diet is the exclusion of "meat"[cite: 500, 501].' },
        { id: 'v18', text: ['18. 320'], options: ['three hundred and twenty', 'three hundreds twenty', 'three hundred twenty'], correct: 0, explanation: 'In British English, we use "and" after "hundred" when reading numbers ("three hundred and twenty")[cite: 501, 502]. The word "hundred" does not take an "s"[cite: 501, 502].' },
        { id: 'v19', text: ['19. 2,000,000'], options: ['two hundred thousand', 'two millions', 'two million'], correct: 2, explanation: '"Two million" is correct[cite: 502]. We do not add an "s" to words like million or thousand when preceded by a number[cite: 502].' },
        { id: 'v20', text: ['20. 199'], options: ['a hundred ninety-nine', 'a hundred and ninety-nine', 'hundred ninety-nine'], correct: 1, explanation: '"A hundred and ninety-nine" is correct in British English, requiring "and" after the hundred[cite: 502].' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['deli<b>c</b>ious', 'spi<b>c</b>es', '<b>c</b>ereal'], correct: 0, explanation: 'The "c" in "delicious" makes a /ʃ/ (sh) sound[cite: 502, 503]. In "spices" and "cereal", the "c" makes a soft /s/ sound[cite: 502, 503].' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['h<b>ea</b>lthy', 'm<b>ea</b>t', 's<b>ea</b>food'], correct: 0, explanation: '"Healthy" has a short /e/ sound[cite: 503]. "Meat" and "seafood" both share the long /iː/ vowel sound[cite: 503].' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['<b>s</b>ugar', '<b>s</b>almon', 'mu<b>sh</b>rooms'], correct: 1, explanation: '"Salmon" starts with a clean /s/ sound[cite: 503]. "Sugar" and "mushrooms" both feature the /ʃ/ (sh) sound[cite: 503].' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['<b>s</b>weets', 'ri<b>c</b>e', '<b>sh</b>ower'], correct: 2, explanation: '"Shower" begins with a /ʃ/ (sh) sound[cite: 503]. "Sweets" and "rice" both use the soft /s/ sound[cite: 503].' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['st<b>ea</b>k', 'br<b>ea</b>d', 'l<b>e</b>ttuce'], correct: 0, explanation: '"Steak" has the /eɪ/ (ay) diphthong[cite: 503]. "Bread" and "lettuce" share the short /e/ vowel sound[cite: 503].' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>PO</b>|ta|toes', 'po|<b>TA</b>|toes', 'po|ta|<b>TOES</b>'], correct: 1, explanation: 'The word "potatoes" is stressed on the second syllable (po-TA-toes)[cite: 504]. The other options are incorrect[cite: 504].' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>TO</b>|ma|toes', 'to|<b>MA</b>|toes', 'to|ma|<b>TOES</b>'], correct: 1, explanation: 'The word "tomatoes" is stressed on the second syllable (to-MA-toes)[cite: 504]. Stressing the first or last syllable is incorrect[cite: 504].' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>PINE</b>|ap|ple', 'pine|<b>AP</b>|ple', 'pine|ap|<b>PLE</b>'], correct: 0, explanation: 'The word "pineapple" is stressed on the first syllable (PINE-ap-ple)[cite: 504]. The other options place the stress on the wrong syllables[cite: 504].' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>SAU</b>|sa|ges', 'sau|<b>SA</b>|ges', 'sau|sa|<b>GES</b>'], correct: 0, explanation: 'The word "sausages" is stressed on the first syllable (SAU-sa-ges)[cite: 504]. The other options are incorrect[cite: 504].' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>CE</b>|re|al', 'ce|<b>RE</b>|al', 'ce|re|<b>AL</b>'], correct: 0, explanation: 'The word "cereal" is stressed on the first syllable (CE-re-al)[cite: 505]. The other options place the stress on the wrong syllables[cite: 505].' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}