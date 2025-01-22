import { useState } from 'react';
import RandomHadith from '../components/RandomHadith';
import { Hadith } from '../components/types/Hadith.types';

function UseStateProps() {
  // fetch random hadith
  const [hadith, setHadith] = useState<Hadith>({} as Hadith);

  async function getRandomHadith() {
    const response = await fetch(
      'https://random-hadith-generator.vercel.app/bukhari/'
    );
    const data = await response.json();
    const hadithData = data.data;
    setHadith({
      book: hadithData.book,
      chapterName: hadithData.chapterName,
      hadithEnglish: hadithData.hadith_english,
      header: hadithData.header,
      reference: hadithData.refno,
      id: hadithData.id,
    });
  }
  return (
    <div>
      <RandomHadith getRandomHadith={getRandomHadith} hadith={hadith} />
    </div>
  );
}

export default UseStateProps;
