import { useEffect } from 'react';
import { Hadith } from './types/Hadith.types';

type PropsRandomHadith = {
  getRandomHadith: () => Promise<void>;
  hadith: Hadith;
};

function RandomHadith({ getRandomHadith, hadith }: PropsRandomHadith) {
  useEffect(() => {
    getRandomHadith();
  }, []);

  return (
    <div className="flex flex-col gap-5 items-center justify-center text-center py-10 px-5">
      <div className="text-lg font-medium">
        <h2>{hadith.hadithEnglish}</h2>
        <p>{hadith.book}</p>
        <p>{hadith.chapterName}</p>
        <p>{hadith.header}</p>
        <p>{hadith.reference}</p>
      </div>
      <button className="btn btn-info" onClick={getRandomHadith}>
        Get Random Hadith
      </button>
    </div>
  );
}

export default RandomHadith;
